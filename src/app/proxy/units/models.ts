import type { EntityDto } from '@abp/ng.core';

export interface CreateUpdateUnitDTO {
  name?: string;
  description?: string;
  dateExplainUnit?: string;
  gradeLevelId?: string;
}

export interface CreateUpdateUnitTeacherDTO {
  userId?: string;
  unitId?: string;
  isCompelet: boolean;
}

export interface UnitDTO extends EntityDto<string> {
  name?: string;
  description?: string;
  dateExplainUnit?: string;
  educationStageId?: string;
  educationStageName?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  educationSubjectId?: string;
  educationSubjectName?: string;
}

export interface UnitInfoDto extends EntityDto<string> {
  teacherUnitId?: string;
  name?: string;
  description?: string;
  dateExplainUnit?: string;
  educationStageId?: string;
  educationStageName?: string;
  gradeLevelId?: string;
  gradeLevelName?: string;
  educationSubjectId?: string;
  educationSubjectName?: string;
  userId?: string;
  teacherName?: string;
  isComplete: boolean;
}

export interface UnitTeacherDTO extends EntityDto<string> {
  userId?: string;
  nameUser?: string;
  unitId?: string;
  unitName?: string;
  isCompelet: boolean;
}
