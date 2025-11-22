
export interface CreateUpdateSocialCaseDTO {
  isTeacherCanShow: boolean;
  caseType?: string;
  caseDescription?: string;
}

export interface SocialCaseDTO {
  userId?: string;
  name?: string;
  logoURL?: string;
  educationStageId?: string;
  educationStageName?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  studyRoomId?: string;
  studyRoomName?: string;
  hasSocialCase: boolean;
  caseType?: string;
  caseDescription?: string;
  canSendMessage: boolean;
  canViewImg: boolean;
  canViewProfile: boolean;
}
