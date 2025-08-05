require("dotenv").config(); // ✅ Load .env variables

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const missingPersonRoutes = require("./routes/missingPersonRoutes");
const successStoryRoutes = require("./routes/successStoryRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"));

app.use("/api/missing-persons", missingPersonRoutes);
app.use("/api/success-stories", successStoryRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
