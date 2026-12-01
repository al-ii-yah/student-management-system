import { LightningElement } from 'lwc';

export default class StudentDashboard extends LightningElement {

   selectedStudent;

   handleStudentSelect(event) {
       this.selectedStudent = event.detail;
   }

   handleRefresh() {
       const detailCmp = this.template.querySelector('c-student-detail');
       detailCmp.refreshData();
   }
}
