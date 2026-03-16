import { TestBed } from '@angular/core/testing';

import { OrderResolve } from './order-resolve';

describe('OrderResolve', () => {
  let service: OrderResolve;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrderResolve);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
