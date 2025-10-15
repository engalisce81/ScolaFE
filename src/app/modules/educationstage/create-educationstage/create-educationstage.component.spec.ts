import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEducationstageComponent } from './create-educationstage.component';

describe('CreateEducationstageComponent', () => {
  let component: CreateEducationstageComponent;
  let fixture: ComponentFixture<CreateEducationstageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEducationstageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEducationstageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
