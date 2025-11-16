import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateEducationRegionComponent } from './update-education-region.component';

describe('UpdateEducationRegionComponent', () => {
  let component: UpdateEducationRegionComponent;
  let fixture: ComponentFixture<UpdateEducationRegionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateEducationRegionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateEducationRegionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
