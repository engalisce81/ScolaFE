import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MobileUpdateService, CreateUpdateMobileUpdateDto } from '@proxy/mobile-updates';

@Component({
  selector: 'app-create-mobile-update',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './create-mobile-update.component.html',
  styleUrl: './create-mobile-update.component.scss'
})
export class CreateMobileUpdateComponent {
updateForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private mobileUpdateService: MobileUpdateService,
    private router: Router
  ) {

    this.updateForm = this.fb.group({
      version: ['', Validators.required],
      platform: ['', Validators.required],
      description: [''],
      isForceUpdate: [false],
      releaseDate: ['']
    });
  }

  submit() {
    if (this.updateForm.invalid) return;

    const dto: CreateUpdateMobileUpdateDto = this.updateForm.value;
    this.loading = true;

    this.mobileUpdateService.create(dto).subscribe({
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
