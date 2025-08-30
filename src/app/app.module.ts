import { NgModule } from '@angular/core';  // <-- This import should be here
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';  // <-- Add this line
@NgModule({
    declarations: [
      AppComponent,
      // other components go here
    ],
    imports: [
      BrowserModule,
      AppRoutingModule,  // Keep routing
      FormsModule        // Keep forms
    ],
    providers: [
      provideHttpClient()  // <-- Add this to replace HttpClientModule
    ],
    bootstrap: [AppComponent]
  })
  export class AppModule { }
  