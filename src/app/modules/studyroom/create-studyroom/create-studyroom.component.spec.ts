import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateStudyroomComponent } from './create-studyroom.component';

describe('CreateStudyroomComponent', () => {
  let component: CreateStudyroomComponent;
  let fixture: ComponentFixture<CreateStudyroomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateStudyroomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateStudyroomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
