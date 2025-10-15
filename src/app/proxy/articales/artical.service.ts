import type { ArticalDTO, CreateUpdateArticalDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ArticalService {
  apiName = 'Default';
  

  create = (input: CreateUpdateArticalDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ArticalDTO>({
      method: 'POST',
      url: '/api/app/artical',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/artical/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ArticalDTO>({
      method: 'GET',
      url: `/api/app/artical/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ArticalDTO>>({
      method: 'GET',
      url: '/api/app/artical',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateArticalDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ArticalDTO>({
      method: 'PUT',
      url: `/api/app/artical/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
