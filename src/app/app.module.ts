import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from "@angular/forms";

import {
	IgxButtonModule,
	IgxRippleModule,
	IgxToastModule
 } from "igniteui-angular";

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
		IgxButtonModule,
		IgxRippleModule,
		IgxToastModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
