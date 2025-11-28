import type { AuditedEntityDto } from '@abp/ng.core';
import type { LookUpDTO } from '../look-up/models';
import type { FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { Student } from '../students/models';
import type { Teacher } from '../teachers/models';
import type { Classroom } from '../classrooms/models';
import type { ClassTimetable } from '../calss-timetables/models';
import type { MessagingArea } from '../messaging-areas/models';
import type { IdentityUser } from '../volo/abp/identity/models';
import type { AcademicDepartment } from '../academic-departments/models';
import type { EducationStage, GradeLevel } from '../education-stages/models';
import type { EducationSubject } from '../education-subjects/models';

export interface CreateUpdateSchoolDTO {
  name: string;
  nameAr: string;
  address: string;
  addressAr: string;
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  educationStageId: string;
  educationRegionId: string;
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

export interface School extends FullAuditedAggregateRoot<string> {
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

export interface SchoolAdmin extends FullAuditedAggregateRoot<string> {
  schoolId?: string;
  adminId?: string;
  school: School;
  admin: IdentityUser;
}

export interface SchoolDepartment extends FullAuditedAggregateRoot<string> {
  schoolId?: string;
  departmentId?: string;
  school: School;
  department: AcademicDepartment;
}

export interface SchoolEducationStage extends FullAuditedAggregateRoot<string> {
  schoolId?: string;
  educationStageId?: string;
  school: School;
  educationStage: EducationStage;
}

export interface SchoolEducationSubject extends FullAuditedAggregateRoot<string> {
  schoolId?: string;
  educationSubjectId?: string;
  school: School;
  educationSubject: EducationSubject;
}

export interface SchoolGradeLevel extends FullAuditedAggregateRoot<string> {
  schoolId?: string;
  gradeLevelId?: string;
  school: School;
  gradeLevel: GradeLevel;
}
