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
