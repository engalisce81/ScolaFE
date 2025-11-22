import { isNullOrEmpty, validateCreditCard } from '@abp/ng.core';
import { NgClass } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule, FormArray, NgModel } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AcountCustomService } from '@proxy/acount-customs';
import { UploadDTO } from '@proxy/file-upload';
import { FileUploadService } from '@proxy/file-uploads';
import { LookUpDTO } from '@proxy/look-up';
import { CreateUpdateSchoolDTO, SchoolService } from '@proxy/schools';

@Component({
  selector: 'app-create-school',
  imports: [ ɵInternalFormsSharedModule,RouterLink, ReactiveFormsModule],
  standalone: true,
  templateUrl: './create-school.component.html',
  styleUrl: './create-school.component.scss'
})
export class CreateSchoolComponent   {
schoolForm: FormGroup;
  loading = false;
  logoFile: File | null = null;
  logoPreview: string | null = null;
  educationStages: LookUpDTO[] = [];
  educationRegions: LookUpDTO[] = [];
  uploadDto: UploadDTO = { file: this.logoFile, folderName: "school" };

  constructor(
    private fb: FormBuilder,
    private schoolService: SchoolService,
    private router: Router,
    private uploadService: FileUploadService,
    private accountCustomService: AcountCustomService
  ) {
    this.schoolForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      nameAr: ['', [Validators.required, Validators.minLength(2)]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      addressAr: ['', [Validators.required, Validators.minLength(5)]],
      contactEmail: ['', [Validators.required, Validators.email]],
      contactPhone: ['', [Validators.required, Validators.pattern(/^[\+]?[0-9\s\-\(\)]{8,}$/)]],
      logoUrl: [''], // Only field not required
      educationStageId: ['', Validators.required],
      educationRegionId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadLookups();
  }

  private loadLookups() {
    this.accountCustomService.getEducationstages().subscribe({
      next: (next) => { this.educationStages = next.items }
    });
    this.accountCustomService.getEducationregions().subscribe({
      next: (next) => { this.educationRegions = next.items }
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.logoFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => this.logoPreview = e.target.result;
      reader.readAsDataURL(file);
      this.uploadDto.file = file;
    }
  }

  removeLogo() {
    this.logoFile = null;
    this.logoPreview = null;
    this.uploadDto.file = null as any;
    this.schoolForm.patchValue({ logoUrl: '' });
  }

  // Helper method to check field validity
  isFieldInvalid(fieldName: string): boolean {
    const field = this.schoolForm.get(fieldName);
    return !!(field && field.invalid && (field.touched || field.dirty));
  }

  // Helper method to get error message
  getErrorMessage(fieldName: string): string {
    const field = this.schoolForm.get(fieldName);
    
    if (field?.errors?.['required']) {
      return 'This field is required';
    }
    
    if (field?.errors?.['email']) {
      return 'Please enter a valid email address';
    }
    
    if (field?.errors?.['minlength']) {
      return `Minimum length is ${field.errors['minlength'].requiredLength} characters`;
    }
    
    if (field?.errors?.['pattern']) {
      return 'Please enter a valid phone number';
    }
    
    return '';
  }

  submit() {
    if (this.schoolForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.schoolForm.controls).forEach(key => {
        const control = this.schoolForm.get(key);
        control?.markAsTouched();
      });
      return;
    }

    const dto: CreateUpdateSchoolDTO = this.schoolForm.value;
    this.loading = true;
    
    if (this.logoFile) {
      this.uploadService.uploadImageByInput(this.uploadDto).subscribe({
        next: (next) => {
          dto.logoUrl = next.data;
          this.createSchool(dto);
        },
        error: (err) => {
          this.loading = false;
          alert('Error uploading logo: ' + err.message);
        }
      });
    } else {
      this.createSchool(dto);
    }
  }

  private createSchool(dto: CreateUpdateSchoolDTO) {
    this.schoolService.create(dto).subscribe({
      next: () => {
        this.loading = false;
        alert('School created successfully!');
        this.router.navigate(['/schools']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });
  }
}
