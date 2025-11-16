import { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EducationalRegionDto, EducationalRegionService } from '@proxy/educational-regions';

@Component({
  selector: 'app-list-education-region',
  imports: [FormsModule,RouterLink],
  templateUrl: './list-education-region.component.html',
  styleUrl: './list-education-region.component.scss'
})
export class ListEducationRegionComponent {
 educationalRegions: EducationalRegionDto[] = [];
  loading = false;
  search = '';

  totalCount = 0;
  pageSize = 10;
  pageIndex = 1;

  // Delete confirmation state
  showDeleteConfirm = false;
  regionToDelete!: EducationalRegionDto;

  constructor(private educationalRegionService: EducationalRegionService, private router: Router) {}

  ngOnInit(): void {
    this.loadRegions();
  }

  loadRegions(): void {
    this.loading = true;
    const skipCount = (this.pageIndex - 1) * this.pageSize;

    const input: PagedAndSortedResultRequestDto = {
      maxResultCount: this.pageSize,
      skipCount: skipCount,
      sorting: ''
    };

    this.educationalRegionService.getList(input, this.search).subscribe({
      next: (res: PagedResultDto<EducationalRegionDto>) => {
        this.educationalRegions = res.items;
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
    this.loadRegions();
  }

  onPageChange(page: number): void {
    this.pageIndex = page;
    this.loadRegions();
  }

  confirmDelete(region: EducationalRegionDto): void {
    this.regionToDelete = region;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.regionToDelete = null!;
  }

  deleteRegion(): void {
    if (!this.regionToDelete) return;

    this.educationalRegionService.delete(this.regionToDelete.id).subscribe({
      next: () => {
        this.loadRegions();
        this.showDeleteConfirm = false;
        this.regionToDelete = null!;
      },
      error: (error) => {
        console.error('Failed to delete region:', error);
        this.showDeleteConfirm = false;
        this.regionToDelete = null!;
      }
    });
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }
}
