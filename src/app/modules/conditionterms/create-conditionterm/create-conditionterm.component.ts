import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import { TermConditionService, CreateUpdateTermConditionDTO } from '@proxy/term-conditions';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-create-conditionterm',
  imports: [ReactiveFormsModule,FormsModule ,QuillModule,RouterLink],
  templateUrl: './create-conditionterm.component.html',
  styleUrl: './create-conditionterm.component.scss'
})
export class CreateConditiontermComponent {
  htmlContent: string = '';
  isSaving: boolean = false;
  isLoading: boolean = false;
  message: string = '';
  messageType: 'success' | 'error' = 'success';
  wordCount: number = 0;
  charCount: number = 0;

  // Editor configuration
  modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'font': [] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'script': 'sub'}, { 'script': 'super' }],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['blockquote', 'code-block'],
      ['link', 'image', 'video'],
      ['clean']
    ]
  };

  editorStyles = {
    height: '400px',
    backgroundColor: '#f8f9fa'
  };

  constructor(private termConditionService: TermConditionService) {}

  ngOnInit(): void {
    this.loadExistingTerms();
  }

  // Load existing terms if available
  loadExistingTerms(): void {
    this.isLoading = true;
    this.termConditionService.getTermconditionLast().subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res ) {
          this.htmlContent = res.description;
          this.calculateStats();
          this.showMessage('Current terms and conditions loaded successfully', 'success');
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Error loading terms:', err);
      }
    });
  }

  // Calculate text statistics
  onContentChange(): void {
    this.calculateStats();
  }

  calculateStats(): void {
    // Remove HTML tags to get plain text
    const text = this.htmlContent.replace(/<[^>]*>/g, '');
    this.wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    this.charCount = text.length;
  }

  // Save to server
  saveToServer(): void {
    if (!this.htmlContent.trim()) {
      this.showMessage('⚠️ Please enter terms and conditions content', 'error');
      return;
    }

    this.isSaving = true;
    
    const dto: CreateUpdateTermConditionDTO = {
      description: this.htmlContent
    };

    // Try to update existing records first
    this.termConditionService.getTermconditionLast ().subscribe({
      next: (res) => {
        
          // Create new record
          this.createTerm(dto);
        
      },
      error: (err) => {
        this.handleError('Error checking existing records', err);
      }
    });
  }

  private createTerm(dto: CreateUpdateTermConditionDTO): void {
    this.termConditionService.create(dto).subscribe({
      next: (res) => {
        this.isSaving = false;
        this.showMessage('✅ Terms and conditions created successfully', 'success');
        console.log('Created:', res);
      },
      error: (err) => this.handleError('❌ Error creating terms and conditions', err)
    });
  }

  private updateTerm(id: string, dto: CreateUpdateTermConditionDTO): void {
    this.termConditionService.update(id, dto).subscribe({
      next: (res) => {
        this.isSaving = false;
        this.showMessage('✅ Terms and conditions updated successfully', 'success');
        console.log('Updated:', res);
      },
      error: (err) => this.handleError('❌ Error updating terms and conditions', err)
    });
  }

  private handleError(message: string, error: any): void {
    this.isSaving = false;
    this.showMessage(message, 'error');
    console.error('Error:', error);
  }

  // Clear editor
  clearEditor(): void {
    if (confirm('Are you sure you want to clear all content?')) {
      this.htmlContent = '';
      this.wordCount = 0;
      this.charCount = 0;
      this.showMessage('Content cleared successfully', 'success');
    }
  }

  // Show messages
  private showMessage(msg: string, type: 'success' | 'error'): void {
    this.message = msg;
    this.messageType = type;
    
    // Auto-hide message after 5 seconds
    setTimeout(() => {
      this.message = '';
    }, 5000);
  }
}
