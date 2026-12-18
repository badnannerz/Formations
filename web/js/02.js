
(()=>{document.documentElement.dataset.ruleset='pure';const url=new URL(location.href);if(url.searchParams.has('ruleset')){url.searchParams.delete('ruleset');try{history.replaceState(null,'',url.href);}catch(_){}}})();
