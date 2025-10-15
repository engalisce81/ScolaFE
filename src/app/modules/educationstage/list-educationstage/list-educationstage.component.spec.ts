import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEducationstageComponent } from './list-educationstage.component';

describe('ListEducationstageComponent', () => {
  let component: ListEducationstageComponent;
  let fixture: ComponentFixture<ListEducationstageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEducationstageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEducationstageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
