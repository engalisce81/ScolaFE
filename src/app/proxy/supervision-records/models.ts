import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateSupervisionRecordDTO {
  supervisorId: string;
  teacherId: string;
  visitDate?: string;
  type: string;
  content?: string;
}

export interface SupervisionRecordDTO extends AuditedEntityDto<string> {
  tenantId?: string;
  supervisorId?: string;
  teacherId?: string;
  visitDate?: string;
  type?: string;
  content?: string;
}
