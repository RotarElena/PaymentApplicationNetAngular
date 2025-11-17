import { Component,OnInit } from '@angular/core';
import { PaymentDetailService } from '../shared/payment-detail.service';
import { PaymentDetail } from '../shared/payment-detail.model';
@Component({
  selector: 'app-payment-details',
  standalone: false, //componenta este declarată într-un modul NgModule(AppModule)
  templateUrl: './payment-details.html'
})
//componenta listei de detalii plata
export class PaymentDetailComponent  implements OnInit{

constructor(public service: PaymentDetailService) {

}
//la inițializarea componentei, se încarcă lista de detalii plată
ngOnInit(): void {
  this.service.refreshList();
}

//Populează formularul cu datele înregistrării selectate pentru editare
populateForm(selectedRecord: PaymentDetail) {
  this.service.formData = Object.assign(new PaymentDetail(), selectedRecord);
}

//Șterge înregistrarea cu id-ul specificat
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