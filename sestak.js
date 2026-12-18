/* Šesták – Shoptet Classic. Lucide icons, see LICENSE-icons.txt */
(()=>{
'use strict';
const one=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s)),body=document.body;
if(!body||!body.classList.contains('template-11')||body.classList.contains('st-ready')||!one('#header .header-top'))return;
const icons={"truck": "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" />\n  <path d=\"M15 18H9\" />\n  <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" />\n  <circle cx=\"17\" cy=\"18\" r=\"2\" />\n  <circle cx=\"7\" cy=\"18\" r=\"2\" />", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" />\n  <line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" />\n  <line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "milk": "<path d=\"M8 2h8\" />\n  <path d=\"M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2\" />\n  <path d=\"M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0\" />", "carrot": "<path d=\"M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46\" />\n  <path d=\"M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z\" />\n  <path d=\"M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z\" />", "croissant": "<path d=\"m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z\" />\n  <path d=\"m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83\" />\n  <path d=\"M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4\" />\n  <path d=\"m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2\" />\n  <path d=\"M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5\" />", "leaf": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" />\n  <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />", "fish": "<path d=\"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z\" />\n  <path d=\"M18 12v.5\" />\n  <path d=\"M16 17.93a9.77 9.77 0 0 1 0-11.86\" />\n  <path d=\"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33\" />\n  <path d=\"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4\" />\n  <path d=\"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98\" />", "beef": "<circle cx=\"12.5\" cy=\"8.5\" r=\"2.5\" />\n  <path d=\"M12.5 2a6.5 6.5 0 0 0-6.22 4.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3A6.5 6.5 0 0 0 12.5 2Z\" />\n  <path d=\"m18.5 6 2.19 4.5a6.48 6.48 0 0 1 .31 2 6.49 6.49 0 0 1-2.6 5.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5\" />", "glass-water": "<path d=\"M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z\" />\n  <path d=\"M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0\" />", "wheat": "<path d=\"M2 22 16 8\" />\n  <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" />\n  <path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" />\n  <path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" />\n  <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\" />\n  <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />\n  <path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />\n  <path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />", "snowflake": "<line x1=\"2\" x2=\"22\" y1=\"12\" y2=\"12\" />\n  <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\" />\n  <path d=\"m20 16-4-4 4-4\" />\n  <path d=\"m4 8 4 4-4 4\" />\n  <path d=\"m16 4-4 4-4-4\" />\n  <path d=\"m8 20 4-4 4 4\" />", "package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" />\n  <path d=\"M12 22V12\" />\n  <path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\" />\n  <path d=\"m7.5 4.27 9 5.15\" />", "spray-can": "<path d=\"M3 3h.01\" />\n  <path d=\"M7 5h.01\" />\n  <path d=\"M11 7h.01\" />\n  <path d=\"M3 7h.01\" />\n  <path d=\"M7 9h.01\" />\n  <path d=\"M3 11h.01\" />\n  <rect width=\"4\" height=\"4\" x=\"15\" y=\"5\" />\n  <path d=\"m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2\" />\n  <path d=\"m13 14 8-2\" />\n  <path d=\"m13 19 8-2\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "grid-2x2": "<path d=\"M12 3v18\" />\n  <path d=\"M3 12h18\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />", "list": "<path d=\"M3 12h.01\" />\n  <path d=\"M3 18h.01\" />\n  <path d=\"M3 6h.01\" />\n  <path d=\"M8 12h13\" />\n  <path d=\"M8 18h13\" />\n  <path d=\"M8 6h13\" />", "minus": "<path d=\"M5 12h14\" />", "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />", "arrow-right": "<path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />", "shopping-cart": "<circle cx=\"8\" cy=\"21\" r=\"1\" />\n  <circle cx=\"19\" cy=\"21\" r=\"1\" />\n  <path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\" />", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" />\n  <path d=\"m21 21-4.3-4.3\" />", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" />\n  <circle cx=\"12\" cy=\"10\" r=\"3\" />", "apple": "<path d=\"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z\" />\n  <path d=\"M10 2c1 .5 2 2 2 5\" />", "baby": "<path d=\"M9 12h.01\" />\n  <path d=\"M15 12h.01\" />\n  <path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\" />\n  <path d=\"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\" />", "flame": "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\" />", "soup": "<path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\" />\n  <path d=\"M7 21h10\" />\n  <path d=\"M19.5 12 22 6\" />\n  <path d=\"M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62\" />\n  <path d=\"M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62\" />\n  <path d=\"M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62\" />", "coffee": "<path d=\"M10 2v2\" />\n  <path d=\"M14 2v2\" />\n  <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" />\n  <path d=\"M6 2v2\" />", "droplets": "<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z\" />\n  <path d=\"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />", "citrus": "<path d=\"M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z\" />\n  <path d=\"M19.65 15.66A8 8 0 0 1 8.35 4.34\" />\n  <path d=\"m14 10-5.5 5.5\" />\n  <path d=\"M14 17.85V10H6.15\" />", "cup-soda": "<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\" />\n  <path d=\"M5 8h14\" />\n  <path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\" />\n  <path d=\"m12 8 1-6h2\" />", "candy": "<path d=\"m9.5 7.5-2 2a4.95 4.95 0 1 0 7 7l2-2a4.95 4.95 0 1 0-7-7Z\" />\n  <path d=\"M14 6.5v10\" />\n  <path d=\"M10 7.5v10\" />\n  <path d=\"m16 7 1-5 1.37.68A3 3 0 0 0 19.7 3H21v1.3c0 .46.1.92.32 1.33L22 7l-5 1\" />\n  <path d=\"m8 17-1 5-1.37-.68A3 3 0 0 0 4.3 21H3v-1.3a3 3 0 0 0-.32-1.33L2 17l5-1\" />", "cake-slice": "<circle cx=\"9\" cy=\"7\" r=\"2\" />\n  <path d=\"M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6\" />\n  <path d=\"M16 13H3\" />\n  <path d=\"M16 17H3\" />", "nut": "<path d=\"M12 4V2\" />\n  <path d=\"M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4\" />\n  <path d=\"M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z\" />", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" />\n  <path d=\"M7 2v20\" />\n  <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />", "amphora": "<path d=\"M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8\" />\n  <path d=\"M10 5H8a2 2 0 0 0 0 4h.68\" />\n  <path d=\"M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8\" />\n  <path d=\"M14 5h2a2 2 0 0 1 0 4h-.68\" />\n  <path d=\"M18 22H6\" />\n  <path d=\"M9 2h6\" />", "bean": "<path d=\"M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z\" />\n  <path d=\"M5.341 10.62a4 4 0 1 0 5.279-5.28\" />", "grape": "<path d=\"M22 5V2l-5.89 5.89\" />\n  <circle cx=\"16.6\" cy=\"15.89\" r=\"3\" />\n  <circle cx=\"8.11\" cy=\"7.4\" r=\"3\" />\n  <circle cx=\"12.35\" cy=\"11.65\" r=\"3\" />\n  <circle cx=\"13.91\" cy=\"5.85\" r=\"3\" />\n  <circle cx=\"18.15\" cy=\"10.09\" r=\"3\" />\n  <circle cx=\"6.56\" cy=\"13.2\" r=\"3\" />\n  <circle cx=\"10.8\" cy=\"17.44\" r=\"3\" />\n  <circle cx=\"5\" cy=\"19\" r=\"3\" />", "cooking-pot": "<path d=\"M2 12h20\" />\n  <path d=\"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" />\n  <path d=\"m4 8 16-4\" />\n  <path d=\"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8\" />", "hand-platter": "<path d=\"M12 3V2\" />\n  <path d=\"m15.4 17.4 3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5\" />\n  <path d=\"M2 14h12a2 2 0 0 1 0 4h-2\" />\n  <path d=\"M4 10h16\" />\n  <path d=\"M5 10a7 7 0 0 1 14 0\" />\n  <path d=\"M5 14v6a1 1 0 0 1-1 1H2\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" />\n  <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />"}, icon=n=>'<svg width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">'+icons[n]+'</svg>';
const nearby='Galanta|Sereď|Sládkovičovo|Šaľa|Matúškovo|Gáň|Kajal|Košúty|Veľká Mača|Malá Mača|Dolná Streda|Dolné Saliby|Dolný Chotár|Horné Saliby|Hoste|Jelka|Jánovce|Kráľov Brod|Mostová|Pata|Pusté Sady|Pusté Úľany|Tomášikovo|Topoľnica|Trstice|Veľké Úľany|Veľký Grob|Vinohrady nad Váhom|Vozokany|Váhovce|Zemianske Sady|Čierna Voda|Čierny Brod|Šalgočka|Šintava|Šoporňa|Abrahám|Diakovce|Tešedíkovo|Kráľová nad Váhom|Neded|Vlčany|Selice|Trnovec nad Váhom|Dlhá nad Váhom|Veča|Hody|Nebojsa|Javorinka'.split('|'),localDays=[0,1,2,3,4],isNearby=c=>nearby.includes(c);
const routes=['Zlaté Moravce, Nitra, Levice, Dobšiná, Rimavská Sobota, Veľký Krtíš, Lučenec, Jelšava, Banská Bystrica, Zvolen a okolie','Bratislava a okolie, Žilina, Martin, Dolný Kubín, Trenčín, Trnava','Dunajská Streda, Senec a okolie, Nitra, Topoľčany, Partizánske','Levice, Rimavská Sobota, Veľký Krtíš, Lučenec, Jelšava, Záhorie','Nové Zámky a okolie, Bratislava, Nitra, Trenčín, Piešťany, Trnava'],days=['Pondelok','Utorok','Streda','Štvrtok','Piatok'],otherCities=[...new Set(routes.join(', ').replaceAll(' a okolie','').split(', '))].sort((a,b)=>a.localeCompare(b,'sk')),cities=[...nearby,...otherCities.filter(c=>!isNearby(c))],dayList=c=>isNearby(c)?localDays.map(i=>days[i]):days.filter((d,i)=>routes[i].split(', ').some(x=>x.replace(' a okolie','')===c));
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
const checkout=body.classList.contains('ordering-process');
if(!categories.length&&!checkout)return;
const desktop=matchMedia('(min-width:992px)');
const subIcons={'kompoty':'apple','zeleninove':'carrot','ovocne':'baby','omacky':'flame','korenie':'leaf','bujony':'package','polievky':'soup','masove':'beef','kava':'coffee','voda':'droplets','dzusy':'citrus','caj':'cup-soda','sirupy':'glass-water','cukor':'candy','muka':'cake-slice','susene':'nut','cestoviny':'utensils','oleje':'amphora','cerealie':'wheat','ryza':'bean','dzemy':'grape','prilohy':'cooking-pot','mrazena':'snowflake','hotove':'hand-platter'};
const fly=el('section','st-fly');
fly.id='st-fly';fly.hidden=true;body.append(fly);
let active=null,closing,switching;
const linkTo=(a,cls)=>{let l=el('a',cls);l.href=a.href;l.textContent=a.textContent.trim();return l};
function subVisual(l,pic){
 const url=pic?.dataset.src||pic?.src;
 if(url&&!/folder\.svg|missing|placeholder/i.test(url)){const im=new Image();im.src=url;im.alt='';l.prepend(im)}
 else l.prepend(el('span','st-subicon',icon(subIcons[l.pathname.split('/')[1].split('-')[0]]||'package')));
}
function categoryTiles(root){
 for(const list of all('.category-top ul.subcategories',root)){
  const links=all(':scope > li > a',list);
  if(!links.length)continue;
  const parent=byPath.get(location.pathname);
  const pictures=new Map();
  if(parent)for(const li of all(':scope > .menu-level-2 > li',parent.parentElement)){
   const child=one(':scope > div > a:not(.menu-image),:scope > a:not(.menu-image)',li);
   if(child)pictures.set(child.pathname,one('.menu-image img',li))
  }
  for(const a of links){
   const pic=pictures.has(a.pathname)?pictures.get(a.pathname):one('.image img',a);
   const name=el('span','st-cat-label');name.textContent=(one('.text',a)||a).textContent.trim();
   a.replaceChildren(name);a.classList.add('st-subitem');subVisual(a,pic);
   a.parentElement.className='st-subgroup'
  }
  list.classList.remove('subcategories','with-image');list.classList.add('st-subgrid','st-category-tiles')
 }
}
function submenu(a){
 const content=el('div','st-subcontent'),head=el('div','st-subhead'),title=linkTo(a,'st-subtitle'),more=linkTo(a,'st-suball');
 more.textContent='Zobraziť všetko';more.append(el('span','',icon('arrow-right')));head.append(title,more);
 const grid=el('div','st-subgrid');
 for(const li of all(':scope > .menu-level-2 > li',a.parentElement)){
 const child=one(':scope > div > a:not(.menu-image),:scope > a:not(.menu-image)',li);if(!child)continue;
 const group=el('div','st-subgroup'),l=linkTo(child,'st-subitem');
 subVisual(l,one('.menu-image img',li));
 group.append(l);
 for(const deep of all('.menu-level-3 a',li))group.append(linkTo(deep,'st-deep'));
 grid.append(group)
 }
 content.append(head,grid);return content
}
function hold(){clearTimeout(closing);clearTimeout(switching)}
function closeFly(){hold();active?.querySelector('button')?.setAttribute('aria-expanded','false');active?.classList.remove('st-open');active=null;fly.hidden=true}
function leave(){hold();closing=setTimeout(closeFly,210)}
function positionFly(){
 if(!active)return;
 const r=active.getBoundingClientRect(),edge=active.parentNode.getBoundingClientRect().right;
 if(r.bottom<0||r.top>innerHeight)return closeFly();
 fly.style.left=Math.floor(edge-1)+'px';fly.style.width=Math.min(800,innerWidth-edge-20)+'px';
 fly.style.top=Math.max(8,Math.min(r.top,innerHeight-fly.offsetHeight-12))+'px'
}
function reveal(row,a){
 hold();if(active===row)return;closeFly();
 if(!one('button',row))return;
 active=row;row.classList.add('st-open');one('button',row).setAttribute('aria-expanded','true');
 fly.replaceChildren(submenu(a));fly.hidden=false;positionFly()
}
function menu(){
 const box=el('div','st-links st-tree');
 categories.forEach(a=>{
 const row=el('div','st-entry'),l=linkTo(a,(a.pathname===location.pathname||all('.menu-level-2 a',a.parentElement).some(x=>x.pathname===location.pathname))?'st-active':'');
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
 const side=one('.sidebar .box-categories');
 if(side){const tree=menu();const brand=one('a[href="/znacka/"]',side);if(brand)tree.append(linkTo(brand,''));tree.classList.add('st-side-tree');side.before(tree)}
 fly.onpointerenter=fly.onfocusin=hold;fly.onpointerleave=leave;
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.st-tree,.st-fly,[data-st=menu]'))closeFly()});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.st-tree,.st-fly,[data-st=menu]'))closeFly()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!fly.hidden){active?.querySelector('a')?.focus({preventScroll:true});closeFly()}});
 window.addEventListener('resize',closeFly);
 window.addEventListener('scroll',positionFly,{passive:true});
 one('.st-aside')?.addEventListener('scroll',positionFly)
}
const btn=(action,label,title='')=>'<button type="button" data-st="'+action+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+label+'</button>';
const dlg=el('dialog','st-modal');body.append(dlg);
function show(title,contents){dlg.innerHTML='<div class="st-head"><h2>'+title+'</h2>'+btn('close',icon('x'),'Zavrieť')+'</div>';dlg.append(contents);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
const timetable=()=>routes.map((r,i)=>'<div class="st-line"><b>'+days[i]+'</b><br>'+r+'</div>').join('');
const header=one('#header .header-top'),delivery=el('div','st-delivery');
function cityLabel(){delivery.innerHTML=btn('delivery',icon('truck')+'<span><small>'+(city?isNearby(city)?'Termín na potvrdenie':'Rozvoz · '+dayList(city).map(x=>x.slice(0,2)).join(', '):'Rozvoz do prevádzky')+'</small>'+(city||'Vybrať mesto')+'</span>'+icon('chevron-down'))}
cityLabel();one('.navigation-buttons',header)?.before(delivery);
function deliveryModal(){
 let box=el('div','st-schedule','<label>Mesto rozvozu<select><option value="">Vybrať mesto</option>'+cities.map(c=>'<option>'+c+'</option>').join('')+'</select></label><p class="st-days"></p><small>Rozvoz do okolitých obcí si overte na <a href="tel:+421907771731">0907 771 731</a>.</small>'+timetable());
 let s=one('select',box);s.value=city;
 const update=()=>one('.st-days',box).textContent=city?isNearby(city)?city+' · Požadovaný termín musí potvrdiť predajca.':city+' · '+dayList(city).join(', '):'';
 s.onchange=()=>{city=s.value;write('city',city);cityLabel();signalDetail();update()};update();show('Rozvozné dni',box)
}
const nav=el('div','st-nav',btn('favorites',icon('heart')+'Obľúbené')+'<a href="/kontakty/">Kontakt</a>'+btn('delivery',icon('truck'),'Rozvozné dni')+'<div class="st-switch">'+btn('net','Bez DPH')+btn('gross','S DPH')+'</div>');
if(checkout){
 nav.classList.add('st-order-nav');
 nav.innerHTML='<a href="/">← Späť do obchodu</a><a href="/kontakty/">Kontakt</a>'+btn('delivery',icon('truck'),'Rozvozné dni');
 const holder=one('.navigation-buttons',header);
 if(holder&&!one('.cart-count',holder)){
  const cart=el('a','st-cart-link',icon('shopping-cart')+'Košík');cart.href='/kosik/';holder.append(cart)
 }
}
one('#header').after(nav);
const signature=one('#footer #signature');
if(signature&&!one('.st-credit',signature)){
 signature.append(el('span','st-credit','Dizajn a vývoj <a href="https://adatelier.sk/" target="_blank" rel="noopener"><img alt="Adatelier" width="94" height="17" src="data:image/svg+xml,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20id%3D%22Layer_1%22%20data-name%3D%22Layer%201%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20567.38%2099.67%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3Cstyle%3E%0A%20%20%20%20%20%20.cls-1%20%7B%0A%20%20%20%20%20%20%20%20fill%3A%20%23231f20%3B%0A%20%20%20%20%20%20%7D%0A%0A%20%20%20%20%20%20.cls-2%20%7B%0A%20%20%20%20%20%20%20%20isolation%3A%20isolate%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%3C%2Fstyle%3E%0A%20%20%3C%2Fdefs%3E%0A%20%20%3Cg%20class%3D%22cls-2%22%3E%0A%20%20%20%20%3Cg%20class%3D%22cls-2%22%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M35.96%2C26.39h.34c7.29%2C0%2C14.13%2C2.19%2C20.51%2C6.56%2C1.28.87%2C2.69%2C2.03%2C4.24%2C3.49%2C1.59%2C1.6%2C2.69%2C2.8%2C3.28%2C3.62%2C1.28%2C1.64%2C2.28%2C3.08%2C3.01%2C4.31%2C3.33%2C5.88%2C4.99%2C12.06%2C4.99%2C18.53v35h-8.61v-35.34c0-4.65-1.28-9.25-3.83-13.81-3.33-5.51-8.04-9.48-14.15-11.9-3.1-1.14-6.29-1.71-9.57-1.71-6.93%2C0-13.1%2C2.42-18.53%2C7.25-1.69%2C1.64-2.83%2C2.89-3.42%2C3.76-3.74%2C5.1-5.61%2C10.73-5.61%2C16.88%2C0%2C6.79%2C2.28%2C12.92%2C6.84%2C18.39%2C1.78%2C1.87%2C2.83%2C2.89%2C3.14%2C3.08%2C5.2%2C4.28%2C11.05%2C6.43%2C17.57%2C6.43h.07c6.2%2C0%2C11.87-2.01%2C17.02-6.02.73-.5%2C1.89-1.6%2C3.49-3.28%2C1.69-2.05%2C2.85-3.71%2C3.49-4.99h.07v13.67c-3.24%2C2.92-6.81%2C5.17-10.73%2C6.77-4.33%2C1.73-8.75%2C2.6-13.26%2C2.6h-.34c-6.65%2C0-13.01-1.87-19.07-5.61-1.46-.91-3.12-2.19-4.99-3.83-1.69-1.64-2.8-2.83-3.35-3.55-1.19-1.46-2.14-2.76-2.87-3.9-3.78-6.15-5.67-12.69-5.67-19.62v-.34c0-6.97%2C1.96-13.58%2C5.88-19.82.96-1.5%2C2.16-3.08%2C3.62-4.72%2C1.41-1.5%2C2.55-2.62%2C3.42-3.35%2C1.91-1.55%2C3.53-2.69%2C4.85-3.42%2C5.74-3.42%2C11.8-5.13%2C18.18-5.13Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M150.6%2C0h8.61s.07.02.07.07v63.16c0%2C6.97-1.98%2C13.58-5.95%2C19.82-.91%2C1.41-2.07%2C2.92-3.49%2C4.51-1.78%2C1.87-3.03%2C3.08-3.76%2C3.62-1.87%2C1.5-3.71%2C2.78-5.54%2C3.83-5.7%2C3.1-11.6%2C4.65-17.71%2C4.65h-.34c-7.11%2C0-13.79-2.01-20.03-6.02-1.64-1.05-3.33-2.42-5.06-4.1-1.73-1.64-2.83-2.83-3.28-3.55-1.46-1.78-2.71-3.65-3.76-5.61-2.92-5.47-4.38-11.21-4.38-17.23v-.27c0-7.38%2C2.19-14.31%2C6.56-20.78.87-1.28%2C2.07-2.76%2C3.62-4.44%2C2.05-2%2C3.6-3.35%2C4.65-4.03%2C1.37-1.05%2C2.78-1.96%2C4.24-2.73%2C5.51-3.01%2C11.32-4.51%2C17.43-4.51h.27c7.47%2C0%2C14.45%2C2.23%2C20.92%2C6.7%2C1.09.78%2C2.21%2C1.66%2C3.35%2C2.67v13.74h-.07c-.73-1.5-2.1-3.37-4.1-5.61-1.73-1.78-3.03-2.94-3.9-3.49-4.97-3.51-10.41-5.26-16.34-5.26h-.07c-6.75%2C0-12.85%2C2.3-18.32%2C6.9-1.87%2C1.78-2.89%2C2.85-3.08%2C3.21-4.28%2C5.29-6.43%2C11.21-6.43%2C17.77s2.3%2C12.96%2C6.9%2C18.39c1.78%2C1.87%2C2.85%2C2.89%2C3.21%2C3.08%2C5.24%2C4.28%2C11.17%2C6.43%2C17.77%2C6.43%2C6.11%2C0%2C11.71-1.87%2C16.82-5.61.87-.64%2C2.12-1.78%2C3.76-3.42%2C1.05-1.23%2C1.57-1.87%2C1.57-1.91%2C1.32-1.78%2C2.26-3.28%2C2.8-4.51%2C1.96-4.01%2C2.94-8%2C2.94-11.96V.07s.02-.07.07-.07Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M208.91%2C26.39h.34c7.29%2C0%2C14.13%2C2.19%2C20.51%2C6.56%2C1.28.87%2C2.69%2C2.03%2C4.24%2C3.49%2C1.59%2C1.6%2C2.69%2C2.8%2C3.28%2C3.62%2C1.28%2C1.64%2C2.28%2C3.08%2C3.01%2C4.31%2C3.33%2C5.88%2C4.99%2C12.06%2C4.99%2C18.53v35h-8.61v-35.34c0-4.65-1.28-9.25-3.83-13.81-3.33-5.51-8.04-9.48-14.15-11.9-3.1-1.14-6.29-1.71-9.57-1.71-6.93%2C0-13.1%2C2.42-18.53%2C7.25-1.69%2C1.64-2.83%2C2.89-3.42%2C3.76-3.74%2C5.1-5.61%2C10.73-5.61%2C16.88%2C0%2C6.79%2C2.28%2C12.92%2C6.84%2C18.39%2C1.78%2C1.87%2C2.83%2C2.89%2C3.14%2C3.08%2C5.2%2C4.28%2C11.05%2C6.43%2C17.57%2C6.43h.07c6.2%2C0%2C11.87-2.01%2C17.02-6.02.73-.5%2C1.89-1.6%2C3.49-3.28%2C1.69-2.05%2C2.85-3.71%2C3.49-4.99h.07v13.67c-3.24%2C2.92-6.81%2C5.17-10.73%2C6.77-4.33%2C1.73-8.75%2C2.6-13.26%2C2.6h-.34c-6.65%2C0-13.01-1.87-19.07-5.61-1.46-.91-3.12-2.19-4.99-3.83-1.69-1.64-2.8-2.83-3.35-3.55-1.19-1.46-2.14-2.76-2.87-3.9-3.78-6.15-5.67-12.69-5.67-19.62v-.34c0-6.97%2C1.96-13.58%2C5.88-19.82.96-1.5%2C2.16-3.08%2C3.62-4.72%2C1.41-1.5%2C2.55-2.62%2C3.42-3.35%2C1.91-1.55%2C3.53-2.69%2C4.85-3.42%2C5.74-3.42%2C11.8-5.13%2C18.18-5.13Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M267.76%2C0h8.68v27.82h13.12s.07.02.07.07v8.68s-.02.07-.07.07h-13.12v45.32c0%2C3.37%2C1.5%2C5.99%2C4.51%2C7.86%2C1.41.68%2C2.57%2C1.03%2C3.49%2C1.03%2C0%2C.04.52.07%2C1.57.07h7.93s.07.02.07.07v8.61s-.02.07-.07.07h-8.82c-4.01%2C0-7.7-1.35-11.07-4.03-4.24-3.69-6.36-8.23-6.36-13.6v-45.46h-8.68s-.07-.02-.07-.07v-8.61s.02-.07.07-.07h8.68V.07s.02-.07.07-.07Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M344.19%2C26.39h.27c6.88%2C0%2C13.35%2C1.87%2C19.41%2C5.61%2C6.88%2C4.42%2C11.83%2C10.55%2C14.83%2C18.39%2C1.5%2C4.15%2C2.26%2C8.32%2C2.26%2C12.51v.34c0%2C1.5-.09%2C2.89-.27%2C4.17h-60.43s-.07-.02-.07-.07v-8.61l.07-.07h51.61c-.27-1.55-.59-2.92-.96-4.1-.82-2.28-1.69-4.17-2.6-5.67-3.37-5.65-8.18-9.66-14.42-12.03-3.14-1.14-6.36-1.71-9.64-1.71-6.11%2C0-11.71%2C1.89-16.82%2C5.67-.78.55-1.94%2C1.62-3.49%2C3.21-1.23%2C1.32-2.21%2C2.53-2.94%2C3.62-3.1%2C4.83-4.65%2C9.96-4.65%2C15.38%2C0%2C5.88%2C1.78%2C11.35%2C5.33%2C16.41.73%2C1%2C1.78%2C2.21%2C3.14%2C3.62.14.09.59.5%2C1.37%2C1.23%2C5.38%2C4.42%2C11.39%2C6.63%2C18.05%2C6.63h.14c5.33%2C0%2C10.34-1.48%2C15.04-4.44%2C1.09-.68%2C2.32-1.64%2C3.69-2.87.09%2C0%2C.8-.71%2C2.12-2.12%2C1.55-1.87%2C2.67-3.44%2C3.35-4.72l.21-.41h.07c.14.04%2C2.64%2C1.39%2C7.52%2C4.03.04.04.09.07.14.07%2C0%2C.18-.71%2C1.32-2.12%2C3.42-.82%2C1.28-2.21%2C2.96-4.17%2C5.06-2.01%2C1.87-3.67%2C3.26-4.99%2C4.17-6.43%2C4.38-13.35%2C6.56-20.78%2C6.56h-.34c-6.75%2C0-13.12-1.85-19.14-5.54-6.93-4.33-11.92-10.41-14.97-18.25-1.55-4.24-2.32-8.48-2.32-12.71v-.27c0-7.43%2C2.21-14.38%2C6.63-20.85.91-1.37%2C2.28-3.01%2C4.1-4.92%2C2-1.91%2C3.71-3.35%2C5.13-4.31%2C6.38-4.28%2C13.26-6.43%2C20.64-6.43Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M394.71%2C0h8.75s.07.02.07.07v97.89s-.02.07-.07.07h-8.75s-.07-.02-.07-.07V.07s.02-.07.07-.07Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M424.51%2C0c2.32%2C0%2C4.28.98%2C5.88%2C2.94.96%2C1.32%2C1.44%2C2.76%2C1.44%2C4.31v.07c0%2C2.55-1.19%2C4.63-3.55%2C6.22-1.23.68-2.48%2C1.03-3.76%2C1.03-2.46%2C0-4.51-1.09-6.15-3.28-.78-1.28-1.16-2.6-1.16-3.96v-.07c0-2.46%2C1.09-4.49%2C3.28-6.08%2C1.28-.77%2C2.62-1.16%2C4.03-1.16ZM428.89%2C28.03v69.93s-.02.07-.07.07h-8.61s-.07-.02-.07-.07V28.03h8.75Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M482%2C26.39h.27c6.88%2C0%2C13.35%2C1.87%2C19.41%2C5.61%2C6.88%2C4.42%2C11.83%2C10.55%2C14.83%2C18.39%2C1.5%2C4.15%2C2.26%2C8.32%2C2.26%2C12.51v.34c0%2C1.5-.09%2C2.89-.27%2C4.17h-60.43s-.07-.02-.07-.07v-8.61l.07-.07h51.61c-.27-1.55-.59-2.92-.96-4.1-.82-2.28-1.69-4.17-2.6-5.67-3.37-5.65-8.18-9.66-14.42-12.03-3.14-1.14-6.36-1.71-9.64-1.71-6.11%2C0-11.71%2C1.89-16.82%2C5.67-.78.55-1.94%2C1.62-3.49%2C3.21-1.23%2C1.32-2.21%2C2.53-2.94%2C3.62-3.1%2C4.83-4.65%2C9.96-4.65%2C15.38%2C0%2C5.88%2C1.78%2C11.35%2C5.33%2C16.41.73%2C1%2C1.78%2C2.21%2C3.14%2C3.62.14.09.59.5%2C1.37%2C1.23%2C5.38%2C4.42%2C11.39%2C6.63%2C18.05%2C6.63h.14c5.33%2C0%2C10.34-1.48%2C15.04-4.44%2C1.09-.68%2C2.32-1.64%2C3.69-2.87.09%2C0%2C.8-.71%2C2.12-2.12%2C1.55-1.87%2C2.67-3.44%2C3.35-4.72l.21-.41h.07c.14.04%2C2.64%2C1.39%2C7.52%2C4.03.04.04.09.07.14.07%2C0%2C.18-.71%2C1.32-2.12%2C3.42-.82%2C1.28-2.21%2C2.96-4.17%2C5.06-2.01%2C1.87-3.67%2C3.26-4.99%2C4.17-6.43%2C4.38-13.35%2C6.56-20.78%2C6.56h-.34c-6.75%2C0-13.12-1.85-19.14-5.54-6.93-4.33-11.92-10.41-14.97-18.25-1.55-4.24-2.32-8.48-2.32-12.71v-.27c0-7.43%2C2.21-14.38%2C6.63-20.85.91-1.37%2C2.28-3.01%2C4.1-4.92%2C2-1.91%2C3.71-3.35%2C5.13-4.31%2C6.38-4.28%2C13.26-6.43%2C20.64-6.43Z%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M558.43%2C26.39h8.89s.07.02.07.07v8.61s-.02.07-.07.07h-8.68c-4.19%2C0-7.98%2C1.39-11.35%2C4.17-1.41%2C1.37-2.23%2C2.23-2.46%2C2.6-1.14%2C1.55-1.89%2C2.87-2.26%2C3.97-.91%2C1.96-1.37%2C4.49-1.37%2C7.59v44.5s-.02.07-.07.07h-8.61s-.07-.02-.07-.07v-45.53c0-5.51%2C1.69-10.64%2C5.06-15.38.64-.91%2C1.78-2.19%2C3.42-3.83%2C2.73-2.42%2C5.56-4.15%2C8.48-5.2%2C2.96-1.09%2C5.97-1.64%2C9.02-1.64Z%22%2F%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fg%3E%0A%3C%2Fsvg%3E"></a>'))
}
// Keep the preview in sync when Shoptet replaces the cart or header.
function syncPreview(){
 const panel=one('#cart-widget'),price=one('[data-testid="headerCartPrice"]',header)?.textContent.trim();
 if(!panel)return;
 const count=all('.cart-widget-product',panel).length;
 panel.dataset.stHeading=String(count);
 const box=one('.cart-widget-inner',panel),footer=one('.cart-widget-button',panel);
 if(!box||!footer)return;
 let title=one('.st-preview-title',box),total=one('.st-preview-total',footer);
 if(!count){title?.remove();total?.remove();return}
 if(!title){title=el('div','st-preview-title','Nákupný košík');box.prepend(title)}
 if(!price){total?.remove();return}
 if(!total){total=el('div','st-preview-total','<span>Spolu</span><b></b>');footer.prepend(total)}
 const value=one('b',total);if(value.textContent!==price)value.textContent=price
}
const previewRoot=one('#cart-widget')?.parentElement;
if(previewRoot){
 const watchCart=new MutationObserver(syncPreview);
 for(const root of [previewRoot,header])watchCart.observe(root,{childList:true,subtree:true,characterData:true});
 syncPreview()
}
const signIn=one('a[data-testid="signin"]'),signUp=one('a[data-testid="signup"]');
const profile=one('a[data-testid="customerCenter"],a.top-nav-button-account,a[href="/klient/"]');
if(signIn||profile||one('button[data-testid="signin"]')){
 const account=el('div','st-account','<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/></svg>');
 const link=(href,label)=>{const a=document.createElement('a');a.href=href;a.rel='nofollow';a.textContent=label;account.append(a)};
 if(signIn||one('button[data-testid="signin"]')){
  link(signIn?.href||'/login/','Prihlásenie');
  if(signUp)link(signUp.href,'Registrácia')
 }else link(profile.href,'Môj účet');
 const desktop=matchMedia('(min-width:992px)');
 const place=()=>desktop.matches&&delivery.isConnected?delivery.after(account):nav.before(account);
 place();desktop.addEventListener('change',place)
}
const search=one('#formSearchForm input[type=search]');if(search)search.placeholder='Názov alebo kód produktu…';
const actionButton=one('#formSearchForm button[type=submit]');if(actionButton){actionButton.innerHTML=icon('search');actionButton.setAttribute('aria-label','Hľadať')}

// Search is backed by the native Shoptet form and its current catalog.
function setupStoreSearch(input){
 const form=input.form,w=one('.search-whisperer',form);
 if(!w)return;
 const key='st-search-recent',terms=()=>{try{return JSON.parse(sessionStorage.getItem(key)||'[]').filter(x=>typeof x==='string')}catch{return []}};
 const remember=()=>{const q=input.value.trim();if(q.length<2||q.length>90)return;try{sessionStorage.setItem(key,JSON.stringify([q,...terms().filter(x=>x.toLowerCase()!==q.toLowerCase())].slice(0,4)))}catch{}};
 const button=(label,cls,fn)=>{const b=el('button',cls);b.type='button';b.textContent=label;b.onclick=fn;return b};
 const go=q=>{input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}));remember();form.requestSubmit()};
 const clear=button('×','adtlr-search-clear',()=>{input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();start()});
 clear.setAttribute('aria-label','Vymazať hľadaný výraz');
 const quick=el('div','adtlr-search-quick'),live=el('span','sr-only');
 live.setAttribute('role','status');quick.hidden=true;form.append(clear,quick,live);
 const examples=['Jogurt','Hranolky','Ryža','Olej'];
 function chips(target,items){const group=el('div','adtlr-search-chips');items.forEach(q=>group.append(button(q,'adtlr-search-chip',()=>go(q))));target.append(group)}
 function start(){
  clear.hidden=!input.value;
  quick.hidden=!!input.value.trim()||document.activeElement!==input;
  if(quick.hidden)return;
  w.classList.remove('active');quick.replaceChildren();
  const recent=terms();
  if(recent.length){
   const head=el('div','adtlr-search-label','Posledné hľadania');
   head.append(button('Vymazať','adtlr-search-forget',()=>{try{sessionStorage.removeItem(key)}catch{}input.focus();start()}));
   quick.append(head);chips(quick,recent)
  }
  quick.append(el('div','adtlr-search-label','Skúste vyhľadať'));chips(quick,examples)
 }
 const close=()=>{quick.hidden=true;w.classList.remove('active');reset()};
 function reset(){one('.adtlr-search-on',form)?.classList.remove('adtlr-search-on');input.removeAttribute('aria-activedescendant')}
 function fit(){
  const r=form.getBoundingClientRect(),v=window.visualViewport;
  form.style.setProperty('--adtlr-search-room',Math.max(128,(v?.height||innerHeight)+(v?.offsetTop||0)-r.bottom-18)+'px');
  form.style.setProperty('--adtlr-search-width',Math.max(r.width,Math.min(560,innerWidth-r.left-12))+'px')
 }
 input.setAttribute('enterkeyhint','search');input.setAttribute('aria-autocomplete','list');
 input.addEventListener('focus',()=>{fit();start()});input.addEventListener('click',start);
 input.addEventListener('input',()=>{reset();start();w.classList.remove('active')});
 form.addEventListener('submit',e=>{if(!input.value.trim()){e.preventDefault();input.focus();start()}else remember()});
 form.addEventListener('click',e=>{if(e.target.closest('.search-whisperer a'))remember()});
 document.addEventListener('pointerdown',e=>{if(!form.contains(e.target))close()});
 form.addEventListener('focusout',e=>{if(e.relatedTarget&&!form.contains(e.relatedTarget))close()});
 window.visualViewport?.addEventListener('resize',fit);window.addEventListener('resize',fit);
 input.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  const items=all('.search-whisperer.active a,.search-whisperer.active .adtlr-search-all,.adtlr-search-quick:not([hidden]) .adtlr-search-chip',form).filter(a=>a.getClientRects().length);
  const i=items.findIndex(a=>a.classList.contains('adtlr-search-on'));
  if(e.key==='Escape'){close();return}
  if(!items.length)return;
  if(e.key==='Enter'&&i>=0){e.preventDefault();e.stopImmediatePropagation();items[i].click();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();e.stopImmediatePropagation();reset();
  const n=e.key==='ArrowDown'?(i+1)%items.length:i<=0?items.length-1:i-1;
  const next=items[n];next.classList.add('adtlr-search-on');next.id||='adtlr-search-item-'+n;input.setAttribute('aria-activedescendant',next.id);next.scrollIntoView({block:'nearest'})
 },true);
 const update=()=>{
  reset();fit();w.scrollTop=0;
  const empty=one('.search-whisperer-empty',w),rows=all('.search-whisperer-products li',w);
  if(empty){
   empty.textContent='Nič sme nenašli. Skúste kratší názov alebo kód produktu.';
   live.textContent=empty.textContent;return
  }
  if(!w.children.length)return;
  if(rows.length&&!one('.whisperer-trigger,.adtlr-search-all',w)){
   const tail=el('div','search-whisperer-documents text-center');
   tail.append(button('Zobraziť výsledky','adtlr-search-all',()=>go(input.value.trim())));w.append(tail)
  }
  const q=input.value.trim();
  if(q.length>1)for(const name of all('.p-name',w)){
   const t=name.textContent.trim(),i=t.toLowerCase().indexOf(q.toLowerCase());
   if(i<0)continue;
   const mark=el('mark','');mark.textContent=t.slice(i,i+q.length);name.replaceChildren(t.slice(0,i),mark,t.slice(i+q.length))
  }
  live.textContent='Počet návrhov produktov: '+rows.length
 };
 const observer=new MutationObserver(()=>{observer.disconnect();try{update()}finally{observer.observe(w,{childList:true})}});
 observer.observe(w,{childList:true});clear.hidden=!input.value;
 if(!body.classList.contains('type-search'))return;
 const heading=one('#content>h2'),found=one('#products-found');
 if(!heading||!found)return;
 const edit=()=>{if(!input.getClientRects().length)one('.responsive-tools [data-target="search"]')?.click();input.focus();input.select()};
 const bar=el('div','adtlr-search-result-head');heading.before(bar);bar.append(heading,button('Upraviť hľadanie','adtlr-search-edit',edit));
 if(!one('.products-block',found)&&one('.search-products-heading',found)){
  found.classList.add('adtlr-search-empty');
  found.append(el('p','','Skontrolujte kód produktu alebo skúste kratší názov bez gramáže.'),button('Hľadať znova','adtlr-search-retry',edit));chips(found,examples)
 }
}
if(search){
 const readySearch=()=>{if(!one('.search-whisperer',search.form))return false;setupStoreSearch(search);return true};
 if(!readySearch()){
  const initSearch=new MutationObserver(()=>{if(readySearch())initSearch.disconnect()});
  initSearch.observe(search.form,{childList:true,subtree:true})
 }
}

function signalDetail(){document.dispatchEvent(new Event('st:detail'))}
function sync(){
 signalDetail();
 body.classList.toggle('st-gross',gross);body.classList.toggle('st-list',rows);
 for(const [k,v] of Object.entries({gross,net:!gross,rows,grid:!rows}))all('[data-st="'+k+'"]').forEach(b=>b.setAttribute('aria-pressed',String(v)));
}
function favoriteBuy(source,name){
 const field=one('input[name=amount]',source);
 if(!field||field.disabled||field.readOnly||!one('.add-to-cart-button:not(:disabled)',source)||
    one('select[name^=parameter],.variant-list,.variant-parameters input,.variant-fields,[required]:not([name=amount])',source))return;
 const form=el('form','pr-action csrf-enabled st-fav-buy');
 form.method='post';form.action='/action/Cart/addCartItem/';
 for(const key of ['language','priceId','productId']){
  const input=one('input[name="'+key+'"]',source);
  if(!input?.value||(key!=='language'&&!/^[1-9]\d*$/.test(input.value)))return;
  const copy=el('input','');copy.type='hidden';copy.name=key;copy.value=input.value;form.append(copy)
 }
 const qty=el('div','st-qty',btn('minus',icon('minus'),'Ubrať')+btn('plus',icon('plus'),'Pridať'));
 const amount=el('input','');amount.type='number';amount.name='amount';amount.required=true;
 amount.min=Number(field.min)>0?field.min:field.defaultValue||'1';
 amount.step=Number(field.step)>0?field.step:'1';amount.max=field.max;
 amount.value=field.defaultValue||amount.min;
 amount.inputMode=Number.isInteger(+amount.step)?'numeric':'decimal';
 amount.setAttribute('aria-label','Množstvo – '+name);amount.onfocus=()=>amount.select();
 qty.lastChild.before(amount);
 const add=el('button','btn btn-cart add-to-cart-button',icon('shopping-cart')+'Do košíka');
 add.type='submit';add.setAttribute('aria-label','Do košíka – '+name);
 form.append(qty,add);
 form.addEventListener('submit',e=>{
  if(!amount.checkValidity()||!(+amount.value>0)){e.preventDefault();e.stopPropagation();return}
  dlg.close()
 });
 return form
}
function favorites(){
 const box=el('div','st-favs'),queue=[];
 for(const [path,name] of Object.entries(favs)){
  if(!/^\/[a-z0-9_-]+\/$/i.test(path))continue;
  const row=el('div','st-line'),a=el('a',''),slot=el('div','st-fav-actions');
  a.href=path;a.textContent=name;slot.textContent='Načítavam…';
  row.append(a,el('span','',btn('remove',icon('x'),'Odstrániť')),slot);box.append(row);
  queue.push({path,name,slot})
 }
 if(!queue.length)box.textContent='Produkty si sem uložíte srdiečkom na karte. Zoznam zostane v tomto prehliadači.';
 show('Obľúbené produkty',box);
 if(!queue.length)return;
 if(!one('#st-fav-style')){
  const style=el('style','');style.id='st-fav-style';
  style.textContent='.st-modal .st-favs .st-line{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}.st-favs .st-line>a{overflow-wrap:anywhere}.st-fav-actions{grid-column:1/-1;font-size:14px}.st-fav-buy{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0}.st-fav-buy .st-qty input{margin:0}.st-ready .st-fav-buy .st-qty button[data-st]{background:transparent;width:34px}.st-ready .st-fav-buy button.btn-cart{display:flex;align-items:center;justify-content:center;gap:7px;background:var(--st);color:white;border:none;border-radius:10px;height:42px;padding:0 6px;font-size:14px;font-weight:700;text-transform:none}.st-fav-buy .btn-cart:before{display:none}.st-fav-buy .btn-cart:hover{filter:brightness(.88)}@media(max-width:370px){.st-fav-buy{grid-template-columns:1fr}}';
  document.head.append(style)
 }
 const controller=new AbortController();
 dlg.addEventListener('close',()=>controller.abort(),{once:true});
 async function load(){
  while(queue.length&&box.isConnected&&!controller.signal.aborted){
   const {path,name,slot}=queue.shift();
   if(!slot.isConnected)continue;
   try{
    let doc=document;
    if(path!==location.pathname){
     const res=await fetch(path,{signal:controller.signal,mode:'same-origin'});
     if(!res.ok||new URL(res.url).pathname!==path)throw Error();
     doc=new DOMParser().parseFromString(await res.text(),'text/html')
    }
    const source=one('#product-detail-form',doc),form=source&&favoriteBuy(source,name);
    if(form)slot.replaceChildren(form);
    else slot.textContent='Možnosti nákupu nájdete na detaile produktu.'
   }catch{slot.textContent='Nákup sa nepodarilo načítať. Otvorte detail produktu.'}
  }
 }
 for(let i=0;i<3;i++)load()
}
function hearts(){signalDetail();all('.st-heart button').forEach(b=>b.setAttribute('aria-pressed',String(!!favs[b.closest('.p').querySelector('a.name').pathname])))}
function tools(){
 return el('div','st-switch st-view',btn('grid',icon('grid-2x2'),'Karty')+btn('rows',icon('list'),'Riadky'))
}
const code=p=>one('.p-code',p)?.textContent.trim().split(/\s+/).pop();
function enhance(root){
 categoryTiles(root);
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
 const list=one('#products.products-block');if(list&&!one('.st-view',list.parentNode)){const bar=el('div','st-controls','<b>Zobrazenie produktov</b>');bar.append(tools());list.before(bar);
 const sort=one('#category-header .listSorting'),options=sort&&all('button.listSorting__control',sort);
 if(options?.length){
  const select=el('select','st-mobile-sort');select.setAttribute('aria-label','Radenie produktov');
  options.forEach((b,i)=>select.add(new Option(b.textContent.trim(),String(i),false,b.classList.contains('listSorting__control--current'))));
  select.onchange=()=>{const choice=options[select.selectedIndex];if(choice)choice.click()};
  bar.prepend(select)
 }}
 hearts();sync()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-st]');if(!b)return;
 const key=b.dataset.st;
 switch(key){
 case 'menu':closeFly();show('Sortiment',menu());break;
 case 'delivery':deliveryModal();break;
 case 'close':dlg.close();break;
 case 'favorites':favorites();break;
 case 'net':case 'gross':gross=key==='gross';write('gross',gross);sync();break;
 case 'rows':case 'grid':rows=key==='rows';write('rows',rows);sync();break;
 case 'minus':case 'plus':{let input=one('input',b.parentNode);if(key==='plus')input.stepUp();else input.stepDown();input.dispatchEvent(new Event('change',{bubbles:true}));break}
 case 'remove':{const row=b.closest('.st-line');delete favs[one('a',row).pathname];write('favorites',favs);hearts();row.remove();if(!one('.st-favs .st-line',dlg))favorites();break}
 case 'heart':{let a=one('a.name',b.closest('.p'));if(favs[a.pathname])delete favs[a.pathname];else favs[a.pathname]=a.textContent.trim();write('favorites',favs);hearts();break}
 }
});
const help='<div class="st-help">Potrebujete poradiť?<a href="tel:+421907771731">'+icon('phone')+' 0907 771 731</a></div>';
async function homepage(){
 const before=one('.before-carousel');if(!before)return;
 let layout=el('div','st-home'),aside=el('aside','st-aside',help);aside.prepend(menu());
 const main=el('section','st-main','<div class="st-hero"><div>'+icon('truck')+' Rozvoz z Galanty</div><h1>Potraviny pre<br>vašu prevádzku</h1>'+btn('menu','Celý sortiment '+icon('arrow-right'))+'</div><div class="st-head"><h2>Výber pre vašu kuchyňu</h2></div><div class="products products-block st-products" aria-live="polite"></div><div class="st-about"><h2>Veľkosklad Šesták v Galante</h2><p>Už viac ako 20 rokov zásobujeme školy, nemocnice, reštaurácie a cateringové firmy. Potraviny rozvážame vlastnou dopravou priamo do vašej prevádzky.</p><a href="/kontakty/">Kontakty a rozvozné dni →</a></div>');
 if(one('.sestak-about-intro'))one('.st-about',main).remove();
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
 c.id='zastupcovia';one('section:last-child',c).id='rozvoz';one('.sestak-contact-grid').after(c)
}
if(!checkout)initMega();
body.classList.add('st-ready');
const storedCity=()=>{const c=read('city','');return cities.includes(c)?c:''};
// Preferred delivery day for Šesták own transport
;(()=>{
 const key='adtlr.sestak.delivery.v1', q=s=>document.querySelector(s);
 const save=value=>{try{if(value) sessionStorage.setItem(key,value);else sessionStorage.removeItem(key);return true}catch{return false}};
 if(document.body.matches('.id--18.ordering-process,.in-dekujeme,.in-dakujeme,.in-objednavka-odoslana')||q('.order-complete,.cart-empty')){save('');return}
 if(!document.body.matches('.in-krok-1,.in-krok-2'))return;
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Bratislava'}).format(new Date());
 const date=s=>new Date(s+'T12:00:00Z'), iso=d=>d.toISOString().slice(0,10);
 const fmt=(s,options)=>date(s).toLocaleDateString('sk-SK',{timeZone:'UTC',...options});
 const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Bratislava'});
 const available=s=>!!city&&s>clock.format(new Date())&&dayList(city).includes(days[date(s).getUTCDay()-1]);
 let chosen='';
 function read(){
   try{chosen=sessionStorage.getItem(key)||''}catch{chosen=''}
   if(chosen&&(!/^\d{4}-\d\d-\d\d$/.test(chosen)||!isFinite(date(chosen))||iso(date(chosen))!==chosen||!available(chosen)))chosen='';
 }
 read();
 if(document.body.matches('.in-krok-2')){
   function sync(){
     read();
     const note=q('textarea#remark'), toggle=q('#add-note');
     if(!note)return;
     const line=chosen?'Požadovaný deň doručenia: '+chosen.split('-').reverse().join('.'):'';
     const rest=note.value.split('\n').filter(t=>!/^Požadovaný deň doručenia: \d\d\.\d\d\.\d{4}$/.test(t)).join('\n');
     const value=[line,rest].filter(Boolean).join('\n');
     if(line&&toggle){
       if(!toggle.checked)toggle.click();
       q('#note')?.classList.remove('js-hidden');
     }
     if(note.value===value)return;
     note.value=value;
     for(const name of ['input','change'])note.dispatchEvent(new Event(name,{bubbles:true}));
   }
   sync();window.addEventListener('pageshow',sync);
   document.addEventListener('submit',e=>{if(e.target===q('#remark')?.form)sync()},true);
   return;
 }
 const style=document.createElement('style');
 style.textContent=`
 .adtlr-date{display:grid;grid-template-columns:minmax(0,360px) 1fr;gap:24px;padding:20px 0 0;margin-top:12px;border-top:1px solid #e4e6e9;text-align:left;color:#191c22}
 .adtlr-date header,.adtlr-date section{display:flex;align-items:center;justify-content:space-between}
 .adtlr-date section{align-items:flex-start;justify-content:center;flex-direction:column;background:#f6f7f8;border-radius:12px;padding:20px;gap:8px;font-size:14px;line-height:1.45}
 .adtlr-date strong{font-size:16px;font-weight:700;color:#191c22}
 .adtlr-date header strong:first-letter,.adtlr-date output:first-letter{text-transform:uppercase}
 .adtlr-date output{display:block;color:#575e69;font:inherit;padding:0}
 .adtlr-date .adtlr-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center}
 .adtlr-grid span{font-size:12px;color:#666c76;padding:8px 0;font-weight:600}
 .adtlr-date button{font-family:inherit;font-size:14px;font-weight:600;padding:0;border:0;height:36px;border-radius:8px;background:#f5f6f8;color:#191c22;cursor:pointer}
 .adtlr-date header button{width:36px;font-size:22px}
 .adtlr-date button:disabled{background:transparent;color:#a6abb2;cursor:default}
 .adtlr-date button:enabled:hover{background:#ffedef;color:#bd1027}
 .adtlr-date button[aria-pressed=true]{background:#d71931;color:white}
 .adtlr-date button:focus-visible{outline:2px solid #191c22}
 .adtlr-date section button{height:auto;text-decoration:underline;color:#b61125;background:none}
 @media(max-width:767px){.adtlr-date{grid-template-columns:1fr;gap:12px}.adtlr-date section{padding:14px}.adtlr-date button{height:39px}}
 `;
 document.head.append(style);
 const wrap=document.createElement('div');wrap.className='adtlr-delivery';
 wrap.innerHTML=`<label for="adtlr-town">Mesto doručenia</label>
 <div class="adtlr-place"><input type="text" id="adtlr-town" class="form-control" role="combobox" aria-controls="adtlr-towns" aria-expanded="false" aria-autocomplete="list" placeholder="Začnite písať mesto" autocomplete="off">
 <button type="button" aria-label="Vymazať mesto">×</button>
 <div id="adtlr-towns" role="listbox"></div></div><div class="adtlr-route" role="status"></div>`;
 style.textContent+=`
 .adtlr-delivery{margin-top:20px;text-align:left}
 .adtlr-delivery label[for="adtlr-town"]{display:block;font-weight:700;font-size:15px;margin-bottom:7px;padding:0}
 .adtlr-place{position:relative}
 #adtlr-town{width:100%;height:46px;padding:0 44px 0 14px;border:1px solid #cdd1d6;border-radius:8px;font-size:16px;background:#fff;color:#191c22}
 #adtlr-town:focus{border-color:#191c22;outline:1px solid #191c22}
 .adtlr-place>button{position:absolute;right:2px;top:2px;border:0;background:transparent;font-size:22px;width:42px;height:42px}
 #adtlr-town:placeholder-shown+button,#adtlr-towns:empty{display:none}
 #adtlr-towns{position:absolute;z-index:20;top:100%;width:100%;max-height:210px;overflow:auto;background:white;border:1px solid #ddd;border-radius:8px;box-shadow:0 8px 18px #0001}
 #adtlr-towns div{padding:10px 14px;cursor:pointer;color:#191c22}
 #adtlr-towns div:hover,#adtlr-towns [aria-selected=true]{background:#f5f6f8;font-weight:600}
 .adtlr-route{font-size:14px;color:#535862;margin-top:8px}
 .adtlr-grid button:enabled{background:#ffedef;color:#ae1226}
 .adtlr-grid button:enabled:hover,.adtlr-grid button[aria-pressed=true]:enabled{background:#d71931;color:white}
 `;
 const input=wrap.querySelector('input'), list=wrap.querySelector('[role=listbox]'),status=wrap.querySelector('[role=status]');
 const normalize=t=>t.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 let index=-1, matches=[];
 function closeList(){index=-1;list.replaceChildren();input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
 function suggest(){
   closeList();
   const term=normalize(input.value);matches=cities.filter(c=>normalize(c).includes(term)).sort((a,b)=>Number(normalize(b).startsWith(term))-Number(normalize(a).startsWith(term)));
   if(!matches.length)return;
   input.setAttribute('aria-expanded','true');
   matches.forEach((c,i)=>{
     const opt=document.createElement('div');opt.id='adtlr-option-'+i;opt.setAttribute('role','option');opt.textContent=c;
     opt.onmousedown=e=>e.preventDefault();
     opt.onclick=()=>choose(c);
     list.append(opt);
   });
 }
 function choose(c){
   input.value=c;closeList();changeCity(c);
 }
 function changeCity(c){
   city=c;write('city',c);cityLabel();
   if(chosen&&!available(chosen)){chosen='';save('')}
   status.textContent=c?isNearby(c)?c+' · Vyberte si želaný deň od pondelka do piatka. Dostupnosť rozvozu aj termín musí potvrdiť predajca.':'Rozvoz pre '+c+' · '+dayList(c).join(', '):input.value.trim()?'Vyberte mesto zo zoznamu. Ak chýba, kontaktujte nás pre overenie rozvozu.':'Po výbere mesta sa zvýraznia dni rozvozu.';
   render();
 }
 input.onfocus=()=>{input.select();suggest()};
 input.onclick=()=>{if(!list.childElementCount)suggest()};
 input.oninput=()=>{
   const exact=cities.find(c=>normalize(c)===normalize(input.value));
   changeCity(exact||'');if(exact)closeList();else suggest();
 };
 input.onblur=()=>{closeList();if(city)input.value=city};
 input.onkeydown=e=>{
   if(e.key==='Escape'){closeList();return}
   if(e.key==='Enter'){e.preventDefault();if(index>=0)choose(matches[index]);else if(city)choose(city);else if(list.childElementCount===1)choose(matches[0]);return}
   if(!['ArrowDown','ArrowUp'].includes(e.key))return;
   e.preventDefault();if(!list.childElementCount)suggest();if(!matches.length)return;
   index=index<0?(e.key==='ArrowDown'?0:matches.length-1):(index+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length;
   [...list.children].forEach((opt,i)=>opt.setAttribute('aria-selected',String(index===i)));
   input.setAttribute('aria-activedescendant',list.children[index].id);list.children[index].scrollIntoView({block:'nearest'});
 };
 wrap.querySelector('button').onclick=()=>{choose('');input.focus();suggest()};
 document.addEventListener('st:detail',()=>choose(city));
 const box=document.createElement('div');box.className='adtlr-date';wrap.append(box);
 const first=s=>s.slice(0,7)+'-01';
 function initial(){const d=date(today());d.setUTCDate(d.getUTCDate()+1);return first(chosen||iso(d))}
 let month=initial();
 function render(){
   const d=date(month), start=(d.getUTCDay()+6)%7;
   let days=['Po','Ut','St','Št','Pi','So','Ne'].map(x=>'<span>'+x+'</span>').join('')+'<i></i>'.repeat(start);
   for(;first(iso(d))===month;d.setUTCDate(d.getUTCDate()+1)){
     const s=iso(d);
     days+='<button type="button" data-day="'+s+'" aria-label="'+fmt(s,{dateStyle:'full'})+'" aria-pressed="'+(s===chosen)+'" '+(available(s)?'':'disabled')+'>'+d.getUTCDate()+'</button>';
   }
   box.innerHTML=`<div><header><button type="button" aria-label="Predchádzajúci mesiac" data-step="-1" ${month<=first(today())?'disabled':''}>‹</button><strong aria-live="polite">${fmt(month,{month:'long',year:'numeric'})}</strong><button type="button" aria-label="Ďalší mesiac" data-step="1">›</button></header><div class="adtlr-grid">${days}</div></div>
   <section><strong>Požadovaný deň doručenia</strong><output aria-live="polite">${chosen?fmt(chosen,{dateStyle:'full'}):city?'Vyberte si zvýraznený dátum.':'Najprv vyberte mesto doručenia.'}</output><span>Vybraný dátum pridáme do poznámky objednávky.</span>${chosen?'<button type="button" data-day="">Zrušiť výber</button>':''}</section>`;
 }
 box.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   if(b.dataset.step){
     const d=date(month);d.setUTCMonth(d.getUTCMonth()+Number(b.dataset.step));month=iso(d);
   }else{
     const s=b.dataset.day;
     if(s&&!available(s)){render();return}
     if(!save(s)){box.querySelector('output').textContent='Dátum sa nepodarilo uložiť. Uveďte ho v poznámke.';return}
     chosen=s;
   }
   render();
   const target=box.querySelector(b.dataset.step?'[data-step="'+b.dataset.step+'"]:enabled':'[data-day="'+chosen+'"]:not([data-day=""])')||box.querySelector('.adtlr-grid button:enabled,header button[data-step="1"]');
   target?.focus({preventScroll:true});
 };
 function mount(){
   const shipping=q('input[name="shippingId"]:checked'), parent=q('.co-delivery-method');
   if(!parent||!shipping){wrap.remove();return}
   if(shipping.value!=='81'){wrap.remove();chosen='';save('');return}
   if(wrap.parentNode!==parent){choose(city);parent.append(wrap)}
 }
 mount();
 document.addEventListener('change',e=>{if(e.target.name==='shippingId')mount()});
 window.addEventListener('pageshow',()=>{city=storedCity();read();month=initial();choose(city);mount()});
 new MutationObserver(mount).observe(q('main')||document.body,{childList:true,subtree:true});
})();

if(checkout)return;
function setupDetail(){
 const detail=one('#content .p-detail'),form=one('#product-detail-form');
 if(!detail||!form)return;
 const head=one('.p-detail-inner-header',detail),info=one('.p-info-wrapper',form),img=one('.p-image-wrapper',form),title=one('h1',head||detail)?.textContent.trim();
 if(!head||!title||!info||!img)return;
 const clean=n=>n?.textContent.trim().replace(/\s+/g,' ')||'';
 const priceBox=one('.p-final-price-wrapper',info),buy=one('.add-to-cart',info),amount=buy&&one('input[name=amount]',buy);
 if(buy&&one('.add-to-cart-button',buy))one('.add-to-cart-button',buy).prepend(el('span','std-cart-icon',icon('shopping-cart')));
 const variation=one('select[name^="parameter"],.variant-list,.variant-parameters select,.variant-parameters input,.variant-fields',form);
 const name=title.replace(/\s+/g,' ');
 const weight=name.match(/(\d+(?:[.,]\d+)?)\s*(kg|ml|g|l)\.?$/i);
 let pack=null;
 if(weight&&!variation&&!/\d\s*[x×*\/–-]\s*\d/i.test(name)&&!/(?:\d\s*[x×*]|\d\s*(?:kg|ml|g|l)\b|\d\s*\/|\d\s*[-–])\s*$/i.test(name.slice(0,weight.index))&&!/\d\s*[x×*]\s*\d|\d\s*(?:kg|ml|g|l)\b.*\d\s*(?:kg|ml|g|l)\b/i.test(name)){
  const size=Number(weight[1].replace(',','.')),unit=weight[2].toLowerCase();
  if(size>0)pack={size,unit,base:unit.includes('g')?'kg':'l',factor:['g','ml'].includes(unit)?1000:1}
 }
 const number=n=>n.toLocaleString('sk-SK',{maximumFractionDigits:4});
 const euro=cents=>(Math.round(cents)/100).toLocaleString('sk-SK',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
 const value=e=>{const s=clean(e).replace(/\s/g,'');if(!s.includes('€')||s.split('€').length!==2||!/^€?\d+(?:[.,]\d{1,2})?€?(?:bezDPH|sDPH)?$/i.test(s))return null;const m=s.match(/\d+(?:[.,]\d+)?/);return m?Math.round(Number(m[0].replace(',','.'))*100):null};
 const fav=el('button','std-fav');fav.type='button';
 const updateFav=()=>{const on=!!favs[location.pathname];fav.setAttribute('aria-pressed',String(on));fav.innerHTML=icon('heart')+'<span>'+(on?'V obľúbených':'Do obľúbených')+'</span>';fav.setAttribute('aria-label',on?'Odobrať z obľúbených':'Pridať do obľúbených')};
 fav.onclick=()=>{if(favs[location.pathname])delete favs[location.pathname];else favs[location.pathname]=name;write('favorites',favs);updateFav()};
 updateFav();head.append(fav);
 const codeNode=one('.p-code',head);
 if(codeNode){
 const copy=el('button','std-copy',icon('copy'));copy.type='button';copy.title='Kopírovať kód';copy.setAttribute('aria-label',copy.title);
 copy.onclick=async()=>{const id=clean(all('span:not(.p-code-label)',codeNode).find(s=>s.getClientRects().length));if(!id)return;
 try{await navigator.clipboard.writeText(id);copy.innerHTML=icon('check');setTimeout(()=>copy.innerHTML=icon('copy'),1700)}
 catch{const range=document.createRange();range.selectNodeContents(one('span:not(.p-code-label)',codeNode));getSelection().removeAllRanges();getSelection().addRange(range)}};
 codeNode.append(copy)
 }
 const stars=one('.stars-wrapper',form);if(stars&&/neohodnotené/i.test(clean(stars))&&!one('.star-on',stars)&&stars.parentElement.children.length===1)stars.parentElement.parentElement.classList.add('std-no-stars');
 const tab=one('.basic-description',detail);
 if(tab&&clean(one('p',tab))==='Popis produktu nie je dostupný'&&tab.querySelectorAll('p').length===1&&!one('img,table,iframe',tab)){
 const p=one('p',tab);p.textContent='';const category=all('.breadcrumbs a').at(-1);
 if(category){p.append('Kategória · ',linkTo(category,'std-category'))}
 if(pack)p.append(el('span','std-pack','Obsah balenia · '+number(pack.size)+' '+pack.unit));
 if(!p.textContent)p.textContent='Podrobnosti o produkte vám poskytneme na čísle 0907 771 731.';
 const h=one('h3',tab);if(h)h.textContent='Údaje o produkte'
 }
 const stock=one('.availability-value',info);
 const pieces=amount&&amount.step==='1'&&Number(amount.min||1)===1&&(/\bks\b/i.test(clean(stock))||/\bks\b/i.test(one('.increase-tooltip',buy)?.dataset.originalTitle||''));
 const measure=priceBox&&one('.price-measure',priceBox),nativeMeasure=measure&&/€/.test(clean(measure));
 let line,summary,choices;
 if(priceBox&&pieces&&!variation){
 line=el('div','std-unit');priceBox.after(line);priceBox.classList.add('std-each');
 }
 if(amount&&pieces&&!variation&&priceBox){
 const setup=el('div','std-setup','<strong>Množstvo</strong>');choices=el('div','std-choices');
 for(const n of [1,5,10,20]){
 const button=el('button','',n+' ks');button.type='button';button.dataset.n=n;
 button.onclick=()=>{if(amount.disabled||amount.readOnly)return;amount.value=n;for(const event of ['input','change'])amount.dispatchEvent(new Event(event,{bubbles:true}));update()};
 choices.append(button)
 }
 setup.append(choices);summary=el('div','std-total');summary.setAttribute('aria-live','polite');buy.before(setup,summary);
 amount.addEventListener('focus',()=>amount.select());
 for(const event of ['input','change'])amount.addEventListener(event,update);
 buy.addEventListener('click',()=>{requestAnimationFrame(update);setTimeout(update,350)});
 form.addEventListener('reset',()=>requestAnimationFrame(update));
 new MutationObserver(update).observe(priceBox,{childList:true,subtree:true,characterData:true});
 new MutationObserver(update).observe(amount,{attributes:true,attributeFilter:['min','max','disabled','readonly','value']})
 }
 const deliveryRow=el('button','std-route');deliveryRow.type='button';deliveryRow.dataset.st='delivery';
 const social=one('.social-buttons-wrapper',info);if(social)social.before(deliveryRow);else info.append(deliveryRow);
 function update(){
 updateFav();deliveryRow.innerHTML=icon('truck')+'<span>'+(city?isNearby(city)?city+' · Termín na potvrdenie':'Rozvoz · '+city+' · '+dayList(city).join(', '):'Zistiť deň rozvozu do prevádzky')+'</span>'+icon('chevron-right');
 if(!line)return;
 const netEl=one('.price-additional',priceBox),grossEl=one('.price-final-holder',priceBox)||one('.price-final',priceBox),net=value(netEl),withTax=value(grossEl);
 const main=gross?withTax:net,mode=gross?'s DPH':'bez DPH';
 const valid=net!==null&&withTax!==null&&/bez\s*DPH/i.test(clean(netEl))&&!one('.quantity-discounts,.quantity-discount,.price-range',form);
 const q=Number(amount.value);
 line.textContent=pack?'Balenie '+number(pack.size)+' '+pack.unit+(valid&&!nativeMeasure?' · '+euro(main*pack.factor/pack.size)+' / '+pack.base+' '+mode:''):'';
 for(const b of choices.children){const n=Number(b.dataset.n);b.disabled=amount.disabled||amount.readOnly||n<Number(amount.min)||!!amount.max&&n>Number(amount.max);b.setAttribute('aria-pressed',String(q===n))}
 summary.hidden=!valid||!Number.isInteger(q)||q<=0||!amount.validity.valid||amount.disabled;
 if(summary.hidden)return;
 const totalSize=pack?pack.size*q:0;
 const totalUnit=pack&&pack.factor===1000&&totalSize>=1000?number(totalSize/1000)+' '+pack.base:pack?number(totalSize)+' '+pack.unit:'';
 summary.innerHTML='<span>Spolu za '+q+' ks'+(totalUnit?' · '+totalUnit:'')+'</span><strong>'+euro(q*main)+' <small>'+mode+'</small></strong>';
 summary.title='Orientačný súčet z uvedenej ceny za kus. Konečnú sumu určí košík.'
 }
 update();document.addEventListener('st:detail',update);
 for(const event of ['ShoptetCartUpdated','ShoptetCartAddCartItem','ShoptetCartChanged'])document.addEventListener(event,()=>setTimeout(update,150));
 detail.classList.add('std-live');
 const category=all('.breadcrumbs a').at(-1);
 if(!category||category.origin!==location.origin||category.pathname==='/'||category.pathname===location.pathname||one('.products-block',detail))return;
 const more=el('section','std-more'),heading=el('div','st-head'),h=el('h2','');h.textContent='Ďalšie produkty z kategórie';heading.append(h,linkTo(category,'std-category'));more.append(heading);detail.append(more);
 const related=async()=>{
 try{
 const res=await fetch(category.href,{credentials:'same-origin'});if(!res.ok||new URL(res.url).origin!==location.origin)throw Error();
 const doc=new DOMParser().parseFromString(await res.text(),'text/html'),grid=el('div','products products-block');
 const items=all('#products.products-block>.product',doc).filter(p=>{const a=one('a.name',p);return a&&new URL(a.getAttribute('href'),location.origin).pathname!==location.pathname&&one('.add-to-cart-button',p)});
 items.sort((a,b)=>Number(/missing|placeholder/i.test(one('img',a)?.src))-Number(/missing|placeholder/i.test(one('img',b)?.src)));
 for(const item of items.slice(0,matchMedia('(min-width:1241px)').matches?4:matchMedia('(min-width:768px)').matches?3:4)){
 all('script,iframe',item).forEach(n=>n.remove());all('img[data-src]',item).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});grid.append(document.importNode(item,true))
 }
 if(!grid.children.length)throw Error();more.append(grid);enhance(more)
 }catch{more.remove()}
 };
 const watcher=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){watcher.disconnect();related()}},{rootMargin:'500px'});watcher.observe(more)
}

if(body.classList.contains("type-detail"))setupDetail();
enhance(document);
let pending;
const content=one('#content');
if(content)new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches('.product,.products-block,ul.subcategories')||one('.products-block,.product,ul.subcategories',n))))){clearTimeout(pending);pending=setTimeout(()=>enhance(content),70)}}).observe(content,{subtree:true,childList:true});
})();
