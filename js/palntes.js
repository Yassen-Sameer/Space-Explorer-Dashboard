"use strict";

const planetsGrid = document.querySelector("#planets-grid");
const detailsContainer = document.querySelector("#details-container");
const planetsTable = document.querySelector("#planet-comparison-tbody");

async function getPlantes() {
  const request = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets",
  );
  const response = await request.json();
  const planetsList = response.bodies;

  function toAU(semimajorAxisKm) {
    const AU_IN_KM = 149597870;
    return (semimajorAxisKm / AU_IN_KM).toFixed(2);
  }

  function formatDistance(km) {
    if (km >= 1000000) {
      return (km / 1000000).toFixed(1) + "M km";
    }
    if (km >= 1000) {
      return (km / 1000).toFixed(1) + "K km";
    }
    return km + " km";
  }

  function toSuperscript(number) {
    const superscripts = {
      "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
      "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
    };
    return String(number)
      .split("")
      .map((digit) => superscripts[digit])
      .join("");
  }

  function formatMass(mass) {
    return `${mass.massValue.toFixed(2)} × 10${toSuperscript(mass.massExponent)} kg`;
  }

  function toEarthMasses(mass) {
    const EARTH_MASS_VALUE = 5.97237;
    const EARTH_MASS_EXPONENT = 24;

    const massInKg = mass.massValue * Math.pow(10, mass.massExponent);
    const earthMassInKg = EARTH_MASS_VALUE * Math.pow(10, EARTH_MASS_EXPONENT);

    return (massInKg / earthMassInKg).toFixed(3);
  }

  function formatOrbitalPeriod(days) {
    if (days < 365) {
      return `${Math.round(days)} days`;
    }
    return `${(days / 365.25).toFixed(1)} years`;
  }

  function countMoons(moons) {
    return moons === null ? 0 : moons.length;
  }

  function displayDetailes(index) {
    detailsContainer.innerHTML = `            <div
                class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8"
              >
                <div
                  class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0"
                >
                  <div
                    class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6"
                  >
                    <img
                      id="planet-detail-image"
                      class="w-full h-full object-contain"
                      src="${planetsList[index].image}"
                      alt="earth planet detailed realistic render with clouds and continents"
                    />
                  </div>
                  <div class="flex-1">
                    <div class="flex items-center justify-between mb-3 md:mb-4">
                      <h3
                        id="planet-detail-name"
                        class="text-2xl md:text-3xl font-space font-bold"
                      >
                        ${planetsList[index].englishName}
                      </h3>

                    </div>
                    <p
                      id="planet-detail-description"
                      class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base"
                    >
                          ${planetsList[index].description}
                    </p>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                  <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-ruler text-xs"></i>
                      <span class="text-xs">Semimajor Axis</span>
                    </p>
                    <p
                      id="planet-distance"
                      class="text-sm md:text-lg font-semibold"
                    >
                      ${formatDistance(planetsList[index].semimajorAxis)}
                    </p>
                  </div>
                  <div class="bg-slate-900/50 rounded-lg p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-circle"></i>
                      Mean Radius
                    </p>
                    <p id="planet-radius" class="text-lg font-semibold">
                      ${formatDistance(planetsList[index].meanRadius)}km
                    </p>
                  </div>
                  <div class="bg-slate-900/50 rounded-lg p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-weight"></i>
                      Mass
                    </p>
                    <p id="planet-mass" class="text-lg font-semibold">
                      ${formatMass(planetsList[index].mass)}
                    </p>
                  </div>
                  <div class="bg-slate-900/50 rounded-lg p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-compress"></i>
                      Density
                    </p>
                    <p id="planet-density" class="text-lg font-semibold">
                      ${planetsList[index].density} g/cm³
                    </p>
                  </div>
                  <div class="bg-slate-900/50 rounded-lg p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-sync-alt"></i>
                      Orbital Period
                    </p>
                    <p id="planet-orbital-period" class="text-lg font-semibold">
                      ${formatOrbitalPeriod(planetsList[index].sideralOrbit)}
                    </p>
                  </div>
                  <div class="bg-slate-900/50 rounded-lg p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-redo"></i>
                      Rotation Period
                    </p>
                    <p id="planet-rotation" class="text-lg font-semibold">
                      ${planetsList[index].sideralRotation} hours
                    </p>
                  </div>
                  <div class="bg-slate-900/50 rounded-lg p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-moon"></i>
                      Moons
                    </p>
                    <p id="planet-moons" class="text-lg font-semibold">${countMoons(planetsList[index].moons)}</p>
                  </div>
                  <div class="bg-slate-900/50 rounded-lg p-4">
                    <p
                      class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                    >
                      <i class="fas fa-arrows-alt-v"></i>
                      Gravity
                    </p>
                    <p id="planet-gravity" class="text-lg font-semibold">
                      ${planetsList[index].gravity} m/s²
                    </p>
                  </div>
                </div>
              </div>
              <div class="space-y-6">
                <div
                  class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
                >
                  <h4 class="font-semibold mb-4 flex items-center">
                    <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                    Discovery Info
                  </h4>
                  <div class="space-y-3 text-sm">
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Discovered By</span>
                      <span
                        id="planet-discoverer"
                        class="font-semibold text-right"
                        >${planetsList[index].discoveredBy === "" ? "Known since antiquity" : planetsList[index].discoveredBy}</span
                      >
                    </div>
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Discovery Date</span>
                      <span id="planet-discovery-date" class="font-semibold"
                        > ${planetsList[index].discoveryDate === "" ? "Ancient" : planetsList[index].discoveryDate}</span
                      >
                    </div>
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Body Type</span>
                      <span id="planet-body-type" class="font-semibold"
                        >${planetsList[index].bodyType}</span
                      >
                    </div>
                    <div class="flex justify-between items-center py-2">
                      <span class="text-slate-400">Volume</span>
                      <span id="planet-volume" class="font-semibold">${planetsList[index].vol.volValue}N/A</span>
                    </div>
                  </div>
                </div>
              <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <h4 class="font-semibold mb-4 flex items-center">
                    <i class="text-yellow-400 mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-lightbulb" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="lightbulb" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M272 384c9.6-31.9 29.5-59.1 49.2-86.2l0 0c5.2-7.1 10.4-14.2 15.4-21.4c19.8-28.5 31.4-63 31.4-100.3C368 78.8 289.2 0 192 0S16 78.8 16 176c0 37.3 11.6 71.9 31.4 100.3c5 7.2 10.2 14.3 15.4 21.4l0 0c19.8 27.1 39.7 54.4 49.2 86.2H272zM192 512c44.2 0 80-35.8 80-80V416H112v16c0 44.2 35.8 80 80 80zM112 176c0 8.8-7.2 16-16 16s-16-7.2-16-16c0-61.9 50.1-112 112-112c8.8 0 16 7.2 16 16s-7.2 16-16 16c-44.2 0-80 35.8-80 80z"></path></svg></i>
                    Quick Facts
                  </h4>
                  <ul id="planet-facts" class="space-y-3 text-sm">
              <li class="flex items-start">
                  <i class="text-green-400 mt-1 mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-check" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"></path></svg></i>
                  <span class="text-slate-300">Mass: ${formatMass(planetsList[index].mass)}</span>
              </li>
          
              <li class="flex items-start">
                  <i class="text-green-400 mt-1 mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-check" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"></path></svg></i>
                  <span class="text-slate-300">Surface gravity:${planetsList[index].gravity} m/s²</span>
              </li>
          
              <li class="flex items-start">
                  <i class="text-green-400 mt-1 mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-check" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"></path></svg></i>
                  <span class="text-slate-300">Density: ${planetsList[index].density} g/cm³</span>
              </li>
          
              <li class="flex items-start">
                  <i class="text-green-400 mt-1 mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-check" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"></path></svg></i>
                  <span class="text-slate-300">Axial tilt: ${planetsList[index].axialTilt}°</span>
              </li>
          </ul>
                </div>
                <div
                  class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
                >
                  <h4 class="font-semibold mb-4 flex items-center">
                    <i class="fas fa-satellite text-blue-400 mr-2"></i>
                    Orbital Characteristics
                  </h4>
                  <div class="space-y-3 text-sm">
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Perihelion</span>
                      <span id="planet-perihelion" class="font-semibold"
                        >${formatDistance(planetsList[index].semimajorAxis)}</span
                      >
                    </div>
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Aphelion</span>
                      <span id="planet-aphelion" class="font-semibold"
                        >${formatDistance(planetsList[index].aphelion)}</span
                      >
                    </div>
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Eccentricity</span>
                      <span id="planet-eccentricity" class="font-semibold"
                        >${planetsList[index].eccentricity}</span
                      >
                    </div>
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Inclination</span>
                      <span id="planet-inclination" class="font-semibold"
                        >${planetsList[index].inclination}°</span
                      >
                    </div>
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Axial Tilt</span>
                      <span id="planet-axial-tilt" class="font-semibold"
                        >${planetsList[index].axialTilt}°</span
                      >
                    </div>
                    <div
                      class="flex justify-between items-center py-2 border-b border-slate-700"
                    >
                      <span class="text-slate-400">Avg Temperature</span>
                      <span id="planet-temp" class="font-semibold">${planetsList[index].avgTemp}°C</span>
                    </div>
                    <div class="flex justify-between items-center py-2">
                      <span class="text-slate-400">Escape Velocity</span>
                      <span id="planet-escape" class="font-semibold"
                        >${planetsList[index].escape} m/s</span
                      >
                    </div>
                  </div>
                </div>

              </div>`;
  }

  const earthIndex = planetsList.findIndex((planet) => planet.id === "terre");
  displayDetailes(earthIndex);

  for (let i = 0; i < planetsList.length; i++) {
    const planet = planetsList[i];

    console.log(planet);

    planetsGrid.insertAdjacentHTML(
      "beforeend",
      `
      <div
        class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
        data-planet-id="${planet.id}"
        data-planet-index="${i}"
        style="--planet-color: #eab308"
        onmouseover="this.style.borderColor = '#eab30880'"
        onmouseout="this.style.borderColor = '#334155'"
      >
        <div class="relative mb-3 h-24 flex items-center justify-center ">
          <img
            class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
            src="${planet.image}"
            alt="${planet.englishName}"
          />
        </div>
        <h4 class="font-semibold text-center text-sm">${planet.englishName}</h4>
        <p class="text-xs text-slate-400 text-center">${toAU(planet.semimajorAxis)} AU</p>
      </div>
    `,
    );

    planetsTable.insertAdjacentHTML(
      "beforeend",
      ` <tr class="hover:bg-slate-800/30 transition-colors">
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
                      >
                        <div class="flex items-center space-x-2 md:space-x-3">
                <div class="relative flex items-center justify-center">
                          <img class="object-contain group-hover:scale-110 transition-transform
                           w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                           src="${planet.image}" alt="${planet.englishName}">
                        </div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${planet.englishName}</span
                          >
                        </div>
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${toAU(planet.semimajorAxis)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${Math.round(planet.meanRadius * 2).toLocaleString()}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${toEarthMasses(planet.mass)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${formatOrbitalPeriod(planet.sideralOrbit)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${countMoons(planet.moons)}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span
                          class="px-2 py-1 rounded text-xs bg-orange-500/50 text-orange-200"
                          >${planet.type}</span
                        >
                      </td>
                    </tr>
      `,
    );
  }

  planetsGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-planet-index]");
    if (!card) return;

    const index = card.getAttribute("data-planet-index");
    displayDetailes(index);
  });
}

getPlantes();