window.generateTrip = async function () {
  const foods = [...document.querySelectorAll(".foodCheck:checked")].map(
    (item) => item.value
  );

  const userData = {
    name: document.getElementById("name").value.trim(),
    destination: document.getElementById("destination").value,
    days: document.getElementById("days").value,
    budget: document.getElementById("budget").value,
    members: document.getElementById("members").value,
    travelType: document.getElementById("travelType").value,
    season: document.getElementById("season").value,
    famousFood: document.getElementById("famousFood").value,
    foodType: foods
  };

  if (
    !userData.name ||
    !userData.destination ||
    !userData.days ||
    !userData.budget ||
    !userData.members ||
    !userData.travelType ||
    !userData.season
  ) {
    alert("Please fill all required fields");
    return;
  }

  localStorage.setItem("tripData", JSON.stringify(userData));

  const module = await import("./Result.js");
  document.getElementById("app").innerHTML = await module.default();
};

export default function Planner() {
  return `
  <div class="container">
    <div class="card">

      <span class="badge">Create Your Personalized Trip</span>

      <h2>🧳 Trip Planner Form</h2>

      <input type="text" id="name" placeholder="Your Name">

      <select id="destination">
        <option value="">Select Destination</option>
        <option>Coorg, Karnataka</option>
        <option>Goa</option>
        <option>Udupi, Karnataka</option>
        <option>Bengaluru, Karnataka</option>
        <option>Mysuru, Karnataka</option>
        <option>Ooty, Tamil Nadu</option>
      </select>

      <div class="grid">
        <input type="number" id="days" placeholder="Number of Days" min="1">
        <input type="number" id="budget" placeholder="Budget ₹" min="1000" step="1000">
      </div>

      <div class="grid">
        <input type="number" id="members" placeholder="Members Travelling" min="1">

        <select id="travelType">
          <option value="">Travel Type</option>
          <option>Solo</option>
          <option>Friends</option>
          <option>Family</option>
          <option>Couple</option>
        </select>
      </div>

      <div class="grid">
        <select id="season">
          <option value="">Season</option>
          <option>Summer</option>
          <option>Monsoon</option>
          <option>Winter</option>
        </select>

        <select id="famousFood">
          <option value="">Want Famous Foods?</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>

      <h3 style="margin:20px 0 10px;">🍜 Food Preferences</h3>

      <div class="grid">
        <label><input type="checkbox" class="foodCheck" value="Veg"> Veg</label>
        <label><input type="checkbox" class="foodCheck" value="Non-Veg"> Non-Veg</label>

        <label><input type="checkbox" class="foodCheck" value="Desserts"> Desserts</label>
        <label><input type="checkbox" class="foodCheck" value="Cafe"> Cafe</label>

        <label><input type="checkbox" class="foodCheck" value="Street Food"> Street Food</label>
        <label><input type="checkbox" class="foodCheck" value="Traditional Food"> Traditional Food</label>
      </div>

      <br><br>

      <button id="generateBtn" type="button" onclick="window.generateTrip()">
        Generate Trip
      </button>

    </div>
  </div>
  `;
}