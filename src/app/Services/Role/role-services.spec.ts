import { TestBed } from '@angular/core/testing';

import { RoleServices } from './role-services';

describe('RoleServices', () => {
  let service: RoleServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RoleServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
