import { RestService, Rest } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { UploadDTO } from '../file-upload/models';
import type { LookUpDTO } from '../look-up/models';
import type { CreateUpdateMediaItemDTO } from '../media-items/models';
import type { FileContentResult, IActionResult } from '../microsoft/asp-net-core/mvc/models';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class FileUploadService {
  apiName = 'Default';
  

  create = (input: CreateUpdateMediaItemDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: '/api/image/create-media-item',
      body: input,
    },
    { apiName: this.apiName,...config });
  
downloadExcel1 = (config?: Partial<Rest.Config>) =>
  this.restService.request<any, Blob>(
    {
      method: 'GET',
      url: '/api/image/get-school-excel',  // المسار الصحيح
      responseType: 'blob'
    },
    {
      apiName: this.apiName,
      ...config
    }
  );

downloadExcel() {
  return this.restService.request({
    method: 'GET',
    url: '/api/image/get-school-excel',
    responseType: 'blob'
  }, {
    apiName: this.apiName
  });
}


  getMediaType = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, LookUpDTO[]>({
      method: 'GET',
      url: '/api/image/get-media-type',
    },
    { apiName: this.apiName,...config });
  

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

  constructor(private restService: RestService  , private http: HttpClient) {}
}
