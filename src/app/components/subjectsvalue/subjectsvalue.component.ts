import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-subjectsvalue',
  imports: [],
  templateUrl: './subjectsvalue.component.html',
  styleUrl: './subjectsvalue.component.css'
})
export class SubjectsvalueComponent {
private subject = new Subject<number>();

constructor(){
this.subject.subscribe(v => console.log('Subscriber 1:', v));
this.subject.subscribe(v => console.log('Subscriber 2:', v));

this.subject.next(Math.random());
this.subject.next(Math.random());
}

}
