(function(){console.log("[ONE SPACE] Content script loaded on e-Kinerja portal.");chrome.runtime.onMessage.addListener((t,n,e)=>{if((t==null?void 0:t.action)==="GET_PAGE_INFO")return e({title:document.title,url:window.location.href,readyState:document.readyState}),!0});
})()
