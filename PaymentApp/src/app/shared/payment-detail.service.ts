import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { PaymentDetail } from './payment-detail.model';
import { NgForm } from '@angular/forms';

// serviciu singleton disponibil la nivel de aplicatie
@Injectable({
  providedIn: 'root'
})
export class PaymentDetailService {
    url: string = environment.apiBaseUrl + '/PaymentDetail'
    constructor(private http: HttpClient) { }
    
    list: PaymentDetail[] = [];
    // obiectul legat de formular
    formData: PaymentDetail = new PaymentDetail()
    formSubmitted: boolean = false;


  refreshList() {
    this.http.get(this.url)
      .subscribe({
        next:
          res => {
          this.list = res as PaymentDetail[]
        },
        error: err => { console.log(err) }
      })
  }

  postPaymentDetail() {
    return this.http.post(this.url, this.formData)
  }

  putPaymentDetail() {
    return this.http.put(this.url + '/' + this.formData.paymentDetailId, this.formData)
  }


  deletePaymentDetail(id: number) {
    return this.http.delete(this.url + '/' + id)
  }

  //resetează UI-ul formularului și resetează modelul this.formData
  resetForm(form: NgForm) {
    form.form.reset() //resetează validările și starea UI a formularului
    this.formData = new PaymentDetail()
    this.formSubmitted=false;
  }
}