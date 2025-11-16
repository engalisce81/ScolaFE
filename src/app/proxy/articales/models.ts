import type { EntityDto } from '@abp/ng.core';

export interface ArticalDTO extends EntityDto<string> {
  schoolId?: string;
  tittle?: string;
  description?: string;
  logoURL?: string;
  isArtical: boolean;
  alreadyLike: boolean;
  likeCount: number;
}

export interface CreateUpdateArticalDTO {
  schoolId?: string;
  tittle?: string;
  description?: string;
  logoURL?: string;
  isArtical: boolean;
}
