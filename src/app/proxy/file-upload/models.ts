import type { IFormFile } from '../microsoft/asp-net-core/http/models';

export interface UploadDTO {
  file: File;
  folderName?: string;
  userId?: string;
}
