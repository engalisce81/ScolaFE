import type { CreateUpdateSchoolEducationSubjectDTO, SchoolEducationSubjectDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SchoolEducationSubjectService {
  apiName = 'Default';
  

  create = (input: CreateUpdateSchoolEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolEducationSubjectDTO>({
      method: 'POST',
      url: '/api/app/school-education-subject',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/school-education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolEducationSubjectDTO>({
      method: 'GET',
      url: `/api/app/school-education-subject/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolEducationSubjectDTO>>({
      method: 'GET',
      url: '/api/app/school-education-subject',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateSchoolEducationSubjectDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolEducationSubjectDTO>({
      method: 'PUT',
      url: `/api/app/school-education-subject/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
