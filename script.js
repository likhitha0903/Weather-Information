// access all elements
let locationele=document.querySelector(".location-name")
let iconele=document.querySelector(".weather-img")
let tempele=document.querySelector(".temp")
let realfeelele=document.querySelector(".realfeel")
let windele=document.querySelector(".wind")
let humidityele=document.querySelector(".humidity")
let cloudele=document.querySelector(".cloud-coverage")
let citynameele=document.querySelector("#ucityname")


// api-key
let ApiKey='7ef93083b205b2df6f32f53767705d40'
// let ApiURL=`https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}`

function fetchWeather(){
    console.log(citynameele.value)
    let cityname=citynameele.value
    if(cityname==""){
        alert("please enter the city name")
    }else{
        let data=fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${ApiKey}`)
        console.log(data)
        data.then((res)=>res.json())
            .then((d)=>{
                console.log(d)
                const {name,main:{temp,feels_like,humidity},wind:{speed},clouds:{all}}=d
                // console.log(d.weather[0].icon)
                //updating the ui
                locationele.textContent=name
                tempele.innerHTML=`<p class="temp">${parseFloat(temp-273).toFixed(2)}<sup class="deg">&deg;</sup><span class="celcius">C</span></p>`
                realfeelele.innerHTML=`
                <p class="realfeel"><span class="sub-heading"><i class="bi bi-thermometer-half"></i>Real Fell</span><br><span class="fs-2">${parseFloat(feels_like-273).toFixed(2)}<sup class="deg">&deg;</sup></span></p>
                `
                iconele.src=`https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`
                windele.innerHTML=`
                 <p class="wind"><span class="sub-heading"><i class="bi bi-wind"></i> Wind NW</span><br><span class="fs-2">${speed} km/h</span></p>
                `
                humidityele.innerHTML=`
                <p class="humidity"><span class="sub-heading"><i class="bi bi-moisture"></i> Humidity</span><br><span class="fs-2">${humidity} %</span></p>
                `
                cloudele.innerHTML=`
                <p class="cloud-coverage"><span class="sub-heading"><i class="bi bi-clouds"></i> Cloud Coverage</span><br><span class="fs-2">${all} %</span></p>
                `
            }).catch((err)=>{
                alert(err.name)
            })
    }
}