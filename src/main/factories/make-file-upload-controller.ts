import { FileUploadController } from "../../application/controllers/file-upload-controller";

export function makeFileUploadController() {
  const controller = new FileUploadController();
  return controller;
}
