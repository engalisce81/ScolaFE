import type { HomeCountDTO, HomeDTO, MySchoolAdministrativeStaffDTO, MySchoolClassTimeTableEducationSubjectGeadeLevelDTO, MySchoolClassTimeTables, MySchoolTeachTalksDTO, StudentInfoDTO, TeachingSttafMySchoolDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScolaMobileService {
  apiName = 'Default';
  

  getHomeByInput = (input: HomeCountDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, HomeDTO>({
      method: 'GET',
      url: '/api/app/scola-mobile/home',
      params: { skipClassroom: input.skipClassroom, maxResultClassroom: input.maxResultClassroom, skipDepartment: input.skipDepartment, maxResultDepartment: input.maxResultDepartment, skipEducationStage: input.skipEducationStage, maxEducationStage: input.maxEducationStage, skipEducationSubject: input.skipEducationSubject, maxResultEducationSubject: input.maxResultEducationSubject, skipTeachTalk: input.skipTeachTalk, maxResultTeachTalk: input.maxResultTeachTalk, skipPrivateclass: input.skipPrivateclass, maxResultPrivateclass: input.maxResultPrivateclass, skipSchool: input.skipSchool, maaxResultSchool: input.maaxResultSchool, logoURLCount: input.logoURLCount },
    },
    { apiName: this.apiName,...config });
  

  getMySchoolClassTeacher = (search: string, schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MySchoolClassTimeTables>({
      method: 'GET',
      url: `/api/app/scola-mobile/my-school-class-teacher/${schoolId}`,
      params: { search },
    },
    { apiName: this.apiName,...config });
  

  getMyschoolactivitysByIdAndSkipCountAndMaxCount = (id: string, skipCount: number, maxCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MySchoolTeachTalksDTO>({
      method: 'GET',
      url: `/api/app/scola-mobile/${id}/myschoolactivitys`,
      params: { skipCount, maxCount },
    },
    { apiName: this.apiName,...config });
  

  getMyschooladministrativestaffByIdAndSkipCountAndMaxCountAndSearch = (id: string, skipCount: number, maxCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MySchoolAdministrativeStaffDTO>({
      method: 'GET',
      url: `/api/app/scola-mobile/${id}/myschooladministrativestaff`,
      params: { skipCount, maxCount, search },
    },
    { apiName: this.apiName,...config });
  

  getMyschoolarticalsByIdAndSkipCountAndMaxCount = (id: string, skipCount: number, maxCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MySchoolTeachTalksDTO>({
      method: 'GET',
      url: `/api/app/scola-mobile/${id}/myschoolarticals`,
      params: { skipCount, maxCount },
    },
    { apiName: this.apiName,...config });
  

  getMyschooleducationstagegradeleveltableBySchoolIdAndEducationStageIdAndGradeLevelIdAndSearch = (schoolId: string, educationStageId: string, gradeLevelId: string, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, MySchoolClassTimeTableEducationSubjectGeadeLevelDTO>({
      method: 'GET',
      url: '/api/app/scola-mobile/myschooleducationstagegradeleveltable',
      params: { schoolId, educationStageId, gradeLevelId, search },
    },
    { apiName: this.apiName,...config });
  

  getMyschoolteachingsttafBySchoolIdAndDepartmentIdAndSkipCountAndMaxCountAndSearch = (schoolId: string, departmentId: string, skipCount: number, maxCount: number, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TeachingSttafMySchoolDTO>({
      method: 'GET',
      url: '/api/app/scola-mobile/myschoolteachingsttaf',
      params: { schoolId, departmentId, skipCount, maxCount, search },
    },
    { apiName: this.apiName,...config });
  

  getStudentInSchoolBySchoolIdAndEducationStageIdAndGradeLevelIdAndSkipCountAndMaxCount = (schoolId: string, educationStageId: string, gradeLevelId: string, skipCount: number, maxCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<StudentInfoDTO>>({
      method: 'GET',
      url: '/api/app/scola-mobile/student-in-school',
      params: { schoolId, educationStageId, gradeLevelId, skipCount, maxCount },
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
