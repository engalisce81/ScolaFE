import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListEducationRegionComponent } from './list-education-region/list-education-region.component';
import { UpdateEducationRegionComponent } from './update-education-region/update-education-region.component';
import { CreateEducationRegionComponent } from './create-education-region/create-education-region.component';

const routes: Routes = [
  {path:'',pathMatch:'full',component:ListEducationRegionComponent},
  {path:'update/:id',pathMatch:'full',component:UpdateEducationRegionComponent},
  {path:'create',pathMatch:'full',component:CreateEducationRegionComponent}
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EducationRegionRoutingModule { }
