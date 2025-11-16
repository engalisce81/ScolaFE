import type { CreateUpdateUnitTeacherDTO, UnitTeacherDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UnitTeacherService {
  apiName = 'Default';
  

  create = (input: CreateUpdateUnitTeacherDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, UnitTeacherDTO>({
      method: 'POST',
      url: '/api/app/unit-teacher',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/unit-teacher/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, UnitTeacherDTO>({
      method: 'GET',
      url: `/api/app/unit-teacher/${id}`,
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateUnitTeacherDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, UnitTeacherDTO>({
      method: 'PUT',
      url: `/api/app/unit-teacher/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
