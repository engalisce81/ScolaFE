
export interface PermissionValueProviderInfo {
  name?: string;
  key?: string;
}

export interface PermissionWithGrantedProviders {
  name?: string;
  isGranted: boolean;
  providers: PermissionValueProviderInfo[];
}
