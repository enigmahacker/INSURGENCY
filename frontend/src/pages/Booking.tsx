import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getAvailableRooms } from '../services/api';
import './Booking.css';

const Booking = () => {
    const { hospitalId } = useParams();
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const data = await getAvailableRooms(hospitalId);
                setRooms(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRooms();
    }, [hospitalId]);

    const handleBooking = (roomId) => {
        // Logic for handling booking
        console.log(`Booking room with ID: ${roomId}`);
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="booking-container">
            <h1>Available Rooms</h1>
            <ul>
                {rooms.map(room => (
                    <li key={room.id}>
                        <h2>{room.name}</h2>
                        <p>{room.description}</p>
                        <button onClick={() => handleBooking(room.id)}>Book Now</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Booking;