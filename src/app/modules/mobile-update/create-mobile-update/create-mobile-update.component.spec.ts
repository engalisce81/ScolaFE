import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMobileUpdateComponent } from './create-mobile-update.component';

describe('CreateMobileUpdateComponent', () => {
  let component: CreateMobileUpdateComponent;
  let fixture: ComponentFixture<CreateMobileUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateMobileUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateMobileUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
