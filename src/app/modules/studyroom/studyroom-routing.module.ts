import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListStudyroomComponent } from './list-studyroom/list-studyroom.component';
import { CreateStudyroomComponent } from './create-studyroom/create-studyroom.component';
import { UpdateStudyroomComponent } from './update-studyroom/update-studyroom.component';

const routes: Routes = [
  {path:'',pathMatch:'full' ,component:ListStudyroomComponent},
  {path:'create',pathMatch:'full' ,component:CreateStudyroomComponent},
  {path:'update/:id',pathMatch:'full' ,component:UpdateStudyroomComponent}


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudyroomRoutingModule { }
