import type { RegisterDto } from '../volo/abp/account/models';

export interface AccountVisibility {
  key: number;
  roleName?: string;
  isVisible: boolean;
}

export interface EmailDTO {
  email?: string;
}

export interface PhoneDTO {
  userName?: string;
  idToken?: string;
  newPassword?: string;
}

export interface RegisterDTO extends RegisterDto {
  fullName?: string;
  schoolId?: string;
  accountTypeId?: string;
  departmentId?: string;
  gender: boolean;
  educationSubjectId?: string;
  educationStageId?: string;
  gradeLevelId?: string;
  educationRegionId?: string;
  studyRoomId?: string;
  educationStageIds: string[];
}

export interface Requst {
  userId?: string;
  schoolId?: string;
  recipientId?: string;
  classRoomId?: string;
  isAccept: boolean;
}

export interface ResetPaswordDTO {
  email?: string;
  code?: string;
  newPassword?: string;
}
