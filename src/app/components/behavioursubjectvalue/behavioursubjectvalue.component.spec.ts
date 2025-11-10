import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BehavioursubjectvalueComponent } from './behavioursubjectvalue.component';

describe('BehavioursubjectvalueComponent', () => {
  let component: BehavioursubjectvalueComponent;
  let fixture: ComponentFixture<BehavioursubjectvalueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BehavioursubjectvalueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BehavioursubjectvalueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
