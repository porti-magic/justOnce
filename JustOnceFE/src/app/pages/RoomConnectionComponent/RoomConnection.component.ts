import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RoomManagementService } from '../../services/roomManagement.service';
import { room } from '../../model/room.model';

@Component({
    selector: 'app-room-connection',
    templateUrl: './RoomConnection.html',
    styleUrls: ['./RoomConnection.scss'],
    imports: [ReactiveFormsModule]
})
export class RoomConnectionComponent{
    private fb = inject(FormBuilder);
    private route = inject(ActivatedRoute);
    private roomManagementService = inject(RoomManagementService);
    isCreatingRoom: boolean= false;
    submitted: boolean = false;
    invalidPassword = signal<boolean>(false);
    roomNotFound = signal<boolean>(false);
    usedName = signal<boolean>(false);
    playerNameTaken = signal<boolean>(false);

    constructor() {
        this.isCreatingRoom = this.route.snapshot.data['isCreatingRoom'] ?? false;
    }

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
        this.resetErrorSignals();

        if (!this.newRoomForm.valid) {
            this.newRoomForm.markAllAsTouched();
            console.log('Form is invalid');
            return;
        } 

        const roomData = {
            name: this.newRoomForm.value.roomName!,
            password: this.newRoomForm.value.roomPassword!,
            amountOfPlayers: this.newRoomForm.value.playersAmount!,
            players: [this.newRoomForm.value.createdBy!],
        }

        if (this.isCreatingRoom) 
            this.createRoom(roomData);
        else
            this.connectToRoom(roomData);
    }

    private createRoom(roomData: Partial<room>) {
         try{
            this.roomManagementService.CreateRoom(roomData)
            .then((result) => {
                if(result) {
                    console.log('Room created successfully');
                }
            }).catch((error) => {
                switch(error) {
                    case 'nameUsed':
                        this.usedName.set(true);
                        break;
                    default:
                        console.error('Error creating room:', error);
                }
            });
        } catch (error) {
            console.error('Error creating room:', error);
        }
    }


    private connectToRoom(roomData: Partial<room>) {
        try{
            this.roomManagementService.ConnectToRoom(roomData)
            .then((result) => {
                if(result) {
                    console.log('Connected to room successfully');
                }
            }).catch((error) => {

                switch(error) {
                    case 'roomNotFound':
                        this.roomNotFound.set(true);
                        break;
                    case 'wrongPassword':
                        this.invalidPassword.set(true);
                        break;
                    case 'playerNameTaken':
                        this.playerNameTaken.set(true);
                        break;
                    default:
                        console.error('Error connecting to room:', error);
                }
            });
        } catch (error) {
            console.error('Error connecting to room:', error);
        }
    }

    private resetErrorSignals() {
        this.invalidPassword.set(false);
        this.roomNotFound.set(false);
        this.usedName.set(false);
        this.playerNameTaken.set(false);
    }
}