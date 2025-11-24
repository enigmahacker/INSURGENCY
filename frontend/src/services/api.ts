import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

export const searchHospitals = async (query) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/hospitals`, { params: query });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching hospitals: ' + error.message);
    }
};

export const getHospitalDetails = async (hospitalId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/hospitals/${hospitalId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching hospital details: ' + error.message);
    }
};

export const bookRoom = async (bookingData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/bookings`, bookingData);
        return response.data;
    } catch (error) {
        throw new Error('Error booking room: ' + error.message);
    }
};

export const getAvailableBeds = async (hospitalId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/hospitals/${hospitalId}/beds`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching available beds: ' + error.message);
    }
};