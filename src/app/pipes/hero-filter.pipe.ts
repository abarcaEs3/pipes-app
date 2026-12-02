import { Pipe, PipeTransform } from '@angular/core';
import { Color, Creator, Hero } from '../interfaces/hero.interface';

@Pipe({
  name: 'heroFilter'
})

export class HeroFilterPipe implements PipeTransform {
  transform(value: Hero[], search: string = ''): Hero[] {
    if (!search.trim()) return value;

    const term = search.toLowerCase();

    return value.filter(hero => {
      const searchableValues = [
        hero.name,
        hero.canFly ? 'Puedo volar' : 'No puedo volar',
        Color[hero.color],
        Creator[hero.creator]
      ];

      return searchableValues.some(property =>
        String(property).toLowerCase().includes(term)
      );
    });
  }
}
