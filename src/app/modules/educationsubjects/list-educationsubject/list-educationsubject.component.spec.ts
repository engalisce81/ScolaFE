import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEducationsubjectComponent } from './list-educationsubject.component';

describe('ListEducationsubjectComponent', () => {
  let component: ListEducationsubjectComponent;
  let fixture: ComponentFixture<ListEducationsubjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEducationsubjectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEducationsubjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
