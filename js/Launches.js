"use strict";

const featuredLaunchHeader = document.querySelector("#featured-launch h3");
const featuredLaunchDescription = document.querySelector("#description");
const featuredLaunchName = document.querySelector("#small-name");
const featuredLaunchServiceProvider = document.querySelector(
  "#launch-service-provider",
);
const featuredLaunchDate = document.querySelector("#launch-date");
const featuredLaunchTime = document.querySelector("#launch-time");
const featuredLaunchLocation = document.querySelector("#location");
const featuredLaunchCountry = document.querySelector("#country");
const featuredLaunchImg = document.querySelector("#img-container");
const featuredLaunchStatus = document.querySelector("#status");
const daysUntilLaunch = document.querySelector("#Days-Until-Launch");
const upcomingLaunchesContainer = document.querySelector("#launches-grid");

async function getData() {
  const request = await fetch(
    `https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`,
  );
  const data = await request.json();

  const list = data.results;

  return list;
}

function daysRemaining(isoDate) {
  const target = new Date(isoDate);
  const now = new Date();
  const diffDays = (target - now) / (1000 * 60 * 60 * 24);

  return Math.ceil(diffDays);
}

function formatDateTime(isoString) {
  const date = new Date(isoString);

  const dateStr = date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  const timeStr =
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }) + " UTC";

  return { dateStr, timeStr };
}

async function displayFeaturedLaunch() {
  const list = await getData();
  const featuredLaunch = list[0];

  const { dateStr, timeStr } = formatDateTime(featuredLaunch.net);
  const days = daysRemaining(featuredLaunch.net)

  featuredLaunchHeader.innerText = featuredLaunch.name;
  featuredLaunchStatus.innerText = featuredLaunch.status.abbrev;
  daysUntilLaunch.innerText = days
  featuredLaunchDescription.innerText = featuredLaunch.mission.description;
  featuredLaunchName.innerText = featuredLaunch.rocket.configuration.full_name;
  featuredLaunchServiceProvider.innerText =
  featuredLaunch.launch_service_provider.name;
  featuredLaunchDate.innerText = dateStr;
  featuredLaunchTime.innerText = timeStr;
  featuredLaunchLocation.innerText = featuredLaunch.pad.location.name;
  featuredLaunchCountry.innerText = featuredLaunch.pad.country.name;

  const img = featuredLaunch.image;

  if (img) {
    featuredLaunchImg.innerHTML = `<img src="${img.image_url}" alt="${featuredLaunch.name} class = "w-full  h-full object-cover">`;
    featuredLaunchImg.classList.remove("items-center");
  }
}

displayFeaturedLaunch();

async function isLinkValid(url) {
  try {
    const response = await fetch(url, { method: "HEAD" });
    return response.ok;
  } catch {
    return false;
  }
}

async function displayUpcomingLaunches() {
  const list = await getData();

  upcomingLaunchesContainer.classList.add(
    "grid",
    "grid-cols-1",
    "md:grid-cols-2",
    "lg:grid-cols-3",
    "gap-6",
  );

  upcomingLaunchesContainer.innerHTML = "";

  for (let i = 1; i < list.length; i++) {
    let rocket = list[i];
    let { dateStr, timeStr } = formatDateTime(`${rocket.net}`);

    let imgUrl = `./assets/images/launch-placeholder.png`;

    if (await isLinkValid(rocket.image.image_url)) {
      imgUrl = rocket.image.image_url;
    }

    upcomingLaunchesContainer.insertAdjacentHTML(
      "beforeend",
      `
<div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer __web-inspector-hide-shortcut__">
                
                <div class="relative h-48 overflow-hidden bg-slate-900/50 flex items-center justify-center">
                <img src="${imgUrl}" alt="${rocket.name}" 
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">                 
                         <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 bg-yellow-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                            ${rocket.status.abbrev}
                        </span>
                    </div>
                </div>
                
                <div class="p-5">
                    <div class="mb-3">
                        <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                          ${rocket.name}
                        </h4>
                        <p class="text-sm text-slate-400 flex items-center gap-2">
                            <i class="text-xs" data-fa-i2svg=""><svg class="svg-inline--fa fa-building" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="building" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M48 0C21.5 0 0 21.5 0 48V464c0 26.5 21.5 48 48 48h96V432c0-26.5 21.5-48 48-48s48 21.5 48 48v80h96c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48H48zM64 240c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V240zm112-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V240c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V240zM80 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V112zM272 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16z"></path></svg></i>
                            SpaceX
                        </p>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M96 32V64H48C21.5 64 0 85.5 0 112v48H448V112c0-26.5-21.5-48-48-48H352V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V64H160V32c0-17.7-14.3-32-32-32S96 14.3 96 32zM448 192H0V464c0 26.5 21.5 48 48 48H400c26.5 0 48-21.5 48-48V192z"></path></svg></i>
                            <span class="text-slate-300">${dateStr}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                            <span class="text-slate-300">${timeStr}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-rocket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="rocket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M156.6 384.9L125.7 354c-8.5-8.5-11.5-20.8-7.7-32.2c3-8.9 7-20.5 11.8-33.8L24 288c-8.6 0-16.6-4.6-20.9-12.1s-4.2-16.7 .2-24.1l52.5-88.5c13-21.9 36.5-35.3 61.9-35.3l82.3 0c2.4-4 4.8-7.7 7.2-11.3C289.1-4.1 411.1-8.1 483.9 5.3c11.6 2.1 20.6 11.2 22.8 22.8c13.4 72.9 9.3 194.8-111.4 276.7c-3.5 2.4-7.3 4.8-11.3 7.2v82.3c0 25.4-13.4 49-35.3 61.9l-88.5 52.5c-7.4 4.4-16.6 4.5-24.1 .2s-12.1-12.2-12.1-20.9V380.8c-14.1 4.9-26.4 8.9-35.7 11.9c-11.2 3.6-23.4 .5-31.8-7.8zM384 168a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"></path></svg></i>
                            <span class="text-slate-300">${rocket.rocket.configuration.full_name}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i>
                            <span class="text-slate-300 line-clamp-1">${rocket.pad.location.name}</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                        <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                            Details
                        </button>
                        <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>
                        </button>
                    </div>
                </div>
            </div>
      `,
    );
  }
}

displayUpcomingLaunches();
