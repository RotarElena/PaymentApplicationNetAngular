import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { PaymentDetail } from '../../shared/payment-detail.model';
import { NgForm } from '@angular/forms';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-detail-form',
  standalone: false,
  templateUrl: './payment-detail-form.html',
  styleUrl: './payment-detail-form.css',
})
export class PaymentDetailForm {
constructor(public service: PaymentDetailService
  // , private toastr: ToastrService
  ) 
  {

}

onSubmit(form: NgForm) 
{ this.service.formSubmitted = true;
  if(form.valid){
    if(this.service.formData.paymentDetailId == 0)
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
