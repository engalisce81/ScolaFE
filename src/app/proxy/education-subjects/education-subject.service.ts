import type { CreateUpdateEducationSubjectDTO, EducationSubjectDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EducationSubjectService {
  apiName = 'Default';
  

  create = (input: CreateUpdateEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationSubjectDTO>({
      method: 'POST',
      url: '/api/app/education-subject',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationSubjectDTO>({
      method: 'GET',
      url: `/api/app/education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<EducationSubjectDTO>>({
      method: 'GET',
      url: '/api/app/education-subject',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationSubjectDTO>({
      method: 'PUT',
      url: `/api/app/education-subject/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
