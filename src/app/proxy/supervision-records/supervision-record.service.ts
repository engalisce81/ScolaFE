import type { CreateUpdateSupervisionRecordDTO, SupervisionRecordDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SupervisionRecordService {
  apiName = 'Default';
  

  create = (input: CreateUpdateSupervisionRecordDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SupervisionRecordDTO>({
      method: 'POST',
      url: '/api/app/supervision-record',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/supervision-record/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SupervisionRecordDTO>({
      method: 'GET',
      url: `/api/app/supervision-record/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SupervisionRecordDTO>>({
      method: 'GET',
      url: '/api/app/supervision-record',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateSupervisionRecordDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SupervisionRecordDTO>({
      method: 'PUT',
      url: `/api/app/supervision-record/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
