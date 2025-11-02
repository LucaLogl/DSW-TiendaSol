import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

const MapUpdater = ({ position }) => {
    const map = useMap();
    useEffect(() => {
        if (position && map) {
            map.setView(position, map.getZoom(), { animate: true });
        }
    }, [position, map]);
    return null;
};

export default MapUpdater;
