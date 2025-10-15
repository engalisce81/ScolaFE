import type { AccountVisibility } from '../acount-customs/models';
import type { LookUpPublicationDTO } from '../look-up/models';
import type { EntityDto, PagedResultDto } from '@abp/ng.core';

export interface CreateUpdateTeachTalkPostSereenDTO {
  tittle?: string;
  content?: string;
  imageURL?: string;
  visibilities: AccountVisibility[];
}

export interface MyProfialTeachTalkPostDTO {
  userId?: string;
  logoURL?: string;
  follower: number;
  following: number;
  nameUser?: string;
  roleName?: string;
  schoolName?: string;
  alreadyFollower: boolean;
  teachTalksLogoURL: LookUpPublicationDTO[];
  totalCount: number;
}

export interface MyTeachTalkPostPagedResultScreenDTO {
  userId?: string;
  nameUser?: string;
  imageUrlUser?: string;
  myTeachTalkPostScreens: PagedResultDto<MyTeachTalkPostScreenDTO>;
}

export interface MyTeachTalkPostScreenDTO extends EntityDto<string> {
  tittle?: string;
  content?: string;
  imageURLTeachTalkPost?: string;
}

export interface TeachTalkPostScreanDTO extends EntityDto<string> {
  userId?: string;
  nameUser?: string;
  imageURLUser?: string;
  schoolId?: string;
  createdAt?: string;
  tittle?: string;
  content?: string;
  imageURLTeachTalk?: string;
  isActivity: boolean;
  isLocal: boolean;
  likesCount: number;
  roleName?: string;
  alreadyLike: boolean;
}
