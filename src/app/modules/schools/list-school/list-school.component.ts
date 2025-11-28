import { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Component, ElementRef, EventEmitter, input, OnInit, Output } from '@angular/core';
import { SchoolDTO, SchoolService } from '@proxy/schools';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FileContentResult } from '@proxy/microsoft/asp-net-core/mvc/models';
import { FileUploadService } from '@proxy/file-uploads';

@Component({
  selector: 'app-list-school',
  imports: [CommonModule, FormsModule, RouterModule, RouterLink],
  standalone: true,
  templateUrl: './list-school.component.html',
  styleUrl: './list-school.component.scss'
})
export class ListSchoolComponent implements OnInit {
  schools: SchoolDTO[] = [];
  loading = false;
  search = '';

  totalCount = 0;
  pageSize = 10;
  pageIndex = 1;
  selectedFile?: File;

  // Delete confirmation state
  showDeleteConfirm = false;
  schoolToDelete!: SchoolDTO;

  constructor(private schoolService: SchoolService, private fileUploadService:FileUploadService ,private router: Router) {}

  ngOnInit(): void {
    this.loadSchools();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }}

      uploadFile() {

       if(this.selectedFile){ 
        this.schoolService.readExcel(this.selectedFile).subscribe({
          next:(res)=>{this.loadSchools()},
          error:()=>{console.log("error")}
        });
        
      }

      }
  loadSchools(): void {
    this.loading = true;
    const skipCount = (this.pageIndex - 1) * this.pageSize;

    const input: PagedAndSortedResultRequestDto = {
      maxResultCount: this.pageSize,
      skipCount: skipCount,
      sorting: ''
    };

    this.schoolService.getList(input, this.search).subscribe({
      next: (res: PagedResultDto<SchoolDTO>) => {
        this.schools = res.items;
        this.totalCount = res.totalCount;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    this.pageIndex = 1; // Reset to first page when searching
    this.loadSchools();
  }

  onPageChange(page: number): void {
    this.pageIndex = page;
    this.loadSchools();
  }

  confirmDelete(school: SchoolDTO): void {
    this.schoolToDelete = school;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.schoolToDelete = null!;
  }

  deleteSchool(): void {
    if (!this.schoolToDelete) return;

    this.schoolService.delete(this.schoolToDelete.id).subscribe({
      next: () => {
        // Reload the data instead of just filtering to maintain pagination consistency
        this.loadSchools();
        this.showDeleteConfirm = false;
        this.schoolToDelete = null!;
      },
      error: (error) => {
        console.error('Failed to delete school:', error);
        this.showDeleteConfirm = false;
        this.schoolToDelete = null!;
      }
    });
  }

  // Helper function for template to calculate total pages
  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }

 downloadExcelFile(): void {
  this.fileUploadService.downloadExcel().subscribe({
    next: (blob: Blob) => {
      if (!blob) {
        console.error('No file received');
        return;
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');

      a.href = url;
      a.download = 'Scola_schools.xlsx'; // اسم ثابت لأن observe غير مدعوم في ABP Angular
      a.click();

      window.URL.revokeObjectURL(url);
    },
    error: (err) => {
      console.error('Error downloading Excel file', err);
    }
  });
}


}


