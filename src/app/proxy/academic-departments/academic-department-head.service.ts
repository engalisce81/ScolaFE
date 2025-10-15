import type { AcademicDepartmentHeadDTO, CreateUpdateAcademicDepartmentHeadDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AcademicDepartmentHeadService {
  apiName = 'Default';
  

  create = (input: CreateUpdateAcademicDepartmentHeadDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AcademicDepartmentHeadDTO>({
      method: 'POST',
      url: '/api/app/academic-department-head',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/academic-department-head/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AcademicDepartmentHeadDTO>({
      method: 'GET',
      url: `/api/app/academic-department-head/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<AcademicDepartmentHeadDTO>>({
      method: 'GET',
      url: '/api/app/academic-department-head',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateAcademicDepartmentHeadDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AcademicDepartmentHeadDTO>({
      method: 'PUT',
      url: `/api/app/academic-department-head/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
