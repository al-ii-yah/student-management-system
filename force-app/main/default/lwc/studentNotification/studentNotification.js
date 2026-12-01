import { LightningElement} from 'lwc';
import { wire } from 'lwc';

import { subscribe, MessageContext } from 'lightning/messageService';
import STUDENT_CHANNEL from '@salesforce/messageChannel/StudentMessageChannel__c';

export default class StudentNotification extends LightningElement{

   message = 'No student selected yet';
   subscription = null;

   @wire(MessageContext)
   messageContext;

   connectedCallback() {
       this.subscribeMessage();
   }

   subscribeMessage() {
       if (this.subscription) {
           return;
       }

       this.subscription = subscribe(
           this.messageContext,
           STUDENT_CHANNEL,
           (message) => {
               this.message = `${message.studentName} selected using LMS`;
           }
       );
   }
}
