import { io } from 'socket.io-client';

const socket = io('http://localhost:4000'); // Replace with your backend URL

export const subscribeToHospitalUpdates = (callback: (data: any) => void) => {
    socket.on('hospitalUpdates', (data) => {
        callback(data);
    });
};

export const unsubscribeFromHospitalUpdates = () => {
    socket.off('hospitalUpdates');
};

export const subscribeToBedAvailability = (hospitalId: string, callback: (data: any) => void) => {
    socket.emit('subscribeToBedAvailability', hospitalId);
    socket.on(`bedAvailability_${hospitalId}`, (data) => {
        callback(data);
    });
};

export const unsubscribeFromBedAvailability = (hospitalId: string) => {
    socket.emit('unsubscribeFromBedAvailability', hospitalId);
    socket.off(`bedAvailability_${hospitalId}`);
};