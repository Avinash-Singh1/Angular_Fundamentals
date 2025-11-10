import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observablevalue',
  imports: [],
  templateUrl: './observablevalue.component.html',
  styleUrl: './observablevalue.component.css'
})
export class ObservablevalueComponent {

  private obs$ = new Observable<number>(observer=>{
    console.log('Observable started')
    observer.next(Math.random());
    observer.complete(); 
  });


  constructor(){
      this.obs$.subscribe(val => console.log("subscribe 1:",val));
      this.obs$.subscribe(val => console.log("Subscruber 2:",val));
  }
}
