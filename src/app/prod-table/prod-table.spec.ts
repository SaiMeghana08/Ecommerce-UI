import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdTable } from './prod-table';

describe('ProdTable', () => {
  let component: ProdTable;
  let fixture: ComponentFixture<ProdTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
