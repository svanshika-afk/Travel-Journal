import React from "react";
import "./styles.css";

const entries = [
  {
    country: "JAPAN",
    title: "Mount Fuji",
    dates: "12 Jan, 2021 - 24 Jan, 2021",
    desc:
      "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.",
    img: "https://scrimba.com/links/travel-journal-japan-image-url",
  },
  {
    country: "AUSTRALIA",
    title: "Sydney Opera House",
    dates: "27 May, 2021 - 8 Jun, 2021",
    desc:
      "The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings.",
    img: "https://scrimba.com/links/travel-journal-australia-image-url",
  },
  {
    country: "NORWAY",
    title: "Geirangerfjord",
    dates: "01 Oct, 2021 - 18 Nov, 2021",
    desc:
      "The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway. It is located entirely in the Stranda Municipality.",
    img: "https://scrimba.com/links/travel-journal-norway-image-url",
  },
];

function Entry({ e }) {
  return (
    <div className="entry">
      <img className="entry-img" src={e.img} alt={e.title} />
      <div className="entry-right">
        <div className="entry-meta">
          <span className="pin">📍</span>
          <span className="country">{e.country}</span>
          <a
            href="#"
            className="maps"
            onClick={(ev) => {
              ev.preventDefault();
              alert("View on Google Maps (demo)");
            }}
          >
            View on Google Maps
          </a>
        </div>

        <h2 className="title">{e.title}</h2>
        <div className="dates">{e.dates}</div>
        <p className="desc">{e.desc}</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="page">
      <div className="card">
        <header className="card-header">
          <div className="logo">🌍 my travel journal.</div>
        </header>

        <div className="card-body">
          {entries.map((e, i) => (
            <React.Fragment key={i}>
              <Entry e={e} />
              {i !== entries.length - 1 && <hr className="divider" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
