import type { AuditedEntityDto } from '@abp/ng.core';
import type { Requst } from '../acount-customs/models';
import type { LookUpDTO } from '../look-up/models';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { Student } from '../students/models';
import type { SchoolDepartment } from '../school-departments/models';
import type { Teacher } from '../teachers/models';
import type { SchoolEducationStage } from '../school-education-stages/models';
import type { Classroom } from '../classrooms/models';
import type { SchoolGradeLevel } from '../school-grade-levels/models';
import type { ClassTimetable } from '../calss-timetables/models';
import type { MessagingArea } from '../messaging-areas/models';
import type { SchoolEducationSubject } from '../school-education-subjects/models';
import type { IdentityUser } from '../volo/abp/identity/models';

export interface CreateUpdateSchoolAdminDTO {
  schoolId: string;
  adminId: string;
}

export interface CreateUpdateSchoolDTO {
  name?: string;
  nameAr?: string;
  address?: string;
  addressAr?: string;
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  educationStageId?: string;
  educationRegionId?: string;
}

export interface MemberSchoolDTO {
  id?: string;
  name?: string;
  roleName?: string;
  educationtageId?: string;
  educationStageName?: string;
  educationSubjectId?: string;
  educationSubjectName?: string;
  studyRoomId?: string;
  studyRoomName?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
}

export interface SchoolAdminDTO extends AuditedEntityDto<string> {
  tenantId?: string;
  schoolId?: string;
  adminId?: string;
  requsts: Requst[];
  extraProperties: Record<string, object>;
}

export interface SchoolDTO extends AuditedEntityDto<string> {
  name?: string;
  nameAr?: string;
  address?: string;
  addressAr?: string;
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  educationStageId?: string;
  educationStageName?: string;
  educationRegionId?: string;
  educationRegionName?: string;
  adminEmail?: string;
  educationSubjects: LookUpDTO[];
  departments: LookUpDTO[];
}

export interface School extends AuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  address?: string;
  addressAr?: string;
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  schoolAdmin: SchoolAdmin;
  students: Student[];
  departments: SchoolDepartment[];
  teachers: Teacher[];
  educationStages: SchoolEducationStage[];
  classrooms: Classroom[];
  gradeLevels: SchoolGradeLevel[];
  classTimetables: ClassTimetable[];
  messagingAreas: MessagingArea[];
  educationSubjects: SchoolEducationSubject[];
}

export interface SchoolAdmin extends AuditedAggregateRoot<string> {
  schoolId?: string;
  adminId?: string;
  school: School;
  admin: IdentityUser;
}
