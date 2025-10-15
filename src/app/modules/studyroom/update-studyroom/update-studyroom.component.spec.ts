import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateStudyroomComponent } from './update-studyroom.component';

describe('UpdateStudyroomComponent', () => {
  let component: UpdateStudyroomComponent;
  let fixture: ComponentFixture<UpdateStudyroomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateStudyroomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateStudyroomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
