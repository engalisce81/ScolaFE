import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListSchoolComponent } from './list-school/list-school.component';
import { CreateSchoolComponent } from './create-school/create-school.component';
import { UpdateSchoolComponent } from './update-school/update-school.component';
import { ListMemberComponent } from './list-member/list-member.component';

const routes: Routes = [
  {
    path:"",
    pathMatch:'full',
    component:ListSchoolComponent
  },
  {
    path:"create",
    pathMatch:'full',
    component:CreateSchoolComponent
  },
  {
    path:"update/:id",
    pathMatch:'full',
    component:UpdateSchoolComponent
  },
   {
    path:"member/:id",
    pathMatch:'full',
    component:ListMemberComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SchoolsRoutingModule { }
