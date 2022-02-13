import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliverooComponent } from './deliveroo.component';

describe('DeliverooComponent', () => {
  let component: DeliverooComponent;
  let fixture: ComponentFixture<DeliverooComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeliverooComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeliverooComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
