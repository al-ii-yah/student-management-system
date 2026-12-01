import { LightningElement } from 'lwc';

export default class StudentList extends LightningElement {
       students = [
       { id: '001', name: 'Virat', course: 'Salesforce Admin', city: 'Delhi' },
       { id: '002', name: 'Rohit', course: 'Salesforce Developer', city: 'Mumbai' },
       { id: '003', name: 'Dhoni', course: 'LWC Advanced', city: 'Ranchi' }
   ];

   handleSelectStudent(event) {
       const selectedEvent = new CustomEvent('studentselect', {
           detail: event.detail
       });

       this.dispatchEvent(selectedEvent);
   }

}