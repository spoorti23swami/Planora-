export default function Home() {
  return `
    <div class="container">
      <div class="card">

        <span class="badge"> Planora </span>

        <h1>🌍 Your trip. Your vibe. Planora.</h1>

        <p>
          Plan your perfect trip based on destination, budget,
          food preferences, season, and travel style.
        </p>

        <div class="grid">

          <div class="result-box">
            <h3>🍜 Food Explorer</h3>
            <p>
              Discover must-try foods, budget meals,
              premium dining, and city specialties.
            </p>
          </div>

          <div class="result-box">
            <h3>💰 Budget Smart </h3>
            <p>
              Get low, medium, or premium travel
              suggestions based on your budget.
            </p>
          </div>

          <div class="result-box">
            <h3>📍 Hidden Gems</h3>
            <p>
              Explore underrated places beyond
              common tourist attractions.
            </p>
          </div>

          <div class="result-box">
            <h3>🚗 Smart Transport</h3>
            <p>
              Compare bus, train, and car travel
              estimates for your destination.
            </p>
          </div>

        </div>

        <br>

        <button onclick="startPlanner()">Start Planning</button>

      </div>
    </div>
  `;
}

window.startPlanner = async function () {
  const module = await import("./planner.js");
  document.getElementById("app").innerHTML = module.default();
};