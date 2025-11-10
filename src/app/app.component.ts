import { Component, ElementRef, ViewChild } from '@angular/core';
import { HighlightDirective } from './Directives/highlight.directive';
import { BetterhighlightDirective } from './Directives/betterhighlight.directive';
@Component({
  selector: 'app-root',
  imports: [HighlightDirective,BetterhighlightDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 
}
