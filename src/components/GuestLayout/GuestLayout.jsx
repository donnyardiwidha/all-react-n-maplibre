import React from "react";
import { Outlet, Link, Navigate, useLocation, NavLink } from "react-router-dom";
import "./sidebar.css";

export default function GuestLayout() {
  const getActiveStyle = ({ isActive }) => {
    return isActive ? "nav-link active" : "nav-link";
  };

  const getActiveStyleDropDown = ({ isActive }) => {
    return isActive ? "dropdown-item active" : "dropdown-item";
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Offcanvas dark navbar
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasDarkNavbar"
            aria-controls="offcanvasDarkNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="offcanvas offcanvas-end text-bg-dark"
            tabIndex="-1"
            id="offcanvasDarkNavbar"
            aria-labelledby="offcanvasDarkNavbarLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasDarkNavbarLabel">
                Dark offcanvas
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                <li className="nav-item">
                  <NavLink
                    className={getActiveStyle}
                    aria-current="page"
                    to={"/"}
                  >
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={getActiveStyle}
                    aria-current="page"
                    to={"/stadiamap"}
                  >
                    Stadiamap
                  </NavLink>
                </li>
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    All Files
                  </a>
                  <ul className="dropdown-menu dropdown-menu-dark">
                    <li>
                      <NavLink
                        className={getActiveStyleDropDown}
                        aria-current="page"
                        to={"/terradraw"}
                      >
                        Terradraw
                      </NavLink>
                    </li>

                    <li>
                      <NavLink
                        className={getActiveStyleDropDown}
                        aria-current="page"
                        to={"/mapboxdraw"}
                      >
                        Mapbox Draw
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        className={getActiveStyleDropDown}
                        aria-current="page"
                        to={"/terradrawcoloris"}
                      >
                        Terradraw Coloris
                      </NavLink>
                    </li>

                    <li>
                      <NavLink
                        className={getActiveStyleDropDown}
                        aria-current="page"
                        to={"/dfog"}
                      >
                        3D Fog
                      </NavLink>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        Another action
                      </a>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        Something else here
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
              <form className="d-flex mt-3" role="search">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button className="btn btn-success" type="submit">
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}
