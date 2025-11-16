import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListConditiontermComponent } from './list-conditionterm/list-conditionterm.component';
import { CreateConditiontermComponent } from './create-conditionterm/create-conditionterm.component';

const routes: Routes = [
  {path:'',pathMatch:'full',component:ListConditiontermComponent},
  {path:'create',pathMatch:'full',component:CreateConditiontermComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConditiontermsRoutingModule { }
