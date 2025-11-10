import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from './components/user/user.component';
import { SubjectsvalueComponent } from './components/subjectsvalue/subjectsvalue.component';
import { ObservablevalueComponent } from './components/observablevalue/observablevalue.component';
import { BehavioursubjectvalueComponent } from './components/behavioursubjectvalue/behavioursubjectvalue.component';
import { ReplaysubjectValueComponent } from './components/replaysubject-value/replaysubject-value.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,UserComponent,SubjectsvalueComponent,ObservablevalueComponent,BehavioursubjectvalueComponent,ReplaysubjectValueComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'practise-angular-app';
}
