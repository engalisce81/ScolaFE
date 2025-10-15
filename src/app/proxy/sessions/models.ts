import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';

export interface Session extends AuditedAggregateRoot<string> {
  name?: string;
  nameAr?: string;
  dateSession?: string;
}
