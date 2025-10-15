import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { Unit } from '../units/models';
import type { IdentityUser } from '../volo/abp/identity/models';

export interface UnitTeacher extends AuditedAggregateRoot<string> {
  userId?: string;
  unitId?: string;
  unit: Unit;
  user: IdentityUser;
  isCompelet: boolean;
}
