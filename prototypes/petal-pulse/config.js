// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is one well-timed click on a shrinking ring satisfying for a whole song?
// Date: 2026-11-29
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // The song
  bpm: { value: 112, min: 80, max: 150, step: 1 },              // tempo, beats per minute
  lead_in_beats: { value: 4, min: 2, max: 8, step: 1 },          // count-in clicks before the first ring lands
  lookahead: { value: 0.12, min: 0.05, max: 0.3, step: 0.01 },   // s of music scheduled ahead of the clock

  // The ring and the flower
  target_radius: { value: 84, min: 50, max: 140, step: 2 },      // px (logical 1280x720): where ring meets flower
  ring_start_scale: { value: 3.0, min: 1.5, max: 4, step: 0.1 }, // ring's starting radius, times target_radius
  approach_time: { value: 1.1, min: 0.5, max: 2.5, step: 0.05 }, // s a ring takes to close onto the flower

  // Judging (sharp windows), s either side of the beat
  window_perfect: { value: 0.045, min: 0.015, max: 0.1, step: 0.005 },
  window_good: { value: 0.09, min: 0.04, max: 0.16, step: 0.005 },
  window_miss: { value: 0.15, min: 0.08, max: 0.3, step: 0.01 }, // a press this early still spends the ring, as a miss

  // Health ("Bloom"): misses drain it; at zero the song ends early
  health_max: { value: 100, min: 20, max: 200, step: 5 },
  miss_damage: { value: 14, min: 2, max: 50, step: 1 },
  heal_perfect: { value: 2, min: 0, max: 10, step: 0.5 },
  heal_good: { value: 1, min: 0, max: 10, step: 0.5 },

  // Score and music swell
  score_perfect: { value: 300, min: 50, max: 1000, step: 10 },
  score_good: { value: 100, min: 10, max: 500, step: 10 },
  combo_bonus: { value: 0.1, min: 0, max: 0.5, step: 0.01 },    // extra score multiplier per 10 combo
  layer_hits: { value: 8, min: 2, max: 32, step: 1 },           // hits in a row that add a music layer (drums, bass, melody)

  // Calibration
  calib_clicks: { value: 8, min: 4, max: 16, step: 1 },         // clicks in the tap test
  calib_max_offset: { value: 0.25, min: 0.05, max: 0.5, step: 0.01 }, // s, largest delay the test will set

  // Grade thresholds (accuracy: perfect = 1, good = 0.5, miss = 0, over every ring in the song)
  grade_s: { value: 0.95, min: 0.5, max: 1, step: 0.01 },
  grade_a: { value: 0.9, min: 0.5, max: 1, step: 0.01 },
  grade_b: { value: 0.8, min: 0.4, max: 1, step: 0.01 },
  grade_c: { value: 0.7, min: 0.3, max: 1, step: 0.01 },
};
