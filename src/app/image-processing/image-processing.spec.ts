import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageProcessing } from './image-processing';

describe('ImageProcessing', () => {
  let component: ImageProcessing;
  let fixture: ComponentFixture<ImageProcessing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageProcessing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageProcessing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
