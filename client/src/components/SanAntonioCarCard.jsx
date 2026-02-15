import React from "react";
import {
  FaDollarSign,
  FaExternalLinkAlt,
  FaCheck,
  FaTimes,
  FaStar,
} from "react-icons/fa";
import { TbEngine } from "react-icons/tb";
import { BsFuelPumpFill } from "react-icons/bs";
import CarIllustration from "./CarIllustration";

const SanAntonioCarCard = ({ car, expanded, onToggleExpand }) => {
  return (
    <div className="col-md-12 col-lg-6 mb-4">
      <div className="card sa-car-card h-100">
        {/* Match Score Badge */}
        <div
          className="sa-match-badge"
          style={{ backgroundColor: "blueviolet" }}
        >
          <FaStar /> {car.matchScore}% Match
        </div>

        {/* Card Header */}
        <div className="d-flex justify-content-between align-items-center p-3 pb-0">
          <p className="lead mb-0 fw-bold">{car.brand}</p>
          <span
            className="badge"
            style={{ backgroundColor: "blueviolet", color: "white" }}
          >
            {car.year}
          </span>
        </div>

        {/* Car Illustration */}
        <div className="sa-car-illustration">
          <CarIllustration
            brand={car.brand}
            bodyStyle={car.bodyStyle}
            name={car.name}
          />
        </div>

        <div className="card-body d-flex flex-column">
          <h5 className="text-center mb-2 fw-bold">{car.name}</h5>

          {/* Price + HP Row */}
          <div className="d-flex justify-content-between sa-specs-row">
            <span>
              <FaDollarSign color="blueviolet" /> {car.displayPrice}
            </span>
            <span>
              <TbEngine color="blueviolet" /> {car.horsepower}
            </span>
          </div>

          {/* Fuel + Transmission Row */}
          <div className="d-flex justify-content-between sa-specs-row my-1">
            <span>
              <BsFuelPumpFill color="blueviolet" /> {car.mpg}
            </span>
            <span>{car.transmission}</span>
          </div>

          {/* Feature Chips */}
          <div className="sa-feature-chips my-2">
            {car.features.slice(0, 5).map((feat) => (
              <span key={feat} className="sa-chip sa-chip-present">
                <FaCheck size={10} /> {feat}
              </span>
            ))}
            {car.features.length > 5 && (
              <span className="sa-chip sa-chip-present">
                +{car.features.length - 5} more
              </span>
            )}
            {car.missingFeatures.map((feat) => (
              <span key={feat} className="sa-chip sa-chip-missing">
                <FaTimes size={10} /> {feat}
              </span>
            ))}
          </div>

          {/* Why Recommended */}
          <p className="sa-why-text">{car.whyRecommended}</p>

          {/* Expand/Collapse */}
          <button
            className="btn btn-sm btn-outline-secondary w-100 mb-2"
            onClick={onToggleExpand}
          >
            {expanded ? "Show Less" : "Show Details"}
          </button>

          {expanded && (
            <div className="sa-expanded-details">
              <p>{car.description}</p>
              <h6 className="fw-bold">All Features:</h6>
              <ul>
                {car.features.map((f) => (
                  <li key={f}>
                    <FaCheck color="green" size={12} /> {f}
                  </li>
                ))}
                {car.missingFeatures.map((f) => (
                  <li key={f}>
                    <FaTimes color="red" size={12} /> {f}
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between sa-specs-row mt-2">
                <span>
                  <strong>Engine:</strong> {car.engineSize}
                </span>
                <span>
                  <strong>Body:</strong> {car.bodyStyle}
                </span>
              </div>
            </div>
          )}

          {/* External Listing Links */}
          <div className="sa-listing-links text-center mt-auto pt-2">
            <a
              href={car.listings.carscom}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm mx-1 mb-1"
              style={{ backgroundColor: "blueviolet", color: "white" }}
            >
              Cars.com <FaExternalLinkAlt size={10} />
            </a>
            <a
              href={car.listings.cargurus}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-primary mx-1 mb-1"
            >
              CarGurus <FaExternalLinkAlt size={10} />
            </a>
            <a
              href={car.listings.carfax}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-dark mx-1 mb-1"
            >
              CARFAX <FaExternalLinkAlt size={10} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SanAntonioCarCard;
