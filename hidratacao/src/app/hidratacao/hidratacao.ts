import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hidratacao',
  imports: [FormsModule, CommonModule],
  templateUrl: './hidratacao.html',
  styleUrl: './hidratacao.css',
})
export class Hidratacao {
  peso: number = 0;
  resultado: number = 0;
  atividade: number = 0;
  garrafinha: number = 0;


  calcularHidratacao() {
    this.resultado = this.peso / 35;
    if (this.atividade == 1) {
      this.resultado = this.resultado * 1;
    } else if (this.atividade == 2) {
      this.resultado = this.resultado * 1.2;
    } else if (this.atividade == 3) {
      this.resultado = this.resultado * 1.5;
    } else {
      this.resultado = 0;
    }
    this.garrafinha = Math.ceil(this.resultado / 0.5);
  }
}
