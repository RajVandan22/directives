import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from "@angular/core";

@Directive({
    selector : '[cssHighLigher]',
})
export class CssHighLighterDirective implements OnInit{ 
    constructor(private elementRef : ElementRef,
        private render : Renderer2
    ){
        // this.elementRef.nativeElement.style.backgroundColor = 'red';
    }
    ngOnInit(): void {
        // this.elementRef.nativeElement.style.backgroundColor = 'pink';
        // this.elementRef.nativeElement.style.borderColor = 'black';
        // this.elementRef.nativeElement.style.color = 'black';
        // this.elementRef.nativeElement.classList.add('alert','alert-info');
        // this.render.setStyle(this.elementRef.nativeElement,'backgroundColor','orange');
        this.render.setStyle(this.elementRef.nativeElement,'color','black');
        this.render.setStyle(this.elementRef.nativeElement,'border','2px solid black');
        this.render.addClass(this.elementRef.nativeElement,'alert');
    }
    @HostListener('mouseover')
    onMouseOver(){
        // this.render.setStyle(this.elementRef.nativeElement,'backgroundColor','pink');
        this.render.addClass(this.elementRef.nativeElement,'alert');
        this.render.addClass(this.elementRef.nativeElement,'alert-info');

    }
    @HostListener('mouseout')
    onMouseOut(){
        this.render.removeClass(this.elementRef.nativeElement,'alert');
        this.render.removeClass(this.elementRef.nativeElement,'alert-info');

    }
}