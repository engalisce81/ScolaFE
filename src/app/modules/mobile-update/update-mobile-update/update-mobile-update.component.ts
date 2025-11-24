import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { MobileUpdateService, CreateUpdateMobileUpdateDto } from '@proxy/mobile-updates';

@Component({
  selector: 'app-update-mobile-update',
  imports: [RouterLink ,ReactiveFormsModule],
  templateUrl: './update-mobile-update.component.html',
  styleUrl: './update-mobile-update.component.scss'
})
export class UpdateMobileUpdateComponent {
 updateForm: FormGroup;
  loading = false;
  updateId!: string;

  constructor(
    private fb: FormBuilder,
    private mobileUpdateService: MobileUpdateService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.updateForm = this.fb.group({
      version: ['', Validators.required],
      platform: ['', Validators.required],
      description: [''],
      isForceUpdate: [false],
      releaseDate: ['']
    });
  }

  ngOnInit() {
    this.updateId = this.route.snapshot.paramMap.get('id')!;
    this.loadUpdateData();
  }

  private loadUpdateData() {
    this.mobileUpdateService.get(this.updateId).subscribe({
      next: (data) => {
        this.updateForm.patchValue(data);
      },
      error: (err) => alert('Error loading data: ' + err.message)
    });
  }

  submit() {
    if (this.updateForm.invalid) return;

    const dto: CreateUpdateMobileUpdateDto = this.updateForm.value;
    this.loading = true;

    this.mobileUpdateService.update(this.updateId, dto).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/mobileversions']);
      },
      error: (err) => {
        this.loading = false;
        alert('Error: ' + err.message);
      }
    });
  }
}
