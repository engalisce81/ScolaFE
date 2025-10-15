import type { EntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { IdentityUser } from '../volo/abp/identity/models';
import type { Classroom } from '../classrooms/models';

export interface CreateUpdateStudentClassroomDTO {
  userId?: string;
  classroomId?: string;
  isAccept: boolean;
}

export interface StudentClassroomDTO extends EntityDto<string> {
  userId?: string;
  classroomId?: string;
  isAccept: boolean;
}

export interface StudentClassroom extends AuditedAggregateRoot<string> {
  userId?: string;
  classroomId?: string;
  isAccept: boolean;
  user: IdentityUser;
  classroom: Classroom;
}
