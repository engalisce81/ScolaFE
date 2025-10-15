import { NgClass } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AcountCustomService } from '@proxy/acount-customs';
import { UploadDTO } from '@proxy/file-upload';
import { FileUploadService } from '@proxy/file-uploads';
import { LookUpDTO } from '@proxy/look-up';
import { CreateUpdateSchoolDTO, SchoolDTO, SchoolService } from '@proxy/schools';

@Component({
  selector: 'app-update-school',
  imports: [RouterLink,ReactiveFormsModule],
  standalone:true,
  templateUrl: './update-school.component.html',
  styleUrl: './update-school.component.scss'
})
export class UpdateSchoolComponent {  
 schoolForm: FormGroup;
  loading = false;
  logoFile: File | null = null;
  logoPreview: string | null = null;
  educationStages: LookUpDTO[] = [];
  educationRegions: LookUpDTO[] = [];
  uploadDto: UploadDTO = { file: this.logoFile, folderName: "school" };

  schoolId!: string;

  constructor(
    private fb: FormBuilder,
    private schoolService: SchoolService,
    private router: Router,
    private route: ActivatedRoute,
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
  }

  ngOnInit() {
    this.schoolId = this.route.snapshot.paramMap.get('id')!;
    this.loadLookups();
    this.loadSchoolData();
  }

  private loadLookups() {
    this.accountCustomService.getEducationstages().subscribe({
      next: (next) => (this.educationStages = next.items)
    });
    this.accountCustomService.getEducationregions().subscribe({
      next: (next) => (this.educationRegions = next.items)
    });
  }

  private loadSchoolData() {
    this.schoolService.get(this.schoolId).subscribe({
      next: (school) => {
        this.schoolForm.patchValue(school);
        if (school.logoUrl) {
          this.logoPreview = school.logoUrl;
        }
      },
      error: (err) => alert('Error loading school: ' + err.message)
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.logoFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => (this.logoPreview = e.target.result);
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

  submit() {
    if (this.schoolForm.invalid) return;
    const dto: CreateUpdateSchoolDTO = this.schoolForm.value;
    this.loading = true;

    const upload$ = this.logoFile
    if(upload$){  
    this.uploadService.uploadImageByInput(this.uploadDto).subscribe({
        next: (next) => {
          dto.logoUrl = next.data;
          this.updateSchool(dto);
        },
        error: (err) => {
          this.loading = false;
          alert('Error uploading logo: ' + err.message);
        }
       });
   
    } else {
      this.updateSchool(dto);
    }
  }

  private updateSchool(dto: CreateUpdateSchoolDTO) {
    this.schoolService.update(this.schoolId, dto).subscribe({
      next: () => {
        this.loading = false;
        alert('School updated successfully!');
        this.router.navigate(['/schools']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });
  }

}
