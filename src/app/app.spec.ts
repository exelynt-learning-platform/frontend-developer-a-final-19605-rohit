import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
      .compileComponents();
  });

  it('requires all employee form fields', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    component.openCreate();
    component.employeeForm.markAllAsTouched();

    expect(component.employeeForm.invalid).toBe(true);
    expect(component.fieldInvalid('name')).toBe(true);
    expect(component.fieldInvalid('email')).toBe(true);
  });
});
