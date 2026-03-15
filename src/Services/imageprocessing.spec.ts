import { TestBed } from '@angular/core/testing';

import { Imageprocessing } from './imageprocessing';

describe('Imageprocessing', () => {
  let service: Imageprocessing;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Imageprocessing);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
