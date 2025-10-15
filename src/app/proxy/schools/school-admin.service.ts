import type { CreateUpdateSchoolAdminDTO, SchoolAdminDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { Requst } from '../acount-customs/models';

@Injectable({
  providedIn: 'root',
})
export class SchoolAdminService {
  apiName = 'Default';
  

  acceptRequestByRequst = (requst: Requst, config?: Partial<Rest.Config>) =>
    this.restService.request<any, Requst>({
      method: 'POST',
      url: '/api/app/school-admin/accept-request',
      body: requst,
    },
    { apiName: this.apiName,...config });
  

  create = (input: CreateUpdateSchoolAdminDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolAdminDTO>({
      method: 'POST',
      url: '/api/app/school-admin',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/school-admin/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolAdminDTO>({
      method: 'GET',
      url: `/api/app/school-admin/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolAdminDTO>>({
      method: 'GET',
      url: '/api/app/school-admin',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateSchoolAdminDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolAdminDTO>({
      method: 'PUT',
      url: `/api/app/school-admin/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
