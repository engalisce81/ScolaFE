import type { AuditedEntityDto } from '@abp/ng.core';
import type { AccountVisibility } from '../acount-customs/models';
import type { FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { School } from '../schools/models';
import type { EducationSubject } from '../education-subjects/models';

export interface ClassTimetableDTO extends AuditedEntityDto<string> {
  tableName?: string;
  schoolId?: string;
  gradeLevelId?: string;
  url?: string;
  table: ColumnDTO[];
}

export interface ColumnDTO {
  userId?: string;
  rowName?: string;
  rowValues: string[];
}

export interface CreateUpdateClassTimetableDTO {
  tableName: string;
  schoolId?: string;
  gradeLevelId?: string;
  studyRoomId?: string;
  url?: string;
  table: ColumnDTO[];
  editableBy: AccountVisibility[];
}

export interface ClassTimetable extends FullAuditedAggregateRoot<string> {
  tableName?: string;
  gradeLevelId?: string;
  studyRoomId?: string;
  schoolId?: string;
  school: School;
  educationSubjects: EducationSubject[];
}
