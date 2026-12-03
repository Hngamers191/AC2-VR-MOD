// Coordinates follow the 1672 × 941 wardrobe plate. Only the Ivory hero is animated.
(() => {
  const stage = document.querySelector('.v1 .hero');
  if (!stage) return;
  const model = stage.querySelector('.art');
  const outlines = {
    legs:'M1238 329L1358 329 1385 391 1416 527 1428 601 1397 638 1402 651 1393 661 1399 754 1395 770 Q1418 797 1413 821 Q1384 830 1361 814 L1353 773 1346 726 1336 665 1322 671 1312 588 1305 671 1273 651 1266 718 1260 779 1261 801 Q1218 824 1184 816 Q1182 794 1210 779 L1217 753 1220 660 1209 646 1217 616 1198 570 1181 628 1175 612 1194 522 1203 472 1223 413 1237 374Z',
    cape:'M1355 181L1407 180 Q1433 224 1453 272 Q1499 358 1514 412 Q1514 426 1480 465 L1490 507 Q1489 514 1445 549 Q1443 565 1418 577 L1392 540 1364 348Z',
    chest:'M1236 158L1264 144 1344 148 1373 158 1395 186 1370 247 1359 283 1363 345 Q1311 356 1236 344 L1239 284 1221 230 1204 190Z',
    hood:'M1243 154L1252 122 Q1258 88 1263 68 Q1269 47 1295 39 Q1322 44 1330 65 L1340 115 1354 153 1328 159 1297 204 1271 168Z',
    left:'M1195 182 L1233 166 1246 218 1224 283 1222 335 1203 361 1160 344 1167 320 1181 292 1200 211 1183 213Z',
    wrist:'M1165 331Q1171 325 1199 334L1211 346 1190 404 1179 422 1183 455 1178 458 1171 440 1168 446 1173 466 1177 477 1172 481 1154 464 1149 441 1154 420 1147 416Z',
    right:'M1362 212L1392 205 1436 290 1444 336 1455 419 1449 425 1451 453 1446 468 1429 481 1421 477 1432 455 1430 440 1421 455 1415 456 1417 423 1405 409 1396 365 1383 344 1373 267Z',
    shoulder:'M1349 148 Q1379 150 1409 171 L1413 196 1446 259 1463 303 1411 266 1369 235 1332 224 1310 196Z'
  };
  function part(id) {
    return '<g clip-path="url(#shape-'+id+')"><use href="#wardrobe"/></g>';
  }
  // The front shell sits behind the embroidered edge of the hood.
  const headset = `<g transform="rotate(-2 1295 103)">
    <path d="M1263 88Q1294 72 1328 88L1324 110Q1312 123 1296 114Q1276 122 1266 109Z" fill="#211b18" opacity=".55"/>
    <path d="M1264 86Q1293 76 1327 86L1326 103Q1324 114 1303 112L1297 109Q1294 107 1291 111Q1268 115 1265 104Z" fill="#37322e"/>
    <path d="M1266 86Q1294 78 1324 86Q1331 94 1324 106Q1320 110 1300 109Q1295 104 1290 109Q1267 111 1265 102Q1262 94 1266 86Z" fill="url(#pearl)" stroke="#71695f" stroke-width=".9"/>
    <path d="M1268 102Q1270 108 1289 107M1302 107Q1323 108 1324 102" stroke="#fffaf2" opacity=".75" fill="none"/>
    ${[1279,1294,1309].map((x,i)=>`<g transform="translate(${x} ${i===1?94:93})"><rect width="4.8" height="10.7" rx="2.4" fill="#34312e" stroke="#eee8de" stroke-width=".55"/><circle cx="2.4" cy="7.7" r="1.65" fill="#121211"/><circle cx="1.9" cy="7.2" r=".65" fill="#b3c6ca"/></g>`).join('')}
    <path d="M1262 86Q1276 80 1295 92Q1307 78 1328 86L1328 96Q1306 90 1296 98Q1276 91 1264 97Z" opacity=".2" fill="#453327"/>
  </g><g clip-path="url(#hood-edge)"><use href="#wardrobe"/></g>`;
  model.innerHTML = `<svg viewBox="1020 0 556 941" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ezio wearing an ivory Quest 3 beneath his hood">
    <defs>
      <image id="wardrobe" href="assets/animus.webp" width="1672" height="941"/>
      ${Object.entries(outlines).map(([k,d])=>`<clipPath id="shape-${k}"><path d="${d}"/></clipPath>`).join('')}
      <clipPath id="hood-edge"><path d="M1255 86L1266 61 1323 60 1336 90 1334 113 1325 109Q1321 91 1311 86Q1303 85 1295 93Q1280 82 1273 87L1264 111 1255 107Z"/></clipPath>
      <linearGradient id="pearl" x2=".1" y2="1"><stop stop-color="#847a6d"/><stop offset=".48" stop-color="#c7bfb1"/><stop offset=".87" stop-color="#ebe6de"/><stop offset="1" stop-color="#aaa299"/></linearGradient>
      <radialGradient id="contact"><stop stop-color="#46372c" stop-opacity=".48"/><stop offset="1" stop-color="#46372c" stop-opacity="0"/></radialGradient>
    </defs>
    <g fill="none" stroke="white"><path class="platform" d="M1042 805L1296 753 1550 803 1296 878Z" stroke-width="3.5"/><path d="M1054 805L1296 757 1538 803 1296 873Z" opacity=".7"/></g>
    <ellipse cx="1303" cy="808" rx="173" ry="35" fill="url(#contact)"/>
    <g class="mantle"><path fill="#502518" d="M1361 217L1411 262 1453 478 1408 552 1355 309Z"/>${part('cape')}</g>
    ${part('legs')}
    <g class="breath">
      <g class="far-arm">${part('right')}</g>
      ${part('chest')}
      <path fill="#cdbba9" d="M1209 203L1225 196L1238 242L1229 268Z"/><g class="near-arm">${part('left')}<g class="hand-idle">${part('wrist')}</g></g>
      ${part('shoulder')}
      <g class="glance">${part('hood')}${headset}</g>
    </g>
  </svg>`;
  const field=document.createElement('div');
  field.className='light-field';
  field.setAttribute('aria-hidden','true');
  const rays=[[-4,39,12],[5,54,-12],[17,80,-7],[36,17,8],[14,92,-17],[47,73,4],[91,-8,87],[76,-13,91],[49,-10,87],[61,-20,90],[22,-10,89],[4,-10,92]];
  field.innerHTML=rays.map(([x,y,r],i)=>`<i style="left:${x}%;top:${y}%;--tilt:${r}deg;--phase:-${(i*3.71)%11}s;--time:${7+i%5}s"></i>`).join('')+
   Array.from({length:17},(_,i)=>`<b style="left:${3+(i*37)%94}%;top:${6+(i*29)%88}%;--phase:-${i*.79}s"></b>`).join('');
  stage.prepend(field);
  const pause=document.createElement('button');
  pause.className='motion-switch';
  stage.querySelector('.wrap').append(pause);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function setPaused(value){
    stage.classList.toggle('still',value);
    pause.textContent=value?'▷  Play motion':'Ⅱ  Pause motion';
    pause.setAttribute('aria-label',value?'Play Animus motion':'Pause Animus motion');
  }
  setPaused(reduced.matches);
  reduced.addEventListener('change',e=>setPaused(e.matches));
  pause.onclick=()=>setPaused(!stage.classList.contains('still'));
  stage.classList.add('awake');
})();
