/* =====================================================
   DATOS DE LA INVITACIÓN  (todo se edita acá)
   ===================================================== */
var CONFIG={
  nombre:'Candela',
  apellido:'Banda',
  evento:'Mis XV Años',
  fecha:'2027-01-16',          // AAAA-MM-DD
  hora:'22:00',                // HH:MM (hora Argentina)
  limite:'7 de Enero',         // fecha límite para confirmar
  lugar:'Salón Rancho Toloza',
  direccion:'',          // ej: 'Villa Quinteros, Tucumán'
  mapsUrl:'https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n%20Rancho%20Toloza',
  dress:'Elegante',
  colores:[['Lila','#b79be0'],['Dorado','#e9a93a']],
  dressNota:'Se reservan el lila y el dorado para la quinceañera.',
  alias:'cande.banda.',
  titular:'Candela Banda',
  whatsapp:'5493863444010',    // número que recibe las confirmaciones
  driveUrl:'https://photos.app.goo.gl/wmJgAKkg8iyDHXpA8',                 // link de la carpeta de Drive para subir fotos
  driveVerUrl:'https://photos.app.goo.gl/wmJgAKkg8iyDHXpA8',              // link para ver el álbum (puede ser el mismo)
  credito:'Elias Said',
  creditoWa:'5493865244579'
};
(function(){
var C=CONFIG,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},R=Math.random;
var p=C.fecha.split('-').map(Number),hm=C.hora.split(':').map(Number);
var when=new Date(p[0],p[1]-1,p[2],hm[0],hm[1]);
var F=function(o){return new Intl.DateTimeFormat('es-AR',o).format(when)};
var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
var pad=function(n){return(n<10?'0':'')+n};
C.fechaLarga=cap(F({weekday:'long'}))+' '+p[2]+' de '+cap(F({month:'long'}))+' de '+p[0];
C.fechaCorta=pad(p[2])+'.'+pad(p[1])+'.'+p[0];
C.fechaChip=p[2]+' de '+cap(F({month:'long'}))+' de '+p[0];C.horaChip=C.hora+' hs';
document.title='✨ '+C.nombre+' • '+C.evento;
$$('[data-k]').forEach(function(e){var v=C[e.dataset.k];if(v!==undefined)e.textContent=v});
if(!C.direccion)$$('[data-k=direccion]').forEach(function(e){(e.closest('#dirw')||e).style.display='none'});
$('#hora').textContent='Hora: '+C.hora+' hs';
$('#horaFiesta').textContent=C.hora+' Hs';
$$('.js-map').forEach(function(a){a.href=C.mapsUrl});
$('#mesAnio').textContent=cap(F({month:'long'}))+' '+p[0];
$('#sw').innerHTML=C.colores.map(function(c){return'<div><i style="background:'+c[1]+'"></i>'+c[0]+'</div>'}).join('');
$('#credit').href='https://wa.me/'+C.creditoWa+'?text='+encodeURIComponent('Hola! Te hablo desde la invitación...');
// calendario
var off=(new Date(p[0],p[1]-1,1).getDay()+6)%7,dim=new Date(p[0],p[1],0).getDate(),h='';
'LMXJVSD'.split('').forEach(function(d){h+='<b>'+d+'</b>'});
for(var i=0;i<off;i++)h+='<span></span>';
for(var d=1;d<=dim;d++)h+='<span'+(d===p[2]?' class="me"':'')+'>'+d+'</span>';
$('#cal').innerHTML=h;
var z=function(d){return d.toISOString().replace(/[-:]|\.\d{3}/g,'')};
$('#calBtn').href='https://www.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(C.evento+' - '+C.nombre)+'&dates='+z(when)+'/'+z(new Date(+when+4*36e5))+'&location='+encodeURIComponent(C.lugar)+'&details='+encodeURIComponent('¡Te espero para celebrar!');
// toast
function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(function(){e.classList.remove('on')},2200)}
// fotos del Drive
[['#qr',C.driveUrl],['#up',C.driveUrl],['#see',C.driveVerUrl||C.driveUrl]].forEach(function(x){var a=$(x[0]);
  if(x[1])a.href=x[1];else a.addEventListener('click',function(e){e.preventDefault();toast('El álbum se habilita pronto ✨')})});
// linternas
function lantern(parent,cls,s,x,y){var l=document.createElement('div');l.className='ln '+cls;l.style.cssText='--s:'+s+'px;left:'+x+'%;top:'+y+'px';parent.appendChild(l);return l}
var amb=$('#amb');
for(var k=0;k<5;k++){var l=lantern(amb,'float',16+R()*22,R()*92,innerHeight+40);l.style.setProperty('--t',(18+R()*16)+'s');l.style.setProperty('--d',(-R()*30)+'s');l.style.opacity=.55+R()*.3}
var st=$('.stars');for(k=0;k<40;k++){var i2=document.createElement('i');i2.style.cssText='left:'+R()*100+'%;top:'+R()*100+'%;animation-delay:'+(-R()*3)+'s;animation-duration:'+(2+R()*3)+'s';st.appendChild(i2)}
// sobre
var sp=$('#splash'),started=false,done=false,tm=[];
function T(f,ms){tm.push(setTimeout(f,ms))}
function sparks(){var b=$('#seal').getBoundingClientRect();for(var n=0;n<22;n++){var s=document.createElement('i');s.className='sp';var a=R()*6.28,r=60+R()*110;
  s.style.cssText='left:'+(b.left+b.width/2)+'px;top:'+(b.top+b.height/2)+'px;--x:'+Math.cos(a)*r+'px;--y:'+Math.sin(a)*r+'px';sp.appendChild(s);setTimeout(function(e){e.remove()},1400,s)}}
function burst(){var bu=$('#burst');for(var n=0;n<18;n++){var l=lantern(bu,'fly',20+R()*30,R()*90,0);l.style.top='auto';l.style.setProperty('--t',(4+R()*3)+'s');l.style.setProperty('--d',(R()*1.6)+'s');l.style.setProperty('--x',(R()*80-40)+'px')}}
function finish(){if(done)return;done=true;tm.forEach(clearTimeout);sp.classList.add('out');document.body.classList.remove('locked');reveal();setTimeout(function(){sp.remove()},1800);}
function openInv(){if(started){finish();return}started=true;startMusic();
  sp.classList.add('glow');sparks();
  T(function(){sp.classList.add('open')},800);
  T(function(){sp.classList.add('rise')},1900);
  T(function(){sp.classList.add('lift');burst()},3300);
  T(finish,5800)}
sp.addEventListener('click',openInv);
// música (solo si existe assets/musica.mp3)
var au=$('#musica'),mb=$('#music-btn'),audioOK=false;
au.addEventListener('canplay',function(){audioOK=true;mb.hidden=false});
function startMusic(){au.volume=.7;var q=au.play();if(q&&q.catch)q.catch(function(){});ui()}
function ui(){mb.classList.toggle('muted',au.paused)}
mb.addEventListener('click',function(){au.paused?au.play():au.pause();ui()});
var wasOn=false;document.addEventListener('visibilitychange',function(){if(document.hidden){wasOn=!au.paused;au.pause()}else if(wasOn){var q=au.play();if(q&&q.catch)q.catch(function(){})}ui()});
// reveal
function reveal(){var els=$$('.rv');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  var n=0;els.forEach(function(e){if($('.hero').contains(e)){setTimeout(function(){e.classList.add('in')},300+(n++)*260)}else io.observe(e)})}
// cuenta regresiva
function tick(){var s=Math.max(0,Math.floor((when-Date.now())/1000));
  $('#d').textContent=Math.floor(s/86400);$('#h').textContent=Math.floor(s%86400/3600);$('#m').textContent=Math.floor(s%3600/60);$('#s').textContent=s%60}
tick();setInterval(tick,1000);
// carruseles (assets/<prefijo>-1.jpg, -2.jpg, ...)
$$('.car').forEach(function(sec){var n=+sec.dataset.n,pre=sec.dataset.prefix,i=0,t,x0=null,
  tr=document.createElement('div'),vp=document.createElement('div'),dt=document.createElement('div');
  vp.className='vp';tr.className='tr';dt.className='dots';
  for(var k=1;k<=n;k++){tr.insertAdjacentHTML('beforeend','<figure class="ph"><span>Foto '+k+'</span><img src="'+((window.IMG&&IMG[pre+'-'+k])||'assets/'+pre+'-'+k+'.jpg')+'" alt="" onerror="this.remove()"></figure>');
    var b=document.createElement('button');b.setAttribute('aria-label','Ir a la foto '+k);(function(j){b.onclick=function(){go(j);play()}})(k-1);dt.appendChild(b)}
  vp.appendChild(tr);sec.append(vp,dt);
  function go(j){i=(j+n)%n;tr.style.transform='translateX(-'+i*100+'%)';$$('button',dt).forEach(function(b,q){b.classList.toggle('on',q===i)})}
  function play(){clearInterval(t);t=setInterval(function(){go(i+1)},4500)}
  vp.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  vp.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){go(i+(d<0?1:-1));play()}x0=null});
  go(0);play()});
// copiar alias
$('#copy').addEventListener('click',function(){var a=C.alias;
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(a).then(function(){toast('Alias copiado ✨')},function(){toast(a)});else toast(a)});
// invitación personal: ?i=CODIGO | ?n=Nombre&p=3 | #CODIGO (se crea con generador.html)
function parseG(t){var k=t.lastIndexOf('|');if(k<1)return null;var n=parseInt(t.slice(k+1),10);return n>0?{name:t.slice(0,k),n:n}:null}
function decB64(s){try{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return parseG(decodeURIComponent(escape(atob(s))))}catch(e){return null}}
function decHex(s){try{if(!/^[0-9a-f]+$/i.test(s)||s.length%2)return null;var b=new Uint8Array(s.length/2);for(var q=0;q<b.length;q++)b[q]=parseInt(s.substr(q*2,2),16);return parseG(new TextDecoder().decode(b))}catch(e){return null}}
var qs=new URLSearchParams(location.search),G=null;
if(qs.get('i'))G=decB64(qs.get('i'));
else if(qs.get('n'))G={name:qs.get('n'),n:parseInt(qs.get('p')||'1',10)||1};
else if(location.hash.length>1){var hs=location.hash.slice(1);G=decB64(hs)||decHex(hs)}
var personas='',form=$('#rsvp');
if(G&&String(G.name||'').trim()){
  G.name=String(G.name).trim().slice(0,80);G.n=Math.min(99,Math.max(1,G.n||1));
  personas=G.n===1?'1 persona':G.n+' personas';
  $('#guestbox').hidden=false;$('#nbox').hidden=true;form.elements.nombre.required=false;
  $('#gname').textContent=G.name;$('#gcount').textContent='Válida para '+personas;
  $('#lguest').textContent='Para '+G.name;
}else G=null;
// confirmación por WhatsApp (el mensaje se arma con los datos del link)
form.addEventListener('submit',function(e){e.preventDefault();var t;
  if(G){t='¡Hola! Confirmo la asistencia de '+G.name+' ('+personas+') a '+C.evento+' de '+C.nombre+' el '+C.fechaLarga+'. ¡Nos vemos en la fiesta!'}
  else{var n=form.elements.nombre.value.trim();if(!n){form.elements.nombre.focus();toast('Escribí tu nombre para confirmar');return}
    t='¡Hola! Soy '+n+' y confirmo mi asistencia a '+C.evento+' de '+C.nombre+' el '+C.fechaLarga+'. ¡Nos vemos en la fiesta!'}
  window.open('https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t),'_blank','noopener');toast('¡Gracias por confirmar!')});
})();
