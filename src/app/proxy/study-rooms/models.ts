import type { EntityDto } from '@abp/ng.core';
import type { FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { Classroom } from '../classrooms/models';

export interface CreateUpdateStudyRoomDTO {
  name: string;
  nameAr: string;
}

export interface StudyRoomDTO extends EntityDto<string> {
  name?: string;
  nameAr?: string;
}

export interface StudyRoom extends FullAuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  classrooms: Classroom[];
}
