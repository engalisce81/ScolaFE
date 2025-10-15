import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateTermConditionDTO {
  description?: string;
}

export interface TermConditionDTO extends AuditedEntityDto<string> {
  description?: string;
}
