import { Request, Response } from 'express';
import BookingService from '../services/bookingService';

class BookingController {
    async createBooking(req: Request, res: Response) {
        try {
            const bookingData = req.body;
            const newBooking = await BookingService.createBooking(bookingData);
            res.status(201).json(newBooking);
        } catch (error) {
            res.status(500).json({ message: 'Error creating booking', error });
        }
    }

    async getBooking(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const booking = await BookingService.getBookingById(id);
            if (!booking) {
                return res.status(404).json({ message: 'Booking not found' });
            }
            res.status(200).json(booking);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving booking', error });
        }
    }

    async updateBooking(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const updatedData = req.body;
            const updatedBooking = await BookingService.updateBooking(id, updatedData);
            if (!updatedBooking) {
                return res.status(404).json({ message: 'Booking not found' });
            }
            res.status(200).json(updatedBooking);
        } catch (error) {
            res.status(500).json({ message: 'Error updating booking', error });
        }
    }

    async deleteBooking(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deleted = await BookingService.deleteBooking(id);
            if (!deleted) {
                return res.status(404).json({ message: 'Booking not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting booking', error });
        }
    }
}

export default new BookingController();