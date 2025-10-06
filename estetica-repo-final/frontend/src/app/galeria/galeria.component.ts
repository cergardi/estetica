import { Component } from '@angular/core';

@Component({
  selector: 'app-galeria',
  template: `
  <h2>{{ 'GALERIA.TITLE' | translate }}</h2>
  <div class="gallery">
    <div class="photo" *ngFor="let i of photos">Photo {{i}}</div>
  </div>
  `,
  styles: [`
    .gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
    .photo{height:140px;background:linear-gradient(135deg,#f7f2f0,#efe7e3);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#7a6154;font-weight:600}
  `]
})
export class GaleriaComponent {
  photos = [1,2,3,4,5,6];
}
