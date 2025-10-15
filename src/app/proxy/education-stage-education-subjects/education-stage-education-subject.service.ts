import type { CreateUpdateEducationStageEducationSubjectDTO, EducationStageEducationSubjectDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EducationStageEducationSubjectService {
  apiName = 'Default';
  

  create = (input: CreateUpdateEducationStageEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationStageEducationSubjectDTO>({
      method: 'POST',
      url: '/api/app/education-stage-education-subject',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/education-stage-education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationStageEducationSubjectDTO>({
      method: 'GET',
      url: `/api/app/education-stage-education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<EducationStageEducationSubjectDTO>>({
      method: 'GET',
      url: '/api/app/education-stage-education-subject',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateEducationStageEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationStageEducationSubjectDTO>({
      method: 'PUT',
      url: `/api/app/education-stage-education-subject/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
