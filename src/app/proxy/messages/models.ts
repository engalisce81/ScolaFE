
export interface ConversationUserDTO {
  userId?: string;
  roleKey: number;
  roleName?: string;
  url?: string;
  name?: string;
  lastMessage?: string;
  sentAt?: string;
  isRead: boolean;
  readAt?: string;
}

export interface CreateUpdateMessageDTO {
  senderId: string;
  receiverId: string;
  userMessage: boolean;
  content: string;
  senderTextInfo?: string;
  schoolId?: string;
  sentAt?: string;
}

export interface MessageDTO {
  id?: string;
  messageType: number;
  senderId?: string;
  senderName?: string;
  senderLogoURL?: string;
  receiverId?: string;
  receiverName?: string;
  receiverLogoURL?: string;
  userMessage: boolean;
  content?: string;
  senderTextInfo?: string;
  schoolId?: string;
  sentAt?: string;
  isRead: boolean;
  readAt?: string;
  accountTypeKeySender: number;
  accountTypeKeyReceiver: number;
}
