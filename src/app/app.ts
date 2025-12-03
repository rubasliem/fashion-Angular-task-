import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('task1');
  
  store = {
    storeName: 'H&M',
    imgUrl: 'https://www.hm.com/entrance/assets/bundle/img/HM-Share-Image.jpg',
    branches: ['Cairo Festival City Mall', 'Mall of Egypt', 'City Stars']
  };
}
