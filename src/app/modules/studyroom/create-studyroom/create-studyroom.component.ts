import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudyRoomService, CreateUpdateStudyRoomDTO } from '@proxy/study-rooms';

@Component({
  selector: 'app-create-studyroom',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './create-studyroom.component.html',
  styleUrl: './create-studyroom.component.scss'
})
export class CreateStudyroomComponent {
studyRoomForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private studyRoomService: StudyRoomService,
    private router: Router
  ) {
    this.studyRoomForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: ['', Validators.required]
    });
  }

  submit() {
    if (this.studyRoomForm.invalid) return;

    const dto: CreateUpdateStudyRoomDTO = this.studyRoomForm.value;
    this.loading = true;

    this.studyRoomService.create(dto).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/studyrooms']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });
  }
}
