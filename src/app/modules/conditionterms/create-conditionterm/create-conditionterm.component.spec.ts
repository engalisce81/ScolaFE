import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateConditiontermComponent } from './create-conditionterm.component';

describe('CreateConditiontermComponent', () => {
  let component: CreateConditiontermComponent;
  let fixture: ComponentFixture<CreateConditiontermComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateConditiontermComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateConditiontermComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
