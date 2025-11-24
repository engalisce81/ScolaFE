import type { CreateUpdateMobileUpdateDto, MobileUpdateDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MobileUpdateService {
  apiName = 'Default';
  

  create = (input: CreateUpdateMobileUpdateDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MobileUpdateDto>({
      method: 'POST',
      url: '/api/app/mobile-update',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/mobile-update/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MobileUpdateDto>({
      method: 'GET',
      url: `/api/app/mobile-update/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (skipCount: number, maxResultCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<MobileUpdateDto>>({
      method: 'GET',
      url: '/api/app/mobile-update',
      params: { skipCount, maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateMobileUpdateDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MobileUpdateDto>({
      method: 'PUT',
      url: `/api/app/mobile-update/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
