import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { App } from './app';
import { PaymentDetailComponent } from './payment-details/payment-details';
import { PaymentDetailForm } from './payment-details/payment-detail-form/payment-detail-form';
import { FormsModule } from '@angular/forms';
// import { ToastrModule } from 'ngx-toastr';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Definirea modulului principal al aplicației
@NgModule({       //decorator care marchează o clasă ca modul Angular
  declarations: [ //componente locale non-standalone
    App,
    PaymentDetailComponent,
    PaymentDetailForm
  ],
                  //lista modulelor importate
  imports: [
    BrowserModule,
    FormsModule,
    // BrowserAnimationsModule, // required animations module
    // ToastrModule.forRoot(), // ToastrModule added
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [App]    //componenta radacina care se incarca la pornirea aplicatiei
})
export class AppModule { }
