import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AcountCustomService } from '@proxy/acount-customs';
import { GradeLevelDTO, GradeLevelService } from '@proxy/education-stages';
import { EducationSubjectService, EducationSubjectDTO, CreateUpdateEducationSubjectDTO } from '@proxy/education-subjects';
import { UploadDTO } from '@proxy/file-upload';
import { FileUploadService } from '@proxy/file-uploads';
import { LookUpDTO } from '@proxy/look-up';
import { forkJoin } from 'rxjs';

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
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      nameAr: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      logoUrl: ['', Validators.required],
      educationStageIds: this.fb.array([], [Validators.required, this.minSelectedCheckboxes(1)]),
      gradeLevelIds: this.fb.array([], [Validators.required, this.minSelectedCheckboxes(1)])
    });

    this.subjectId = this.route.snapshot.paramMap.get('id') || '';
  }

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData() {
    if (!this.subjectId) {
      alert('❌ Subject ID is missing');
      this.router.navigate(['/educationsubjects']);
      return;
    }

    this.loading = true;

    // 🟢 تحميل كل البيانات في نفس الوقت باستخدام forkJoin
    forkJoin({
      stages: this.acountService.getEducationstages(),
      grades: this.gradeService.getList({ maxResultCount: 100, skipCount: 0, sorting: '' }, ''),
      subject: this.subjectService.get(this.subjectId)
    }).subscribe({
      next: (results) => {
        this.loading = false;
        
        // 🟢 تعيين البيانات
        this.educationStages = results.stages.items;
        this.gradeLevels = results.grades.items;
        
        // 🟢 إضافة الـ checkboxes بعد ما البيانات اتحمّلت
        this.addCheckboxes(this.educationStages, 'educationStageIds');
        this.addCheckboxes(this.gradeLevels, 'gradeLevelIds');
        
        // 🟢 تعيين قيم الفورم بعد ما الـ checkboxes اتعملت
        this.patchFormValues(results.subject);
      },
      error: (err) => {
        this.loading = false;
        alert('❌ Error loading data: ' + err.message);
        this.router.navigate(['/educationsubjects']);
      }
    });
  }

  private patchFormValues(subject: EducationSubjectDTO) {
    // 🟢 البيانات الأساسية
    this.subjectForm.patchValue({
      name: subject.name,
      nameAr: subject.nameAr,
      logoUrl: subject.logoUrl
    });

    // 🟢 انتظر شوية عشان الـ form arrays تتهيأ
    setTimeout(() => {
      // 🟢 Education Stages المحددة
      if (this.educationStages.length > 0) {
        const educationStageArray = this.subjectForm.get('educationStageIds') as FormArray;
        this.educationStages.forEach((stage, index) => {
          const isSelected = subject.educationStages?.some(s => s.id === stage.id);
          if (educationStageArray.at(index)) {
            educationStageArray.at(index).setValue(!!isSelected);
          }
        });
      }

      // 🟢 Grade Levels المحددة
      if (this.gradeLevels.length > 0) {
        const gradeLevelArray = this.subjectForm.get('gradeLevelIds') as FormArray;
        this.gradeLevels.forEach((grade, index) => {
          const isSelected = subject.gradeLevels?.some(g => g.id === grade.id);
          if (gradeLevelArray.at(index)) {
            gradeLevelArray.at(index).setValue(!!isSelected);
          }
        });
      }
    }, 100);
  }

  // 🟢 دالة لإضافة checkboxes ديناميكيًا
  private addCheckboxes(items: any[], formArrayName: string) {
    const formArray = this.subjectForm.get(formArrayName) as FormArray;
    
    // 🟢 تنظيف الـ FormArray الحالي أولاً
    while (formArray.length !== 0) {
      formArray.removeAt(0);
    }
    
    // 🟢 إضافة الـ controls الجديدة
    items.forEach(() => {
      formArray.push(this.fb.control(false));
    });
  }

  // 🟢 التحقق من تحديد عنصر واحد على الأقل
  minSelectedCheckboxes(min = 1) {
    return (formArray: FormArray) => {
      if (!formArray.controls.length) {
        return { required: true }; // إذا مفيش controls خالص
      }
      
      const totalSelected = formArray.controls
        .map(control => control.value)
        .reduce((prev, next) => next ? prev + 1 : prev, 0);
      return totalSelected >= min ? null : { required: true };
    };
  }

  // 🟢 التحقق من الحقول المطلوبة
  isFieldInvalid(fieldName: string): boolean {
    const field = this.subjectForm.get(fieldName);
    return !!(field && field.invalid && (field.touched || field.dirty));
  }

  // 🟢 خاصة بالـ FormArrays
  isFormArrayInvalid(formArrayName: string): boolean {
    const formArray = this.subjectForm.get(formArrayName) as FormArray;
    return !!(formArray && formArray.invalid && (formArray.touched || formArray.dirty));
  }

  // 🟢 الحصول على رسالة الخطأ
  getErrorMessage(fieldName: string): string {
    const field = this.subjectForm.get(fieldName);
    
    if (field?.errors?.['required']) {
      return 'This field is required';
    }
    
    if (field?.errors?.['minlength']) {
      return `Minimum length is ${field.errors['minlength'].requiredLength} characters`;
    }
    
    if (field?.errors?.['maxlength']) {
      return `Maximum length is ${field.errors['maxlength'].requiredLength} characters`;
    }
    
    return '';
  }

  // 🟢 حدث اختيار الصورة
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    // التحقق من نوع الملف
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      alert('❌ Please select a valid image file (JPEG, PNG, GIF, WEBP)');
      return;
    }

    // التحقق من حجم الملف (5MB كحد أقصى)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('❌ Image size should be less than 5MB');
      return;
    }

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
        this.subjectForm.get('logoUrl')?.markAsTouched();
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
    this.subjectForm.get('logoUrl')?.markAsTouched();
  }

  // 🟢 التحقق من صحة الفورم قبل الإرسال
  validateForm(): boolean {
    if (this.subjectForm.invalid) {
      // Mark all fields as touched to show errors
      Object.keys(this.subjectForm.controls).forEach(key => {
        const control = this.subjectForm.get(key);
        control?.markAsTouched();
      });
      
      alert('❌ Please fill all required fields correctly');
      return false;
    }
    return true;
  }

  // 🟢 تحديث المادة
  submit() {
    if (!this.validateForm()) return;
    
    // 🟢 Debug: شوف البيانات اللي هتتبعت
    console.log('Form values:', this.subjectForm.value);
    console.log('Selected stages:', this.getSelectedIds(this.subjectForm.value.educationStageIds, this.educationStages));
    console.log('Selected grades:', this.getSelectedIds(this.subjectForm.value.gradeLevelIds, this.gradeLevels));
    
    const formValue = {
      name: this.subjectForm.value.name,
      nameAr: this.subjectForm.value.nameAr,
      logoUrl: this.subjectForm.value.logoUrl,
      educationStageId: this.getSelectedIds(this.subjectForm.value.educationStageIds, this.educationStages),
      gradeLevelId: this.getSelectedIds(this.subjectForm.value.gradeLevelIds, this.gradeLevels)
    };
    
    console.log('DTO to be sent:', formValue);
    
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
        console.error('Error details:', err);
        alert('❌ Error updating subject: ' + err.message);
      }
    });
  }

  // 🟢 استخراج الـ IDs المختارة
  private getSelectedIds(checkboxArray: boolean[], items: any[]): string[] {
    if (!checkboxArray || !items) return [];
    
    return checkboxArray
      .map((checked, index) => checked ? items[index]?.id : null)
      .filter(v => v !== null && v !== undefined);
  }
}
