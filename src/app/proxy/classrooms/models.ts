import type { AuditedEntityDto } from '@abp/ng.core';
import type { FullAuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { EducationStage, GradeLevel } from '../education-stages/models';
import type { School } from '../schools/models';
import type { RegularSupervisorClasses } from '../regular-supervisors/models';
import type { IdentityUser } from '../volo/abp/identity/models';
import type { StudyRoom } from '../study-rooms/models';

export interface ClassroomDTO extends AuditedEntityDto<string> {
  name?: string;
  logoURL?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  educationStageId?: string;
  educationStageName?: string;
  studyRoomId?: string;
  studyRoomName?: string;
  schoolId?: string;
  schoolName?: string;
  classTimetableId?: string;
  userId?: string;
  creatorName?: string;
}

export interface ClassroomMobDTO {
  id?: string;
  userId?: string;
  name?: string;
  logoURL?: string;
  studyRoomId?: string;
  studyRoomName?: string;
  logoURLSubscriber: string[];
  isRequestJoin: boolean;
  requestJoinCount: number;
}

export interface CreateUpdateClassroomDTO {
  name: string;
  logoURL?: string;
  educationStageId: string;
  studyRoomId: string;
  gradelevelId?: string;
}

export interface PublicationMobDTO extends AuditedEntityDto<string> {
  refId?: string;
  description?: string;
  isAttention: boolean;
}

export interface RequestMobDTO {
  userId?: string;
  classroomId?: string;
  gradeLevelId?: string;
  educatinoStageId?: string;
  userName?: string;
  classroomName?: string;
  gradeLevelName?: string;
  educatinoStageName?: string;
  isSpecialCase: boolean;
  caseDescrition?: string;
  isTeacherCanShowCase: boolean;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
  logoUrl?: string;
}

export interface StudentMobDTO {
  userId?: string;
  classroomId?: string;
  gradeLevelId?: string;
  educatinoStageId?: string;
  userName?: string;
  classroomName?: string;
  gradeLevelName?: string;
  educatinoStageName?: string;
  isSpecialCase: boolean;
  caseDescription?: string;
  isTeacherCanShowCase: boolean;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
  logoUrl?: string;
}

export interface Classroom extends FullAuditedAggregateRoot<string> {
  name?: string;
  gradeLevelId?: string;
  educationStageId?: string;
  schoolId?: string;
  userId?: string;
  classTimetableId?: string;
  studyRoomId?: string;
  isAllowEntry: boolean;
  gradeLevel: GradeLevel;
  educationStage: EducationStage;
  school: School;
  regularSupervisorClasses: RegularSupervisorClasses;
  user: IdentityUser;
  studyRoom: StudyRoom;
}
