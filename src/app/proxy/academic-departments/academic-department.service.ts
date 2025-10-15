import type { AcademicDepartmentDTO, CreateUpdateAcademicDepartmentDTO, DepartmentHomeDTO, DepartmentInfoDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { PublicationMobDTO } from '../classrooms/models';
import type { LookUpDTO } from '../look-up/models';
import type { UnitDTO } from '../units/models';
import type { CreateUpdateVisitationDTO, Visitation, VisitationDTO } from '../visitations/models';

@Injectable({
  providedIn: 'root',
})
export class AcademicDepartmentService {
  apiName = 'Default';
  

  create = (input: CreateUpdateAcademicDepartmentDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AcademicDepartmentDTO>({
      method: 'POST',
      url: '/api/app/academic-department',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  createVisitation = (input: CreateUpdateVisitationDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, VisitationDTO>({
      method: 'POST',
      url: '/api/app/academic-department/visitation',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/academic-department/${id}`,
    },
    { apiName: this.apiName,...config });
  

  deleteVisitation = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/academic-department/${id}/visitation`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AcademicDepartmentDTO>({
      method: 'GET',
      url: `/api/app/academic-department/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getDepartmentsWithSchoolBySkipCountAndMaxResultCountAndMaxLogoUrlCountAndSchoolId = (skipCount: number, maxResultCount: number, maxLogoUrlCount: number, schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<DepartmentHomeDTO>>({
      method: 'GET',
      url: `/api/app/academic-department/departments-with-school/${schoolId}`,
      params: { skipCount, maxResultCount, maxLogoUrlCount },
    },
    { apiName: this.apiName,...config });
  

  getDepatmentHeadsBySkipCountAndMaxResultAndDepartmentId = (skipCount: number, maxResult: number, departmentId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<DepartmentInfoDTO>>({
      method: 'GET',
      url: `/api/app/academic-department/depatment-heads/${departmentId}`,
      params: { skipCount, maxResult },
    },
    { apiName: this.apiName,...config });
  

  getDepatmentMemberBySkipCountAndMaxResultAndDepartmentIdAndSchoolId = (skipCount: number, maxResult: number, departmentId: string, schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<DepartmentInfoDTO>>({
      method: 'GET',
      url: '/api/app/academic-department/depatment-member',
      params: { skipCount, maxResult, departmentId, schoolId },
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<AcademicDepartmentDTO>>({
      method: 'GET',
      url: '/api/app/academic-department',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getPublicationsByRefId = (refId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PublicationMobDTO>>({
      method: 'GET',
      url: `/api/app/academic-department/publications/${refId}`,
    },
    { apiName: this.apiName,...config });
  

  getSessionsWithTeacher = (userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: `/api/app/academic-department/sessions-with-teacher/${userId}`,
    },
    { apiName: this.apiName,...config });
  

  getTeacherWithSchoolBySchoolId = (schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: `/api/app/academic-department/teacher-with-school/${schoolId}`,
    },
    { apiName: this.apiName,...config });
  

  getUnitWithSchoolDepartmentBySkipCountAndMaxResultCountAndSchoolIdAndDepartmentId = (skipCount: number, maxResultCount: number, schoolId: string, departmentId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UnitDTO>>({
      method: 'GET',
      url: '/api/app/academic-department/unit-with-school-department',
      params: { skipCount, maxResultCount, schoolId, departmentId },
    },
    { apiName: this.apiName,...config });
  

  getVisitation = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, VisitationDTO>({
      method: 'GET',
      url: `/api/app/academic-department/${id}/visitation`,
    },
    { apiName: this.apiName,...config });
  

  getVisitationList = (skipCount: number, maxResultCount: number, departmentId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<VisitationDTO>>({
      method: 'GET',
      url: `/api/app/academic-department/visitation-list/${departmentId}`,
      params: { skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateAcademicDepartmentDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AcademicDepartmentDTO>({
      method: 'PUT',
      url: `/api/app/academic-department/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updateVisitation = (input: CreateUpdateVisitationDTO, id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, Visitation>({
      method: 'PUT',
      url: `/api/app/academic-department/${id}/visitation`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
