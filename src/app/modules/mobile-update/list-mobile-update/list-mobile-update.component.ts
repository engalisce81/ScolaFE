import { PagedResultDto } from '@abp/ng.core';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MobileUpdateDto, MobileUpdateService } from '@proxy/mobile-updates';

@Component({
  selector: 'app-list-mobile-update',
  imports: [RouterLink,FormsModule],
  templateUrl: './list-mobile-update.component.html',
  styleUrl: './list-mobile-update.component.scss'
})
export class ListMobileUpdateComponent {
updates: MobileUpdateDto[] = [];
  loading = false;
  search = '';

  totalCount = 0;
  pageSize = 10;
  pageIndex = 1;

  // Delete confirmation
  showDeleteConfirm = false;
  updateToDelete!: MobileUpdateDto;

  constructor(
    private mobileUpdateService: MobileUpdateService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadUpdates();
  }

  loadUpdates() {
    this.loading = true;

    const skipCount = (this.pageIndex - 1) * this.pageSize;

    this.mobileUpdateService
      .getList(skipCount, this.pageSize, this.search)
      .subscribe({
        next: (res: PagedResultDto<MobileUpdateDto>) => {
          this.updates = res.items;
          this.totalCount = res.totalCount;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
  }

  onSearchChange() {
    this.pageIndex = 1;
    this.loadUpdates();
  }

  onPageChange(page: number) {
    this.pageIndex = page;
    this.loadUpdates();
  }

  confirmDelete(update: MobileUpdateDto) {
    this.updateToDelete = update;
    this.showDeleteConfirm = true;
  }

  cancelDelete() {
    this.showDeleteConfirm = false;
    this.updateToDelete = null!;
  }

  deleteUpdate() {
    if (!this.updateToDelete) return;

    this.mobileUpdateService.delete(this.updateToDelete.id).subscribe({
      next: () => {
        this.loadUpdates();
        this.showDeleteConfirm = false;
        this.updateToDelete = null!;
      },
      error: () => {
        this.showDeleteConfirm = false;
        this.updateToDelete = null!;
      }
    });
  }

  get totalPages() {
    return Math.ceil(this.totalCount / this.pageSize);
  }
}
