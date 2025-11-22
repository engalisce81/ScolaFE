import type { AccountVisibility } from '../acount-customs/models';
import type { AuditedEntityDto } from '@abp/ng.core';
import type { LookUpDTO } from '../look-up/models';

export interface CreateUpdatePrivateClassDTO {
  userId?: string;
  logoURL?: string;
  name: string;
  description?: string;
  isAcceptEnter: boolean;
  isMychoolOnly: boolean;
  privateClassVisibilities: AccountVisibility[];
  educationStageIds: string[];
}

export interface CreateUpdatePrivateClassSubscribeDTO {
  privateClassId?: string;
  userId?: string;
  isAccept: boolean;
}

export interface PrivateClassDTO extends AuditedEntityDto<string> {
  userId?: string;
  logoURL?: string;
  name?: string;
  description?: string;
  isAcceptEnter: boolean;
  isMychoolOnly: boolean;
  privateClassVisibilities: AccountVisibility[];
  educationStages: LookUpDTO[];
}

export interface PrivateClassSubscribeDTO extends AuditedEntityDto<string> {
  privateClassId?: string;
  userId?: string;
  isAccept: boolean;
}

export interface PrivateclassMobDTO {
  privateClassId?: string;
  nameCreator?: string;
  name?: string;
  logoURL?: string;
  logoURLSubscribers: string[];
  isRequestJoin: boolean;
  requestJoinCount: number;
  messagingAreaId?: string;
  messagingAreaName?: string;
  isNotActive: boolean;
}

export interface SubscriberMobDTO {
  userId?: string;
  privateClassId?: string;
  gradeLevelId?: string;
  educatinoStageId?: string;
  schoolId?: string;
  schoolName?: string;
  privateclassName?: string;
  userName?: string;
  classroomName?: string;
  gradeLevelName?: string;
  educatinoStageName?: string;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
  logoUrl?: string;
}
