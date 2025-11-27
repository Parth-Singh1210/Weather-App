// Async function to fetch geocoding api for latitude and longitude that will be displayed on suggestion box of input//
async function geo(Suggestion) {
   const EnteredName = encodeURIComponent(InputBox.value)
   const locationRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${EnteredName}&count=10&language=en&format=json`)
   geoLocation = await locationRes.json()
   geoLocation.results.forEach((object) => {
      const Suggestdiv = document.createElement('div')
      Suggestdiv.classList.add('city-name')
      Suggestdiv.id = `${object.id}`
      Suggestdiv.innerText = `${object.name} , ${object.country}`
      Suggestion.appendChild(Suggestdiv)
   })
}
// function to fetch data from openmeteo api using latitude and longitude
async function locationData(array, b) {
   loadingimage()
   const DataRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${array[0].latitude}&longitude=${array[0].longitude}&current=temperature_2m,precipitation,apparent_temperature,wind_speed_10m,relative_humidity_2m,weathercode&hourly=temperature_2m,weathercode&forecast_hours=9&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=8&timezone=auto`)
   const Data = await DataRes.json()
   const DataArrayObject = ArrayCreater(Data.current, Data.current_units)
   ChangeData(Data, DataArrayObject.CurrentNum, DataArrayObject.CurrentUnit, b)
}
//function to create an array of current data keyvalue inside the data object of openmeteo api to apply array functions
function ArrayCreater(c, d) {
   return { CurrentNum: [c.apparent_temperature, c.relative_humidity_2m, c.wind_speed_10m, c.precipitation], CurrentUnit: [d.apparent_temperature, d.relative_humidity_2m, d.wind_speed_10m, d.precipitation] }
}
//function to display the data inside divs of the site
function ChangeData(Data, currentDataArray, currentDataUnitArray, b) {
   document.querySelector(`.loadingcontent`).style.display = `none`
   document.querySelector(`.country-details`).innerText = `${b.target.innerText}`
   document.querySelector(`.date`).innerText = `${DatetoDay(Data.current.time)}, ${anotherDateconversion(Data.current.time)}`
   document.querySelector(`.weather-icon`).childNodes[1].src = weathericon(Data.current.weathercode)
   document.querySelector(`.weather-icon`).style.display = `block`
   document.querySelector(`.temperature`).innerHTML = `${Data.current.temperature_2m}<span>&deg;</span>`
   document.querySelector(`.temperature`).style.display = `block`
   document.querySelector(`.country-details`).style.display = `block`
   document.querySelector(`.b1-day`).innerText = DatetoDay(Data.current.time)
   CurrentNumDivArray.forEach((e, i) => {
      e.innerText = `${currentDataArray[i]} ${currentDataUnitArray[i]}`
   })
   B2cardTemp.forEach((e, i) => {
      e.innerText = `${Data.hourly.temperature_2m[i + 2]} ${Data.hourly_units.temperature_2m}`

   })
   B2cardTime.forEach((e, i) => {
      e.innerText = `${formatHour(Data.hourly.time[i + 2])}`
      e.previousElementSibling.childNodes[1].src = weathericon(Data.hourly.weathercode[i])
   })
   DailyMaxTemp.forEach((e, i) => {
      e.innerHTML = `${Data.daily.temperature_2m_max[i]}&deg;`
      e.nextElementSibling.innerHTML = `${Data.daily.temperature_2m_min[i]}&deg;`
      e.parentElement.previousElementSibling.childNodes[1].src = weathericon(Data.daily.weathercode[i])
      e.parentElement.previousElementSibling.previousElementSibling.innerText = DatetoDay(Data.daily.time[i + 1]).slice(0, 3)
   })
}
// fucntion to convert 24 hr time to 12 hour
function formatHour(isoTime) {
   const date = new Date(isoTime);
   let hours = date.getHours();
   let suffix = "AM";

   if (hours >= 12) {
      suffix = "PM";
      if (hours > 12) hours -= 12; // convert 13 → 1, 14 → 2, etc.
   }
   if (hours === 0) hours = 12; // midnight edge case

   return `${hours} ${suffix}`;
}
//function to convert date to day 
function DatetoDay(DailyDate) {
   const day = new Date(DailyDate)
   const dayName = day.toLocaleDateString('en-us', { weekday: "long" })
   return dayName
}
//function to convert time to day,month in string 
function anotherDateconversion(datetime) {
   const dateObj = new Date(datetime)
   const options = { month: "short", day: "numeric", year: "numeric" }
   const formatted = dateObj.toLocaleDateString("en-US", options)
   return formatted
}
// function to select which weather icon to display based on weather code from openmeteo api
function weathericon(weathercode) {
   return Weathercodeimages[weathercode]
}
const Weathercodeimages = {
   0: `./assets/images/icon-sunny.webp`,
   1: `./assets/images/icon-sunny.webp`,
   2: `./assets/images/icon-partly-cloudy.webp`,
   3: `./assets/images/icon-overcast.webp`,
   45: `./assets/images/icon-fog.webp`,
   48: `./assets/images/icon-fog.webp`,
   51: `./assets/images/icon-drizzle.webp`,
   53: `./assets/images/icon-drizzle.webp`,
   55: `./assets/images/icon-drizzle.webp`,
   56: `./assets/images/icon-drizzle.webp`,
   57: `./assets/images/icon-drizzle.webp`,
   61: `./assets/images/icon-rain.webp`,
   63: `./assets/images/icon-rain.webp`,
   65: `./assets/images/icon-rain.webp`,
   66: `./assets/images/icon-rain.webp`,
   67: `./assets/images/icon-rain.webp`,
   71: `./assets/images/icon-snow.webp`,
   73: `./assets/images/icon-snow.webp`,
   75: `./assets/images/icon-snow.webp`,
   77: `./assets/images/icon-snow.webp`,
   80: `./assets/images/icon-rain.webp`,
   81: `./assets/images/icon-rain.webp`,
   82: `./assets/images/icon-rain.webp`,
   85: `./assets/images/icon-snow.webp`,
   86: `./assets/images/icon-snow.webp`,
   95: `./assets/images/icon-storm.webp`,
   96: `./assets/images/icon-storm.webp`,
   99: `./assets/images/icon-storm.webp`,
   100: `./assets/images/icon-loading.svg`
}
//function to determine operation of loading image while data is being fetched
function loadingimage() {
   document.querySelector(`.temperature`).style.display = `none`
   document.querySelector(`.country-details`).style.display = `none`
   document.querySelector(`.begin-content`).style.display = `none`
   document.querySelector(`.loadingcontent`).style.display = `block`
   B2cardTime.forEach((e, i) => {
      e.previousElementSibling.childNodes[1].src = weathericon(100)
      e.previousElementSibling.style.display = `block`
   })
   DailyMaxTemp.forEach((e, i) => {
      e.parentElement.previousElementSibling.childNodes[1].src = weathericon(100)
      e.parentElement.previousElementSibling.style.display = `block`
   })
}
let geoLocation;
let Suggestion;
const Sec2 = document.querySelector(`.sec2`)
const InputBox = document.querySelector(`#input`)
const InputField = document.querySelector(`.input-field`)
const CurrentNumDivArray = document.querySelectorAll(`.tempnum`)
const B2cardTemp = document.querySelectorAll(`.b2card-temp`)
const B2cardTime = document.querySelectorAll(`.b2card-time`)
const DailyMaxTemp = document.querySelectorAll(`.max`)
const unitscontainer = document.querySelector(`.unit-container`)

unitscontainer.addEventListener(`click`, (e) => {
   document.querySelector(`.units-hamburgercontainer`).classList.toggle(`units-containerclicked`)
   if (e.currentTarget.style.border) {
      e.currentTarget.style.border = ``
   }
   else e.currentTarget.style.border = `2px solid white`
   e.stopPropagation()
})

Sec2.addEventListener('click', (event) => {
   if ((InputBox.value) && ((event.target.closest(`.search-image`)) || (event.target.closest(`.search-btn`)))) {
      if (!Suggestion) {
         Suggestion = document.createElement('div')                  //  This event listener creates a suggestion box wherein
                                                                     // all the places with same name are displayed for user to select
         InputField.appendChild(Suggestion)
         Suggestion.classList.add('suggestion')
         Suggestion.style.display = `block`
         Suggestion.addEventListener('click', (e) => {
            const NeededLocationObjectArray = geoLocation.results.filter((object) => object.id == e.target.id)
            locationData(NeededLocationObjectArray, e)             // this filter function helps us give the latitude and longi 
                                                                   // place selected by the user based on the id given to each
                                                                   //  location on suggestion list
            Suggestion.innerHTML = ``
            Suggestion.style.display = `none`

         })
      }
      else {
         Suggestion.innerHTML = ``
         Suggestion.style.display = `block`
      }
      geo(Suggestion)

   }
   else if (event.target.closest(`#input`)) {
      InputField.style.border = `2px solid white`
   }

   event.stopPropagation()
})
InputBox.addEventListener('keydown', (e) => {
   if (e.key === 'Enter') {
      if (!Suggestion) {
         Suggestion = document.createElement('div')
         InputField.appendChild(Suggestion)                    // same event listner to call geoloation function and 
                                                               // create suggestion box
         Suggestion.classList.add('suggestion')
         Suggestion.style.display = `block`
         Suggestion.addEventListener('click', (e) => {
            const NeededLocationObjectArray = geoLocation.results.filter((object) => object.id == e.target.id)
            locationData(NeededLocationObjectArray, e)
            Suggestion.innerHTML = ``
            Suggestion.style.display = `none`
         })
      }
      else {
         Suggestion.innerHTML = ``
         Suggestion.style.display = `block`
      }
      geo(Suggestion)

   }
})
InputBox.addEventListener("blur", (e) => {
   InputField.style.border = ``

})
InputBox.addEventListener('input', (e) => {
   if (Suggestion) {
      Suggestion.style.display = `none`                      
   }
})
window.addEventListener('click', (event) => {
   if (Suggestion) {
      Suggestion.style.display = `none`
   }
   document.querySelector(`.units-hamburgercontainer`).classList.remove(`units-containerclicked`)
   document.querySelector(`.unit-container`).style.border = ``
})