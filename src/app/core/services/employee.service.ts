import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Country, Employee, EmployeeFormValue } from '../models/models';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://669b3f09276e45187d34eb4e.mockapi.io/api/v1';

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/employee`);
  }

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}/country`);
  }

  createEmployee(employee: EmployeeFormValue): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseUrl}/employee`, employee);
  }

  updateEmployee(id: string, employee: EmployeeFormValue): Observable<Employee> {
    return this.http.put<Employee>(`${this.baseUrl}/employee/${id}`, employee);
  }

  deleteEmployee(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/employee/${id}`);
  }
}
