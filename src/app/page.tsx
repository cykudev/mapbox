"use client";

import { useEffect, useRef, useState } from "react";
import Map from "../components/mapbox/Map";
import { MapRef } from "react-map-gl/mapbox";
import Marker from "../components/mapbox/marker/Marker";
import CustomMarkerItem from "../components/mapbox/marker/CustomMarkerItem";

const Home = () => {
  const mapRef = useRef<MapRef>(null);
  const [markers, setMarkers] = useState([
    {
      name: "Ángel de la Independencia",
      coords: [-99.1677, 19.427],
      color: "red",
    },
    {
      name: "Castillo de Chapultepec",
      coords: [-99.1813, 19.4204],
      color: "blue",
    },
    {
      name: "Palacio de Bellas Artes",
      coords: [-99.1412, 19.4352],
      color: "orange",
    },
    { name: "Museo Soumaya", coords: [-99.2032, 19.4407], color: "purple" },
    { name: "Zócalo", coords: [-99.1332, 19.4326], color: "green" },
  ]);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  const moveToMarker = (
    location: { lat: number; lng: number },
    zoom: number,
  ) => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({
      center: [location.lng, location.lat],
      duration: 3000,
      zoom: zoom,
    });
  };
  useEffect(() => {
    if (!isMapLoaded) return;
    moveToMarker({ lat: markers[0].coords[1], lng: markers[0].coords[0] }, 10);
  }, [isMapLoaded]);

  return (
    <div className="h-screen w-screen flex items-center justify-center gap-4">
      <div className="flex flex-col gap-4">
        {markers.length > 0 &&
          markers.map((marker) => (
            <button
              key={marker.name}
              onClick={() =>
                moveToMarker(
                  { lat: marker.coords[1], lng: marker.coords[0] },
                  20,
                )
              }
              className={`p-2 rounded-xl cursor-pointer`}
              style={{ backgroundColor: marker.color }}
            >
              {marker.name}
            </button>
          ))}
      </div>
      <div className="w-125 h-125 ">
        <Map
          mapRef={mapRef}
          generalOptions={{ onLoad: () => setIsMapLoaded(true) }}
        >
          {markers.length > 0 &&
            markers.map((marker) => (
              <Marker
                key={marker.name}
                location={{ lng: marker.coords[0], lat: marker.coords[1] }}
                onClick={() => alert(`Lugar escogido: ${marker.name}`)}
              >
                <CustomMarkerItem color={marker.color} />
              </Marker>
            ))}
        </Map>
      </div>
    </div>
  );
};
export default Home;
