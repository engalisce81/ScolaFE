import type { EntityDto } from '@abp/ng.core';

export interface CreateLikeDTO {
  refId?: string;
}

export interface LikeDTO extends EntityDto<string> {
  userId?: string;
  refId?: string;
  isLike: boolean;
}
