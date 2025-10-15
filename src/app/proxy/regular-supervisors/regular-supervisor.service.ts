import type { CreateUpdateRegularSupervisorDTO, RegularSupervisorDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RegularSupervisorService {
  apiName = 'Default';
  

  create = (input: CreateUpdateRegularSupervisorDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RegularSupervisorDTO>({
      method: 'POST',
      url: '/api/app/regular-supervisor',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/regular-supervisor/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RegularSupervisorDTO>({
      method: 'GET',
      url: `/api/app/regular-supervisor/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<RegularSupervisorDTO>>({
      method: 'GET',
      url: '/api/app/regular-supervisor',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateRegularSupervisorDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RegularSupervisorDTO>({
      method: 'PUT',
      url: `/api/app/regular-supervisor/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
