import { PagedResultDto } from '@abp/ng.core';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EducationStageDTO, EducationStageService, GradeLevelDTO, GradeLevelService } from '@proxy/education-stages';
import { LookUpDTO } from '@proxy/look-up';
import { StudentInfoDTO, TeachingSttafMySchoolDTO, MySchoolAdministrativeStaffDTO, ScolaMobileService } from '@proxy/scola-mobiles';
import { SocialCaseDTO, SocialCaseService } from '@proxy/social-cases';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-list-member',
  imports: [],
  templateUrl: './list-member.component.html',
  styleUrl: './list-member.component.scss'
})
export class ListMemberComponent {
 activeTab: 'students' | 'administrative' | 'teaching' = 'students';
  
  // 🟢 بيانات التحميل
  loading = false;
  
  // 🟢 بيانات الطلاب
  studentsData: PagedResultDto<SocialCaseDTO> | null = null;
  
  // 🟢 بيانات الهيئات
  administrativeStaff: MySchoolAdministrativeStaffDTO | null = null;
  teachingStaff: TeachingSttafMySchoolDTO | null = null;
  
  // 🟢 الفلاتر والترقيم
  selectedEducationStageId: string = '';
  selectedGradeLevelId: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  totalCount: number = 0;
  
  // 🟢 بيانات القوائم المنسدلة
  educationStages: EducationStageDTO[] = [];
  gradeLevels: GradeLevelDTO[] = [];
  
  // 🟢 الاشتراكات
  private subscriptions: Subscription = new Subscription();
  
  // 🟢 معرّف المدرسة من الـ route parameters
  schoolId: string = '';

  constructor(
    private scolaMobileService: ScolaMobileService,
    private educationStageService: EducationStageService,
    private gradeLevelService: GradeLevelService,
    private route: ActivatedRoute,
    private router: Router,
    private socialCase :SocialCaseService
  ) {}

  ngOnInit(): void {
    this.loadSchoolIdFromParams();
  }

  ngOnDestroy(): void {
    // 🟢 تنظيف الاشتراكات عند تدمير الكومبوننت
    this.subscriptions.unsubscribe();
  }

  // 🟢 تحميل schoolId من الـ route parameters
  loadSchoolIdFromParams(): void {
    this.subscriptions.add(
      this.route.paramMap.subscribe(params => {
        const schoolIdFromParams = params.get('id');
        
        if (schoolIdFromParams) {
          this.schoolId = schoolIdFromParams;
          console.log('Loaded school ID from params:', this.schoolId);
          this.loadEducationStages();
          this.loadGradeLevels();
          this.loadCurrentTabData();
        } else {
          console.error('No schoolId found in route parameters');
          this.schoolId = '';
        }
      })
    );

  
  }

  // 🟢 تحميل مراحل التعليم
  loadEducationStages(): void {
    this.subscriptions.add(
      this.educationStageService.getList({ maxResultCount: 100, skipCount: 0 },'').subscribe({
        next: (res) => {
          this.educationStages = res.items;
        },
        error: (err) => {
          console.error('Error loading education stages:', err);
        }
      })
    );
  }

  // 🟢 تحميل الصفوف الدراسية
  loadGradeLevels(): void {
    this.subscriptions.add(
      this.gradeLevelService.getList({ maxResultCount: 100, skipCount: 0 },'').subscribe({
        next: (res) => {
          this.gradeLevels = res.items;
        },
        error: (err) => {
          console.error('Error loading grade levels:', err);
        }
      })
    );
  }

  // 🟢 تبديل التبويب
  switchTab(tab: 'students' | 'administrative' | 'teaching'): void {
    if (this.activeTab !== tab && !this.loading && this.schoolId) {
      this.activeTab = tab;
      this.currentPage = 1;
      this.loadCurrentTabData();
    }
  }

  // 🟢 تحميل بيانات التبويب الحالي
  loadCurrentTabData(): void {
    if (!this.schoolId) {
      console.error('Cannot load data: schoolId is missing');
      return;
    }

    this.loading = true;

    switch (this.activeTab) {
      case 'students':
        this.loadStudents();
        break;
      case 'administrative':
        this.loadAdministrativeStaff();
        break;
      case 'teaching':
        this.loadTeachingStaff();
        break;
    }
  }

  // 🟢 تحميل بيانات الطلاب
  loadStudents(): void {
    const skipCount = (this.currentPage - 1) * this.pageSize;
    
    this.subscriptions.add(
      this.socialCase
        .getStudentsByStageAndFilters(
          this.schoolId,
          this.selectedEducationStageId,
          null,
          null,
          false,
          skipCount,
          this.pageSize,
          ""
        )
        .subscribe({
          next: (data) => {
            this.studentsData = data;
            this.totalCount = data.totalCount || 0;
            this.loading = false;
            console.log('Students loaded:', data.items?.length);
          },
          error: (err) => {
            console.error('Error loading students:', err);
            this.loading = false;
            this.studentsData = { items: [], totalCount: 0 };
          }
        })
    );
  }

  // 🟢 تحميل الهيئات الإدارية
  loadAdministrativeStaff(): void {
    const skipCount = (this.currentPage - 1) * this.pageSize;
    
    this.subscriptions.add(
      this.scolaMobileService
        .getMyschooladministrativestaffByIdAndSkipCountAndMaxCount(
          this.schoolId,
          skipCount,
          this.pageSize
        )
        .subscribe({
          next: (data) => {
            this.administrativeStaff = data;
            this.loading = false;
            console.log('Administrative staff loaded:', data.sttafs?.length);
          },
          error: (err) => {
            console.error('Error loading administrative staff:', err);
            this.loading = false;
            this.administrativeStaff = { sttafs: [] };
          }
        })
    );
  }

  // 🟢 تحميل الهيئات التعليمية
  loadTeachingStaff(): void {
    const skipCount = (this.currentPage - 1) * this.pageSize;
    
    this.subscriptions.add(
      this.scolaMobileService
        .getMyschoolteachingsttafByIdAndSkipCountAndMaxCount(
          this.schoolId,
          skipCount,
          this.pageSize
        )
        .subscribe({
          next: (data) => {
            this.teachingStaff = data;
            this.loading = false;
            console.log('Teaching staff loaded:', data.sttafs?.length);
          },
          error: (err) => {
            console.error('Error loading teaching staff:', err);
            this.loading = false;
            this.teachingStaff = { sttafs: [] };
          }
        })
    );
  }

  // 🟢 تغيير الفلتر
  onFilterChange(): void {
    this.currentPage = 1;
    this.loadStudents();
  }

  // 🟢 تغيير حجم الصفحة
  onPageSizeChange(): void {
    this.currentPage = 1;
    this.loadCurrentTabData();
  }

  // 🟢 الصفحة التالية
  nextPage(): void {
    if (this.currentPage < this.getTotalPages()) {
      this.currentPage++;
      this.loadCurrentTabData();
    }
  }

  // 🟢 الصفحة السابقة
  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadCurrentTabData();
    }
  }

  // 🟢 حساب إجمالي الصفحات
  getTotalPages(): number {
    if (!this.totalCount) return 1;
    return Math.ceil(this.totalCount / this.pageSize);
  }

  // 🟢 الحصول على اسم التبويب الحالي
  getCurrentTabName(): string {
    switch (this.activeTab) {
      case 'students': return 'students';
      case 'administrative': return 'administrative staff';
      case 'teaching': return 'teaching staff';
      default: return '';
    }
  }

  // 🟢 الحصول على الأحرف الأولى من الاسم
  getInitials(name: string | undefined): string {
    if (!name) return '?';
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }
}
