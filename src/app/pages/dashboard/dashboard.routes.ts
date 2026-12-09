import { Routes } from "@angular/router";
import { Profile } from "../profile/profile";
import { DashboardHome } from "../dashboard-home/dashboard-home";
import { Settings } from "../settings/settings";
import { PageNotFound } from "../page-not-found/page-not-found";
import { dashboardChildGuard } from "../../guards/dashboard-child-guard";
import { Dashboard } from "./dashboard";

export const DASHBOARD_ROUTES: Routes = [
    { path: '', component: Dashboard,
        canActivateChild: [dashboardChildGuard],
        children: [
            {path: 'dashboard-home', component: DashboardHome},
            {path: 'profile', component: Profile},
            {path: 'settings', component: Settings},
            {path: '', redirectTo: 'dashboard-home', pathMatch: 'full'},
            {path: '**', component: PageNotFound}
        ]
    }
]