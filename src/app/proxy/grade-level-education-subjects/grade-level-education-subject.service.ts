import type { CreateUpdateGradeLevelEducationSubjectDTO, GradeLevelEducationSubjectDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GradeLevelEducationSubjectService {
  apiName = 'Default';
  

  create = (input: CreateUpdateGradeLevelEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, GradeLevelEducationSubjectDTO>({
      method: 'POST',
      url: '/api/app/grade-level-education-subject',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/grade-level-education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, GradeLevelEducationSubjectDTO>({
      method: 'GET',
      url: `/api/app/grade-level-education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<GradeLevelEducationSubjectDTO>>({
      method: 'GET',
      url: '/api/app/grade-level-education-subject',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateGradeLevelEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, GradeLevelEducationSubjectDTO>({
      method: 'PUT',
      url: `/api/app/grade-level-education-subject/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
