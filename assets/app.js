
(function(){
  var rootEl = document.querySelector('meta[name="root"]');
  var R = rootEl ? rootEl.getAttribute('content') : '';
  if(!document.querySelector('.topbar')){
    var GR = [1,2,3,4,5,6,7,8,9,10,11];
    var SB = [['algebra','Алгебра'],['english','Английский язык'],['biologiya','Биология'],['geografiya','География'],['geometry','Геометрия'],['informatika','Информатика'],['istoriya','История'],['literatura','Литература'],['matem','Математика'],['muzika','Музыка'],['nemetskiy','Немецкий язык'],['obschestvo','Обществознание'],['okruzhayuschiy_mir','Окружающий мир'],['rus','Русский язык'],['fizika','Физика'],['french','Французский язык'],['himiya','Химия']];
    var SL = {algebra:'algebra','english':'english',biologiya:'biologiya',geografiya:'geografiya',geometry:'geometrija',informatika:'informatika',istoriya:'istoriya',literatura:'literatura',matem:'matematika',muzika:'muzyka',nemetskiy:'nemeckij-jazyk',obschestvo:'obshestvoznanie',okruzhayuschiy_mir:'okr-mir',rus:'russkij-jazyk',fizika:'fizika',french:'french',himiya:'himiya'};
    var g='', half=Math.ceil(SB.length/2);
    for(var i=0;i<GR.length;i++) g+='<a href="'+R+GR[i]+'-klass/index.html">'+GR[i]+' класс</a>';
    function s(list){ var o=''; for(var i=0;i<list.length;i++) o+='<a href="'+R+SL[list[i][0]]+'/index.html">'+list[i][1]+'</a>'; return o; }
    var hdr = '<header class="topbar"><div class="wrap bar">'
      + '<a class="logo" href="'+R+'index.html">ГДЗ<span>.top</span><small>копия сайта</small></a>'
      + '<nav class="mainnav"><div class="dd"><button type="button">Классы ▾</button><div class="dd-menu">'+g+'</div></div>'
      + '<div class="dd"><button type="button">Предметы ▾</button><div class="dd-menu dd-cols"><div class="dd-col">'+s(SB.slice(0,half))+'</div><div class="dd-col">'+s(SB.slice(half))+'</div></div></div></nav>'
      + '<div class="search"><input id="q" type="search" placeholder="Поиск учебника…" autocomplete="off"><div class="search-res" id="res"></div></div>'
      + '</div></header>';
    var ft = '<footer class="foot"><div class="wrap"><span>ГДЗ — копия сайта gdz.top</span><span><a href="'+R+'index.html">На главную</a></span></div></footer>';
    document.body.insertAdjacentHTML('afterbegin', hdr);
    document.body.insertAdjacentHTML('beforeend', ft);
  }
  var root = document.querySelector('meta[name="root"]');
  var R = root ? root.getAttribute('content') : '';
  var q = document.getElementById('q');
  var res = document.getElementById('res');
  if(!q || !res || typeof SEARCH_DATA === 'undefined') return;
  var timer = null;
  function draw(){
    var v = q.value.trim().toLowerCase();
    if(v.length < 2){ res.innerHTML=''; res.classList.remove('on'); return; }
    var out = [];
    for(var i=0;i<SEARCH_DATA.length && out.length<12;i++){
      var b = SEARCH_DATA[i];
      if(b.t.toLowerCase().indexOf(v) >= 0 || b.s.toLowerCase().indexOf(v) >= 0){
        out.push('<a href="'+R+b.u+'"><div>'+b.t.replace(/</g,'&lt;')+'</div><div class="sd">'+b.s+' · '+b.g+' класс</div></a>');
      }
    }
    res.innerHTML = out.length ? out.join('') : '<a><div class="sd">Ничего не найдено</div></a>';
    res.classList.add('on');
  }
  q.addEventListener('input', function(){ clearTimeout(timer); timer = setTimeout(draw, 120); });
  document.addEventListener('click', function(e){ if(!e.target.closest('.search')) res.classList.remove('on'); });
})();
document.addEventListener('click', function(e){
  var h = e.target.closest('.ch-h');
  if(h) h.parentNode.classList.toggle('open');
});
