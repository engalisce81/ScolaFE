import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { School } from '../schools/models';
import type { EducationSubject } from '../education-subjects/models';

export interface CreateUpdateSchoolEducationSubjectDTO {
  schoolId?: string;
  educationSubjectId?: string;
}

export interface SchoolEducationSubjectDTO extends AuditedEntityDto<string> {
  schoolId?: string;
  educationSubjectId?: string;
  schoolName?: string;
  educationSubjectName?: string;
}

export interface SchoolEducationSubject extends AuditedAggregateRoot<string> {
  schoolId?: string;
  educationSubjectId?: string;
  school: School;
  educationSubject: EducationSubject;
}
