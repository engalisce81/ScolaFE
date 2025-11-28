import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { School } from '../schools/models';

export interface CreateUpdateMessagingAreaDTO {
  name: string;
  messagingAreaTypeId: string;
  messagingAreaRefId: string;
  schoolId?: string;
}

export interface CreateUpdateMessagingAreaSuperVisorDto {
  schoolId: string;
  mesagingAreaName: string;
  logoUrl?: string;
  userIds: string[];
}

export interface MessagingAreaDTO extends AuditedEntityDto<string> {
  name?: string;
  messagingAreaTypeId?: string;
  messagingAreaRefId?: string;
  schoolId?: string;
}

export interface MessagingAreaListDto {
  messagingAreaId?: string;
  messagingAreaName?: string;
  logoUrl?: string;
  logoUrls: string[];
}

export interface MessagingAreaSuperVisorDto {
  mesaginAreaName?: string;
  logoUrl?: string;
  totalCount: number;
  users: UserSelectDto[];
}

export interface UserSelectDto {
  userId?: string;
  userName?: string;
  logoUrl?: string;
  isGeneralSupervisor: boolean;
  isRegulerSupervisor: boolean;
  isSelected: boolean;
}

export interface UserSupervisorDto {
  userId?: string;
  userName?: string;
  roleName?: string;
  logoUrl?: string;
  isGeneralSupervisor: boolean;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
}

export interface MessagingArea extends AuditedAggregateRoot<string> {
  name?: string;
  messagingAreaRefId?: string;
  schoolId?: string;
  isNotActive: boolean;
  messagingAreaTypeId?: string;
  messagingAreaType: MessagingAreaType;
  school: School;
}

export interface MessagingAreaType extends AuditedAggregateRoot<string> {
  name?: string;
  messagingAreas: MessagingArea[];
}
