import { Component, inject, signal } from '@angular/core';
import { routes } from '../../app.routes';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { LocaleService } from '../../pages/basic-pages/locale.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  localeService = inject(LocaleService);
  isEnglish = this.localeService.isEnglish;

  routes = routes.map( route => ({
    title: route.title ?? '',
    path: route.path ?? ''
  }));

  onToggle(checked: boolean) {
    this.localeService.changeLocale(checked ? 'en' : 'es');
  }
}
