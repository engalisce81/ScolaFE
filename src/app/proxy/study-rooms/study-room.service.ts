import type { CreateUpdateStudyRoomDTO, StudyRoomDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudyRoomService {
  apiName = 'Default';
  

  create = (input: CreateUpdateStudyRoomDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudyRoomDTO>({
      method: 'POST',
      url: '/api/app/study-room',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/study-room/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudyRoomDTO>({
      method: 'GET',
      url: `/api/app/study-room/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<StudyRoomDTO>>({
      method: 'GET',
      url: '/api/app/study-room',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateStudyRoomDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, StudyRoomDTO>({
      method: 'PUT',
      url: `/api/app/study-room/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
