import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateMobileUpdateComponent } from './update-mobile-update.component';

describe('UpdateMobileUpdateComponent', () => {
  let component: UpdateMobileUpdateComponent;
  let fixture: ComponentFixture<UpdateMobileUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateMobileUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateMobileUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
