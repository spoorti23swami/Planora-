export default async function Result() {
  const user = JSON.parse(localStorage.getItem("tripData"));

  const placesData = await fetch("./src/data/places.json").then(r => r.json());
  const foodData = await fetch("./src/data/food.json").then(r => r.json());
  const budgetData = await fetch("./src/data/budget.json").then(r => r.json());
  const seasonData = await fetch("./src/data/season.json").then(r => r.json());
  const transportData = await fetch("./src/data/transport.json").then(r => r.json());

  const city = user.destination;

  const cityInfo = placesData[city];
  const cityFood = foodData[city];
  const cityBudget = budgetData[city];
  const citySeason = seasonData[city];
  const cityTransport = transportData[city];

  if (!cityInfo) {
    return `
      <div class="container">
        <div class="card">
          <h2>City data not found</h2>
          <button onclick="goHome()">Go Back</button>
        </div>
      </div>
    `;
  }

  const days = Number(user.days);
  const budget = Number(user.budget);

  let budgetType = "Premium Budget";
  if (cityBudget) {
    if (budget <= cityBudget.low) budgetType = "Low Budget";
    else if (budget <= cityBudget.medium) budgetType = "Medium Budget";
  }

  const seasonKey = user.season.toLowerCase();
  const seasonTip = citySeason?.[seasonKey] || "Good season for travel.";

  let planHTML = "";

  for (let i = 1; i <= days; i++) {
    const placesArr = cityInfo.places || ["City Center"];
    const gemsArr = cityInfo.hiddenGems || ["Local Spot"];

    const p1 = placesArr[(i * 2) % placesArr.length];
    const p2 = placesArr[(i * 2 + 1) % placesArr.length];
    const p3 = placesArr[(i * 2 + 2) % placesArr.length];

    const gem = gemsArr[i % gemsArr.length];

    const mustTry = cityFood?.mustTry || [];
    const budgetFood = cityFood?.budgetFood || [];
    const premiumFood = cityFood?.premiumFood || [];

    const dish = mustTry[i % mustTry.length] || "Local Special Dish";

    let placeSuggestion = "Local Restaurant";

    if (budgetType === "Low Budget" && budgetFood.length) {
      placeSuggestion = budgetFood[i % budgetFood.length];
    } else if (premiumFood.length) {
      placeSuggestion = premiumFood[i % premiumFood.length];
    }

    planHTML += `
      <div class="day-card">
        <h3>Day ${i}</h3>

        <p>🌄 Morning: Visit ${p1} & ${p2}</p>
        <p>🍽️ Afternoon: Explore ${p3}</p>

        <p>🍜 Must Try: <strong>${dish}</strong></p>
        <p>📍 Best Place: ${placeSuggestion}</p>

        <p>🌇 Evening: Explore ${gem}</p>
        <p>🌙 Night: Cafe / Walk / Relax</p>
      </div>
    `;
  }

  return `
    <div class="container">
      <div class="card">

        <span class="badge">Your Personalized Trip</span>

        <h2>✈️ ${user.name}'s Trip to ${city}</h2>

        <p><strong>Travel Type:</strong> ${user.travelType}</p>
        <p><strong>Members:</strong> ${user.members}</p>
        <p><strong>Season:</strong> ${user.season}</p>
        <p><strong>Budget:</strong> ₹${budget}</p>
        <p><strong>Budget Mode:</strong> ${budgetType}</p>

        <p><strong>Food Preferences:</strong> ${user.foodType.join(", ")}</p>

        <hr>

        <h3>🌦 Season Tip</h3>
        <p>${seasonTip}</p>

        <hr>

        <h3>🚗 Transport Cost</h3>
        <p>Bus: ₹${cityTransport?.bus ?? "N/A"}</p>
        <p>Train: ₹${cityTransport?.train ?? "N/A"}</p>
        <p>Car: ₹${cityTransport?.car ?? "N/A"}</p>

        <hr>

        <h3>📅 Day Wise Plan</h3>
        ${planHTML}

        <hr>

        <h3>📍 Nearby Places (Optional)</h3>

        <div class="grid">
          ${cityInfo.nearbyTrips.map(place => `
            <label>
              <input type="checkbox" class="nearbyCheck" value="${place}">
              ${place}
            </label>
          `).join("")}
        </div>

        <br>

        <button onclick="generateFinalTrip()">Generate Final Plan</button>

        <br><br>

        <button onclick="goHome()">Plan Another Trip</button>

      </div>
    </div>
  `;
}

/* FINAL SPLIT LOGIC */
window.generateFinalTrip = async function () {
  const selectedPlaces = [...document.querySelectorAll(".nearbyCheck:checked")]
    .map(item => item.value);

  const user = JSON.parse(localStorage.getItem("tripData"));
  const totalDays = Number(user.days);

  const placesData = await fetch("./src/data/places.json").then(r => r.json());

  // ✅ FIX: no alert, fallback to main city
  const allCities = selectedPlaces.length > 0
    ? [user.destination, ...selectedPlaces]
    : [user.destination];

  const baseDays = Math.floor(totalDays / allCities.length);
  let extraDays = totalDays % allCities.length;

  let cityPlans = [];

  allCities.forEach(city => {
    let daysForCity = baseDays;

    if (extraDays > 0) {
      daysForCity++;
      extraDays--;
    }

    cityPlans.push({ city, days: daysForCity });
  });

  let dayCounter = 1;
  let finalPlan = "";

  cityPlans.forEach(plan => {
    const city = plan.city;
    const cityData = placesData[city] || {};

    const placesArr = cityData.places || ["City Center"];
    const gemsArr = cityData.hiddenGems || ["Local Spot"];

    for (let i = 0; i < plan.days; i++) {
      const p1 = placesArr[(i * 2) % placesArr.length];
      const p2 = placesArr[(i * 2 + 1) % placesArr.length];
      const p3 = placesArr[(i * 2 + 2) % placesArr.length];

      const gem = gemsArr[i % gemsArr.length];

      finalPlan += `
        <div class="day-card">
          <h3>Day ${dayCounter} — ${city}</h3>

          <p>🌄 Morning: Visit ${p1} & ${p2}</p>
          <p>🍽️ Afternoon: Explore ${p3}</p>

          <p>🌇 Evening: Explore ${gem}</p>
          <p>🌙 Night: Relax / Walk</p>
        </div>
      `;

      dayCounter++;
    }
  });

  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="container">
      <div class="card">
        <h2>✨ Smart Split Trip Plan</h2>
        ${finalPlan}

        <br>

        <button onclick="confirmTrip()">Confirm Trip ✅</button>
      </div>
    </div>
  `;

  document.getElementById("app").appendChild(wrapper);
};

/* CONFIRM TRIP + RECEIPT */
window.confirmTrip = function () {
  const user = JSON.parse(localStorage.getItem("tripData"));

  const receipt = `
✈️ TRIP CONFIRMATION RECEIPT

Name: ${user.name}
Destination: ${user.destination}
Days: ${user.days}
Members: ${user.members}
Travel Type: ${user.travelType}
Budget: ₹${user.budget}

Food Preferences: ${user.foodType.join(", ")}

Status: CONFIRMED ✅
Booking ID: TRIP-${Math.floor(Math.random() * 100000)}

Enjoy your trip 🎉
  `;

  const blob = new Blob([receipt], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "TripReceipt.txt";
  a.click();

  URL.revokeObjectURL(url);

  alert("Trip Confirmed! Receipt Downloaded ✅");
};

window.goHome = async function () {
  const module = await import("./Home.js");
  document.getElementById("app").innerHTML = module.default();
};