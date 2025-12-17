import { Component, inject } from '@angular/core';
import { Serviciojatetxe } from '../serviciojatetxe';
import { Jatetxe } from '../interfacejatetxe';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, NgxPaginationModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  nireservicio: Serviciojatetxe = inject(Serviciojatetxe);
  jatetxelist: Jatetxe[] = [];
  jatetxelistFiltered: Jatetxe[] = [];
  page: number = 1;
  jatetxeOnaEuskadin?: Jatetxe; 
  

  constructor() {
    this.nireservicio.getAllJatetxeak().subscribe({
      next:value => {
        this.jatetxelist=value;
        this.jatetxelistFiltered = value;
        console.log(this.jatetxelist);
        this.jatetxeOnaEuskadin = this.jatetxelist[Math.round(Math.random()*this.jatetxelist.length)];
      },
      error:error => console.error("Errorea datuak lortzerakoan:", error),
      complete:() => console.log("Datuak lortuta.")
    });
  }

  

  bilatu() {
    console.log("Bilatu botoia sakatu da.");
    const izenaInput = (<HTMLInputElement>document.getElementById("izenaBilatu"));
    const izena = izenaInput.value.trim().toLowerCase();
    this.nireservicio.getAllJatetxeak().subscribe({
      next:value => {
        this.jatetxelistFiltered = value.filter(jatetxe => jatetxe.documentName.toLowerCase().startsWith(izena));
        console.log(this.jatetxelistFiltered);
      },
      error:error => console.error("Errorea datuak lortzerakoan:", error),
      complete:() => console.log("Datuak lortuta.")
    });
  }

  filtroLocalidad(event: any) {
    const selectedLocality = event.target.value;
    console.log("Localidad seleccionada:", selectedLocality);
    this.nireservicio.getAllJatetxeak().subscribe({
      next:value => {
        if (selectedLocality === "") {
          this.jatetxelistFiltered = this.jatetxelist;
          return;
        }
        this.jatetxelistFiltered = value.filter(jatetxe => jatetxe.locality === selectedLocality);
        console.log(this.jatetxelistFiltered);
      },
      error:error => console.error("Errorea datuak lortzerakoan:", error),
      complete:() => console.log("Datuak lortuta.")
    });
  }

  filtroTerritorio(event: any) {
    const selectedTerritory = event.target.value;
    console.log("Localidad seleccionada:", selectedTerritory);
    this.nireservicio.getAllJatetxeak().subscribe({
      next:value => {
        if (selectedTerritory === "") {
          this.jatetxelistFiltered = this.jatetxelist;
          return;
        }
        this.jatetxelistFiltered = value.filter(jatetxe => jatetxe.territory === selectedTerritory);
        console.log(this.jatetxelistFiltered);
      },
      error:error => console.error("Errorea datuak lortzerakoan:", error),
      complete:() => console.log("Datuak lortuta.")
    });
  }
  get uniqueLocalities(): string[] {
    return Array.from(new Set(this.jatetxelist.map(item => item.locality)));
  }
  get uniqueTerritories(): string[] {
    return Array.from(new Set(this.jatetxelist.map(item => item.territory)));
  }
}
