import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CssHighLighterDirective } from './directives/cssHighLighter';
import { cssAdvanceDirective } from './directives/cssAdvance';
import { lowerCaseDirective } from './directives/lowercae';
import { toUpperCaseDirective } from './directives/touppercase';
import { CreditCardDirective } from './directives/creditcard';

@NgModule({
  declarations: [
    AppComponent,
    CssHighLighterDirective,
    cssAdvanceDirective,
    lowerCaseDirective,
    toUpperCaseDirective,
    CreditCardDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
