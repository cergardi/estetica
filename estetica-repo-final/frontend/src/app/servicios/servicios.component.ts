import { Component } from '@angular/core';

@Component({
  selector: 'app-servicios',
  template: `
  <h2>{{ 'SERVICIOS.TITLE' | translate }}</h2>
  <div class="service-list">
    <article class="service">
      <h3>{{ 'SERV1.TITLE' | translate }}</h3>
      <p>{{ 'SERV1.DESCRIPTION' | translate }}</p>
      <p class="price">€60</p>
    </article>
    <article class="service">
      <h3>{{ 'SERV2.TITLE' | translate }}</h3>
      <p>{{ 'SERV2.DESCRIPTION' | translate }}</p>
      <p class="price">€50</p>
    </article>
  </div>
  `,
  styles: [`
    .service-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
    .service{padding:16px;border-radius:8px;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,0.04)}
    .price{font-weight:700;color:#5c3a2e}
  `]
})
export class ServiciosComponent {}
