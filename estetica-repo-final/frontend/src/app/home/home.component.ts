import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
  <section class="hero premium-hero">
    <div class="hero-inner">
      <h2> {{ 'HOME.TITLE' | translate }} </h2>
      <p> {{ 'HOME.SUBTITLE' | translate }} </p>
      <a routerLink="/reservar" class="cta">{{ 'HOME.CTA' | translate }}</a>
    </div>
  </section>

  <section class="services-preview">
    <h3>{{ 'HOME.SERVICES_TITLE' | translate }}</h3>
    <div class="cards">
      <div class="card">
        <h4>{{ 'SERV1.TITLE' | translate }}</h4>
        <p>{{ 'SERV1.DESCRIPTION' | translate }}</p>
      </div>
      <div class="card">
        <h4>{{ 'SERV2.TITLE' | translate }}</h4>
        <p>{{ 'SERV2.DESCRIPTION' | translate }}</p>
      </div>
    </div>
  </section>
  `,
  styles: [`
    .premium-hero{background-image:linear-gradient(180deg, rgba(255,250,248,0.6), rgba(255,250,248,0.9));padding:60px;border-radius:10px;margin-bottom:24px;box-shadow:0 8px 24px rgba(0,0,0,0.06)}
    .hero-inner{max-width:700px;margin:0 auto;text-align:center}
    .cta{display:inline-block;margin-top:12px;padding:12px 22px;border-radius:8px;background:#5c3a2e;color:white;text-decoration:none}
    .cards{display:flex;gap:16px;margin-top:16px}
    .card{background:white;padding:16px;border-radius:8px;box-shadow:0 4px 18px rgba(0,0,0,0.04);flex:1}
  `]
})
export class HomeComponent {}
