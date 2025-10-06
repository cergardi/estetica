import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-blog',
  template: `
  <h2>{{ 'BLOG.TITLE' | translate }}</h2>
  <ul>
    <li *ngFor="let p of posts">
      <h3>{{p.title}}</h3>
      <p>{{p.content}}</p>
    </li>
  </ul>
  `
})
export class BlogComponent implements OnInit {
  posts: any[] = [];
  constructor(private http: HttpClient) {}
  ngOnInit(){ this.http.get<any[]>('/api/cms/posts').subscribe(r=>this.posts=r || []); }
}
