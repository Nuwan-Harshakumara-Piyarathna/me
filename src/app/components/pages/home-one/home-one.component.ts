import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators} from '@angular/forms';
import { ContactService } from '../../../contact.service';

@Component({
  selector: 'app-home-one',
  templateUrl: './home-one.component.html',
  styleUrls: ['./home-one.component.scss']
})
export class HomeOneComponent implements OnInit {

  FormData: FormGroup;

  constructor(private builder: FormBuilder, private http: ContactService) { }

  ngOnInit() {
    this.FormData = this.builder.group({
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.compose([Validators.required, Validators.email])]),
      message: new FormControl('', [Validators.required])})
  }

  onSubmit(FormData) {
    // console.log('FormData = ',FormData)
    
    this.http.sendEmail("https://nuwan-me.herokuapp.com/sendmail", FormData).subscribe(
      data => {
        let res:any = data; 
        // console.log(
          // `👏 > 👏 > 👏 > 👏 ${FormData.name} is successfully register and mail has been sent and the message id is ${res.messageId}`
        // );
      },
      err => {
        console.log(err);
        // this.loading = false;
        // this.buttionText = "Submit";
      },() => {
        // this.loading = false;
        // this.buttionText = "Submit";
      }
    );
  }

}
