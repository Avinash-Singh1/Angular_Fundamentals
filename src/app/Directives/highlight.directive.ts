import { Directive, ElementRef,HostListener,OnInit, Renderer2 } from "@angular/core";

@Directive({
    selector:'[appHighlight]'
})
export class HighlightDirective {
    constructor(private element: ElementRef, private renderer: Renderer2){

    }
    @HostListener('mouseenter') onMouseEnter(){
        this.renderer.setStyle(this.element.nativeElement,'backgroundColor','red');
        this.renderer.setStyle(this.element.nativeElement,'color','blue');
    }

    @HostListener('mouseout') onMouseOut(){
        this.renderer.setStyle(this.element.nativeElement,'backgroundColor','green');
        this.renderer.setStyle(this.element.nativeElement,'color','black');
    }


}