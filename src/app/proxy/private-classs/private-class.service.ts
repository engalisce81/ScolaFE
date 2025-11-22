import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { AccountVisibility } from '../acount-customs/models';
import type { CreateUpdatePrivateClassDTO, CreateUpdatePrivateClassSubscribeDTO, PrivateClassDTO, PrivateClassSubscribeDTO, PrivateclassMobDTO, SubscriberMobDTO } from '../private-classes/models';
import type { PrivateclassesHomeDTO } from '../scola-mobiles/models';

@Injectable({
  providedIn: 'root',
})
export class PrivateClassService {
  apiName = 'Default';
  

  createMyPrivateClass = (input: CreateUpdatePrivateClassDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PrivateClassDTO>({
      method: 'POST',
      url: '/api/app/private-class/my-private-class',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  createPrivateClassSubscribeByPrivateclassId = (privateclassId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PrivateClassSubscribeDTO>({
      method: 'POST',
      url: `/api/app/private-class/private-class-subscribe/${privateclassId}`,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/private-class/${id}`,
    },
    { apiName: this.apiName,...config });
  

  deletePrivateClassSubscribeByInput = (input: CreateUpdatePrivateClassSubscribeDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: '/api/app/private-class/private-class-subscribe',
      params: { privateClassId: input.privateClassId, userId: input.userId, isAccept: input.isAccept },
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PrivateClassDTO>({
      method: 'GET',
      url: `/api/app/private-class/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getHomePrivateclassesBySearchAndSkipCountAndMaxCountAndAlreadyJoin = (search: string, skipCount: number, maxCount: number, alreadyJoin: boolean, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PrivateclassesHomeDTO>>({
      method: 'GET',
      url: '/api/app/private-class/home-privateclasses',
      params: { search, skipCount, maxCount, alreadyJoin },
    },
    { apiName: this.apiName,...config });
  

  getMyPeivateclasses = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PrivateclassMobDTO>>({
      method: 'GET',
      url: '/api/app/private-class/my-peivateclasses',
    },
    { apiName: this.apiName,...config });
  

  getMySubscriberByPrivateclassIdAndSkipCountAndMaxResultCountAndSearch = (privateclassId: string, skipCount: number, maxResultCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SubscriberMobDTO>>({
      method: 'GET',
      url: `/api/app/private-class/my-subscriber/${privateclassId}`,
      params: { skipCount, maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  getNeedsubscriberByPrivateclassIdAndSkipCountAndMaxResultCountAndSearch = (privateclassId: string, skipCount: number, maxResultCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SubscriberMobDTO>>({
      method: 'GET',
      url: `/api/app/private-class/needsubscriber/${privateclassId}`,
      params: { skipCount, maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  getPrivateclassVisibilites = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<AccountVisibility>>({
      method: 'GET',
      url: '/api/app/private-class/privateclass-visibilites',
    },
    { apiName: this.apiName,...config });
  

  updateMyPrivateclass = (id: string, input: CreateUpdatePrivateClassDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PrivateClassDTO>({
      method: 'PUT',
      url: `/api/app/private-class/${id}/my-privateclass`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updatePrivateClassSubscribeByInput = (input: CreateUpdatePrivateClassSubscribeDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PrivateClassSubscribeDTO>({
      method: 'PUT',
      url: '/api/app/private-class/private-class-subscribe',
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
