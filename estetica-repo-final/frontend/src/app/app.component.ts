import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  template: `
  <div class="shell">
    <header class="header">
      <div class="brand">
        <h1>Nerea Quero</h1>
        <p class="tag">Estética Premium · Oviedo, Asturias</p>
      </div>
      <nav class="nav">
        <a routerLink="/">{{ 'NAV.HOME' | translate }}</a>
        <a routerLink="/servicios">{{ 'NAV.SERVICIOS' | translate }}</a>
        <a routerLink="/galeria">{{ 'NAV.GALERIA' | translate }}</a>
        <a routerLink="/reservar">{{ 'NAV.RESERVAR' | translate }}</a>
        <a routerLink="/blog">{{ 'NAV.BLOG' | translate }}</a>
      </nav>
      <div class="lang">
        <button (click)="use('es')">ES</button>
        <button (click)="use('en')">EN</button>
      </div>
    </header>

    <main class="main">
      <router-outlet></router-outlet>
    </main>

    <footer class="footer">
      <p>&copy; Nerea Quero · Oviedo, Asturias · Tel: 600 000 000</p>
    </footer>
  </div>
  `,
  styles: [`
    .shell{font-family: 'Helvetica Neue', Arial, sans-serif;color:#222;background:#fff;min-height:100vh;display:flex;flex-direction:column}
    .header{display:flex;align-items:center;justify-content:space-between;padding:24px 32px;background:linear-gradient(90deg,#fffaf6,#fff);border-bottom:1px solid #eee}
    .brand h1{margin:0;font-size:24px;letter-spacing:1px}
    .tag{margin:0;color:#7a6154;font-size:14px}
    .nav a{margin:0 10px;color:#6b4e3a;text-decoration:none;font-weight:600}
    .lang button{margin-left:8px;padding:6px 10px;border-radius:6px;border:1px solid #ddd;background:white}
    .main{flex:1;padding:32px;max-width:1100px;margin:0 auto}
    .footer{text-align:center;padding:16px;background:#faf7f6;color:#8b6f5c}
  `]
})
export class AppComponent {
  constructor(private translate: TranslateService){
    translate.addLangs(['es','en']);
    translate.setDefaultLang('es');
    const browserLang = translate.getBrowserLang();
    translate.use(browserLang.match(/en|es/) ? browserLang : 'es');
  }
  use(lang: string){ this.translate.use(lang); }
}
