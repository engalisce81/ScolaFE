import type { EntityDto } from '@abp/ng.core';

export interface CreateUpdateGradeLevelEducationSubjectDTO {
  gradeLevelId?: string;
  educationSubjectId?: string;
}

export interface GradeLevelEducationSubjectDTO extends EntityDto<string> {
  gradeLevelId?: string;
  educationSubjectId?: string;
}
