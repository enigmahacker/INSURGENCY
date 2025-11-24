import React from 'react';

interface Bed {
    id: number;
    roomNumber: string;
    status: string;
}

interface BedListProps {
    beds: Bed[];
}

const BedList: React.FC<BedListProps> = ({ beds }) => {
    return (
        <div>
            <h2>Available Beds</h2>
            <ul>
                {beds.map(bed => (
                    <li key={bed.id}>
                        Room: {bed.roomNumber} - Status: {bed.status}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BedList;