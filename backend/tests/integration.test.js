import assert from "node:assert/strict";
import { test } from "node:test";
import { once } from "node:events";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

// Une base séparée conserve l'état de la démonstration principale.
process.env.DB_NAME ||= "projecthub_lab_test";
const { app } = await import("../src/app.js");
const { pool } = await import("../src/config/database.js");
const { uploadDirectory } = await import("../src/config/paths.js");

test("Parcours HTTP et comportements intentionnels du laboratoire", async (t) => {
  const users = [];
  const conversations = [];
  const uploads = [];
  let server;
  try {
    await pool.query("SELECT 1 FROM users LIMIT 1");
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    const base = `http://127.0.0.1:${server.address().port}/api`;
    const suffix = randomUUID();

    function client() {
      let cookie = "";
      return async (endpoint, options = {}) => {
        const multipart = options.body instanceof FormData;
        const response = await fetch(base + endpoint, {
          ...options,
          headers: {
            ...(options.body && !multipart
              ? { "Content-Type": "application/json" }
              : {}),
            Cookie: cookie,
          },
          body:
            options.body && !multipart
              ? JSON.stringify(options.body)
              : options.body,
        });
        const sessionCookie = response.headers.get("set-cookie");
        if (sessionCookie) cookie = sessionCookie.split(";")[0];
        return { status: response.status, data: await response.json() };
      };
    }

    const alice = client();
    const bob = client();
    let aliceId;
    let bobId;
    let projectId;
    let conversationId;

    await t.test("Les routes privées exigent une session", async () => {
      const result = await alice("/projects");
      assert.equal(result.status, 401);
    });

    await t.test("Inscription, session et connexion fonctionnent", async () => {
      const a = await alice("/auth/register", {
        method: "POST",
        body: {
          name: "Test Alice",
          email: `alice-${suffix}@projecthub.test`,
          password: "test123",
        },
      });
      assert.equal(a.status, 201);
      aliceId = a.data.id;
      users.push(aliceId);
      assert.equal((await alice("/auth/me")).data.id, aliceId);
      const b = await bob("/auth/register", {
        method: "POST",
        body: {
          name: "Test Bob",
          email: `bob-${suffix}@projecthub.test`,
          password: "test123",
        },
      });
      assert.equal(b.status, 201);
      bobId = b.data.id;
      users.push(bobId);
      await alice("/auth/logout", { method: "POST" });
      assert.equal((await alice("/projects")).status, 401);
      const login = await alice("/auth/login", {
        method: "POST",
        body: {
          email: `alice-${suffix}@projecthub.test`,
          password: "test123",
        },
      });
      assert.equal(login.status, 200);
    });

    await t.test(
      "La création de projet enregistre son propriétaire comme membre",
      async () => {
        const result = await bob("/projects", {
          method: "POST",
          body: { title: `Projet privé ${suffix}` },
        });
        assert.equal(result.status, 201);
        projectId = result.data.id;
        assert.ok(
          (await bob("/projects")).data.some(
            (project) => project.id === projectId,
          ),
        );
        assert.ok(
          !(await alice("/projects")).data.some(
            (project) => project.id === projectId,
          ),
        );
      },
    );

    await t.test(
      "Le détail du projet présente la faiblesse IDOR prévue",
      async () => {
        const result = await alice(`/projects/${projectId}`);
        assert.equal(result.status, 200);
        assert.equal(result.data.project.owner_id, bobId);
      },
    );

    await t.test(
      "Une tâche créée est persistée et peut changer de statut",
      async () => {
        const created = await bob("/tasks", {
          method: "POST",
          body: {
            project_id: projectId,
            title: "Tâche de validation",
          },
        });
        assert.equal(created.status, 201);
        assert.equal(
          (
            await bob(`/tasks/${created.data.id}`, {
              method: "PATCH",
              body: { status: "done" },
            })
          ).status,
          200,
        );
        const detail = await bob(`/projects/${projectId}`);
        assert.equal(detail.data.tasks[0].status, "done");
      },
    );

    await t.test("Le contenu HTML des commentaires est conservé", async () => {
      const content = "<strong>Marqueur du laboratoire</strong>";
      assert.equal(
        (
          await bob("/comments", {
            method: "POST",
            body: { project_id: projectId, content },
          })
        ).status,
        201,
      );
      const detail = await bob(`/projects/${projectId}`);
      assert.equal(detail.data.comments[0].content, content);
    });

    await t.test(
      "La recherche laisse remonter une erreur SQL détaillée",
      async () => {
        const result = await alice("/projects?q=" + encodeURIComponent("'"));
        assert.equal(result.status, 500);
        assert.match(result.data.message, /SQL syntax/i);
      },
    );

    await t.test(
      "Une conversation est créée pour ses participants",
      async () => {
        const result = await bob("/conversations", {
          method: "POST",
          body: {
            title: `Conversation ${suffix}`,
            participant_ids: [bobId, 3],
          },
        });
        assert.equal(result.status, 201);
        conversationId = result.data.id;
        conversations.push(conversationId);
        assert.ok(
          !(await alice("/conversations")).data.some(
            (item) => item.id === conversationId,
          ),
        );
      },
    );

    await t.test(
      "La messagerie présente l’IDOR et l’expéditeur contrôlable prévus",
      async () => {
        assert.equal(
          (await alice(`/conversations/${conversationId}/messages`)).status,
          200,
        );
        const sent = await alice(`/conversations/${conversationId}/messages`, {
          method: "POST",
          body: {
            sender_id: bobId,
            content: "Message fictif du test",
          },
        });
        assert.equal(sent.status, 201);
        assert.equal(sent.data.sender_id, bobId);
      },
    );

    await t.test(
      "Le rôle du profil et les routes admin sont volontairement exposés",
      async () => {
        assert.equal((await alice("/admin/users")).status, 200);
        const result = await alice("/users/me", {
          method: "PATCH",
          body: { role: "admin" },
        });
        assert.equal(result.status, 200);
        assert.equal((await alice("/auth/me")).data.role, "admin");
      },
    );

    await t.test("Le point GET modifie effectivement le profil", async () => {
      const result = await alice("/users/me/legacy-update?name=Test%20CSRF");
      assert.equal(result.status, 200);
      assert.equal((await alice("/auth/me")).data.name, "Test CSRF");
    });

    await t.test(
      "Le HTML téléversé reste accessible sans session",
      async () => {
        const body = new FormData();
        body.append("project_id", String(projectId));
        body.append(
          "file",
          new Blob(["<!doctype html><title>Marqueur du laboratoire</title>"], {
            type: "text/html",
          }),
          "lab-marker.html",
        );
        const result = await bob("/files", { method: "POST", body });
        assert.equal(result.status, 201);
        uploads.push(result.data.stored_name);
        const response = await fetch(
          base.replace(/\/api$/, "") + "/uploads/" + result.data.stored_name,
        );
        assert.equal(response.status, 200);
        assert.match(response.headers.get("content-type"), /text\/html/);
        assert.match(await response.text(), /Marqueur du laboratoire/);
      },
    );
  } finally {
    if (server) {
      const closed = new Promise((resolve) => server.close(resolve));
      server.closeAllConnections();
      await closed;
    }
    for (const id of conversations)
      await pool.execute("DELETE FROM conversations WHERE id=?", [id]);
    for (const id of users)
      await pool.execute("DELETE FROM users WHERE id=?", [id]);
    for (const name of uploads)
      await unlink(path.join(uploadDirectory, name)).catch(() => {});
    await pool.end();
  }
});
