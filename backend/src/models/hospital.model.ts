export interface Hospital {
    id: string;
    name: string;
    location: string;
    availableBeds: number;
    totalRooms: number;
    contactNumber: string;
    services: string[];
    rating: number;
}

export class HospitalModel {
    constructor(
        public id: string,
        public name: string,
        public location: string,
        public availableBeds: number,
        public totalRooms: number,
        public contactNumber: string,
        public services: string[],
        public rating: number
    ) {}

    static fromJson(json: any): HospitalModel {
        return new HospitalModel(
            json.id,
            json.name,
            json.location,
            json.availableBeds,
            json.totalRooms,
            json.contactNumber,
            json.services,
            json.rating
        );
    }
}