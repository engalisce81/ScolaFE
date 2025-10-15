import type { CreateUpdatePublicationDTO, PublicationDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PublicationsService {
  apiName = 'Default';
  

  create = (input: CreateUpdatePublicationDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PublicationDTO>({
      method: 'POST',
      url: '/api/app/publications',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/publications/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getAttentionsByRefIdAndSkipCountAndMaxResultCount = (refId: string, skipCount: number, maxResultCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PublicationDTO>>({
      method: 'GET',
      url: `/api/app/publications/attentions/${refId}`,
      params: { skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getPublicationsByRefIdAndSkipCountAndMaxResultCount = (refId: string, skipCount: number, maxResultCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PublicationDTO>>({
      method: 'GET',
      url: `/api/app/publications/publications/${refId}`,
      params: { skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdatePublicationDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PublicationDTO>({
      method: 'PUT',
      url: `/api/app/publications/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
