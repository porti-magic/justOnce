import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-new-room-page',
    templateUrl: './newRoomPage.html',
    styleUrls: ['./newRoomPage.scss'],
    imports: [ReactiveFormsModule]
})
export class NewRoomPageComponent{
    fb = inject(FormBuilder);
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

        if (this.newRoomForm.valid) {
            console.log('Form Submitted!', this.newRoomForm.value);
        } else {
            this.newRoomForm.markAllAsTouched();
            console.log('Form is invalid');
        }
    }
}