import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('authentification OK', () =>{
    expect(service.login("mddiagana@gmail.com", "passer123")).toBeTrue();
  });

  /**
   * si C'est faux
   * */
  it('authentification KO', () =>{
    expect(service.login("mddiagana@gmaillll.com", "passer123456")).toBeFalse();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
