import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListGradelevelComponent } from './list-gradelevel/list-gradelevel.component';
import { CreateGradelevelComponent } from './create-gradelevel/create-gradelevel.component';
import { UpdateGradelevelComponent } from './update-gradelevel/update-gradelevel.component';

const routes: Routes = [
  {path:'' ,pathMatch:'full' , component:ListGradelevelComponent},
  {path:'create' ,pathMatch:'full' , component:CreateGradelevelComponent},
  {path:'update/:id' ,pathMatch:'full' , component:UpdateGradelevelComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GradelevelsRoutingModule { }
