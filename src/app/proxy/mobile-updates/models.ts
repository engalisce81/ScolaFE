import type { EntityDto } from '@abp/ng.core';

export interface CreateUpdateMobileUpdateDto {
  version?: string;
  platform?: string;
  description?: string;
  isForceUpdate: boolean;
  releaseDate?: string;
}

export interface MobileUpdateDto extends EntityDto<string> {
  version?: string;
  platform?: string;
  description?: string;
  isForceUpdate: boolean;
  releaseDate?: string;
}
