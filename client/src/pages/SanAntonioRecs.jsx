import React, { useState, useEffect } from "react";
import { Checkbox, Radio } from "antd";
import {
  FaMapMarkerAlt,
  FaStar,
  FaCheck,
} from "react-icons/fa";
import { AiOutlineFilter, AiOutlineCar } from "react-icons/ai";
import {
  sanAntonioCars,
  featureFilters,
  userProfile,
} from "../data/sanAntonioRecommendations";
import SanAntonioCarCard from "../components/SanAntonioCarCard";
import "../styles/sanAntonioRecs.css";

const SanAntonioRecs = () => {
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState("matchScore");
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Derive unique brands from data
  const availableBrands = [...new Set(sanAntonioCars.map((c) => c.brand))];

  const handleFeatureToggle = (featureKey) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureKey)
        ? prev.filter((f) => f !== featureKey)
        : [...prev, featureKey]
    );
  };

  const handleBrandToggle = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedFeatures([]);
    setSelectedBrands([]);
    setSortBy("matchScore");
  };

  // Filter and sort
  const filteredCars = sanAntonioCars
    .filter((car) => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand))
        return false;
      if (selectedFeatures.length > 0) {
        return selectedFeatures.every((feat) => car.features.includes(feat));
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "priceLow":
          return a.priceRange[0] - b.priceRange[0];
        case "priceHigh":
          return b.priceRange[1] - a.priceRange[1];
        case "hp":
          return parseInt(b.horsepower) - parseInt(a.horsepower);
        default:
          return b.matchScore - a.matchScore;
      }
    });

  return (
    <>
      {/* Hero Banner */}
      <div className="sa-hero-banner">
        <div className="container text-center">
          <FaMapMarkerAlt size={30} color="blueviolet" />
          <h1 className="sa-hero-title">San Antonio Used Car Picks</h1>
          <p className="sa-hero-subtitle">
            Curated recommendations for sporty, feature-rich cars in the $
            {userProfile.budgetMin.toLocaleString()} - $
            {userProfile.budgetMax.toLocaleString()} range
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: "30px", marginBottom: "100px" }}>
        <div className="row">
          {/* Left Sidebar */}
          <div className="col-md-12 col-lg-3 mb-4">
            {/* User Preferences Card */}
            <div className="sa-profile-card mb-4">
              <h5>
                <FaStar color="blueviolet" /> Your Preferences
              </h5>
              <ul>
                {userProfile.preferences.map((pref, i) => (
                  <li key={i}>
                    <FaCheck size={12} color="green" /> {pref}
                  </li>
                ))}
              </ul>
              <p className="sa-prev-cars">
                Previously owned: {userProfile.previousCars.join(", ")}
              </p>
            </div>

            {/* Feature Filters */}
            <h6 className="fw-bold mt-4">
              <AiOutlineFilter /> Filter By Features
            </h6>
            <div className="d-flex flex-column">
              {featureFilters.map((f) => (
                <Checkbox
                  key={f.key}
                  onChange={() => handleFeatureToggle(f.key)}
                  checked={selectedFeatures.includes(f.key)}
                >
                  {f.key}
                </Checkbox>
              ))}
            </div>

            {/* Brand Filters */}
            <h6 className="fw-bold mt-4">Filter By Brand</h6>
            <div className="d-flex flex-column">
              {availableBrands.map((brand) => (
                <Checkbox
                  key={brand}
                  onChange={() => handleBrandToggle(brand)}
                  checked={selectedBrands.includes(brand)}
                >
                  {brand}
                </Checkbox>
              ))}
            </div>

            {/* Sort */}
            <h6 className="fw-bold mt-4">Sort By</h6>
            <Radio.Group
              onChange={(e) => setSortBy(e.target.value)}
              value={sortBy}
            >
              <div>
                <Radio value="matchScore">Best Match</Radio>
              </div>
              <div>
                <Radio value="priceLow">Price: Low to High</Radio>
              </div>
              <div>
                <Radio value="priceHigh">Price: High to Low</Radio>
              </div>
              <div>
                <Radio value="hp">Horsepower</Radio>
              </div>
            </Radio.Group>

            <button
              className="btn btn-outline-dark my-4 w-100"
              onClick={resetFilters}
            >
              RESET FILTERS
            </button>
          </div>

          {/* Right Content */}
          <div className="col-md-12 col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">
                {filteredCars.length} car
                {filteredCars.length !== 1 ? "s" : ""} found
              </h5>
              <span style={{ color: "#777", fontSize: "14px" }}>
                <FaMapMarkerAlt /> {userProfile.location} &middot; $
                {userProfile.budgetMin.toLocaleString()} - $
                {userProfile.budgetMax.toLocaleString()}
              </span>
            </div>

            {filteredCars.length === 0 ? (
              <div className="text-center sa-empty-state">
                <AiOutlineCar size={60} color="blueviolet" />
                <h4 className="mt-3">No cars match your current filters</h4>
                <p className="text-muted">
                  Try removing some filters to see more results
                </p>
                <button
                  className="btn mt-2"
                  style={{ backgroundColor: "blueviolet", color: "white" }}
                  onClick={resetFilters}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="row">
                {filteredCars.map((car) => (
                  <SanAntonioCarCard
                    key={car.id}
                    car={car}
                    expanded={expandedCard === car.id}
                    onToggleExpand={() =>
                      setExpandedCard(
                        expandedCard === car.id ? null : car.id
                      )
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SanAntonioRecs;
