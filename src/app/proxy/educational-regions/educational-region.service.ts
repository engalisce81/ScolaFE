import type { CreateUpdateEducationalRegionDto, EducationalRegionDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EducationalRegionService {
  apiName = 'Default';
  

  create = (input: CreateUpdateEducationalRegionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationalRegionDto>({
      method: 'POST',
      url: '/api/app/educational-region',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/educational-region/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationalRegionDto>({
      method: 'GET',
      url: `/api/app/educational-region/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, search?: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<EducationalRegionDto>>({
      method: 'GET',
      url: '/api/app/educational-region',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateEducationalRegionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationalRegionDto>({
      method: 'PUT',
      url: `/api/app/educational-region/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
