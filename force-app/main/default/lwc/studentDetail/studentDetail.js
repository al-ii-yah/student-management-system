import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class StudentDetail extends NavigationMixin(LightningElement) {

   @api student;

   @api refreshData() {
       this.dispatchEvent(
           new ShowToastEvent({
               title: 'Refreshed',
               message: 'Student detail refreshed successfully',
               variant: 'success'
           })
       );
   }

   navigateToAccountList() {
       this[NavigationMixin.Navigate]({
           type: 'standard__objectPage',
           attributes: {
               objectApiName: 'Account',
               actionName: 'list'
           }
       });
   }
}
