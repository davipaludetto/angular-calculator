import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.scss'
})
export class CalculadoraComponent {

  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;
  operador: string = "";
  mensagemErro: string = "";

  setOperador(op: string) {
    this.operador = op;
  }

  calcularResultado() {
  switch (this.operador) {
    case '+': this.resultado = this.numero1 + this.numero2; break;
    case '-': this.resultado = this.numero1 - this.numero2; break;
    case '*': this.resultado = this.numero1 * this.numero2; break;
    case '/': this.resultado = this.numero2 !== 0 ? this.numero1 / this.numero2 : 0; break;
  }
}

}


