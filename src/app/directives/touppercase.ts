import { Directive, ElementRef, HostListener, Renderer2 } from "@angular/core";
@Directive({
    selector : '[uppercase]'
})
export class toUpperCaseDirective{
    constructor(private elementRef : ElementRef,
        private renderer : Renderer2
    ){}
    @HostListener('keyup', ['$event'])
    upperCase(){
        let ele = this.elementRef.nativeElement
        // console.log(ele.value.toUpperCase()); 
        let val = ele.value.toUpperCase();
        ele.value = val;
    }
}