import { Routes } from '@angular/router';

import { LandingPageComponent } from './component/pages/landing-page/landing-page';
import { LoginComponent } from './component/auth/login/login';
import { SignupComponent } from './component/auth/signup/signup';
import { DashboardComponent } from './component/user/dashboard/dashboard';
import { AdminLoginComponent } from './component/admin/auth/admin-login/admin-login';
import { AdminSignupComponent } from './component/admin/auth/admin-signup/admin-signup';
import { AdminDashboardComponent } from './component/admin/admin-dashboard/admin-dashboard';
import { IncidentComponent as AdminIncidentComponent } from './component/admin/incident/incident';
import { AdminVehicleComponent } from './component/admin/vehicle/vehicle';
import { SensorComponent as AdminSensorComponent } from './component/admin/sensor/sensor';
import { AlertComponent as AdminAlertComponent } from './component/admin/alert/alert';
import { AdminUsersComponent } from './component/admin/admin-users/admin-users';
import { LocationComponent as AdminLocationComponent } from './component/admin/location/location';

// Import other components as needed
import { IncidentComponent } from './component/user/incident/incident';
import { VehicleComponent } from './component/user/vehicle/vehicle';
import { LocationComponent } from './component/user/location/location';
import { AlertComponent } from './component/user/alert/alert';
import { ProfileComponent } from './component/user/profile/profile';
import { UserSensorComponent } from './component/user/sensor/sensor';

export const routes: Routes = [
  {
    path: '',
    component: LandingPageComponent,
    title: 'Landing Page'
  },
  {
    path: 'auth/login',
    component: LoginComponent,
    title: 'Login'
  },
  {
    path: 'auth/signup',
    component: SignupComponent,
    title: 'Signup'
  },
  {
    path: 'user/dashboard',
    component: DashboardComponent,
    title: 'User Dashboard'
  },
  {
    path: 'auth/admin-login',
    redirectTo: '/admin/auth/login',
    pathMatch: 'full'
  },
  {
    path: 'admin/auth/login',
    component: AdminLoginComponent,
    title: 'Admin Login'
  },
  {
    path: 'admin/auth/signup',
    component: AdminSignupComponent,
    title: 'Admin Signup'
  },
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    title: 'Admin Dashboard'
  },
  {
    path: 'admin/incident',
    component: AdminIncidentComponent,
    title: 'Admin Incidents'
  },
  {
    path: 'admin/vehicle',
    component: AdminVehicleComponent,
    title: 'Admin Vehicles'
  },
  {
    path: 'admin/sensor',
    component: AdminSensorComponent,
    title: 'Admin Sensors'
  },
  {
    path: 'admin/alert',
    component: AdminAlertComponent,
    title: 'Admin Alerts'
  },
  {
    path: 'admin/users',
    component: AdminUsersComponent,
    title: 'Admin Users'
  },
  {
    path: 'admin/location',
    component: AdminLocationComponent,
    title: 'Admin Locations'
  },
  // Add other routes as needed (uncomment and adjust when components are created)
  {
    path: 'user/incident',
    component: IncidentComponent,
    title: 'Incidents'
  },
  {
    path: 'user/incident/:id',
    component: IncidentComponent,
    title: 'Incident Details'
  },
  {
    path: 'user/vehicle',
    component: VehicleComponent,
    title: 'Vehicles'
  },
  {
    path: 'user/location',
    component: LocationComponent,
    title: 'Locations'
  },
  {
    path: 'user/alert',
    component: AlertComponent,
    title: 'Alerts'
  },
  {
    path: 'user/profile',
    component: ProfileComponent,
    title: 'Profile'
  },
  {
    path: 'user/sensor',
    component: UserSensorComponent,
    title: 'Sensors'
  },
  // {
  //   path: 'user/vehicle',
  //   component: VehicleComponent,
  //   title: 'Vehicles'
  // },
  // {
  //   path: 'user/location',
  //   component: LocationComponent,
  //   title: 'Locations'
  // },
  // {
  //   path: 'user/alert',
  //   component: AlertComponent,
  //   title: 'Alerts'
  // },
  // {
  //   path: 'user/profile',
  //   component: ProfileComponent,
  //   title: 'Profile'
  // },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  }
];