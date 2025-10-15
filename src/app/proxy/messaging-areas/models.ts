import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { School } from '../schools/models';

export interface CreateUpdateMessagingAreaDTO {
  name?: string;
  messagingAreaTypeId?: string;
  messagingAreaRefId?: string;
  schoolId?: string;
}

export interface MessagingAreaDTO extends AuditedEntityDto<string> {
  name?: string;
  messagingAreaTypeId?: string;
  messagingAreaRefId?: string;
  schoolId?: string;
}

export interface MessagingArea extends AuditedAggregateRoot<string> {
  name?: string;
  messagingAreaRefId?: string;
  schoolId?: string;
  messagingAreaTypeId?: string;
  messagingAreaType: MessagingAreaType;
  school: School;
}

export interface MessagingAreaType extends AuditedAggregateRoot<string> {
  name?: string;
  messagingAreas: MessagingArea[];
}
