import React, { useEffect, useState } from 'react';
import { getRealtimeStatus } from '../services/realtime';

const RealtimeStatus: React.FC = () => {
    const [status, setStatus] = useState<any>(null);

    useEffect(() => {
        const fetchStatus = async () => {
            const data = await getRealtimeStatus();
            setStatus(data);
        };

        fetchStatus();

        const interval = setInterval(fetchStatus, 5000); // Fetch status every 5 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);

    return (
        <div className="realtime-status">
            <h2>Real-Time Hospital Status</h2>
            {status ? (
                <ul>
                    {status.map((hospital: any) => (
                        <li key={hospital.id}>
                            {hospital.name}: {hospital.availableBeds} beds available
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
};

export default RealtimeStatus;