import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TermConditionDTO, TermConditionService } from '@proxy/term-conditions';

@Component({
  selector: 'app-list-conditionterm',
  imports: [RouterLink],
  templateUrl: './list-conditionterm.component.html',
  styleUrl: './list-conditionterm.component.scss'
})
export class ListConditiontermComponent {
termCondition?: TermConditionDTO;
  isLoading = false;

  constructor(private termConditionService: TermConditionService) {}

  ngOnInit(): void {
    this.loadTermCondition();
  }

  loadTermCondition(): void {
    this.isLoading = true;
    this.termConditionService.getTermconditionLast().subscribe({
      next: (result) => {
        this.termCondition = result;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}
