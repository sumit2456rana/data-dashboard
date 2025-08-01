const express = require('express');
const router = express.Router();
const Data = require('../models/Data');

// Helper function for case-insensitive regex
const makeRegex = (value) => ({ $regex: new RegExp(value, 'i') });

router.get('/', async (req, res) => {
  try {
    const {
      end_year,
      start_year,
      topic,
      sector,
      region,
      pestle,
      source,
      swot,
      country,
      city,
      intensity,
      likelihood,
      relevance,
      title,
      insight,
      published,
      added,
    } = req.query;

    const query = {};

    if (end_year) query.end_year = Number(end_year);
    if (start_year) query.start_year = Number(start_year);
    if (intensity) query.intensity = Number(intensity);
    if (likelihood) query.likelihood = Number(likelihood);
    if (relevance) query.relevance = Number(relevance);

    if (topic) query.topic = makeRegex(topic);
    if (sector) query.sector = makeRegex(sector);
    if (region) query.region = makeRegex(region);
    if (pestle) query.pestle = makeRegex(pestle);
    if (source) query.source = makeRegex(source);
    if (swot) query.swot = makeRegex(swot);
    if (country) query.country = makeRegex(country);
    if (city) query.city = makeRegex(city);
    if (title) query.title = makeRegex(title);
    if (insight) query.insight = makeRegex(insight);
    if (published) query.published = makeRegex(published);
    if (added) query.added = makeRegex(added);

    const data = await Data.find(query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
