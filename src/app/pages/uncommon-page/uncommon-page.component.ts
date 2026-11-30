import { Component, signal } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { I18nPluralPipe, I18nSelectPipe, SlicePipe } from '@angular/common';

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
  imports: [CardComponent, I18nSelectPipe, I18nPluralPipe, SlicePipe],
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
}
