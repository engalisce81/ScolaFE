import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AcountCustomService } from '@proxy/acount-customs';
import { EducationStageDTO, GradeLevelService, EducationStageService, CreateUpdateGradeLevelDTO } from '@proxy/education-stages';
import { LookUpDTO } from '@proxy/look-up';

@Component({
  selector: 'app-create-gradelevel',
  imports: [ReactiveFormsModule],
  templateUrl: './create-gradelevel.component.html',
  styleUrl: './create-gradelevel.component.scss'
})
export class CreateGradelevelComponent {
 gradeLevelForm: FormGroup;
  loading = false;

  educationStages: LookUpDTO[] = [];

  constructor(
    private fb: FormBuilder,
    private gradeLevelService: GradeLevelService,
    private stageService:AcountCustomService,
    private router: Router
  ) {
    this.gradeLevelForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: ['', Validators.required],
      educationStageId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadEducationStages();
  }

  loadEducationStages() {
    this.stageService.getEducationstages()
      .subscribe({
        next: res => {
          this.educationStages = res.items;
        }
      });
  }

  submit() {
    if (this.gradeLevelForm.invalid) return;
    const dto: CreateUpdateGradeLevelDTO = this.gradeLevelForm.value;
    this.loading = true;

    this.gradeLevelService.create(dto).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/gradelevels']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });
  }
}
