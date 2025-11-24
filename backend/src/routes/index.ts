import { Router } from 'express';
import hospitalController from '../controllers/hospitalController';
import bookingController from '../controllers/bookingController';

const router = Router();

// Hospital routes
router.get('/hospitals', hospitalController.searchHospitals);
router.get('/hospitals/:id', hospitalController.getHospitalDetails);

// Booking routes
router.post('/booking', bookingController.createBooking);
router.get('/booking/:id', bookingController.getBookingDetails);

export default router;