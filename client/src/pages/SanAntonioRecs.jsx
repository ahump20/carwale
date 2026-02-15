import React, { useState, useEffect } from "react";
import { Checkbox, Radio } from "antd";
import {
  FaMapMarkerAlt,
  FaStar,
  FaCheck,
  FaDollarSign,
  FaSearch,
  FaHandshake,
  FaClipboardList,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { AiOutlineFilter, AiOutlineCar } from "react-icons/ai";
import { TbEngine } from "react-icons/tb";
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

        {/* Quick Price Comparison Table */}
        <div className="sa-deal-section mb-4">
          <h3 className="text-center mb-4">
            <FaDollarSign color="blueviolet" /> Quick Comparison
          </h3>
          <div className="table-responsive">
            <table className="table table-hover sa-price-table mb-0">
              <thead>
                <tr>
                  <th>Car</th>
                  <th>Price Range</th>
                  <th>HP</th>
                  <th>MPG</th>
                  <th>Match</th>
                  <th>Highlight</th>
                </tr>
              </thead>
              <tbody>
                {sanAntonioCars
                  .sort((a, b) => b.matchScore - a.matchScore)
                  .map((car) => (
                    <tr key={car.id}>
                      <td className="fw-bold">{car.name}</td>
                      <td>{car.displayPrice}</td>
                      <td>{car.horsepower.split(" ")[0]}</td>
                      <td>{car.mpg}</td>
                      <td>
                        <span
                          className={
                            car.matchScore >= 95
                              ? "sa-top-pick-badge"
                              : car.priceRange[0] <= 11000
                              ? "sa-best-value-badge"
                              : ""
                          }
                        >
                          {car.matchScore}%
                          {car.matchScore >= 95
                            ? " TOP"
                            : car.priceRange[0] <= 11000
                            ? " VALUE"
                            : ""}
                        </span>
                      </td>
                      <td style={{ fontSize: "12px" }}>
                        {car.missingFeatures.length === 0
                          ? "All features included"
                          : `Missing: ${car.missingFeatures[0].split("(")[0].trim()}`}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Deal Finder Tips */}
        <div className="sa-deal-section mb-4">
          <h3 className="text-center mb-4">
            <FaSearch color="blueviolet" /> How to Find Incredible Prices in San Antonio
          </h3>
          <div className="row g-3">
            {/* Tip 1 */}
            <div className="col-md-6 col-lg-3">
              <div className="sa-deal-card">
                <div className="sa-deal-icon" style={{ background: "#e6f9e6" }}>
                  <FaDollarSign color="#2d7d2d" size={20} />
                </div>
                <h5>Negotiate Below KBB</h5>
                <p>
                  Check Kelley Blue Book fair purchase price before you go.
                  Dealers in San Antonio typically have room to negotiate
                  $500-$1,500 below asking price on used cars.
                </p>
                <ul>
                  <li>
                    <FaCheck size={10} color="green" /> Get a pre-approval from
                    your bank first
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Visit on weekdays when
                    lots are slower
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> End of month = salespeople
                    need to hit quotas
                  </li>
                </ul>
              </div>
            </div>

            {/* Tip 2 */}
            <div className="col-md-6 col-lg-3">
              <div className="sa-deal-card">
                <div className="sa-deal-icon" style={{ background: "#f3eefe" }}>
                  <FaSearch color="blueviolet" size={20} />
                </div>
                <h5>Where to Search</h5>
                <p>
                  Cast a wide net. Prices vary significantly between dealerships
                  and private sellers in the SA metro area.
                </p>
                <ul>
                  <li>
                    <FaCheck size={10} color="green" /> Facebook Marketplace
                    (private sellers = lower prices)
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> CarGurus &quot;Great
                    Deal&quot; and &quot;Good Deal&quot; badges
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> AutoNation USA San Antonio
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Expand radius to Austin
                    (80 mi) for more options
                  </li>
                </ul>
              </div>
            </div>

            {/* Tip 3 */}
            <div className="col-md-6 col-lg-3">
              <div className="sa-deal-card">
                <div className="sa-deal-icon" style={{ background: "#fff5e6" }}>
                  <FaClipboardList color="#cc7700" size={20} />
                </div>
                <h5>Inspection Checklist</h5>
                <p>
                  Before buying, always do these checks. A $100-150 pre-purchase
                  inspection can save you thousands.
                </p>
                <ul>
                  <li>
                    <FaCheck size={10} color="green" /> Run CARFAX + AutoCheck
                    reports
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Get a pre-purchase
                    inspection (PPI) by an independent mechanic
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Check all features work
                    (CarPlay, cameras, etc.)
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Test push-to-start and
                    all electronics
                  </li>
                </ul>
              </div>
            </div>

            {/* Tip 4 */}
            <div className="col-md-6 col-lg-3">
              <div className="sa-deal-card">
                <div className="sa-deal-icon" style={{ background: "#e6f0ff" }}>
                  <FaHandshake color="#003478" size={20} />
                </div>
                <h5>SA-Specific Tips</h5>
                <p>
                  San Antonio market insights to get the best deal in your area.
                </p>
                <ul>
                  <li>
                    <FaCheck size={10} color="green" /> Tax: Texas charges 6.25%
                    sales tax on used cars
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Budget ~$500 for TT&L
                    (Tax, Title, License)
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Ancira, Northside Auto,
                    and Kahlig have large used inventories
                  </li>
                  <li>
                    <FaCheck size={10} color="green" /> Private sale = no dealer
                    markup but no warranty
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick search links */}
          <div className="text-center mt-4">
            <p className="fw-bold mb-2">Jump straight to filtered searches:</p>
            <a
              href="https://www.cars.com/shopping/results/?dealer_id=&keyword=&list_price_max=15000&list_price_min=12000&maximum_distance=75&page_size=20&sort=best_match_desc&stock_type=used&zip=78201"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm mx-1 mb-2"
              style={{ backgroundColor: "blueviolet", color: "white" }}
            >
              All Cars $12-15K on Cars.com <FaExternalLinkAlt size={10} />
            </a>
            <a
              href="https://www.cargurus.com/Cars/inventorylisting/viewDetailsFilterViewInventoryListing.action?zip=78201&showNegotiable=true&sortDir=ASC&distance=75&sortType=DEAL_SCORE&maxPrice=15000&minPrice=12000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-primary mx-1 mb-2"
            >
              Best Deals on CarGurus <FaExternalLinkAlt size={10} />
            </a>
            <a
              href="https://www.facebook.com/marketplace/sanantonio/vehicles?minPrice=12000&maxPrice=15000&sortBy=creation_time_descend"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-dark mx-1 mb-2"
            >
              FB Marketplace SA <FaExternalLinkAlt size={10} />
            </a>
          </div>
        </div>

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
