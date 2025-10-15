import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { School } from '../schools/models';
import type { GradeLevel } from '../education-stages/models';

export interface CreateUpdateSchoolGradeLevelDTO {
  schoolId: string;
  gradeLevelId: string;
}

export interface SchoolGradeLevelDTO extends AuditedEntityDto<string> {
  schoolId?: string;
  gradeLevelId?: string;
  schoolName?: string;
  gradeLevelName?: string;
}

export interface SchoolGradeLevel extends AuditedAggregateRoot<string> {
  schoolId?: string;
  gradeLevelId?: string;
  school: School;
  gradeLevel: GradeLevel;
}
