import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersListAdmin } from './orders-list-admin';

describe('OrdersListAdmin', () => {
  let component: OrdersListAdmin;
  let fixture: ComponentFixture<OrdersListAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersListAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrdersListAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
