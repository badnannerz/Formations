
(()=>{
 const prior=friendMenu52;
 const back=()=>{if(friend52&&!friendOpen52())friendDisconnect52();roomError74='';roomManual74=false;f77Title();};
 friendMenu52=function(){prior();if(screen!=='Friend World')return;const panel=$('panel'),top=panel.querySelector('.top');if(!top)return;let b=top.querySelector('#formations-mp-back');if(!b){b=document.createElement('button');b.id='formations-mp-back';b.type='button';b.textContent='← Back';b.style.cssText='display:inline-block!important;min-width:80px;min-height:42px;flex:none;';top.prepend(b);}b.onclick=back;const x=$('closeModal');if(x)x.onclick=back;};
})();

const bootRoomButton=document.getElementById('standalone-room');if(bootRoomButton)bootRoomButton.onclick=()=>friendMenu52();
document.documentElement.dataset.formationsReady='1';
