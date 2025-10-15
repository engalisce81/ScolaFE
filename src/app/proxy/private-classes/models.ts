import type { AccountVisibility } from '../acount-customs/models';
import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdatePrivateClassDTO {
  userId?: string;
  logoURL?: string;
  name: string;
  description?: string;
  educationStageId?: string;
  isAcceptEnter: boolean;
  isMychoolOnly: boolean;
  privateClassVisibilities: AccountVisibility[];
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
  educationStageId?: string;
  isAcceptEnter: boolean;
  isMychoolOnly: boolean;
  privateClassVisibilities: AccountVisibility[];
}

export interface PrivateClassSubscribeDTO extends AuditedEntityDto<string> {
  privateClassId?: string;
  userId?: string;
  isAccept: boolean;
}

export interface PrivateclassMobDTO {
  privateClassId?: string;
  name?: string;
  logoURL?: string;
  logoURLSubscribers: string[];
}

export interface SubscriberMobDTO {
  userId?: string;
  privateClassId?: string;
  gradeLevelId?: string;
  educatinoStageId?: string;
  privateclassName?: string;
  userName?: string;
  classroomName?: string;
  gradeLevelName?: string;
  educatinoStageName?: string;
}
