import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeOneComponent } from "./components/pages/home-one/home-one.component";
import { BlogDetailsComponent } from "./components/pages/blog-details/blog-details.component";
import { LetmehackComponent } from "./components/pages/competitions/letmehack/letmehack.component";
import { MoraxtremeComponent } from './components/pages/competitions/moraxtreme/moraxtreme.component';
import { AceshackathonComponent } from './components/pages/competitions/aceshackathon/aceshackathon.component';
import { ArimacfuturecastComponent } from './components/pages/competitions/arimacfuturecast/arimacfuturecast.component';
import { Coderally2Component } from './components/pages/competitions/coderally2/coderally2.component';
import { Coderally3Component } from './components/pages/competitions/coderally3/coderally3.component';
import { DuothonComponent } from './components/pages/competitions/duothon/duothon.component';
import { HackathonxtremeComponent } from './components/pages/competitions/hackathonxtreme/hackathonxtreme.component';
import { HacktheinterviewComponent } from './components/pages/competitions/hacktheinterview/hacktheinterview.component';
import { IdealizeComponent } from './components/pages/competitions/idealize/idealize.component';
import { IeeextremeComponent } from './components/pages/competitions/ieeextreme/ieeextreme.component';
import { KickstartComponent } from './components/pages/competitions/kickstart/kickstart.component';
import { PrextremeComponent } from './components/pages/competitions/prextreme/prextreme.component';
import { RealhackComponent } from './components/pages/competitions/realhack/realhack.component';
import { JapuraexecuteComponent } from './components/pages/competitions/japuraexecute/japuraexecute.component';
import { QuizmeComponent } from "./components/pages/projects/quizme/quizme.component";
import { NosmokingComponent } from "./components/pages/projects/nosmoking/nosmoking.component";
import { DeliverooComponent } from "./components/pages/projects/deliveroo/deliveroo.component";
import { InventorysystemComponent } from "./components/pages/projects/inventorysystem/inventorysystem.component";
import { AttendancesystemComponent } from "./components/pages/projects/attendancesystem/attendancesystem.component";
import { SmartnpkComponent } from "./components/pages/projects/smartnpk/smartnpk.component";

const routes: Routes = [
    { path: "", component: HomeOneComponent },
    // { path: "blog-details", component: BlogDetailsComponent },
    { path: "letmehack", component: LetmehackComponent },
    { path: "moraxtreme", component: MoraxtremeComponent},
    { path: "aceshackathon", component: AceshackathonComponent},
    { path: "arimacfuturecast", component: ArimacfuturecastComponent},
    { path: "coderally2", component: Coderally2Component},
    { path: "coderally3", component: Coderally3Component},
    { path: "duothon", component: DuothonComponent},
    { path: "hackathonxtreme", component: HackathonxtremeComponent},
    { path: "hacktheinterview", component: HacktheinterviewComponent},
    { path: "idealize", component: IdealizeComponent},
    { path: "ieeextreme", component: IeeextremeComponent},
    { path: "kickstart", component: KickstartComponent},
    { path: "prextreme", component: PrextremeComponent},
    { path: "realhack", component: RealhackComponent},
    { path: "japuraexecute", component: JapuraexecuteComponent},
    { path: "quizme", component: QuizmeComponent},
    { path: "nosmoking", component: NosmokingComponent},
    { path: "deliveroo", component: DeliverooComponent},
    { path: "attendancesystem", component: AttendancesystemComponent},
    { path: "inventorysystem", component: InventorysystemComponent},
    { path: "smartnpk", component: SmartnpkComponent},


];

@NgModule({
    imports: [
        RouterModule.forRoot(routes, { relativeLinkResolution: "legacy"}),
    ],
    exports: [RouterModule],
})
export class AppRoutingModule {}
