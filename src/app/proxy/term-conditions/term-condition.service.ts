import type { CreateUpdateTermConditionDTO, TermConditionDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TermConditionService {
  apiName = 'Default';
  

  create = (input: CreateUpdateTermConditionDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TermConditionDTO>({
      method: 'POST',
      url: '/api/app/term-condition',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/term-condition/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TermConditionDTO>({
      method: 'GET',
      url: `/api/app/term-condition/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (skipCount: number, maxResultCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<TermConditionDTO>>({
      method: 'GET',
      url: '/api/app/term-condition',
      params: { skipCount, maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getTermconditionLast = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, TermConditionDTO>({
      method: 'GET',
      url: '/api/app/term-condition/termcondition-last',
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateTermConditionDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TermConditionDTO>({
      method: 'PUT',
      url: `/api/app/term-condition/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
