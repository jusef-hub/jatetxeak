import { TestBed } from '@angular/core/testing';

import { Serviciojatetxe } from './serviciojatetxe';

describe('Serviciojatetxe', () => {
  let service: Serviciojatetxe;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Serviciojatetxe);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
