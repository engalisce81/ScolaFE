import type { AccountVisibility } from '../acount-customs/models';

export interface ImageDTO {
  newImage?: string;
}

export interface LangProfialDTO {
  isArLang: boolean;
}

export interface PasswordDTO {
  currentPassword: string;
  newPassword: string;
  repetNewPassword: string;
}

export interface ProfialChangeAllDTO {
  name?: string;
  educationRegionId?: string;
  schoolId?: string;
  educationalRegionId?: string;
  educationStageId?: string;
  gradeLevelId?: string;
  educationSubjectId?: string;
  studyRoomId?: string;
  educationStageIds: string[];
}

export interface ProfileVisibiltyDTO {
  visibilty: VisibiltyDTO;
}

export interface VisibiltyDTO {
  isPublic: boolean;
  isPrivate: boolean;
  visibilites: AccountVisibility[];
}
