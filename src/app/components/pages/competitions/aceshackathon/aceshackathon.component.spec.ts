import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AceshackathonComponent } from './aceshackathon.component';

describe('AceshackathonComponent', () => {
  let component: AceshackathonComponent;
  let fixture: ComponentFixture<AceshackathonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AceshackathonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AceshackathonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
