import type { AuditedEntityDto } from '@abp/ng.core';

export interface VIPMemberDTO extends AuditedEntityDto<string> {
  userId?: string;
  title?: string;
}
