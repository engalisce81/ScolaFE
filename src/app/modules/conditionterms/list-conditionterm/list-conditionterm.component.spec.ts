import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListConditiontermComponent } from './list-conditionterm.component';

describe('ListConditiontermComponent', () => {
  let component: ListConditiontermComponent;
  let fixture: ComponentFixture<ListConditiontermComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListConditiontermComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListConditiontermComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
