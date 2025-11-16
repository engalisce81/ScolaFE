import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEducationRegionComponent } from './create-education-region.component';

describe('CreateEducationRegionComponent', () => {
  let component: CreateEducationRegionComponent;
  let fixture: ComponentFixture<CreateEducationRegionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEducationRegionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEducationRegionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
