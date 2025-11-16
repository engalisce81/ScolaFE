import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateEducationalRegionDto {
  name?: string;
  nameAr?: string;
}

export interface EducationalRegionDto extends AuditedEntityDto<string> {
  name?: string;
  nameAr?: string;
}
