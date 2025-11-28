import type { AuditedAggregateRoot, FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { Teacher } from '../teachers/models';
import type { Classroom } from '../classrooms/models';

export interface RegularSupervisor extends FullAuditedAggregateRoot<string> {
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
