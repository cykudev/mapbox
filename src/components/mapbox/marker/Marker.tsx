import { ReactNode } from "react";
import { Marker as MarkerMapbox } from "react-map-gl/mapbox";
type AnchorMarker =
  | "bottom"
  | "center"
  | "top"
  | "left"
  | "right"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

const Marker = ({
  anchor = "bottom",
  location,
  onClick,
  children,
}: {
  anchor?: AnchorMarker;
  location: { lat: number; lng: number };
  onClick: () => void;
  children?: ReactNode;
}) => {
  return (
    <MarkerMapbox
      anchor={anchor}
      latitude={location.lat}
      longitude={location.lng}
      onClick={onClick}
    >
      {children}
    </MarkerMapbox>
  );
};

export default Marker;
