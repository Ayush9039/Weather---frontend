let currentTab="temp";
let currentDay=0;
let activeCity="Delhi";

function updateBackground(condition){
    let url="";
    if(condition.includes("Sunny"))
        url="https://images.unsplash.com/photo-1502082553048-f009c37129b9";
    else if(condition.includes("Cloud"))
        url="https://images.unsplash.com/photo-1499346030926-9a72daac6c63";
    else
        url="https://images.unsplash.com/photo-1501973801540-537f08ccae7b";

    document.body.style.backgroundImage=`url(${url})`;
}

function openAQI(){
    window.location.href="aqi.html";
}

function createHourly(baseTemp, humidity, wind, precip, dayIndex){
    const patterns=[
        [-5,-2,1,3,0,-3],
        [-3,0,3,4,1,-2],
        [-6,-1,2,5,2,-4],
        [-4,-1,0,2,1,-3],
        [-2,1,4,6,3,-1],
        [-5,-3,0,2,0,-4],
        [-3,2,5,3,1,-2]
    ];
    const times=["6AM","9AM","12PM","3PM","6PM","9PM"];

    return times.map((time,i)=>({
        time,
        temp:baseTemp+patterns[dayIndex][i],
        precip:precip+Math.floor(Math.random()*5),
        wind:wind+Math.floor(Math.random()*3)
    }));
}

const weatherData={ Delhi:[
{day:"Monday",icon:"☀️",temp:27,min:16,condition:"Sunny",humidity:50,wind:5,precip:5},
{day:"Tuesday",icon:"☀️",temp:29,min:18,condition:"Sunny",humidity:55,wind:6,precip:8},
{day:"Wednesday",icon:"⛅",temp:31,min:19,condition:"Partly Cloudy",humidity:52,wind:7,precip:10},
{day:"Thursday",icon:"⛅",temp:30,min:18,condition:"Cloudy",humidity:60,wind:8,precip:12},
{day:"Friday",icon:"☀️",temp:28,min:17,condition:"Sunny",humidity:55,wind:6,precip:10},
{day:"Saturday",icon:"☀️",temp:30,min:17,condition:"Sunny",humidity:60,wind:8,precip:8},
{day:"Sunday",icon:"⛅",temp:32,min:19,condition:"Partly Cloudy",humidity:50,wind:5,precip:5}
]};

Object.keys(weatherData).forEach(city=>{
    weatherData[city].forEach((d,index)=>{
        d.hourly=createHourly(d.temp,d.humidity,d.wind,d.precip,index);
    });
});

function renderUI(){
    const data=weatherData[activeCity][currentDay];
    document.getElementById("icon").innerText=data.icon;
    document.getElementById("temperature").innerText=data.temp+"°C";
    document.getElementById("details").innerText=
        `Precipitation: ${data.precip}% | Humidity: ${data.humidity}% | Wind: ${data.wind} km/h`;
    document.getElementById("cityName").innerText=activeCity;
    document.getElementById("dayName").innerText=data.day;
    document.getElementById("condition").innerText=data.condition;
    updateBackground(data.condition);
    renderDays();
    renderGraph();
}

function renderDays(){
    const container=document.getElementById("daysContainer");
    container.innerHTML="";
    weatherData[activeCity].forEach((d,i)=>{
        const card=document.createElement("div");
        card.className="day-card";
        if(i===currentDay) card.classList.add("active-day");
        card.innerHTML=`${d.day.substring(0,3)}<br>${d.icon}<br>${d.temp}°/${d.min}°`;
        card.onclick=()=>{currentDay=i;renderUI();};
        container.appendChild(card);
    });
}

function renderGraph(){
    const canvas=document.getElementById("graphCanvas");
    const ctx=canvas.getContext("2d");
    canvas.width=canvas.offsetWidth;
    canvas.height=300;
    ctx.clearRect(0,0,canvas.width,canvas.height);

    const dayData=weatherData[activeCity][currentDay];
    const values=dayData.hourly.map(h=>h[currentTab]);
    const times=dayData.hourly.map(h=>h.time);

    const padding=60;
    const max=Math.max(...values)+5;
    const min=Math.min(...values)-5;
    const h=canvas.height-padding*2;
    const w=canvas.width-padding*2;
    const step=w/(values.length-1);

    ctx.beginPath();
    ctx.lineWidth=4;
    ctx.strokeStyle="orange";

    values.forEach((v,i)=>{
        const x=padding+i*step;
        const y=padding+(1-(v-min)/(max-min))*h;
        if(i===0) ctx.moveTo(x,y);
        else ctx.lineTo(x,y);
    });

    ctx.stroke();

    values.forEach((v,i)=>{
        const x=padding+i*step;
        const y=padding+(1-(v-min)/(max-min))*h;
        ctx.fillStyle="orange";
        ctx.beginPath();
        ctx.arc(x,y,6,0,Math.PI*2);
        ctx.fill();
        ctx.fillStyle="white";
        ctx.textAlign="center";
        ctx.fillText(v+(currentTab==="temp"?"°C":""),x,y-15);
        ctx.fillText(times[i],x,canvas.height-20);
    });
}

function changeTab(tab,el){
    currentTab=tab;
    document.querySelectorAll(".tabs div").forEach(t=>t.classList.remove("active-tab"));
    el.classList.add("active-tab");
    renderGraph();
}

function toggleMode(){
    document.body.classList.toggle("dark");
}

function searchCity(){
    const input=document.getElementById("cityInput").value;
    if(weatherData[input]){
        activeCity=input;
        currentDay=0;
        renderUI();
    }else{
        alert("Only Delhi available in this version");
    }
}

renderUI();