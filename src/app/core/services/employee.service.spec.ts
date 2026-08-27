import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EmployeeService } from './employee.service';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [EmployeeService, provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(EmployeeService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads employees from the API', () => {
    service.getEmployees().subscribe((employees) => expect(employees).toEqual([{ id: '1', name: 'Ada' }]));
    const request = http.expectOne((item) => item.url.endsWith('/employee'));
    expect(request.request.method).toBe('GET');
    request.flush([{ id: '1', name: 'Ada' }]);
  });
});