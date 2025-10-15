import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AcountCustomService } from '@proxy/acount-customs';
import { GradeLevelService, EducationStageService, CreateUpdateGradeLevelDTO } from '@proxy/education-stages';
import { LookUpDTO } from '@proxy/look-up';

@Component({
  selector: 'app-update-gradelevel',
  imports: [ReactiveFormsModule],
  templateUrl: './update-gradelevel.component.html',
  styleUrl: './update-gradelevel.component.scss'
})
export class UpdateGradelevelComponent {
gradeLevelForm: FormGroup;
  loading = false;
  gradeLevelId!: string;

  educationStages: LookUpDTO[] = [];

  constructor(
    private fb: FormBuilder,
    private gradeLevelService: GradeLevelService,
    private stageService: AcountCustomService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.gradeLevelForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: [''],
      educationStageId: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.gradeLevelId = this.route.snapshot.paramMap.get('id')!;
    this.loadGradeLevelData();
    this.loadEducationStages();
  }

  private loadEducationStages() {
    this.stageService.getEducationstages()
      .subscribe({
        next: (res) => this.educationStages = res.items,
        error: (err) => alert('Error loading education stages: ' + err.message)
      });
  }

  private loadGradeLevelData() {
    this.gradeLevelService.get(this.gradeLevelId).subscribe({
      next: (gradeLevel) => {
        this.gradeLevelForm.patchValue(gradeLevel);
      },
      error: (err) => alert('Error loading grade level: ' + err.message)
    });
  }

  submit() {
    if (this.gradeLevelForm.invalid) return;
    const dto: CreateUpdateGradeLevelDTO = this.gradeLevelForm.value;
    this.loading = true;

    this.gradeLevelService.update(this.gradeLevelId, dto).subscribe({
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
