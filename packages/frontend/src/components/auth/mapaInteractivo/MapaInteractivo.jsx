import React, { useRef } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import LocationMarker from './LocationMarker.jsx';
import MapUpdater from './MapUpdater.jsx';
import './MapaInteractivo.css';
import AddressFields from "../AdressFields.jsx";

const InteractiveMap = ({ formData, setFormData }) => {

    const lastFetchId = useRef(0);

    function useDebounce(callback, delay) {
        const timeoutRef = useRef(null);
        function debouncedFunction(...args) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => callback(...args), delay);
        }
        return debouncedFunction;
    }

    const debouncedFetch = useDebounce((query, nuevaDireccion, fetchId) => {
        fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=1`)
            .then(res => res.json())
            .then(data => {
                if (fetchId !== lastFetchId.current) return;
                if (data && data.length > 0) {
                    const { lat, lon, address } = data[0];
                    setFormData(prev => ({
                        ...prev,
                        ubicacionMapa: { lat: parseFloat(lat), lng: parseFloat(lon) },
                        direccion: {
                            ...prev.direccion,
                            calle: address?.road || nuevaDireccion.calle || "",
                            altura: address?.house_number || nuevaDireccion.altura || "",
                            codigoPostal: address?.postcode || nuevaDireccion.codigoPostal || "",
                            descripcion: nuevaDireccion.descripcion || "",
                            ubicacion: {
                                ciudad: address?.city || address?.town || address?.village || nuevaDireccion.ciudad || "",
                                provincia: address?.state || nuevaDireccion.provincia || "",
                                pais: address?.country || nuevaDireccion.pais || ""
                            }
                        }
                    }));
                }
            })
            .catch(err => console.error("Error en geocoding:", err));
    }, 800);

    const handleAddressChange = (e) => {
        const { name, value } = e.target;

        if (["ciudad", "provincia", "pais"].includes(name)) {
            setFormData(prev => ({
                ...prev,
                direccion: {
                    ...prev.direccion,
                    ubicacion: {
                        ...prev.direccion?.ubicacion,
                        [name]: value
                    }
                }
            }));
            return;
        }

        const nuevaDireccion = { ...formData.direccion, [name]: value };

        setFormData(prev => ({
            ...prev,
            direccion: nuevaDireccion
        }));

        if (!nuevaDireccion.calle || !nuevaDireccion.altura) return;

        const query = [
            nuevaDireccion.calle,
            nuevaDireccion.altura,
            nuevaDireccion.ubicacion?.ciudad,
            nuevaDireccion.ubicacion?.provincia,
            nuevaDireccion.ubicacion?.pais
        ].filter(Boolean).join(" ");

        if (query.trim() === "") return;

        const fetchId = Date.now();
        lastFetchId.current = fetchId;
        debouncedFetch(query, nuevaDireccion, fetchId);
    };

    const handleLocationChange = (lat, lng) => {
        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`)
            .then(res => res.json())
            .then(data => {
                if (data && data.address) {
                    const { address } = data;
                    setFormData(prev => ({
                        ...prev,
                        ubicacionMapa: { lat, lng },
                        direccion: {
                            ...prev.direccion,
                            calle: address?.road || "",
                            altura: address?.house_number || "",
                            codigoPostal: address?.postcode || "",
                            descripcion: prev.direccion?.descripcion || "",
                            ubicacion: {
                                ciudad: address?.city || address?.town || address?.village || "",
                                provincia: address?.state || "",
                                pais: address?.country || ""
                            }
                        }
                    }));
                }
            })
            .catch(err => console.error("Error en reverse geocoding:", err));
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
                    ubicacion={{ lat, lng }}
                    onLocationChange={handleLocationChange}
                />
                <MapUpdater position={[lat, lng]} />
            </MapContainer>

            <AddressFields direccion={formData.direccion} handleChange={handleAddressChange} />
        </div>
    );
};

export default InteractiveMap;
