import { Booking } from '../models/booking.model';
import { Hospital } from '../models/hospital.model';

export const createBooking = async (hospitalId: string, roomId: string, userId: string) => {
    const booking = new Booking({
        hospitalId,
        roomId,
        userId,
        createdAt: new Date(),
    });
    return await booking.save();
};

export const getBookingsByUser = async (userId: string) => {
    return await Booking.find({ userId }).populate('hospitalId roomId');
};

export const cancelBooking = async (bookingId: string) => {
    return await Booking.findByIdAndDelete(bookingId);
};

export const checkRoomAvailability = async (hospitalId: string, roomId: string) => {
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
        throw new Error('Hospital not found');
    }
    const room = hospital.rooms.find(room => room.id === roomId);
    return room ? room.available : false;
};