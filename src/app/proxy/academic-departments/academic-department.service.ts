import type { AcademicDepartmentDTO, AcademicDepartmentSupervisorDto, CreateUpdateAcademicDepartmentDTO, CreateUpdateAcademicDepartmentSupervisorDto, DepartmentHomeDTO, DepartmentInfoDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { PublicationMobDTO } from '../classrooms/models';
import type { LookUpDTO } from '../look-up/models';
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
  

  getDepartmentsWithSchoolBySkipCountAndMaxResultCountAndMaxLogoUrlCountAndSchoolIdAndSearch = (skipCount: number, maxResultCount: number, maxLogoUrlCount: number, schoolId: string, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<DepartmentHomeDTO>>({
      method: 'GET',
      url: `/api/app/academic-department/departments-with-school/${schoolId}`,
      params: { skipCount, maxResultCount, maxLogoUrlCount, search },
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
  

  getListRequestSupervisor = (skipCount: number, maxResultCount: number, search: string, schoolId: string, departmentId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<AcademicDepartmentSupervisorDto>>({
      method: 'GET',
      url: '/api/app/academic-department/request-supervisor',
      params: { skipCount, maxResultCount, search, schoolId, departmentId },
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
  

  getVisitation = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, VisitationDTO>({
      method: 'GET',
      url: `/api/app/academic-department/${id}/visitation`,
    },
    { apiName: this.apiName,...config });
  

  getVisitationList = (skipCount: number, maxResultCount: number, departmentId: string, schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<VisitationDTO>>({
      method: 'GET',
      url: '/api/app/academic-department/visitation-list',
      params: { skipCount, maxResultCount, departmentId, schoolId },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateAcademicDepartmentDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AcademicDepartmentDTO>({
      method: 'PUT',
      url: `/api/app/academic-department/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updateRequestSupervisor = (input: CreateUpdateAcademicDepartmentSupervisorDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'PUT',
      url: '/api/app/academic-department/request-supervisor',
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
