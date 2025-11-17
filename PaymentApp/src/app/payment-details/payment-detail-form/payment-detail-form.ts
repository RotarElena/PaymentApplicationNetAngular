import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { PaymentDetail } from '../../shared/payment-detail.model';
import { NgForm } from '@angular/forms';
// import { ToastrService } from 'ngx-toastr';

//Utilizatorul apasă Submit → Angular grupează valorile în NgForm și în
//  obiectul legat service.formData (prin ngModel).

@Component({ //definirea componentei formularului de detalii plata
  selector: 'app-payment-detail-form',
  standalone: false,
  templateUrl: './payment-detail-form.html'
})
export class PaymentDetailForm {
constructor(public service: PaymentDetailService
  // , private toastr: ToastrService
  ) 
  {

}

onSubmit(form: NgForm) 
{ this.service.formSubmitted = true;
  if(form.valid){  //verificarea validității UI
    if(this.service.formData.paymentDetailId == 0)     //modelul/payload are id 0?
      this.insertRecord(form);
    else
      this.updateRecord(form);
  }
}

insertRecord(form: NgForm) {
  this.service.postPaymentDetail()
    .subscribe({
      next: (res:any) => {
        this.service.list = res as PaymentDetail[];
        this.service.resetForm(form);
        // this.toastr.success('Inserted successfully', 'Payment Detail Register');
      },
      error: (err:any) => { console.log(err) }
  })
  }
  
updateRecord(form: NgForm) {
  this.service.putPaymentDetail()
    .subscribe({
      next: (res:any) => {
        this.service.list = res as PaymentDetail[];
        this.service.resetForm(form);
        // this.toastr.info('Updated successfully', 'Payment Detail Register');
      },
      error: (err:any) => { console.log(err) }
  })
}



 }
