import { LightningElement, api, wire } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import STUDENT_CHANNEL from '@salesforce/messageChannel/StudentMessageChannel__c';

export default class StudentCard extends LightningElement {

   @api student;

   @wire(MessageContext)
   messageContext;

   handleClick() {
       const selectedEvent = new CustomEvent('selectstudent', {
           detail: this.student
       });

       this.dispatchEvent(selectedEvent);

       publish(this.messageContext, STUDENT_CHANNEL, {
           studentId: this.student.id,
           studentName: this.student.name
       });
   }
}
