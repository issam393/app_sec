import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Send as PaperPlaneTilt,
  Plus,
  MessageCircleMore as ChatCircleDots,
} from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { useResource } from "../../hooks/useResource";
import { api } from "../../api/httpClient";
import Avatar from "../../components/ui/Avatar";
import Modal from "../../components/ui/Modal";
import { Loading, ErrorState, EmptyState } from "../../components/ui/State";
function NewConversation({ onClose, onCreate }) {
  const { user } = useAuth();
  const { data: users, error, loading } = useResource("/users");
  const [submitError, setSubmitError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setSubmitError("");
    const values = new FormData(event.currentTarget);
    try {
      const result = await api("/conversations", {
        method: "POST",
        body: {
          title: values.get("title"),
          participant_ids: [Number(values.get("participant"))],
        },
      });
      onCreate(result.id);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title="Nouvelle conversation" onClose={onClose}>
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} />
      ) : (
        <form className="stack-form" onSubmit={submit}>
          <label>
            Titre
            <input
              name="title"
              maxLength={190}
              required
              placeholder="De quoi parle-t-on ?"
              autoFocus
            />
          </label>
          <label>
            Avec qui ?
            <select name="participant" required defaultValue="">
              <option value="" disabled>
                Choisir un membre
              </option>
              {users
                .filter((member) => member.id !== user.id)
                .map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
            </select>
          </label>
          {submitError && (
            <p className="form-error" role="alert">
              {submitError}
            </p>
          )}
          <button className="button primary" disabled={busy}>
            Créer la conversation
          </button>
        </form>
      )}
    </Modal>
  );
}
function Conversation({ id }) {
  const { user } = useAuth();
  const { data, error, loading, reload } = useResource(
    `/conversations/${id}/messages`,
  );
  const [submitError, setSubmitError] = useState("");
  const [busy, setBusy] = useState(false);
  const bottom = useRef(null);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "nearest" });
  }, [data]);
  async function send(event) {
    event.preventDefault();
    setBusy(true);
    setSubmitError("");
    const form = event.currentTarget;
    try {
      await api(`/conversations/${id}/messages`, {
        method: "POST",
        body: { content: new FormData(form).get("content") },
      });
      form.reset();
      reload();
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setBusy(false);
    }
  }
  if (loading)
    return (
      <div className="chat-panel">
        <Loading />
      </div>
    );
  if (error)
    return (
      <div className="chat-panel">
        <ErrorState message={error} retry={reload} />
      </div>
    );
  return (
    <section className="chat-panel">
      <div className="chat-heading">
        <span className="conversation-icon">
          <ChatCircleDots size={24} />
        </span>
        <div>
          <h2>{data.conversation.title}</h2>
          <span>Un espace pour échanger avec votre équipe</span>
        </div>
        <button className="button secondary small" onClick={reload}>
          Actualiser
        </button>
      </div>
      <div className="message-list">
        {data.messages.map((message) => (
          <article
            className={`message ${message.sender_id === user.id ? "own" : ""}`}
            key={message.id}
          >
            <Avatar name={message.sender_name} size="small" />
            <div>
              <div className="message-meta">
                <strong>{message.sender_name}</strong>
                <time>
                  {new Date(message.created_at).toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </time>
              </div>
              <p>{message.content}</p>
            </div>
          </article>
        ))}
        {!data.messages.length && (
          <EmptyState
            title="La conversation commence ici"
            description="Envoyez le premier message."
          />
        )}
        <div ref={bottom} />
      </div>
      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}
      <form className="message-form" onSubmit={send}>
        <input
          name="content"
          required
          aria-label="Votre message"
          placeholder="Écrivez votre message…"
          autoComplete="off"
        />
        <button
          className="button primary"
          disabled={busy}
          aria-label="Envoyer le message"
        >
          <PaperPlaneTilt size={20} />
        </button>
      </form>
    </section>
  );
}
export default function MessagesPage() {
  const { data, error, loading, reload } = useResource("/conversations");
  const [params, setParams] = useSearchParams();
  const [creating, setCreating] = useState(false);
  const selected = params.get("conversation") || data?.[0]?.id;
  function created(id) {
    setCreating(false);
    setParams({ conversation: String(id) });
    reload();
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">RESTONS CONNECTÉS</p>
          <h1>Messages</h1>
          <p>Les conversations qui font avancer vos projets.</p>
        </div>
        <button className="button primary" onClick={() => setCreating(true)}>
          <Plus size={18} />
          Nouvelle conversation
        </button>
      </div>
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} retry={reload} />
      ) : (
        <div className="messaging">
          <aside className="conversation-sidebar">
            <h2>
              Conversations <span className="count">{data.length}</span>
            </h2>
            {data.map((conversation) => (
              <button
                key={conversation.id}
                className={`conversation-row ${String(selected) === String(conversation.id) ? "selected" : ""}`}
                onClick={() =>
                  setParams({ conversation: String(conversation.id) })
                }
              >
                <span className="conversation-icon">
                  <ChatCircleDots size={21} />
                </span>
                <span>
                  <strong>{conversation.title}</strong>
                  <small>
                    {conversation.last_message || "Commencez la conversation"}
                  </small>
                </span>
              </button>
            ))}
            {!data.length && (
              <p className="muted">Créez votre première conversation.</p>
            )}
          </aside>
          {selected ? (
            <Conversation key={selected} id={selected} />
          ) : (
            <EmptyState
              title="À vous la parole"
              description="Choisissez une conversation ou créez-en une."
            />
          )}
        </div>
      )}
      {creating && (
        <NewConversation
          onClose={() => setCreating(false)}
          onCreate={created}
        />
      )}
    </>
  );
}
