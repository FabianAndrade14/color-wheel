import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WheelCanvasComponent } from './wheel-canvas.component';

describe('WheelCanvasComponent', () => {
  let component: WheelCanvasComponent;
  let fixture: ComponentFixture<WheelCanvasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WheelCanvasComponent]
    });
    fixture = TestBed.createComponent(WheelCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
