import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './component/navbar/navbar';
import { Home } from './component/home/home';
import { Footer } from './component/footer/footer';
import { Sidebar } from './component/sidebar/sidebar';
import { Navigationbar } from './component/navigationbar/navigationbar';
import { Items } from './component/items/items';

@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    Footer,
    Sidebar,
    Navigationbar,
    Items
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
