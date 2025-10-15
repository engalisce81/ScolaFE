import { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GradeLevelDTO, GradeLevelService } from '@proxy/education-stages';

@Component({
  selector: 'app-list-gradelevel',
  imports: [FormsModule,RouterLink],
  templateUrl: './list-gradelevel.component.html',
  styleUrl: './list-gradelevel.component.scss'
})
export class ListGradelevelComponent {
 gradeLevels: GradeLevelDTO[] = [];
  loading = false;
  search = '';

  totalCount = 0;
  pageSize = 10;
  pageIndex = 1;

  // Delete confirmation state
  showDeleteConfirm = false;
  gradeLevelToDelete!: GradeLevelDTO;
  constructor(private gradeLevelService: GradeLevelService, private router: Router) {}

  ngOnInit(): void {
    this.loadGradeLevels();
  }

  loadGradeLevels(): void {
    this.loading = true;
    const skipCount = (this.pageIndex - 1) * this.pageSize;

    const input: PagedAndSortedResultRequestDto = {
      maxResultCount: this.pageSize,
      skipCount: skipCount,
      sorting: ''
    };

    this.gradeLevelService.getList(input, this.search).subscribe({
      next: (res: PagedResultDto<GradeLevelDTO>) => {
        this.gradeLevels = res.items;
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
    this.loadGradeLevels();
  }

  onPageChange(page: number): void {
    this.pageIndex = page;
    this.loadGradeLevels();
  }

  confirmDelete(level: GradeLevelDTO): void {
    this.gradeLevelToDelete = level;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.gradeLevelToDelete = null!;
  }

  deleteGradeLevel(): void {
    if (!this.gradeLevelToDelete) return;

    this.gradeLevelService.delete(this.gradeLevelToDelete.id).subscribe({
      next: () => {
        this.loadGradeLevels();
        this.showDeleteConfirm = false;
        this.gradeLevelToDelete = null!;
      },
      error: (error) => {
        console.error('Failed to delete grade level:', error);
        this.showDeleteConfirm = false;
        this.gradeLevelToDelete = null!;
      }
    });
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }
}
