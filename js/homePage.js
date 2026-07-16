"use strict";

import "./Launches.js";
import "./palntes.js";
import "./constants.js";
import { APIKey } from "./constants.js";

const apodDate = document.querySelector("#apod-date");
const apodImage = document.querySelector("#apod-image");
const apodTitle = document.querySelector("#apod-title");
const apodDateDetail = document.querySelector("#apod-date-detail");
const apodExplanation = document.querySelector("#apod-explanation");
const apodCopyright = document.querySelector("#apod-copyright");
const apodDateInfo = document.querySelector("#apod-date-info");
const apodMediaType = document.querySelector("#apod-media-type");
const loadDateBtn = document.querySelector("#load-date-btn");
const apodDateInput = document.querySelector("#apod-date-input");
const dateSpan = apodDateInput.nextElementSibling;
const todayApodBtn = document.querySelector("#today-apod-btn");
const apodLoading = document.querySelector("#apod-loading");
const fullScreen = document.querySelector("#full-screen");

function formatDate(dateString) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const [year, month, day] = dateString.split("-");
  return `${months[parseInt(month) - 1]} ${parseInt(day)}, ${year}`;
}

async function displayhomePageData(endPoint) {
  const request = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${APIKey}${endPoint}`,
  );
  const data = await request.json();

  //   console.log(data);

  apodLoading.classList.add("hidden");
  const src = apodImage.setAttribute("src", data.url);
  const alt = apodImage.setAttribute("alt", data.title);
  apodImage.classList.remove("hidden");

  const dateString = formatDate(data.date);

  apodDate.innerText = `Astronomy Picture of the Day - ${dateString}`;
  apodTitle.innerText = data.title;
  dateSpan.innerText = dateString;
  apodDateDetail.innerText = dateString;
  apodExplanation.innerText = data.explanation;
  apodCopyright.innerHTML = `&copy; Copyright: ${data.copyright}`;
  apodDateInfo.innerText = dateString;
  apodMediaType.innerText = data.media_type;

  fullScreen.addEventListener("click", () => {
    fullScreen.setAttribute("href", data.url);
  });
}

displayhomePageData("");

loadDateBtn.addEventListener("click", () => {
  displayhomePageData(`&date=${apodDateInput.value}`);
});

todayApodBtn.addEventListener("click", () => {
  displayhomePageData(``);
});

apodDateInput.addEventListener("change", () => {
  dateSpan.textContent = formatDate(apodDateInput.value);
});

