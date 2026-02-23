let activeCity="Delhi";
let activeDayIndex=0;

const aqiData={
Delhi:{
status:"Moderate Pollution",
days:[
{day:"Mon",date:"16",aqi:120,hourly:[90,100,110,130,125,115]},
{day:"Tue",date:"17",aqi:135,hourly:[100,110,120,140,135,125]},
{day:"Wed",date:"18",aqi:110,hourly:[80,90,100,120,115,105]},
{day:"Thu",date:"19",aqi:145,hourly:[120,130,150,160,150,140]},
{day:"Fri",date:"20",aqi:160,hourly:[140,150,170,180,170,160]},
{day:"Sat",date:"21",aqi:130,hourly:[100,110,130,140,135,125]},
{day:"Sun",date:"22",aqi:125,hourly:[95,105,120,135,130,120]}
]
}
};

function renderDays(){
const container=document.getElementById("daysContainer");
container.innerHTML="";
aqiData[activeCity].days.forEach((d,index)=>{
const card=document.createElement("div");
card.className="day-card"+(index===activeDayIndex?" active-day":"");
card.innerHTML=`
<div>${d.day}</div>
<div class="day-date">${d.date}</div>
<div class="aqi-icon">🌫️</div>
<div class="aqi-number">${d.aqi}</div>
`;
card.onclick=()=>{activeDayIndex=index;renderUI();};
container.appendChild(card);
});
}

function renderUI(){
const dayData=aqiData[activeCity].days[activeDayIndex];
document.getElementById("aqiValue").innerText=dayData.aqi;
document.getElementById("cityName").innerText=activeCity;
document.getElementById("status").innerText=aqiData[activeCity].status;
renderDays();
renderGraph(dayData.hourly);
}

function renderGraph(values){
const canvas=document.getElementById("graphCanvas");
const ctx=canvas.getContext("2d");
canvas.width=canvas.offsetWidth;
canvas.height=300;
ctx.clearRect(0,0,canvas.width,canvas.height);

const times=["6AM","9AM","12PM","3PM","6PM","9PM"];

const padding=60;
const max=Math.max(...values)+10;
const min=Math.min(...values)-10;
const h=canvas.height-padding*2;
const w=canvas.width-padding*2;
const step=w/(values.length-1);

ctx.beginPath();
ctx.lineWidth=4;
ctx.strokeStyle="#ff5722";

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

ctx.fillStyle="#ff5722";
ctx.beginPath();
ctx.arc(x,y,6,0,Math.PI*2);
ctx.fill();

ctx.fillStyle="white";
ctx.textAlign="center";
ctx.fillText(v,x,y-15);
ctx.fillText(times[i],x,canvas.height-20);
});
}

renderUI();