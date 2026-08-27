import { Injectable, inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';
import { Country, Employee, EmployeeFormValue } from '../core/models/models';
import { EmployeeService } from '../core/services/employee.service';

interface EmployeeState {
  employees: Employee[];
  countries: Country[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  employees: [],
  countries: [],
  loading: true,
  saving: false,
  error: null,
};

export const EmployeeStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, service = inject(EmployeeService)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: null });
      try {
        const [employees, countries] = await Promise.all([
          firstValueFrom(service.getEmployees()),
          firstValueFrom(service.getCountries()),
        ]);
        patchState(store, { employees, countries, loading: false });
      } catch {
        patchState(store, { loading: false, error: 'Unable to load directory data. Please try again.' });
      }
    },
    async save(form: EmployeeFormValue, id?: string): Promise<boolean> {
      patchState(store, { saving: true, error: null });
      try {
        if (id) {
          await firstValueFrom(service.updateEmployee(id, form));
        } else {
          await firstValueFrom(service.createEmployee(form));
        }
        await this.load();
        patchState(store, { saving: false });
        return true;
      } catch {
        patchState(store, { saving: false, error: 'Unable to save this employee. Please try again.' });
        return false;
      }
    },
    async remove(id: string): Promise<boolean> {
      patchState(store, { saving: true, error: null });
      try {
        await firstValueFrom(service.deleteEmployee(id));
        patchState(store, { employees: store.employees().filter((employee) => employee.id !== id), saving: false });
        return true;
      } catch {
        patchState(store, { saving: false, error: 'Unable to delete this employee. Please try again.' });
        return false;
      }
    },
  })),
);
