import { Component, signal } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe } from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Carlos',
  gender: 'male',
  age: 38,
  address: 'Hojancha, Costa Rica'
}

const client2 = {
  name: 'Yahaira',
  gender: 'female',
  age: 26,
  address: 'Liberia, Costa Rica'
}


@Component({
  selector: 'app-uncommon-page',
  imports: [
    CardComponent,
    I18nSelectPipe,
    I18nPluralPipe,
    SlicePipe,
    JsonPipe,
    KeyValuePipe,
    TitleCasePipe,
    AsyncPipe
  ],
  templateUrl: './uncommon-page.component.html',
})
export default class UncommonPageComponent {

  // i18n Select
  client = signal(client1);

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla'
  }

  changeClient() {
    if ( this.client() === client1 ) {
      this.client.set(client2);
      return
    }

    this.client.set(client1);
  }

  // i18n Plural
  clientsMap = {
    '=0': 'no tenemos ningún cliente esperando',
    '=1': 'tenemos un cliente esperando',
    other: 'tenemos # clientes esperando'
  }

  clients = signal([
    'Eric',
    'Diana',
    'David',
    'Rebeca',
    'Andres',
    'Diego',
  ]);

  deleteClient() {
    this.clients.update((prev) => prev.slice(1));
  }

  // KeyValue Pipe
  profile = {
    name: 'Jesús',
    age: 67,
    address: 'Nicoya, Costa Rica'
  }

  // Async Pipe (usando promesas)
  primiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Tenemos data en la promesa.')
      console.log('Promesa finalizada');
    }, 3000);
  });

  // Async Pipe (usando Observables)
  myObservableTimer = interval(2000).pipe(
    map((value) => value + 1),
    tap((value) => console.log('tap:', value))
  );
}
