import { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EducationStageDTO, EducationStageService } from '@proxy/education-stages';

@Component({
  selector: 'app-list-educationstage',
  imports: [FormsModule,RouterLink],
  templateUrl: './list-educationstage.component.html',
  styleUrl: './list-educationstage.component.scss'
})
export class ListEducationstageComponent implements OnInit {
stages: EducationStageDTO[] = [];
  loading = false;
  search = '';

  totalCount = 0;
  pageSize = 10;
  pageIndex = 1;

  // Delete confirmation state
  showDeleteConfirm = false;
  stageToDelete!: EducationStageDTO;

  constructor(private stageService: EducationStageService, private router: Router) {}

  ngOnInit(): void {
    this.loadStages();
  }

  loadStages(): void {
    this.loading = true;
    const skipCount = (this.pageIndex - 1) * this.pageSize;

    const input: PagedAndSortedResultRequestDto = {
      maxResultCount: this.pageSize,
      skipCount: skipCount,
      sorting: ''
    };

    this.stageService.getList(input ,this.search).subscribe({
      next: (res: PagedResultDto<EducationStageDTO>) => {
        this.stages = res.items;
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
    this.loadStages();
  }

  onPageChange(page: number): void {
    this.pageIndex = page;
    this.loadStages();
  }

  confirmDelete(stage: EducationStageDTO): void {
    this.stageToDelete = stage;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.stageToDelete = null!;
  }

  deleteStage(): void {
    if (!this.stageToDelete) return;

    this.stageService.delete(this.stageToDelete.id).subscribe({
      next: () => {
        this.loadStages();
        this.showDeleteConfirm = false;
        this.stageToDelete = null!;
      },
      error: (error) => {
        console.error('Failed to delete stage:', error);
        this.showDeleteConfirm = false;
        this.stageToDelete = null!;
      }
    });
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }
}
