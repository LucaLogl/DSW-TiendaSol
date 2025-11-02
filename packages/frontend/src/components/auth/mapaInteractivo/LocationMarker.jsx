import { Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const markerIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

const LocationMarker = ({ ubicacion, setUbicacion, setAddress }) => {
    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            updateLocation(lat, lng);
        }
    });

    const updateLocation = (lat, lng) => {
        setUbicacion(prev => ({ ...prev, lat: Number(lat), lng: Number(lng) }));

        // Reverse geocoding
        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`)
            .then(res => res.json())
            .then(data => {
                if (data.address) setAddress(data);
            })
            .catch(err => console.error(err));
    };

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
            <Popup>{ubicacion.address || 'Ubicación seleccionada'}</Popup>
        </Marker>
    );
};

export default LocationMarker;
