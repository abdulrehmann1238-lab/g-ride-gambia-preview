import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { GAMBIA_LOCATIONS } from '../data/mockData';

export interface MapVehicle {
  id: string;
  label: string;
  lat: number;
  lng: number;
  status: 'Online' | 'On Trip' | 'Offline';
  onClick?: () => void;
}

interface InteractiveMapProps {
  pickupCoords?: [number, number];
  destinationCoords?: [number, number];
  pickupLabel?: string;
  destinationLabel?: string;
  vehicles?: MapVehicle[];
  activeVehicleCoords?: [number, number];
  showCoveragePins?: boolean;
  heightClass?: string;
  onSelectLocationName?: (name: string) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  pickupCoords,
  destinationCoords,
  pickupLabel = 'Pickup',
  destinationLabel = 'Destination',
  vehicles = [],
  activeVehicleCoords,
  showCoveragePins = false,
  heightClass = 'h-[380px]',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [13.4496, -16.6800],
      zoom: 12,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 18,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (showCoveragePins) {
      GAMBIA_LOCATIONS.forEach((loc) => {
        const marker = L.circleMarker([loc.lat, loc.lng], {
          radius: 7,
          fillColor: '#244D3B',
          color: '#FAF9F5',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.9,
        });
        marker.bindTooltip(`${loc.name} — ${loc.area}`, { direction: 'top' });
        marker.addTo(group);
      });
    }

    if (pickupCoords) {
      const pMarker = L.circleMarker(pickupCoords, {
        radius: 9,
        fillColor: '#244D3B',
        color: '#FFFFFF',
        weight: 3,
        fillOpacity: 1,
      });
      pMarker.bindTooltip(`Pickup: ${pickupLabel}`, { direction: 'top' });
      pMarker.addTo(group);
    }

    if (destinationCoords) {
      const dMarker = L.circleMarker(destinationCoords, {
        radius: 9,
        fillColor: '#B97960',
        color: '#FFFFFF',
        weight: 3,
        fillOpacity: 1,
      });
      dMarker.bindTooltip(`Destination: ${destinationLabel}`, { direction: 'top' });
      dMarker.addTo(group);
    }

    if (pickupCoords && destinationCoords) {
      const midLat = (pickupCoords[0] + destinationCoords[0]) / 2 + 0.004;
      const midLng = (pickupCoords[1] + destinationCoords[1]) / 2;
      L.polyline([pickupCoords, [midLat, midLng], destinationCoords], {
        color: '#244D3B',
        weight: 4,
        opacity: 0.85,
        dashArray: '8, 6',
      }).addTo(group);

      const bounds = L.latLngBounds([pickupCoords, destinationCoords]);
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 14 });
    }

    vehicles.forEach((v) => {
      const color =
        v.status === 'On Trip'
          ? '#B97960'
          : v.status === 'Online'
          ? '#244D3B'
          : '#858B86';
      const vMarker = L.circleMarker([v.lat, v.lng], {
        radius: 7,
        fillColor: color,
        color: '#FFFFFF',
        weight: 2,
        fillOpacity: 0.95,
      });
      vMarker.bindTooltip(`${v.label} (${v.status})`, { direction: 'top' });
      if (v.onClick) {
        vMarker.on('click', v.onClick);
      }
      vMarker.addTo(group);
    });

    if (activeVehicleCoords) {
      const carMarker = L.circleMarker(activeVehicleCoords, {
        radius: 10,
        fillColor: '#19392D',
        color: '#EDE5D8',
        weight: 3,
        fillOpacity: 1,
      });
      carMarker.bindTooltip('Active Vehicle', { direction: 'top' });
      carMarker.addTo(group);
    }
  }, [
    pickupCoords,
    destinationCoords,
    pickupLabel,
    destinationLabel,
    vehicles,
    activeVehicleCoords,
    showCoveragePins,
  ]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[16px] border border-[#E9E9E2] bg-[#E7EEE7] ${heightClass}`}
    >
      <div ref={containerRef} className="w-full h-full z-0" />
      <div className="pointer-events-none absolute top-3 left-3 z-[400] rounded-[10px] bg-white/90 backdrop-blur-sm border border-[#E9E9E2] px-2.5 py-1 text-[11px] font-medium text-[#292E2B]">
        Greater Banjul • Demo Map Simulation
      </div>
    </div>
  );
};
