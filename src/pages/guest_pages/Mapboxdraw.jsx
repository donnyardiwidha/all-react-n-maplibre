/** @format */
import { useRef, useEffect, useState, useReducer } from "react";
import { Link } from "react-router-dom";
//Sweetalert 2
import Swal from "sweetalert2";
//MapLibre
import maplibregl from "maplibre-gl";
import { createMapLibreGlMapController } from "@maptiler/geocoding-control/maplibregl-controller";
import "@maptiler/geocoding-control/style.css";
import "maplibre-gl/dist/maplibre-gl.css";
import "./map.css";
//color picker
import { HexColorPicker } from "react-colorful";
import "./color.css";
//mapbox gl
import MapboxDraw from "@mapbox/mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
//mapbox gl draw geodesic
import * as MapboxDrawGeodesic from "mapbox-gl-draw-geodesic";

import DrawRectangle from "mapbox-gl-draw-rectangle-mode";

import circleToPolygon from "circle-to-polygon";

export default function DrawMarkerGreenProtected() {
  //map
  const mapContainer = useRef(null);
  const [mapController, setMapController] = useState();
  const lng = 139.753;
  const lat = 35.6844;
  const zoom = 14;
  const API_KEY = "LMZMNg6XU2ZIKwP4erAG";

  const simpanlayer = useRef("");
  const inputElement = useRef();

  const [color, setColor] = useState("#b32aa9");
  //new draw bar Ori
  class extendDrawBar {
    constructor(opt) {
      let ctrl = this;
      ctrl.draw = opt.draw;
      ctrl.buttons = opt.buttons || [];
      ctrl.onAddOrig = opt.draw.onAdd;
      ctrl.onRemoveOrig = opt.draw.onRemove;
    }
    onAdd(map) {
      let ctrl = this;
      ctrl.map = map;
      ctrl.elContainer = ctrl.onAddOrig(map);
      ctrl.buttons.forEach((b) => {
        ctrl.addButton(b);
      });
      return ctrl.elContainer;
    }
    onRemove(map) {
      ctrl.buttons.forEach((b) => {
        ctrl.removeButton(b);
      });
      ctrl.onRemoveOrig(map);
    }
    addButton(opt) {
      let ctrl = this;
      var elButton = document.createElement("button");
      elButton.className = "mapbox-gl-draw_ctrl-draw-btn";
      elButton.id = "";
      elButton.value = "";
      if (opt.classes instanceof Array) {
        opt.classes.forEach((c) => {
          elButton.classList.add(c);
        });
      }
      if (opt.ids instanceof Array) {
        opt.ids.forEach((id) => {
          elButton.setAttribute("id", id);
        });
      }
      if (opt.values instanceof Array) {
        opt.values.forEach((d) => {
          elButton.setAttribute("value", d);
        });
      }
      if (opt.content) {
        if (opt.content instanceof Element) {
          elButton.appendChild(opt.content);
        } else {
          elButton.innerHTML = opt.content;
        }
      }
      elButton.addEventListener(opt.on, opt.action);
      ctrl.elContainer.appendChild(elButton);
      opt.elButton = elButton;
    }
    removeButton(opt) {
      opt.elButton.removeEventListener(opt.on, opt.action);
      opt.elButton.remove();
    }
  }
  //modes mapboxgl draw geodesic
  var modes = MapboxDraw.modes;
  modes = MapboxDrawGeodesic.enable(modes);
  //Rectangle
  modes.draw_rectangle = DrawRectangle;

  //Maplibre
  useEffect(() => {
    var map;
    const basemapEnum = "streets";
    //fly start
    const start = [119.30114614224703, 0.2927924741131136];
    //gozoom
    //let zoomstart = 1.5486033464641806;
    let zoomstart = 4;
    map = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/${basemapEnum}/style.json?key=${API_KEY}`,
      center: start,
      zoom: zoomstart,
      maxPitch: 85,
      marker: true,
      attributionControl: false
    });
    // Set projection to globe
    /*  map.on("style.load", () => {
      map.setProjection({
        type: "globe"
      });
    }); */
    //map.addControl(new maplibregl.AttributionControl(), "top-left");
    //cursor crosshair
    map.getCanvas().style.cursor = "crosshair";
    //map.getCanvas().style.cursor = "unset";
    //navigation
    map.addControl(new maplibregl.NavigationControl(), "top-right");
    setMapController(createMapLibreGlMapController(map, maplibregl));
    //scale control
    map.addControl(new maplibregl.ScaleControl(), "bottom-right");
    //globe control
    //map.addControl(new maplibregl.GlobeControl(), "bottom-right");
    //mapbox draw
    var draw = new MapboxDraw({
      // this is used to allow for custom properties for styling
      // it appends the word "user_" to the property
      userProperties: true,
      modes,
      controls: {
        combine_features: false,
        uncombine_features: false,
        point: false
      },
      styles: [
        // default themes provided by MB Draw
        // default themes provided by MB Draw
        // default themes provided by MB Draw
        // default themes provided by MB Draw

        {
          id: "gl-draw-polygon-fill-inactive",
          type: "fill",
          filter: [
            "all",
            ["==", "active", "false"],
            ["==", "$type", "Polygon"],
            ["!=", "mode", "static"]
          ],
          paint: {
            "fill-color": "#3bb2d0",
            "fill-outline-color": "#3bb2d0",
            "fill-opacity": 0.3
          }
        },
        {
          id: "gl-draw-polygon-fill-active",
          type: "fill",
          filter: ["all", ["==", "active", "true"], ["==", "$type", "Polygon"]],
          paint: {
            "fill-color": "#fbb03b",
            "fill-outline-color": "rgba(0, 0, 0, 0)",
            "fill-opacity": 0.3
          }
        },
        {
          id: "gl-draw-polygon-midpoint",
          type: "circle",
          filter: ["all", ["==", "$type", "Point"], ["==", "meta", "midpoint"]],
          paint: {
            "circle-radius": 3,
            "circle-color": "#fbb03b"
          }
        },
        {
          id: "gl-draw-polygon-stroke-inactive",
          type: "line",
          filter: [
            "all",
            ["==", "active", "false"],
            ["==", "$type", "Polygon"],
            ["!=", "mode", "static"]
          ],
          layout: {
            "line-cap": "round",
            "line-join": "round"
          },
          paint: {
            "line-color": "rgba(0, 0, 0, 0)",
            "line-width": 2
          }
        },
        {
          id: "gl-draw-polygon-stroke-active",
          type: "line",
          filter: ["all", ["==", "active", "true"], ["==", "$type", "Polygon"]],
          layout: {
            "line-cap": "round",
            "line-join": "round"
          },
          paint: {
            "line-color": "rgba(0, 0, 0, 0)",
            "line-dasharray": [0.2, 2],
            "line-width": 2
          }
        },
        {
          id: "gl-draw-line-inactive",
          type: "line",
          filter: [
            "all",
            ["==", "active", "false"],
            ["==", "$type", "LineString"],
            ["!=", "mode", "static"]
          ],
          layout: {
            "line-cap": "round",
            "line-join": "round"
          },
          paint: {
            "line-color": "#3bb2d0",
            "line-width": 2
          }
        },
        {
          id: "gl-draw-line-active",
          type: "line",
          filter: [
            "all",
            ["==", "$type", "LineString"],
            ["==", "active", "true"]
          ],
          layout: {
            "line-cap": "round",
            "line-join": "round"
          },
          paint: {
            "line-color": "#fbb03b",
            "line-dasharray": [0.2, 2],
            "line-width": 2
          }
        },
        {
          id: "gl-draw-polygon-and-line-vertex-stroke-inactive",
          type: "circle",
          filter: [
            "all",
            ["==", "meta", "vertex"],
            ["==", "$type", "Point"],
            ["!=", "mode", "static"]
          ],
          paint: {
            "circle-radius": 5,
            "circle-color": "#fff"
          }
        },
        {
          id: "gl-draw-polygon-and-line-vertex-inactive",
          type: "circle",
          filter: [
            "all",
            ["==", "meta", "vertex"],
            ["==", "$type", "Point"],
            ["!=", "mode", "static"]
          ],
          paint: {
            "circle-radius": 3,
            "circle-color": "#fbb03b"
          }
        },
        {
          id: "gl-draw-point-point-stroke-inactive",
          type: "circle",
          filter: [
            "all",
            ["==", "active", "false"],
            ["==", "$type", "Point"],
            ["==", "meta", "feature"],
            ["!=", "mode", "static"]
          ],
          paint: {
            "circle-radius": 5,
            "circle-opacity": 1,
            "circle-color": "#fff"
          }
        },
        {
          id: "gl-draw-point-inactive",
          type: "circle",
          filter: [
            "all",
            ["==", "active", "false"],
            ["==", "$type", "Point"],
            ["==", "meta", "feature"],
            ["!=", "mode", "static"]
          ],
          paint: {
            "circle-radius": 3,
            "circle-color": "#3bb2d0"
          }
        },
        {
          id: "gl-draw-point-stroke-active",
          type: "circle",
          filter: [
            "all",
            ["==", "$type", "Point"],
            ["==", "active", "true"],
            ["!=", "meta", "midpoint"]
          ],
          paint: {
            "circle-radius": 7,
            "circle-color": "#fff"
          }
        },
        {
          id: "gl-draw-point-active",
          type: "circle",
          filter: [
            "all",
            ["==", "$type", "Point"],
            ["!=", "meta", "midpoint"],
            ["==", "active", "true"]
          ],
          paint: {
            "circle-radius": 5,
            "circle-color": "#fbb03b"
          }
        },
        {
          id: "gl-draw-polygon-fill-static",
          type: "fill",
          filter: ["all", ["==", "mode", "static"], ["==", "$type", "Polygon"]],
          paint: {
            "fill-color": "#404040",
            "fill-outline-color": "#404040",
            "fill-opacity": 0.3
          }
        },
        {
          id: "gl-draw-polygon-stroke-static",
          type: "line",
          filter: ["all", ["==", "mode", "static"], ["==", "$type", "Polygon"]],
          layout: {
            "line-cap": "round",
            "line-join": "round"
          },
          paint: {
            "line-color": "#404040",
            "line-width": 2
          }
        },
        {
          id: "gl-draw-line-static",
          type: "line",
          filter: [
            "all",
            ["==", "mode", "static"],
            ["==", "$type", "LineString"]
          ],
          layout: {
            "line-cap": "round",
            "line-join": "round"
          },
          paint: {
            "line-color": "#404040",
            "line-width": 2
          }
        },
        {
          id: "gl-draw-point-static",
          type: "circle",
          filter: ["all", ["==", "mode", "static"], ["==", "$type", "Point"]],
          paint: {
            "circle-radius": 5,
            "circle-color": "#404040"
          }
        },

        // end default themes provided by MB Draw
        // end default themes provided by MB Draw
        // end default themes provided by MB Draw
        // end default themes provided by MB Draw

        // new styles for toggling colors
        // new styles for toggling colors
        // new styles for toggling colors
        // new styles for toggling colors

        {
          id: "gl-draw-polygon-color-picker",
          type: "fill",
          filter: [
            "all",
            ["==", "$type", "Polygon"],
            ["has", "user_portColor"]
          ],
          paint: {
            "fill-color": ["get", "user_portColor"],
            "fill-outline-color": ["get", "user_portColor"],
            "fill-opacity": 0.3
          }
        },
        {
          id: "gl-draw-line-color-picker",
          type: "line",
          filter: [
            "all",
            ["==", "$type", "LineString"],
            ["has", "user_portColor"]
          ],
          paint: {
            "line-color": ["get", "user_portColor"],
            "line-width": 2
          }
        },
        {
          id: "gl-draw-point-color-picker",
          type: "circle",
          filter: ["all", ["==", "$type", "Point"], ["has", "user_portColor"]],
          paint: {
            "circle-radius": 3,
            "circle-color": ["get", "user_portColor"]
          }
        }
      ]
    });

    //Fungsi Circle, membuat lingkaran dengan drag_circle
    const makecircle = () => {
      draw.changeMode("draw_circle");
    };

    /* const makerectangle = () => {
      draw.changeMode("draw_rectangle");
      console.log("rectangle");
    }; */

    //custom draw
    var drawBar = new extendDrawBar({
      draw: draw,
      buttons: [
        {
          on: "click",
          action: makecircle,
          classes: [],
          ids: ["doxx3"],
          content:
            "<span style='font-size:12px;color:black;font-weight: bold'>&#9711</span>"
        }
        /* {
          on: "click",
          action: makerectangle,
          classes: [],
          ids: ["doxx4"],
          content:
            "<span style='font-size:15px;color:black;font-weight: bold'>&#128911</span>"
        } */
      ]
    });
    map.addControl(drawBar, "top-right");

    //fix conytrols style
    const drawControls = document.querySelectorAll(
      ".mapboxgl-ctrl-group.mapboxgl-ctrl"
    );
    drawControls.forEach((elem) => {
      elem.classList.add("maplibregl-ctrl", "maplibregl-ctrl-group");
    });

    var drawFeatureID = "";

    const pops = new maplibregl.Popup({ closeOnClick: true });

    var setDrawFeature = function (e) {
      const colorvalue = document.getElementById("cdox").value;

      //console.log(insideuseeffect.current);
      //console.log(e.features[0].type);
      //console.log(e.features.length);
      //console.log(typeof draw);

      if (e.features.length && e.features[0].type === "Feature") {
        var feat = e.features[0];
        drawFeatureID = feat.id;

        if (drawFeatureID !== "" && typeof draw === "object") {
          draw.setFeatureProperty(drawFeatureID, "portColor", colorvalue);
          var feat = draw.get(drawFeatureID);
          draw.add(feat);
        }
      }
      simpanlayer.current = draw.getAll();
      //console.log(JSON.stringify(simpanlayer.current));

      const geojson = e.features[0];

      const popspoly = `<div style="max-width: 300px"><div class="kotak" style="background-color:${colorvalue}"></div><span class="text-center">Warna</span><br><div class="form-check" id="formcheck"><label htmlFor="chexbox"><input class="form-check-input" type="checkbox" value="" id="" autofocus:none/>&nbsp &nbsp &nbsp Stroke/Outline</label></div><span class="text-wrap">Klik tombol Simpan untuk menyimpan...!</span><br><br><div class="text-end"><button type="button" class="btn btn-secondary btn-sm">Simpan</button></div></div>`;

      const popsline = `<div style="max-width: 300px"><div class="kotak" style="background-color:${colorvalue}"></div><span class="text-center">Warna</span><br><span class="text-wrap">Klik tombol Simpan untuk menyimpan...!</span> <br> <br><div class="text-end"><button type="button" class="btn btn-secondary btn-sm">Simpan</button></div></div>`;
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

      if (geojson.geometry.type === "Polygon") {
        pops.setLngLat(getFeatureCenter(geojson)).setHTML(popspoly).addTo(map);
      } else if (geojson.geometry.type === "LineString") {
        pops.setLngLat(getFeatureCenter(geojson)).setHTML(popsline).addTo(map);
      }
    };

    map.on("draw.selectionchange", setDrawFeature);
    map.on("draw.delete", () => {
      pops.remove();
    });
  }, [API_KEY, lng, lat, zoom]);

  return (
    <>
      <div className="mt-0">
        <div className="map-wrap ">
          <div ref={mapContainer} className="map" loading="lazy" />

          {/*  <div>{color}</div> */}
          <input
            type="hidden"
            id="cdox"
            value={color}
            ref={inputElement}
            /*  onChange={colorpic()} */
            readOnly
          />

          <div className="d-flex filter-dgn-list-kanan">
            <div className="dropdown me-3 mt-1">
              <Link
                to="#"
                className="map-style-color"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
                data-bs-auto-close="outside"
                style={{ backgroundColor: color }}
                //onClick={() => setClick(false)}
              ></Link>
              <ul className="dropdown-menu dropdown-menu-sm-end p-1 ">
                <HexColorPicker color={color} onChange={setColor} />
                <div>{color}</div>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
