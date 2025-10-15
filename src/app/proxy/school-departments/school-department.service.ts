import type { CreateUpdateSchoolDepartmentDTO, SchoolDepartmentDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SchoolDepartmentService {
  apiName = 'Default';
  

  create = (input: CreateUpdateSchoolDepartmentDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolDepartmentDTO>({
      method: 'POST',
      url: '/api/app/school-department',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/school-department/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolDepartmentDTO>({
      method: 'GET',
      url: `/api/app/school-department/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolDepartmentDTO>>({
      method: 'GET',
      url: '/api/app/school-department',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateSchoolDepartmentDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolDepartmentDTO>({
      method: 'PUT',
      url: `/api/app/school-department/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
