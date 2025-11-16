import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { SchoolEducationStage } from '../school-education-stages/models';
import type { Classroom } from '../classrooms/models';
import type { EducationSubject } from '../education-subjects/models';
import type { SchoolGradeLevel } from '../school-grade-levels/models';
import type { ClassTimetable } from '../calss-timetables/models';

export interface CreateUpdateEducationStageDTO {
  name: string;
  nameAr: string;
}

export interface CreateUpdateGradeLevelDTO {
  name: string;
  nameAr: string;
  educationStageId?: string;
}

export interface EducationStageDTO extends AuditedEntityDto<string> {
  name?: string;
  nameAr?: string;
}

export interface GradeLevelDTO extends AuditedEntityDto<string> {
  name?: string;
  nameAr?: string;
  educationStageId?: string;
  educationStageName?: string;
}

export interface EducationStage extends AuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  schools: SchoolEducationStage[];
  classrooms: Classroom[];
  educationSubjects: EducationSubject[];
  gradeLevels: GradeLevel[];
}

export interface GradeLevel extends AuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  educationStageId?: string;
  educationStage: EducationStage;
  classrooms: Classroom[];
  educationSubjects: EducationSubject[];
  schools: SchoolGradeLevel[];
  classTimetables: ClassTimetable[];
}
