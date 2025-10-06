import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-reservar',
  template: `
  <h2>{{ 'RESERVAR.TITLE' | translate }}</h2>
  <form (submit)="onSubmit($event)">
    <label>{{ 'FORM.NAME' | translate }}<input name="name" required></label><br>
    <label>{{ 'FORM.EMAIL' | translate }}<input name="email" type="email" required></label><br>
    <label>{{ 'FORM.SERVICE' | translate }}
      <select name="serviceId">
        <option value="1">{{ 'SERV1.TITLE' | translate }}</option>
        <option value="2">{{ 'SERV2.TITLE' | translate }}</option>
      </select>
    </label><br>
    <label>{{ 'FORM.DATE' | translate }}<input name="date" type="datetime-local" required></label><br>
    <button type="submit">{{ 'FORM.SUBMIT' | translate }}</button>
  </form>
  <div *ngIf="result" class="result">{{ result }}</div>
  `,
  styles: ['.result{margin-top:12px;padding:12px;border-radius:8px;background:#f3efe9;color:#5c3a2e}']
})
export class ReservarComponent {
  result = '';
  constructor(private http: HttpClient) {}
  onSubmit(e: Event){
    e.preventDefault();
    const f = (e.target as HTMLFormElement);
    const data = {
      serviceId: f.serviceId.value,
      date: f.date.value,
      client: { name: f.name.value, email: f.email.value }
    };
    this.http.post('/api/booking/book', data).subscribe({
      next: (res:any) => this.result = res.message || 'Reservado',
      error: (err:any) => this.result = 'Error: ' + (err.error?.message || err.message)
    });
  }
}
