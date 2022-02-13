import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KickstartComponent } from './kickstart.component';

describe('KickstartComponent', () => {
  let component: KickstartComponent;
  let fixture: ComponentFixture<KickstartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KickstartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KickstartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
