import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEducationRegionComponent } from './list-education-region.component';

describe('ListEducationRegionComponent', () => {
  let component: ListEducationRegionComponent;
  let fixture: ComponentFixture<ListEducationRegionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEducationRegionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEducationRegionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
