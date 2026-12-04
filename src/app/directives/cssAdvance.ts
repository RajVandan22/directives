import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from "@angular/core";

@Directive({
    selector :'[cssAdvance]'
})
export class cssAdvanceDirective implements OnInit{
    @Input() defaultColor !: string ;;
    @Input() overColor! : string ;
    constructor(private elementRef : ElementRef,
        private renderer : Renderer2
    ){}
    @HostBinding('style.backgroundColor') bgColor!: string;
    ngOnInit(): void {
        this.defaultColor = this.defaultColor ? this.defaultColor : 'orange';
        this.overColor = this.overColor ? this.overColor : 'green';
        this.bgColor = this.defaultColor;
        // this.renderer.setStyle(this.elementRef.nativeElement,'backgroundColor','pink');
        this.renderer.setStyle(this.elementRef.nativeElement,'padding','10px');
        this.renderer.setStyle(this.elementRef.nativeElement,'border','2px solid black');
    }
    @HostListener('mouseover')
    onMouseover(){
        // this.renderer.setStyle(this.elementRef.nativeElement,'backgroundColor','pink');
        // this.renderer.addClass(this.elementRef.nativeElement,'alert');
        // this.renderer.addClass(this.elementRef.nativeElement,'alert-info');
        this.bgColor = this.overColor;
    }
    @HostListener('mouseout')
    onMouseout(){
        // this.renderer.setStyle(this.elementRef.nativeElement,'backgroundColor','orange');
        // this.renderer.removeClass(this.elementRef.nativeElement,'alert');
        // this.renderer.removeClass(this.elementRef.nativeElement,'alert-info');
        this.bgColor = this.defaultColor ? this.defaultColor : 'orange';
    }
}