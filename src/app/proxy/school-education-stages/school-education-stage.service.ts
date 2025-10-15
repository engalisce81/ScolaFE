import type { CreateUpdateSchoolEducationStageDTO, SchoolEducationStageDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SchoolEducationStageService {
  apiName = 'Default';
  

  create = (input: CreateUpdateSchoolEducationStageDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolEducationStageDTO>({
      method: 'POST',
      url: '/api/app/school-education-stage',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/school-education-stage/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolEducationStageDTO>({
      method: 'GET',
      url: `/api/app/school-education-stage/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolEducationStageDTO>>({
      method: 'GET',
      url: '/api/app/school-education-stage',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateSchoolEducationStageDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolEducationStageDTO>({
      method: 'PUT',
      url: `/api/app/school-education-stage/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
