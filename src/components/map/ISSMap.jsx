import { useMemo } from "react";
import { MapContainer, Marker, Polyline, TileLayer, Tooltip } from "react-leaflet";
import L from "leaflet";

const issIcon = L.divIcon({
  className: "",
  html: '<div class="iss-marker"></div>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

function ISSMap({ current, history }) {
  const path = useMemo(
    () => history.map((point) => [point.latitude, point.longitude]),
    [history]
  );

  return (
    <div className="glass-panel-strong h-[440px] overflow-hidden p-3">
      <div className="relative h-full overflow-hidden rounded-[26px]">
        <div className="pointer-events-none absolute inset-0 z-[500] bg-[radial-gradient(circle_at_center,transparent_35%,rgba(114,246,255,0.05)_36%,transparent_37%),radial-gradient(circle_at_center,transparent_62%,rgba(114,246,255,0.08)_63%,transparent_64%)]" />
        <MapContainer center={[20, 0]} zoom={2} minZoom={2} zoomControl={false} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {path.length > 1 ? (
            <Polyline
              positions={path}
              pathOptions={{
                color: "#72f6ff",
                opacity: 0.8,
                weight: 3,
              }}
            />
          ) : null}
          {current ? (
            <Marker position={[current.latitude, current.longitude]} icon={issIcon}>
              <Tooltip direction="top" offset={[0, -16]} permanent={false}>
                ISS over {current.region}
              </Tooltip>
            </Marker>
          ) : null}
        </MapContainer>
      </div>
    </div>
  );
}

export default ISSMap;
