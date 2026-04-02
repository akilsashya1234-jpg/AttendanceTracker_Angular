import { TestBed } from '@angular/core/testing';

import { AttendanceServices } from './attendance-services';

describe('AttendanceServices', () => {
  let service: AttendanceServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AttendanceServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
