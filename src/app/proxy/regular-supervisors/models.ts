import type { AuditedEntityDto } from '@abp/ng.core';
import type { LookUpDTO } from '../look-up/models';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { Teacher } from '../teachers/models';
import type { Classroom } from '../classrooms/models';

export interface CreateUpdateRegularSupervisorClassesDTO {
  regularSupervisorId: string;
  classId?: string;
}

export interface CreateUpdateRegularSupervisorDTO extends AuditedEntityDto<string> {
  name: string;
}

export interface RegularSupervisorClassesDTO extends AuditedEntityDto<string> {
  tenantId?: string;
  regularSupervisorId?: string;
  classId?: string;
}

export interface RegularSupervisorDTO extends AuditedEntityDto<string> {
  tenantId?: string;
  name?: string;
  regularSupervisorClasses: LookUpDTO[];
}

export interface RegularSupervisor extends AuditedAggregateRoot<string> {
  name?: string;
  teacher: Teacher;
  regularSupervisorClasses: RegularSupervisorClasses[];
}

export interface RegularSupervisorClasses extends AuditedAggregateRoot<string> {
  regularSupervisorId?: string;
  classId?: string;
  class: Classroom;
  regularSupervisor: RegularSupervisor;
}
