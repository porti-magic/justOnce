import { inject, Injectable } from '@angular/core';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { room } from '../model/room.model';

@Injectable({
  providedIn: 'root'
})
export class RoomManagementService {
    private _firestore = inject(Firestore);

    private async AvailableRoomName(roomName: string): Promise<boolean> {
        const docRef = doc(this._firestore, 'rooms', roomName);
        const docSnap = await getDoc(docRef);

        if(docSnap.exists()) {
            return false;
        }
        return true;
    }

    async CreateRoom(room: Partial<room>): Promise<boolean> {
        if(!room.name)
            throw new Error("Room name is required");
        if(!room.password)
            throw new Error("Room password is required");
        if(!room.amountOfPlayers)
            throw new Error("Room amount of players is required");
        if(!room.players || room.players.length === 0)
            throw new Error("Room players are required");

        return new Promise(async (resolve, reject) => {
            const isAvailable = await this.AvailableRoomName(room.name!);
            if(!isAvailable){
                reject('nameUsed');
                return;
            }

            const roomRef = doc(this._firestore, 'rooms', room.name!);
            await setDoc(roomRef, room);
            resolve(true);
        });
    }

    async ConnectToRoom(room: Partial<room>): Promise<boolean> {
        if(!room.name)
            throw new Error("Room name is required");
        if(!room.password)
            throw new Error("Room password is required");
        if(!room.players || room.players.length === 0)
            throw new Error("Room players are required");

        return new Promise(async (resolve, reject) => {
            
            const isAvailable = await this.AvailableRoomName(room.name!);
            if(isAvailable){
                reject('roomNotFound');
                return;
            }

            const docRef = doc(this._firestore, 'rooms', room.name!);
            const docSnap = await getDoc(docRef);
            const data = docSnap.data() ?? {};

            if(data['password'] !== room.password){
                reject('wrongPassword');
                return;
            }

            if(data['players']?.includes(room.players![0])){
                reject('playerNameTaken');
                return;
            }

            await setDoc(docRef, { players: [...data['players'], ...room.players!] }, { merge: true });
            resolve(true);
        });
    }
}