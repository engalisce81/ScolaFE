import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListMobileUpdateComponent } from './list-mobile-update/list-mobile-update.component';
import { CreateMobileUpdateComponent } from './create-mobile-update/create-mobile-update.component';
import { UpdateMobileUpdateComponent } from './update-mobile-update/update-mobile-update.component';

const routes: Routes = [
  {path:"",pathMatch:'full',component:ListMobileUpdateComponent},
  {path:"create",pathMatch:'full',component:CreateMobileUpdateComponent},
  {path:"update/:id",pathMatch:'full',component:UpdateMobileUpdateComponent},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MobileUpdateRoutingModule { }
