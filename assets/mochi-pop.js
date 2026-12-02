/* Mochi free-audit popup */
(function(){
  if(/contact\.html$/.test(location.pathname))return;
  try{if(sessionStorage.getItem('mpOff'))return;}catch(e){}
  var SVG='<svg class="mochi" viewBox="0 0 360 330" aria-hidden="true"><ellipse class="m-shadow" cx="180" cy="312" rx="80" ry="10" fill="#000" opacity=".18"/><g class="m-body"><ellipse cx="148" cy="296" rx="22" ry="13" fill="#5B3DF5"/><ellipse cx="212" cy="296" rx="22" ry="13" fill="#5B3DF5"/><path d="M88 220q-30-6-34-30" fill="none" stroke="#7B61FF" stroke-width="18" stroke-linecap="round"/><path class="mp-arm" d="M276 200q34-20 30-70" fill="none" stroke="#7B61FF" stroke-width="18" stroke-linecap="round"/><circle cx="112" cy="92" r="32" fill="#7B61FF"/><circle cx="248" cy="92" r="32" fill="#7B61FF"/><path d="M102 92h20M112 82v20" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle class="m-led" cx="241" cy="85" r="6" fill="#FFD84D"/><circle class="m-led m-led2" cx="255" cy="99" r="6" fill="#FF7A9A"/><path d="M70 190c0-80 48-112 110-112s110 32 110 112c0 64-48 104-110 104S70 254 70 190z" fill="#7B61FF"/><ellipse cx="180" cy="228" rx="54" ry="40" fill="#C9BEFF"/><g class="f-happy"><path d="M124 178q18-18 36 0M200 178q18-18 36 0" fill="none" stroke="#1E1440" stroke-width="7" stroke-linecap="round"/><path d="M164 202q16 22 32 0z" fill="#1E1440"/></g><g class="f-sad"><path d="M122 150l34-10M238 150l-34-10" stroke="#1E1440" stroke-width="6" stroke-linecap="round"/><g class="m-eye"><ellipse cx="142" cy="176" rx="19" ry="24" fill="#1E1440"/><circle cx="149" cy="166" r="8" fill="#fff"/><circle cx="137" cy="187" r="3" fill="#fff"/></g><g class="m-eye"><ellipse cx="218" cy="176" rx="19" ry="24" fill="#1E1440"/><circle cx="225" cy="166" r="8" fill="#fff"/><circle cx="213" cy="187" r="3" fill="#fff"/></g><path d="M166 214q14-13 28 0" fill="none" stroke="#1E1440" stroke-width="5" stroke-linecap="round"/><path class="f-tear" d="M128 200q-6 12 0 16q6-4 0-16z" fill="#7FD8FF"/></g><ellipse cx="108" cy="208" rx="14" ry="8" fill="#FF9EC0"/><ellipse cx="252" cy="208" rx="14" ry="8" fill="#FF9EC0"/></g></svg>';
  var w=document.createElement('div');w.className='mp';
  w.innerHTML='<a class="mp-bubble" href="contact.html" aria-label="Get a free audit"><span class="mp-text"></span><i class="mp-caret"></i></a>'+
    '<a class="mp-mochi" href="contact.html" tabindex="-1" aria-hidden="true">'+SVG+'</a>'+
    '<button class="mp-x" type="button" aria-label="Hide">&times;</button>';
  document.body.appendChild(w);
  var txt=w.querySelector('.mp-text'),WORD='Free audit',timers=[],stop=false;
  function T(f,ms){timers.push(setTimeout(f,ms));}
  w.querySelector('.mp-x').onclick=function(){stop=true;timers.forEach(clearTimeout);w.classList.remove('on');document.body.classList.remove('mp-on');try{sessionStorage.setItem('mpOff','1')}catch(e){}};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){txt.textContent=WORD;w.classList.add('on','typing','still');document.body.classList.add('mp-on');return;}
  function type(i){if(stop)return;txt.textContent=WORD.slice(0,i);if(i<WORD.length)T(function(){type(i+1)},120);else T(erase.bind(null,WORD.length),2600);}
  function erase(i){if(stop)return;w.classList.remove('typing');w.classList.add('sad');txt.textContent=WORD.slice(0,i);if(i>0)T(function(){erase(i-1)},150);else T(hide,900);}
  function hide(){w.classList.remove('on','sad');w.classList.remove('talk');document.body.classList.remove('mp-on');T(show,6000);}
  function show(){if(stop)return;txt.textContent='';w.classList.remove('sad');w.classList.add('on');document.body.classList.add('mp-on');T(function(){w.classList.add('talk','typing');type(1)},700);}
  T(show,1500);
})();
