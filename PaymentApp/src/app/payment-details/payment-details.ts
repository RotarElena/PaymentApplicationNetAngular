import { Component,OnInit } from '@angular/core';
import { PaymentDetailService } from '../shared/payment-detail.service';
import { PaymentDetail } from '../shared/payment-detail.model';
@Component({
  selector: 'app-payment-details',
  standalone: false,
  templateUrl: './payment-details.html'
})
export class PaymentDetailComponent  implements OnInit{

constructor(public service: PaymentDetailService) {

}
ngOnInit(): void {
  this.service.refreshList();
}
populateForm(selectedRecord: PaymentDetail) {
  this.service.formData = Object.assign(new PaymentDetail(), selectedRecord);
}

onDelete(id: number) {
  if (confirm('Are you sure to delete this record ?')) {
    this.service.deletePaymentDetail(id)
      .subscribe({
        next: (res:any) => {
          this.service.refreshList();
          // this.toastr.warning('Deleted successfully', 'Payment Detail Register');
        },
        error: (err:any) => { console.log(err) }
      
      })
  }
}


}