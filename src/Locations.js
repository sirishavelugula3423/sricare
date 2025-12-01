import React, { useState } from "react";
import "./Locations.css";

const LOCATIONS = [
  {
    id: 1,
    name: "SriCare Hospital - Secunderabad",
    city: "Secunderabad",
    address:
      "Alexander Rd, Kummari Guda, Shivaji Nagar, Secunderabad, Telangana 500003",
    phone: "040 4567 4567",
    whatsapp: "08065906165",
    email: "query@sricaremail.com",
    googleMapsUrl: "https://www.google.com/maps/place/Secunderabad",
  },
  {
    id: 2,
    name: "SriCare Hospital - Somajiguda",
    city: "Somajiguda",
    address: "10-1-200/1, Somajiguda, Hyderabad, Telangana 500082",
    phone: "040 2345 6789",
    whatsapp: "08912345678",
    email: "somajiguda@sricaremail.com",
    googleMapsUrl: "https://www.google.com/maps/place/Somajiguda",
  },
  {
    id: 3,
    name: "SriCare Hospital - Malakpet",
    city: "Malakpet",
    address: "Station Rd, Malakpet, Hyderabad, Telangana 500036",
    phone: "040 9876 5432",
    whatsapp: "09012345678",
    email: "malakpet@sricaremail.com",
    googleMapsUrl: "https://www.google.com/maps/place/Malakpet",
  },
  {
    id: 4,
    name: "SriCare Hospital - Hitec City",
    city: "Hitec City",
    address: "Hitech City Road, Hyderabad, Telangana 500081",
    phone: "040 1122 3344",
    whatsapp: "09123456789",
    email: "hiteccity@sricaremail.com",
    googleMapsUrl: "https://www.google.com/maps/place/Hi-Tech+City",
  },
];

export default function Locations({
  onBook = (location) =>
    alert(`Book appointment at ${location.name}`),
}) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All");

  const cities = ["All", ...new Set(LOCATIONS.map((l) => l.city))];

  const filtered = LOCATIONS.filter((loc) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      loc.name.toLowerCase().includes(q) ||
      loc.address.toLowerCase().includes(q) ||
      loc.city.toLowerCase().includes(q);
    const matchesCity = city === "All" || loc.city === city;
    return matchesQuery && matchesCity;
  });

  return (
    <div className="locations-container">
      <header className="locations-header">
        <h2>Our Locations</h2>
        <p>
          Find the nearest SriCare Hospital and book an appointment
          online or visit us.
        </p>
      </header>

      <div className="search-filter-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by hospital name, address or city"
        />
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setQuery("");
            setCity("All");
          }}
        >
          Reset
        </button>
      </div>

      <section className="locations-grid">
        {filtered.length === 0 && (
          <div className="no-results">
            No locations found — try a different search.
          </div>
        )}

        {filtered.map((loc) => (
          <article key={loc.id} className="location-card">
            <h3>{loc.name}</h3>
            <div className="city">{loc.city}</div>
            <p className="address">{loc.address}</p>

            <div className="actions">
              <a
                href={loc.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                View on Map
              </a>
              <button
                className="book-btn"
                onClick={() => onBook(loc)}
              >
                Book Appointment
              </button>
              <a href={`mailto:${loc.email}`}>Email</a>
              <a
                href={`https://wa.me/${loc.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </article>
        ))}
      </section>

      <footer className="locations-footer">
        Tip: Click “View on Map” to open Google Maps.
      </footer>
    </div>
  );
}
