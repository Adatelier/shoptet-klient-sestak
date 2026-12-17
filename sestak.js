/* Šesták – Shoptet Classic. Lucide icons, see LICENSE-icons.txt */
(()=>{
'use strict';
const one=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s)),body=document.body;
if(!body||!body.classList.contains('template-11')||body.classList.contains('st-ready')||!one('#header .header-top')||body.classList.contains('ordering-process'))return;
const icons={"truck": "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" />\n  <path d=\"M15 18H9\" />\n  <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" />\n  <circle cx=\"17\" cy=\"18\" r=\"2\" />\n  <circle cx=\"7\" cy=\"18\" r=\"2\" />", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" />\n  <line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" />\n  <line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "milk": "<path d=\"M8 2h8\" />\n  <path d=\"M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2\" />\n  <path d=\"M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0\" />", "carrot": "<path d=\"M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46\" />\n  <path d=\"M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z\" />\n  <path d=\"M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z\" />", "croissant": "<path d=\"m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z\" />\n  <path d=\"m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83\" />\n  <path d=\"M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4\" />\n  <path d=\"m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2\" />\n  <path d=\"M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5\" />", "leaf": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" />\n  <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />", "fish": "<path d=\"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z\" />\n  <path d=\"M18 12v.5\" />\n  <path d=\"M16 17.93a9.77 9.77 0 0 1 0-11.86\" />\n  <path d=\"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33\" />\n  <path d=\"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4\" />\n  <path d=\"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98\" />", "beef": "<circle cx=\"12.5\" cy=\"8.5\" r=\"2.5\" />\n  <path d=\"M12.5 2a6.5 6.5 0 0 0-6.22 4.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3A6.5 6.5 0 0 0 12.5 2Z\" />\n  <path d=\"m18.5 6 2.19 4.5a6.48 6.48 0 0 1 .31 2 6.49 6.49 0 0 1-2.6 5.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5\" />", "glass-water": "<path d=\"M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z\" />\n  <path d=\"M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0\" />", "wheat": "<path d=\"M2 22 16 8\" />\n  <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" />\n  <path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" />\n  <path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" />\n  <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\" />\n  <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />\n  <path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />\n  <path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />", "snowflake": "<line x1=\"2\" x2=\"22\" y1=\"12\" y2=\"12\" />\n  <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\" />\n  <path d=\"m20 16-4-4 4-4\" />\n  <path d=\"m4 8 4 4-4 4\" />\n  <path d=\"m16 4-4 4-4-4\" />\n  <path d=\"m8 20 4-4 4 4\" />", "package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" />\n  <path d=\"M12 22V12\" />\n  <path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\" />\n  <path d=\"m7.5 4.27 9 5.15\" />", "spray-can": "<path d=\"M3 3h.01\" />\n  <path d=\"M7 5h.01\" />\n  <path d=\"M11 7h.01\" />\n  <path d=\"M3 7h.01\" />\n  <path d=\"M7 9h.01\" />\n  <path d=\"M3 11h.01\" />\n  <rect width=\"4\" height=\"4\" x=\"15\" y=\"5\" />\n  <path d=\"m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2\" />\n  <path d=\"m13 14 8-2\" />\n  <path d=\"m13 19 8-2\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "grid-2x2": "<path d=\"M12 3v18\" />\n  <path d=\"M3 12h18\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />", "list": "<path d=\"M3 12h.01\" />\n  <path d=\"M3 18h.01\" />\n  <path d=\"M3 6h.01\" />\n  <path d=\"M8 12h13\" />\n  <path d=\"M8 18h13\" />\n  <path d=\"M8 6h13\" />", "minus": "<path d=\"M5 12h14\" />", "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />", "arrow-right": "<path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />", "shopping-cart": "<circle cx=\"8\" cy=\"21\" r=\"1\" />\n  <circle cx=\"19\" cy=\"21\" r=\"1\" />\n  <path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\" />", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" />\n  <path d=\"m21 21-4.3-4.3\" />", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" />\n  <circle cx=\"12\" cy=\"10\" r=\"3\" />", "apple": "<path d=\"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z\" />\n  <path d=\"M10 2c1 .5 2 2 2 5\" />", "baby": "<path d=\"M9 12h.01\" />\n  <path d=\"M15 12h.01\" />\n  <path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\" />\n  <path d=\"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\" />", "flame": "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\" />", "soup": "<path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\" />\n  <path d=\"M7 21h10\" />\n  <path d=\"M19.5 12 22 6\" />\n  <path d=\"M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62\" />\n  <path d=\"M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62\" />\n  <path d=\"M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62\" />", "coffee": "<path d=\"M10 2v2\" />\n  <path d=\"M14 2v2\" />\n  <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" />\n  <path d=\"M6 2v2\" />", "droplets": "<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z\" />\n  <path d=\"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />", "citrus": "<path d=\"M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z\" />\n  <path d=\"M19.65 15.66A8 8 0 0 1 8.35 4.34\" />\n  <path d=\"m14 10-5.5 5.5\" />\n  <path d=\"M14 17.85V10H6.15\" />", "cup-soda": "<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\" />\n  <path d=\"M5 8h14\" />\n  <path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\" />\n  <path d=\"m12 8 1-6h2\" />", "candy": "<path d=\"m9.5 7.5-2 2a4.95 4.95 0 1 0 7 7l2-2a4.95 4.95 0 1 0-7-7Z\" />\n  <path d=\"M14 6.5v10\" />\n  <path d=\"M10 7.5v10\" />\n  <path d=\"m16 7 1-5 1.37.68A3 3 0 0 0 19.7 3H21v1.3c0 .46.1.92.32 1.33L22 7l-5 1\" />\n  <path d=\"m8 17-1 5-1.37-.68A3 3 0 0 0 4.3 21H3v-1.3a3 3 0 0 0-.32-1.33L2 17l5-1\" />", "cake-slice": "<circle cx=\"9\" cy=\"7\" r=\"2\" />\n  <path d=\"M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6\" />\n  <path d=\"M16 13H3\" />\n  <path d=\"M16 17H3\" />", "nut": "<path d=\"M12 4V2\" />\n  <path d=\"M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4\" />\n  <path d=\"M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z\" />", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" />\n  <path d=\"M7 2v20\" />\n  <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />", "amphora": "<path d=\"M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8\" />\n  <path d=\"M10 5H8a2 2 0 0 0 0 4h.68\" />\n  <path d=\"M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8\" />\n  <path d=\"M14 5h2a2 2 0 0 1 0 4h-.68\" />\n  <path d=\"M18 22H6\" />\n  <path d=\"M9 2h6\" />", "bean": "<path d=\"M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z\" />\n  <path d=\"M5.341 10.62a4 4 0 1 0 5.279-5.28\" />", "grape": "<path d=\"M22 5V2l-5.89 5.89\" />\n  <circle cx=\"16.6\" cy=\"15.89\" r=\"3\" />\n  <circle cx=\"8.11\" cy=\"7.4\" r=\"3\" />\n  <circle cx=\"12.35\" cy=\"11.65\" r=\"3\" />\n  <circle cx=\"13.91\" cy=\"5.85\" r=\"3\" />\n  <circle cx=\"18.15\" cy=\"10.09\" r=\"3\" />\n  <circle cx=\"6.56\" cy=\"13.2\" r=\"3\" />\n  <circle cx=\"10.8\" cy=\"17.44\" r=\"3\" />\n  <circle cx=\"5\" cy=\"19\" r=\"3\" />", "cooking-pot": "<path d=\"M2 12h20\" />\n  <path d=\"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" />\n  <path d=\"m4 8 16-4\" />\n  <path d=\"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8\" />", "hand-platter": "<path d=\"M12 3V2\" />\n  <path d=\"m15.4 17.4 3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5\" />\n  <path d=\"M2 14h12a2 2 0 0 1 0 4h-2\" />\n  <path d=\"M4 10h16\" />\n  <path d=\"M5 10a7 7 0 0 1 14 0\" />\n  <path d=\"M5 14v6a1 1 0 0 1-1 1H2\" />"}, icon=n=>'<svg width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">'+icons[n]+'</svg>';
const routes=['Zlaté Moravce, Nitra, Levice, Dobšiná, Rimavská Sobota, Veľký Krtíš, Lučenec, Jelšava, Banská Bystrica, Zvolen a okolie','Bratislava a okolie, Žilina, Martin, Dolný Kubín, Trenčín, Trnava','Dunajská Streda, Senec a okolie, Nitra, Topoľčany, Partizánske','Levice, Rimavská Sobota, Veľký Krtíš, Lučenec, Jelšava, Záhorie','Nové Zámky a okolie, Bratislava, Nitra, Trenčín, Piešťany, Trnava'],days=['Pondelok','Utorok','Streda','Štvrtok','Piatok'],cities=[...new Set(routes.join(', ').replaceAll(' a okolie','').split(', '))].sort((a,b)=>a.localeCompare(b,'sk')),dayList=c=>days.filter((d,i)=>routes[i].split(', ').some(x=>x.replace(' a okolie','')===c));
const el=(tag,cls,html='')=>{let e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
function read(key,d){try{return JSON.parse(localStorage.getItem('st1-'+key))??d}catch{return d}}
function write(key,v){try{localStorage.setItem('st1-'+key,JSON.stringify(v))}catch{}}
let gross=read('gross',false),rows=read('rows',false),city=read('city',''),favs=read('favorites',{});
if(!cities.includes(city))city='';
const menuIcons={'mliecne-vyrobky-a-vajcia':'milk','ovocie-a-zelenina':'carrot','sladkosti-a-pecivo':'croissant','koreniny-a-dochucovadla':'leaf','ryby-a-morske-plody':'fish','maso-a-hydina':'beef','napoje':'glass-water','trvanlive-potraviny':'wheat','mrazene-potraviny':'snowflake','potraviny':'package','ostatne':'package','drogeria-a-domacnost':'spray-can'};
const byPath=new Map();
for(const a of all('#navigation .menu-level-1>li>a,.menu-helper .menu-level-1>li>a')){
 if(['/obchodne-podmienky/','/kontakty/','/znacka/'].includes(a.pathname))continue;
 if(!menuIcons[a.pathname.split('/')[1]]&&!a.parentElement.className.includes('menu-item-'))continue;
 if(!byPath.has(a.pathname)||one('.menu-level-2',a.parentElement))byPath.set(a.pathname,a);
}
const categories=[...byPath.values()];
if(!categories.length)return;
const desktop=matchMedia('(min-width:992px)');
const subIcons={'kompoty':'apple','zeleninove':'carrot','ovocne':'baby','omacky':'flame','korenie':'leaf','bujony':'package','polievky':'soup','masove':'beef','kava':'coffee','voda':'droplets','dzusy':'citrus','caj':'cup-soda','sirupy':'glass-water','cukor':'candy','muka':'cake-slice','susene':'nut','cestoviny':'utensils','oleje':'amphora','cerealie':'wheat','ryza':'bean','dzemy':'grape','prilohy':'cooking-pot','mrazena':'snowflake','hotove':'hand-platter'};
const fly=el('section','st-fly'),drop=el('div','st-drop');
fly.id='st-fly';drop.id='st-drop';fly.hidden=drop.hidden=true;body.append(drop,fly);
let active=null,closing,switching,trigger;
const linkTo=(a,cls)=>{let l=el('a',cls);l.href=a.href;l.textContent=a.textContent.trim();return l};
function submenu(a){
 const content=el('div','st-subcontent'),head=el('div','st-subhead'),title=linkTo(a,'st-subtitle'),more=linkTo(a,'st-suball');
 more.textContent='Zobraziť všetko';more.append(el('span','',icon('arrow-right')));head.append(title,more);
 const grid=el('div','st-subgrid');
 for(const li of all(':scope > .menu-level-2 > li',a.parentElement)){
 const child=one(':scope > div > a:not(.menu-image),:scope > a:not(.menu-image)',li);if(!child)continue;
 const group=el('div','st-subgroup'),l=linkTo(child,'st-subitem'),pic=one('.menu-image img',li),url=pic?.dataset.src||pic?.src;
 if(url&&!/folder\.svg|missing|placeholder/i.test(url)){const im=new Image();im.src=url;im.alt='';l.prepend(im)}
 else l.prepend(el('span','st-subicon',icon(subIcons[l.pathname.split('/')[1].split('-')[0]]||'package')));
 group.append(l);
 for(const deep of all('.menu-level-3 a',li))group.append(linkTo(deep,'st-deep'));
 grid.append(group)
 }
 content.append(head,grid);return content
}
function hold(){clearTimeout(closing);clearTimeout(switching)}
function closeFly(){hold();active?.querySelector('button')?.setAttribute('aria-expanded','false');active?.classList.remove('st-open');active=null;fly.hidden=true}
function closeAll(){closeFly();drop.hidden=true;trigger?.setAttribute('aria-expanded','false')}
function leave(){hold();closing=setTimeout(closeAll,210)}
function positionFly(){
 if(!active)return;
 const r=active.getBoundingClientRect(),edge=active.parentNode.getBoundingClientRect().right;
 if(r.bottom<0||r.top>innerHeight)return closeFly();
 fly.style.left=Math.floor(edge-1)+'px';fly.style.width=Math.min(800,innerWidth-edge-20)+'px';
 fly.style.top=Math.max(8,Math.min(r.top,innerHeight-fly.offsetHeight-12))+'px'
}
function reveal(row,a){
 hold();if(active===row)return;closeFly();
 if(!drop.contains(row)){drop.hidden=true;trigger?.setAttribute('aria-expanded','false')}
 if(!one('button',row))return;
 active=row;row.classList.add('st-open');one('button',row).setAttribute('aria-expanded','true');
 fly.replaceChildren(submenu(a));fly.hidden=false;positionFly()
}
function menu(){
 const box=el('div','st-links st-tree');
 categories.forEach(a=>{
 const row=el('div','st-entry'),l=linkTo(a,a.pathname===location.pathname?'st-active':'');
 l.prepend(el('i','',icon(menuIcons[a.pathname.split('/')[1]]||'package')));row.append(l);
 if(one('.menu-level-2 li',a.parentElement)){
 const arrow=el('button','st-expand',icon('chevron-right'));arrow.type='button';arrow.setAttribute('aria-label','Podkategórie – '+a.textContent.trim());arrow.setAttribute('aria-expanded','false');arrow.setAttribute('aria-controls',fly.id);
 arrow.onclick=()=>{
 if(dlg.contains(row)||!desktop.matches){const sub=submenu(a);const back=el('button','st-back','← Všetky kategórie');back.type='button';back.onclick=()=>show('Sortiment',menu());sub.prepend(back);show('Podkategórie',sub);return}
 reveal(row,a);one('a',fly)?.focus({preventScroll:true})
 };
 row.append(arrow);
 l.addEventListener('click',e=>{if(dlg.contains(row)&&!e.metaKey&&!e.ctrlKey){e.preventDefault();arrow.click()}})
 }
 row.onpointerenter=e=>{if(e.pointerType==='touch'||!desktop.matches||dlg.contains(row))return;hold();if(active&&active!==row)switching=setTimeout(()=>reveal(row,a),95);else reveal(row,a)};
 row.onfocusin=()=>{if(desktop.matches&&!dlg.contains(row))reveal(row,a)};
 box.append(row)
 });
 box.onpointerleave=leave;return box
}
function initMega(){
 trigger=one('[data-st=menu]',nav);trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',drop.id);
 drop.append(menu());
 const side=one('.sidebar .box-categories');
 if(side){const tree=menu();const brand=one('a[href="/znacka/"]',side);if(brand)tree.append(linkTo(brand,''));tree.classList.add('st-side-tree');side.before(tree)}
 trigger.onpointerenter=e=>{if(desktop.matches&&e.pointerType!=='touch')openDrop()};
 trigger.onpointerleave=leave;drop.onpointerenter=fly.onpointerenter=hold;drop.onpointerleave=fly.onpointerleave=leave;
 [drop,fly].forEach(box=>box.onfocusin=hold);
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.st-tree,.st-fly,.st-drop,[data-st=menu]'))closeAll()});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.st-tree,.st-fly,.st-drop,[data-st=menu]'))closeAll()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(!fly.hidden||!drop.hidden)){const target=drop.hidden?active?.querySelector('a'):trigger;target?.focus({preventScroll:true});closeAll()}});
 window.addEventListener('resize',closeAll);
 window.addEventListener('scroll',()=>{if(!drop.hidden)closeAll();else positionFly()},{passive:true});
 drop.onscroll=positionFly;one('.st-aside')?.addEventListener('scroll',positionFly)
}
function openDrop(){
 closeFly();const rect=trigger.getBoundingClientRect();
 drop.style.left=rect.left+'px';drop.style.top=rect.bottom+'px';drop.style.maxHeight=Math.max(120,innerHeight-rect.bottom-12)+'px';drop.hidden=false;trigger.setAttribute('aria-expanded','true')
}
const btn=(action,label,title='')=>'<button type="button" data-st="'+action+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+label+'</button>';
const dlg=el('dialog','st-modal');body.append(dlg);
function show(title,contents){dlg.innerHTML='<div class="st-head"><h2>'+title+'</h2>'+btn('close',icon('x'),'Zavrieť')+'</div>';dlg.append(contents);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
const timetable=()=>routes.map((r,i)=>'<div class="st-line"><b>'+days[i]+'</b><br>'+r+'</div>').join('');
const header=one('#header .header-top'),delivery=el('div','st-delivery');
function cityLabel(){delivery.innerHTML=btn('delivery',icon('truck')+'<span><small>'+(city?'Rozvoz · '+dayList(city).map(x=>x.slice(0,2)).join(', '):'Rozvoz do prevádzky')+'</small>'+(city||'Vybrať mesto')+'</span>'+icon('chevron-down'))}
cityLabel();one('.navigation-buttons',header)?.before(delivery);
function deliveryModal(){
 let box=el('div','st-schedule','<label>Mesto rozvozu<select><option value="">Vybrať mesto</option>'+cities.map(c=>'<option>'+c+'</option>').join('')+'</select></label><p class="st-days"></p><small>Rozvoz do okolitých obcí si overte na <a href="tel:+421907771731">0907 771 731</a>.</small>'+timetable());
 let s=one('select',box);s.value=city;
 const update=()=>one('.st-days',box).textContent=city?city+' · '+dayList(city).join(', '):'';
 s.onchange=()=>{city=s.value;write('city',city);cityLabel();update()};update();show('Rozvozné dni',box)
}
const nav=el('div','st-nav',btn('menu',icon('menu')+'Sortiment'+icon('chevron-down'))+btn('quick',icon('zap')+'Rýchla objednávka')+btn('favorites',icon('heart')+'Obľúbené')+'<a href="/kontakty/">Kontakt</a>'+btn('delivery',icon('truck'),'Rozvozné dni')+'<div class="st-switch">'+btn('net','Bez DPH')+btn('gross','S DPH')+'</div>');
one('#header').after(nav);
const search=one('#formSearchForm input[type=search]');if(search)search.placeholder='Názov alebo kód produktu…';
const actionButton=one('#formSearchForm button[type=submit]');if(actionButton){actionButton.innerHTML=icon('search');actionButton.setAttribute('aria-label','Hľadať')}
function sync(){
 body.classList.toggle('st-gross',gross);body.classList.toggle('st-list',rows);
 for(const [k,v] of Object.entries({gross,net:!gross,rows,grid:!rows}))all('[data-st="'+k+'"]').forEach(b=>b.setAttribute('aria-pressed',String(v)));
}
function quick(){
 const box=el('form','st-quick','<label>Názov alebo kód produktu<input required type="search" placeholder="Napríklad 8050" maxlength="120"></label><button class="st-primary">Vyhľadať produkt</button><p>V zozname produktov zadajte počet kusov a kliknite na Do košíka.</p>');
 box.onsubmit=e=>{e.preventDefault();const q=one('input',box).value.trim();if(q)location.assign('/vyhladavanie/?string='+encodeURIComponent(q))};show('Rýchla objednávka',box)
}
function favorites(){
 const box=el('div','st-favs');
 for(let [path,name] of Object.entries(favs)){
 if(!/^\/[a-z0-9_-]+\/$/i.test(path))continue;
 let row=el('div','st-line'),a=el('a','');a.href=path;a.textContent=name;row.append(a,el('span','',btn('remove',icon('x'),'Odstrániť')));box.append(row)
 }
 if(!box.children.length)box.textContent='Produkty si sem uložíte srdiečkom na karte. Zoznam zostane v tomto prehliadači.';
 show('Obľúbené produkty',box)
}
function hearts(){all('.st-heart button').forEach(b=>b.setAttribute('aria-pressed',String(!!favs[b.closest('.p').querySelector('a.name').pathname])))}
function tools(){
 return el('div','st-switch st-view',btn('grid',icon('grid-2x2'),'Karty')+btn('rows',icon('list'),'Riadky'))
}
const code=p=>one('.p-code',p)?.textContent.trim().split(/\s+/).pop();
function enhance(root){
 all('.products-block .p:not(.st-card)',root).forEach(p=>{
 const a=one('a.name',p),form=one('.p-tools form.pr-action',p);if(!a)return;
 p.classList.add('st-card');p.append(el('div','st-heart',btn('heart',icon('heart'),'Obľúbený produkt')));
 const c=one('.p-code',p);if(c)a.after(c);
 const amount=form&&one('input[name=amount][type=hidden]',form);
 if(amount&&one('.add-to-cart-button',form)&&/^\d+$/.test(amount.value)&&Number(amount.value)>0){
 const min=Number(amount.value),qty=el('div','st-qty',btn('minus',icon('minus'),'Ubrať')+btn('plus',icon('plus'),'Pridať'));
 amount.type='number';amount.min=min;amount.step=min;amount.required=true;amount.setAttribute('inputmode','numeric');amount.setAttribute('aria-label','Množstvo – '+a.textContent.trim());amount.addEventListener('focus',()=>amount.select());
 qty.lastChild.before(amount);form.prepend(qty)
 }
 });
 const list=one('#products.products-block');if(list&&!one('.st-view',list.parentNode)){const bar=el('div','st-controls','<b>Zobrazenie produktov</b>');bar.append(tools());list.before(bar)}
 hearts();sync()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-st]');if(!b)return;
 const key=b.dataset.st;
 switch(key){
 case 'menu':
 if(desktop.matches&&b===trigger){openDrop();if(e.detail===0)one('a',drop)?.focus({preventScroll:true})}
 else{closeAll();show('Sortiment',menu())}break;
 case 'delivery':deliveryModal();break;
 case 'quick':quick();break;
 case 'close':dlg.close();break;
 case 'favorites':favorites();break;
 case 'net':case 'gross':gross=key==='gross';write('gross',gross);sync();break;
 case 'rows':case 'grid':rows=key==='rows';write('rows',rows);sync();break;
 case 'minus':case 'plus':{let input=one('input',b.parentNode);if(key==='plus')input.stepUp();else input.stepDown();input.dispatchEvent(new Event('change',{bubbles:true}));break}
 case 'remove':delete favs[one('a',b.closest('.st-line')).pathname];write('favorites',favs);hearts();favorites();break;
 case 'heart':{let a=one('a.name',b.closest('.p'));if(favs[a.pathname])delete favs[a.pathname];else favs[a.pathname]=a.textContent.trim();write('favorites',favs);hearts();break}
 }
});
const help='<div class="st-help">Potrebujete poradiť?<a href="tel:+421907771731">'+icon('phone')+' 0907 771 731</a></div>';
async function homepage(){
 const before=one('.before-carousel');if(!before)return;
 let layout=el('div','st-home'),aside=el('aside','st-aside',help);aside.prepend(menu());
 const main=el('section','st-main','<div class="st-hero"><div>'+icon('truck')+' Rozvoz z Galanty</div><h1>Potraviny pre<br>vašu prevádzku</h1>'+btn('menu','Celý sortiment '+icon('arrow-right'))+'</div><div class="st-head"><h2>Výber pre vašu kuchyňu</h2></div><div class="products products-block st-products" aria-live="polite"></div><div class="st-about"><h2>Veľkosklad Šesták v Galante</h2><p>Už viac ako 20 rokov zásobujeme školy, nemocnice, reštaurácie a cateringové firmy. Potraviny rozvážame vlastnou dopravou priamo do vašej prevádzky.</p><a href="/kontakty/">Kontakty a rozvozné dni →</a></div>');
 one('.st-head',main).append(tools());layout.append(aside,main);before.before(layout);body.classList.add('st-home-ready');sync();
 const dest=one('.st-products',main);
 const sections=await Promise.allSettled(['mliecne-vyrobky-a-vajcia','mrazene-potraviny','ovocie-a-zelenina'].map(async slug=>{
 let response=await fetch('/'+slug+'/',{credentials:'same-origin'});if(!response.ok||new URL(response.url).origin!==location.origin)return [];
 const doc=new DOMParser().parseFromString(await response.text(),'text/html');return all('#products.products-block>.product',doc)
 }));
 let pool=sections.flatMap(r=>r.status==='fulfilled'?r.value:[]);
 for(let id of ['8050','81699','80341','8928','9079','1038','81463','5330','8808','36992','82165','36202']){
 const item=pool.find(p=>code(p)===id);if(!item)continue;
 all('script,iframe',item).forEach(n=>n.remove());all('img[data-src]',item).forEach(img=>{img.src=img.dataset.src;img.removeAttribute('data-src')});dest.append(document.importNode(item,true))
 }
 if(!dest.children.length){one('.st-head',main).remove();dest.replaceWith(menu())}else enhance(main)
}
if(body.classList.contains('type-index'))homepage();
if(one('.sestak-contact')&&!one('.st-contacts')){
 const c=el('div','st-contacts','<section><h2>Obchodní zástupcovia</h2>'+[['Silvia Poórová','0905 660 500','Bratislava a okolie'],['Martin Kosorín','0907 748 316','Levice, Banská Bystrica, Vráble, Zlaté Moravce, Topoľčany, Partizánske'],['Róbert Kováč','0917 946 674','Trnava, Nové Zámky, Komárno, Nitra, Topoľčany']].map(([n,t,r])=>'<div class="st-line"><b>'+n+'</b><br><a href="tel:'+t.replaceAll(' ','')+'">'+t+'</a><br>'+r+'</div>').join('')+'</section><section><h2>Rozvozné dni</h2>'+timetable()+'</section>');
 one('.sestak-contact-grid').after(c)
}
initMega();body.classList.add('st-ready');enhance(document);
let pending;
const content=one('#content');
if(content)new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches('.product,.products-block')||one('.products-block,.product',n))))){clearTimeout(pending);pending=setTimeout(()=>enhance(content),70)}}).observe(content,{subtree:true,childList:true});
})();
