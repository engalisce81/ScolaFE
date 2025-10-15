import { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudyRoomDTO, StudyRoomService } from '@proxy/study-rooms';

@Component({
  selector: 'app-list-studyroom',
  imports: [ReactiveFormsModule ,FormsModule,RouterLink],
  templateUrl: './list-studyroom.component.html',
  styleUrl: './list-studyroom.component.scss'
})
export class ListStudyroomComponent {
 studyRooms: StudyRoomDTO[] = [];
  loading = false;
  search = '';

  totalCount = 0;
  pageSize = 10;
  pageIndex = 1;

  // Delete confirmation state
  showDeleteConfirm = false;
  studyRoomToDelete!: StudyRoomDTO;

  constructor(private studyRoomService: StudyRoomService, private router: Router) {}

  ngOnInit(): void {
    this.loadStudyRooms();
  }

  loadStudyRooms(): void {
    this.loading = true;
    const skipCount = (this.pageIndex - 1) * this.pageSize;

    const input: PagedAndSortedResultRequestDto = {
      maxResultCount: this.pageSize,
      skipCount: skipCount,
      sorting: ''
    };

    this.studyRoomService.getList(input).subscribe({
      next: (res: PagedResultDto<StudyRoomDTO>) => {
        this.studyRooms = res.items;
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
    this.loadStudyRooms();
  }

  onPageChange(page: number): void {
    this.pageIndex = page;
    this.loadStudyRooms();
  }

  confirmDelete(room: StudyRoomDTO): void {
    this.studyRoomToDelete = room;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.studyRoomToDelete = null!;
  }

  deleteStudyRoom(): void {
    if (!this.studyRoomToDelete) return;

    this.studyRoomService.delete(this.studyRoomToDelete.id).subscribe({
      next: () => {
        this.loadStudyRooms();
        this.showDeleteConfirm = false;
        this.studyRoomToDelete = null!;
      },
      error: (error) => {
        console.error('Failed to delete study room:', error);
        this.showDeleteConfirm = false;
        this.studyRoomToDelete = null!;
      }
    });
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }
}
