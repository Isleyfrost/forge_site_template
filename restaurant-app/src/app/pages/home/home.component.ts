import { Component } from '@angular/core';
import { CLIENT_CONFIG } from '../../core/interfaces/client.config';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  config = CLIENT_CONFIG;
}
