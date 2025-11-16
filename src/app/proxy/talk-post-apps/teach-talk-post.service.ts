import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { CreateLikeDTO, LikeDTO, LikerUserDTO } from '../likes/models';
import type { CreateUpdateTeachTalkPostSereenDTO, MyTeachTalkPostPagedResultScreenDTO, TeachTalkPostDTO, TeachTalkPostScreanDTO } from '../teach-talk-posts/models';

@Injectable({
  providedIn: 'root',
})
export class TeachTalkPostService {
  apiName = 'Default';
  

  addfollowerByUserNeedFollowingId = (userNeedFollowingId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/teach-talk-post/follower/${userNeedFollowingId}`,
    },
    { apiName: this.apiName,...config });
  

  createlikeByInput = (input: CreateLikeDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LikeDTO>({
      method: 'POST',
      url: '/api/app/teach-talk-post/like',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  createteachtalkpostscreenByInput = (input: CreateUpdateTeachTalkPostSereenDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeachTalkPostScreanDTO>({
      method: 'POST',
      url: '/api/app/teach-talk-post/teachtalkpostscreen',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/teach-talk-post/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeachTalkPostDTO>({
      method: 'GET',
      url: `/api/app/teach-talk-post/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getLikers = (refId: string, skipCount: number, maxResultCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LikerUserDTO>>({
      method: 'GET',
      url: `/api/app/teach-talk-post/likers/${refId}`,
      params: { skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getmyteachtalkscreensByInput = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MyTeachTalkPostPagedResultScreenDTO>({
      method: 'GET',
      url: '/api/app/teach-talk-post/myteachtalkscreens',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getteachtalkpostById = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeachTalkPostScreanDTO>({
      method: 'GET',
      url: `/api/app/teach-talk-post/${id}/teachtalkpost`,
    },
    { apiName: this.apiName,...config });
  

  getteachtalkpostscreensByInput = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<TeachTalkPostScreanDTO>>({
      method: 'GET',
      url: '/api/app/teach-talk-post/teachtalkpostscreens',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  removefollowerByUserNeedFollowingId = (userNeedFollowingId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/teach-talk-post/follower/${userNeedFollowingId}`,
    },
    { apiName: this.apiName,...config });
  

  updateTeachtalk = (id: string, input: CreateUpdateTeachTalkPostSereenDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeachTalkPostScreanDTO>({
      method: 'PUT',
      url: `/api/app/teach-talk-post/${id}/teachtalk`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
