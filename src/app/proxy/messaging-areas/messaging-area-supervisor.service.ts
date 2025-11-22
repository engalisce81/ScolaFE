import type { CreateUpdateMessagingAreaSuperVisorDto, MessagingAreaListDto, MessagingAreaSuperVisorDto, UserSupervisorDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MessagingAreaSupervisorService {
  apiName = 'Default';
  

  create = (input: CreateUpdateMessagingAreaSuperVisorDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessagingAreaSuperVisorDto>({
      method: 'POST',
      url: '/api/app/messaging-area-supervisor',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (messagingAreaId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: '/api/app/messaging-area-supervisor',
      params: { messagingAreaId },
    },
    { apiName: this.apiName,...config });
  

  get = (messagingAreaId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessagingAreaSuperVisorDto>({
      method: 'GET',
      url: '/api/app/messaging-area-supervisor',
      params: { messagingAreaId },
    },
    { apiName: this.apiName,...config });
  

  getMessagingAreaSupervisorMemberBySkipCountAndMaxResultCountAndSearchAndMessagingAreaId = (skipCount: number, maxResultCount: number, search: string, messagingAreaId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UserSupervisorDto>>({
      method: 'GET',
      url: `/api/app/messaging-area-supervisor/messaging-area-supervisor-member/${messagingAreaId}`,
      params: { skipCount, maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  getSupervisorsBySkipCountAndMaxResultCountAndSchoolIdAndSearchAndIsGeneral = (skipCount: number, maxResultCount: number, schoolId: string, search: string, isGeneral: boolean, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<UserSupervisorDto>>({
      method: 'GET',
      url: `/api/app/messaging-area-supervisor/supervisors/${schoolId}`,
      params: { skipCount, maxResultCount, search, isGeneral },
    },
    { apiName: this.apiName,...config });
  

  getVisibleMessagingAreas = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessagingAreaListDto[]>({
      method: 'GET',
      url: '/api/app/messaging-area-supervisor/visible-messaging-areas',
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateMessagingAreaSuperVisorDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessagingAreaSuperVisorDto>({
      method: 'PUT',
      url: `/api/app/messaging-area-supervisor/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
