import type { CreateUpdateRegularSupervisorClassesDTO, RegularSupervisorClassesDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RegularSupervisorClassesService {
  apiName = 'Default';
  

  create = (input: CreateUpdateRegularSupervisorClassesDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RegularSupervisorClassesDTO>({
      method: 'POST',
      url: '/api/app/regular-supervisor-classes',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/regular-supervisor-classes/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RegularSupervisorClassesDTO>({
      method: 'GET',
      url: `/api/app/regular-supervisor-classes/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<RegularSupervisorClassesDTO>>({
      method: 'GET',
      url: '/api/app/regular-supervisor-classes',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateRegularSupervisorClassesDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RegularSupervisorClassesDTO>({
      method: 'PUT',
      url: `/api/app/regular-supervisor-classes/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
