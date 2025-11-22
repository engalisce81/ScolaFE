import type { LookUpPublicationDTO } from '../look-up/models';
import type { AuditedEntityDto, EntityDto, PagedResultDto } from '@abp/ng.core';

export interface CreateUpdateTeachTalkPostSereenDTO {
  tittle?: string;
  content?: string;
  imageURL?: string;
  isVisible: boolean;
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
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
  isGeneralSupervisor: boolean;
  isRegularSuperVisor: boolean;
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
  likeCount: number;
}

export interface TeachTalkPostDTO extends AuditedEntityDto<string> {
  schoolId?: string;
  userId?: string;
  tittle?: string;
  content?: string;
  createdAt?: string;
  userName?: string;
  logoUrl?: string;
  isVisible: boolean;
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
  roleName?: string;
  alreadyLike: boolean;
  likeCount: number;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
}
