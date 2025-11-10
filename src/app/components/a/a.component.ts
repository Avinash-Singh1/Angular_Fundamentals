import { Component, ContentChild, ElementRef,AfterContentInit, ContentChildren, Input  } from '@angular/core';

@Component({
  selector: 'app-a',
  imports: [],
  templateUrl: './a.component.html',
  styleUrl: './a.component.css'
})
export class AComponent implements AfterContentInit {

  @ContentChild('para') paraElement!: ElementRef;
  @ContentChildren('para') paraElements!: any;
  @Input() inputVal!:string;

  ngAfterContentInit() {
    // console.log('Paragraph text:', this.paraElement.nativeElement.textContent);
    // this.paraElements.forEach((el:any)=>{
    //   console.log("Elements: ",el.nativeElement);
    // })
  }
  ngOnChanges(){
    console.log("ngOnchanges hook called: ",this.inputVal);
  }
}

