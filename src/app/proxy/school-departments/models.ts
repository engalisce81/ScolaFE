import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { School } from '../schools/models';
import type { AcademicDepartment } from '../academic-departments/models';

export interface CreateUpdateSchoolDepartmentDTO {
  schoolId?: string;
  departmentId?: string;
}

export interface SchoolDepartmentDTO extends AuditedEntityDto<string> {
  schoolId?: string;
  departmentId?: string;
  schoolName?: string;
  departmentName?: string;
}

export interface SchoolDepartment extends AuditedAggregateRoot<string> {
  schoolId?: string;
  departmentId?: string;
  school: School;
  department: AcademicDepartment;
}
