'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getSeverityColor } from '@/lib/utils';
import type { IReport } from '@/types';

// Fix Leaflet default marker icon
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;

function createMarkerIcon(severity: string) {
  const colorMap: Record<string, string> = {
    critical: '#DC2626',
    high: '#EA580C',
    medium: '#F59E0B',
    low: '#10B981',
  };
  const color = colorMap[severity] || '#6B7280';

  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 28px; height: 28px;
      background: ${color};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      cursor: pointer;
    "></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function MapBoundsUpdater({ reports }: { reports: IReport[] }) {
  const map = useMap();

  useEffect(() => {
    if (reports.length > 0) {
      const bounds = L.latLngBounds(
        reports.map((r) => [r.location.coordinates[1], r.location.coordinates[0]])
      );
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
      }
    }
  }, [reports, map]);

  return null;
}

interface IssueMapProps {
  reports: IReport[];
  onReportClick?: (report: IReport) => void;
}

export default function IssueMap({ reports, onReportClick }: IssueMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return (
      <div className="w-full h-[500px] rounded-2xl bg-cs-surface border border-cs-border flex items-center justify-center">
        <p className="text-cs-text-muted">Loading map...</p>
      </div>
    );
  }

  const center: [number, number] = reports.length > 0
    ? [reports[0].location.coordinates[1], reports[0].location.coordinates[0]]
    : [9.0765, 7.3986];

  return (
    <MapContainer
      center={center}
      zoom={13}
      className="w-full h-[500px] rounded-2xl z-0"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapBoundsUpdater reports={reports} />
      {reports.map((report) => (
        <Marker
          key={report._id}
          position={[report.location.coordinates[1], report.location.coordinates[0]]}
          icon={createMarkerIcon(report.severity)}
          eventHandlers={{
            click: () => onReportClick?.(report),
          }}
        >
          <Popup>
            <div className="min-w-[200px]">
              {report.photos.length > 0 && (
                <img
                  src={report.photos[0].url}
                  alt={report.title}
                  className="w-full h-32 object-cover rounded-lg mb-2"
                />
              )}
              <h3 className="font-semibold text-sm">{report.title}</h3>
              <p className="text-xs text-gray-600 mt-1">{report.location.address}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${getSeverityColor(report.severity)}`}>
                  {report.severity}
                </span>
                <span className="text-xs text-gray-500">{report.status.replace('_', ' ')}</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
