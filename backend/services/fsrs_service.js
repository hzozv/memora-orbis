// This IS A SCHEDULING ALGORITHM INSPIRED BY A SIMPLIFIED VERSION OF THE FSRS SCHEDULING ALGORITHM
// Includes retrievability, difficulty, stability, rating in calculations

// FSRS Constants
const retrievability_factor = 19.0 / 81.0; // FSRS scaling constant
const retrievability_decay = -0.5; // Forgetting curve exponent

const min_difficulty = 1.0; // Minimum difficulty an item can have
const max_difficulty = 10.0; // Maximum difficulty an item can have
const difficulty_weight = 0.5; // How sharply an item's difficulty score changes after each review based on your rating
const initial_difficulty_step = 2.0; // How much initial difficulty drops per rating point
const neutral_rating = 3; // The baseline "Good" rating at which an item's difficulty stays unchanged

const min_stability = 0.5; // Minimum stability an item can have
const lapse_stability_multiplier = 0.2; // Decay factor for stability
const stability_growth_scale = 0.1; // How fast stability grows
const rating_multipliers = { 2: 1.2, 3: 1.5, 4: 2.0 }; // Scaling factors that boost memory stability depending on how easily you recalled the item
const default_rating_boost = 1.5; // Default rating boost of 1.5

// The estimated probability of correctly recalling a task sub-item at
// a given moment in time
// Retrievability = (%) of remembrance
function retrievability(days_elapsed, current_stability) {
  return (
    (1.0 + retrievability_factor * (days_elapsed / current_stability)) **
    retrievability_decay
  );
}

// Use a weight factor + rating provided by user to determine difficulty
// Difficulty = How difficult a topic is
function difficulty(current_difficulty, rating) {
  // Case 1: New task item (no difficulty)
  if (current_difficulty == null) {
    let initial_difficulty =
      max_difficulty - initial_difficulty_step * (rating - 1);
    // limit so something doesn't become infinitely difficult
    return Math.max(
      min_difficulty,
      Math.min(max_difficulty, initial_difficulty),
    );
  }

  // Case 2: Difficulty exists
  let weight = difficulty_weight;
  let change_in_difficulty = -weight * (rating - neutral_rating);
  let new_difficulty = current_difficulty + change_in_difficulty;

  // limit so something doesn't become infinitely difficult
  return Math.max(min_difficulty, Math.min(max_difficulty, new_difficulty));
}

// Calculates a new stability based on difficulty, stability, retrievability, and rating
function updated_stability(stability, difficulty, retrievability, rating) {
  // Stability drop for decay
  if (rating == 1) {
    return Math.max(min_stability, stability * lapse_stability_multiplier);
  }

  // Determinants of how much stability should increase
  let difficulty_factor = max_difficulty + 1 - difficulty;
  let retrievability_factor = Math.exp(1 - retrievability);
  let rating_boost = rating_multipliers[rating] ?? default_rating_boost;

  // Calculating new stability based on determinants
  // Schedules the next review
  let growth_factor =
    1 +
    stability_growth_scale *
      difficulty_factor *
      retrievability_factor *
      rating_boost;
  let new_stability = growth_factor * stability;
  return Number(new_stability.toFixed(2));
}

// Export modules
module.exports = {
  retrievability,
  difficulty,
  updated_stability,
};
