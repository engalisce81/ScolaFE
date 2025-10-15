import type { VIPMemberDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { CreateUpdateVIPMemberDTO } from '../models';

@Injectable({
  providedIn: 'root',
})
export class VIPMemberService {
  apiName = 'Default';
  

  create = (input: CreateUpdateVIPMemberDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, VIPMemberDTO>({
      method: 'POST',
      url: '/api/app/v-iPMember',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/v-iPMember/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, VIPMemberDTO>({
      method: 'GET',
      url: `/api/app/v-iPMember/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<VIPMemberDTO>>({
      method: 'GET',
      url: '/api/app/v-iPMember',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateVIPMemberDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, VIPMemberDTO>({
      method: 'PUT',
      url: `/api/app/v-iPMember/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
