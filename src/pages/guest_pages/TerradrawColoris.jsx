import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import maplibregl from "maplibre-gl";
import { createMapLibreGlMapController } from "@maptiler/geocoding-control/maplibregl-controller";
import "@maptiler/geocoding-control/style.css";
import "maplibre-gl/dist/maplibre-gl.css";
import "./map.css";
import "./stars.css";
//Terradraw
/* import {
  MaplibreTerradrawControl,
  MaplibreMeasureControl
} from "@watergis/maplibre-gl-terradraw";
import "@watergis/maplibre-gl-terradraw/dist/maplibre-gl-terradraw.css"; */
//color picker
import { HexColorPicker, RgbaColorPicker } from "react-colorful";
import "./color.css";
//coloris
import "@melloware/coloris/dist/coloris.css";
import { coloris, init } from "@melloware/coloris";

export default function TerradrawColoris() {
  const mapContainer = useRef(null);
  const [mapController, setMapController] = useState();
  const lng = 139.753;
  const lat = 35.6844;
  const zoom = 14;
  const API_KEY = "LMZMNg6XU2ZIKwP4erAG";

  const refdeselect = useRef();
  //fungsi dari RGBA ke Hex
  function RGBAToHexA(r, g, b, a) {
    // Convert R, G, B to hexadecimal and pad with leading zero if necessary
    const toHex = (c) => {
      const hex = Math.round(c).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    };

    const rHex = toHex(r);
    const gHex = toHex(g);
    const bHex = toHex(b);

    // Convert alpha (0-1) to hexadecimal (00-FF)
    // Multiply by 255, round, and then convert to hex
    const aHex = toHex(a * 255);

    return `#${rHex}${gHex}${bHex}${aHex}`;
  }

  function RGBToHex(r, g, b) {
    // Convert R, G, B to hexadecimal and pad with leading zero if necessary
    const toHex = (c) => {
      const hex = Math.round(c).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    };

    const rHex = toHex(r);
    const gHex = toHex(g);
    const bHex = toHex(b);

    return `#${rHex}${gHex}${bHex}`;
  }

  const coll = RGBAToHexA(255, 0, 0, 1);

  const [color, setColor] = useState({ r: 255, g: 0, b: 0, a: 1 });
  const [colorrgba, setColorrgba] = useState(coll);
  //fungsi untuk ambil warna/kotak
  const backgroundStyle = (a, b, c, d) => {
    return `rgba(${a}, ${b}, ${c}, ${d})`;
  };

  useEffect(() => {
    var currentPopup = [];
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

    //ini untuk control
    /*  map.on("style.load", () => {
      map.setProjection({
        type: "globe" // Set projection to globe
      });
    }); */

    /* const draw = new MaplibreMeasureControl({
      modes: [
        "render",
        "point",
        "linestring",
        "polygon",
        "rectangle",
        "circle",
        "freehand",
        "angled-rectangle",
        "sensor",
        "sector",
        "select",
        "delete-selection",
        "delete",
        "download"
      ],
      open: true,
      distanceUnit: "kilometers",
      distancePrecision: 2,
      areaUnit: "metric",
      areaPrecision: 2,
      computeElevation: true
    });
    map.addControl(draw, "top-left"); */

    const drawControl = new MaplibreTerradrawControl.MaplibreTerradrawControl({
      modes: [
        "point",
        "linestring",
        "polygon",
        "rectangle",
        "angled-rectangle",
        "circle",
        "sector",
        "sensor",
        "freehand",
        "select",
        "delete-selection",
        "delete",
        "download"
      ],
      open: true
    });
    map.addControl(drawControl, "top-left");

    const drawInstance = drawControl.getTerraDrawInstance();

    //ini penting, di dokumentasi tidak ada
    let selectedFeature = null;

    if (drawInstance) {
      drawInstance.on("select", (id) => {
        //Ambil nilai
        const color_r = document.getElementById("cdoxr").value;
        const color_g = document.getElementById("cdoxg").value;
        const color_b = document.getElementById("cdoxb").value;
        var color_a = document.getElementById("cdoxa").value;

        if (color_a === "null") {
          color_a = 0.5;
        }

        const rgba = RGBAToHexA(color_r, color_g, color_b, color_a);
        //console.log(rgba);

        const colorvalue = rgba;

        let popup_poly = new maplibregl.Popup({
          closeButton: true,
          closeOnClick: false
        });

        const snapshot = drawInstance.getSnapshot();
        const features = snapshot?.find((feature) => feature.id === id);
        selectedFeature = JSON.stringify(features);

        //console.log(JSON.stringify(features.geometry.coordinates));
        //console.log(JSON.stringify(features.geometry.coordinates[0]));
        //console.log(JSON.stringify(features.geometry.type));
        //console.log(JSON.stringify(features.properties.mode));
        //console.log(id);

        //Koordinat Polygon
        const pointcoord = features.geometry.coordinates;
        const typeshape = features.geometry.type;
        //console.log(typeshape);
        refdeselect.current = typeshape;

        const popspoly = `<div style="max-width: 300px"><div class="kotak" style="background-color:${colorvalue}"></div><span class="text-center">Warna</span><br><div class="form-check" id="formcheck"><label htmlFor="chexbox"><input class="form-check-input" type="checkbox" value="" id="" autofocus:none/>&nbsp &nbsp &nbsp Stroke/Outline</label></div><span class="text-wrap">Klik tombol Simpan untuk menyimpan...!</span><br><br><div class="text-end"><button type="button" class="btn btn-secondary btn-sm">Simpan</button></div></div>`;

        const popsline = `<div style="max-width: 300px"><div class="kotak" style="background-color:${colorvalue}"></div><span class="text-center">Warna</span><br><span class="text-wrap">Klik tombol Simpan untuk menyimpan...!</span> <br> <br><div class="text-end"><button type="button" class="btn btn-secondary btn-sm">Simpan</button></div></div>`;

        const popspoint = `<div style="max-width: 300px"><div class="kotak" style="background-color:${colorvalue}"></div><span class="text-center">Warna</span><br><span class="text-wrap">Klik tombol Simpan untuk menyimpan...!</span> <br> <br><div class="text-end"><button type="button" class="btn btn-secondary btn-sm">Simpan</button></div></div>`;

        const geojson = features;
        //fungsi popup di tengah polygon
        function getFeatureCenter(geojson) {
          //console.log(geojson);
          let center = [];
          let latitude = 0;
          let longitude = 0;
          let height = 0;
          let coordinates = [];

          geojson.geometry.coordinates.forEach(function (c) {
            let dupe = [];
            if (geojson.geometry.type === "MultiPolygon") dupe.push(...c[0]);
            //deep clone to avoid modifying the original array
            else dupe.push(...c); //deep clone to avoid modifying the original array
            dupe.splice(-1, 1); //features in mapbox repeat the first coordinates at the end. We remove it.
            coordinates = coordinates.concat(dupe);
          });
          if (geojson.geometry.type === "Point") {
            center = coordinates[0];
          } else if (geojson.geometry.type === "LineString") {
            //console.log(JSON.stringify(geojson.geometry.coordinates));
            const linecoordinate = geojson.geometry.coordinates;
            const lastcoordinate = linecoordinate[linecoordinate.length - 1];
            //console.log(JSON.stringify(lastcoordinate));
            center = lastcoordinate;
          } else {
            coordinates.forEach(function (c) {
              latitude += c[0];
              longitude += c[1];
            });
            center = [
              latitude / coordinates.length,
              longitude / coordinates.length
            ];
          }

          return center;
        }

        if (typeshape == "Polygon") {
          popup_poly
            .setLngLat(getFeatureCenter(geojson))
            .setHTML(popspoly)
            .addTo(map);

          currentPopup.push(popup_poly);
          // remove popups
          if (currentPopup !== null) {
            for (var i = currentPopup.length - 2; i >= 0; i--) {
              currentPopup[i].remove();
            }
          }
        } else if (typeshape == "LineString") {
          popup_poly
            .setLngLat(getFeatureCenter(geojson))
            .setHTML(popsline)
            .addTo(map);

          currentPopup.push(popup_poly);
          // remove markers
          if (currentPopup !== null) {
            for (var i = currentPopup.length - 2; i >= 0; i--) {
              currentPopup[i].remove();
            }
          }
        } else if (typeshape == "Point") {
          popup_poly.setLngLat(pointcoord).setHTML(popspoint).addTo(map);
        }
        /*  popup_poly
          .setLngLat(coord3)
          .setHTML(`<div>teesssssssssssssssssssss</div>`)
          .addTo(map); */

        drawInstance.on("deselect", (id) => {
          if (refdeselect.current == "Polygon") {
            popup_poly.addTo(map);

            currentPopup.push(popup_poly);
            // remove popups
            if (currentPopup !== null) {
              for (var i = currentPopup.length - 2; i >= 0; i--) {
                currentPopup[i].remove();
              }
            }
          } else if (refdeselect.current == "LineString") {
            popup_poly.addTo(map);

            currentPopup.push(popup_poly);
            // remove popups
            if (currentPopup !== null) {
              for (var i = currentPopup.length - 2; i >= 0; i--) {
                currentPopup[i].remove();
              }
            }
          } else if (refdeselect.current == "Point") {
            popup_poly.addTo(map);

            currentPopup.push(popup_poly);
            // remove popups
            if (currentPopup !== null) {
              for (var i = currentPopup.length - 2; i >= 0; i--) {
                currentPopup[i].remove();
              }
            }
          }
        });
      });
    }

    setMapController(createMapLibreGlMapController(map, maplibregl));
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
          {/*  <div id="stars"></div>
          <div id="stars2"></div>
          <div id="stars3"></div> */}

          <div className="d-flex filter-dgn-list-kanan">
            <div className="dropdown me-3 mt-1">
              <Link
                to="#"
                className="map-style-color"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
                data-bs-auto-close="outside"
                style={{
                  backgroundColor: `${backgroundStyle(
                    JSON.stringify(color.r),
                    JSON.stringify(color.g),
                    JSON.stringify(color.b),
                    JSON.stringify(color.a) == "null"
                      ? 0.5
                      : JSON.stringify(color.a)
                  )}`
                }}
              ></Link>
              <ul className="dropdown-menu dropdown-menu-sm-end p-1 ">
                <RgbaColorPicker color={color} onChange={setColor} />
                <input
                  type="hidden"
                  id="cdoxr"
                  value={JSON.stringify(color.r) || ""}
                  readOnly
                />
                <input
                  type="hidden"
                  id="cdoxg"
                  value={JSON.stringify(color.g) || ""}
                  readOnly
                />
                <input
                  type="hidden"
                  id="cdoxb"
                  value={JSON.stringify(color.b) || ""}
                  readOnly
                />
                <input
                  type="hidden"
                  id="cdoxa"
                  value={JSON.stringify(color.a) || ""}
                  readOnly
                />
                <div className="value text-center">
                  {" "}
                  {RGBToHex(
                    JSON.stringify(color.r),
                    JSON.stringify(color.g),
                    JSON.stringify(color.b)
                  )}{" "}
                  &nbsp; &nbsp; &nbsp; {JSON.stringify(color.a)}
                </div>
                {/*  <div className="value">{JSON.stringify(color)}</div> */}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
