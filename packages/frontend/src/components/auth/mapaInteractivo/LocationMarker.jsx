import { Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const markerIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

const LocationMarker = ({ ubicacion, onLocationChange }) => {
    const updateLocation = (lat, lng) => {
        onLocationChange(lat, lng);
    };

    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            updateLocation(lat, lng);
        }
    });

    return (
        <Marker
            position={[Number(ubicacion.lat), Number(ubicacion.lng)]}
            icon={markerIcon}
            draggable={true}
            eventHandlers={{
                dragend: (e) => {
                    const { lat, lng } = e.target.getLatLng();
                    updateLocation(lat, lng);
                }
            }}
        >
            <Popup>Ubicación seleccionada</Popup>
        </Marker>
    );
};

export default LocationMarker;
