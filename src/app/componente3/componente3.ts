import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-componente3',
  imports: [],
  templateUrl: './componente3.html',
  styleUrl: './componente3.css'
})
export class Componente3 {
  datoC1 = input<String>('');
  datoC2 = input<String>('');
}
