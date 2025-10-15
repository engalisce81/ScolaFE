import { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EducationSubjectDTO, EducationSubjectService } from '@proxy/education-subjects';

@Component({
  selector: 'app-list-educationsubject',
  imports: [FormsModule,RouterLink],
  templateUrl: './list-educationsubject.component.html',
  styleUrl: './list-educationsubject.component.scss'
})
export class ListEducationsubjectComponent implements OnInit {
subjects: EducationSubjectDTO[] = [];
  loading = false;
  search = '';

  totalCount = 0;
  pageSize = 10;
  pageIndex = 1;

  // Delete confirmation state
  showDeleteConfirm = false;
  subjectToDelete!: EducationSubjectDTO;

  constructor(private subjectService: EducationSubjectService, private router: Router) {}

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects(): void {
    this.loading = true;
    const skipCount = (this.pageIndex - 1) * this.pageSize;

    const input: PagedAndSortedResultRequestDto = {
      maxResultCount: this.pageSize,
      skipCount: skipCount,
      sorting: ''
    };

    this.subjectService.getList(input, this.search).subscribe({
      next: (res: PagedResultDto<EducationSubjectDTO>) => {
        this.subjects = res.items;
        this.totalCount = res.totalCount;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    this.pageIndex = 1;
    this.loadSubjects();
  }

  onPageChange(page: number): void {
    this.pageIndex = page;
    this.loadSubjects();
  }

  confirmDelete(subject: EducationSubjectDTO): void {
    this.subjectToDelete = subject;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.subjectToDelete = null!;
  }

  deleteSubject(): void {
    if (!this.subjectToDelete) return;

    this.subjectService.delete(this.subjectToDelete.id).subscribe({
      next: () => {
        this.loadSubjects();
        this.showDeleteConfirm = false;
        this.subjectToDelete = null!;
      },
      error: (error) => {
        console.error('Failed to delete subject:', error);
        this.showDeleteConfirm = false;
        this.subjectToDelete = null!;
      }
    });
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }
}
