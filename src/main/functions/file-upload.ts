import { FileUploadController } from "../../application/controllers/file-upload-controller";
import { slsHandleAdapter } from "../middy/sls-handle-adapter";

export const handler = slsHandleAdapter(new FileUploadController());
