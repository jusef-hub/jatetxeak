import { Component, inject } from '@angular/core';
import { Serviciojatetxe } from '../serviciojatetxe';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Jatetxe } from '../interfacejatetxe';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  private jatetxeService = inject(Serviciojatetxe);
  jatetxe$!: Observable<Jatetxe>;
  jatetxe?: Jatetxe;

  route = inject(ActivatedRoute);

  constructor() {
    this.route.params.subscribe((params) => {
      this.jatetxe$ = this.jatetxeService.getJatetxeById(params["id"])
      this.loadJatetxe()
    })
  }

  loadJatetxe() {
    this.jatetxe$.subscribe({
      next: (jatetxe: Jatetxe) => {
        this.jatetxe = jatetxe;
        console.log("getJatetxeById() Success")
        //console.log(heroe)
      },
      error: (error) => {
        console.error("getJatetxeById() Error")
        console.error(error)
      },
      complete: () => {
        console.log("getJatetxeById() Completed")
        console.log(this.jatetxe)
      }
    })
  }
  abrirPaginaWeb() {
    const jatetxeWeb = this.jatetxe?.web;
    if (jatetxeWeb) {
      window.open(jatetxeWeb, '_blank');
    } else {
      console.error("No hay una página web disponible para este restaurante.");
    }
  }
}
