import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FirstCompenent } from './first-compenent/first-compenent'
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, FirstCompenent, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] ,
})
export class App {
  protected readonly title = signal('first_app');
  
}
