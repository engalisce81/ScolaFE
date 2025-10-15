import type { LookUpDTO } from '../look-up/models';
import type { AccountVisibility } from '../acount-customs/models';

export interface TokenDTO {
  userName?: string;
  token?: string;
  typeToken?: string;
  expiration: number;
}

export interface TokenResponseDTO {
  token?: string;
  typeToken?: string;
  expiration: number;
  userId?: string;
  name?: string;
  accountTypeId?: string;
  accountTypeName?: string;
  logoURL?: string;
}

export interface UserDataDTO {
  id?: string;
  name?: string;
  email?: string;
  userName?: string;
  accountTypeId?: string;
  accountTypeName?: string;
  accountTypeKey: number;
  roles: LookUpDTO[];
  logoUrl?: string;
  accountVisibilitesDTO: AccountVisibility[];
  teachTackVisibilitiesDTO: AccountVisibility[];
  messageVisibilitiesDTO: AccountVisibility[];
  imageVisibilitiesDTO: AccountVisibility[];
  schoolId?: string;
  schoolName?: string;
  educationStageId?: string;
  educationStgeName?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  studyRoomId?: string;
  studeyRoomName?: string;
  departmentId?: string;
  departmentName?: string;
  educationRegionId?: string;
  educationRegionName?: string;
  educationSubjectId?: string;
  educationSubjectName?: string;
  gender: boolean;
  lang?: string;
  educationStages: LookUpDTO[];
  startSubscribeDate?: string;
  endSubscribeDate?: string;
  departmentMessigingAreaId?: string;
  departmentMessigingAreaName?: string;
  departmentHeadMessigingAreaId?: string;
  departmentHeadMessigingAreaName?: string;
}

export interface UserMobDTO {
  id?: string;
  name?: string;
  logoURL?: string;
}

export interface ResponseAPI<T> {
  success: boolean;
  data: T;
  massege?: string;
}
