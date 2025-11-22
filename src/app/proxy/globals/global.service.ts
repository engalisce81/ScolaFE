import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { TokenDTO, TokenResponseDTO, UserDataDTO, UserMobDTO } from '../global/models';
import type { LookUpDTO } from '../look-up/models';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  apiName = 'Default';
  

  createTokenresponseByInput = (input: TokenDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TokenResponseDTO>({
      method: 'POST',
      url: '/api/app/global/tokenresponse',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  getMessginAreaType = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/global/messgin-area-type',
    },
    { apiName: this.apiName,...config });
  

  getMessgingAreaBySchoolIdAndRefId = (schoolId: string, refId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LookUpDTO>({
      method: 'GET',
      url: '/api/app/global/messging-area',
      params: { schoolId, refId },
    },
    { apiName: this.apiName,...config });
  

  getStudyRoom = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/global/study-room',
    },
    { apiName: this.apiName,...config });
  

  getUser = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, UserMobDTO>({
      method: 'GET',
      url: '/api/app/global/user',
    },
    { apiName: this.apiName,...config });
  

  getUserData = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, UserDataDTO>({
      method: 'GET',
      url: '/api/app/global/user-data',
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
