import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AcountCustomService } from '@proxy/acount-customs';
import { GradeLevelDTO, GradeLevelService } from '@proxy/education-stages';
import { EducationSubjectService, EducationSubjectDTO, CreateUpdateEducationSubjectDTO } from '@proxy/education-subjects';
import { UploadDTO } from '@proxy/file-upload';
import { FileUploadService } from '@proxy/file-uploads';
import { LookUpDTO } from '@proxy/look-up';

@Component({
  selector: 'app-update-educationsubject',
  imports: [RouterLink ,ReactiveFormsModule],
  templateUrl: './update-educationsubject.component.html',
  styleUrl: './update-educationsubject.component.scss'
})
export class UpdateEducationsubjectComponent implements OnInit {
subjectForm: FormGroup;
  loading = false;
  saving = false;
  uploading = false;
  subjectId: string;

  educationStages: LookUpDTO[] = [];
  gradeLevels: GradeLevelDTO[] = [];

  constructor(
    private fb: FormBuilder,
    private subjectService: EducationSubjectService,
    private acountService: AcountCustomService,
    private gradeService: GradeLevelService,
    private uploadService: FileUploadService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.subjectForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: [''],
      logoUrl: [''],
      educationStageIds: this.fb.array([], [Validators.required, this.minSelectedCheckboxes(1)]),
      gradeLevelIds: this.fb.array([], [Validators.required, this.minSelectedCheckboxes(1)])
    });

    this.subjectId = this.route.snapshot.paramMap.get('id') || '';
  }

  ngOnInit(): void {
    this.loadLookups();
    this.loadSubjectData();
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

  loadSubjectData() {
    if (!this.subjectId) {
      alert('❌ Subject ID is missing');
      this.router.navigate(['/educationsubjects']);
      return;
    }

    this.loading = true;
    this.subjectService.get(this.subjectId).subscribe({
      next: (subject: EducationSubjectDTO) => {
        this.loading = false;
        this.patchFormValues(subject);
      },
      error: (err) => {
        this.loading = false;
        alert('❌ Error loading subject: ' + err.message);
        this.router.navigate(['/educationsubjects']);
      }
    });
  }

  private patchFormValues(subject: EducationSubjectDTO) {
    // 🟢 البيانات الأساسية
    this.subjectForm.patchValue({
      name: subject.name,
     // nameAr: subject.nameAr,
     // logoUrl: subject.logoUrl
    });

    // 🟢 Education Stages المحددة
    const educationStageArray = this.subjectForm.get('educationStageIds') as FormArray;
    this.educationStages.forEach((stage, index) => {
      const isSelected = subject.educationStages?.some(s => s.id === stage.id);
      educationStageArray.at(index).setValue(isSelected);
    });

    // 🟢 Grade Levels المحددة
    const gradeLevelArray = this.subjectForm.get('gradeLevelIds') as FormArray;
    this.gradeLevels.forEach((grade, index) => {
      const isSelected = subject.gradeLevels?.some(g => g.id === grade.id);
      gradeLevelArray.at(index).setValue(isSelected);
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
      folderName: 'subjects',
      userId: ''
    };

    this.uploading = true;
    this.uploadService.uploadImageByInput(uploadData).subscribe({
      next: (res) => {
        this.uploading = false;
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

  // 🟢 إزالة الصورة
  removeImage() {
    this.subjectForm.patchValue({ logoUrl: '' });
  }

  // 🟢 تحديث المادة
  submit() {
    if (this.subjectForm.invalid) return;
    
    const formValue = {
      ...this.subjectForm.value,
      educationStageId: this.getSelectedIds(this.subjectForm.value.educationStageIds, this.educationStages),
      gradeLevelId: this.getSelectedIds(this.subjectForm.value.gradeLevelIds, this.gradeLevels)
    };
    
    const dto: CreateUpdateEducationSubjectDTO = formValue;
    this.saving = true;

    this.subjectService.update(this.subjectId, dto).subscribe({
      next: () => {
        this.saving = false;
        alert('✅ Education subject updated successfully!');
        this.router.navigate(['/educationsubjects']);
      },
      error: (err) => {
        this.saving = false;
        alert('❌ Error updating subject: ' + err.message);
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
