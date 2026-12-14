import { Component } from '@angular/core';
import { Theme } from './theme';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private theme: Theme,
  ) {
    defineCustomElements(window);
  }

  getThemeClass(): string {
    return this.theme.getThemeClass();
  }
}
