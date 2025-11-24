import React from 'react';

interface HospitalCardProps {
    name: string;
    location: string;
    availableBeds: number;
    rating: number;
    onSelect: () => void;
}

const HospitalCard: React.FC<HospitalCardProps> = ({ name, location, availableBeds, rating, onSelect }) => {
    return (
        <div className="hospital-card" onClick={onSelect}>
            <h2>{name}</h2>
            <p>Location: {location}</p>
            <p>Available Beds: {availableBeds}</p>
            <p>Rating: {rating} ★</p>
        </div>
    );
};

export default HospitalCard;