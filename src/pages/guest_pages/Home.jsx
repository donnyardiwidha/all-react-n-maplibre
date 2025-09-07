import React, { useRef, useEffect, useState } from "react";
import maplibregl from "maplibre-gl";
import { GeocodingControl } from "@maptiler/geocoding-control/react";
import { createMapLibreGlMapController } from "@maptiler/geocoding-control/maplibregl-controller";
import "@maptiler/geocoding-control/style.css";
import "maplibre-gl/dist/maplibre-gl.css";
import "./map.css";

export default function Home() {
  const mapContainer = useRef(null);
  const [mapController, setMapController] = useState();
  const lng = 139.753;
  const lat = 35.6844;
  const zoom = 14;
  const API_KEY = "LMZMNg6XU2ZIKwP4erAG";

  useEffect(() => {
    var map;
    const basemapEnum = "streets";
    //fly start
    const start = [119.30114614224703, 0.2927924741131136];
    //gozoom
    let zoomstart = 1.5486033464641806;
    map = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/${basemapEnum}/style.json?key=${API_KEY}`,
      center: start,
      zoom: zoomstart,
      maxPitch: 85,
      marker: true,
      attributionControl: false
    });

    map.on("style.load", () => {
      map.setProjection({
        type: "globe" // Set projection to globe
      });
    });

    setMapController(createMapLibreGlMapController(map, maplibregl));
    //navigation control
    map.addControl(new maplibregl.NavigationControl(), "top-right");
    //scale control
    map.addControl(new maplibregl.ScaleControl(), "bottom-right");
    //globe control
    map.addControl(new maplibregl.GlobeControl(), "bottom-right");
    //menghilangkan map saat rotate
    return () => {
      if (mapController) {
        mapController.remove();
        map.remove();
      }
    };
  }, [API_KEY, lng, lat, zoom]);

  return (
    <>
      <div className="mt-0">
        <div className="map-wrap">
          <div className="geocoding">
            <GeocodingControl apiKey={API_KEY} mapController={mapController} />
          </div>
          <div ref={mapContainer} id="backgroundmap" className="map" />
        </div>
      </div>
    </>
  );
}
