import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EducationalRegionService, CreateUpdateEducationalRegionDto } from '@proxy/educational-regions';

@Component({
  selector: 'app-create-education-region',
  imports: [ReactiveFormsModule ,RouterLink],
  templateUrl: './create-education-region.component.html',
  styleUrl: './create-education-region.component.scss'
})
export class CreateEducationRegionComponent {
 regionForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private educationalRegionService: EducationalRegionService,
    private router: Router
  ) {
    this.regionForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: ['']
    });
  }

  submit() {
    if (this.regionForm.invalid) return;

    const dto: CreateUpdateEducationalRegionDto = this.regionForm.value;
    this.loading = true;

    this.educationalRegionService.create(dto).subscribe({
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
