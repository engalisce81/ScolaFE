import type { ImageDTO, LangProfialDTO, PasswordDTO, ProfialChangeAllDTO, ProfialDTO, ProfileVisibiltyDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { AccountVisibility } from '../acount-customs/models';
import type { ResponseAPI, UserDataDTO } from '../global/models';
import type { MyProfialTeachTalkPostDTO } from '../teach-talk-posts/models';

@Injectable({
  providedIn: 'root',
})
export class ProfileUserService {
  apiName = 'Default';
  

  changeEducationStageByInput = (input: ProfialDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'POST',
      url: '/api/app/profile-user/change-education-stage',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changeEductionSubjectByInput = (input: ProfialDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'POST',
      url: '/api/app/profile-user/change-eduction-subject',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changeGradeLevelByInput = (input: ProfialDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'POST',
      url: '/api/app/profile-user/change-grade-level',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changeImageByInput = (input: ImageDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'POST',
      url: '/api/app/profile-user/change-image',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changeLangByInput = (input: LangProfialDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'POST',
      url: '/api/app/profile-user/change-lang',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changePasswordByInput = (input: PasswordDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: '/api/app/profile-user/change-password',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changeSchoolByInput = (input: ProfialDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'POST',
      url: '/api/app/profile-user/change-school',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changeallDataprofialtoanyroleByInput = (input: ProfialChangeAllDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'POST',
      url: '/api/app/profile-user/changeall-dataprofialtoanyrole',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  deleteUserByUserId = (userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/profile-user/user/${userId}`,
    },
    { apiName: this.apiName,...config });
  

  getAccountVisibility = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, AccountVisibility[]>({
      method: 'GET',
      url: '/api/app/profile-user/account-visibility',
    },
    { apiName: this.apiName,...config });
  

  getImageVisibility = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, AccountVisibility[]>({
      method: 'GET',
      url: '/api/app/profile-user/image-visibility',
    },
    { apiName: this.apiName,...config });
  

  getMessageVisibility = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, AccountVisibility[]>({
      method: 'GET',
      url: '/api/app/profile-user/message-visibility',
    },
    { apiName: this.apiName,...config });
  

  getMyProfialByInputAndUserId = (input: PagedAndSortedResultRequestDto, userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MyProfialTeachTalkPostDTO>({
      method: 'GET',
      url: `/api/app/profile-user/my-profial/${userId}`,
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getTeachTalkVisibility = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, AccountVisibility[]>({
      method: 'GET',
      url: '/api/app/profile-user/teach-talk-visibility',
    },
    { apiName: this.apiName,...config });
  

  updateAccountVisibilityByInput = (input: ProfileVisibiltyDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'PUT',
      url: '/api/app/profile-user/account-visibility',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updateImageVisibilityByInput = (input: ProfileVisibiltyDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'PUT',
      url: '/api/app/profile-user/image-visibility',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updateMessageVisibilityByInput = (input: ProfileVisibiltyDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'PUT',
      url: '/api/app/profile-user/message-visibility',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  updateTeachTalkVisibilityByInput = (input: ProfileVisibiltyDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResponseAPI<UserDataDTO>>({
      method: 'PUT',
      url: '/api/app/profile-user/teach-talk-visibility',
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
