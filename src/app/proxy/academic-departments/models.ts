import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { SchoolDepartment } from '../school-departments/models';
import type { Teacher } from '../teachers/models';
import type { EducationSubject } from '../education-subjects/models';
import type { DepartmentEducationalSupervisor } from '../department-educational-supervisors/models';

export interface AcademicDepartmentDTO extends AuditedEntityDto<string> {
  name?: string;
  tenantId?: string;
}

export interface AcademicDepartmentHeadDTO extends EntityDto<string> {
  tenantId?: string;
  academicDepartmentId?: string;
  schoolId?: string;
  headId?: string;
  approvalStatus: boolean;
}

export interface CreateUpdateAcademicDepartmentDTO {
  name: string;
}

export interface CreateUpdateAcademicDepartmentHeadDTO {
  academicDepartmentId: string;
  schoolId: string;
  headId: string;
  approvalStatus: boolean;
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
  mesaginAreaId?: string;
}

export interface AcademicDepartment extends AuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  schools: SchoolDepartment[];
  teachers: Teacher[];
  educationSubjects: EducationSubject[];
  educationalSupervisors: DepartmentEducationalSupervisor[];
}
