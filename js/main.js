document.getElementById('copy').addEventListener('click', function(){
  var out=document.getElementById('copied');
  try{
    navigator.clipboard.writeText('info@groundworkuk.tech').then(function(){out.textContent='Copied';},function(){out.textContent='Select the address to copy';});
  }catch(e){out.textContent='Select the address to copy';}
});

function openMembers(){var d=document.getElementById('members-list');if(d){d.open=true;}}
document.querySelectorAll('a[href="#members"]').forEach(function(a){a.addEventListener('click',openMembers);});
if(location.hash==='#members'){openMembers();}

(function(){
  var header=document.querySelector('header'), btn=document.querySelector('.menu-btn');
  if(!header||!btn)return;
  function setOpen(open){header.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',open?'true':'false');}
  btn.addEventListener('click',function(){setOpen(!header.classList.contains('menu-open'));});
  document.querySelectorAll('#site-menu a').forEach(function(a){a.addEventListener('click',function(){setOpen(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
  document.addEventListener('click',function(e){if(!header.contains(e.target))setOpen(false);});
})();

(function(){
  var data=window.GW_MEMBERS||{}, dlg=document.getElementById('profile');
  if(!dlg||typeof dlg.showModal!=='function')return;
  function open(card){
    var name=card.querySelector('h3').textContent.trim(), info=data[name]||{};
    dlg.querySelector('#profile-name').textContent=name;
    dlg.querySelector('.profile-role').textContent=(card.querySelector('.role')||{}).textContent||'';
    var ph=dlg.querySelector('.profile-ph'), src=card.querySelector('.ph img'); ph.innerHTML='';
    if(src){var im=new Image(88,88); im.src=src.currentSrc||src.src; im.alt=src.alt||name; im.decoding='async'; ph.appendChild(im);}
    else{ph.textContent=card.querySelector('.ph').textContent;}
    var bio=dlg.querySelector('.profile-bio'); bio.innerHTML='';
    [['Background',info.bg],['I care about',info.care]].forEach(function(r){ if(!r[1])return;
      var p=document.createElement('p'), b=document.createElement('strong'); b.textContent=r[0]+': ';
      p.appendChild(b); p.appendChild(document.createTextNode(r[1])); bio.appendChild(p); });
    bio.hidden=!bio.childNodes.length;
    var li=dlg.querySelector('.profile-li'); if(info.li){li.href=info.li;li.hidden=false;}else{li.hidden=true;li.removeAttribute('href');}
    dlg.showModal();
  }
  document.querySelectorAll('.member').forEach(function(card){
    if(!card.querySelector('h3'))return;
    card.classList.add('clickable'); card.setAttribute('tabindex','0'); card.setAttribute('role','button');
    card.setAttribute('aria-label','More about '+card.querySelector('h3').textContent.trim());
    card.addEventListener('click',function(){open(card);});
    card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(card);}});
  });
  dlg.querySelector('.profile-close').addEventListener('click',function(){dlg.close();});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
})();
