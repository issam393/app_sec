import * as service from "./files.service.js";
export async function create(req, res) {
  res
    .status(201)
    .json(
      await service.create(req.session.userId, req.body.project_id, req.file),
    );
}
