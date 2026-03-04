import { TestBed } from '@angular/core/testing';

import { ApiservicepatService } from './apiservicepat.service';

describe('ApiservicepatService', () => {
  let service: ApiservicepatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiservicepatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
