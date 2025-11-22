import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { SchoolDepartment } from '../schools/models';
import type { Teacher } from '../teachers/models';
import type { EducationSubject } from '../education-subjects/models';
import type { IdentityUser } from '../volo/abp/identity/models';

export interface AcademicDepartmentDTO extends AuditedEntityDto<string> {
  name?: string;
  tenantId?: string;
}

export interface AcademicDepartmentSupervisorDto {
  userId?: string;
  userName?: string;
  academicDepartmentId?: string;
  academicDepartmentName?: string;
  schoolId?: string;
  schoolName?: string;
  isAccept: boolean;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
}

export interface CreateUpdateAcademicDepartmentDTO {
  name: string;
}

export interface CreateUpdateAcademicDepartmentSupervisorDto {
  userId?: string;
  academicDepartmentId?: string;
  schoolId?: string;
  isAccept: boolean;
}

export interface DepartmentHomeDTO {
  id?: string;
  name?: string;
  messagingAreaId?: string;
  messagingAreaName?: string;
  messagingAreaNonActive: boolean;
  logoURL?: string;
  logoURLs: string[];
}

export interface DepartmentInfoDTO {
  userId?: string;
  userName?: string;
  logoURL?: string;
  roles?: string;
  departmentId?: string;
  departmentName?: string;
  isGenralSupervisor: boolean;
  isRegulerSupervisor: boolean;
  isSupervisor: boolean;
  mesaginAreaId?: string;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
}

export interface AcademicDepartment extends AuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  schools: SchoolDepartment[];
  teachers: Teacher[];
  educationSubjects: EducationSubject[];
  educationalSupervisors: DepartmentEducationalSupervisor[];
}

export interface DepartmentEducationalSupervisor extends AuditedAggregateRoot<string> {
  schoolId?: string;
  departmentId?: string;
  educationalSupervisorId?: string;
  department: AcademicDepartment;
  educationalSupervisor: IdentityUser;
  isAccept: boolean;
}
