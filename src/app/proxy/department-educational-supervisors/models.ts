import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { AcademicDepartment } from '../academic-departments/models';
import type { IdentityUser } from '../volo/abp/identity/models';

export interface CreateUpdateDepartmentEducationalSupervisorDTO {
  schoolId?: string;
  departmentId?: string;
  educationalSupervisorId?: string;
  isAccept: boolean;
}

export interface DepartmentEducationalSupervisorDTO extends AuditedEntityDto<string> {
  schoolId?: string;
  departmentId?: string;
  educationalSupervisorId?: string;
  schoolName?: string;
  departmentName?: string;
  educationalSupervisorName?: string;
  isAccept: boolean;
}

export interface DepartmentEducationalSupervisor extends AuditedAggregateRoot<string> {
  schoolId?: string;
  departmentId?: string;
  educationalSupervisorId?: string;
  department: AcademicDepartment;
  educationalSupervisor: IdentityUser;
  isAccept: boolean;
}
