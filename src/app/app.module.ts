import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'
import { ReactiveFormsModule } from '@angular/forms'; 
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { PreloaderComponent } from "./components/layouts/preloader/preloader.component";
import { HomeOneComponent } from "./components/pages/home-one/home-one.component";
import { HomeTwoComponent } from "./components/pages/home-two/home-two.component";
import { BlogDetailsComponent } from "./components/pages/blog-details/blog-details.component";
import { DemoSidebarComponent } from "./components/layouts/demo-sidebar/demo-sidebar.component";
import { MoraxtremeComponent } from './components/pages/competitions/moraxtreme/moraxtreme.component';
import { LetmehackComponent } from './components/pages/competitions/letmehack/letmehack.component';
import { IdealizeComponent } from './components/pages/competitions/idealize/idealize.component';
import { Coderally3Component } from './components/pages/competitions/coderally3/coderally3.component';
import { HackathonxtremeComponent } from './components/pages/competitions/hackathonxtreme/hackathonxtreme.component';
import { HacktheinterviewComponent } from './components/pages/competitions/hacktheinterview/hacktheinterview.component';
import { RealhackComponent } from './components/pages/competitions/realhack/realhack.component';
import { DuothonComponent } from './components/pages/competitions/duothon/duothon.component';
import { IeeextremeComponent } from './components/pages/competitions/ieeextreme/ieeextreme.component';
import { PrextremeComponent } from './components/pages/competitions/prextreme/prextreme.component';
import { KickstartComponent } from './components/pages/competitions/kickstart/kickstart.component';
import { ArimacfuturecastComponent } from './components/pages/competitions/arimacfuturecast/arimacfuturecast.component';
import { AceshackathonComponent } from './components/pages/competitions/aceshackathon/aceshackathon.component';
import { JapuraexecuteComponent } from './components/pages/competitions/japuraexecute/japuraexecute.component';
import { QuizmeComponent } from './components/pages/projects/quizme/quizme.component';
import { NosmokingComponent } from './components/pages/projects/nosmoking/nosmoking.component';
import { DeliverooComponent } from './components/pages/projects/deliveroo/deliveroo.component';
import { AttendancesystemComponent } from './components/pages/projects/attendancesystem/attendancesystem.component';
import { InventorysystemComponent } from './components/pages/projects/inventorysystem/inventorysystem.component';
import {ContactService} from './contact.service';
import { SmartnpkComponent } from './components/pages/projects/smartnpk/smartnpk.component';

@NgModule({
    declarations: [
        AppComponent,
        PreloaderComponent,
        HomeOneComponent,
        HomeTwoComponent,
        BlogDetailsComponent,
        DemoSidebarComponent,
        MoraxtremeComponent,
        LetmehackComponent,
        IdealizeComponent,
        Coderally3Component,
        HackathonxtremeComponent,
        HacktheinterviewComponent,
        RealhackComponent,
        DuothonComponent,
        IeeextremeComponent,
        PrextremeComponent,
        KickstartComponent,
        ArimacfuturecastComponent,
        AceshackathonComponent,
        JapuraexecuteComponent,
        QuizmeComponent,
        NosmokingComponent,
        DeliverooComponent,
        AttendancesystemComponent,
        InventorysystemComponent,
        SmartnpkComponent,
    ],
    imports: [BrowserModule, AppRoutingModule, FontAwesomeModule, ReactiveFormsModule,HttpClientModule],
    providers: [ContactService],
    bootstrap: [AppComponent],
})
export class AppModule {}
