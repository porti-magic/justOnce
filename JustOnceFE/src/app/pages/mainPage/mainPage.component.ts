import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-main-page',
    templateUrl: './mainPage.html',
    styleUrls: ['./mainPage.scss']
})
export class MainPageComponent {

    router = inject(Router);

    onNewRoom(){
        this.router.navigate(['/new-room']);
    }

    onConnectToRoom() {
        this.router.navigate(['/connect']);
    }
}