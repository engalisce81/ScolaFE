
export interface AggregateRoot<TKey> extends BasicAggregateRoot {
  extraProperties: Record<string, object>;
  concurrencyStamp?: string;
}

export interface BasicAggregateRoot extends Entity {
}

export interface Entity {
}
