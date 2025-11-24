import React from 'react';
import { Map, Marker, GoogleApiWrapper } from 'google-maps-react';

const MapView = ({ hospitals, google }) => {
    const mapStyles = {
        width: '100%',
        height: '100%',
    };

    return (
        <Map
            google={google}
            zoom={10}
            style={mapStyles}
            initialCenter={{ lat: 37.7749, lng: -122.4194 }} // Default center (San Francisco)
        >
            {hospitals.map(hospital => (
                <Marker
                    key={hospital.id}
                    position={{ lat: hospital.location.lat, lng: hospital.location.lng }}
                    name={hospital.name}
                />
            ))}
        </Map>
    );
};

export default GoogleApiWrapper({
    apiKey: 'YOUR_GOOGLE_MAPS_API_KEY'
})(MapView);