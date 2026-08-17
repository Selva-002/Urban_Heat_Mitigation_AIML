import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, Marker, Rectangle, TileLayer, useMap, useMapEvents } from "react-leaflet";
import { cellColor, cellValue, heatGrid, hotspots } from "@/data/mockHeatData";
import { getLocation, mockLocations } from "@/data/mockLocations";
import { useAppStore } from "@/store/useAppStore";
import type { GridCell } from "@/data/types";

const CELL_LAT = 0.3 / 22 / 2;
const CELL_LNG = 0.24 / 22 / 2;

function MapController({ onBounds }: { onBounds: (west: number, east: number) => void }) {
  const map = useMap();
  const selectedId = useAppStore((s) => s.selectedLocationId);
  const hotspotMode = useAppStore((s) => s.hotspotMode);
  const hotspotIndex = useAppStore((s) => s.hotspotIndex);

  useMapEvents({
    move: () => onBounds(map.getBounds().getWest(), map.getBounds().getEast()),
    zoom: () => onBounds(map.getBounds().getWest(), map.getBounds().getEast()),
  });

  useEffect(() => {
    const b = map.getBounds();
    onBounds(b.getWest(), b.getEast());
    setTimeout(() => map.invalidateSize(), 200);
  }, [map, onBounds]);

  useEffect(() => {
    if (hotspotMode) return;
    const loc = getLocation(selectedId);
    map.flyTo([loc.lat, loc.lng], 13, { duration: 0.9 });
  }, [selectedId, hotspotMode, map]);

  useEffect(() => {
    if (!hotspotMode) return;
    const spot = hotspots[hotspotIndex % hotspots.length];
    if (spot) map.flyTo([spot.lat, spot.lng], 14, { duration: 0.9 });
  }, [hotspotMode, hotspotIndex, map]);

  return null;
}

const pulseIcon = () =>
  L.divIcon({
    className: "",
    html: `<div style="position:relative;width:26px;height:26px">
      <div class="hotspot-ring" style="position:absolute;inset:0"></div>
      <div style="position:absolute;inset:8px;border-radius:9999px;background:#D94A45;border:2px solid #fff"></div>
    </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });

const pinIcon = (color: string) =>
  L.divIcon({
    className: "",
    html: `<div style="width:16px;height:16px;border-radius:9999px;background:${color};border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

export default function AtlasMapClient({
  onSelectCell,
  compareFraction,
  height,
}: {
  onSelectCell: (cell: GridCell) => void;
  compareFraction: number;
  height: string;
}) {
  const layer = useAppStore((s) => s.activeMapLayer);
  const riskFilter = useAppStore((s) => s.riskFilter);
  const compareMode = useAppStore((s) => s.compareMode);
  const hotspotMode = useAppStore((s) => s.hotspotMode);
  const setLocation = useAppStore((s) => s.setLocation);
  const selectedId = useAppStore((s) => s.selectedLocationId);
  const [bounds, setBounds] = useState<[number, number]>([80.08, 80.32]);
  const boundsRef = useRef(setBounds);
  boundsRef.current = setBounds;

  const onBounds = useMemo(
    () => (west: number, east: number) => boundsRef.current([west, east]),
    [],
  );

  const dividerLng = bounds[0] + (bounds[1] - bounds[0]) * compareFraction;

  const cells = useMemo(
    () => (riskFilter === "ALL" ? heatGrid : heatGrid.filter((c) => c.risk === riskFilter)),
    [riskFilter],
  );

  return (
    <MapContainer
      center={[13.03, 80.22]}
      zoom={11}
      style={{ height, width: "100%" }}
      scrollWheelZoom
      preferCanvas
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      <MapController onBounds={onBounds} />

      {cells.map((cell) => {
        const effectiveLayer = compareMode
          ? cell.lng < dividerLng
            ? "lst"
            : "predicted"
          : layer;
        return (
          <Rectangle
            key={cell.id}
            bounds={[
              [cell.lat - CELL_LAT, cell.lng - CELL_LNG],
              [cell.lat + CELL_LAT, cell.lng + CELL_LNG],
            ]}
            pathOptions={{
              color: cellColor(cell, effectiveLayer),
              fillColor: cellColor(cell, effectiveLayer),
              fillOpacity: 0.55,
              weight: 0.4,
              opacity: 0.35,
            }}
            eventHandlers={{
              click: () => onSelectCell(cell),
              mouseover: (e) => e.target.setStyle({ fillOpacity: 0.85, weight: 1.5 }),
              mouseout: (e) => e.target.setStyle({ fillOpacity: 0.55, weight: 0.4 }),
            }}
          >
            <title>{`${cell.nearest}: ${cellValue(cell, effectiveLayer)}`}</title>
          </Rectangle>
        );
      })}

      {mockLocations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.lat, loc.lng]}
          icon={pinIcon(loc.id === selectedId ? "#8067B7" : "#26332F")}
          title={loc.name}
          eventHandlers={{ click: () => setLocation(loc.id) }}
        />
      ))}

      {hotspotMode &&
        hotspots.map((h) => (
          <Marker key={h.id} position={[h.lat, h.lng]} icon={pulseIcon()} title={`Hotspot ${h.nearest}`} />
        ))}
    </MapContainer>
  );
}