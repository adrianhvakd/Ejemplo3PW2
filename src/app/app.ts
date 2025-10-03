import { Component, signal } from '@angular/core';
import { Componente1 } from './componente1/componente1';
import { Componente2 } from './componente2/componente2';
import { Componente3 } from './componente3/componente3';

@Component({
  selector: 'app-root',
  imports: [Componente1, Componente2, Componente3],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ejemplo3');
  public dato1 = signal('');
  public dato2 = signal('');
  public datofinal = signal('');
  metodoExterno(dato:any){
    this.dato1.set(dato);
    alert("metodo externo "+dato);
  }
  Actualizar(datos: any): void {
    this.dato2.set(datos);
    alert("metodo externo2 " + datos);
  }

}
