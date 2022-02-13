import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventorysystemComponent } from './inventorysystem.component';

describe('InventorysystemComponent', () => {
  let component: InventorysystemComponent;
  let fixture: ComponentFixture<InventorysystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InventorysystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InventorysystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
