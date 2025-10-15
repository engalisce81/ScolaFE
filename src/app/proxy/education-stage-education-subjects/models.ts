import type { EntityDto } from '@abp/ng.core';

export interface CreateUpdateEducationStageEducationSubjectDTO {
  educationStageId?: string;
  educationSubjectId?: string;
}

export interface EducationStageEducationSubjectDTO extends EntityDto<string> {
  educationStageId?: string;
  educationSubjectId?: string;
}
