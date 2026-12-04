import { Directive, ElementRef, HostListener, Renderer2 } from "@angular/core";

@Directive({
    selector : '[lowercase]'
})
export class lowerCaseDirective{
    constructor(private elementRef : ElementRef,
        private renderer : Renderer2
    ){}
    @HostListener('keyup',['$event'])
    lowerCase(eve : Event){
       let ele = (eve.target as HTMLInputElement)
       let val : string = ele.value.toLowerCase();
       ele.value = val;
    }
}