import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HackathonxtremeComponent } from './hackathonxtreme.component';

describe('HackathonxtremeComponent', () => {
  let component: HackathonxtremeComponent;
  let fixture: ComponentFixture<HackathonxtremeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HackathonxtremeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HackathonxtremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
