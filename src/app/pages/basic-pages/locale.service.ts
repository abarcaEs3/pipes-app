import { computed, Injectable, signal } from '@angular/core';

type AvailableLocale = 'es' | 'en';

@Injectable({providedIn: 'root'})
export class LocaleService {

  private currentLocale = signal<AvailableLocale>(
    (localStorage.getItem('locale') as AvailableLocale) ?? 'es'
  );

  readonly isEnglish = computed(() => this.currentLocale() === 'en');

  get getLocale() {
    return this.currentLocale();
  }

  changeLocale(locale: AvailableLocale) {
    localStorage.setItem('locale', locale);
    this.currentLocale.set(locale);
    window.location.reload(); // LOCALE_ID solo se lee al arrancar
  }
}
