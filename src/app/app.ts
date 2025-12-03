import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Serviciojatetxe } from './serviciojatetxe';
import { Interfacejatetxe } from './interfacejatetxe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jatetxeak');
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
