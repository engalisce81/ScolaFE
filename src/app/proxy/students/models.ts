import type { FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { IdentityUser } from '../volo/abp/identity/models';
import type { School } from '../schools/models';
import type { Classroom } from '../classrooms/models';
import type { EntityDto } from '@abp/ng.core';

export interface EducationalRegion extends FullAuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  students: Student[];
}

export interface Student extends FullAuditedAggregateRoot<string> {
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

export interface StudentClassroom extends FullAuditedAggregateRoot<string> {
  userId?: string;
  classroomId?: string;
  isAccept: boolean;
  user: IdentityUser;
  classroom: Classroom;
}

export interface CreateUpdateStudentClassroomDTO {
  userId: string;
  classroomId: string;
  isAccept: boolean;
}

export interface CreateUpdateStudentDegreeDto {
  userIds: string[];
  classroomId?: string;
}

export interface StudentClassroomDTO extends EntityDto<string> {
  userId?: string;
  classroomId?: string;
  isAccept: boolean;
}

export interface StudentDegreeDto {
  userId?: string;
  name?: string;
  teacherId?: string;
  teacherName?: string;
  teacherLogoUrl?: string;
  classroomId?: string;
  classroomName?: string;
  classroomLogoUrl?: string;
  totalDegree?: string;
}
