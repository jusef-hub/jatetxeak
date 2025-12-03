import { Component, inject } from '@angular/core';
import { Serviciojatetxe } from '../serviciojatetxe';
import { Interfacejatetxe } from '../interfacejatetxe';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  nireservicio: Serviciojatetxe = inject(Serviciojatetxe);
  jatetxelist:Interfacejatetxe[] = [];

  constructor() {
    this.nireservicio.getAllJatetxeak().subscribe({
      next:value => {
        this.jatetxelist=value;
        console.log(this.jatetxelist);
      },
      error:error => console.error("Errorea datuak lortzerakoan:", error),
      complete:() => console.log("Datuak lortuta.")
    });
  }
}
