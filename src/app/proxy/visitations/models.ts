import type { FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { IdentityUser } from '../volo/abp/identity/models';
import type { Session } from '../sessions/models';
import type { School } from '../schools/models';
import type { AcademicDepartment } from '../academic-departments/models';
import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateVisitationDTO {
  lessonTitle: string;
  visitationDate: string;
  notes: string;
  userId: string;
  sessionId: string;
  logoURL?: string;
  schoolId: string;
  departmentId: string;
}

export interface Visitation extends FullAuditedAggregateRoot<string> {
  lessonTitle?: string;
  visitationDate?: string;
  notes?: string;
  userId?: string;
  sessionId?: string;
  schoolId?: string;
  departmentId?: string;
  user: IdentityUser;
  session: Session;
  school: School;
  department: AcademicDepartment;
}

export interface VisitationDTO extends AuditedEntityDto<string> {
  lessonTitle?: string;
  visitationDate?: string;
  notes?: string;
  creatorId?: string;
  userId?: string;
  sessionId?: string;
  educationStageId?: string;
  educationSubjectId?: string;
  userName?: string;
  creatorName?: string;
  sessionName?: string;
  educationStageName?: string;
  educationSubjectName?: string;
  logoURL?: string;
  logoUserURL?: string;
  logoUrlCreator?: string;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
}
