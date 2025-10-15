import type { CreateUpdateDepartmentEducationalSupervisorDTO, DepartmentEducationalSupervisorDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DepartmentEducationalSupervisorService {
  apiName = 'Default';
  

  create = (input: CreateUpdateDepartmentEducationalSupervisorDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, DepartmentEducationalSupervisorDTO>({
      method: 'POST',
      url: '/api/app/department-educational-supervisor',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/department-educational-supervisor/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, DepartmentEducationalSupervisorDTO>({
      method: 'GET',
      url: `/api/app/department-educational-supervisor/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<DepartmentEducationalSupervisorDTO>>({
      method: 'GET',
      url: '/api/app/department-educational-supervisor',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateDepartmentEducationalSupervisorDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, DepartmentEducationalSupervisorDTO>({
      method: 'PUT',
      url: `/api/app/department-educational-supervisor/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
