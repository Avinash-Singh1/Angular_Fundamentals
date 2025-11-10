import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-behavioursubjectvalue',
  imports: [],
  templateUrl: './behavioursubjectvalue.component.html',
  styleUrl: './behavioursubjectvalue.component.css'
})
export class BehavioursubjectvalueComponent {

  private behavior = new BehaviorSubject<number>(0);

  
constructor(){
  this.behavior.subscribe(v => console.log('BSubscriber 1:', v));
  this.behavior.next(1);
  this.behavior.next(2);
  this.behavior.subscribe(v => console.log('BSubscriber 2:', v));
  this.behavior.next(3);
}

}
