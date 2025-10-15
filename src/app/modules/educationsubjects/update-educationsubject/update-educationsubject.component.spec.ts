import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateEducationsubjectComponent } from './update-educationsubject.component';

describe('UpdateEducationsubjectComponent', () => {
  let component: UpdateEducationsubjectComponent;
  let fixture: ComponentFixture<UpdateEducationsubjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateEducationsubjectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateEducationsubjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
