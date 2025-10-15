import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CreateUpdateEducationStageDTO, EducationStageService } from '@proxy/education-stages';

@Component({
  selector: 'app-update-education-stage',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './update-educationstage.component.html',
  styleUrls: ['./update-educationstage.component.scss']
})
export class UpdateEducationStageComponent {
  stageForm: FormGroup;
  loading = false;
  stageId!: string;

  constructor(
    private fb: FormBuilder,
    private stageService: EducationStageService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.stageForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: ['']
    });
  }

  ngOnInit() {
    this.stageId = this.route.snapshot.paramMap.get('id')!;
    this.loadStageData();
  }

  private loadStageData() {
    this.stageService.get(this.stageId).subscribe({
      next: (stage) => {
        this.stageForm.patchValue(stage);
      },
      error: (err) => alert('Error loading education stage: ' + err.message)
    });
  }

  submit() {
    if (this.stageForm.invalid) return;
    const dto: CreateUpdateEducationStageDTO = this.stageForm.value;
    this.loading = true;

    this.stageService.update(this.stageId, dto).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/educationstages']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });
  }
}
