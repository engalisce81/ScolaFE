import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { AcountCustomService } from '@proxy/acount-customs';
import { EducationStageDTO, GradeLevelDTO, EducationStageService, GradeLevelService } from '@proxy/education-stages';
import { EducationSubjectService, CreateUpdateEducationSubjectDTO } from '@proxy/education-subjects';
import { UploadDTO } from '@proxy/file-upload';
import { FileUploadService } from '@proxy/file-uploads';
import { LookUpDTO } from '@proxy/look-up';

@Component({
  selector: 'app-create-educationsubject',
  imports: [ReactiveFormsModule],
  templateUrl: './create-educationsubject.component.html',
  styleUrl: './create-educationsubject.component.scss'
})
export class CreateEducationsubjectComponent {
 subjectForm: FormGroup;
  loading = false;
  uploading = false;

  educationStages: LookUpDTO[] = [];
  gradeLevels: GradeLevelDTO[] = [];

  constructor(
    private fb: FormBuilder,
    private subjectService: EducationSubjectService,
    private acountService: AcountCustomService,
    private gradeService: GradeLevelService,
    private uploadService: FileUploadService,
    private router: Router
  ) {
    this.subjectForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: [''],
      logoUrl: [''],
      educationStageIds: this.fb.array([], [Validators.required, this.minSelectedCheckboxes(1)]),
      gradeLevelIds: this.fb.array([], [Validators.required, this.minSelectedCheckboxes(1)])
    });
  }

  ngOnInit(): void {
    this.loadLookups();
  }

  loadLookups() {
    // 🟢 Education Stages
    this.acountService.getEducationstages().subscribe(res => {
      this.educationStages = res.items;
      this.addCheckboxes(this.educationStages, 'educationStageIds');
    });

    // 🟢 Grade Levels
    this.gradeService.getList({ maxResultCount: 100, skipCount: 0, sorting: '' }, '')
      .subscribe(res => {
        this.gradeLevels = res.items;
        this.addCheckboxes(this.gradeLevels, 'gradeLevelIds');
      });
  }

  // 🟢 دالة لإضافة checkboxes ديناميكيًا
  private addCheckboxes(items: any[], formArrayName: string) {
    const formArray = this.subjectForm.get(formArrayName) as FormArray;
    items.forEach(() => formArray.push(this.fb.control(false)));
  }

  // 🟢 التحقق من تحديد عنصر واحد على الأقل
  minSelectedCheckboxes(min = 1) {
    return (formArray: FormArray) => {
      const totalSelected = formArray.controls
        .map(control => control.value)
        .reduce((prev, next) => next ? prev + 1 : prev, 0);
      return totalSelected >= min ? null : { required: true };
    };
  }

  // 🟢 حدث اختيار الصورة
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const uploadData: UploadDTO = {
      file: file,
      folderName: 'subjects', // مجلد داخل التخزين
      userId: '' // اختياري لو النظام بيحتاجه
    };

    this.uploading = true;
    this.uploadService.uploadImageByInput(uploadData).subscribe({
      next: (res) => {
        this.uploading = false;
        // من المفترض أن API يرجع URL الصورة
        const imageUrl = res.data; 
        this.subjectForm.patchValue({ logoUrl: imageUrl });
        alert('✅ Image uploaded successfully!');
      },
      error: (err) => {
        this.uploading = false;
        alert('❌ Upload failed: ' + err.message);
      }
    });
  }

  // 🟢 إنشاء المادة
  submit() {
    if (this.subjectForm.invalid) return;
    
    // 🟢 تحويل FormArray إلى مصفوفة IDs
    const formValue = {
      ...this.subjectForm.value,
      educationStageId: this.getSelectedIds(this.subjectForm.value.educationStageIds, this.educationStages),
      gradeLevelId: this.getSelectedIds(this.subjectForm.value.gradeLevelIds, this.gradeLevels)
    };
    
    const dto: CreateUpdateEducationSubjectDTO = formValue;
    this.loading = true;

    this.subjectService.create(dto).subscribe({
      next: () => {
        this.loading = false;
        alert('✅ Education subject created successfully!');
        this.router.navigate(['/educationsubjects']);
      },
      error: (err) => {
        this.loading = false;
        alert('❌ Error: ' + err.message);
      }
    });
  }

  // 🟢 استخراج الـ IDs المختارة
  private getSelectedIds(checkboxArray: boolean[], items: any[]): number[] {
    return checkboxArray
      .map((checked, index) => checked ? items[index].id : null)
      .filter(v => v !== null);
  }
}
