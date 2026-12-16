import * as repository from "./projects.repository.js";
import { list as tasks } from "../tasks/tasks.repository.js";
import { list as comments } from "../comments/comments.repository.js";
import { list as files } from "../files/files.repository.js";
import { httpError } from "../../utils/httpError.js";
export async function list(userId, search) {
  const projects = await repository.list(userId, search);
  return Promise.all(
    projects.map(async (project) => ({
      ...project,
      members: await repository.members(project.id),
    })),
  );
}
export async function details(id) {
  // LAB IDOR: aucune vérification d'appartenance au projet demandé.
  const project = await repository.find(id);
  if (!project) throw httpError(404, "Projet introuvable.");
  const [projectTasks, projectComments, projectFiles, members] =
    await Promise.all([
      tasks(id),
      comments(id),
      files(id),
      repository.members(id),
    ]);
  return {
    project,
    tasks: projectTasks,
    comments: projectComments,
    files: projectFiles,
    members,
  };
}
export async function create(userId, values) {
  if (!values.title?.trim())
    throw httpError(400, "Le titre du projet est requis.");
  return repository.find(
    await repository.create(userId, { ...values, title: values.title.trim() }),
  );
}
export async function update(id, values) {
  const project = await repository.update(id, values);
  if (!project) throw httpError(404, "Projet introuvable.");
  return project;
}
