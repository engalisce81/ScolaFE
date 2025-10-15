import type { AggregateRoot, Entity } from '../models';

export interface AuditedAggregateRoot<TKey> extends CreationAuditedAggregateRoot {
  lastModificationTime?: string;
  lastModifierId?: string;
}

export interface AuditedEntity<TKey> extends CreationAuditedEntity{
  lastModificationTime?: string;
  lastModifierId?: string;
}

export interface CreationAuditedAggregateRoot extends AggregateRoot {
  creationTime?: string;
  creatorId?: string;
}

export interface CreationAuditedEntity extends Entity {
  creationTime?: string;
  creatorId?: string;
}


export interface FullAuditedAggregateRoot<TKey> extends AuditedAggregateRoot<TKey> {
  isDeleted: boolean;
  deleterId?: string;
  deletionTime?: string;
}
