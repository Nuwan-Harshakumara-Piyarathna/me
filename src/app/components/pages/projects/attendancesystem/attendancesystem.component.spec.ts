import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendancesystemComponent } from './attendancesystem.component';

describe('AttendancesystemComponent', () => {
  let component: AttendancesystemComponent;
  let fixture: ComponentFixture<AttendancesystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AttendancesystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AttendancesystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
