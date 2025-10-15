import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { School } from '../schools/models';
import type { EducationStage } from '../education-stages/models';

export interface CreateUpdateSchoolEducationStageDTO {
  schoolId?: string;
  educationStageId?: string;
}

export interface SchoolEducationStageDTO extends AuditedEntityDto<string> {
  schoolId?: string;
  educationStageId?: string;
  schoolName?: string;
  educationStageName?: string;
}

export interface SchoolEducationStage extends AuditedAggregateRoot<string> {
  schoolId?: string;
  educationStageId?: string;
  school: School;
  educationStage: EducationStage;
}
