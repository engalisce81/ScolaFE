import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEducationsubjectComponent } from './create-educationsubject.component';

describe('CreateEducationsubjectComponent', () => {
  let component: CreateEducationsubjectComponent;
  let fixture: ComponentFixture<CreateEducationsubjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEducationsubjectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEducationsubjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
