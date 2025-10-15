import { RestService, Rest } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { UploadDTO } from '../file-upload/models';

@Injectable({
  providedIn: 'root',
})
export class FileUploadService {
   apiName = 'Default';
     uploadImageByInput = (input: UploadDTO, config?: Partial<any>) => {
    const formData = new FormData();
    formData.append('file', input.file); // 👈 الملف فقط في body

    return this.restService.request<any, any>(
      {
        method: 'POST',
        url: '/api/image/upload-image',
        params: {
          folderName: input.folderName,
          userId: input.userId,
        },
        body: formData,
      },
      { apiName: this.apiName, ...config }
    );
  };


  constructor(private restService: RestService) {}
}
