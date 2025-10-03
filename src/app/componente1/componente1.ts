import { Component, input, output } from '@angular/core';
import { FormControl, FormsModule, NgModel } from '@angular/forms';
import { text } from 'stream/consumers';

@Component({
  selector: 'app-componente1',
  imports: [FormsModule],
  templateUrl: './componente1.html',
  styleUrl: './componente1.css'
})
export class Componente1 {
  codigo = input<String>('dato por defecto');
  texto = "carlos";
  salida = output<string>();
  public Actualizar(): void {
    this.salida.emit(this.texto);
  }
}
