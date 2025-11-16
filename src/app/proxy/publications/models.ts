
export interface CreateUpdatePublicationDTO {
  description?: string;
  isAttention: boolean;
  imageURL?: string;
  referanceId?: string;
}

export interface PublicationDTO {
  id?: string;
  creatorId?: string;
  creationTime?: string;
  creatorName?: string;
  creatorImageURL?: string;
  description?: string;
  isAttention: boolean;
  referanceId?: string;
  likeCount: number;
}
