import type { CreateUpdateStudentClassroomDTO, StudentClassroomDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudentClassroomService {
  apiName = 'Default';
  

  create = (input: CreateUpdateStudentClassroomDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudentClassroomDTO>({
      method: 'POST',
      url: '/api/app/student-classroom',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/student-classroom/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudentClassroomDTO>({
      method: 'GET',
      url: `/api/app/student-classroom/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<StudentClassroomDTO>>({
      method: 'GET',
      url: '/api/app/student-classroom',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateStudentClassroomDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudentClassroomDTO>({
      method: 'PUT',
      url: `/api/app/student-classroom/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
