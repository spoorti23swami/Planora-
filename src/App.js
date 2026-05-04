const app = document.getElementById("app");

async function loadHome() {
  const module = await import("./screens/Home.js");
  app.innerHTML = module.default();
}

loadHome();