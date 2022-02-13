import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArimacfuturecastComponent } from './arimacfuturecast.component';

describe('ArimacfuturecastComponent', () => {
  let component: ArimacfuturecastComponent;
  let fixture: ComponentFixture<ArimacfuturecastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ArimacfuturecastComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ArimacfuturecastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
