import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HacktheinterviewComponent } from './hacktheinterview.component';

describe('HacktheinterviewComponent', () => {
  let component: HacktheinterviewComponent;
  let fixture: ComponentFixture<HacktheinterviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HacktheinterviewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HacktheinterviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
