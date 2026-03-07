import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/mainPage/mainPage.component').then(m => m.MainPageComponent)
    },
    {
        path: 'new-room',
        loadComponent: () => import('./pages/RoomConnectionComponent/RoomConnection.component').then(m => m.RoomConnectionComponent),
        data: { isCreatingRoom: true }
    },
    {
        path: 'connect',
        loadComponent: () => import('./pages/RoomConnectionComponent/RoomConnection.component').then(m => m.RoomConnectionComponent),
        data: { isCreatingRoom: false }
    },
];
