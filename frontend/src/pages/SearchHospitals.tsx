import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HospitalCard from '../components/HospitalCard';

const SearchHospitals: React.FC = () => {
    const [hospitals, setHospitals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchCriteria, setSearchCriteria] = useState('');

    useEffect(() => {
        const fetchHospitals = async () => {
            try {
                const response = await axios.get(`/api/hospitals?search=${searchCriteria}`);
                setHospitals(response.data);
            } catch (err) {
                setError('Error fetching hospitals');
            } finally {
                setLoading(false);
            }
        };

        fetchHospitals();
    }, [searchCriteria]);

    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setError('');
    };

    return (
        <div>
            <h1>Search Hospitals</h1>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={searchCriteria}
                    onChange={(e) => setSearchCriteria(e.target.value)}
                    placeholder="Enter hospital name or location"
                />
                <button type="submit">Search</button>
            </form>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <div>
                {hospitals.map((hospital) => (
                    <HospitalCard key={hospital.id} hospital={hospital} />
                ))}
            </div>
        </div>
    );
};

export default SearchHospitals;