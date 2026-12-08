const express = require("express");

const router = express.Router();
const newPortfolioOrigin = "https://portfolio-2a6d.onrender.com";

const redirects = {
  "/": "/",
  "/resume": "/resume",
  "/projects": "/work",
  "/about": "/about",
  "/reiter": "/experience",
  "/interspar": "/experience",
  "/mcdonalds": "/experience",
  "/projects/printtune": "/work/printtune",
  "/projects/unrealdice": "/work/unrealdice",
  "/projects/speed-dungeon": "/work/speed-dungeon",
  "/projects/handcrafted-haven": "/work/handcrafted-haven",
  "/filament": "/work/filament-finder",
  "/projects/ffki-alpha": "/",
  "/projects/board-game-intelligence-api": "/",
  "/filament/add": "/",
  "/hangman": "/",
};

for (const [legacyPath, newPath] of Object.entries(redirects)) {
  router.get(legacyPath, (_req, res) => {
    res.redirect(301, newPortfolioOrigin + newPath);
  });
}

module.exports = router;
