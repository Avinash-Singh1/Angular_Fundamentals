import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appBetterhighlight]'
})
export class BetterhighlightDirective implements OnInit {

  constructor(element: ElementRef,private renderer: Renderer2) { }
  @Input() defaultColor:string='transparent';
  @Input() highlightColor: string= 'pink';
  

  @HostBinding('style.backgroundColor') background:string=this.defaultColor;
  @HostBinding('style.border') border:string='none';
  @HostListener('mouseenter') onMouseEnter(){
    this.background=this.highlightColor;
    this.border='red 2px solid'
  }
  @HostListener('mouseleave') onMouseLeave(){
    this.background=this.defaultColor;
    this.border='none'
  }

  ngOnInit(): void {
    this.background=this.defaultColor;
  }

}
