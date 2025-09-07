import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import maplibregl from "maplibre-gl";
import { createMapLibreGlMapController } from "@maptiler/geocoding-control/maplibregl-controller";
import "@maptiler/geocoding-control/style.css";
import "maplibre-gl/dist/maplibre-gl.css";
import "./map.css";
//import image map style
import Streets from "./stylemap/street.jpg";
import Ocean from "./stylemap/ocean.jpg";
import Satellite from "./stylemap/satellite.jpg";
import Topo from "./stylemap/topo.jpg";
import Openstreetmap from "./stylemap/openstreetmap.jpg";
import Outdoor from "./stylemap/outdoor.jpg";

//bootstrap icon
import { Stack } from "react-bootstrap-icons";

export default function Dfog() {
  const mapContainer = useRef(null);
  const [mapController, setMapController] = useState();
  const lng = 139.753;
  const lat = 35.6844;
  const zoom = 14;
  const API_KEY = "LMZMNg6XU2ZIKwP4erAG";

  //mapstyle useState
  const [streets, setStreets] = useState("dropdown-item basemaps active");
  const [ocean, setOcean] = useState("dropdown-item basemaps");
  const [satellite, setSatellite] = useState(
    "dropdown-item basemaps sort-hijau-mapstyle-click "
  );
  const [topo, setTopo] = useState("dropdown-item basemaps");
  const [openstreetmap, setOpenstreetmap] = useState("dropdown-item basemaps");
  const [outdoor, setOutdoor] = useState("dropdown-item basemaps");

  const basemapEnumRef = useRef("streets");

  const currentZoomRef = useRef(1.5486033464641806);

  const mapProjectionRef = useRef();

  const searchmarkerRef = useRef();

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
      //style: `https://api.maptiler.com/maps/${basemapEnum}/style.json?key=${API_KEY}`,
      center: start,
      zoom: zoomstart,
      maxPitch: 85,
      marker: true,
      attributionControl: false
    });

    map.setStyle(
      `https://api.maptiler.com/maps/${basemapEnum}/style.json?key=${API_KEY}`,
      {
        transformStyle: (previousStyle, nextStyle) => {
          nextStyle.projection = { type: "globe" };
          nextStyle.sources = {
            ...nextStyle.sources,
            terrainSource: {
              type: "raster-dem",
              url: `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${API_KEY}`,
              tileSize: 256
            },
            hillshadeSource: {
              type: "raster-dem",
              url: `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${API_KEY}`,
              tileSize: 256
            }
          };
          nextStyle.terrain = {
            source: "terrainSource",
            exaggeration: 1
          };

          nextStyle.sky = {
            "atmosphere-blend": [
              "interpolate",
              ["linear"],
              ["zoom"],
              0,
              1,
              2,
              0
            ]
          };

          nextStyle.layers.push({
            id: "hills",
            type: "hillshade",
            source: "hillshadeSource",
            layout: { visibility: "visible" },
            paint: { "hillshade-shadow-color": "#473B24" }
          });

          return nextStyle;
        }
      }
    );

    //Saat zoom
    map.on("zoomend", () => {
      currentZoomRef.current = map.getZoom();
    });

    //change map
    const baseUrl = "https://api.maptiler.com/maps";
    const url = (style) => `${baseUrl}/${style}/style.json?key=${API_KEY}`;
    //
    const setBasemap = (style) => {
      // Instantiate the given basemap layer.
      map.setStyle(url(style), {
        transformStyle: (previousStyle, nextStyle) => {
          nextStyle.projection = { type: "globe" };
          nextStyle.sources = {
            ...nextStyle.sources,
            terrainSource: {
              type: "raster-dem",
              url: `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${API_KEY}`,
              tileSize: 256
            },
            hillshadeSource: {
              type: "raster-dem",
              url: `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${API_KEY}`,
              tileSize: 256
            }
          };
          nextStyle.terrain = {
            source: "terrainSource",
            exaggeration: 1
          };

          nextStyle.sky = {
            "atmosphere-blend": [
              "interpolate",
              ["linear"],
              ["zoom"],
              0,
              1,
              2,
              0
            ]
          };

          nextStyle.layers.push({
            id: "hills",
            type: "hillshade",
            source: "hillshadeSource",
            layout: { visibility: "visible" },
            paint: { "hillshade-shadow-color": "#473B24" }
          });

          return nextStyle;
        }
      });
    };

    setBasemap(basemapEnumRef.current);

    const basemapsSelectElement = document.querySelectorAll(".basemaps");

    for (let i = 0; i < basemapsSelectElement.length; i++) {
      const tombol = basemapsSelectElement[i];

      tombol.addEventListener("click", (e) => {
        const value_basemaps = basemapsSelectElement[i].getAttribute("value");
        basemapEnumRef.current = value_basemaps;
        setBasemap(basemapEnumRef.current);

        //active class pada map style
        if (basemapEnumRef.current == "streets") {
          setStreets("dropdown-item basemaps sort-hijau-mapstyle-click active");
          setOcean("dropdown-item basemaps");
          setSatellite("dropdown-item basemaps");
          setTopo("dropdown-item basemaps");
          setOpenstreetmap("dropdown-item basemaps");
          setOutdoor("dropdown-item basemaps");
          mapProjectionRef.current = map.getProjection();
          //console.log(mapProjectionRef);
          if (mapProjectionRef.current.type == "globe") {
            //console.log(currentZoom);
            if (currentZoomRef.current >= 3.5) {
              map.setProjection({
                type: "mercator"
              });
            } else if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            }
          } else if (mapProjectionRef.current.type == "mercator") {
            //console.log(currentZoomRef.current);
            if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            } else if (currentZoomRef.current >= 0.54) {
              map.setProjection({
                type: "mercator"
              });
            }
          }
        } else if (basemapEnumRef.current == "ocean") {
          setStreets("dropdown-item basemaps ");
          setOcean("dropdown-item basemaps sort-hijau-mapstyle-click active");
          setSatellite("dropdown-item basemaps");
          setTopo("dropdown-item basemaps");
          setOpenstreetmap("dropdown-item basemaps");
          setOutdoor("dropdown-item basemaps");
          mapProjectionRef.current = map.getProjection();
          //console.log(mapProjectionRef);
          if (mapProjectionRef.current.type == "globe") {
            //console.log(currentZoom);
            if (currentZoomRef.current >= 3.5) {
              map.setProjection({
                type: "mercator"
              });
            } else if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            }
          } else if (mapProjectionRef.current.type == "mercator") {
            //console.log(currentZoomRef.current);
            if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            } else if (currentZoomRef.current >= 0.54) {
              map.setProjection({
                type: "mercator"
              });
            }
          }
        } else if (basemapEnumRef.current == "satellite") {
          setStreets("dropdown-item basemaps ");
          setOcean("dropdown-item basemaps");
          setSatellite(
            "dropdown-item basemaps sort-hijau-mapstyle-click active"
          );
          setTopo("dropdown-item basemaps");
          setOpenstreetmap("dropdown-item basemaps");
          setOutdoor("dropdown-item basemaps");
          mapProjectionRef.current = map.getProjection();
          //console.log(mapProjectionRef);
          if (mapProjectionRef.current.type == "globe") {
            //console.log(currentZoom);
            if (currentZoomRef.current >= 3.5) {
              map.setProjection({
                type: "mercator"
              });
            } else if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            }
          } else if (mapProjectionRef.current.type == "mercator") {
            //console.log(currentZoomRef.current);
            if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            } else if (currentZoomRef.current >= 0.54) {
              map.setProjection({
                type: "mercator"
              });
            }
          }
        } else if (basemapEnumRef.current == "topo-v2") {
          setStreets("dropdown-item basemaps ");
          setOcean("dropdown-item basemaps");
          setSatellite("dropdown-item basemaps");
          setTopo("dropdown-item basemaps sort-hijau-mapstyle-click active");
          setOpenstreetmap("dropdown-item basemaps");
          setOutdoor("dropdown-item basemaps");
          mapProjectionRef.current = map.getProjection();
          //console.log(mapProjectionRef);
          if (mapProjectionRef.current.type == "globe") {
            //console.log(currentZoom);
            if (currentZoomRef.current >= 3.5) {
              map.setProjection({
                type: "mercator"
              });
            } else if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            }
          } else if (mapProjectionRef.current.type == "mercator") {
            //console.log(currentZoomRef.current);
            if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            } else if (currentZoomRef.current >= 0.54) {
              map.setProjection({
                type: "mercator"
              });
            }
          }
        } else if (basemapEnumRef.current == "openstreetmap") {
          setStreets("dropdown-item basemaps ");
          setOcean("dropdown-item basemaps");
          setSatellite("dropdown-item basemaps");
          setTopo("dropdown-item basemaps");
          setOpenstreetmap(
            "dropdown-item basemaps sort-hijau-mapstyle-click active"
          );
          setOutdoor("dropdown-item basemaps");
          mapProjectionRef.current = map.getProjection();
          //console.log(mapProjectionRef);
          if (mapProjectionRef.current.type == "globe") {
            //console.log(currentZoom);
            if (currentZoomRef.current >= 3.5) {
              map.setProjection({
                type: "mercator"
              });
            } else if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            }
          } else if (mapProjectionRef.current.type == "mercator") {
            //console.log(currentZoomRef.current);
            if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            } else if (currentZoomRef.current >= 0.54) {
              map.setProjection({
                type: "mercator"
              });
            }
          }
        } else if (basemapEnumRef.current == "outdoor-v2") {
          setStreets("dropdown-item basemaps ");
          setOcean("dropdown-item basemaps");
          setSatellite("dropdown-item basemaps");
          setTopo("dropdown-item basemaps");
          setOpenstreetmap("dropdown-item basemaps");
          setOutdoor("dropdown-item basemaps sort-hijau-mapstyle-click active");
          mapProjectionRef.current = map.getProjection();
          //console.log(mapProjectionRef);
          if (mapProjectionRef.current.type == "globe") {
            //console.log(currentZoom);
            if (currentZoomRef.current >= 3.5) {
              map.setProjection({
                type: "mercator"
              });
            } else if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            }
          } else if (mapProjectionRef.current.type == "mercator") {
            console.log(currentZoomRef.current);
            if (currentZoomRef.current < 3.5) {
              map.setProjection({
                type: "globe"
              });
            } else if (currentZoomRef.current >= 0.54) {
              map.setProjection({
                type: "mercator"
              });
            }
          }
        }
      });
    }

    /*  map.on("click", () => {
      console.log("Map clicked");
      oneMarker.remove();
    }); */

    //ini untuk control globe
    /*   map.on("style.load", () => {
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

    setMapController(createMapLibreGlMapController(map, maplibregl));
    //navigation control
    map.addControl(
      new maplibregl.NavigationControl({
        visualizePitch: true
      }),
      "top-right"
    );
    //scale control
    map.addControl(new maplibregl.ScaleControl(), "bottom-right");
    //globe control
    map.addControl(new maplibregl.GlobeControl(), "bottom-right");
    //terrain control
    /*  map.addControl(
      new maplibregl.TerrainControl({
        source: "terrainSource"
      })
    ); */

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
          <div className="d-flex">
            <div className="dropdown me-3 mt-1">
              <Link
                to="#"
                className="map-style-select"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
                data-bs-auto-close="outside"
                //onClick={() => setClick(false)}
              >
                <Stack size={20} className="lonceng" />
              </Link>
              <ul className="dropdown-menu dropdown-menu-sm-end ">
                <div className="custom-select">
                  <div className="text-center fw-bolder mb-2">
                    Pilih Map Style
                  </div>
                  <li>
                    <Link
                      to=""
                      className={streets}
                      type="button"
                      key="streets"
                      value="streets"
                    >
                      <img src={Streets} width={40} height={30} />
                      &nbsp;&nbsp;Streets
                    </Link>
                    <Link
                      to=""
                      className={ocean}
                      type="button"
                      key="ocean"
                      value="ocean"
                    >
                      {" "}
                      <img src={Ocean} width={40} height={30} />
                      &nbsp;&nbsp;Ocean
                    </Link>
                    <Link
                      to=""
                      className={satellite}
                      type="button"
                      key="satellite"
                      value="satellite"
                    >
                      <img src={Satellite} width={40} height={30} />
                      &nbsp;&nbsp;Satellite
                    </Link>
                    <Link
                      to=""
                      className={topo}
                      type="button"
                      key="topo-v2"
                      value="topo-v2"
                    >
                      <img src={Topo} width={40} height={30} />
                      &nbsp;&nbsp;Topo
                    </Link>
                    <Link
                      to=""
                      className={openstreetmap}
                      type="button"
                      key="openstreetmap"
                      value="openstreetmap"
                    >
                      <img src={Openstreetmap} width={40} height={30} />
                      &nbsp;&nbsp;Openstreetmap
                    </Link>
                    <Link
                      to=""
                      className={outdoor}
                      type="button"
                      key="outdoor-v2"
                      value="outdoor-v2"
                    >
                      <img src={Outdoor} width={40} height={30} />
                      &nbsp;&nbsp;Outdoor
                    </Link>
                  </li>
                </div>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
