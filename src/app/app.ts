import { Component, signal } from '@angular/core';
import { Api} from './api/api';

@Component({
  selector: 'app-root',
  imports: [Api],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('api-projeto');
formulario: any;
}
