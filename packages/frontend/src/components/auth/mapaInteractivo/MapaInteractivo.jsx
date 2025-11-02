import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import LocationMarker from './LocationMarker.jsx';
import MapUpdater from './MapUpdater.jsx';
import './MapaInteractivo.css';
import AddressFields from "../AdressFields.jsx";

const InteractiveMap = ({ formData, setFormData }) => {

    // Reverse geocoding: actualizar dirección cuando se selecciona el mapa
    const handleLocationChange = (data) => {
        const { lat, lon, address } = data;
        setFormData(prev => ({
            ...prev,
            direccion: {
                ...prev.direccion,
                calle: address?.road || prev.direccion.calle || '',
                altura: address?.house_number || prev.direccion.altura || '',
                codigoPostal: address?.postcode || prev.direccion.codigoPostal || '',
                ciudad: address?.city || address?.town || address?.village || prev.direccion.ciudad || '',
                provincia: address?.state || prev.direccion.provincia || '',
                pais: address?.country || prev.direccion.pais || ''
            },
            ubicacionMapa: {
                lat: parseFloat(lat),
                lng: parseFloat(lon)
            }
        }));
    };

    // Geocoding: actualizar marcador cuando se escriben campos manualmente
    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        const nuevaDireccion = { ...formData.direccion, [name]: value };
        setFormData(prev => ({ ...prev, direccion: nuevaDireccion }));

        const query = [nuevaDireccion.calle, nuevaDireccion.altura, nuevaDireccion.ciudad, nuevaDireccion.provincia, nuevaDireccion.pais]
            .filter(Boolean)
            .join(' ');

        if (query.trim() !== '') {
            fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`)
                .then(res => res.json())
                .then(data => {
                    if (data[0]) {
                        setFormData(prev => ({
                            ...prev,
                            ubicacionMapa: {
                                lat: parseFloat(data[0].lat),
                                lng: parseFloat(data[0].lon)
                            }
                        }));
                    }
                })
                .catch(err => console.error(err));
        }
    };

    const { lat, lng } = formData.ubicacionMapa || { lat: -34.6037, lng: -58.3816 };

    return (
        <div className="map-wrapper">
            <MapContainer
                center={[lat, lng]}
                zoom={13}
                scrollWheelZoom={true}
                style={{ height: '300px', width: '100%', borderRadius: '0.5rem' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                />
                <LocationMarker
                    ubicacion={{ lat, lng, address: `${formData.direccion.calle} ${formData.direccion.altura}, ${formData.direccion.ciudad}` }}
                    setUbicacion={(ubic) => setFormData(prev => ({ ...prev, ubicacionMapa: ubic }))}
                    setAddress={handleLocationChange}
                />
                <MapUpdater position={[lat, lng]} />
            </MapContainer>

            <AddressFields direccion={formData.direccion} handleChange={handleAddressChange} />
        </div>
    );
};

export default InteractiveMap;
