import type { ClassroomDTO, ClassroomMobDTO, CreateUpdateClassroomDTO, PublicationMobDTO, RequestMobDTO, StudentMobDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { ClassTimetableDTO } from '../calss-timetables/models';
import type { ClassroomHomeDTO } from '../scola-mobiles/models';
import type { CreateUpdateStudentClassroomDTO, CreateUpdateStudentDegreeDto, StudentClassroomDTO, StudentDegreeDto } from '../students/models';

@Injectable({
  providedIn: 'root',
})
export class ClassroomService {
  apiName = 'Default';
  

  createMyclassroomByInput = (input: CreateUpdateClassroomDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClassroomDTO>({
      method: 'POST',
      url: '/api/app/classroom/myclassroom',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  createRequestByClassroomId = (classroomId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudentClassroomDTO>({
      method: 'POST',
      url: `/api/app/classroom/request/${classroomId}`,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/classroom/${id}`,
    },
    { apiName: this.apiName,...config });
  

  deleteRequest = (classroomId: string, userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: '/api/app/classroom/request',
      params: { classroomId, userId },
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClassroomDTO>({
      method: 'GET',
      url: `/api/app/classroom/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getAttentionsByRefId = (refId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PublicationMobDTO>>({
      method: 'GET',
      url: `/api/app/classroom/attentions/${refId}`,
    },
    { apiName: this.apiName,...config });
  

  getDegreeTableByClssroomId = (clssroomId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClassTimetableDTO>({
      method: 'GET',
      url: `/api/app/classroom/degree-table/${clssroomId}`,
    },
    { apiName: this.apiName,...config });
  

  getHomeClassroomsBySearchAndMaxResultCountAndSkipCountAndAlreadyJoin = (search: string, maxResultCount: number, skipCount: number, alreadyJoin: boolean, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClassroomHomeDTO>>({
      method: 'GET',
      url: '/api/app/classroom/home-classrooms',
      params: { search, maxResultCount, skipCount, alreadyJoin },
    },
    { apiName: this.apiName,...config });
  

  getHomeClassroomswithsubjectByMaxResultCountAndSkipCountAndEducationSubjectId = (maxResultCount: number, skipCount: number, educationSubjectId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClassroomHomeDTO>>({
      method: 'GET',
      url: `/api/app/classroom/home-classroomswithsubject/${educationSubjectId}`,
      params: { maxResultCount, skipCount },
    },
    { apiName: this.apiName,...config });
  

  getMyClssroomsByInput = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClassroomMobDTO>>({
      method: 'GET',
      url: '/api/app/classroom/my-clssrooms',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getPublicationsByRefId = (refId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PublicationMobDTO>>({
      method: 'GET',
      url: `/api/app/classroom/publications/${refId}`,
    },
    { apiName: this.apiName,...config });
  

  getRequestByClassroomIdAndSkipCountAndMaxResultCountAndSearch = (classroomId: string, skipCount: number, maxResultCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<RequestMobDTO>>({
      method: 'GET',
      url: `/api/app/classroom/request/${classroomId}`,
      params: { skipCount, maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  getStudentByUserId = (userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudentMobDTO>({
      method: 'GET',
      url: `/api/app/classroom/student/${userId}`,
    },
    { apiName: this.apiName,...config });
  

  getStudentDegre = (classroomId: string, userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudentDegreeDto>({
      method: 'GET',
      url: '/api/app/classroom/student-degre',
      params: { classroomId, userId },
    },
    { apiName: this.apiName,...config });
  

  getStudents = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<StudentMobDTO>>({
      method: 'GET',
      url: '/api/app/classroom/students',
    },
    { apiName: this.apiName,...config });
  

  getStudentsInClassroomByClassroomIdAndSkipCountAndMaxResultCountAndSearch = (classroomId: string, skipCount: number, maxResultCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<StudentMobDTO>>({
      method: 'GET',
      url: `/api/app/classroom/students-in-classroom/${classroomId}`,
      params: { skipCount, maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateClassroomDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClassroomDTO>({
      method: 'PUT',
      url: `/api/app/classroom/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updateDegreeStudent = (input: CreateUpdateStudentDegreeDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'PUT',
      url: '/api/app/classroom/degree-student',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updateRequestByInput = (input: CreateUpdateStudentClassroomDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudentClassroomDTO>({
      method: 'PUT',
      url: '/api/app/classroom/request',
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
