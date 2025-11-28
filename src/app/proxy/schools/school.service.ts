import type { CreateUpdateSchoolDTO, MemberSchoolDTO, SchoolDTO } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { IFormFile } from '../microsoft/asp-net-core/http/models';
import type { SchoolHomeDTO } from '../scola-mobiles/models';

@Injectable({
  providedIn: 'root',
})
export class SchoolService {
  apiName = 'Default';
  

  create = (input: CreateUpdateSchoolDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolDTO>({
      method: 'POST',
      url: '/api/app/school',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  createSuperVisorTypeByUserIdAndIsGeneral = (userId: string, IsGeneral: boolean, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/school/super-visor-type/${userId}`,
      params: { isGeneral: IsGeneral },
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/school/${id}`,
    },
    { apiName: this.apiName,...config });
  

  deleteSuperVisorTypeByUserIdAndIsGeneral = (userId: string, IsGeneral: boolean, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/school/super-visor-type/${userId}`,
      params: { isGeneral: IsGeneral },
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolDTO>({
      method: 'GET',
      url: `/api/app/school/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getHomeSchoolsBySearchAndMaxResultCountAndSkipCountAndCountUserImageAndAlreadyJoin = (search: string, maxResultCount: number, skipCount: number, countUserImage: number, alreadyJoin: boolean, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolHomeDTO>>({
      method: 'GET',
      url: '/api/app/school/home-schools',
      params: { search, maxResultCount, skipCount, countUserImage, alreadyJoin },
    },
    { apiName: this.apiName,...config });
  

  getHomeSchoolsPointerBySearchAndMaxResultCountAndSkipCountAndCountUserImage = (search: string, maxResultCount: number, skipCount: number, countUserImage: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolHomeDTO>>({
      method: 'GET',
      url: '/api/app/school/home-schools-pointer',
      params: { search, maxResultCount, skipCount, countUserImage },
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, search: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<SchoolDTO>>({
      method: 'GET',
      url: '/api/app/school',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount, search },
    },
    { apiName: this.apiName,...config });
  

  getSchoolStaffBySchoolIdAndSkipCountAndMaxCount = (schoolId: string, skipCount: number, maxCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<MemberSchoolDTO>>({
      method: 'GET',
      url: `/api/app/school/school-staff/${schoolId}`,
      params: { skipCount, maxCount },
    },
    { apiName: this.apiName,...config });
  

  getSchoolStudentBySchoolIdAndSkipCountAndMaxCount = (schoolId: string, skipCount: number, maxCount: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<MemberSchoolDTO>>({
      method: 'GET',
      url: `/api/app/school/school-student/${schoolId}`,
      params: { skipCount, maxCount },
    },
    { apiName: this.apiName,...config });
  

  joinToSchoolBySchoolId = (schoolId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<string>>({
      method: 'POST',
      url: `/api/app/school/join-to-school/${schoolId}`,
    },
    { apiName: this.apiName,...config });
  

readExcel = (file: File, config?: Partial<Rest.Config>) => {
  const formData = new FormData();
  formData.append('file', file); // اسم الحقل مهم يتطابق مع السيرفر

  return this.restService.request<any, void>(
    {
      method: 'POST',
      url: '/api/app/school/read-excel',
      body: formData,
    }, 
    { 
      apiName: this.apiName,
      ...config 
    }
  );
};

  removeUserFromSchool = (schoolId: string, userId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: '/api/app/school/user-from-school',
      params: { schoolId, userId },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateSchoolDTO, config?: Partial<Rest.Config>) =>
    this.restService.request<any, SchoolDTO>({
      method: 'PUT',
      url: `/api/app/school/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
