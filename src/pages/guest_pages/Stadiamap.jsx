import React, { useRef, useEffect, useState } from "react";
import maplibregl from "maplibre-gl";
import { GeocodingControl } from "@maptiler/geocoding-control/react";
import { createMapLibreGlMapController } from "@maptiler/geocoding-control/maplibregl-controller";
import "@maptiler/geocoding-control/style.css";
import "maplibre-gl/dist/maplibre-gl.css";
import "./map.css";
import { MapLibreSearchControl } from "@stadiamaps/maplibre-search-box";
import "@stadiamaps/maplibre-search-box/dist/maplibre-search-box.css";

export default function Stadiamap() {
  const mapContainer = useRef(null);
  const [mapController, setMapController] = useState();
  const lng = 139.753;
  const lat = 35.6844;
  const zoom = 14;
  const API_KEY = "LMZMNg6XU2ZIKwP4erAG";

  useEffect(() => {
    var currentMarkers = [];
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
    //Stadiamap
    var control = new MapLibreSearchControl({
      maxResults: 20,
      useMapFocusPoint: true,
      onResultSelected: (feature) => {
        // You can add code here to take some action when a result is selected.
        var oneMarker = new maplibregl.Marker();
        oneMarker.setLngLat(feature.geometry.coordinates).addTo(map);
        //console.log(feature.geometry.coordinates);
        // save tmp marker into currentMarkers
        currentMarkers.push(oneMarker);
        // remove markers
        if (currentMarkers !== null) {
          for (var i = currentMarkers.length - 2; i >= 0; i--) {
            currentMarkers[i].remove();
          }
        }

        map.on("click", () => {
          const lastElement = currentMarkers[currentMarkers.length - 1];
          lastElement.remove();
          //console.log(lastElement);
        });
      },

      fixedFocusPoint: []
      // You can also use our EU endpoint to keep traffic within the EU using the basePath option:
      //baseUrl: "https://api-eu.stadiamaps.com"
    });
    setMapController(createMapLibreGlMapController(map, maplibregl));
    map.addControl(control, "top-left");
    //navigation control
    map.addControl(new maplibregl.NavigationControl(), "top-right");
    //scale control
    map.addControl(new maplibregl.ScaleControl(), "bottom-right");
    //globe control
    map.addControl(new maplibregl.GlobeControl(), "bottom-right");

    //menghilangkan map saat rotate
    return () => {
      map.remove();
    };
  }, [API_KEY, lng, lat, zoom]);

  return (
    <>
      <div className="mt-0">
        <div className="map-wrap">
          <div ref={mapContainer} id="backgroundmap" className="map" />
        </div>
      </div>
    </>
  );
}
