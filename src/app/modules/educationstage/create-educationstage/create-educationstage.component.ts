import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EducationStageService, CreateUpdateEducationStageDTO } from '@proxy/education-stages';

@Component({
  selector: 'app-create-educationstage',
  imports: [ReactiveFormsModule],
  templateUrl: './create-educationstage.component.html',
  styleUrl: './create-educationstage.component.scss'
})
export class CreateEducationstageComponent {
stageForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private stageService: EducationStageService,
    private router: Router
  ) {
    this.stageForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: ['',Validators.required]
    });
  }

  submit() {
    if (this.stageForm.invalid) return;
    const dto: CreateUpdateEducationStageDTO = this.stageForm.value;
    this.loading = true;

    this.stageService.create(dto).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/educationstages']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });}
}
