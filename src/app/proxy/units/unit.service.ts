import type { CreateUpdateUnitDTO, UnitDTO, UnitInfoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { LookUpDTO } from '../look-up/models';

@Injectable({
  providedIn: 'root',
})
export class UnitService {
  apiName = 'Default';
  

  create = (input: CreateUpdateUnitDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, UnitDTO>({
      method: 'POST',
      url: '/api/app/unit',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/unit/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getTeachersByDepartmentAndSchoolLookup = (departmentId: string, schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/unit/teachers-by-department-and-school-lookup',
      params: { departmentId, schoolId },
    },
    { apiName: this.apiName,...config });
  

  getUnitsByDepartmentAndSchoolLookup = (departmentId: string, schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/unit/units-by-department-and-school-lookup',
      params: { departmentId, schoolId },
    },
    { apiName: this.apiName,...config });
  

  getUnitsBySchoolAndDepartment = (schoolId: string, departmentId: string, skipCount: number, maxResultCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UnitDTO>>({
      method: 'GET',
      url: '/api/app/unit/units-by-school-and-department',
      params: { schoolId, departmentId, skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getUnitsWithTeacherBySkipCountAndMaxResultCountAndUserId = (skipCount: number, maxResultCount: number, userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UnitInfoDto>>({
      method: 'GET',
      url: `/api/app/unit/units-with-teacher/${userId}`,
      params: { skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  toggleComplete = (userId: string, unitId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: '/api/app/unit/toggle-complete',
      params: { userId, unitId },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateUnitDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, UnitDTO>({
      method: 'PUT',
      url: `/api/app/unit/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
