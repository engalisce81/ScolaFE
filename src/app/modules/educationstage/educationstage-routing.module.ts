import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListEducationstageComponent } from './list-educationstage/list-educationstage.component';
import { CreateEducationstageComponent } from './create-educationstage/create-educationstage.component';
import { UpdateEducationStageComponent } from './update-educationstage/update-educationstage.component';

const routes: Routes = [

  {path:"" ,pathMatch:'full',component:ListEducationstageComponent},
  {path:"create" , pathMatch:'full',component:CreateEducationstageComponent},
  {path:"update/:id",pathMatch:'full',component:UpdateEducationStageComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EducationstageRoutingModule { }
