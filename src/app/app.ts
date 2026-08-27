import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { Employee, EmployeeFormValue } from './core/models/models';
import { EmployeeStore } from './store/employee.store';

@Component({
  imports: [FormsModule, ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly store = inject(EmployeeStore);
  private readonly formBuilder = inject(FormBuilder);
  readonly employeeForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    mobile: ['', [Validators.required, Validators.pattern(/^[+0-9 ()-]{7,20}$/)]],
    country: ['', [Validators.required, Validators.maxLength(60)]],
    state: ['', [Validators.required, Validators.maxLength(60)]],
    district: ['', [Validators.required, Validators.maxLength(60)]],
  });
  searchId = '';
  searchResult: Employee | null = null;
  searchSubmitted = false;
  editingId: string | undefined;
  showForm = false;

  get visibleEmployees(): Employee[] {
    if (!this.searchSubmitted) return this.store.employees();
    return this.searchResult ? [this.searchResult] : [];
  }

  constructor() {
    void this.store.load();
  }

  openCreate(): void {
    this.editingId = undefined;
    this.employeeForm.reset();
    this.showForm = true;
  }

  openEdit(employee: Employee): void {
    this.editingId = employee.id;
    this.employeeForm.patchValue(employee);
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.employeeForm.reset();
  }

  async submit(): Promise<void> {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    const saved = await this.store.save(this.employeeForm.getRawValue() as EmployeeFormValue, this.editingId);
    if (saved) this.closeForm();
  }

  async remove(employee: Employee): Promise<void> {
    if (employee.id && confirm(`Delete ${employee.name}?`)) await this.store.remove(employee.id);
  }

  search(): void {
    this.searchSubmitted = true;
    this.searchResult = this.store.employees().find((employee) => employee.id === this.searchId.trim()) ?? null;
  }

  clearSearch(): void {
    this.searchId = '';
    this.searchResult = null;
    this.searchSubmitted = false;
  }

  countryName(value: string): string {
    const country = this.store.countries().find((item) => item.id === value || item.name === value || item.country === value);
    return country?.name ?? country?.country ?? value;
  }

  fieldInvalid(field: keyof typeof this.employeeForm.controls): boolean {
    const control = this.employeeForm.controls[field];
    return control.invalid && control.touched;
  }
}
