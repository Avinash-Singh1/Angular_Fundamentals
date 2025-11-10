import { Component } from '@angular/core';
import { ReplaySubject } from 'rxjs';

@Component({
  selector: 'app-replaysubject-value',
  imports: [],
  templateUrl: './replaysubject-value.component.html',
  styleUrl: './replaysubject-value.component.css'
})
export class ReplaysubjectValueComponent {
  private replay = new ReplaySubject<number>(2);
  constructor(){
    this.replay.next(1);
    this.replay.next(2);
    this.replay.next(3);
    this.replay.subscribe(v => console.log('Rsubscriber:',v));
    this.replay.next(4);
  }

  ngOninit(){

  }
}
