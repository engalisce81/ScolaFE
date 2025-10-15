import type { CreateUpdateSocialCaseDTO, SocialCaseDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SocialCaseService {
  apiName = 'Default';
  

  clearSocialCase = (userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/social-case/clear-social-case/${userId}`,
    },
    { apiName: this.apiName,...config });
  

  getStudentsByStageAndFilters = (schoolId: string, educationStageId: string, gradeLevelId: string, studyRoomId: string, hasSocialCase: boolean, skipCount: number, maxResultCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SocialCaseDTO>>({
      method: 'GET',
      url: '/api/app/social-case/students-by-stage-and-filters',
      params: { schoolId, educationStageId, gradeLevelId, studyRoomId, hasSocialCase, skipCount, maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  markStudentWithSocialCase = (userId: string, input: CreateUpdateSocialCaseDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/social-case/mark-student-with-social-case/${userId}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
