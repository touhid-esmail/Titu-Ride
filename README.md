
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#102b46">
<title>Titu-Ride | Titumir College Bus Service</title>

<style>
:root {
  --navy: #102b46;
  --blue: #1769aa;
  --pale: #eaf4fc;
  --ink: #172536;
  --muted: #64748b;
  --line: #e2e8f0;
  --bg: #f4f7fb;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.55;
}

header {
  background: var(--navy);
  color: white;
  padding: 16px 5%;
}

.nav {
  max-width: 1120px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.brand {
  font-size: 23px;
  font-weight: 800;
}

.brand span {
  color: #55c2ff;
}

.tagline {
  font-size: 12px;
  color: #d6e7f6;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 17px;
  font-size: 14px;
}

.hero {
  background: linear-gradient(120deg, #102b46, #1769aa);
  color: white;
  padding: 55px 18px;
  text-align: center;
}

.hero h1 {
  font-size: clamp(30px, 5vw, 46px);
  line-height: 1.12;
  margin: 0 0 12px;
}

.hero p {
  color: #e1efff;
  max-width: 690px;
  margin: 0 auto 24px;
}

.search {
  display: flex;
  max-width: 570px;
  margin: auto;
  background: white;
  border-radius: 11px;
  padding: 6px;
}

.search input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  padding: 12px;
  font-size: 15px;
}

.search button {
  border: 0;
  background: var(--blue);
  color: white;
  border-radius: 8px;
  padding: 0 19px;
  font-weight: bold;
  cursor: pointer;
}

.container {
  max-width: 1120px;
  margin: auto;
  padding: 35px 18px 48px;
}

.heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 12px;
  margin-bottom: 18px;
}

.heading h2 {
  margin: 0;
  font-size: 27px;
}

.muted {
  color: var(--muted);
  margin: 4px 0 0;
}

.count {
  background: var(--pale);
  color: var(--blue);
  padding: 7px 12px;
  border-radius: 30px;
  font-weight: bold;
  font-size: 13px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.card {
  background: white;
  border: 1px solid var(--line);
  border-radius: 15px;
  padding: 19px;
  box-shadow: 0 4px 15px #102b4609;
  display: flex;
  flex-direction: column;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.icon {
  font-size: 25px;
  background: var(--pale);
  border-radius: 11px;
  padding: 7px 10px;
}

.number {
  font-size: 12px;
  color: var(--muted);
  font-weight: bold;
}

.card h3 {
  margin: 0 0 8px;
  font-size: 20px;
}

.route {
  font-size: 13px;
  color: #475569;
  margin: 0 0 11px;
}

.meta {
  font-size: 13px;
  color: var(--muted);
  margin: 3px 0;
}

.meta b {
  color: #1e293b;
}

.btn {
  margin-top: 14px;
  border: 0;
  background: var(--pale);
  color: var(--blue);
  padding: 10px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.btn:hover {
  background: #d5eafb;
}

.empty {
  display: none;
  text-align: center;
  padding: 28px;
  color: var(--muted);
  background: white;
  border-radius: 12px;
}

.notice {
  margin-top: 23px;
  padding: 15px 17px;
  background: #fff8e8;
  border: 1px solid #f2dfb6;
  color: #73531a;
  border-radius: 11px;
  font-size: 13px;
}

footer {
  background: #0b2035;
  color: #d6e3ef;
  text-align: center;
  padding: 26px 15px;
  font-size: 13px;
}

.modal {
  display: none;
  position: fixed;
  inset: 0;
  background: #06172799;
  z-index: 5;
  align-items: center;
  justify-content: center;
  padding: 18px;
}

.modal.show {
  display: flex;
}

.dialog {
  background: white;
  border-radius: 16px;
  max-width: 490px;
  width: 100%;
  padding: 23px;
  position: relative;
  max-height: 85vh;
  overflow: auto;
}

.dialog h2 {
  margin: 0 35px 5px 0;
}

.dialog p {
  color: var(--muted);
  font-size: 14px;
}

.close {
  position: absolute;
  right: 14px;
  top: 13px;
  border: 0;
  background: #edf2f7;
  border-radius: 7px;
  padding: 7px 10px;
  cursor: pointer;
}

.detail {
  border-top: 1px solid var(--line);
  padding: 11px 0;
}

.detail small {
  display: block;
  color: var(--muted);
}

.detail b {
  font-size: 14px;
}

@media(max-width: 800px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media(max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .heading {
    align-items: start;
    flex-direction: column;
  }

  nav {
    width: 100%;
  }

  nav a {
    margin: 0 14px 0 0;
  }

  .hero {
    padding: 43px 15px;
  }

  .search button {
    padding: 0 13px;
  }
}
</style>
</head>

<body>

<header>
  <div class="nav">

    <div>
      <div class="brand">🚌 Titu<span>-Ride</span></div>
      <div class="tagline">
        Government Titumir College · Campus Bus Service
      </div>
    </div>

    <nav>
      <a href="#home">Home</a>
      <a href="#buses">Bus Routes</a>
      <a href="#contact">Contact</a>
    </nav>

  </div>
</header>

<section class="hero" id="home">

  <h1>Your Campus. Your Route. Your Ride.</h1>

  <p>
    Find your college bus, explore route stops
    and check the college departure time.
  </p>

  <div class="search">

    <input
      id="searchInput"
      type="search"
      placeholder="Search bus name, number or stop..."
      aria-label="Search buses"
    >

    <button onclick="searchBuses()">Search</button>

  </div>

</section>

<main class="container" id="buses">

  <div class="heading">

    <div>
      <h2>College Bus Services</h2>
      <p class="muted">
        Browse the 9 bus services listed in the college notice.
      </p>
    </div>

    <div class="count" id="count">9 buses</div>

  </div>

  <div class="grid" id="busGrid"></div>

  <div class="empty" id="empty">
    No buses found. Try another search.
  </div>

  <div class="notice">
    <b>Schedule note:</b>
    The supplied college notice states that buses depart
    from the college at 3:10 PM. The listed morning pickup
    times are difficult to read in the supplied image,
    so they have not been guessed. Route spellings and
    current operation should be confirmed with the
    college transport office before travel.
  </div>

</main>

<footer id="contact">

  <b>Titu-Ride</b><br>

  Your Campus. Your Route. Your Ride.<br>

  Government Titumir College, Dhaka<br><br>

  Independent student information website.

</footer>

<div class="modal" id="modal"
  onclick="if(event.target===this)closeModal()">

  <div class="dialog">

    <button class="close" onclick="closeModal()">✕</button>

    <h2 id="modalTitle">Bus Details</h2>

    <p>Government Titumir College bus service</p>

    <div id="modalDetails"></div>

  </div>
</div>

<script>

// BUS INFORMATION

const buses = [

  {
    no: 1,
    name: "College Bus",
    route: "Gazipur → Station Road → Abdullahpur → Airport area → College",
    pickup: "College Gate"
  },

  {
    no: 2,
    name: "Samparka",
    route: "Shonir Akhra → Jatrabari → Sayedabad → Basabo → Khilgaon → Rampura → College",
    pickup: "Saheb Bari area"
  },

  {
    no: 3,
    name: "Sonar Tori",
    route: "Mirpur-1 → Mirpur-2 → Mirpur-10 → Kalshi area → Shewrapara area → Agargaon → College",
    pickup: "Bangla College"
  },

  {
    no: 4,
    name: "Agnibina",
    route: "Nimtoli area → Kalabagan → Paribagh area → Farmgate → College",
    pickup: "Ashulia"
  },

  {
    no: 5,
    name: "BRTC",
    route: "Hemayetpur → Gabtoli → Nabinagar → Technical → Kallyanpur → Shyamoli → 60 Feet → College",
    pickup: "Nabinagar / Savar"
  },

  {
    no: 6,
    name: "Cholontika",
    route: "Paltan → Shahjahanpur → Khilgaon → Abul Hotel → Rampura → College",
    pickup: "Gulistan"
  },

  {
    no: 7,
    name: "Birshreshtha Matiur Rahman",
    route: "Panchdona → Madhabdi → Gausia area → Kanchan area → College",
    pickup: "Saheb Pratap More"
  },

  {
    no: 8,
    name: "Anindya",
    route: "Mirpur-12 → ECB area → Cantonment area → Banani → College",
    pickup: "Mirpur-12"
  },

  {
    no: 9,
    name: "Souhardya",
    route: "Please check the original transport notice or college transport office for the complete route.",
    pickup: "Abdullahpur area"
  }

];

const grid = document.getElementById("busGrid");

// DISPLAY BUS CARDS

function render(list) {

  grid.innerHTML = "";

  list.forEach(bus => {

    const card = document.createElement("article");
    card.className = "card";

    const top = document.createElement("div");
    top.className = "top";

    top.innerHTML = `
      <span class="icon">🚌</span>
      <span class="number">
        BUS ${String(bus.no).padStart(2, "0")}
      </span>
    `;

    const title = document.createElement("h3");
    title.textContent = bus.name;

    const route = document.createElement("p");
    route.className = "route";
    route.textContent = bus.route;

    const pickup = document.createElement("p");
    pickup.className = "meta";
    pickup.innerHTML = "<b>Pickup area:</b> ";
    pickup.append(document.createTextNode(bus.pickup));

    const departure = document.createElement("p");
    departure.className = "meta";
    departure.innerHTML =
      "<b>College departure:</b> 3:10 PM";

    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = "View Details";
    btn.onclick = () => showDetails(bus);

    card.append(
      top,
      title,
      route,
      pickup,
      departure,
      btn
    );

    grid.append(card);

  });

  document.getElementById("count").textContent =
    `${list.length} ${list.length === 1 ? "bus" : "buses"}`;

  document.getElementById("empty").style.display =
    list.length ? "none" : "block";

}

// SEARCH BUS

function searchBuses() {

  const q = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();

  const filtered = buses.filter(bus => {

    const searchable =
      bus.name + " " +
      bus.no + " " +
      bus.route + " " +
      bus.pickup;

    return searchable.toLowerCase().includes(q);

  });

  render(filtered);

}

// BUS DETAILS

function showDetails(bus) {

  document.getElementById("modalTitle").textContent =
    bus.name;

  const box = document.getElementById("modalDetails");

  box.innerHTML = "";

  const rows = [

    ["Bus number", String(bus.no).padStart(2, "0")],

    ["Route", bus.route],

    ["Pickup point in notice", bus.pickup],

    ["Departure from college", "3:10 PM"],

    [
      "Morning pickup time",
      "Please verify with the college transport office"
    ]

  ];

  rows.forEach(([label, value]) => {

    const d = document.createElement("div");
    d.className = "detail";

    const s = document.createElement("small");
    s.textContent = label;

    const b = document.createElement("b");
    b.textContent = value;

    d.append(s, b);

    box.append(d);

  });

  document.getElementById("modal").classList.add("show");

}

// CLOSE MODAL

function closeModal() {

  document.getElementById("modal").classList.remove("show");

}

// LIVE SEARCH

document
  .getElementById("searchInput")
  .addEventListener("input", searchBuses);

// INITIAL DISPLAY

render(buses);

</script>

</body>
</html>
