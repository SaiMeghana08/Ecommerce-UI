import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDetailsMore } from './view-details-more';

describe('ViewDetailsMore', () => {
  let component: ViewDetailsMore;
  let fixture: ComponentFixture<ViewDetailsMore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewDetailsMore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDetailsMore);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
