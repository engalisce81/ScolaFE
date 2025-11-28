import type { LookUpDTO } from '../look-up/models';
import type { ArticalDTO } from '../articales/models';
import type { ColumnDTO } from '../calss-timetables/models';

export interface ClassTimeTableMySchoolDTO {
  id?: string;
  teacherName?: string;
  departmentName?: string;
  educationSubjectName?: string;
  timeTableMySchoolDTO: TimeTableMySchoolDTO;
}

export interface ClassroomHomeDTO {
  classroomId?: string;
  educationStageId?: string;
  userId?: string;
  name?: string;
  teacherName?: string;
  educationStageName?: string;
  subscribers: number;
  logoURl?: string;
  alreadyJoin: boolean;
  alreadyRequest: boolean;
  studyRoomId?: string;
  studyRoomName?: string;
  isRequestJoin: boolean;
  requestJoinCount: number;
}

export interface DepartmentHomeDTO {
  id?: string;
  name?: string;
  messaginAreaId?: string;
  messagingAreaName?: string;
  messagingAreaNonActive: boolean;
  educationStages: LookUpDTO[];
  logoUrl?: string;
  logoURLs: string[];
}

export interface EducationSubjectHomeDTO {
  id?: string;
  name?: string;
  departmentId?: string;
  logoURL?: string;
  logoTeacherURLs: string[];
}

export interface HomeCountDTO {
  skipClassroom: number;
  maxResultClassroom: number;
  skipDepartment: number;
  maxResultDepartment: number;
  skipEducationStage: number;
  maxEducationStage: number;
  skipEducationSubject: number;
  maxResultEducationSubject: number;
  skipTeachTalk: number;
  maxResultTeachTalk: number;
  skipPrivateclass: number;
  maxResultPrivateclass: number;
  skipSchool: number;
  maaxResultSchool: number;
  logoURLCount: number;
}

export interface HomeDTO {
  classroomCount: number;
  classroomHomes: ClassroomHomeDTO[];
  departmentCount: number;
  departmentHomes: DepartmentHomeDTO[];
  educationSubjectCount: number;
  educationSubjects: EducationSubjectHomeDTO[];
  teachTalkCount: number;
  teachTalkHomes: TeachTalkHomeDTO[];
  privateclassesCount: number;
  privateclassesHomes: PrivateclassesHomeDTO[];
  schoolCount: number;
  schoolHomes: SchoolHomeDTO[];
}

export interface MySchoolAdministrativeStaffDTO {
  totalCount: number;
  sttafs: SttafMySchoolDTO[];
}

export interface MySchoolClassTimeTableEducationSubjectGeadeLevelDTO {
  timeTableMySchoolDTOs: TimeTableMySchoolDTO[];
}

export interface MySchoolClassTimeTables {
  classTimeTableMySchoolDTOs: ClassTimeTableMySchoolDTO[];
}

export interface MySchoolTeachTalksDTO {
  school: SchoolMySchoolDTO;
  articalDTOs: ArticalDTO[];
}

export interface PrivateclassesHomeDTO {
  id?: string;
  userId?: string;
  nameCreator?: string;
  name?: string;
  description?: string;
  educationStageName?: string;
  subscribers: number;
  logoURl?: string;
  alreadyJoin: boolean;
  alreadyRequest: boolean;
  isRequestJoin: boolean;
  requestJoinCount: number;
  messagingAreaId?: string;
  messagingAreaName?: string;
  isNotActive: boolean;
}

export interface SchoolHomeDTO {
  id?: string;
  userId?: string;
  name?: string;
  logoURL?: string;
  alreadyJoin: boolean;
  alreadyRequest: boolean;
  departmentId?: string;
  messagingAreaId?: string;
  messigingAreaIsNoTActive: boolean;
  logoUrls: string[];
}

export interface SchoolMySchoolDTO {
  id?: string;
  name?: string;
  logoURL?: string;
}

export interface SttafMySchoolDTO {
  id?: string;
  name?: string;
  roleName?: string;
  departmentName?: string;
  logoUrl?: string;
  isGeneralSupervisor: boolean;
  isRegulrSupervisor: boolean;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
}

export interface StudentInfoDTO {
  userId?: string;
  name?: string;
  imgURL?: string;
  educationStageId?: string;
  educationStageName?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  studyRoomId?: string;
  studyRoomName?: string;
}

export interface TeachTalkHomeDTO {
  id?: string;
  userId?: string;
  nameHowCreate?: string;
  description?: string;
  logoURl?: string;
}

export interface TeachingSttafMySchoolDTO {
  totalCount: number;
  sttafs: SttafMySchoolDTO[];
}

export interface TimeTableMySchoolDTO {
  id?: string;
  tableName?: string;
  url?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  educationStageId?: string;
  educationStageName?: string;
  table: ColumnDTO[];
}
