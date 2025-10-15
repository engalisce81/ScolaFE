import type { CreateUpdateMessagingAreaDTO, MessagingAreaDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MessagingAreaService {
  apiName = 'Default';
  

  create = (input: CreateUpdateMessagingAreaDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessagingAreaDTO>({
      method: 'POST',
      url: '/api/app/messaging-area',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/messaging-area/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessagingAreaDTO>({
      method: 'GET',
      url: `/api/app/messaging-area/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<MessagingAreaDTO>>({
      method: 'GET',
      url: '/api/app/messaging-area',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateMessagingAreaDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessagingAreaDTO>({
      method: 'PUT',
      url: `/api/app/messaging-area/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
