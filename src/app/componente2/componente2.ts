import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente2',
  imports: [FormsModule],
  templateUrl: './componente2.html',
  styleUrl: './componente2.css'
})
export class Componente2 {
  texto2 = "";
  salida2 = output<string>();
  public Actualizar(): void {
    this.salida2.emit(this.texto2);
  }
}
