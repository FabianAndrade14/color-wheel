import { Component, AfterViewInit, ElementRef, ViewChild, Input } from '@angular/core';
import { WHEEL_COLORS } from 'src/app/core/utils/colors.const';
import { calculateSelectedIndex } from 'src/app/core/utils/wheel-math.util';
import { SpinsService } from 'src/app/core/services/spins.service';

@Component({
  selector: 'app-wheel-canvas',
  templateUrl: './wheel-canvas.component.html',
  styleUrls: ['./wheel-canvas.component.scss']
})
export class WheelCanvasComponent implements AfterViewInit {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @Input() playerName = 'Jugador';
  ctx!: CanvasRenderingContext2D;
  rotation = 0;
  isSpinning = false;

  constructor(private spinsService: SpinsService) {}

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = Math.min(600, window.innerWidth - 80);
    canvas.height = canvas.width;
    this.ctx = canvas.getContext('2d')!;
    this.drawWheel();
  }

  drawWheel() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = this.ctx;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) - 6;
    const n = WHEEL_COLORS.length;
    const arc = (2 * Math.PI) / n;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < n; i++) {
      const start = i * arc + this.rotation;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, start + arc);
      ctx.closePath();
      ctx.fillStyle = WHEEL_COLORS[i].color;
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + arc / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(WHEEL_COLORS[i].label, radius - 10, 6);
      ctx.restore();
    }

    // pointer
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.moveTo(cx, cy - radius - 18);
    ctx.lineTo(cx - 14, cy - radius + 6);
    ctx.lineTo(cx + 14, cy - radius + 6);
    ctx.closePath();
    ctx.fill();
  }

  spin() {
    if (this.isSpinning) return;
    this.isSpinning = true;

    const extraRot = Math.random() * Math.PI * 6 + Math.PI * 4;
    const duration = 3800;
    const start = performance.now();
    const initial = this.rotation;

    const step = (t: number) => {
      const elapsed = t - start;
      const p = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - p, 3); // cubic out
      this.rotation = initial + extraRot * ease;
      this.drawWheel();
      if (p < 1) requestAnimationFrame(step);
      else this.finish();
    };
    requestAnimationFrame(step);
  }

  async finish() {
    const idx = calculateSelectedIndex(this.rotation, WHEEL_COLORS.length);
    const picked = WHEEL_COLORS[idx];
    this.isSpinning = false;

    try {
      await this.spinsService.saveSpin({
        name: this.playerName,
        color: picked.label,
        createdAt: Date.now()
      });
    } catch (e) {
      console.error('Error saving spin', e);
    }

    // notificación simple (puedes reemplazar por modal)
    alert(`${this.playerName} obtuvo ${picked.label}`);
  }
}
