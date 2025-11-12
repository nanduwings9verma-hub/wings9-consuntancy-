import React, { useState } from "react";
import "./Form.css";

// 🌍 ISD country codes
const countryCodes = [
  { code: "+1", country: "USA" },
  { code: "+44", country: "UK" },
  { code: "+91", country: "India" },
  { code: "+971", country: "UAE" },
  { code: "+61", country: "Australia" },
  { code: "+81", country: "Japan" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
  { code: "+39", country: "Italy" },
  { code: "+86", country: "China" },
  { code: "+92", country: "Pakistan" },
  { code: "+880", country: "Bangladesh" },
  { code: "+94", country: "Sri Lanka" },
  { code: "+966", country: "Saudi Arabia" },
  { code: "+974", country: "Qatar" },
  { code: "+968", country: "Oman" },
  { code: "+965", country: "Kuwait" },
  { code: "+973", country: "Bahrain" },
  { code: "+60", country: "Malaysia" },
  { code: "+65", country: "Singapore" },
  { code: "+852", country: "Hong Kong" },
  { code: "+7", country: "Russia" },
  { code: "+34", country: "Spain" },
  { code: "+27", country: "South Africa" },
  { code: "+82", country: "South Korea" },
  { code: "+90", country: "Turkey" },
  { code: "+55", country: "Brazil" },
  { code: "+20", country: "Egypt" },
  { code: "+254", country: "Kenya" },
  { code: "+64", country: "New Zealand" },
  { code: "+41", country: "Switzerland" },
];

const businessLocations = [
  {
    name: "Dubai",
    setups: [
      "Mainland Company Setup",
      "Free Zone Company Setup",
      "Off Shore Company Setup",
    ],
  },
];

const businessActivities = [
  "Trading / General Trading",
  "Consultancy / Professional Services",
  "IT / Technology",
  "E-Commerce / Online Retail",
  "Import / Export",
  "Real Estate / Property",
  "Manufacturing / Industrial",
  "Hospitality / Restaurants / Cafes",
  "Education / Training",
  "Health / Medical",
  "Recruitment / Staffing",
  "Others",
];

const howSoonOptions = [
  "Immediately / Within 1 week",
  "Within 2–4 weeks",
  "Within 1–3 months",
  "Just researching / No rush",
];

const qualificationOptions = [
  "High School",
  "Bachelor's Degree",
  "Master's Degree",
  "Diploma / Certificate",
  "Other",
];
const countries = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahrain",
  "Bangladesh",
  "Belarus",
  "Belgium",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Brazil",
  "Bulgaria",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "Estonia",
  "Ethiopia",
  "Finland",
  "France",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Hong Kong",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Libya",
  "Lithuania",
  "Luxembourg",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Mauritius",
  "Mexico",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Myanmar",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "North Korea",
  "Norway",
  "Oman",
  "Pakistan",
  "Palestine",
  "Panama",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saudi Arabia",
  "Serbia",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Somalia",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uzbekistan",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
  "Other",
];

const experienceOptions = ["Fresher", "1–2 years", "3–5 years", "5+ years"];

const ProfessionalForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+971", // default UAE
    phone: "",
    location: "",
    subLocation: "",
    activity: "",
    howSoon: "",
    qualification: "",
    background: "",
    experience: "",
    notes: "",
  });

  const selectedLocation = businessLocations.find(
    (loc) => loc.name === formData.location
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    const { name, value } = e.target;

    if (name === "location") {
      setFormData({ ...formData, location: value, subLocation: "" });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // API call to submit form data
    fetch("http://localhost:5000/api/submit-form", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => response.json())
      .then((data) => {
        alert("Form submitted successfully!");
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("There was an error submitting the form.");
      });

    setFormData({
      name: "",
      email: "",
      countryCode: "+971",
      phone: "",
      location: "",
      subLocation: "",
      activity: "",
      howSoon: "",
      qualification: "",
      background: "",
      experience: "",
      notes: "",
    });
  };

  return (
    <div className="form-container">
      <h2>Wings9 Consultancy</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Full Name *
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </label>

        <label>
          Email *
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </label>

        <label>
          Phone Number *
          <div className="phone-field">
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleChange}
              required
            >
              {countryCodes.map((item, i) => (
                <option key={i} value={item.code}>
                  {item.code} ({item.country})
                </option>
              ))}
            </select>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </label>

        <label>
          Business Location *
          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          >
            <option value="">Select location</option>
            {businessLocations.map((loc, i) => (
              <option key={i} value={loc.name}>
                {loc.name}
              </option>
            ))}
          </select>
        </label>

        {selectedLocation && selectedLocation.setups.length > 0 && (
          <label>
            Company Setup Type *
            <select
              name="subLocation"
              value={formData.subLocation}
              onChange={handleChange}
              required
            >
              <option value="">Select company type</option>
              {selectedLocation.setups.map((setup, i) => (
                <option key={i} value={setup}>
                  {setup}
                </option>
              ))}
            </select>
          </label>
        )}

        <label>
          Business Activity *
          <select
            name="activity"
            value={formData.activity}
            onChange={handleChange}
            required
          >
            <option value="">Select activity</option>
            {businessActivities.map((activity, index) => (
              <option key={index} value={activity}>
                {activity}
              </option>
            ))}
          </select>
        </label>

        <label>
          How Soon *
          <select
            name="howSoon"
            value={formData.howSoon}
            onChange={handleChange}
            required
          >
            <option value="">Select timeframe</option>
            {howSoonOptions.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label>
          Qualification *
          <input
            list="qualifications"
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            placeholder="Select or type qualification"
            required
          />
          <datalist id="qualifications">
            {qualificationOptions.map((q, i) => (
              <option key={i} value={q} />
            ))}
          </datalist>
        </label>

        <label>
          Country Of Residence *
          <input
            list="countries"
            name="background"
            value={formData.background}
            onChange={handleChange}
            placeholder="Select or type your country"
            required
          />
          <datalist id="countries">
            {countries.map((c, i) => (
              <option key={i} value={c} />
            ))}
          </datalist>
        </label>

        <label>
          Experience *
          <input
            list="experiences"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="Select or type experience"
            required
          />
          <datalist id="experiences">
            {experienceOptions.map((e, i) => (
              <option key={i} value={e} />
            ))}
          </datalist>
        </label>

        <label>
          Additional Notes (Optional)
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any special requirements or info"
          ></textarea>
        </label>

        <button type="submit">Form Submitted</button>
      </form>
    </div>
  );
};

export default ProfessionalForm;
