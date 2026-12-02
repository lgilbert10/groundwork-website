document.getElementById('copy').addEventListener('click', function(){
  var out=document.getElementById('copied');
  try{
    navigator.clipboard.writeText('info@groundworkuk.tech').then(function(){out.textContent='Copied';},function(){out.textContent='Select the address to copy';});
  }catch(e){out.textContent='Select the address to copy';}
});

function openMembers(){var d=document.getElementById('members-list');if(d){d.open=true;}}
document.querySelectorAll('a[href="#members"]').forEach(function(a){a.addEventListener('click',openMembers);});
if(location.hash==='#members'){openMembers();}
