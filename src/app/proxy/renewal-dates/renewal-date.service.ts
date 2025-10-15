import type { CreateUpdateRenewalDateDTO, RenewalDateDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RenewalDateService {
  apiName = 'Default';
  

  createRenewalDateByInput = (input: CreateUpdateRenewalDateDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RenewalDateDTO>({
      method: 'POST',
      url: '/api/app/renewal-date/renewal-date',
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
