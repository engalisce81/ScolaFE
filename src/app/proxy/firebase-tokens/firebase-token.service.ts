import { RestService, Rest } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { CreateUpdateFireBaseTokenDTO, FireBaseTokenDTO } from '../fire-base-tokens/models';

@Injectable({
  providedIn: 'root',
})
export class FirebaseTokenService {
  apiName = 'Default';
  

  registerTokenFirebaseByInput = (input: CreateUpdateFireBaseTokenDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, FireBaseTokenDTO>({
      method: 'POST',
      url: '/api/app/firebase-token/register-token-firebase',
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
