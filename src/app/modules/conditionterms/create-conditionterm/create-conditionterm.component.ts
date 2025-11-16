import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import { TermConditionService, CreateUpdateTermConditionDTO } from '@proxy/term-conditions';

@Component({
  selector: 'app-create-conditionterm',
  imports: [ReactiveFormsModule,FormsModule ,QuillModule],
  templateUrl: './create-conditionterm.component.html',
  styleUrl: './create-conditionterm.component.scss'
})
export class CreateConditiontermComponent {
 htmlContent: string = '';
  isSaving: boolean = false;
  message: string = '';
 modules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ header: [1, 2, 3, false] }],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image', 'code-block']
    ]
  };
  constructor(private termConditionService: TermConditionService) {}

  saveToServer(): void {
    this.isSaving = true;

    const dto: CreateUpdateTermConditionDTO = {
      description: this.htmlContent // هنا نخزن الـ HTML كـ string
    };

    this.termConditionService.create(dto).subscribe({
      next: (res) => {
        this.isSaving = false;
        this.message = '✅ تم حفظ الشروط والأحكام في السيرفر بنجاح';
        console.log('Created:', res);
      },
      error: (err) => {
        this.isSaving = false;
        this.message = '❌ حدث خطأ أثناء الحفظ';
        console.error(err);
      }
    });
  }
}
