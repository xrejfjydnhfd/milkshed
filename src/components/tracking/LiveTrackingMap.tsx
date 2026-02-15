import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

interface DeliveryLocation {
  lat: number;
  lng: number;
}

interface LiveTrackingMapProps {
  deliveryLocation: DeliveryLocation;
  customerLocation: DeliveryLocation;
  sellerLocation: DeliveryLocation;
  isMoving?: boolean;
}

const LiveTrackingMap: React.FC<LiveTrackingMapProps> = ({
  deliveryLocation,
  customerLocation,
  sellerLocation,
  isMoving = true,
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const deliveryMarker = useRef<mapboxgl.Marker | null>(null);
  const [mapToken, setMapToken] = useState<string>('');
  const [showTokenInput, setShowTokenInput] = useState(true);

  useEffect(() => {
    if (!mapContainer.current || !mapToken) return;

    mapboxgl.accessToken = mapToken;

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [deliveryLocation.lng, deliveryLocation.lat],
        zoom: 14,
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Seller marker (pickup point)
      new mapboxgl.Marker({ color: '#3B82F6' })
        .setLngLat([sellerLocation.lng, sellerLocation.lat])
        .setPopup(new mapboxgl.Popup().setHTML('<strong>Pickup Point</strong><br/>Fresh Dairy Farm'))
        .addTo(map.current);

      // Customer marker (delivery point)
      new mapboxgl.Marker({ color: '#22C55E' })
        .setLngLat([customerLocation.lng, customerLocation.lat])
        .setPopup(new mapboxgl.Popup().setHTML('<strong>Delivery Point</strong><br/>Your Location'))
        .addTo(map.current);

      // Delivery boy marker (moving)
      const deliveryEl = document.createElement('div');
      deliveryEl.className = 'delivery-marker';
      deliveryEl.innerHTML = `
        <div style="
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #F97316, #EA580C);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(249, 115, 22, 0.4);
          animation: pulse 2s infinite;
        ">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </div>
      `;

      deliveryMarker.current = new mapboxgl.Marker({ element: deliveryEl })
        .setLngLat([deliveryLocation.lng, deliveryLocation.lat])
        .setPopup(new mapboxgl.Popup().setHTML('<strong>Delivery Partner</strong><br/>Rajesh Kumar'))
        .addTo(map.current);

      // Fit bounds to show all markers
      const bounds = new mapboxgl.LngLatBounds();
      bounds.extend([sellerLocation.lng, sellerLocation.lat]);
      bounds.extend([customerLocation.lng, customerLocation.lat]);
      bounds.extend([deliveryLocation.lng, deliveryLocation.lat]);
      map.current.fitBounds(bounds, { padding: 60 });

      // Add route line
      map.current.on('load', () => {
        map.current?.addSource('route', {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: [
                [sellerLocation.lng, sellerLocation.lat],
                [deliveryLocation.lng, deliveryLocation.lat],
                [customerLocation.lng, customerLocation.lat],
              ],
            },
          },
        });

        map.current?.addLayer({
          id: 'route',
          type: 'line',
          source: 'route',
          layout: {
            'line-join': 'round',
            'line-cap': 'round',
          },
          paint: {
            'line-color': '#F97316',
            'line-width': 4,
            'line-dasharray': [2, 1],
          },
        });
      });

      setShowTokenInput(false);
    } catch (error) {
      console.error('Map initialization error:', error);
      setShowTokenInput(true);
    }

    return () => {
      map.current?.remove();
    };
  }, [mapToken, deliveryLocation, customerLocation, sellerLocation]);

  // Simulate delivery movement
  useEffect(() => {
    if (!isMoving || !deliveryMarker.current || !map.current) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += 0.02;
      if (progress >= 1) {
        clearInterval(interval);
        return;
      }

      const newLng = deliveryLocation.lng + (customerLocation.lng - deliveryLocation.lng) * progress;
      const newLat = deliveryLocation.lat + (customerLocation.lat - deliveryLocation.lat) * progress;

      deliveryMarker.current?.setLngLat([newLng, newLat]);
    }, 2000);

    return () => clearInterval(interval);
  }, [isMoving, deliveryLocation, customerLocation]);

  if (showTokenInput) {
    return (
      <div className="w-full h-full bg-muted rounded-xl flex flex-col items-center justify-center p-6">
        <div className="text-center space-y-4 max-w-sm">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <h3 className="font-semibold text-lg">Enable Live Tracking</h3>
          <p className="text-sm text-muted-foreground">
            Enter your Mapbox public token to enable live map tracking. 
            Get your token from <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">mapbox.com</a>
          </p>
          <input
            type="text"
            placeholder="pk.eyJ1..."
            className="w-full px-4 py-2 border border-border rounded-lg text-sm"
            onChange={(e) => setMapToken(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            For demo purposes, the map shows simulated delivery tracking
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0 rounded-xl" />
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default LiveTrackingMap;
