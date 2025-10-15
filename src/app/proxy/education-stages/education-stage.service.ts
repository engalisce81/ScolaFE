import type { CreateUpdateEducationStageDTO, EducationStageDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EducationStageService {
  apiName = 'Default';
  

  create = (input: CreateUpdateEducationStageDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationStageDTO>({
      method: 'POST',
      url: '/api/app/education-stage',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/education-stage/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationStageDTO>({
      method: 'GET',
      url: `/api/app/education-stage/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<EducationStageDTO>>({
      method: 'GET',
      url: '/api/app/education-stage',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateEducationStageDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationStageDTO>({
      method: 'PUT',
      url: `/api/app/education-stage/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
