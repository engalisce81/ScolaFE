import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMobileUpdateComponent } from './list-mobile-update.component';

describe('ListMobileUpdateComponent', () => {
  let component: ListMobileUpdateComponent;
  let fixture: ComponentFixture<ListMobileUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListMobileUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListMobileUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
