import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { EducationStage, GradeLevel } from '../education-stages/models';
import type { EducationSubject } from '../education-subjects/models';

export interface UnitDTO {
  name?: string;
  description?: string;
  dateExplainUnit?: string;
  educationStageId?: string;
  educationStageName?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  educationSubjectId?: string;
  educationSubjectName?: string;
  userId?: string;
  teacherName?: string;
  isComplete: boolean;
}

export interface Unit extends AuditedAggregateRoot<string> {
  name?: string;
  description?: string;
  dateExplainUnit?: string;
  educationStageId?: string;
  gradeLevelId?: string;
  educationSubjectId?: string;
  educationStage: EducationStage;
  gradeLevel: GradeLevel;
  educationSubject: EducationSubject;
}
