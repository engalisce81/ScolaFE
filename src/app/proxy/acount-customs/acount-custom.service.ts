import type { EmailDTO, PhoneDTO, RegisterDTO, ResetPaswordDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { EmailOrPhoneDTO } from '../email-or-phones/models';
import type { LookUpDTO } from '../look-up/models';
import type { RegisterDto, ResetPasswordDto, SendPasswordResetCodeDto, VerifyPasswordResetTokenInput } from '../volo/abp/account/models';
import type { IdentityUser, IdentityUserDto } from '../volo/abp/identity/models';

@Injectable({
  providedIn: 'root',
})
export class AcountCustomService {
  apiName = 'Default';
  

  checkCode = (input: EmailOrPhoneDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EmailOrPhoneDTO>({
      method: 'POST',
      url: '/api/app/acount-custom/check-code',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  checkCodeResetPassword = (emailOrPhoneDTO: EmailOrPhoneDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EmailOrPhoneDTO>({
      method: 'POST',
      url: '/api/app/acount-custom/check-code-reset-password',
      body: emailOrPhoneDTO,
    },
    { apiName: this.apiName,...config });
  

  checkEmailOrPhone = (input: EmailOrPhoneDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EmailOrPhoneDTO>({
      method: 'POST',
      url: '/api/app/acount-custom/check-email-or-phone',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  forgetPasswordByInput = (input: EmailDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, object>({
      method: 'POST',
      url: '/api/app/acount-custom/forget-password',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  forgetPasswordWithFirebase = (input: PhoneDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: '/api/app/acount-custom/forget-password-with-firebase',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  getAccounttypes = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/acount-custom/accounttypes',
    },
    { apiName: this.apiName,...config });
  

  getEducationregions = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/acount-custom/educationregions',
    },
    { apiName: this.apiName,...config });
  

  getEducationstages = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/acount-custom/educationstages',
    },
    { apiName: this.apiName,...config });
  

  getEducationstagesBySchoolId = (schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: `/api/app/acount-custom/educationstages/${schoolId}`,
    },
    { apiName: this.apiName,...config });
  

  getEducationstageswithsubjectByEducationSubjectId = (educationSubjectId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: `/api/app/acount-custom/educationstageswithsubject/${educationSubjectId}`,
    },
    { apiName: this.apiName,...config });
  

  getEducationsubjects = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/acount-custom/educationsubjects',
    },
    { apiName: this.apiName,...config });
  

  getEducationsubjectsBySchoolId = (schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: `/api/app/acount-custom/educationsubjects/${schoolId}`,
    },
    { apiName: this.apiName,...config });
  

  getGeneralSchoolsByEducatioRegionId = (educatioRegionId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: `/api/app/acount-custom/general-schools/${educatioRegionId}`,
    },
    { apiName: this.apiName,...config });
  

  getGradelevelsBySchoolIdAndEducationStageId = (schoolId: string, educationStageId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/acount-custom/gradelevels',
      params: { schoolId, educationStageId },
    },
    { apiName: this.apiName,...config });
  

  getStudyrooms = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/acount-custom/studyrooms',
    },
    { apiName: this.apiName,...config });
  

  getschoolsByEducationRegionIdAndEducationstageId = (educationRegionId: string, educationstageId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LookUpDTO>>({
      method: 'GET',
      url: '/api/app/acount-custom/schools',
      params: { educationRegionId, educationstageId },
    },
    { apiName: this.apiName,...config });
  

  register = (input: RegisterDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, IdentityUserDto>({
      method: 'POST',
      url: '/api/app/acount-custom/register',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  registerCustomByInput = (input: RegisterDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, IdentityUser>({
      method: 'POST',
      url: '/api/app/acount-custom/register-custom',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  resetPassword = (input: ResetPasswordDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: '/api/app/acount-custom/reset-password',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  resetPasswordf = (input: ResetPaswordDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: '/api/app/acount-custom/reset-passwordf',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  sendPasswordResetCode = (input: SendPasswordResetCodeDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: '/api/app/acount-custom/send-password-reset-code',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  verifyPasswordResetToken = (input: VerifyPasswordResetTokenInput, config?: Partial<Rest.Config>) =>
    this.restService.request<any, boolean>({
      method: 'POST',
      url: '/api/app/acount-custom/verify-password-reset-token',
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
