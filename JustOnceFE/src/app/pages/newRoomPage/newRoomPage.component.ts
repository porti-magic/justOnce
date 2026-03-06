import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RoomManagementService } from '../../services/roomManagement.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-new-room-page',
    templateUrl: './newRoomPage.html',
    styleUrls: ['./newRoomPage.scss'],
    imports: [ReactiveFormsModule]
})
export class NewRoomPageComponent{
    private fb = inject(FormBuilder);
    private roomManagementService = inject(RoomManagementService);
    submitted = false;


    newRoomForm = this.fb.group({
        createdBy: ['', Validators.required],
        roomName: ['', Validators.required],
        roomPassword: ['', Validators.required],
        playersAmount: [3, [Validators.required, Validators.min(3), Validators.max(10)]]
    });

    isControlInvalid(controlName: string): boolean {
        const control = this.newRoomForm.get(controlName);
        return !!control && control.invalid && (control.touched || control.dirty || this.submitted);
    }

    onSubmit() {
        this.submitted = true;

        if (!this.newRoomForm.valid) {
            this.newRoomForm.markAllAsTouched();
            console.log('Form is invalid');
        } 

        const roomData = {
            name: this.newRoomForm.value.roomName!,
            password: this.newRoomForm.value.roomPassword!,
            amountOfPlayers: this.newRoomForm.value.playersAmount!,
            players: [this.newRoomForm.value.createdBy!],
        }

        try{
            this.roomManagementService.CreateRoom(roomData)
            .then((result) => {
                if(result) {
                    console.log('Room created successfully');
                }
            }).catch((error) => {
                console.error('Error creating room:', error);
            });
        } catch (error) {
            console.error('Error creating room:', error);
        }
    }
}