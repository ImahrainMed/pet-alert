import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertCreate } from './alert-create';

describe('AlertCreate', () => {
  let component: AlertCreate;
  let fixture: ComponentFixture<AlertCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
