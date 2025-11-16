import type { ConversationUserDTO, CreateUpdateMessageDTO, MessageDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  apiName = 'Default';
  

  createMessageByInput = (input: CreateUpdateMessageDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessageDTO>({
      method: 'POST',
      url: '/api/app/message/message',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/message/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getListMessagesBySenderIdAndReceiverIdAndUserMessageAndSkipCountAndMaxResultCount = (senderId: string, receiverId: string, userMessage: boolean, skipCount: number, maxResultCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<MessageDTO>>({
      method: 'GET',
      url: '/api/app/message/messages',
      params: { senderId, receiverId, userMessage, skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getListUsersTalkedToBySearchAndSkipCountAndMaxResultCount = (search: string, skipCount: number, maxResultCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ConversationUserDTO>>({
      method: 'GET',
      url: '/api/app/message/users-talked-to',
      params: { search, skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  toggleActiveMessagingArea = (areaId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/message/toggle-active-messaging-area/${areaId}`,
    },
    { apiName: this.apiName,...config });
  

  updateMessageByIdAndInput = (id: string, input: CreateUpdateMessageDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MessageDTO>({
      method: 'PUT',
      url: `/api/app/message/${id}/message`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
