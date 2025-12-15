import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Jatetxe } from './interfacejatetxe';

@Injectable({
  providedIn: 'root',
})
export class Serviciojatetxe {
  url='http://localhost:3000/jatetxeak';
  //app.config.ts provideHttpClient() gehitu dugu
  http: HttpClient = inject(HttpClient);

  getAllJatetxeak() {
    return this.http.get<Jatetxe[]>(this.url);
  }

  getJatetxeById(id: string) {
    return this.http.get<Jatetxe>(this.url+"/"+id);
  }
}
