import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateEducationstageComponent } from './update-educationstage.component';

describe('UpdateEducationstageComponent', () => {
  let component: UpdateEducationstageComponent;
  let fixture: ComponentFixture<UpdateEducationstageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateEducationstageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateEducationstageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
