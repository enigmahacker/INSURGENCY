import { Request, Response } from 'express';
import HospitalService from '../services/hospitalService';

class HospitalController {
    async searchHospitals(req: Request, res: Response) {
        try {
            const { location, specialty } = req.query;
            const hospitals = await HospitalService.searchHospitals(location, specialty);
            res.status(200).json(hospitals);
        } catch (error) {
            res.status(500).json({ message: 'Error searching hospitals', error });
        }
    }

    async getHospitalDetails(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const hospitalDetails = await HospitalService.getHospitalDetails(id);
            res.status(200).json(hospitalDetails);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving hospital details', error });
        }
    }

    async getAvailableBeds(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const availableBeds = await HospitalService.getAvailableBeds(id);
            res.status(200).json(availableBeds);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving available beds', error });
        }
    }
}

export default new HospitalController();