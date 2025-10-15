import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { StudyRoomService, CreateUpdateStudyRoomDTO } from '@proxy/study-rooms';

@Component({
  selector: 'app-update-studyroom',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './update-studyroom.component.html',
  styleUrl: './update-studyroom.component.scss'
})
export class UpdateStudyroomComponent {
studyRoomForm: FormGroup;
  loading = false;
  studyRoomId!: string;

  constructor(
    private fb: FormBuilder,
    private studyRoomService: StudyRoomService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.studyRoomForm = this.fb.group({
      name: ['', Validators.required],
      nameAr: ['']
    });
  }

  ngOnInit() {
    this.studyRoomId = this.route.snapshot.paramMap.get('id')!;
    this.loadStudyRoomData();
  }

  private loadStudyRoomData() {
    this.studyRoomService.get(this.studyRoomId).subscribe({
      next: (studyRoom) => {
        this.studyRoomForm.patchValue(studyRoom);
      },
      error: (err) => alert('Error loading study room: ' + err.message)
    });
  }

  submit() {
    if (this.studyRoomForm.invalid) return;
    const dto: CreateUpdateStudyRoomDTO = this.studyRoomForm.value;
    this.loading = true;

    this.studyRoomService.update(this.studyRoomId, dto).subscribe({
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
