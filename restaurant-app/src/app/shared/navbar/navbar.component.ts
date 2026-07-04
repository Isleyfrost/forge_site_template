import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CLIENT_CONFIG } from '../../core/interfaces/client.config';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  config = CLIENT_CONFIG;
}
