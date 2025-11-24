import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./home/home.module').then(m => m.HomeModule),
  },
  {
    path: 'account',
    loadChildren: () => import('@abp/ng.account').then(m => m.AccountModule.forLazy()),
  },
  {
    path: 'identity',
    loadChildren: () => import('@abp/ng.identity').then(m => m.IdentityModule.forLazy()),
  },
  {
    path: 'tenant-management',
    loadChildren: () =>
      import('@abp/ng.tenant-management').then(m => m.TenantManagementModule.forLazy()),
  },
  {
    path: 'setting-management',
    loadChildren: () =>  import('@abp/ng.setting-management').then(m => m.SettingManagementModule.forLazy()),
  },



   {
    path: 'schools',
    loadChildren: () =>  import('./modules/schools/schools.module').then(m => m.SchoolsModule),
  },
   {
    path: 'educationstages',
    loadChildren: () =>  import('./modules/educationstage/educationstage.module').then(m => m.EducationstageModule),
  },
  
  {
    path: 'gradelevels',
    loadChildren: () => import('./modules/gradelevels/gradelevels.module').then(m => m.GradelevelsModule),
  },
  {
    path: 'educationsubjects',
    loadChildren: () =>  import('./modules/educationsubjects/educationsubjects.module').then(m => m.EducationsubjectsModule),
  },

  {
    path: 'studyrooms',
    loadChildren: () =>  import('./modules/studyroom/studyroom.module').then(m => m.StudyroomModule),
  },
  {
    path: 'educationregions',
    loadChildren: () =>  import('./modules/education-region/education-region.module').then(m => m.EducationRegionModule),
  },
   {
    path: 'educationregions',
    loadChildren: () =>  import('./modules/education-region/education-region.module').then(m => m.EducationRegionModule),
  },

  {
    path: 'conditionterms',
    loadChildren: () =>  import('./modules/conditionterms/conditionterms.module').then(m => m.ConditiontermsModule),
  },
  {
    path: 'mobileversions',
    loadChildren: () =>  import('./modules/mobile-update/mobile-update.module').then(m => m.MobileUpdateModule),
  },
  
  {
    path: 'accountc',
    loadChildren: () =>  import('./modules/acount/acount.module').then(m => m.AcountModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {})],
  exports: [RouterModule],
})
export class AppRoutingModule {}
