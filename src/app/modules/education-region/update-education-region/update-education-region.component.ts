import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { EducationalRegionService, CreateUpdateEducationalRegionDto } from '@proxy/educational-regions';

@Component({
  selector: 'app-update-education-region',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './update-education-region.component.html',
  styleUrl: './update-education-region.component.scss'
})
export class UpdateEducationRegionComponent {
 regionForm: FormGroup;
  loading = false;
  regionId!: string;

  constructor(
    private fb: FormBuilder,
    private educationalRegionService: EducationalRegionService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.regionForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: ['']
    });
  }

  ngOnInit() {
    this.regionId = this.route.snapshot.paramMap.get('id')!;
    this.loadRegionData();
  }

  private loadRegionData() {
    this.educationalRegionService.get(this.regionId).subscribe({
      next: (region) => {
        this.regionForm.patchValue(region);
      },
      error: (err) => alert('Error loading region: ' + err.message)
    });
  }

  submit() {
    if (this.regionForm.invalid) return;
    const dto: CreateUpdateEducationalRegionDto = this.regionForm.value;
    this.loading = true;

    this.educationalRegionService.update(this.regionId, dto).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/educationregions']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });
  }
}
