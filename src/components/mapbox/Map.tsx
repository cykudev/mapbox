"use client";
import config from "@/src/types/config";
import "mapbox-gl/dist/mapbox-gl.css";

import { ReactNode, RefObject } from "react";
import { Map as MapBase, MapProps, MapRef } from "react-map-gl/mapbox";

const Map = ({
  children,
  generalOptions,
  mapRef,
}: {
  children: ReactNode;
  generalOptions?: MapProps;
  mapRef: RefObject<MapRef | null>;
}) => {
  return (
    <MapBase
      mapboxAccessToken={config.MAPBOX_KEY}
      style={{ width: "100%", height: "100%" }}
      ref={mapRef}
      initialViewState={{ zoom: 10, longitude: -70.6468, latitude: -33.4569 }}
      mapStyle={config.MAPBOX_STYLE}
      {...generalOptions}
    >
      {children}
    </MapBase>
  );
};

export default Map;
