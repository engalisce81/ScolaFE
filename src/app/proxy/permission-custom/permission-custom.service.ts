import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { PermissionWithGrantedProviders } from '../volo/abp/permission-management/models';

@Injectable({
  providedIn: 'root',
})
export class PermissionCustomService {
  apiName = 'Default';
  

  addPermissionToRoleByRoleIdAndPermissionName = (roleId: string, permissionName: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/permission-custom/permission-to-role/${roleId}`,
      params: { permissionName },
    },
    { apiName: this.apiName,...config });
  

  getAllPermissinRolesByRoleId = (roleId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PermissionWithGrantedProviders>>({
      method: 'GET',
      url: `/api/app/permission-custom/permissin-roles/${roleId}`,
    },
    { apiName: this.apiName,...config });
  

  getAllPermissinsByRoleId = (roleId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PermissionWithGrantedProviders>>({
      method: 'GET',
      url: `/api/app/permission-custom/permissins/${roleId}`,
    },
    { apiName: this.apiName,...config });
  

  removePermissionFromRoleByRoleIdAndPermissionName = (roleId: string, permissionName: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/permission-custom/permission-from-role/${roleId}`,
      params: { permissionName },
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
