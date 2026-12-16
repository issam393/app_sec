import { fileURLToPath } from "node:url";
export const uploadDirectory = fileURLToPath(
  new URL("../../storage/uploads/", import.meta.url),
);
export const frontendDirectory = fileURLToPath(
  new URL("../../../frontend/dist/", import.meta.url),
);
