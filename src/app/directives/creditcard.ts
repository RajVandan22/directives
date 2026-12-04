import { Directive, HostListener } from "@angular/core";

@Directive({
    selector : '[creditcard]'
})
export class CreditCardDirective{
    constructor(){}
    @HostListener('keyup', ['$event'])
    creditCardValidation(eve: Event): void {
    let ele = eve.target as HTMLInputElement;

    let val: string = ele.value.replace(/\s+/g, '');

    val = val.replace(/[^\d]/g, '');

    if (val.length > 16) {
        val = val.substring(0, 16);
    }

    if(val.length !== 16){
        ele.nextElementSibling?.classList.remove('d-none');
    } else {
        ele.nextElementSibling?.classList.add('d-none');
    }

    ele.value = this.formatCredicard(val);
}

formatCredicard(data: string): string {
    let arr: Array<string> = [];

    for (let i = 0; i < data.length; i = i + 4) {
        arr.push(data.slice(i, i + 4));
    }

    return arr.join(' ');
}

    
}