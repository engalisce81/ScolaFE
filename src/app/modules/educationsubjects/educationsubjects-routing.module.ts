import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListEducationsubjectComponent } from './list-educationsubject/list-educationsubject.component';
import { CreateEducationsubjectComponent } from './create-educationsubject/create-educationsubject.component';
import { UpdateEducationsubjectComponent } from './update-educationsubject/update-educationsubject.component';

const routes: Routes = [
  {path:"",pathMatch:"full" ,component:ListEducationsubjectComponent},
  {path:"create",pathMatch:"full" ,component:CreateEducationsubjectComponent},
  {path:"update/:id",pathMatch:"full" ,component:UpdateEducationsubjectComponent},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EducationsubjectsRoutingModule { }
