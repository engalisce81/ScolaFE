import type { CreateUpdateTeacherDTO, TeacherDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { Requst } from '../acount-customs/models';
import type { UnitTeacher } from '../unit-teachers/models';
import type { UnitDTO } from '../units/models';

@Injectable({
  providedIn: 'root',
})
export class TeacherService {
  apiName = 'Default';
  

  acceptRequestByRequst = (requst: Requst, config?: Partial<Rest.Config>) =>
    this.restService.request<any, Requst>({
      method: 'POST',
      url: '/api/app/teacher/accept-request',
      body: requst,
    },
    { apiName: this.apiName,...config });
  

  create = (input: CreateUpdateTeacherDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeacherDTO>({
      method: 'POST',
      url: '/api/app/teacher',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/teacher/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeacherDTO>({
      method: 'GET',
      url: `/api/app/teacher/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<TeacherDTO>>({
      method: 'GET',
      url: '/api/app/teacher',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getUnitTeacher = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UnitTeacher>>({
      method: 'GET',
      url: '/api/app/teacher/unit-teacher',
    },
    { apiName: this.apiName,...config });
  

  getUnits = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UnitDTO>>({
      method: 'GET',
      url: '/api/app/teacher/units',
    },
    { apiName: this.apiName,...config });
  

  getUnitsWithTeacherBySkipCountAndMaxCountAndUserId = (skipCount: number, maxCount: number, userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UnitDTO>>({
      method: 'GET',
      url: `/api/app/teacher/units-with-teacher/${userId}`,
      params: { skipCount, maxCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateTeacherDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeacherDTO>({
      method: 'PUT',
      url: `/api/app/teacher/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
