import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot, AuditedEntity } from '../volo/abp/domain/entities/auditing/models';
import type { IdentityUser } from '../volo/abp/identity/models';
import type { School } from '../schools/models';
import type { StudentClassroom } from '../student-classrooms/models';

export interface CreateUpdateStudentDTO {
  userId: string;
  schoolId: string;
  classId?: string;
  educationalRegionId?: string;
  approved: boolean;
  hasSocialCase: boolean;
  caseType?: string;
  caseDescription?: string;
}

export interface StudentDTO extends AuditedEntityDto<string> {
  userId?: string;
  schoolId?: string;
  classId?: string;
  educationalRegionId?: string;
  approved: boolean;
  hasSocialCase: boolean;
  caseType?: string;
  caseDescription?: string;
}

export interface EducationalRegion extends AuditedEntity<string> {
  name?: string;
  nameAr?: string;
  students: Student[];
}

export interface Student extends AuditedAggregateRoot<string> {
  userId?: string;
  schoolId?: string;
  educationalRegionId?: string;
  hasSocialCase: boolean;
  isTeacherCanShow: boolean;
  caseType?: string;
  caseDescription?: string;
  user: IdentityUser;
  school: School;
  educationalRegion: EducationalRegion;
  classrooms: StudentClassroom[];
}
