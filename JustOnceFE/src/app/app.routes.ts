import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/mainPage/mainPage.component').then(m => m.MainPageComponent)
    },
    {
        path: 'new-room',
        loadComponent: () => import('./pages/newRoomPage/newRoomPage.component').then(m => m.NewRoomPageComponent)
    }
];
