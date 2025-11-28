import type { AuditedEntityDto } from '@abp/ng.core';
import type { LookUpDTO } from '../look-up/models';
import type { FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { AcademicDepartment } from '../academic-departments/models';
import type { ClassTimetable } from '../calss-timetables/models';
import type { Teacher } from '../teachers/models';
import type { SchoolEducationSubject } from '../schools/models';

export interface CreateUpdateEducationSubjectDTO {
  name: string;
  nameAr?: string;
  educationStageId: string[];
  gradeLevelId: string[];
  logoUrl?: string;
}

export interface EducationSubjectDTO extends AuditedEntityDto<string> {
  name?: string;
  nameAr?: string;
  logoUrl?: string;
  description?: string;
  educationStages: LookUpDTO[];
  gradeLevels: LookUpDTO[];
  departmentId?: string;
  departmentName?: string;
}

export interface EducationSubject extends FullAuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  description?: string;
  departmentId?: string;
  classTimetableId?: string;
  department: AcademicDepartment;
  classTimetable: ClassTimetable;
  teachers: Teacher[];
  schools: SchoolEducationSubject[];
}
