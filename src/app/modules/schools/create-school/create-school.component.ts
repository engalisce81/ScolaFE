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
      name: ['', Validators.required],
      nameAr: [''],
      address: ['', Validators.required],
      addressAr: [''],
      contactEmail: ['', [Validators.email]],
      contactPhone: [''],
      logoUrl: [''],
      educationStageId: ['', Validators.required],
      educationRegionId: ['', Validators.required]
    });

    this.loadLookups();
  }

  private loadLookups() {
    this.accountCustomService.getEducationstages().subscribe( {
      next:(next)=>{this.educationStages= next.items}
    });
    this.accountCustomService.getEducationregions().subscribe( {
      next:(next)=>{this.educationRegions= next.items}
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
  }

  submit() {
    if (this.schoolForm.invalid) return;
    const dto: CreateUpdateSchoolDTO = this.schoolForm.value;
    this.loading = true;
    if (this.logoFile) {
      this.uploadService.uploadImageByInput(this.uploadDto).subscribe({
        next: (next) => {
          dto.logoUrl = next.Url;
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
