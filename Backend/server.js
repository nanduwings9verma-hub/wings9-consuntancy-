const express = require("express");
const cors = require("cors");
const { body, validationResult } = require("express-validator");
const connectDB = require("./db/db");
const ProfessionalForm = require("./models/FormModel");

const app = express();
connectDB(); // Connect MongoDB

app.use(cors());
app.use(express.json());

// Form submission route
app.post(
  "/api/submit-form",
  [
    body("name").notEmpty().withMessage("Name is required").isLength({ min: 2 }),
    body("email").isEmail().withMessage("Invalid email"),
    body("countryCode").notEmpty(),
    body("phone").notEmpty().withMessage("Phone is required").isMobilePhone(),
    body("location").notEmpty().withMessage("Location is required"),
    body("activity").notEmpty().withMessage("Business activity is required"),
    body("howSoon").notEmpty().withMessage("Timeframe is required"),
    body("qualification").notEmpty(),
    body("background").notEmpty(),
    body("experience").notEmpty(),
    body("notes").optional().trim().escape(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const form = new ProfessionalForm(req.body);
      await form.save(); // Save to MongoDB
      res.json({ message: "✅ Form submitted successfully!" });
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server error");
    }
  }
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
