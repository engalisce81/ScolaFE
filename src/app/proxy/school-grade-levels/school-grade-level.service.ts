import type { CreateUpdateSchoolGradeLevelDTO, SchoolGradeLevelDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SchoolGradeLevelService {
  apiName = 'Default';
  

  create = (input: CreateUpdateSchoolGradeLevelDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolGradeLevelDTO>({
      method: 'POST',
      url: '/api/app/school-grade-level',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/school-grade-level/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolGradeLevelDTO>({
      method: 'GET',
      url: `/api/app/school-grade-level/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolGradeLevelDTO>>({
      method: 'GET',
      url: '/api/app/school-grade-level',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateSchoolGradeLevelDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolGradeLevelDTO>({
      method: 'PUT',
      url: `/api/app/school-grade-level/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
