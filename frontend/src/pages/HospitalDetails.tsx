import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getHospitalDetails } from '../services/api';
import BedList from '../components/BedList';
import RealtimeStatus from '../components/RealtimeStatus';

const HospitalDetails: React.FC = () => {
    const { hospitalId } = useParams<{ hospitalId: string }>();
    const [hospital, setHospital] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHospitalDetails = async () => {
            try {
                const data = await getHospitalDetails(hospitalId);
                setHospital(data);
            } catch (error) {
                console.error('Error fetching hospital details:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchHospitalDetails();
    }, [hospitalId]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!hospital) {
        return <div>No hospital found.</div>;
    }

    return (
        <div>
            <h1>{hospital.name}</h1>
            <p>{hospital.description}</p>
            <h2>Available Beds</h2>
            <BedList beds={hospital.availableBeds} />
            <h2>Real-time Status</h2>
            <RealtimeStatus hospitalId={hospitalId} />
        </div>
    );
};

export default HospitalDetails;