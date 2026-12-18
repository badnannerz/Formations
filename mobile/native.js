/* Android test-build lifecycle and navigation. */
(()=>{
 const app=window.Capacitor?.Plugins?.App;
 if(!app)return;
 function checkpoint(){if(FormationsSave.status().locked)return;try{if(p290Eligible())p290Write();window.p294Journey?.checkpoint();}catch(e){console.warn('Native checkpoint failed',e);}}
 app.addListener('appStateChange',({isActive})=>{if(!isActive)checkpoint();});
 app.addListener('backButton',()=>{
  const dialog=document.querySelector('dialog[open]');if(dialog){dialog.close();return;}
  const menu=document.querySelector('.r315-menu');
  if(menu&&menu.dataset.page!=='home'){const back=menu.querySelector('.r315-page:not([hidden]) .r315-back');if(back){back.click();return;}}
  const home=document.querySelector('.r315-home');
  if(home&&home.getClientRects().length){checkpoint();if(confirm('Close Formations?'))app.exitApp();return;}
  if(confirm('Return to the main menu? Saved single-player checkpoints are retained. Online and Speed matches may be lost.')){checkpoint();if(screen==='Friend World'&&friend52&&!friendOpen52())friendDisconnect52();f77Title();}
 });
})();
