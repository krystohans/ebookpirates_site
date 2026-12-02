var Lc=Object.defineProperty;var Ic=(i,e,t)=>e in i?Lc(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var De=(i,e,t)=>Ic(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();class Dc{constructor(e=100){De(this,"words",[]);De(this,"currentStartIndex",0);De(this,"visibleWordCount",100);De(this,"isAnimating",!1);De(this,"leadingSpacerLines",0);De(this,"trailingSpacerLines",0);De(this,"inlineSpacerWidth",0);De(this,"anchoredWordIndex",null);this.visibleWordCount=e}setText(e,t=0){if(this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null,!e){this.words=[],this.currentStartIndex=0;return}this.words=e.split(/\s+/).filter(n=>n.length>0),this.currentStartIndex=Math.max(0,Math.min(t,Math.max(0,this.words.length-1)))}getEffectiveCapacity(){return this.visibleWordCount}setVisibleWordCount(e){this.visibleWordCount=Math.max(10,e)}getCandidateTokens(e=260){const t=Math.min(this.currentStartIndex+e,this.words.length),n=[];for(let r=this.currentStartIndex;r<t;r++)n.push({index:r,word:this.words[r],isLastVisible:r===t-1});return n}getVisibleTokens(){const e=Math.min(this.currentStartIndex+this.visibleWordCount,this.words.length),t=[];for(let n=this.currentStartIndex;n<e;n++)t.push({index:n,word:this.words[n],isLastVisible:n===e-1});return t}getLastVisibleWordIndex(){const e=Math.min(this.currentStartIndex+this.visibleWordCount,this.words.length);return Math.max(this.currentStartIndex,e-1)}getCurrentIndex(){return this.currentStartIndex}getTotalWordCount(){return this.words.length}getSnippetAt(e,t=18){const n=Math.max(0,e),r=Math.min(n+t,this.words.length);return this.words.slice(n,r).join(" ")+(r<this.words.length?"...":"")}isBusyAnimating(){return this.isAnimating}isAtChapterEnd(e){return(e!==void 0&&e>=this.currentStartIndex?e:this.getLastVisibleWordIndex())>=this.words.length-1}isAtChapterBeginning(e){return(e!==void 0&&e>=0?e:this.currentStartIndex)<=0&&this.currentStartIndex<=0}stepForward(e,t){if(this.isAnimating)return!1;let n,r=t;typeof e=="function"?(r=e,n=void 0):n=e;const s=n!==void 0&&n>=this.currentStartIndex?n:this.getLastVisibleWordIndex();return s>=this.words.length-1?!1:(this.isAnimating=!0,this.currentStartIndex=s,this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null,setTimeout(()=>{this.isAnimating=!1,r&&r()},180),!0)}stepBackward(e,t){if(this.isAnimating||this.currentStartIndex<=0)return!1;let n,r=t;typeof e=="function"?(r=e,n=void 0):n=e,this.isAnimating=!0;const s=n!==void 0&&n>=0?n:this.currentStartIndex,a=Math.max(1,this.visibleWordCount-1);return this.currentStartIndex=Math.max(0,s-a),this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null,setTimeout(()=>{this.isAnimating=!1,r&&r()},180),!0}dragOffset(e){const t=this.currentStartIndex+e;this.currentStartIndex=Math.max(0,Math.min(t,Math.max(0,this.words.length-this.visibleWordCount)))}jumpToWord(e){this.currentStartIndex=Math.max(0,Math.min(e,Math.max(0,this.words.length-1))),this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null}getLeadingSpacerLines(){return this.leadingSpacerLines}getTrailingSpacerLines(){return this.trailingSpacerLines}setSpacers(e,t){this.leadingSpacerLines=Math.max(0,e),this.trailingSpacerLines=Math.max(0,t)}getInlineSpacerWidth(){return this.inlineSpacerWidth}getAnchoredWordIndex(){return this.anchoredWordIndex}setInlineSpacer(e,t){this.inlineSpacerWidth=Math.max(0,e),this.anchoredWordIndex=t}anchorWord2D(e,t,n,r=600,s=280,a=31.5){if(this.words.length===0)return;e=Math.max(0,Math.min(e,this.words.length-1)),this.anchoredWordIndex=e;const o=Math.max(3,Math.floor(s/a)),c=Math.max(0,Math.min(Math.floor(n/a),o-1)),l=60,u=Math.max(300,r||600),h=Math.max(4,Math.floor(u/l)),d=Math.max(0,u-80),f=Math.min(Math.max(0,t),d);let g=Math.floor(f/l);g=Math.max(0,Math.min(g,h-1));const M=f-g*l;this.inlineSpacerWidth=M>8?Math.round(M):0;const m=c*h+g;if(e>=m)this.currentStartIndex=e-m,this.leadingSpacerLines=0;else{this.currentStartIndex=0;const p=Math.max(0,e-g),x=Math.ceil(p/h);this.leadingSpacerLines=Math.max(0,c-x)}this.trailingSpacerLines=0}anchorWordToLine(e,t,n=8,r=9){this.anchorWord2D(e,0,t*31.5,r*65,n*31.5,31.5)}}class Uc{constructor(e){De(this,"reflowEngine");De(this,"currentActiveWordIndex",0);De(this,"isAutoAdvancing",!1);De(this,"isManualNavigating",!1);De(this,"onWordFocusCallback");De(this,"onPageTurnCallback");this.reflowEngine=e}onWordFocus(e){this.onWordFocusCallback=e}onPageTurn(e){this.onPageTurnCallback=e}setManualNavigating(e){this.isManualNavigating=e}syncAudioProgress(e){if(this.isManualNavigating)return;this.currentActiveWordIndex=e;const t=this.reflowEngine.getVisibleTokens(),n=t[t.length-1];this.onWordFocusCallback&&this.onWordFocusCallback(this.currentActiveWordIndex),n&&e>=n.index&&!this.isAutoAdvancing&&(this.isAutoAdvancing=!0,this.reflowEngine.stepForward(n.index,()=>{this.isAutoAdvancing=!1,this.onPageTurnCallback&&this.onPageTurnCallback()}))}getActiveWordIndex(){return this.currentActiveWordIndex}setActiveWordIndex(e){this.currentActiveWordIndex=e,this.onWordFocusCallback&&this.onWordFocusCallback(e)}}class Nc{constructor(){De(this,"audioCtx",null);De(this,"bgmAudio",null);De(this,"bgmGainNode",null);De(this,"bgmVolume",.6);De(this,"deckA",null);De(this,"deckB",null);De(this,"deckAWired",!1);De(this,"deckBWired",!1);De(this,"activeSlot","A");De(this,"deckUrls",{A:null,B:null});De(this,"deckOwnedBlob",{A:!1,B:!1});De(this,"voiceGainNode",null);De(this,"voiceFilterNode",null);De(this,"voiceVolume",.9);De(this,"playbackRate",1);De(this,"isDucking",!1);De(this,"narratorType","studio_master")}ensureAudioContext(){if(!this.audioCtx){const e=window.AudioContext||window.webkitAudioContext;this.audioCtx=new e}this.audioCtx.state==="suspended"&&this.audioCtx.resume()}ensureVoiceDecks(){if(this.deckA||(this.deckA=new Audio,this.deckA.crossOrigin="anonymous"),this.deckB||(this.deckB=new Audio,this.deckB.crossOrigin="anonymous"),!!this.audioCtx){if(this.voiceGainNode||(this.voiceGainNode=this.audioCtx.createGain(),this.voiceGainNode.gain.value=this.voiceVolume),this.voiceFilterNode||(this.voiceFilterNode=this.audioCtx.createBiquadFilter(),this.voiceFilterNode.type="peaking",this.voiceFilterNode.frequency.value=2400,this.voiceFilterNode.gain.value=1.5,this.voiceFilterNode.connect(this.voiceGainNode),this.voiceGainNode.connect(this.audioCtx.destination)),!this.deckAWired&&this.deckA)try{this.audioCtx.createMediaElementSource(this.deckA).connect(this.voiceFilterNode),this.deckAWired=!0}catch(e){console.warn("DeckA MediaElementSource hiba:",e)}if(!this.deckBWired&&this.deckB)try{this.audioCtx.createMediaElementSource(this.deckB).connect(this.voiceFilterNode),this.deckBWired=!0}catch(e){console.warn("DeckB MediaElementSource hiba:",e)}}}getDeck(e){return e==="A"?this.deckA:this.deckB}getActiveDeck(){return this.getDeck(this.activeSlot)}getStandbySlot(){return this.activeSlot==="A"?"B":"A"}clearSlot(e){const t=this.getDeck(e),n=this.deckUrls[e],r=this.deckOwnedBlob[e];if(this.deckUrls[e]=null,this.deckOwnedBlob[e]=!1,t){try{t.pause()}catch{}t.ontimeupdate=null,t.onended=null,t.onerror=null,t.removeAttribute("src"),t.src=""}if(r&&n&&n.startsWith("blob:"))try{URL.revokeObjectURL(n)}catch{}}setBgmVolume(e){this.bgmVolume=Math.max(0,Math.min(e,1)),this.applyBgmGain()}getBgmVolume(){return this.bgmVolume}setVoiceVolume(e){this.voiceVolume=Math.max(0,Math.min(e,1)),this.voiceGainNode&&this.audioCtx&&this.voiceGainNode.gain.setTargetAtTime(this.voiceVolume,this.audioCtx.currentTime,.05)}getVoiceVolume(){return this.voiceVolume}setPlaybackRate(e){this.playbackRate=Math.max(.7,Math.min(e,2)),this.deckA&&(this.deckA.playbackRate=this.playbackRate),this.deckB&&(this.deckB.playbackRate=this.playbackRate)}getPlaybackRate(){return this.playbackRate}setDucking(e){this.isDucking=e,this.applyBgmGain()}applyBgmGain(){if(!this.bgmGainNode||!this.audioCtx)return;const e=this.isDucking?this.bgmVolume*.32:this.bgmVolume;this.bgmGainNode.gain.setTargetAtTime(e,this.audioCtx.currentTime,.15)}loadBgm(e,t=!0){if(this.ensureAudioContext(),this.bgmAudio&&this.bgmAudio.pause(),this.bgmAudio=new Audio(e),this.bgmAudio.loop=t,this.bgmAudio.crossOrigin="anonymous",this.audioCtx){const n=this.audioCtx.createMediaElementSource(this.bgmAudio);this.bgmGainNode=this.audioCtx.createGain(),this.applyBgmGain(),n.connect(this.bgmGainNode),this.bgmGainNode.connect(this.audioCtx.destination)}}bindDeckCallbacks(e,t,n,r,s=0){const a=this.deckUrls[e];if(s>0){const o=()=>{this.activeSlot===e&&this.deckUrls[e]===a&&t.duration&&(t.currentTime=Math.min(Math.max(0,t.duration-.2),s))};t.readyState>=1?o():t.addEventListener("loadedmetadata",o,{once:!0})}t.onended=n?()=>{this.activeSlot!==e||this.deckUrls[e]!==a||(n(),this.isVoicePlaying()||this.setDucking(!1))}:null,t.ontimeupdate=r?()=>{this.activeSlot!==e||this.deckUrls[e]!==a||r(t.currentTime)}:null}loadVoice(e,t,n,r=0){this.ensureAudioContext(),this.clearSlot(this.activeSlot),this.ensureVoiceDecks();const s=this.activeSlot,a=this.getDeck(s);a&&(this.deckUrls[s]=e,this.deckOwnedBlob[s]=e.startsWith("blob:"),a.crossOrigin="anonymous",a.preload="auto",a.playbackRate=this.playbackRate,a.src=e,this.bindDeckCallbacks(s,a,t,n,r))}preloadStandbyVoice(e){if(!e)return;this.ensureAudioContext(),this.ensureVoiceDecks();const t=this.getStandbySlot();if(this.deckUrls[t]===e)return;this.clearSlot(t);const n=this.getDeck(t);if(n){this.deckUrls[t]=e,this.deckOwnedBlob[t]=e.startsWith("blob:"),n.crossOrigin="anonymous",n.preload="auto",n.playbackRate=this.playbackRate,n.src=e;try{n.load()}catch{}}}getStandbyUrl(){return this.deckUrls[this.getStandbySlot()]}swapToStandbyVoice(e,t){const n=this.activeSlot,r=this.getStandbySlot();if(!this.deckUrls[r])return!1;const s=this.getDeck(r);if(!s)return!1;if(this.ensureAudioContext(),this.clearSlot(n),this.activeSlot=r,s.playbackRate=this.playbackRate,s.currentTime>.01)try{s.currentTime=0}catch{}return this.bindDeckCallbacks(r,s,e,t,0),this.bgmAudio&&this.bgmAudio.paused&&this.bgmAudio.play().catch(a=>console.warn("BGM play hiba:",a)),this.setDucking(!0),s.play().catch(a=>console.warn("Voice swap play hiba:",a)),!0}play(){this.ensureAudioContext(),this.bgmAudio&&this.bgmAudio.paused&&this.bgmAudio.play().catch(t=>console.warn("BGM play hiba:",t));const e=this.getActiveDeck();e&&this.deckUrls[this.activeSlot]&&e.paused&&(this.setDucking(!0),e.play().catch(t=>console.warn("Voice play hiba:",t)))}pause(){const e=this.getActiveDeck();e&&!e.paused&&e.pause(),this.bgmAudio&&!this.bgmAudio.paused&&this.bgmAudio.pause(),this.setDucking(!1)}seek(e){const t=this.getActiveDeck();t&&this.deckUrls[this.activeSlot]&&(t.currentTime=Math.max(0,e))}getCurrentTime(){const e=this.getActiveDeck();return e&&this.deckUrls[this.activeSlot]?e.currentTime:0}getDuration(){const e=this.getActiveDeck();return e&&this.deckUrls[this.activeSlot]&&e.duration||0}isVoicePlaying(){const e=this.getActiveDeck();return!!(e&&this.deckUrls[this.activeSlot]&&!e.paused)}hasVoice(){return!!this.deckUrls[this.activeSlot]}stopVoice(){const e=this.getActiveDeck();e&&this.deckUrls[this.activeSlot]&&(e.pause(),e.currentTime=0),this.setDucking(!1)}clearVoice(){this.clearSlot("A"),this.clearSlot("B"),this.setDucking(!1)}}const kc=[{id:"water_deep",name:"Mélytenger / Árok",color:"#0b1d3a",category:"water",range:"< -2000m",tooltip:"Abisszális tengeri árkok (< -2000m)"},{id:"water_mid",name:"Nyílt Óceán",color:"#1a3c6e",category:"water",range:"-2000m .. -200m",tooltip:"Közepes tengermélység (-2000m .. -200m)"},{id:"water_shallow",name:"Sekély Tenger / Part",color:"#4fa3d1",category:"water",range:"-200m .. 0m",tooltip:"Part menti sekély vizek (-200m .. 0m)"},{id:"depression",name:"Mélyföld",color:"#1b4332",category:"lowland",range:"< 0m (Szárazföld)",tooltip:"Tengerszint alatti szárazföldi depressziók"},{id:"plain_low",name:"Alacsony Alföld",color:"#52b788",category:"lowland",range:"0m .. 100m",tooltip:"Tengerparti síkságok (0m .. 100m)"},{id:"plain_high",name:"Magas Alföld / Síkság",color:"#95d5b2",category:"lowland",range:"100m .. 200m",tooltip:"Emelkedő síkvidékek (100m .. 200m)"},{id:"hill_low",name:"Alacsony Dombság",color:"#e9d8a6",category:"hill",range:"200m .. 350m",tooltip:"Lankás dombvidékek (200m .. 350m)"},{id:"hill_high",name:"Magas Dombság",color:"#ee9b00",category:"hill",range:"350m .. 500m",tooltip:"Hullámos dombságok (350m .. 500m)"},{id:"mountain_low",name:"Alacsony Középhegység",color:"#ca6702",category:"mountain",range:"500m .. 800m",tooltip:"Erdős középhegységek (500m .. 800m)"},{id:"mountain_mid",name:"Középhegység",color:"#bb3e03",category:"mountain",range:"800m .. 1100m",tooltip:"Meredek hegygerincek (800m .. 1100m)"},{id:"mountain_high",name:"Magas Középhegység",color:"#9b2226",category:"mountain",range:"1100m .. 1500m",tooltip:"Fenyves bércek (1100m .. 1500m)"},{id:"alpine_rock",name:"Alpesi Sziklavilág",color:"#4a4e69",category:"mountain",range:"1500m .. 2200m",tooltip:"Fahatár feletti sziklák (1500m .. 2200m)"},{id:"alpine_peak",name:"Magashegység / Csúcs",color:"#6c757d",category:"mountain",range:"2200m .. 3000m",tooltip:"Ormok és csúcsok (2200m .. 3000m)"},{id:"snow_glacier",name:"Örök Hó & Gleccser",color:"#ffffff",category:"mountain",range:"> 3000m",tooltip:"Állandó hómezők (> 3000m)"},{id:"volcano_lava",name:"Vulkáni / Parázsmező",color:"#7f1d1d",category:"special",range:"Vulkáni Zóna",tooltip:"Vulkáni bazalt és láva"},{id:"wetland_swamp",name:"Mocsár / Lagúna",color:"#2d6a4f",category:"special",range:"Vadvíz / Láp",tooltip:"Tőzeglápok és mangrove"}];class Fc{constructor(){De(this,"mapData",null);De(this,"zoom",1);De(this,"panX",0);De(this,"panY",0);De(this,"isDragging",!1);De(this,"lastDragX",0);De(this,"lastDragY",0);De(this,"onTargetChangedCallback");De(this,"idCanvas",null);De(this,"idCtx",null)}loadMap(e){var t;if(this.mapData=e,this.zoom=1,this.panX=0,this.panY=0,this.idCanvas=null,this.idCtx=null,(t=e.vectorZoneLayer)!=null&&t.idMaskDataUrl){const n=new Image;n.onload=()=>{this.idCanvas=document.createElement("canvas"),this.idCanvas.width=n.naturalWidth||n.width||1408,this.idCanvas.height=n.naturalHeight||n.height||768,this.idCtx=this.idCanvas.getContext("2d",{willReadFrequently:!0}),this.idCtx&&(this.idCtx.drawImage(n,0,0),this.evaluateTarget())},n.src=e.vectorZoneLayer.idMaskDataUrl}this.evaluateTarget()}onTargetChanged(e){this.onTargetChangedCallback=e}setZoom(e){this.zoom=Math.max(.45,Math.min(e,5)),this.evaluateTarget()}getZoom(){return this.zoom}zoomIn(e=.25){this.setZoom(this.zoom+e)}zoomOut(e=.25){this.setZoom(this.zoom-e)}zoomByRatio(e){this.setZoom(this.zoom*e)}resetZoom(){this.zoom=1,this.panX=0,this.panY=0,this.evaluateTarget()}startDrag(e,t){this.isDragging=!0,this.lastDragX=e,this.lastDragY=t}dragMove(e,t){if(!this.isDragging)return;const n=e-this.lastDragX,r=t-this.lastDragY;this.panX+=n,this.panY+=r,this.lastDragX=e,this.lastDragY=t,this.evaluateTarget()}endDrag(){this.isDragging=!1}getPan(){return{x:this.panX,y:this.panY}}getCurrentCoordinates(){const e=Math.max(0,Math.min(100,50-this.panX/(300*this.zoom)*100)),t=Math.max(0,Math.min(100,50-this.panY/(300*this.zoom)*100)),n=Math.floor(10+t/100*8),r=Math.floor(t%10*6),s=Math.floor(65+e/100*15),a=Math.floor(e%10*6);return`ÉSz ${n}°${r.toString().padStart(2,"0")}', NYh ${s}°${a.toString().padStart(2,"0")}'`}evaluateTarget(){var c,l;if(!this.mapData||!this.onTargetChangedCallback)return;const e=Math.max(0,Math.min(100,50-this.panX/(300*this.zoom)*100)),t=Math.max(0,Math.min(100,50-this.panY/(300*this.zoom)*100)),n=this.getCurrentCoordinates();let r=null,s=7.5;for(const u of this.mapData.anchors){const h=Math.hypot(u.xPercent-e,u.yPercent-t);h<s&&(s=h,r=u)}let a=null;if((c=this.mapData.vectorZoneLayer)!=null&&c.zones){const d=e/100*1408,f=t/100*768;for(const g of this.mapData.vectorZoneLayer.zones)if(g.geometry&&g.geometry.length>0&&this.pointInMultiPolygon([d,f],g.geometry)){a=g;break}if(!a&&this.idCanvas&&this.idCtx){const g=Math.floor(e/100*this.idCanvas.width),M=Math.floor(t/100*this.idCanvas.height);if(g>=0&&g<this.idCanvas.width&&M>=0&&M<this.idCanvas.height){const m=this.idCtx.getImageData(g,M,1,1).data;if(m[3]>=30){const p=m[0]<<8|m[1];a=this.mapData.vectorZoneLayer.zones.find(x=>x.numericId===p)||null}}}}let o=null;if((l=this.mapData.elevationLayer)!=null&&l.levels){const d=e/100*1408,f=t/100*768;for(const g of kc){const M=this.mapData.elevationLayer.levels[g.id];if(M&&M.length>0&&this.pointInMultiPolygon([d,f],M)){o=g;break}}}this.onTargetChangedCallback(r,n,a,o)}pointInRing(e,t){let n=!1;const r=e[0],s=e[1];for(let a=0,o=t.length-1;a<t.length;o=a++){const c=t[a][0],l=t[a][1],u=t[o][0],h=t[o][1];l>s!=h>s&&r<(u-c)*(s-l)/(h-l)+c&&(n=!n)}return n}pointInPolygon(e,t){if(!t||t.length===0||!this.pointInRing(e,t[0]))return!1;for(let n=1;n<t.length;n++)if(this.pointInRing(e,t[n]))return!1;return!0}pointInMultiPolygon(e,t){if(!t)return!1;for(const n of t)if(this.pointInPolygon(e,n))return!0;return!1}}class Oc{constructor(){De(this,"isScrollMode",!1)}activate(e){this.isScrollMode=e}getStatusBadge(){return this.isScrollMode?{text:"📜 Soványított LETkristály Másolat (Zene és 3D Álomkép nélkül)",color:"#94a3b8",isDegraded:!0}:{text:"💎 Felszentelt Kristálykönyv (Full Multimédiás Éber Álom)",color:"#d4af37",isDegraded:!1}}allowsMultimedia(){return!this.isScrollMode}}const vr=class vr{constructor(){De(this,"bookmarks",[]);this.loadFromStorage()}loadFromStorage(){try{const e=localStorage.getItem(vr.STORAGE_KEY);e?this.bookmarks=JSON.parse(e):this.bookmarks=[]}catch(e){console.warn("[KrystBookmarkEngine] Nem sikerült beolvasni a könyvjelzőket:",e),this.bookmarks=[]}}saveToStorage(){try{localStorage.setItem(vr.STORAGE_KEY,JSON.stringify(this.bookmarks))}catch(e){console.error("[KrystBookmarkEngine] Hiba a könyvjelzők mentésekor:",e)}}addBookmark(e){var a,o;const t=new Date().toISOString(),n=`bm_${Date.now()}_${Math.random().toString(36).substring(2,7)}`,r=(a=e.title)!=null&&a.trim()?e.title.trim():`${e.chapterTitle} (${new Date().toLocaleTimeString("hu-HU",{hour:"2-digit",minute:"2-digit"})})`,s={id:n,bookId:e.bookId,title:r,charOffset:e.charOffset,wordIndex:e.wordIndex,chapterIndex:e.chapterIndex,chapterTitle:e.chapterTitle,quoteSnippet:e.quoteSnippet.trim(),note:((o=e.note)==null?void 0:o.trim())||"",audioTimestamp:e.audioTimestamp,scrollRatio:typeof e.scrollRatio=="number"?Math.max(0,Math.min(1,e.scrollRatio)):void 0,isAuto:!!e.isAuto,createdAt:t,updatedAt:t};return s.isAuto&&(this.bookmarks=this.bookmarks.filter(c=>!(c.bookId===e.bookId&&c.isAuto))),this.bookmarks.unshift(s),this.saveToStorage(),s}updateBookmark(e,t){const n=this.bookmarks.find(r=>r.id===e);return n?(t.title!==void 0&&(n.title=t.title.trim()),t.note!==void 0&&(n.note=t.note.trim()),n.updatedAt=new Date().toISOString(),this.saveToStorage(),!0):!1}deleteBookmark(e){const t=this.bookmarks.length;return this.bookmarks=this.bookmarks.filter(n=>n.id!==e),this.bookmarks.length!==t?(this.saveToStorage(),!0):!1}async copyBookmarkToClipboard(e){const t=this.bookmarks.find(s=>s.id===e);if(!t)throw new Error("A könyvjelző nem található.");const n=t.audioTimestamp!==void 0?` (Időkód: ${Math.floor(t.audioTimestamp/60)}:${Math.floor(t.audioTimestamp%60).toString().padStart(2,"0")})`:"";let r=`«${t.quoteSnippet}»
— ${t.chapterTitle}${n}`;return t.note&&(r+=`
📝 Jegyzet: ${t.note}`),navigator.clipboard&&navigator.clipboard.writeText&&await navigator.clipboard.writeText(r),r}searchBookmarks(e,t){let n=this.bookmarks;t&&(n=n.filter(s=>s.bookId===t));const r=e.trim().toLowerCase();return r?n.filter(s=>s.title.toLowerCase().includes(r)||s.note.toLowerCase().includes(r)||s.quoteSnippet.toLowerCase().includes(r)||s.chapterTitle.toLowerCase().includes(r)):n}getAutoBookmark(e){return this.bookmarks.find(t=>t.bookId===e&&t.isAuto)}getBookmarksByBook(e){return this.bookmarks.filter(t=>t.bookId===e)}};De(vr,"STORAGE_KEY","kryst_reader_bookmarks_v32");let fa=vr;function Bc(i,e=18,t=40){if(!i||i.byteLength<44)return i;const n=new DataView(i);if(n.getUint32(0,!1)!==1380533830||n.getUint32(8,!1)!==1463899717)return i;let r=0,s=0,a=0,o=0,c=-1,l=0,u=12;const h=i.byteLength;for(;u+8<=h;){const O=n.getUint32(u,!1),X=n.getUint32(u+4,!0),k=u+8;if(O===1718449184&&k+16<=h)r=n.getUint16(k,!0),s=n.getUint16(k+2,!0),a=n.getUint32(k+4,!0),o=n.getUint16(k+12+2,!0);else if(O===1684108385){c=k,l=Math.min(X,Math.max(0,h-k));break}u=k+X+(X&1)}if(r!==1||o!==16||s<1||a<8e3||c<0||l<1024)return i;const d=s*2,f=Math.floor(l/d);if(f<=0)return i;const g=180;let M=f,m=-1;for(let O=0;O<f;O++){const X=c+O*d;let k=!1;for(let te=0;te<s;te++){const H=n.getInt16(X+te*2,!0);if(H>g||H<-g){k=!0;break}}if(k){M=O;break}}if(M>=f)return i;for(let O=f-1;O>=M;O--){const X=c+O*d;let k=!1;for(let te=0;te<s;te++){const H=n.getInt16(X+te*2,!0);if(H>g||H<-g){k=!0;break}}if(k){m=O;break}}if(M>m)return i;const p=Math.floor(a*e/1e3),x=Math.floor(a*t/1e3),T=Math.max(0,M-p),P=Math.min(f,m+1+x)-T,w=f-P,_=Math.floor(a*.03);if(w<_||P<=0)return i;const b=P*d,F=new ArrayBuffer(44+b),L=new DataView(F),z=new Uint8Array(F),W=new Uint8Array(i);L.setUint32(0,1380533830,!1),L.setUint32(4,36+b,!0),L.setUint32(8,1463899717,!1),L.setUint32(12,1718449184,!1),L.setUint32(16,16,!0),L.setUint16(20,1,!0),L.setUint16(22,s,!0),L.setUint32(24,a,!0),L.setUint32(28,a*d,!0),L.setUint16(32,d,!0),L.setUint16(34,16,!0),L.setUint32(36,1684108385,!1),L.setUint32(40,b,!0);const J=c+T*d;z.set(W.subarray(J,J+b),44);const C=Math.min(Math.floor(a*.003),Math.floor(P/4));if(C>1)for(let O=0;O<C;O++){const X=O/C,k=44+O*d,te=O/C,H=44+(P-1-O)*d;for(let re=0;re<s;re++){const le=L.getInt16(k+re*2,!0);L.setInt16(k+re*2,Math.round(le*X),!0);const Le=L.getInt16(H+re*2,!0);L.setInt16(H+re*2,Math.round(Le*te),!0)}}return F}const gr=[{id:"ferenc",name:"Ferenc",role:"Kalandor",icon:"⚓",gender:"male",description:"Mély, magabiztos tengerész férfihang"},{id:"peter",name:"Péter",role:"Fiatal kalóz",icon:"⚡",gender:"male",description:"Pörgős, vagány, érces kalózhang"},{id:"zenia",name:"Zénia",role:"Tengerésznő",icon:"🌊",gender:"female",description:"Tiszta, dallamos tengerész női hang"},{id:"csaba",name:"Csaba",role:"Veterán kapitány",icon:"📜",gender:"male",description:"Rekedtes, megfontolt mély bariton"}],Rl="http://127.0.0.1:5005";let fi=0;function Ao(){if(fi++,"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}function zc(){try{const i=(window.location.hostname||"").toLowerCase();return i==="localhost"||i==="127.0.0.1"||i==="[::1]"}catch{return!1}}async function To(i=800){if(!zc())return!1;const e=new AbortController,t=setTimeout(()=>e.abort(),i);try{return(await fetch(`${Rl}/health`,{method:"GET",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(t)}}function Or(i,e=200,t){const n=String(i||"").replace(/<[^>]+>/g," ").replace(/&nbsp;/gi," ").replace(/\r\n/g,`
`).trim();if(!n)return[];const r=typeof t=="number"&&t>0?t:e,s=[],a=n.split(/\n+/).map(o=>o.replace(/[ \t]+/g," ").trim()).filter(o=>o.length>0);for(const o of a){const c=/^[-–—„"«]/.test(o),l=[];let u="";const h=()=>s.length===0&&l.length===0?r:e,d=f=>{const g=f.trim();if(!g)return;const M=h();if(u)u.length+1+g.length<=M?u+=" "+g:(l.push(u),u="",d(g));else if(g.length<=M)u=g;else{const m=g.split(/\s+/);for(const p of m){const x=h();if(p.length>x){u&&(l.push(u),u="");for(let T=0;T<p.length;T+=x)l.push(p.slice(T,T+x))}else u?u.length+1+p.length<=x?u+=" "+p:(l.push(u),u=p):u=p}}};if(o.length<=h())d(o);else{const f=o.split(new RegExp("(?<=[.!?…])\\s+"));for(const g of f)d(g)}u&&l.push(u),l.forEach((f,g)=>{s.push({text:f,endsParagraph:g===l.length-1,isDialogue:c||/^[-–—„"«]/.test(f)})})}return s}function Hc(i,e){const t=((i==null?void 0:i.text)||"").trimEnd().replace(/["”’»]+$/,"").trimEnd();return t.endsWith("...")||t.endsWith("…")?260:i!=null&&i.endsParagraph?180:i!=null&&i.isDialogue||e!=null&&e.isDialogue?70:0}const Cl="kryst_tts_wav_cache",Gc=160,hr=new Set;function Pl(i,e,t){const n=`${i}|${e.toLowerCase()}|${t.trim()}`;let r=2166136261,s=3735928559;for(let c=0;c<n.length;c++){const l=n.charCodeAt(c);r^=l,r=Math.imul(r,16777619),s^=l,s=Math.imul(s,2246822507)}const a=i.replace(/[^a-z0-9_-]/gi,"").slice(0,12)||"tts",o=e.replace(/[^a-z0-9_-]/gi,"").slice(0,24)||"v";return`${a}_${o}_${(r>>>0).toString(16)}_${(s>>>0).toString(16)}_${n.length}.wav`}async function Ll(i,e,t){if(!navigator.storage||typeof navigator.storage.getDirectory!="function")return null;try{const n=Pl(i,e,t),o=await(await(await(await navigator.storage.getDirectory()).getDirectoryHandle(Cl,{create:!1})).getFileHandle(n,{create:!1})).getFile();return o.size<1e3?null:(hr.add(n),URL.createObjectURL(o))}catch{return null}}async function Il(i,e,t,n){if(!(!navigator.storage||typeof navigator.storage.getDirectory!="function"))try{const r=Pl(i,e,t),a=await(await navigator.storage.getDirectory()).getDirectoryHandle(Cl,{create:!0}),c=await(await a.getFileHandle(r,{create:!0})).createWritable();if(await c.write(n),await c.close(),hr.add(r),hr.size>Gc){const l=hr.values().next().value;if(l){hr.delete(l);try{const u=a;typeof u.removeEntry=="function"&&await u.removeEntry(l)}catch{}}}}catch{}}async function Ns(i,e="ferenc",t=1,n,r=45e3){if(n!=null&&n.aborted)return{success:!1,aborted:!0,engine:"aborted"};const s=`${e.toLowerCase()}@${(t||1).toFixed(2)}`,a=await Ll("local_v2",s,i);if(a)return{success:!0,audioUrl:a,engine:"local_piper_cache"};const o=new AbortController;let c=!1;const l=setTimeout(()=>{c=!0,o.abort()},r),u=()=>o.abort();n==null||n.addEventListener("abort",u,{once:!0});try{const h=await fetch(`${Rl}/synthesize`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:i,voice:e.toLowerCase(),lang:"hu",speed:t}),signal:o.signal});if(!h.ok)throw new Error(`HTTP ${h.status}: ${h.statusText}`);const d=await h.json();if(n!=null&&n.aborted)return{success:!1,aborted:!0,engine:"aborted"};if(d.success&&d.audioBase64){const f=window.atob(d.audioBase64),g=new Uint8Array(f.length);for(let x=0;x<f.length;x++)g[x]=f.charCodeAt(x);const M=Bc(g.buffer,18,40),m=new Blob([M],{type:"audio/wav"}),p=URL.createObjectURL(m);return Il("local_v2",s,i,m),{success:!0,audioUrl:p,engine:d.engine||"local_piper"}}else throw new Error(d.message||"Beszédszintézis nem adott vissza hanganyagot.")}catch(h){if(n!=null&&n.aborted&&!c)return{success:!1,aborted:!0,engine:"aborted"};const d=c?`Időtúllépés (${Math.round(r/1e3)} mp)`:h instanceof Error?h.message:String(h);return console.warn(`[PiperTtsBridge] Helyi Piper hiba (${d}).`),{success:!1,offline:!0,engine:"local_piper_offline",error:d}}finally{clearTimeout(l),n==null||n.removeEventListener("abort",u)}}function Vc(i,e,t,n){if(!("speechSynthesis"in window)){console.error("Web Speech API nem támogatott a jelenlegi böngészőben.");return}const r=++fi;window.speechSynthesis.cancel();const s=new SpeechSynthesisUtterance(i);s.lang="hu-HU";const o=window.speechSynthesis.getVoices().find(l=>l.lang.toLowerCase().startsWith("hu"));o&&(s.voice=o);const c=e.toLowerCase();c==="ferenc"?(s.pitch=.92,s.rate=1):c==="peter"?(s.pitch=1.15,s.rate=1.18):c==="zenia"?(s.pitch=1.25,s.rate=1.02):c==="csaba"&&(s.pitch=.82,s.rate=.88),s.onboundary=l=>{r===fi&&l.name},s.onend=()=>{},s.onerror=l=>{r===fi&&console.warn("[WebSpeech Fallback] Lejátszási hiba:",l)},window.speechSynthesis.speak(s)}const ks=new Map,Dl=new Map,Fs=new Set,hs=new Map;let sr=null,Wc=1;const fr=new Map,Pn=[];let xr=!1,Ul=1;const yr=[],Sr=[],Ln=new Map;function Xc(){const i=typeof navigator<"u"&&typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:0;return xr&&i>=6?2:1}function Nl(){return new Worker(new URL(""+new URL("opfsPiperWorker-_KY0jgYs.js",import.meta.url).href,import.meta.url),{type:"module"})}function $c(){if(sr)return sr;const i=Nl();return i.onmessage=e=>{const t=e.data;if(!t||typeof t.id!="number")return;const n=fr.get(t.id);if(n){if(t.type==="progress"&&typeof t.pct=="number"&&n.voiceKey){Dl.set(n.voiceKey,t.pct);const r=hs.get(n.voiceKey);r&&r.forEach(s=>{try{s(t.pct)}catch{}});return}fr.delete(t.id),t.ok?n.resolve({stored:t.stored,ready:t.ready}):n.reject(new Error(t.error||"OPFS Worker hiba"))}},i.onerror=e=>{fr.forEach(t=>{t.reject(new Error(e.message||"OPFS Storage Worker hiba"))}),fr.clear();try{i.terminate()}catch{}sr===i&&(sr=null)},sr=i,i}function pa(i){const e=Pn[i];if(e)return e;const t=Nl(),n={id:i,worker:t,busyJob:null,warmedVoices:new Set};return t.onmessage=r=>{const s=r.data;if(!s||typeof s.id!="number")return;i===0&&s.ok&&(xr=!0);const a=Ln.get(s.id);if(!a){s.ok?i===0&&setTimeout(ys,0):(console.warn(`[PiperTtsBridge] OPFS Worker #${i} előmelegítési hiba:`,s.error||"Ismeretlen hiba"),n.warmedVoices.clear());return}if(Ln.delete(s.id),a.cleanup&&a.cleanup(),s.ok&&s.empty)a.resolve({success:!0,empty:!0,engine:"opfs_piper_wasm",speedMultiplier:a.speedMultiplier});else if(s.ok&&s.buffer instanceof ArrayBuffer){const o=new Blob([s.buffer],{type:"audio/wav"}),c=URL.createObjectURL(o);a.resolve({success:!0,audioUrl:c,engine:"opfs_piper_wasm",speedMultiplier:a.speedMultiplier})}else a.resolve({success:!1,engine:"opfs_piper_error",error:s.error||"OPFS WASM worker szintézis hiba"})},t.onerror=r=>{const s=r.message||`OPFS Synth Worker #${i} hiba`;Ln.forEach((a,o)=>{a.slotIdx===i&&(Ln.delete(o),a.cleanup&&a.cleanup(),a.resolve({success:!1,engine:"opfs_piper_error",error:s}))}),n.busyJob=null,n.warmedVoices.clear();try{t.terminate()}catch{}Pn[i]===n&&delete Pn[i],i===0&&(xr=!1)},Pn[i]=n,n}function Kc(i=!1,e="all"){const t=r=>{for(let s=r.length-1;s>=0;s--){const a=r[s];(e==="all"||a.priority===e)&&(r.splice(s,1),a.aborted=!0,a.removeAbortListener&&a.removeAbortListener(),a.resolve({success:!1,aborted:!0,engine:"aborted"}))}};t(yr),t(Sr);let n=!1;Ln.forEach((r,s)=>{(e==="all"||r.priority===e)&&(n=!0,Ln.delete(s),r.cleanup&&r.cleanup(),r.resolve({success:!1,aborted:!0,engine:"aborted"}))});for(let r=0;r<Pn.length;r++){const s=Pn[r];if(s&&(s.busyJob&&(e==="all"||s.busyJob.priority===e)&&(s.busyJob=null),i&&n)){s.warmedVoices.clear();try{s.worker.terminate()}catch{}delete Pn[r]}}i&&n&&(Pn.length=0,xr=!1)}function Rr(i){const e=(i||"ferenc").toLowerCase();return e==="zenia"?{onnxVoiceId:"hu_HU-berta-medium",speedMultiplier:1.02}:e==="peter"?{onnxVoiceId:"hu_HU-imre-medium",speedMultiplier:1.15}:e==="csaba"?{onnxVoiceId:"hu_HU-imre-medium",speedMultiplier:.88}:{onnxVoiceId:"hu_HU-imre-medium",speedMultiplier:1}}function Mr(){var i;try{if(typeof Worker!="function"||typeof WebAssembly!="object"||!navigator.storage||typeof navigator.storage.getDirectory!="function"||window.isSecureContext===!1)return!1;const e=navigator;if((i=e.connection)!=null&&i.saveData)return!1;const t=navigator.userAgent||"";return!(/Android|iPhone|iPad|iPod|Mobile/i.test(t)||typeof e.deviceMemory=="number"&&e.deviceMemory<4||typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<4)}catch{return!1}}async function fs(i){if(!Mr())return!1;try{const{onnxVoiceId:e}=Rr(i),n=await(await navigator.storage.getDirectory()).getDirectoryHandle("piper",{create:!1});return(await(await n.getFileHandle(`${e}.onnx`)).getFile()).size<5e5?!1:(await(await n.getFileHandle(`${e}.onnx.json`)).getFile()).size>50}catch{return!1}}function ar(i){if(!Mr())return;const{onnxVoiceId:e}=Rr(i),t=Pn[0];t&&t.warmedVoices.has(e)||fs(i).then(n=>{if(!n)return;const r=pa(0);if(!r.warmedVoices.has(e)){r.warmedVoices.add(e);try{const s=Ul++;r.worker.postMessage({id:s,type:"warmup",voiceId:e})}catch{r.warmedVoices.delete(e)}}})}function qc(i){const{onnxVoiceId:e}=Rr(i),t=Dl.get(e);return typeof t=="number"?t:null}function wo(i,e){const{onnxVoiceId:t}=Rr(i);if(!Mr()||Fs.has(t))return Promise.resolve(!1);if(e){let s=hs.get(t);s||(s=new Set,hs.set(t,s)),s.add(e)}const n=ks.get(t);if(n)return n;const r=(async()=>{try{const s=$c(),a=Wc++,o=await new Promise((c,l)=>{fr.set(a,{voiceKey:t,resolve:u=>c(!!u.ready),reject:l}),s.postMessage({id:a,type:"download",voiceId:t})});return o||Fs.add(t),o}catch(s){return console.warn(`[PiperTtsBridge] OPFS P2P AI modell letöltés sikertelen (${t}):`,s),Fs.add(t),!1}finally{ks.delete(t),hs.delete(t)}})();return ks.set(t,r),r}function ys(){const i=r=>{var s;for(;r.length>0;){const a=r.shift();if(!a.aborted&&!((s=a.externalSignal)!=null&&s.aborted))return a}},e=r=>{var s;for(;r.length>0&&(r[0].aborted||(s=r[0].externalSignal)!=null&&s.aborted);)r.shift();return r.length>0},t=(r,s)=>{s.busyJob=r,s.warmedVoices.add(r.onnxVoiceId);const a=r.id,o=l=>{s.busyJob===r&&(s.busyJob=null),r.removeAbortListener&&r.removeAbortListener(),r.resolve(l),setTimeout(ys,0)},c=setTimeout(()=>{if(Ln.has(a)){Ln.delete(a),s.busyJob===r&&(s.busyJob=null),s.warmedVoices.clear();try{s.worker.terminate()}catch{}Pn[s.id]===s&&delete Pn[s.id],s.id===0&&(xr=!1),o({success:!1,engine:"opfs_piper_timeout",error:"OPFS WASM szintézis időtúllépés (60 mp)"})}},6e4);Ln.set(a,{speedMultiplier:r.speedMultiplier,priority:r.priority,slotIdx:s.id,cleanup:()=>{clearTimeout(c),s.busyJob===r&&(s.busyJob=null),setTimeout(ys,0)},resolve:l=>{l.success&&l.audioUrl&&l.engine==="opfs_piper_wasm"&&fetch(l.audioUrl).then(u=>u.arrayBuffer()).then(u=>Il("opfs_v2",r.onnxVoiceId,r.text,u)).catch(()=>{}),o(l)}}),s.worker.postMessage({id:a,type:"predict",text:r.text.trim(),voiceId:r.onnxVoiceId,strict:r.strict})},n=Xc();for(;e(yr);){let r=null;for(let a=0;a<n;a++){const o=pa(a);if(!o.busyJob){r=o;break}}if(!r)break;const s=i(yr);if(!s)break;t(s,r)}if(e(Sr)){const r=pa(0);if(!r.busyJob){const s=i(Sr);s&&t(s,r)}}}async function Br(i,e,t,n=!1,r="high"){if(t!=null&&t.aborted)return{success:!1,aborted:!0,engine:"aborted"};const{onnxVoiceId:s,speedMultiplier:a}=Rr(e);if(!n){const o=await Ll("opfs_v2",s,i);if(o)return{success:!0,audioUrl:o,engine:"opfs_piper_cache",speedMultiplier:a};if(t!=null&&t.aborted)return{success:!1,aborted:!0,engine:"aborted"}}return await new Promise(o=>{const c=Ul++,l={id:c,priority:r,text:i,onnxVoiceId:s,strict:n,speedMultiplier:a,externalSignal:t,resolve:o,aborted:!1},u=()=>{var g,M;l.aborted=!0;const h=l.priority==="high"?yr:Sr,d=h.indexOf(l);if(d!==-1){h.splice(d,1),(g=l.removeAbortListener)==null||g.call(l),o({success:!1,aborted:!0,engine:"aborted"});return}const f=Ln.get(c);f?(Ln.delete(c),f.cleanup&&f.cleanup(),o({success:!1,aborted:!0,engine:"aborted"})):((M=l.removeAbortListener)==null||M.call(l),o({success:!1,aborted:!0,engine:"aborted"}))};t&&(t.addEventListener("abort",u,{once:!0}),l.removeAbortListener=()=>t.removeEventListener("abort",u)),r==="high"?yr.push(l):Sr.push(l),ys()})}function Yc(i,e,t,n,r,s=.9){if(!("speechSynthesis"in window)){r&&r("A böngésző nem támogatja a Web Speech API-t.");return}const a=++fi;try{window.speechSynthesis.cancel()}catch{}const o=new SpeechSynthesisUtterance(i);o.lang="hu-HU",o.volume=Math.max(0,Math.min(1,typeof s=="number"?s:.9));const l=window.speechSynthesis.getVoices().find(d=>d.lang.toLowerCase().startsWith("hu"));l&&(o.voice=l);const u=(e||"ferenc").toLowerCase();let h=1;u==="ferenc"?(o.pitch=.92,h=1):u==="peter"?(o.pitch=1.15,h=1.12):u==="zenia"?(o.pitch=1.24,h=1.02):u==="csaba"&&(o.pitch=.82,h=.9),o.rate=Math.max(.6,Math.min(2,h*(t||1))),o.onend=()=>{a===fi&&n()},o.onerror=d=>{a===fi&&(d.error==="canceled"||d.error==="interrupted"||r&&r(d.error||"WebSpeech hiba"))},window.speechSynthesis.speak(o)}class Zc{constructor(){De(this,"state");De(this,"reflowEngine");De(this,"guideEngine");De(this,"audioMixer");De(this,"dreamStage");De(this,"mapEngine");De(this,"scrollReader");De(this,"bookmarkEngine");De(this,"activeBook",null);De(this,"activeMap",null);De(this,"onStateChangeCallback");De(this,"statusCallback");De(this,"playbackSessionId",0);De(this,"chapterBufferGenId",0);De(this,"interSegmentTimer",null);De(this,"ttsAbortController",null);De(this,"prefetchedUrls",new Set);De(this,"pausedChunkIndex",0);De(this,"isUsingWebSpeechChunk",!1);De(this,"activeVoiceSpeedMultiplier",1);this.reflowEngine=new Dc(75),this.guideEngine=new Uc(this.reflowEngine),this.audioMixer=new Nc,this.mapEngine=new Fc,this.scrollReader=new Oc,this.bookmarkEngine=new fa,this.state={mode:"browse",activeBookId:null,activeChapterIndex:0,activeWordIndex:0,isPlaying:!1,volumeBgm:.6,volumeVoice:.9,playbackRate:1,narratorType:"studio_master",selectedSingleVoice:"ferenc",isDucking:!1,activeMapId:null,mapZoom:1,mapPanX:0,mapPanY:0}}setDreamStage(e){this.dreamStage=e}setStatusCallback(e){this.statusCallback=e}setSelectedVoice(e){this.state.selectedSingleVoice=(e||"ferenc").toLowerCase(),ar(this.state.selectedSingleVoice),this.activeBook&&(this.state.mode==="read_listen"||this.state.mode==="audio_dream")&&this.startBackgroundChapterBuffer(),this.notify()}clearInterSegmentTimer(){this.interSegmentTimer!==null&&(clearTimeout(this.interSegmentTimer),this.interSegmentTimer=null)}cancelInflightAndClearAudio(e=!0,t=!1){if(this.playbackSessionId++,this.clearInterSegmentTimer(),t&&this.chapterBufferGenId++,this.ttsAbortController){try{this.ttsAbortController.abort()}catch{}this.ttsAbortController=null}Kc(!1,t?"all":"high"),this.prefetchedUrls.forEach(n=>{if(n.startsWith("blob:"))try{URL.revokeObjectURL(n)}catch{}}),this.prefetchedUrls.clear(),this.audioMixer.clearVoice(),this.audioMixer.pause(),Ao(),this.dreamStage&&this.dreamStage.setPaused(!0),this.isUsingWebSpeechChunk=!1,this.activeVoiceSpeedMultiplier=1,e&&(this.pausedChunkIndex=0),this.state.isPlaying=!1}stopAllAudio(e=!1){this.cancelInflightAndClearAudio(!0,!0),e&&(this.state.mode==="read_listen"||this.state.mode==="audio_dream")&&(this.state.mode="read"),this.notify()}onStateChange(e){this.onStateChangeCallback=e}notify(){this.onStateChangeCallback&&this.onStateChangeCallback({...this.state})}setMode(e){(e==="browse"||e==="map"||e==="bookmarks")&&this.cancelInflightAndClearAudio(!0,!0),this.state.mode=e,this.dreamStage&&this.dreamStage.setVisible(e==="audio_dream"),this.notify()}loadChapter(e,t=!1){if(!this.activeBook||e<0||e>=this.activeBook.chapters.length)return!1;this.cancelInflightAndClearAudio(!0,!0),this.state.activeChapterIndex=e;const n=this.activeBook.type==="scroll"||this.activeBook.type==="copy",r=this.activeBook.chapters[e];if(r){const s=r.paragraphs.join(`

`);let a=0;if(t){const o=s.split(/\s+/).filter(l=>l.length>0),c=Math.max(1,70);a=Math.max(0,o.length-c)}this.reflowEngine.setText(s,a),this.guideEngine.setActiveWordIndex(a),this.state.activeWordIndex=a,r.audioUrl&&!n&&this.audioMixer.loadVoice(r.audioUrl,()=>{this.state.isPlaying=!1,this.notify()},o=>{if(r.tokens&&r.tokens.length>0){const c=r.tokens.findIndex(l=>o>=l.startSec&&o<=l.endSec);c!==-1&&this.guideEngine.syncAudioProgress(c*8)}})}return this.notify(),!n&&(this.state.mode==="read_listen"||this.state.mode==="audio_dream")&&this.startBackgroundChapterBuffer(),!0}startBackgroundChapterBuffer(){if(!this.activeBook)return;const e=this.activeBook.chapters[this.state.activeChapterIndex];if(!e||e.audioUrl)return;const t=e.paragraphs.join(`

`);if(!t.trim())return;const n=(this.state.selectedSingleVoice||"ferenc").toLowerCase(),r=gr.find(o=>o.id===n),s=r?r.name:n.toUpperCase(),a=++this.chapterBufferGenId;(async()=>{const o=await To(800);if(a!==this.chapterBufferGenId)return;const c=!o&&Mr()?await fs(n):!1;if(a!==this.chapterBufferGenId||!o&&!c)return;c&&ar(n);const l=o?Or(t,480,180):Or(t,180,120),u=Math.min(6,l.length);for(let h=0;h<u;h++){if(a!==this.chapterBufferGenId)return;for(;this.state.isPlaying&&a===this.chapterBufferGenId;)await new Promise(g=>setTimeout(g,400));if(a!==this.chapterBufferGenId)return;const d=l[h].text,f=o?await Ns(d,n,this.state.playbackRate,void 0,45e3):await Br(d,n,void 0,!1,"low");if(f.audioUrl&&f.audioUrl.startsWith("blob:"))try{URL.revokeObjectURL(f.audioUrl)}catch{}if(a!==this.chapterBufferGenId)return;!this.state.isPlaying&&f.success&&this.statusCallback&&(h===u-1?this.statusCallback(`🎙️ ${s} (Azonnali indítás kész · ▶)`):this.statusCallback(`🎙️ ${s} (Előkészítve: ${h+1}/${u} · ▶)`))}})()}loadBook(e,t=0,n=0){this.activeBook=e,this.state.activeBookId=e.id;const r=e.type==="scroll"||e.type==="copy";this.scrollReader.activate(r),this.loadChapter(t,!1),n>0&&(this.reflowEngine.jumpToWord(n),this.guideEngine.setActiveWordIndex(n),this.state.activeWordIndex=n,this.notify())}loadMap(e){this.activeMap=e,this.state.activeMapId=e.id,this.mapEngine.loadMap(e),this.setMode("map")}handleContentTap(){if(!(this.state.mode==="browse"||this.state.mode==="bookmarks")){if(this.cancelInflightAndClearAudio(),this.activeBook){const e=this.activeBook.chapters[this.state.activeChapterIndex],t=this.guideEngine.getActiveWordIndex(),n=this.reflowEngine.getSnippetAt(t,16);this.bookmarkEngine.addBookmark({bookId:this.activeBook.id,chapterIndex:this.state.activeChapterIndex,chapterTitle:e?e.title:"Fejezet",wordIndex:t,charOffset:t*6,quoteSnippet:n,title:`Auto-Mentés: ${e?e.title:""}`,audioTimestamp:this.audioMixer.getCurrentTime(),isAuto:!0})}this.setMode("browse")}}resumeFromAutoBookmark(e){const t=this.bookmarkEngine.getAutoBookmark(e);if(!t||!this.activeBook)return!1;this.state.activeChapterIndex=t.chapterIndex;const n=this.activeBook.chapters[t.chapterIndex];return n&&(this.reflowEngine.setText(n.paragraphs.join(`

`),t.wordIndex),this.guideEngine.setActiveWordIndex(t.wordIndex),t.audioTimestamp!==void 0&&this.audioMixer.seek(t.audioTimestamp)),this.setMode("read_listen"),!0}togglePlayPause(){if(!(this.state.mode==="browse"||this.state.mode==="map"||this.state.mode==="bookmarks"))if(this.state.isPlaying)Ao(),this.audioMixer.hasVoice()?(this.audioMixer.pause(),this.dreamStage&&this.dreamStage.setPaused(!0),this.state.isPlaying=!1,this.notify()):this.isUsingWebSpeechChunk?(this.cancelInflightAndClearAudio(!1),this.notify()):this.stopAllAudio(!1);else if(this.audioMixer.hasVoice())this.audioMixer.play(),this.dreamStage&&this.dreamStage.setPaused(!1),this.state.isPlaying=!0,this.notify();else{const e=this.reflowEngine.getCurrentIndex();this.playChapterVoice(this.state.activeChapterIndex,this.state.selectedSingleVoice,e,this.statusCallback,this.pausedChunkIndex)}}seekAudioToWordIndex(e){const t=this.reflowEngine.getTotalWordCount();if(!(t<=0)&&(this.guideEngine.setActiveWordIndex(e),this.state.activeWordIndex=e,this.audioMixer.hasVoice())){const n=this.audioMixer.getDuration();if(n>0){const s=Math.max(0,Math.min(.999,e/t))*n;this.audioMixer.seek(s)}}}async playChapterVoice(e,t,n=0,r,s=0){if(!this.activeBook||e<0||e>=this.activeBook.chapters.length)return;const a=C=>{r&&r(C),this.statusCallback&&this.statusCallback(C)};this.cancelInflightAndClearAudio(!0,!1);const o=this.playbackSessionId,c=new AbortController;this.ttsAbortController=c,this.state.activeChapterIndex=e;const l=this.activeBook.type==="scroll"||this.activeBook.type==="copy",u=this.activeBook.chapters[e];if(!u)return;const h=(t||this.state.selectedSingleVoice||"ferenc").toLowerCase();this.state.selectedSingleVoice=h;const d=gr.find(C=>C.id===h),f=d?d.name:h.toUpperCase(),g=u.paragraphs.join(`

`);if(!g.trim())return;this.reflowEngine.setText(g,n),this.guideEngine.setActiveWordIndex(n),this.state.activeWordIndex=n;const m=g.split(/\s+/).filter(C=>C.length>0).length;if(u.audioUrl&&!l){a(`🎧 Stúdió szinkron (${u.title})...`);let C=0;n>0&&m>0&&(C=Math.min(.999,n/m)*30),this.audioMixer.loadVoice(u.audioUrl,()=>{if(o!==this.playbackSessionId||!this.state.isPlaying)return;const O=this.state.activeChapterIndex+1;this.activeBook&&O<this.activeBook.chapters.length?this.playChapterVoice(O,h,0,r,0):this.stopAllAudio(!1)},O=>{if(o===this.playbackSessionId&&u.tokens&&u.tokens.length>0){const X=u.tokens.findIndex(k=>O>=k.startSec&&O<=k.endSec);X!==-1&&this.guideEngine.syncAudioProgress(X*8)}},C),this.audioMixer.play(),this.state.isPlaying=!0,this.notify();return}this.state.isPlaying=!0,this.notify(),a(`🎙️ Hangmotor előkészítése (${f})...`);let p=await To(800);if(o!==this.playbackSessionId||c.signal.aborted||!this.state.isPlaying)return;const x=p?Or(g,480,180):Or(g,180,120),T=x.map(C=>C.text);if(T.length===0){this.stopAllAudio(!1);return}const E=Math.max(0,Math.min(s,T.length-1));this.pausedChunkIndex=E;const P=!p&&Mr();let w=P?await fs(h):!1,_=!1;if(o!==this.playbackSessionId||c.signal.aborted||!this.state.isPlaying)return;!p&&P&&!w&&wo(h,C=>{o===this.playbackSessionId&&this.state.isPlaying&&this.isUsingWebSpeechChunk&&a(`🔊 ${f} (Böngésző · P2P AI ${C}%)`)}).then(C=>{C&&(w=!0,ar(h))});const b=new Map;let F=-1;const L=(C,O)=>{if(C>=T.length)return;const X=b.get(C);if(X)return X;const k=O==="local"?Ns(T[C],h,this.state.playbackRate,c.signal,45e3):Br(T[C],h,c.signal,!1,"high");return k.then(te=>{if(te.success&&te.audioUrl)if(o!==this.playbackSessionId||c.signal.aborted)try{URL.revokeObjectURL(te.audioUrl)}catch{}else this.prefetchedUrls.add(te.audioUrl)}),b.set(C,k),k},z=(C,O)=>{const X=L(C+1,O);X&&X.then(k=>{k.success&&k.audioUrl&&o===this.playbackSessionId&&!c.signal.aborted&&this.state.isPlaying&&F===C&&(this.prefetchedUrls.delete(k.audioUrl),this.audioMixer.preloadStandbyVoice(k.audioUrl))}),L(C+2,O),L(C+3,O),L(C+4,O)},W=(C,O,X)=>{const k=te=>{if(o!==this.playbackSessionId)return;const H=this.audioMixer.getDuration();if(H>0&&m>0){const re=Math.floor(O/T.length*m),le=Math.max(1,Math.floor(m/T.length)),Le=Math.min(.999,te/H);this.guideEngine.syncAudioProgress(Math.min(m-1,re+Math.floor(Le*le)))}};this.audioMixer.getStandbyUrl()===C&&this.audioMixer.swapToStandbyVoice(X,k)||(this.audioMixer.loadVoice(C,X,k,0),this.audioMixer.play())},J=async C=>{if(o!==this.playbackSessionId||c.signal.aborted||!this.state.isPlaying)return;this.clearInterSegmentTimer(),this.pausedChunkIndex=C;const O=()=>{if(o!==this.playbackSessionId||!this.state.isPlaying)return;const k=C+1;if(k<T.length){const te=Hc(x[C],x[k]);this.pausedChunkIndex=k,te<=0?J(k):this.interSegmentTimer=setTimeout(()=>{this.interSegmentTimer=null,!(o!==this.playbackSessionId||!this.state.isPlaying)&&J(k)},te)}else{const te=this.state.activeChapterIndex+1;this.activeBook&&te<this.activeBook.chapters.length?this.playChapterVoice(te,h,0,r,0):(this.stopAllAudio(!1),a("✅ Fejezet felolvasása befejezve"))}};if(p){a(`🎙️ ${f} (Helyi Piper AI · ${C+1}/${T.length})...`);const k=b.get(C);b.delete(C);const te=k||Ns(T[C],h,this.state.playbackRate,c.signal,45e3);C===E&&L(E+1,"local");const H=await te;if(o!==this.playbackSessionId||c.signal.aborted||H.aborted||!this.state.isPlaying){if(H.audioUrl&&this.audioMixer.getStandbyUrl()!==H.audioUrl){this.prefetchedUrls.delete(H.audioUrl);try{URL.revokeObjectURL(H.audioUrl)}catch{}}return}if(H.success&&H.audioUrl){this.isUsingWebSpeechChunk=!1,this.prefetchedUrls.delete(H.audioUrl),this.activeVoiceSpeedMultiplier=1,this.audioMixer.setPlaybackRate(this.state.playbackRate),F=C,W(H.audioUrl,C,O),z(C,"local"),a(`🔊 ${f} (Helyi Piper AI · ${C+1}/${T.length})`);return}p=!1,b.clear(),P&&!w&&(w=await fs(h),w||wo(h,re=>{o===this.playbackSessionId&&this.state.isPlaying&&this.isUsingWebSpeechChunk&&a(`🔊 ${f} (Böngésző · P2P AI ${re}%)`)}).then(re=>{re&&(w=!0,ar(h))}))}if(!p&&w){a(C===E?`🎙️ ${f} (P2P Piper AI indítása...)`:`🎙️ ${f} (P2P Piper AI · ${C+1}/${T.length})...`);const k=b.get(C);b.delete(C);const te=k||Br(T[C],h,c.signal,!1,"high");C===E&&L(E+1,"opfs");let H=await te;if(o!==this.playbackSessionId||c.signal.aborted||H.aborted||!this.state.isPlaying){if(H.audioUrl&&this.audioMixer.getStandbyUrl()!==H.audioUrl){this.prefetchedUrls.delete(H.audioUrl);try{URL.revokeObjectURL(H.audioUrl)}catch{}}return}if(!H.success&&_&&(H=await Br(T[C],h,c.signal,!0,"high"),o!==this.playbackSessionId||c.signal.aborted||H.aborted||!this.state.isPlaying)){if(H.audioUrl&&this.audioMixer.getStandbyUrl()!==H.audioUrl){this.prefetchedUrls.delete(H.audioUrl);try{URL.revokeObjectURL(H.audioUrl)}catch{}}return}if(H.success&&H.empty){_=!0,O();return}if(H.success&&H.audioUrl){_=!0,this.isUsingWebSpeechChunk=!1,this.prefetchedUrls.delete(H.audioUrl),this.activeVoiceSpeedMultiplier=H.speedMultiplier||1;const re=Math.max(.7,Math.min(2,this.state.playbackRate*this.activeVoiceSpeedMultiplier));this.audioMixer.setPlaybackRate(re),F=C,W(H.audioUrl,C,O),z(C,"opfs"),a(`🔊 ${f} (P2P Piper AI · ${C+1}/${T.length})`);return}if(_){console.warn(`[KrystConsoleController] P2P AI szakasz (${C+1}) kihagyva:`,H.error),O();return}w=!1,b.clear()}this.isUsingWebSpeechChunk=!0;const X=P?qc(h):null;X!==null&&X<100?a(`🔊 ${f} (Böngésző · P2P AI ${X}%)`):a(`🔊 ${f} (Böngésző hang · ${C+1}/${T.length})`),Yc(T[C],h,this.state.playbackRate,O,()=>{o===this.playbackSessionId&&(this.stopAllAudio(!1),a("⚠️ A böngésző felolvasó nem elérhető ezen az eszközön."))},this.state.volumeVoice)};await J(E)}prepareBookForAudio(e,t="ferenc",n=0,r=0){this.stopAllAudio(!1),this.state.selectedSingleVoice=(t||"ferenc").toLowerCase(),ar(this.state.selectedSingleVoice),this.loadBook(e,n,r),this.setMode("read_listen"),this.startBackgroundChapterBuffer()}async playBookWithVoice(e,t="ferenc",n=0,r){this.activeBook=e,this.state.activeBookId=e.id,this.state.selectedSingleVoice=(t||"ferenc").toLowerCase();const s=e.type==="scroll"||e.type==="copy";this.scrollReader.activate(s),this.setMode("read_listen"),await this.playChapterVoice(this.state.activeChapterIndex||0,this.state.selectedSingleVoice,n,r)}async playScrollWithVoice(e,t="ferenc",n=0,r){return this.playBookWithVoice(e,t,n,r)}setBgmVolume(e){this.state.volumeBgm=e,this.audioMixer.setBgmVolume(e)}setVoiceVolume(e){this.state.volumeVoice=e,this.audioMixer.setVoiceVolume(e)}setPlaybackRate(e){const t=Math.max(.6,Math.min(e,2));this.state.playbackRate=t;const n=Math.max(.6,Math.min(2,t*this.activeVoiceSpeedMultiplier));this.audioMixer.setPlaybackRate(n),this.dreamStage&&this.dreamStage.setPlaybackSpeed(t)}stepForward(e){if(this.reflowEngine.isBusyAnimating())return!1;if(this.reflowEngine.isAtChapterEnd(e)){if(this.activeBook){const n=this.state.activeChapterIndex+1;if(n<this.activeBook.chapters.length)return this.loadChapter(n,!1),!0}return!1}if(this.guideEngine.setManualNavigating(!0),this.reflowEngine.stepForward(e,()=>{this.guideEngine.setManualNavigating(!1)})){const n=this.reflowEngine.getCurrentIndex();return this.seekAudioToWordIndex(n),this.notify(),!0}if(this.activeBook){const n=this.state.activeChapterIndex+1;if(n<this.activeBook.chapters.length)return this.loadChapter(n,!1),!0}return!1}stepBackward(e){if(this.reflowEngine.isBusyAnimating())return!1;if(this.reflowEngine.isAtChapterBeginning(e)){if(this.activeBook){const n=this.state.activeChapterIndex-1;if(n>=0)return this.loadChapter(n,!0),!0}return!1}if(this.guideEngine.setManualNavigating(!0),this.reflowEngine.stepBackward(e,()=>{this.guideEngine.setManualNavigating(!1)})){const n=this.reflowEngine.getCurrentIndex();return this.seekAudioToWordIndex(n),this.notify(),!0}if(this.activeBook){const n=this.state.activeChapterIndex-1;if(n>=0)return this.loadChapter(n,!0),!0}return!1}getState(){return{...this.state}}getActiveBook(){return this.activeBook}getActiveMap(){return this.activeMap}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ao="187",Jc=0,Ro=1,jc=2,ps=1,Qc=2,pr=3,Ai=0,fn=1,ei=2,Xi=0,_r=1,ma=2,Co=3,Po=4,ed=5,Wi=100,td=101,nd=102,id=103,rd=104,sd=200,ad=201,od=202,ld=203,kl=204,Fl=205,cd=206,dd=207,ud=208,hd=209,fd=210,pd=211,md=212,gd=213,_d=214,ga=0,_a=1,va=2,br=3,xa=4,ya=5,Sa=6,Ma=7,Ol=0,vd=1,xd=2,ni=0,Bl=1,zl=2,Hl=3,Gl=4,Vl=5,Wl=6,Xl=7,$l=300,qi=301,Er=302,Os=303,Bs=304,ba=1e3,ti=1001,Ea=1002,jt=1003,yd=1004,zr=1005,hn=1006,zs=1007,pi=1008,_n=1009,Kl=1010,ql=1011,Ar=1012,oo=1013,Vn=1014,zn=1015,Wn=1016,lo=1017,co=1018,Yi=1020,Yl=35902,Zl=35899,Jl=1021,jl=1022,Hn=1023,_i=1026,mi=1027,Ql=1028,uo=1029,Ti=1030,ho=1031,fo=1033,ms=33776,gs=33777,_s=33778,vs=33779,Aa=35840,Ta=35841,wa=35842,Ra=35843,Ca=36196,Pa=37492,La=37496,Ia=37488,Da=37489,Ss=37490,Ua=37491,Na=37808,ka=37809,Fa=37810,Oa=37811,Ba=37812,za=37813,Ha=37814,Ga=37815,Va=37816,Wa=37817,Xa=37818,$a=37819,Ka=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,ja=36283,Qa=36284,Ms=36285,eo=36286,Sd=3200,to=0,Md=1,hi="",yn="srgb",bs="srgb-linear",Es="linear",xt="srgb",Hs=7680,bd=519,Ed=512,Ad=513,Td=514,ec=515,wd=516,Rd=517,tc=518,nc=519,Cd=35044,Lo="300 es",In=2e3,Tr=2001;function Pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){const i=As("canvas");return i.style.display="block",i}const Io={};function Do(...i){const e="THREE."+i.shift();console.log(e,...i)}function ic(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=ic(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=ic(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $i(...i){const e=i.join(" ");e in Io||(Io[e]=!0,Je(...i))}function Id(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Dd={[ga]:ga,[va]:Sa,[xa]:xa,[br]:ya,[_a]:_a,[Sa]:va,[Ma]:Ma,[ya]:br};class Ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gs=Math.PI/180,no=180/Math.PI;function Cr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Ud(i,e){return(i%e+e)%e}function Vs(i,e,t){return(1-t)*i+t*e}function Nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function po(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,e){if(e.constructor===Float32Array)return i;const t=po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fd(i,e){if(e.constructor===Float32Array)return i;const t=po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const So=class So{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};So.prototype.isVector2=!0;let ot=So;class ji{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],g=s[a+2],M=s[a+3];if(h!==M||c!==d||l!==f||u!==g){let m=c*d+l*f+u*g+h*M;m<0&&(d=-d,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),T=Math.sin(x);p=Math.sin(p*x)/T,o=Math.sin(o*x)/T,c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+M*o}else{c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+M*o;const x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mo=class Mo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ws.copy(this).projectOnVector(e),this.sub(Ws)}reflect(e){return this.sub(Ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mo.prototype.isVector3=!0;let Z=Mo;const Ws=new Z,Uo=new ji,bo=class bo{constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],M=r[0],m=r[3],p=r[6],x=r[1],T=r[4],E=r[7],P=r[2],w=r[5],_=r[8];return s[0]=a*M+o*x+c*P,s[3]=a*m+o*T+c*w,s[6]=a*p+o*E+c*_,s[1]=l*M+u*x+h*P,s[4]=l*m+u*T+h*w,s[7]=l*p+u*E+h*_,s[2]=d*M+f*x+g*P,s[5]=d*m+f*T+g*w,s[8]=d*p+f*E+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,f=l*s-a*c,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*l-u*n)*M,e[2]=(o*n-r*a)*M,e[3]=d*M,e[4]=(u*t-r*c)*M,e[5]=(r*s-o*t)*M,e[6]=f*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xs.makeScale(e,t)),this}rotate(e){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xs.makeRotation(-e)),this}translate(e,t){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bo.prototype.isMatrix3=!0;let je=bo;const Xs=new je,No=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ko=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){const i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=ii(r.r),r.g=ii(r.g),r.b=ii(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?Es:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:No,fromXYZ:ko,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:No,fromXYZ:ko,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}const ut=Od();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class Bd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=As("canvas")),Ii.width=e.width,Ii.height=e.height;const r=Ii.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=As("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ii(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zd=0;class mo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push($s(r[a].image)):s.push($s(r[a]))}else s=$s(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function $s(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Hd=0;const Ks=new Z;class ln extends Ri{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,n=ti,r=ti,s=hn,a=pi,o=Hn,c=_n,l=ln.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Cr(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ks).x}get height(){return this.source.getSize(Ks).y}get depth(){return this.source.getSize(Ks).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=$l;ln.DEFAULT_ANISOTROPY=1;const Eo=class Eo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,E=(f+1)/2,P=(p+1)/2,w=(u+d)/4,_=(h+M)/4,b=(g+m)/4;return T>E&&T>P?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=w/n,s=_/n):E>P?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=w/r,s=b/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=_/s,r=b/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-M)*(h-M)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-M)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eo.prototype.isVector4=!0;let Dt=Eo;class Gd extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new ln({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Gd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class rc extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vd extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Rs=class Rs{constructor(e,t,n,r,s,a,o,c,l,u,h,d,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,d,f,g,M,m)}set(e,t,n,r,s,a,o,c,l,u,h,d,f,g,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rs().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Di.setFromMatrixColumn(e,0).length(),s=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,M=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-M*l,t[9]=-o*c,t[2]=M-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,M=l*h;t[0]=d+M*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=M+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,M=l*h;t[0]=d-M*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=M-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,M=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+M,t[1]=c*h,t[5]=M*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*u,t[4]=M-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-M*h}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+M,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=M*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){const r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),si.crossVectors(n,mn),si.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),si.crossVectors(n,mn)),si.normalize(),Hr.crossVectors(mn,si),r[0]=si.x,r[4]=Hr.x,r[8]=mn.x,r[1]=si.y,r[5]=Hr.y,r[9]=mn.y,r[2]=si.z,r[6]=Hr.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],M=n[6],m=n[10],p=n[14],x=n[3],T=n[7],E=n[11],P=n[15],w=r[0],_=r[4],b=r[8],F=r[12],L=r[1],z=r[5],W=r[9],J=r[13],C=r[2],O=r[6],X=r[10],k=r[14],te=r[3],H=r[7],re=r[11],le=r[15];return s[0]=a*w+o*L+c*C+l*te,s[4]=a*_+o*z+c*O+l*H,s[8]=a*b+o*W+c*X+l*re,s[12]=a*F+o*J+c*k+l*le,s[1]=u*w+h*L+d*C+f*te,s[5]=u*_+h*z+d*O+f*H,s[9]=u*b+h*W+d*X+f*re,s[13]=u*F+h*J+d*k+f*le,s[2]=g*w+M*L+m*C+p*te,s[6]=g*_+M*z+m*O+p*H,s[10]=g*b+M*W+m*X+p*re,s[14]=g*F+M*J+m*k+p*le,s[3]=x*w+T*L+E*C+P*te,s[7]=x*_+T*z+E*O+P*H,s[11]=x*b+T*W+E*X+P*re,s[15]=x*F+T*J+E*k+P*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],M=e[7],m=e[11],p=e[15],x=c*f-l*d,T=o*f-l*h,E=o*d-c*h,P=a*f-l*u,w=a*d-c*u,_=a*h-o*u;return t*(M*x-m*T+p*E)-n*(g*x-m*P+p*w)+r*(g*T-M*P+p*_)-s*(g*E-M*w+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(s*u-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],M=e[13],m=e[14],p=e[15],x=t*o-n*a,T=t*c-r*a,E=t*l-s*a,P=n*c-r*o,w=n*l-s*o,_=r*l-s*c,b=u*M-h*g,F=u*m-d*g,L=u*p-f*g,z=h*m-d*M,W=h*p-f*M,J=d*p-f*m,C=x*J-T*W+E*z+P*L-w*F+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/C;return e[0]=(o*J-c*W+l*z)*O,e[1]=(r*W-n*J-s*z)*O,e[2]=(M*_-m*w+p*P)*O,e[3]=(d*w-h*_-f*P)*O,e[4]=(c*L-a*J-l*F)*O,e[5]=(t*J-r*L+s*F)*O,e[6]=(m*E-g*_-p*T)*O,e[7]=(u*_-d*E+f*T)*O,e[8]=(a*W-o*L+l*b)*O,e[9]=(n*L-t*W-s*b)*O,e[10]=(g*w-M*E+p*x)*O,e[11]=(h*E-u*w-f*x)*O,e[12]=(o*F-a*z-c*b)*O,e[13]=(t*z-n*F+r*b)*O,e[14]=(M*T-g*P-m*x)*O,e[15]=(u*P-h*T+d*x)*O,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,f=s*u,g=s*h,M=a*u,m=a*h,p=o*h,x=c*l,T=c*u,E=c*h,P=n.x,w=n.y,_=n.z;return r[0]=(1-(M+p))*P,r[1]=(f+E)*P,r[2]=(g-T)*P,r[3]=0,r[4]=(f-E)*w,r[5]=(1-(d+p))*w,r[6]=(m+x)*w,r[7]=0,r[8]=(g+T)*_,r[9]=(m-x)*_,r[10]=(1-(d+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Di.set(r[0],r[1],r[2]).length();const o=Di.set(r[4],r[5],r[6]).length(),c=Di.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Tn.copy(this);const l=1/a,u=1/o,h=1/c;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=In,c=!1){const l=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let g,M;if(c)g=s/(a-s),M=a*s/(a-s);else if(o===In)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Tr)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=In,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,M;if(c)g=1/(a-s),M=a/(a-s);else if(o===In)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===Tr)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Rs.prototype.isMatrix4=!0;let Pt=Rs;const Di=new Z,Tn=new Pt,Wd=new Z(0,0,0),Xd=new Z(1,1,1),si=new Z,Hr=new Z,mn=new Z,Fo=new Pt,Oo=new ji;class vi{constructor(e=0,t=0,n=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oo.setFromEuler(this),this.setFromQuaternion(Oo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class sc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $d=0;const Bo=new Z,Ui=new ji,Yn=new Pt,Gr=new Z,or=new Z,Kd=new Z,qd=new ji,zo=new Z(1,0,0),Ho=new Z(0,1,0),Go=new Z(0,0,1),Vo={type:"added"},Yd={type:"removed"},Ni={type:"childadded",child:null},qs={type:"childremoved",child:null};class cn extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new Z,t=new vi,n=new ji,r=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new je}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(zo,e)}rotateY(e){return this.rotateOnAxis(Ho,e)}rotateZ(e){return this.rotateOnAxis(Go,e)}translateOnAxis(e,t){return Bo.copy(e).applyQuaternion(this.quaternion),this.position.add(Bo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zo,e)}translateY(e){return this.translateOnAxis(Ho,e)}translateZ(e){return this.translateOnAxis(Go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(or,Gr,this.up):Yn.lookAt(Gr,or,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),Ui.setFromRotationMatrix(Yn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vo),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),qs.child=e,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vo),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new Z(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vr extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zd={type:"move"};class Ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Vr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Zs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ut.workingColorSpace){if(e=Ud(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Zs(a,s,e+1/3),this.g=Zs(a,s,e),this.b=Zs(a,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=yn){function n(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const n=ac[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return ut.workingToColorSpace(nn.copy(this),e),Math.round(ct(nn.r*255,0,255))*65536+Math.round(ct(nn.g*255,0,255))*256+Math.round(ct(nn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(nn.copy(this),t);const n=nn.r,r=nn.g,s=nn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=yn){ut.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,r=nn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Wr);const n=Vs(ai.h,Wr.h,t),r=Vs(ai.s,Wr.s,t),s=Vs(ai.l,Wr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new lt;lt.NAMES=ac;class Jd extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new Z,Zn=new Z,Js=new Z,Jn=new Z,ki=new Z,Fi=new Z,Wo=new Z,js=new Z,Qs=new Z,ea=new Z,ta=new Dt,na=new Dt,ia=new Dt;class Cn{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wn.subVectors(r,t),Zn.subVectors(n,t),Js.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Zn),c=wn.dot(Js),l=Zn.dot(Zn),u=Zn.dot(Js),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return ta.setScalar(0),na.setScalar(0),ia.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,s.x),a.addScaledVector(na,s.y),a.addScaledVector(ia,s.z),a}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),Zn.subVectors(e,t),wn.cross(Zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;ki.subVectors(r,n),Fi.subVectors(s,n),js.subVectors(e,n);const c=ki.dot(js),l=Fi.dot(js);if(c<=0&&l<=0)return t.copy(n);Qs.subVectors(e,r);const u=ki.dot(Qs),h=Fi.dot(Qs);if(u>=0&&h<=u)return t.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ki,a);ea.subVectors(e,s);const f=ki.dot(ea),g=Fi.dot(ea);if(g>=0&&f<=g)return t.copy(s);const M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Fi,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Wo.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Wo,o);const p=1/(m+M+d);return a=M*p,o=d*p,t.copy(n).addScaledVector(ki,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Pr{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),$r.subVectors(this.max,lr),Oi.subVectors(e.a,lr),Bi.subVectors(e.b,lr),zi.subVectors(e.c,lr),oi.subVectors(Bi,Oi),li.subVectors(zi,Bi),Si.subVectors(Oi,zi);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Si.z,Si.y,oi.z,0,-oi.x,li.z,0,-li.x,Si.z,0,-Si.x,-oi.y,oi.x,0,-li.y,li.x,0,-Si.y,Si.x,0];return!ra(t,Oi,Bi,zi,$r)||(t=[1,0,0,0,1,0,0,0,1],!ra(t,Oi,Bi,zi,$r))?!1:(Kr.crossVectors(oi,li),t=[Kr.x,Kr.y,Kr.z],ra(t,Oi,Bi,zi,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const jn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Rn=new Z,Xr=new Pr,Oi=new Z,Bi=new Z,zi=new Z,oi=new Z,li=new Z,Si=new Z,lr=new Z,$r=new Z,Kr=new Z,Mi=new Z;function ra(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Mi.fromArray(i,s);const o=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),c=e.dot(Mi),l=t.dot(Mi),u=n.dot(Mi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Gt=new Z,qr=new ot;let jd=0;class gi extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?po(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fd(e,this.array)}}class oc extends gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lc extends gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mn extends gi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Qd=new Pr,cr=new Z,sa=new Z;class Cs{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);const t=cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(sa)),this.expandByPoint(cr.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let eu=0;const xn=new Pt,aa=new cn,Hi=new Z,gn=new Pr,dr=new Pr,Zt=new Z;class Xn extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?lc:oc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(gn.min,dr.min),gn.expandByPoint(Zt),Zt.addVectors(gn.max,dr.max),gn.expandByPoint(Zt)):(gn.expandByPoint(dr.min),gn.expandByPoint(dr.max))}gn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Zt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Zt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Zt.fromBufferAttribute(o,l),c&&(Hi.fromBufferAttribute(e,l),Zt.add(Hi)),r=Math.max(r,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new Z,c[F]=new Z;const u=new Z,h=new Z,d=new Z,f=new ot,g=new ot,M=new ot,m=new Z,p=new Z;function x(F,L,z){l[F]=l[L]=l[z]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,z),f.fromBufferAttribute(s,F),g.fromBufferAttribute(s,L),M.fromBufferAttribute(s,z),h.sub(u),d.sub(u),g.sub(f),M.sub(f);const W=1/(g.x*M.y-M.x*g.y);isFinite(W)&&(m.copy(h).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(W),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(W),o[F].add(m),o[L].add(m),o[z].add(m),c[F].add(p),c[L].add(p),c[z].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,L=T.length;F<L;++F){const z=T[F],W=z.start,J=z.count;for(let C=W,O=W+J;C<O;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const E=new Z,P=new Z,w=new Z,_=new Z;function b(F){w.fromBufferAttribute(r,F),_.copy(w);const L=o[F];E.copy(L),E.sub(w.multiplyScalar(w.dot(L))).normalize(),P.crossVectors(_,L);const W=P.dot(c[F])<0?-1:1;a.setXYZW(F,E.x,E.y,E.z,W)}for(let F=0,L=n.count;F<L;++F)l[F]&&b(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new Z,s=new Z,a=new Z,o=new Z,c=new Z,l=new Z,u=new Z,h=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?f=c[M]*o.data.stride+o.offset:f=c[M]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new gi(d,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xn,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oa=new Z,tu=new Z,nu=new je;class di{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=oa.subVectors(n,t).cross(tu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(oa),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nu.getNormalMatrix(e),r=this.coplanarPoint(oa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let iu=0;class Qi extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=_r,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Fl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qn=new Z,la=new Z,Yr=new Z,Zr=new Z;class cc{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){la.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(la);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=Zr.dot(this.direction),c=-Zr.dot(Yr),l=Zr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const M=1/u;h*=M,d*=M,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(la).addScaledVector(Yr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),r=Qn.dot(Qn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,T=n.z-a.z,E=Math.abs(c),P=Math.abs(l),w=Math.abs(u);let _,b,F,L,z,W,J,C,O,X,k,te;if(E>=P&&E>=w?(F=c,W=h,O=g,te=p,c>=0?(_=l,b=u,L=d,z=f,J=M,C=m,X=x,k=T):(_=u,b=l,L=f,z=d,J=m,C=M,X=T,k=x)):P>=w?(F=l,W=d,O=M,te=x,l>=0?(_=u,b=c,L=f,z=h,J=m,C=g,X=T,k=p):(_=c,b=u,L=h,z=f,J=g,C=m,X=p,k=T)):(F=u,W=f,O=m,te=T,u>=0?(_=c,b=l,L=h,z=d,J=g,C=M,X=p,k=x):(_=l,b=c,L=d,z=h,J=M,C=g,X=x,k=p)),F===0)return null;const H=_/F,re=b/F,le=1/F,Le=L-H*W,qe=z-re*W,ae=J-H*O,we=C-re*O,He=X-H*te,$e=k-re*te,Pe=He*we-$e*ae,Ze=Le*$e-qe*He,Ut=ae*qe-we*Le;if(r){if(Pe<0||Ze<0||Ut<0)return null}else if((Pe<0||Ze<0||Ut<0)&&(Pe>0||Ze>0||Ut>0))return null;const Xe=Pe+Ze+Ut;if(Xe===0)return null;const ht=le*(Pe*W+Ze*O+Ut*te);return(Xe>0?ht<0:ht>0)?null:this.at(ht/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ru extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xo=new Pt,bi=new cc,Jr=new Cs,$o=new Z,jr=new Z,Qr=new Z,es=new Z,ca=new Z,ts=new Z,Ko=new Z,ns=new Z;class xi extends cn{constructor(e=new Xn,t=new ru){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ts.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&(ca.fromBufferAttribute(h,e),a?ts.addScaledVector(ca,u):ts.addScaledVector(ca.sub(t),u))}t.add(ts)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),bi.copy(e.ray).recast(e.near),!(Jr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Jr,$o)===null||bi.origin.distanceToSquared($o)>(e.far-e.near)**2))&&(Xo.copy(s).invert(),bi.copy(e.ray).applyMatrix4(Xo),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=x,P=T;E<P;E+=3){const w=o.getX(E),_=o.getX(E+1),b=o.getX(E+2);r=is(this,p,e,n,l,u,h,w,_,b),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=o.getX(m),T=o.getX(m+1),E=o.getX(m+2);r=is(this,a,e,n,l,u,h,x,T,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=x,P=T;E<P;E+=3){const w=E,_=E+1,b=E+2;r=is(this,p,e,n,l,u,h,w,_,b),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=m,T=m+1,E=m+2;r=is(this,a,e,n,l,u,h,x,T,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function su(i,e,t,n,r,s,a,o){let c;if(e.side===fn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Ai,o),c===null)return null;ns.copy(o),ns.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ns);return l<t.near||l>t.far?null:{distance:l,point:ns.clone(),object:i}}function is(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,jr),i.getVertexPosition(c,Qr),i.getVertexPosition(l,es);const u=su(i,e,t,n,jr,Qr,es,Ko);if(u){const h=new Z;Cn.getBarycoord(Ko,jr,Qr,es,h),r&&(u.uv=Cn.getInterpolatedAttribute(r,o,c,l,h,new ot)),s&&(u.uv1=Cn.getInterpolatedAttribute(s,o,c,l,h,new ot)),a&&(u.normal=Cn.getInterpolatedAttribute(a,o,c,l,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new Z,materialIndex:0};Cn.getNormal(jr,Qr,es,d.normal),u.face=d,u.barycoord=h}return u}class au extends ln{constructor(e=null,t=1,n=1,r,s,a,o,c,l=jt,u=jt,h,d){super(null,a,o,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ei=new Cs,ou=new ot(.5,.5),rs=new Z;class wr{constructor(e=new di,t=new di,n=new di,r=new di,s=new di,a=new di){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],M=s[9],m=s[10],p=s[11],x=s[12],T=s[13],E=s[14],P=s[15];if(r[0].setComponents(l-a,f-u,p-g,P-x).normalize(),r[1].setComponents(l+a,f+u,p+g,P+x).normalize(),r[2].setComponents(l+o,f+h,p+M,P+T).normalize(),r[3].setComponents(l-o,f-h,p-M,P-T).normalize(),n)r[4].setComponents(c,d,m,E).normalize(),r[5].setComponents(l-c,f-d,p-m,P-E).normalize();else if(r[4].setComponents(l-c,f-d,p-m,P-E).normalize(),t===In)r[5].setComponents(l+c,f+d,p+m,P+E).normalize();else if(t===Tr)r[5].setComponents(c,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=ou.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(rs.x=r.normal.x>0?e.max.x:e.min.x,rs.y=r.normal.y>0?e.max.y:e.min.y,rs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qo=new Pt;class go{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];qo.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new wr),n[r].setFromProjectionMatrix(qo,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new go().copy(this)}}class dc extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yo=new Pt,io=new cc,ss=new Cs,as=new Z;class lu extends cn{constructor(e=new Xn,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(r),ss.radius+=s,e.ray.intersectsSphere(ss)===!1)return;Yo.copy(r).invert(),io.copy(e.ray).applyMatrix4(Yo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,M=f;g<M;g++){const m=l.getX(g);as.fromBufferAttribute(h,m),Zo(as,m,c,r,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,M=f;g<M;g++)as.fromBufferAttribute(h,g),Zo(as,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Zo(i,e,t,n,r,s,a){const o=io.distanceSqToPoint(i);if(o<t){const c=new Z;io.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class uc extends ln{constructor(e=[],t=qi,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zi extends ln{constructor(e,t,n=Vn,r,s,a,o=jt,c=jt,l,u=_i,h=1){if(u!==_i&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class hc extends Zi{constructor(e,t=Vn,n=qi,r,s,a=jt,o=jt,c,l=_i){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fc extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Lr extends Xn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Mn(l,3)),this.setAttribute("normal",new Mn(u,3)),this.setAttribute("uv",new Mn(h,2));function g(M,m,p,x,T,E,P,w,_,b,F){const L=E/_,z=P/b,W=E/2,J=P/2,C=w/2,O=_+1,X=b+1;let k=0,te=0;const H=new Z;for(let re=0;re<X;re++){const le=re*z-J;for(let Le=0;Le<O;Le++){const qe=Le*L-W;H[M]=qe*x,H[m]=le*T,H[p]=C,l.push(H.x,H.y,H.z),H[M]=0,H[m]=0,H[p]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(Le/_),h.push(1-re/b),k+=1}}for(let re=0;re<b;re++)for(let le=0;le<_;le++){const Le=d+le+O*re,qe=d+le+O*(re+1),ae=d+(le+1)+O*(re+1),we=d+(le+1)+O*re;c.push(Le,qe,we),c.push(qe,ae,we),te+=6}o.addGroup(f,te,F),f+=te,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _o extends Xn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),l(n),u(),this.setAttribute("position",new Mn(s,3)),this.setAttribute("normal",new Mn(s.slice(),3)),this.setAttribute("uv",new Mn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const T=new Z,E=new Z,P=new Z;for(let w=0;w<t.length;w+=3)f(t[w+0],T),f(t[w+1],E),f(t[w+2],P),c(T,E,P,x)}function c(x,T,E,P){const w=P+1,_=[];for(let b=0;b<=w;b++){_[b]=[];const F=x.clone().lerp(E,b/w),L=T.clone().lerp(E,b/w),z=w-b;for(let W=0;W<=z;W++)W===0&&b===w?_[b][W]=F:_[b][W]=F.clone().lerp(L,W/z)}for(let b=0;b<w;b++)for(let F=0;F<2*(w-b)-1;F++){const L=Math.floor(F/2);F%2===0?(d(_[b][L+1]),d(_[b+1][L]),d(_[b][L])):(d(_[b][L+1]),d(_[b+1][L+1]),d(_[b+1][L]))}}function l(x){const T=new Z;for(let E=0;E<s.length;E+=3)T.x=s[E+0],T.y=s[E+1],T.z=s[E+2],T.normalize().multiplyScalar(x),s[E+0]=T.x,s[E+1]=T.y,s[E+2]=T.z}function u(){const x=new Z;for(let T=0;T<s.length;T+=3){x.x=s[T+0],x.y=s[T+1],x.z=s[T+2];const E=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(E,1-P)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){const T=a[x+0],E=a[x+2],P=a[x+4],w=Math.max(T,E,P),_=Math.min(T,E,P);w>.9&&_<.1&&(T<.2&&(a[x+0]+=1),E<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,T){const E=x*3;T.x=e[E+0],T.y=e[E+1],T.z=e[E+2]}function g(){const x=new Z,T=new Z,E=new Z,P=new Z,w=new ot,_=new ot,b=new ot;for(let F=0,L=0;F<s.length;F+=9,L+=6){x.set(s[F+0],s[F+1],s[F+2]),T.set(s[F+3],s[F+4],s[F+5]),E.set(s[F+6],s[F+7],s[F+8]),w.set(a[L+0],a[L+1]),_.set(a[L+2],a[L+3]),b.set(a[L+4],a[L+5]),P.copy(x).add(T).add(E).divideScalar(3);const z=m(P);M(w,L+0,x,z),M(_,L+2,T,z),M(b,L+4,E,z)}}function M(x,T,E,P){P<0&&x.x===1&&(a[T]=x.x-1),E.x===0&&E.z===0&&(a[T]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.vertices,e.indices,e.radius,e.detail)}}class vo extends _o{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vo(e.radius,e.detail)}}class Ps extends Xn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],M=[],m=[];for(let p=0;p<u;p++){const x=p*d-a;for(let T=0;T<l;T++){const E=T*h-s;g.push(E,-x,0),M.push(0,0,1),m.push(T/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const T=x+l*p,E=x+l*(p+1),P=x+1+l*(p+1),w=x+1+l*p;f.push(T,E,w),f.push(E,P,w)}this.setIndex(f),this.setAttribute("position",new Mn(g,3)),this.setAttribute("normal",new Mn(M,3)),this.setAttribute("uv",new Mn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Jo(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Jo(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=Ji(i[t]);for(const r in n)e[r]=n[r]}return e}function Jo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const du={clone:Ji,merge:on};var uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=cu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new je().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fu extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pu extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mu extends pu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gu extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _u extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class mc extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const da=new Pt,jo=new Z,Qo=new Z;class vu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(jo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(da,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const os=new Z,ls=new ji,Fn=new Z;class gc extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(os,ls,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(os,ls,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(os,ls,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(os,ls,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ci=new Z,el=new ot,tl=new ot;class Sn extends gc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,el,tl),t.subVectors(tl,el)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class xu extends vu{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class yu extends mc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Su extends gc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mu extends mc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Gi=-90,Vi=1;class ro extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Sn(Gi,Vi,e,t);r.layers=this.layers,this.add(r);const s=new Sn(Gi,Vi,e,t);s.layers=this.layers,this.add(s);const a=new Sn(Gi,Vi,e,t);a.layers=this.layers,this.add(a);const o=new Sn(Gi,Vi,e,t);o.layers=this.layers,this.add(o);const c=new Sn(Gi,Vi,e,t);c.layers=this.layers,this.add(c);const l=new Sn(Gi,Vi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bu extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function nl(i,e,t,n){const r=Eu(n);switch(t){case Jl:return i*e;case Ql:return i*e/r.components*r.byteLength;case uo:return i*e/r.components*r.byteLength;case Ti:return i*e*2/r.components*r.byteLength;case ho:return i*e*2/r.components*r.byteLength;case jl:return i*e*3/r.components*r.byteLength;case Hn:return i*e*4/r.components*r.byteLength;case fo:return i*e*4/r.components*r.byteLength;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _s:case vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case wa:return Math.max(i,8)*Math.max(e,8)/2;case Ca:case Pa:case Ia:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Ss:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ms:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Eu(i){switch(i){case _n:case Kl:return{byteLength:1,components:1};case Ar:case ql:case Wn:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Vn:case oo:case zn:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ao}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ao);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _c(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Au(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],M=h[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,h[d]=M)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const M=h[f];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$u=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Yu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,th="gl_FragColor = linearToOutputTexel( gl_FragColor );",nh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ih=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ah=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ch=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ph=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mh=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_h=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xh=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sh=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bh=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Eh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ah=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Th=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wh=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ch=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ph=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ih=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Oh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bh=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hh=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wh=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$h=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qh=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ff=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_f=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Af=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Df=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$f=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ep=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,np=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ip=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:Tu,alphahash_pars_fragment:wu,alphamap_fragment:Ru,alphamap_pars_fragment:Cu,alphatest_fragment:Pu,alphatest_pars_fragment:Lu,aomap_fragment:Iu,aomap_pars_fragment:Du,batching_pars_vertex:Uu,batching_vertex:Nu,begin_vertex:ku,beginnormal_vertex:Fu,bsdfs:Ou,iridescence_fragment:Bu,bumpmap_pars_fragment:zu,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Vu,clipping_planes_vertex:Wu,color_fragment:Xu,color_pars_fragment:$u,color_pars_vertex:Ku,color_vertex:qu,common:Yu,defaultnormal_vertex:Zu,displacementmap_pars_vertex:Ju,displacementmap_vertex:ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:eh,colorspace_fragment:th,colorspace_pars_fragment:nh,envmap_fragment:ih,envmap_common_pars_fragment:rh,envmap_pars_fragment:sh,envmap_pars_vertex:ah,envmap_physical_pars_fragment:_h,envmap_vertex:oh,fog_vertex:lh,fog_pars_vertex:ch,fog_fragment:dh,fog_pars_fragment:uh,gradientmap_pars_fragment:hh,lightmap_pars_fragment:fh,lights_lambert_fragment:ph,lights_lambert_pars_fragment:mh,lights_pars_begin:gh,lights_toon_fragment:vh,lights_toon_pars_fragment:xh,lights_phong_fragment:yh,lights_phong_pars_fragment:Sh,lights_physical_fragment:Mh,lights_physical_pars_fragment:bh,lights_fragment_begin:Eh,lights_fragment_maps:Ah,lights_fragment_end:Th,lightprobes_pars_fragment:wh,logdepthbuf_fragment:Rh,logdepthbuf_pars_fragment:Ch,logdepthbuf_pars_vertex:Ph,logdepthbuf_vertex:Lh,map_fragment:Ih,map_pars_fragment:Dh,map_particle_fragment:Uh,map_particle_pars_fragment:Nh,metalnessmap_fragment:kh,metalnessmap_pars_fragment:Fh,morphinstance_vertex:Oh,morphcolor_vertex:Bh,morphnormal_vertex:zh,morphtarget_pars_vertex:Hh,morphtarget_vertex:Gh,normal_fragment_begin:Vh,normal_fragment_maps:Wh,normal_pars_fragment:Xh,normal_pars_vertex:$h,normal_vertex:Kh,normalmap_pars_fragment:qh,clearcoat_normal_fragment_begin:Yh,clearcoat_normal_fragment_maps:Zh,clearcoat_pars_fragment:Jh,iridescence_pars_fragment:jh,opaque_fragment:Qh,packing:ef,premultiplied_alpha_fragment:tf,project_vertex:nf,dithering_fragment:rf,dithering_pars_fragment:sf,roughnessmap_fragment:af,roughnessmap_pars_fragment:of,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:cf,shadowmap_vertex:df,shadowmask_pars_fragment:uf,skinbase_vertex:hf,skinning_pars_vertex:ff,skinning_vertex:pf,skinnormal_vertex:mf,specularmap_fragment:gf,specularmap_pars_fragment:_f,tonemapping_fragment:vf,tonemapping_pars_fragment:xf,transmission_fragment:yf,transmission_pars_fragment:Sf,uv_pars_fragment:Mf,uv_pars_vertex:bf,uv_vertex:Ef,worldpos_vertex:Af,background_vert:Tf,background_frag:wf,backgroundCube_vert:Rf,backgroundCube_frag:Cf,cube_vert:Pf,cube_frag:Lf,depth_vert:If,depth_frag:Df,distance_vert:Uf,distance_frag:Nf,equirect_vert:kf,equirect_frag:Ff,linedashed_vert:Of,linedashed_frag:Bf,meshbasic_vert:zf,meshbasic_frag:Hf,meshlambert_vert:Gf,meshlambert_frag:Vf,meshmatcap_vert:Wf,meshmatcap_frag:Xf,meshnormal_vert:$f,meshnormal_frag:Kf,meshphong_vert:qf,meshphong_frag:Yf,meshphysical_vert:Zf,meshphysical_frag:Jf,meshtoon_vert:jf,meshtoon_frag:Qf,points_vert:ep,points_frag:tp,shadow_vert:np,shadow_frag:ip,sprite_vert:rp,sprite_frag:sp},Ue={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Bn={basic:{uniforms:on([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:on([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:on([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:on([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:on([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new lt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:on([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:on([Ue.points,Ue.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:on([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:on([Ue.common,Ue.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:on([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:on([Ue.sprite,Ue.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:on([Ue.common,Ue.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:on([Ue.lights,Ue.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Bn.physical={uniforms:on([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const cs={r:0,b:0,g:0},ap=new Pt,vc=new je;vc.set(-1,0,0,0,1,0,0,0,1);function op(i,e,t,n,r,s){const a=new lt(0);let o=r===!0?0:1,c,l,u=null,h=0,d=null;function f(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){const E=x.backgroundBlurriness>0;T=e.get(T,E)}return T}function g(x){let T=!1;const E=f(x);E===null?m(a,o):E&&E.isColor&&(m(E,1),T=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,T){const E=f(T);E&&E.isCubeTexture?(l===void 0&&(l=new xi(new Lr(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Ji(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vc),l.material.toneMapped=ut.getTransfer(E.colorSpace)!==xt,(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new xi(new Ps(2,2),new wi({name:"BackgroundMaterial",uniforms:Ji(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ut.getTransfer(E.colorSpace)!==xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,T){x.getRGB(cs,pc(i)),t.buffers.color.setClear(cs.r,cs.g,cs.b,T,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:M,dispose:p}}function lp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(z,W,J,C,O){let X=!1;const k=h(z,C,J,W);s!==k&&(s=k,l(s.object)),X=f(z,C,J,O),X&&g(z,C,J,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(z,W,J,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function h(z,W,J,C){const O=C.wireframe===!0;let X=n[W.id];X===void 0&&(X={},n[W.id]=X);const k=z.isInstancedMesh===!0?z.id:0;let te=X[k];te===void 0&&(te={},X[k]=te);let H=te[J.id];H===void 0&&(H={},te[J.id]=H);let re=H[O];return re===void 0&&(re=d(c()),H[O]=re),re}function d(z){const W=[],J=[],C=[];for(let O=0;O<t;O++)W[O]=0,J[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:J,attributeDivisors:C,object:z,attributes:{},index:null}}function f(z,W,J,C){const O=s.attributes,X=W.attributes;let k=0;const te=J.getAttributes();for(const H in te)if(te[H].location>=0){const le=O[H];let Le=X[H];if(Le===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(Le=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(Le=z.instanceColor)),le===void 0||le.attribute!==Le||Le&&le.data!==Le.data)return!0;k++}return s.attributesNum!==k||s.index!==C}function g(z,W,J,C){const O={},X=W.attributes;let k=0;const te=J.getAttributes();for(const H in te)if(te[H].location>=0){let le=X[H];le===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(le=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(le=z.instanceColor));const Le={};Le.attribute=le,le&&le.data&&(Le.data=le.data),O[H]=Le,k++}s.attributes=O,s.attributesNum=k,s.index=C}function M(){const z=s.newAttributes;for(let W=0,J=z.length;W<J;W++)z[W]=0}function m(z){p(z,0)}function p(z,W){const J=s.newAttributes,C=s.enabledAttributes,O=s.attributeDivisors;J[z]=1,C[z]===0&&(i.enableVertexAttribArray(z),C[z]=1),O[z]!==W&&(i.vertexAttribDivisor(z,W),O[z]=W)}function x(){const z=s.newAttributes,W=s.enabledAttributes;for(let J=0,C=W.length;J<C;J++)W[J]!==z[J]&&(i.disableVertexAttribArray(J),W[J]=0)}function T(z,W,J,C,O,X,k){k===!0?i.vertexAttribIPointer(z,W,J,O,X):i.vertexAttribPointer(z,W,J,C,O,X)}function E(z,W,J,C){M();const O=C.attributes,X=J.getAttributes(),k=W.defaultAttributeValues;for(const te in X){const H=X[te];if(H.location>=0){let re=O[te];if(re===void 0&&(te==="instanceMatrix"&&z.instanceMatrix&&(re=z.instanceMatrix),te==="instanceColor"&&z.instanceColor&&(re=z.instanceColor)),re!==void 0){const le=re.normalized,Le=re.itemSize,qe=e.get(re);if(qe===void 0)continue;const ae=qe.buffer,we=qe.type,He=qe.bytesPerElement,$e=we===i.INT||we===i.UNSIGNED_INT||re.gpuType===oo;if(re.isInterleavedBufferAttribute){const Pe=re.data,Ze=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,Ut=re.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Xe=0;Xe<H.locationSize;Xe++)p(H.location+Xe,Pe.meshPerAttribute);z.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Xe=0;Xe<H.locationSize;Xe++)m(H.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Xe=0;Xe<H.locationSize;Xe++)T(H.location+Xe,Le/H.locationSize,we,le,Ze*He,(Ut+Le/H.locationSize*Xe)*He,$e)}else{if(re.isInstancedBufferAttribute){for(let Pe=0;Pe<H.locationSize;Pe++)p(H.location+Pe,re.meshPerAttribute);z.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Pe=0;Pe<H.locationSize;Pe++)m(H.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Pe=0;Pe<H.locationSize;Pe++)T(H.location+Pe,Le/H.locationSize,we,le,Le*He,Le/H.locationSize*Pe*He,$e)}}else if(k!==void 0){const le=k[te];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(H.location,le);break;case 3:i.vertexAttrib3fv(H.location,le);break;case 4:i.vertexAttrib4fv(H.location,le);break;default:i.vertexAttrib1fv(H.location,le)}}}}x()}function P(){F();for(const z in n){const W=n[z];for(const J in W){const C=W[J];for(const O in C){const X=C[O];for(const k in X)u(X[k].object),delete X[k];delete C[O]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;const W=n[z.id];for(const J in W){const C=W[J];for(const O in C){const X=C[O];for(const k in X)u(X[k].object),delete X[k];delete C[O]}}delete n[z.id]}function _(z){for(const W in n){const J=n[W];for(const C in J){const O=J[C];if(O[z.id]===void 0)continue;const X=O[z.id];for(const k in X)u(X[k].object),delete X[k];delete O[z.id]}}}function b(z){for(const W in n){const J=n[W],C=z.isInstancedMesh===!0?z.id:0,O=J[C];if(O!==void 0){for(const X in O){const k=O[X];for(const te in k)u(k[te].object),delete k[te];delete O[X]}delete J[C],Object.keys(J).length===0&&delete n[W]}}}function F(){L(),a=!0,s!==r&&(s=r,l(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function cp(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function dp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==_n&&_!==zn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:E,maxSamples:P,samples:w}}function up(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new di,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const x=s?0:n,T=x*4;let E=p.clippingState||null;c.value=E,E=u(g,d,T,f);for(let P=0;P!==T;++P)E[P]=t[P];p.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const M=h!==null?h.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const p=f+M*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,E=f;T!==M;++T,E+=4)a.copy(h[T]).applyMatrix4(x,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}class xo extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Lr(5,5,5),s=new wi({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Xi});s.uniforms.tEquirect.value=t;const a=new xi(r,s),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=hn),new ro(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const il=256,hp=3,fp=20,xc=256,yc=16,pp=3,mp=new Z,gp=new lt;class Ts{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ro(1,10,null),this._boxMesh=new xi(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=mp}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(gp));const m=new ro(n,r,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(il,Nd(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===Er?this._setSize(e.image.length===0?il:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=rl(e,!1,!1),n=Math.log2(e)-hp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qi||e.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=al()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_p(),this._integrationMaterial=vp());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yc);for(let a=0;a<=n;a++){const o=Ts.lodToRoughness(a,n);if(a>n-pp)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(xc*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xp());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function rl(i,e,t){return new xo(i,{minFilter:pi,generateMipmaps:e,type:Wn,colorSpace:bs,depthBuffer:t})}function Ir(i,e,t){return new wi({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:fn,blending:Xi,depthTest:!1,depthWrite:!1})}function _p(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vp(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xp(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sl(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function al(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yp(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===Os||f===Bs)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new xo(g.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",l),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===Os||f===Bs,M=f===qi||f===Er;if(g||M){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ts(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return g&&x&&x.height>0||M&&x&&c(x)?(n===null&&(n=new Ts(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Os?d.mapping=qi:f===Bs&&(d.mapping=Er),d}function c(d){let f=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Sp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&$i("WebGLRenderer: "+n+" extension not supported."),r}}}function Mp(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(g){const M=g.attributes;for(const m in M)e.update(M[m],i.ARRAY_BUFFER)}function h(g){const M=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const x=M!==null?M.array.length:m.array.length/3-1,T=m.count>=65535?lc:oc,E=new T(Math.ceil(x/3)*6,1),P=E.array;if(M!==null){const _=M.array;p=M.version;for(let b=0,F=0;b<x;b+=3){const L=_[b+0],z=_[b+1],W=_[b+2];P[F++]=L,P[F++]=z,P[F++]=z,P[F++]=W,P[F++]=W,P[F++]=L}}else{p=m.version;for(let _=0,b=0;_<x;_+=3){const F=_+0,L=_+1,z=_+2;P[b++]=F,P[b++]=L,P[b++]=L,P[b++]=z,P[b++]=z,P[b++]=F}}E.version=p;const w=s.get(g);w&&e.remove(w),s.set(g,E)}function d(g){const M=s.get(g);if(M){const m=g.index;m!==null&&M.version<m.version&&h(g)}else h(g);return s.get(g)}function f(){for(const g in r){const M=r[g].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function bp(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let M=0;for(let m=0;m<f;m++)M+=d[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ep(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ap(i,e,t){const n=new WeakMap,r=new Dt;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let E=o.attributes.position.count*T,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const w=new Float32Array(E*P*4*h),_=new rc(w,E,P,h);_.type=zn,_.needsUpdate=!0;const b=T*4;for(let L=0;L<h;L++){const z=m[L],W=p[L],J=x[L],C=E*P*4*L;for(let O=0;O<z.count;O++){const X=O*b;f===!0&&(r.fromBufferAttribute(z,O),w[C+X+0]=r.x,w[C+X+1]=r.y,w[C+X+2]=r.z,w[C+X+3]=0),g===!0&&(r.fromBufferAttribute(W,O),w[C+X+4]=r.x,w[C+X+5]=r.y,w[C+X+6]=r.z,w[C+X+7]=0),M===!0&&(r.fromBufferAttribute(J,O),w[C+X+8]=r.x,w[C+X+9]=r.y,w[C+X+10]=r.z,w[C+X+11]=J.itemSize===4?r.w:1)}}d={count:h,texture:_,size:new ot(E,P)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Tp(i,e,t,n,r){let s=new WeakMap;function a(l){const u=r.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const wp={[Bl]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function Rp(i,e,t,n,r,s){const a=new Gn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new Xn;u.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mn([0,2,0,0,2,0],2));const h=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new xi(u,h),f=new Su(-1,1,1,-1,0,1);let g=null,M=null,m=!1,p,x=null,T=[],E=!1;this.setSize=function(P,w){a.setSize(P,w),o!==null&&o.setSize(P,w),c!==null&&c.setSize(P,w);for(let _=0;_<T.length;_++){const b=T[_];b.setSize&&b.setSize(P,w)}},this.setEffects=function(P){T=P,E=T.length>0&&T[0].isRenderPass===!0;const w=a.width,_=a.height;T.length>0&&o===null&&(o=new Gn(w,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(w,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const b=r===!0&&T.some(F=>F.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Zi(w,_),s===!0&&(l.format=mi,l.type=Yi)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let F=0;F<T.length;F++){const L=T[F];L.setSize&&L.setSize(w,_),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(P,w){if(m||P.toneMapping===ni&&T.length===0)return!1;if(x=w,w!==null){const _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return E===!1&&P.setRenderTarget(a),p=P.toneMapping,P.toneMapping=ni,!0},this.hasRenderPass=function(){return E},this.end=function(P,w){P.toneMapping=p,m=!0;let _=a,b=o;for(let F=0;F<T.length;F++){const L=T[F];L.enabled!==!1&&(L.render(P,b,_,w),L.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(g!==P.outputColorSpace||M!==P.toneMapping){g=P.outputColorSpace,M=P.toneMapping,h.defines={},ut.getTransfer(g)===xt&&(h.defines.SRGB_TRANSFER="");const F=wp[M];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(x),P.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Sc=new ln,Mc=new Zi(1,1),bc=new hc(1),Ec=new rc,Ac=new Vd,Tc=new uc,ol=[],ll=[],cl=new Float32Array(16),dl=new Float32Array(9),ul=new Float32Array(4);function er(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=ol[r];if(s===void 0&&(s=new Float32Array(r),ol[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ls(i,e){let t=ll[e];t===void 0&&(t=new Int32Array(e),ll[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Lp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Dp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,n))return;ul.set(n),i.uniformMatrix2fv(this.addr,!1,ul),$t(t,n)}}function Up(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),$t(t,n)}}function Np(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,n))return;cl.set(n),i.uniformMatrix4fv(this.addr,!1,cl),$t(t,n)}}function kp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Bp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function zp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Vp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Is(i){return i.version===0&&(i.compareFunction=nc,i.needsUpdate=!0),i}function Wp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Is(Mc):s=Sc,t.setTexture2D(e||s,r)}function Xp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ac,r)}function $p(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Is(bc):s=Tc,t.setTextureCube(e||s,r)}function Kp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ec,r)}function qp(i){switch(i){case 5126:return Cp;case 35664:return Pp;case 35665:return Lp;case 35666:return Ip;case 35674:return Dp;case 35675:return Up;case 35676:return Np;case 5124:case 35670:return kp;case 35667:case 35671:return Fp;case 35668:case 35672:return Op;case 35669:case 35673:return Bp;case 5125:return zp;case 36294:return Hp;case 36295:return Gp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Kp}}function Yp(i,e){i.uniform1fv(this.addr,e)}function Zp(i,e){const t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function Jp(i,e){const t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function jp(i,e){const t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function Qp(i,e){const t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function em(i,e){const t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tm(i,e){const t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nm(i,e){i.uniform1iv(this.addr,e)}function im(i,e){i.uniform2iv(this.addr,e)}function rm(i,e){i.uniform3iv(this.addr,e)}function sm(i,e){i.uniform4iv(this.addr,e)}function am(i,e){i.uniform1uiv(this.addr,e)}function om(i,e){i.uniform2uiv(this.addr,e)}function lm(i,e){i.uniform3uiv(this.addr,e)}function cm(i,e){i.uniform4uiv(this.addr,e)}function dm(i,e,t){const n=this.cache,r=e.length,s=Ls(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Is(Mc):a=Sc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function um(i,e,t){const n=this.cache,r=e.length,s=Ls(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ac,s[a])}function hm(i,e,t){const n=this.cache,r=e.length,s=Ls(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Is(bc):a=Tc;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function fm(i,e,t){const n=this.cache,r=e.length,s=Ls(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ec,s[a])}function pm(i){switch(i){case 5126:return Yp;case 35664:return Zp;case 35665:return Jp;case 35666:return jp;case 35674:return Qp;case 35675:return em;case 35676:return tm;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return rm;case 35669:case 35673:return sm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return fm}}class mm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qp(t.type)}}class gm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pm(t.type)}}class _m{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function hl(i,e){i.seq.push(e),i.map[e.id]=e}function vm(i,e,t){const n=i.name,r=n.length;for(ua.lastIndex=0;;){const s=ua.exec(n),a=ua.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){hl(t,l===void 0?new mm(o,i,e):new gm(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new _m(o),hl(t,h)),t=h}}}class xs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);vm(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function fl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const xm=37297;let ym=0;function Sm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const pl=new je;function Mm(i){ut._getMatrix(pl,ut.workingColorSpace,i);const e=`mat3( ${pl.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Es:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ml(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Sm(i.getShaderSource(e),o)}else return s}function bm(i,e){const t=Mm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Em={[Bl]:"Linear",[zl]:"Reinhard",[Hl]:"Cineon",[Gl]:"ACESFilmic",[Wl]:"AgX",[Xl]:"Neutral",[Vl]:"Custom"};function Am(i,e){const t=Em[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ds=new Z;function Tm(){ut.getLuminanceCoefficients(ds);const i=ds.x.toFixed(4),e=ds.y.toFixed(4),t=ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Rm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function mr(i){return i!==""}function gl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _l(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(i){return i.replace(Pm,Lm)}function Lm(i,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return so(t)}const Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(i){return i.replace(Im,Dm)}function Dm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Um={[ps]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Nm(i){return Um[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const km={[Er]:"ENVMAP_MODE_REFRACTION"};function Fm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":km[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Om={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function Bm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Om[i.combine]||"ENVMAP_BLENDING_NONE"}function zm(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Nm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fm(t),h=Bm(t),d=wm(t),f=Rm(s),g=r.createProgram();let M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(M=[xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?rt.tonemapping_pars_fragment:"",t.toneMapping!==ni?Am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,bm("linearToOutputTexel",t.outputColorSpace),Tm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),a=so(a),a=gl(a,t),a=_l(a,t),o=so(o),o=gl(o,t),o=_l(o,t),a=vl(a),o=vl(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=p+M+a,T=p+m+o,E=fl(r,r.VERTEX_SHADER,x),P=fl(r,r.FRAGMENT_SHADER,T);r.attachShader(g,E),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){const z=r.getProgramInfoLog(g)||"",W=r.getShaderInfoLog(E)||"",J=r.getShaderInfoLog(P)||"",C=z.trim(),O=W.trim(),X=J.trim();let k=!0,te=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,E,P);else{const H=ml(r,E,"vertex"),re=ml(r,P,"fragment");_t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+H+`
`+re)}else C!==""?Je("WebGLProgram: Program Info Log:",C):(O===""||X==="")&&(te=!1);te&&(L.diagnostics={runnable:k,programLog:C,vertexShader:{log:O,prefix:M},fragmentShader:{log:X,prefix:m}})}r.deleteShader(E),r.deleteShader(P),_=new xs(r,g),b=Cm(r,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(g,xm)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ym++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=P,this}let Hm=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vm(e),t.set(e,n)),n}}class Vm{constructor(e){this.id=Hm++,this.code=e,this.usedTimes=0}}function Wm(i){return i===Ti||i===Ss||i===Ms}function Xm(i,e,t,n,r,s){const a=new sc,o=new Gm,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,F,L,z,W){const J=L.fog,C=z.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||O,X),te=d[_.type];let H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const re=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,le=re!==void 0?re.length:0;let Le=0;C.morphAttributes.position!==void 0&&(Le=1),C.morphAttributes.normal!==void 0&&(Le=2),C.morphAttributes.color!==void 0&&(Le=3);let qe,ae,we,He;if(te){const Ee=Bn[te];qe=Ee.vertexShader,ae=Ee.fragmentShader}else{qe=_.vertexShader,ae=_.fragmentShader;const Ee=o.getVertexShaderStage(_),mt=o.getFragmentShaderStage(_);o.update(_,Ee,mt),we=Ee.id,He=mt.id}const $e=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ze=z.isInstancedMesh===!0,Ut=z.isBatchedMesh===!0,Xe=!!_.map,ht=!!_.matcap,pt=!!k,nt=pt&&k.isPMREMTexture===!0,Lt=!!_.aoMap,Ft=!!_.lightMap,Nt=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,pn=!!_.displacementMap,Ot=!!_.emissiveMap,rn=!!_.metalnessMap,At=!!_.roughnessMap,Tt=_.anisotropy>0,N=_.clearcoat>0,Qt=_.diffuseRoughness>0,vt=_.dispersion>0,bt=_.retroreflectivity>0,Re=_.iridescence>0,It=_.sheen>0,ke=_.transmission>0,Ye=Tt&&!!_.anisotropyMap,R=N&&!!_.clearcoatMap,v=N&&!!_.clearcoatNormalMap,$=N&&!!_.clearcoatRoughnessMap,ue=Qt&&!!_.diffuseRoughnessMap,oe=Re&&!!_.iridescenceMap,xe=Re&&!!_.iridescenceThicknessMap,Te=It&&!!_.sheenColorMap,ne=It&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Me=!!_.specularColorMap,I=!!_.specularIntensityMap,se=ke&&!!_.transmissionMap,Q=ke&&!!_.thicknessMap,me=!!_.gradientMap,ve=!!_.alphaMap,ye=_.alphaTest>0,Ve=!!_.alphaHash,et=!!_.extensions;let ge=ni;_.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Be=nt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Qe={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:ae,defines:_.defines,customVertexShaderID:we,customFragmentShaderID:He,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Ut,batchingColor:Ut&&z._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&z.instanceColor!==null,instancingMorph:Ze&&z.morphTexture!==null,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:ht,envMap:pt,envMapMode:pt&&k.mapping,envMapPMREM:nt,envMapMaxLod:nt?Be.length-1:null,envMapSize:nt?Be[0].width:null,aoMap:Lt,lightMap:Ft,bumpMap:Nt,normalMap:yt,displacementMap:pn,emissiveMap:Ot,normalMapObjectSpace:yt&&_.normalMapType===Md,normalMapTangentSpace:yt&&_.normalMapType===to,packedNormalMap:yt&&_.normalMapType===to&&Wm(_.normalMap.format),metalnessMap:rn,roughnessMap:At,anisotropy:Tt,anisotropyMap:Ye,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:$,diffuseRoughness:Qt,diffuseRoughnessMap:ue,dispersion:vt,retroreflection:bt,iridescence:Re,iridescenceMap:oe,iridescenceThicknessMap:xe,sheen:It,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:Me,specularIntensityMap:I,transmission:ke,transmissionMap:se,thicknessMap:Q,gradientMap:me,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:ye,alphaHash:Ve,combine:_.combine,mapUv:Xe&&f(_.map.channel),aoMapUv:Lt&&f(_.aoMap.channel),lightMapUv:Ft&&f(_.lightMap.channel),bumpMapUv:Nt&&f(_.bumpMap.channel),normalMapUv:yt&&f(_.normalMap.channel),displacementMapUv:pn&&f(_.displacementMap.channel),emissiveMapUv:Ot&&f(_.emissiveMap.channel),metalnessMapUv:rn&&f(_.metalnessMap.channel),roughnessMapUv:At&&f(_.roughnessMap.channel),anisotropyMapUv:Ye&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:Me&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:se&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:ve&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(yt||Tt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!C.attributes.uv&&(Xe||ve),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Pe,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:W.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ei,flipSided:_.side===fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function M(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const F in _.defines)b.push(F),b.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const b=d[_.type];let F;if(b){const L=Bn[b];F=du.clone(L.uniforms)}else F=_.uniforms;return F}function T(_,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new zm(i,b,_,r),l.push(F),u.set(b,F)),F}function E(_){if(--_.usedTimes===0){const b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:l,dispose:w}}function $m(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Km(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sl(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=M,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function c(d,f,g,M,m,p,x){x.reversedDepth===!0&&(m=-m);const T=o(d,f,g,M,m,p);g.transmission>0?n.push(T):g.transparent===!0?r.push(T):t.push(T)}function l(d,f,g,M,m,p){const x=o(d,f,g,M,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||Km),n.length>1&&n.sort(f||yl),r.length>1&&r.sort(f||yl)}function h(){for(let d=e,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function qm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Sl,i.set(n,[a])):r>=s.length?(a=new Sl,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ym(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new lt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function Zm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Jm=0;function jm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qm(i){const e=new Ym,t=Zm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);const r=new Z,s=new Pt,a=new Pt;function o(l){let u=0,h=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,x=0,T=0,E=0,P=0,w=0,_=0,b=0,F=0,L=0;l.sort(jm);for(let W=0,J=l.length;W<J;W++){const C=l[W],O=C.color,X=C.intensity,k=C.distance;let te=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ti?te=C.shadow.map.texture:te=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=O.r*X,h+=O.g*X,d+=O.b*X;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],X);L++}else if(C.isSunLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const re=C.shadow,le=t.get(C);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=te;const Le=re.getViewportCount();for(let qe=0;qe<Le;qe++)n.sunShadowMatrix[M+qe]=re.getMatrix(qe),n.sunShadowCascade[M+qe]=re._cascadeData[qe];M+=Le,g++}n.sun[f]=H,f++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const re=C.shadow,le=t.get(C);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=C.shadow.matrix,P++}n.directional[m]=H,m++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(O).multiplyScalar(X),H.distance=k,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[x]=H;const re=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,re.updateMatrices(C),C.castShadow&&F++),n.spotLightMatrix[x]=re.matrix,C.castShadow){const le=t.get(C);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[x]=le,n.spotShadowMap[x]=te,_++}x++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(O).multiplyScalar(X),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=H,T++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const re=C.shadow,le=t.get(C);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[p]=le,n.pointShadowMap[p]=te,n.pointShadowMatrix[p]=C.shadow.matrix,w++}n.point[p]=H,p++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(X),H.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[E]=H,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const z=n.hash;(z.sunLength!==f||z.directionalLength!==m||z.pointLength!==p||z.spotLength!==x||z.rectAreaLength!==T||z.hemiLength!==E||z.numSunShadows!==g||z.numDirectionalShadows!==P||z.numPointShadows!==w||z.numSpotShadows!==_||z.numSpotMaps!==b||z.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=T,n.point.length=p,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=L,z.sunLength=f,z.directionalLength=m,z.pointLength=p,z.spotLength=x,z.rectAreaLength=T,z.hemiLength=E,z.numSunShadows=g,z.numDirectionalShadows=P,z.numPointShadows=w,z.numSpotShadows=_,z.numSpotMaps=b,z.numLightProbes=L,n.version=Jm++)}function c(l,u){let h=0,d=0,f=0,g=0,M=0,m=0;const p=u.matrixWorldInverse;for(let x=0,T=l.length;x<T;x++){const E=l[x];if(E.isSunLight){const P=n.sun[h];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(p),h++}else if(E.isDirectionalLight){const P=n.directional[d];P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),d++}else if(E.isSpotLight){const P=n.spot[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(E.isRectAreaLight){const P=n.rectArea[M];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){const P=n.point[f];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const P=n.hemi[m];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Ml(i){const e=new Qm(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function eg(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ml(i),e.set(r,[o])):s>=a.length?(o=new Ml(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ig=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],rg=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],bl=new Pt,ur=new Z,ha=new Z;function sg(i,e,t){let n=new wr;const r=new ot,s=new ot,a=new Dt,o=new gu,c=new _u,l={},u=t.maxTextureSize,h={[Ai]:fn,[fn]:Ai,[ei]:ei},d=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:tg,fragmentShader:ng}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Xn;g.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new xi(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let p=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Qc&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);const F=i.getRenderTarget(),L=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Xi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const J=p!==this.type;J&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=w.length;C<O;C++){const X=w[C],k=X.shadow;if(k===void 0){Je("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const te=k.getFrameExtents();r.multiply(te),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,k.mapSize.y=s.y));const H=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||J===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===pr){if(X.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Gn(r.x,r.y,{format:Ti,type:Wn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Zi(r.x,r.y,zn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=_i,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt}else X.isPointLight?(k.map=new xo(r.x),k.map.depthTexture=new hc(r.x,Vn)):(k.map=new Gn(r.x,r.y),k.map.depthTexture=new Zi(r.x,r.y,Vn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=_i,this.type===ps?(k.map.depthTexture.compareFunction=H?tc:ec,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const re=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,b);const le=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let Le=0;Le<re;Le++){const qe=k.getCamera(Le);if(X.isPointLight){const ae=k.camera,we=k.matrix,He=X.distance||ae.far;He!==ae.far&&(ae.far=He,ae.updateProjectionMatrix()),ur.setFromMatrixPosition(X.matrixWorld),ae.position.copy(ur),ha.copy(ae.position),ha.add(ig[Le]),ae.up.copy(rg[Le]),ae.lookAt(ha),ae.updateMatrixWorld(),we.makeTranslation(-ur.x,-ur.y,-ur.z),bl.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),k._frustum.setFromProjectionMatrix(bl,ae.coordinateSystem,ae.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Le),i.clear();else{Le===0&&(i.setRenderTarget(k.map),i.clear());const ae=k.getViewport(Le);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),W.viewport(a)}n=k.getFrustum(Le),E(_,b,qe,X,le,this.type)}k.isPointLightShadow!==!0&&this.type===pr&&x(k,b),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,L,z)};function x(w,_){const b=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(r.x,r.y,{format:Ti,type:Wn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,f,M,null)}function T(w,_,b,F){let L=null;const z=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)L=z;else if(L=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const W=L.uuid,J=_.uuid;let C=l[W];C===void 0&&(C={},l[W]=C);let O=C[J];O===void 0&&(O=L.clone(),C[J]=O,_.addEventListener("dispose",P)),L=O}if(L.visible=_.visible,L.wireframe=_.wireframe,F===pr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:h[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const W=i.properties.get(L);W.light=b}return L}function E(w,_,b,F,L,z){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===pr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const C=e.update(w),O=w.material;if(Array.isArray(O)){const X=C.groups;for(let k=0,te=X.length;k<te;k++){const H=X[k],re=O[H.materialIndex];if(re&&re.visible){const le=T(w,re,F,z);w.onBeforeShadow(i,w,_,b,C,le,H),i.renderBufferDirect(b,null,C,le,w,H),w.onAfterShadow(i,w,_,b,C,le,H)}}}else if(O.visible){const X=T(w,O,F,z);w.onBeforeShadow(i,w,_,b,C,X,null),i.renderBufferDirect(b,null,C,X,w,null),w.onAfterShadow(i,w,_,b,C,X,null)}}const J=w.children;for(let C=0,O=J.length;C<O;C++)E(J[C],_,b,F,L,z)}function P(w){w.target.removeEventListener("dispose",P);for(const b in l){const F=l[b],L=w.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function ag(i,e){function t(){let I=!1;const se=new Dt;let Q=null;const me=new Dt(0,0,0,0);return{setMask:function(ve){Q!==ve&&!I&&(i.colorMask(ve,ve,ve,ve),Q=ve)},setLocked:function(ve){I=ve},setClear:function(ve,ye,Ve,et,ge){ge===!0&&(ve*=et,ye*=et,Ve*=et),se.set(ve,ye,Ve,et),me.equals(se)===!1&&(i.clearColor(ve,ye,Ve,et),me.copy(se))},reset:function(){I=!1,Q=null,me.set(-1,0,0,0)}}}function n(){let I=!1,se=!1,Q=null,me=null,ve=null;return{setReversed:function(ye){if(se!==ye){const Ve=e.get("EXT_clip_control");ye?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),se=ye;const et=ve;ve=null,this.setClear(et)}},getReversed:function(){return se},setTest:function(ye){ye?Pe(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(ye){Q!==ye&&!I&&(i.depthMask(ye),Q=ye)},setFunc:function(ye){if(se&&(ye=Dd[ye]),me!==ye){switch(ye){case ga:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Sa:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ye}},setLocked:function(ye){I=ye},setClear:function(ye){ve!==ye&&(ve=ye,se&&(ye=1-ye),i.clearDepth(ye))},reset:function(){I=!1,Q=null,me=null,ve=null,se=!1}}}function r(){let I=!1,se=null,Q=null,me=null,ve=null,ye=null,Ve=null,et=null,ge=null;return{setTest:function(Be){I||(Be?Pe(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(Be){se!==Be&&!I&&(i.stencilMask(Be),se=Be)},setFunc:function(Be,Qe,Ee){(Q!==Be||me!==Qe||ve!==Ee)&&(i.stencilFunc(Be,Qe,Ee),Q=Be,me=Qe,ve=Ee)},setOp:function(Be,Qe,Ee){(ye!==Be||Ve!==Qe||et!==Ee)&&(i.stencilOp(Be,Qe,Ee),ye=Be,Ve=Qe,et=Ee)},setLocked:function(Be){I=Be},setClear:function(Be){ge!==Be&&(i.clearStencil(Be),ge=Be)},reset:function(){I=!1,se=null,Q=null,me=null,ve=null,ye=null,Ve=null,et=null,ge=null}}}const s=new t,a=new n,o=new r;let c={};const l=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],M=null,m=!1,p=null,x=null,T=null,E=null,P=null,w=null,_=null,b=new lt(0,0,0),F=0,L=!1,z=null,W=null,J=null,C=null,O=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,te=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=te>=1):H.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=te>=2);let re=null,le={};const Le=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),ae=new Dt().fromArray(Le),we=new Dt().fromArray(qe);function He(I,se,Q,me){const ve=new Uint8Array(4),ye=i.createTexture();i.bindTexture(I,ye),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Q;Ve++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(se+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ye}const $e={};$e[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),$e[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$e[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(i.DEPTH_TEST),a.setFunc(br),Nt(!1),yt(Ro),Pe(i.CULL_FACE),Lt(Xi);function Pe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Ze(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Ut(I,se){return d[I]!==se?(i.bindFramebuffer(I,se),d[I]=se,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Xe(I,se){let Q=g,me=!1;if(I){Q=f.get(se),Q===void 0&&(Q=[],f.set(se,Q));const ve=I.textures;if(Q.length!==ve.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ve=ve.length;ye<Ve;ye++)Q[ye]=i.COLOR_ATTACHMENT0+ye;Q.length=ve.length,me=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,me=!0);me&&i.drawBuffers(Q)}function ht(I){return M!==I?(i.useProgram(I),M=I,!0):!1}const pt={[Wi]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};pt[id]=i.MIN,pt[rd]=i.MAX;const nt={[sd]:i.ZERO,[ad]:i.ONE,[od]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(I,se,Q,me,ve,ye,Ve,et,ge,Be){if(I===Xi){m===!0&&(Ze(i.BLEND),m=!1);return}if(m===!1&&(Pe(i.BLEND),m=!0),I!==ed){if(I!==p||Be!==L){if((x!==Wi||P!==Wi)&&(i.blendEquation(i.FUNC_ADD),x=Wi,P=Wi),Be)switch(I){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFunc(i.ONE,i.ONE);break;case Co:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Po:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",I);break}else switch(I){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Co:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Po:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",I);break}T=null,E=null,w=null,_=null,b.set(0,0,0),F=0,p=I,L=Be}return}ve=ve||se,ye=ye||Q,Ve=Ve||me,(se!==x||ve!==P)&&(i.blendEquationSeparate(pt[se],pt[ve]),x=se,P=ve),(Q!==T||me!==E||ye!==w||Ve!==_)&&(i.blendFuncSeparate(nt[Q],nt[me],nt[ye],nt[Ve]),T=Q,E=me,w=ye,_=Ve),(et.equals(b)===!1||ge!==F)&&(i.blendColor(et.r,et.g,et.b,ge),b.copy(et),F=ge),p=I,L=!1}function Ft(I,se){I.side===ei?Ze(i.CULL_FACE):Pe(i.CULL_FACE);let Q=I.side===fn;se&&(Q=!Q),Nt(Q),I.blending===_r&&I.transparent===!1?Lt(Xi):Lt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const me=I.stencilWrite;o.setTest(me),me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(I){z!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),z=I)}function yt(I){I!==Jc?(Pe(i.CULL_FACE),I!==W&&(I===Ro?i.cullFace(i.BACK):I===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),W=I}function pn(I){I!==J&&(k&&i.lineWidth(I),J=I)}function Ot(I,se,Q){I?(Pe(i.POLYGON_OFFSET_FILL),(C!==se||O!==Q)&&(C=se,O=Q,a.getReversed()&&(se=-se,Q=-Q),i.polygonOffset(se,Q))):Ze(i.POLYGON_OFFSET_FILL)}function rn(I){I?Pe(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function At(I){I===void 0&&(I=i.TEXTURE0+X-1),re!==I&&(i.activeTexture(I),re=I)}function Tt(I,se,Q){Q===void 0&&(re===null?Q=i.TEXTURE0+X-1:Q=re);let me=le[Q];me===void 0&&(me={type:void 0,texture:void 0},le[Q]=me),(me.type!==I||me.texture!==se)&&(re!==Q&&(i.activeTexture(Q),re=Q),i.bindTexture(I,se||$e[I]),me.type=I,me.texture=se)}function N(){const I=le[re];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function bt(){try{i.texSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function Re(){try{i.texSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function Ye(){try{i.texStorage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function $(){try{i.texImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function ue(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function oe(I,se){h[I]!==se&&(i.pixelStorei(I,se),h[I]=se)}function xe(I){ae.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ae.copy(I))}function Te(I){we.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),we.copy(I))}function ne(I,se){let Q=l.get(se);Q===void 0&&(Q=new WeakMap,l.set(se,Q));let me=Q.get(I);me===void 0&&(me=i.getUniformBlockIndex(se,I.name),i.uniformBlockBinding(se,me,me),Q.set(I,me))}function ie(I,se,Q){const ve=l.get(se).get(I);c[ve]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,Q),c[ve]=Q)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,le={},d={},c={},f=new WeakMap,g=[],M=null,m=!1,p=null,x=null,T=null,E=null,P=null,w=null,_=null,b=new lt(0,0,0),F=0,L=!1,z=null,W=null,J=null,C=null,O=null,ae.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Pe,disable:Ze,bindFramebuffer:Ut,drawBuffers:Xe,useProgram:ht,setBlending:Lt,setMaterial:Ft,setFlipSided:Nt,setCullFace:yt,setLineWidth:pn,setPolygonOffset:Ot,setScissorTest:rn,activeTexture:At,bindTexture:Tt,unbindTexture:N,compressedTexImage2D:Qt,compressedTexImage3D:vt,texImage2D:v,texImage3D:$,pixelStorei:oe,getParameter:ue,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Ye,texStorage3D:R,texSubImage2D:bt,texSubImage3D:Re,compressedTexSubImage2D:It,compressedTexSubImage3D:ke,scissor:xe,viewport:Te,reset:Me}}function og(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,u=new WeakMap,h=new Set;let d;const f=new WeakMap,g=new Set,M=new FinalizationRegistry(R=>g.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return m?new OffscreenCanvas(R,v):As("canvas")}function x(R,v,$){let ue=1;const oe=Ye(R);if((oe.width>$||oe.height>$)&&(ue=$/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const xe=Math.floor(ue*oe.width),Te=Math.floor(ue*oe.height);d===void 0&&(d=p(xe,Te));const ne=v?p(xe,Te):d;return ne.width=xe,ne.height=Te,ne.getContext("2d").drawImage(R,0,0,xe,Te),Je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+xe+"x"+Te+")."),ne}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function T(R){return R.generateMipmaps}function E(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,v,$,ue,oe,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Te;ue&&(Te=e.get("EXT_texture_norm16"),Te||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=v;if(v===i.RED&&($===i.FLOAT&&(ne=i.R32F),$===i.HALF_FLOAT&&(ne=i.R16F),$===i.UNSIGNED_BYTE&&(ne=i.R8),$===i.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),$===i.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),v===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.R8UI),$===i.UNSIGNED_SHORT&&(ne=i.R16UI),$===i.UNSIGNED_INT&&(ne=i.R32UI),$===i.BYTE&&(ne=i.R8I),$===i.SHORT&&(ne=i.R16I),$===i.INT&&(ne=i.R32I)),v===i.RG&&($===i.FLOAT&&(ne=i.RG32F),$===i.HALF_FLOAT&&(ne=i.RG16F),$===i.UNSIGNED_BYTE&&(ne=i.RG8),$===i.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),$===i.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),v===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RG8UI),$===i.UNSIGNED_SHORT&&(ne=i.RG16UI),$===i.UNSIGNED_INT&&(ne=i.RG32UI),$===i.BYTE&&(ne=i.RG8I),$===i.SHORT&&(ne=i.RG16I),$===i.INT&&(ne=i.RG32I)),v===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),$===i.UNSIGNED_INT&&(ne=i.RGB32UI),$===i.BYTE&&(ne=i.RGB8I),$===i.SHORT&&(ne=i.RGB16I),$===i.INT&&(ne=i.RGB32I)),v===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),$===i.UNSIGNED_INT&&(ne=i.RGBA32UI),$===i.BYTE&&(ne=i.RGBA8I),$===i.SHORT&&(ne=i.RGBA16I),$===i.INT&&(ne=i.RGBA32I)),v===i.RGB&&($===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),$===i.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),v===i.RGBA){const ie=xe?Es:ut.getTransfer(oe);$===i.FLOAT&&(ne=i.RGBA32F),$===i.HALF_FLOAT&&(ne=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ne=ie===xt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),$===i.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(R,v){let $;return R?v===null||v===Vn||v===Yi?$=i.DEPTH24_STENCIL8:v===zn?$=i.DEPTH32F_STENCIL8:v===Ar&&($=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===Yi?$=i.DEPTH_COMPONENT24:v===zn?$=i.DEPTH_COMPONENT32F:v===Ar&&($=i.DEPTH_COMPONENT16),$}function b(R,v){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function F(R){const v=new WeakRef(R);n.get(R).__ref=v,g.add(v),M.register(R,v,v)}function L(R){const v=n.get(R).__ref;v!==void 0&&(g.delete(v),M.unregister(v))}function z(R){J(R.target)}function W(R){C(R.target)}function J(R){R.removeEventListener("dispose",z),L(R),X(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function C(R){R.removeEventListener("dispose",W),L(R),te(R)}function O(){for(const R of g){const v=R.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):J(v))}g.clear(),h.clear()}function X(R){const v=n.get(R);if(v.__webglInit===void 0)return;const $=R.source,ue=f.get($);if(ue){const oe=ue[v.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(R),Object.keys(ue).length===0&&f.delete($)}n.remove(R)}function k(R){const v=n.get(R);i.deleteTexture(v.__webglTexture);const $=R.source,ue=f.get($);delete ue[v.__cacheKey],a.memory.textures--}function te(R){const v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();const $=R.depthTexture;if($&&$.renderTarget===R&&J($),R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(v.__webglFramebuffer[oe]))for(let xe=0;xe<v.__webglFramebuffer[oe].length;xe++)i.deleteFramebuffer(v.__webglFramebuffer[oe][xe]);else i.deleteFramebuffer(v.__webglFramebuffer[oe]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[oe])}else{if(Array.isArray(v.__webglFramebuffer))for(let oe=0;oe<v.__webglFramebuffer.length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[oe]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let oe=0;oe<v.__webglColorRenderbuffer.length;oe++)v.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[oe]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ue=R.textures;for(let oe=0,xe=ue.length;oe<xe;oe++){const Te=n.get(ue[oe]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(ue[oe])}n.remove(R)}let H=0;function re(){H=0}function le(){return H}function Le(R){H=R}function qe(){const R=H;return R>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,R}function ae(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function we(R,v){const $=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){const ue=R.image;if(ue===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft($,R,v);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+v)}function He(R,v){const $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Ft($,R,v);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+v)}function $e(R,v){const $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Ft($,R,v);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+v)}function Pe(R,v){const $=n.get(R);if(R.version>0&&$.__version!==R.version){Nt($,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+v)}const Ze={[ba]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},Ut={[jt]:i.NEAREST,[yd]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[zs]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Xe={[Ed]:i.NEVER,[nc]:i.ALWAYS,[Ad]:i.LESS,[ec]:i.LEQUAL,[Td]:i.EQUAL,[tc]:i.GEQUAL,[wd]:i.GREATER,[Rd]:i.NOTEQUAL};function ht(R,v){if(v.type===zn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===hn||v.magFilter===zs||v.magFilter===zr||v.magFilter===pi||v.minFilter===hn||v.minFilter===zs||v.minFilter===zr||v.minFilter===pi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ze[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ze[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ze[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ut[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ut[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Xe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===jt||v.minFilter!==zr&&v.minFilter!==pi||v.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function pt(R,v){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",z),F(v));const ue=v.source;let oe=f.get(ue);oe===void 0&&(oe={},f.set(ue,oe));const xe=ae(v);if(xe!==R.__cacheKey){oe[xe]===void 0&&(oe[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),oe[xe].usedTimes++;const Te=oe[R.__cacheKey];Te!==void 0&&(oe[R.__cacheKey].usedTimes--,Te.usedTimes===0&&k(v)),R.__cacheKey=xe,R.__webglTexture=oe[xe].texture}return $}function nt(R,v,$){return Math.floor(Math.floor(R/$)/v)}function Lt(R,v,$,ue){const xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,$,ue,v.data);else{xe.sort((I,se)=>I.start-se.start);let Te=0;for(let I=1;I<xe.length;I++){const se=xe[Te],Q=xe[I],me=se.start+se.count,ve=nt(Q.start,v.width,4),ye=nt(se.start,v.width,4);Q.start<=me+1&&ve===ye&&nt(Q.start+Q.count-1,v.width,4)===ve?se.count=Math.max(se.count,Q.start+Q.count-se.start):(++Te,xe[Te]=Q)}xe.length=Te+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,se=xe.length;I<se;I++){const Q=xe[I],me=Math.floor(Q.start/4),ve=Math.ceil(Q.count/4),ye=me%v.width,Ve=Math.floor(me/v.width),et=ve,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,ye,Ve,et,ge,$,ue,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function Ft(R,v,$){let ue=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ue=i.TEXTURE_3D);const oe=pt(R,v),xe=v.source;t.bindTexture(ue,R.__webglTexture,i.TEXTURE0+$);const Te=n.get(xe);if(xe.version!==Te.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const ge=ut.getPrimaries(ut.workingColorSpace),Be=v.colorSpace===hi?null:ut.getPrimaries(v.colorSpace),Qe=v.colorSpace===hi||ge===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=x(v.image,!1,r.maxTextureSize);ie=ke(v,ie);const Me=s.convert(v.format,v.colorSpace),I=s.convert(v.type);let se=w(v.internalFormat,Me,I,v.normalized,v.colorSpace,v.isVideoTexture);ht(ue,v);let Q;const me=v.mipmaps,ve=v.isVideoTexture!==!0,ye=Te.__version===void 0||oe===!0,Ve=xe.dataReady,et=b(v,ie);if(v.isDepthTexture)se=_(v.format===mi,v.type),ye&&(ve?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,Me,I,null));else if(v.isDataTexture)if(me.length>0){ve&&ye&&t.texStorage2D(i.TEXTURE_2D,et,se,me[0].width,me[0].height);for(let ge=0,Be=me.length;ge<Be;ge++)Q=me[ge],ve?Ve&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Q.width,Q.height,Me,I,Q.data):t.texImage2D(i.TEXTURE_2D,ge,se,Q.width,Q.height,0,Me,I,Q.data);v.generateMipmaps=!1}else ve?(ye&&t.texStorage2D(i.TEXTURE_2D,et,se,ie.width,ie.height),Ve&&Lt(v,ie,Me,I)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,Me,I,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ve&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,se,me[0].width,me[0].height,ie.depth);for(let ge=0,Be=me.length;ge<Be;ge++)if(Q=me[ge],v.format!==Hn)if(Me!==null)if(ve){if(Ve)if(v.layerUpdates.size>0){const Qe=nl(Q.width,Q.height,v.format,v.type);for(const Ee of v.layerUpdates){const mt=Q.data.subarray(Ee*Qe/Q.data.BYTES_PER_ELEMENT,(Ee+1)*Qe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ee,Q.width,Q.height,1,Me,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Q.width,Q.height,ie.depth,Me,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,se,Q.width,Q.height,ie.depth,0,Q.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Q.width,Q.height,ie.depth,Me,I,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,se,Q.width,Q.height,ie.depth,0,Me,I,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ve&&ye&&t.texStorage2D(i.TEXTURE_2D,et,se,me[0].width,me[0].height);for(let ge=0,Be=me.length;ge<Be;ge++)Q=me[ge],v.format!==Hn?Me!==null?ve?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Q.width,Q.height,Me,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,se,Q.width,Q.height,0,Q.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ve&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Q.width,Q.height,Me,I,Q.data):t.texImage2D(i.TEXTURE_2D,ge,se,Q.width,Q.height,0,Me,I,Q.data)}else if(v.isDataArrayTexture)if(ve){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,se,ie.width,ie.height,ie.depth),Ve)if(v.layerUpdates.size>0){const ge=nl(ie.width,ie.height,v.format,v.type);for(const Be of v.layerUpdates){const Qe=ie.data.subarray(Be*ge/ie.data.BYTES_PER_ELEMENT,(Be+1)*ge/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,ie.width,ie.height,1,Me,I,Qe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,I,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,Me,I,ie.data);else if(v.isData3DTexture)ve?(ye&&t.texStorage3D(i.TEXTURE_3D,et,se,ie.width,ie.height,ie.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,I,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,Me,I,ie.data);else if(v.isFramebufferTexture){if(ye)if(ve)t.texStorage2D(i.TEXTURE_2D,et,se,ie.width,ie.height);else{let ge=ie.width,Be=ie.height;for(let Qe=0;Qe<et;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,se,ge,Be,0,Me,I,null),ge>>=1,Be>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),ie.parentNode!==ge){ge.appendChild(ie),h.add(v),ge.onpaint=Be=>{const Qe=Be.changedElements;for(const Ee of h)Qe.includes(Ee.image)&&(Ee.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{const Qe=i.RGBA,Ee=i.RGBA,mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Ee,mt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(ve&&ye){const ge=Ye(me[0]);t.texStorage2D(i.TEXTURE_2D,et,se,ge.width,ge.height)}for(let ge=0,Be=me.length;ge<Be;ge++)Q=me[ge],ve?Ve&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Me,I,Q):t.texImage2D(i.TEXTURE_2D,ge,se,Me,I,Q);v.generateMipmaps=!1}else if(ve){if(ye){const ge=Ye(ie);t.texStorage2D(i.TEXTURE_2D,et,se,ge.width,ge.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,I,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,Me,I,ie);T(v)&&v.mipmapsAutoUpdate===!0&&E(ue),Te.__version=xe.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Nt(R,v,$){if(v.image.length!==6)return;const ue=pt(R,v),oe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);const xe=n.get(oe);if(oe.version!==xe.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);const Te=ut.getPrimaries(ut.workingColorSpace),ne=v.colorSpace===hi?null:ut.getPrimaries(v.colorSpace),ie=v.colorSpace===hi||Te===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const Me=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,se=[];for(let Ee=0;Ee<6;Ee++)!Me&&!I?se[Ee]=x(v.image[Ee],!0,r.maxCubemapSize):se[Ee]=I?v.image[Ee].image:v.image[Ee],se[Ee]=ke(v,se[Ee]);const Q=se[0],me=s.convert(v.format,v.colorSpace),ve=s.convert(v.type);let ye=w(v.internalFormat,me,ve,v.normalized,v.colorSpace);const Ve=v.isVideoTexture!==!0,et=xe.__version===void 0||ue===!0,ge=oe.dataReady;let Be=b(v,Q);ht(i.TEXTURE_CUBE_MAP,v);let Qe;if(v.isDepthTexture){if(ye=_(v.format===mi,v.type),et)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,Q.width,Q.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ye,Q.width,Q.height,0,me,ve,null)}else if(Me){Ve&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ye,Q.width,Q.height);for(let Ee=0;Ee<6;Ee++){Qe=se[Ee].mipmaps;for(let mt=0;mt<Qe.length;mt++){const Bt=Qe[mt];v.format!==Hn?me!==null?Ve?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,0,0,Bt.width,Bt.height,me,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,ye,Bt.width,Bt.height,0,Bt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,0,0,Bt.width,Bt.height,me,ve,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,ye,Bt.width,Bt.height,0,me,ve,Bt.data)}}}else{if(Qe=v.mipmaps,Ve&&et){Qe.length>0&&Be++;const Ee=Ye(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ye,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(I){Ve?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,se[Ee].width,se[Ee].height,me,ve,se[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ye,se[Ee].width,se[Ee].height,0,me,ve,se[Ee].data);for(let mt=0;mt<Qe.length;mt++){const Dn=Qe[mt].image[Ee].image;Ve?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,0,0,Dn.width,Dn.height,me,ve,Dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,ye,Dn.width,Dn.height,0,me,ve,Dn.data)}}else{Ve?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,me,ve,se[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ye,me,ve,se[Ee]);for(let mt=0;mt<Qe.length;mt++){const Bt=Qe[mt];Ve?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,0,0,me,ve,Bt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,ye,me,ve,Bt.image[Ee])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),xe.__version=oe.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function yt(R,v,$,ue,oe,xe){const Te=s.convert($.format,$.colorSpace),ne=s.convert($.type),ie=w($.internalFormat,Te,ne,$.normalized,$.colorSpace),Me=n.get(v),I=n.get($);if(I.__renderTarget=v,!Me.__hasExternalTextures){const se=Math.max(1,v.width>>xe),Q=Math.max(1,v.height>>xe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,xe,ie,se,Q,v.depth,0,Te,ne,null):t.texImage2D(oe,xe,ie,se,Q,0,Te,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,oe,I.__webglTexture,0,bt(v)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,oe,I.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(R,v,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){const ue=v.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,xe=_(v.stencilBuffer,oe),Te=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(v),xe,v.width,v.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(v),xe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,R)}else{const ue=v.textures;for(let oe=0;oe<ue.length;oe++){const xe=ue[oe],Te=s.convert(xe.format,xe.colorSpace),ne=s.convert(xe.type),ie=w(xe.internalFormat,Te,ne,xe.normalized,xe.colorSpace);Re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(v),ie,v.width,v.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(R,v,$){const ue=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(v.depthTexture);oe.__renderTarget=v;const xe=ue?v.depthTexture.image[0]:v.depthTexture.image;(!oe.__webglTexture||xe.width!==v.width||xe.height!==v.height)&&(xe.width=v.width,xe.height=v.height,v.depthTexture.needsUpdate=!0),ue?Pe(v.depthTexture,0):we(v.depthTexture,0);const Te=oe.__webglTexture,ne=bt(v),ie=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Me=v.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===_i)Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Te,0);else if(v.depthTexture.format===mi)Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(R){const v=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const ue=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ue){const oe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),v.__depthDisposeCallback=oe}v.__boundDepthTexture=ue}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if($)for(let ue=0;ue<6;ue++)Ot(v.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?Ot(v.__webglFramebuffer[0],R,0):Ot(v.__webglFramebuffer,R,0);else if($){v.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ue]),v.__webglDepthbuffer[ue]===void 0)v.__webglDepthbuffer[ue]=i.createRenderbuffer(),pn(v.__webglDepthbuffer[ue],R,!1);else{const oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),pn(v.__webglDepthbuffer,R,!1);else{const oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(R,v,$){const ue=n.get(R);v!==void 0&&yt(ue.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&rn(R)}function Tt(R){const v=R.texture,$=n.get(R),ue=n.get(v);R.addEventListener("dispose",W),F(R);const oe=R.textures,xe=R.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=v.version,a.memory.textures++),xe){$.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0){$.__webglFramebuffer[ne]=[];for(let ie=0;ie<v.mipmaps.length;ie++)$.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else $.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(v.mipmaps.length>0){$.__webglFramebuffer=[];for(let ne=0;ne<v.mipmaps.length;ne++)$.__webglFramebuffer[ne]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ne=0,ie=oe.length;ne<ie;ne++){const Me=n.get(oe[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Re(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){const ie=oe[ne];$.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ne]);const Me=s.convert(ie.format,ie.colorSpace),I=s.convert(ie.type),se=w(ie.internalFormat,Me,I,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),Q=bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,se,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,$.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),pn($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),ht(i.TEXTURE_CUBE_MAP,v);for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)yt($.__webglFramebuffer[ne][ie],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else yt($.__webglFramebuffer[ne],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ie=oe.length;ne<ie;ne++){const Me=oe[ne],I=n.get(Me);let se=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,I.__webglTexture),ht(se,Me),yt($.__webglFramebuffer,R,Me,i.COLOR_ATTACHMENT0+ne,se,0),T(Me)&&E(se)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ue.__webglTexture),ht(ne,v),v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)yt($.__webglFramebuffer[ie],R,v,i.COLOR_ATTACHMENT0,ne,ie);else yt($.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,ne,0);T(v)?E(ne):v.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&rn(R)}function N(R){const v=R.textures;for(let $=0,ue=v.length;$<ue;$++){const oe=v[$];if(T(oe)&&oe.mipmapsAutoUpdate===!0){const xe=P(R),Te=n.get(oe).__webglTexture;t.bindTexture(xe,Te),E(xe),t.unbindTexture()}}}const Qt=[];function vt(R){if(R.samples>0){if(Re(R)===!1){const v=R.textures,$=R.width,ue=R.height;let oe=i.COLOR_BUFFER_BIT;const xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(R),ne=v.length>1;if(ne)for(let Me=0;Me<v.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);const I=n.get(v[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,$,ue,0,0,$,ue,oe,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<v.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);const I=n.get(v[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function bt(R){return Math.min(r.maxSamples,R.samples)}function Re(R){const v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function It(R){const v=a.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function ke(R,v){const $=R.colorSpace,ue=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==bs&&$!==hi&&(ut.getTransfer($)===xt?(ue!==Hn||oe!==_n)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",$)),v}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=qe,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=Le,this.setTexture2D=we,this.setTexture2DArray=He,this.setTexture3D=$e,this.setTextureCube=Pe,this.rebindTextures=At,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Re,this.dispose=O}function lg(i,e){function t(n,r=hi){let s;const a=ut.getTransfer(r);if(n===_n)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===ql)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===jl)return i.RGB;if(n===Hn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===fo)return i.RGBA_INTEGER;if(n===ms||n===gs||n===_s||n===vs)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ta||n===wa||n===Ra)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Aa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Pa||n===La||n===Ia||n===Da||n===Ss||n===Ua)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ca||n===Pa)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===La)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return s.COMPRESSED_R11_EAC;if(n===Da)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ss)return s.COMPRESSED_RG11_EAC;if(n===Ua)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Na||n===ka||n===Fa||n===Oa||n===Ba||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===$a||n===Ka||n===qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Na)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ya)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Qa||n===Ms||n===eo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ms)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new fc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wi({vertexShader:cg,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xi(new Ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hg extends Ri{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",m=new ug,p={},x=t.getContextAttributes();let T=null,E=null;const P=[],w=[],_=new ot;let b=null,F=null;const L=new Sn;L.viewport=new Dt;const z=new Sn;z.viewport=new Dt;const W=[L,z],J=new bu;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let we=P[ae];return we===void 0&&(we=new Ys,P[ae]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ae){let we=P[ae];return we===void 0&&(we=new Ys,P[ae]=we),we.getGripSpace()},this.getHand=function(ae){let we=P[ae];return we===void 0&&(we=new Ys,P[ae]=we),we.getHandSpace()};function X(ae){const we=w.indexOf(ae.inputSource);if(we===-1)return;const He=P[we];He!==void 0&&(He.update(ae.inputSource,ae.frame,l||a),He.dispatchEvent({type:ae.type,data:ae.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",te);for(let ae=0;ae<P.length;ae++){const we=w[ae];we!==null&&(w[ae]=null,P[ae].disconnect(we))}C=null,O=null,m.reset();for(const ae in p)delete p[ae];if(e.setRenderTarget(T),f=null,d=null,h=null,r=null,E=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),F!==null){const ae=F.camera;ae.fov=F.fov,ae.zoom=F.zoom,ae.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,$e=null,Pe=null;x.depth&&(Pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=x.stencil?mi:_i,$e=x.stencil?Yi:Vn);const Ze={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Gn(d.textureWidth,d.textureHeight,{format:Hn,type:_n,depthTexture:new Zi(d.textureWidth,d.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const He={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,He),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Gn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(ae){for(let we=0;we<ae.removed.length;we++){const He=ae.removed[we],$e=w.indexOf(He);$e>=0&&(w[$e]=null,P[$e].disconnect(He))}for(let we=0;we<ae.added.length;we++){const He=ae.added[we];let $e=w.indexOf(He);if($e===-1){for(let Ze=0;Ze<P.length;Ze++)if(Ze>=w.length){w.push(He),$e=Ze;break}else if(w[Ze]===null){w[Ze]=He,$e=Ze;break}if($e===-1)break}const Pe=P[$e];Pe&&Pe.connect(He)}}function H(ae,we){we===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(we.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let we=ae.near,He=ae.far;m.texture!==null&&(m.depthNear>0&&(we=m.depthNear),m.depthFar>0&&(He=m.depthFar)),J.near=z.near=L.near=we,J.far=z.far=L.far=He,(C!==J.near||O!==J.far)&&(r.updateRenderState({depthNear:J.near,depthFar:J.far}),C=J.near,O=J.far),J.layers.mask=ae.layers.mask|6,L.layers.mask=J.layers.mask&-5,z.layers.mask=J.layers.mask&-3;const $e=ae.parent,Pe=J.cameras;H(J,$e);for(let Ze=0;Ze<Pe.length;Ze++)H(Pe[Ze],$e);J.projectionMatrix.copy(L.projectionMatrix),J.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&ae.isPerspectiveCamera&&(F={camera:ae,fov:ae.fov,zoom:ae.zoom}),re(ae,J,$e)};function re(ae,we,He){He===null?ae.matrix.copy(we.matrixWorld):(ae.matrix.copy(He.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(we.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(we.projectionMatrix),ae.projectionMatrixInverse.copy(we.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=no*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ae){c=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function(ae){return p[ae]};let le=null;function Le(ae,we){if(u=we.getViewerPose(l||a),g=we,u!==null){const He=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let $e=!1;He.length!==J.cameras.length&&(J.cameras.length=0,$e=!0);for(let Xe=0;Xe<He.length;Xe++){const ht=He[Xe];let pt=null;if(f!==null)pt=f.getViewport(ht);else{const Lt=h.getViewSubImage(d,ht);pt=Lt.viewport,Xe===0&&(e.setRenderTargetTextures(E,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(E))}let nt=W[Xe];nt===void 0&&(nt=new Sn,nt.layers.enable(Xe),nt.viewport=new Dt,W[Xe]=nt),nt.matrix.fromArray(ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(pt.x,pt.y,pt.width,pt.height),Xe===0&&(J.matrix.copy(nt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),$e===!0&&J.cameras.push(nt)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const Xe=h.getDepthInformation(He[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,r.renderState)}if(Pe&&Pe.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<He.length;Xe++){const ht=He[Xe].camera;if(ht){let pt=p[ht];pt||(pt=new fc,p[ht]=pt);const nt=h.getCameraImage(ht);pt.sourceTexture=nt}}}}for(let He=0;He<P.length;He++){const $e=w[He],Pe=P[He];$e!==null&&Pe!==void 0&&Pe.update($e,we,l||a)}le&&le(ae,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),g=null}const qe=new _c;qe.setAnimationLoop(Le),this.setAnimationLoop=function(ae){le=ae},this.dispose=function(){}}}const fg=new Pt,wc=new je;wc.set(-1,0,0,0,1,0,0,0,1);function pg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,T,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),M(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),T=x.envMap,E=x.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wc),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function mg(i,e,t,n){let r={},s={};function a(x,T){const E=T.program;n.uniformBlockBinding(x,E,r[x.id])}function o(x,T){let E=r[x.id];E===void 0&&(g(x),E=c(x),r[x.id]=E,x.addEventListener("dispose",m));const P=T.program;n.updateUBOMapping(x,P);const w=e.render.frame;s[x.id]!==w&&(l(x),s[x.id]=w)}function c(x){const T=i.createBuffer(),E=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(x){const T=r[x.id],E=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=E.length;w<_;w++){const b=E[w];if(Array.isArray(b))for(let F=0,L=b.length;F<L;F++)u(b[F],w,F,P);else u(b,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,T,E,P){if(d(x,T,E,P)===!0){const w=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let F=0;F<_.length;F++){const L=_[F],z=M(L,!0);h(L,x.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function h(x,T,E){typeof x=="number"||typeof x=="boolean"?T[E]=x:x.isMatrix3?(T[E]=x.elements[0],T[E+1]=x.elements[1],T[E+2]=x.elements[2],T[E+3]=0,T[E+4]=x.elements[3],T[E+5]=x.elements[4],T[E+6]=x.elements[5],T[E+7]=0,T[E+8]=x.elements[6],T[E+9]=x.elements[7],T[E+10]=x.elements[8],T[E+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-E),E):x.toArray(T,E)}function d(x,T,E,P){const w=x.value,_=T+"_"+E;if(Array.isArray(w)){P[_]===void 0&&(P[_]=[]);const b=P[_];let F=!1;for(let L=0;L<w.length;L++)f(w[L],b,L)===!0&&(F=!0);return F}return f(w,P,_)}function f(x,T,E){if(T[E]===void 0)return typeof x=="number"||typeof x=="boolean"?T[E]=x:ArrayBuffer.isView(x)?T[E]=x.slice():T[E]=x.clone(),!0;{const P=T[E];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return T[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function g(x){const T=x.uniforms;let E=0;const P=16;for(let _=0,b=T.length;_<b;_++){const F=Array.isArray(T[_])?T[_]:[T[_]];for(let L=0,z=F.length;L<z;L++){const W=F[L],J=Array.isArray(W.value)?W.value:[W.value],C=Array.isArray(T[_])||Array.isArray(W.value);let O=E;for(let k=0,te=J.length;k<te;k++){const H=J[k],re=M(H,C),le=E%P,Le=le%re.boundary,qe=le+Le;E+=Le,qe!==0&&P-qe<re.storage&&(E+=P-qe),k===0&&(O=E),E+=re.storage}const X=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new X((E-O)/Float32Array.BYTES_PER_ELEMENT),W.__offset=O}}const w=E%P;return w>0&&(E+=P-w),x.__size=E,x.__cache={},this}function M(x,T){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(x){const T=x.target;T.removeEventListener("dispose",m),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(const x in r)i.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:p}}const gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function _g(){return On===null&&(On=new au(gg,16,16,Ti,Wn),On.name="DFG_LUT",On.minFilter=hn,On.magFilter=hn,On.wrapS=ti,On.wrapT=ti,On.generateMipmaps=!1,On.needsUpdate=!0),On}class vg{constructor(e={}){const{canvas:t=Ld(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const M=f,m=new Set([fo,ho,uo]),p=new Set([_n,Vn,Ar,Yi,lo,co]),x=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let P=null,w=null;const _=[],b=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let z=!1,W=null,J=null,C=null,O=null;this._outputColorSpace=yn;let X=0,k=0,te=null,H=-1,re=null;const le=new Dt,Le=new Dt;let qe=null;const ae=new lt(0);let we=0,He=t.width,$e=t.height,Pe=1,Ze=null,Ut=null;const Xe=new Dt(0,0,He,$e),ht=new Dt(0,0,He,$e);let pt=!1;const nt=new wr,Lt=new go;let Ft=!1,Nt=!1;const yt=new Pt,pn=new Z,Ot=new Dt,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Tt(){return te===null?Pe:1}let N=n;function Qt(y,U){return t.getContext(y,U)}let vt,bt,Re,It,ke,Ye,R,v,$,ue,oe,xe,Te,ne,ie,Me,I,se,Q,me,ve,ye,Ve;try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ao}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),N===null){const U="webgl2";if(N=Qt(U,y),N===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(y){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),_t("WebGLRenderer: "+y.message),y}function et(){vt=new Sp(N),vt.init(),ve=new lg(N,vt),bt=new dp(N,vt,e,ve),Re=new ag(N,vt),bt.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),J=N.createFramebuffer(),C=N.createFramebuffer(),O=N.createFramebuffer(),It=new Ep(N),ke=new $m,Ye=new og(N,vt,Re,ke,bt,ve,It),R=new yp(L),v=new Au(N),ye=new lp(N,v),$=new Mp(N,v,It,ye),ue=new Tp(N,$,v,ye,It),se=new Ap(N,bt,Ye),ie=new up(ke),oe=new Xm(L,R,vt,bt,ye,ie),xe=new pg(L,ke),Te=new qm,ne=new eg(vt),I=new op(L,R,Re,ue,g,c),Me=new sg(L,ue,bt),Ve=new mg(N,It,bt,Re),Q=new cp(N,vt,It),me=new bp(N,vt,It),It.programs=oe.programs,L.capabilities=bt,L.extensions=vt,L.properties=ke,L.renderLists=Te,L.shadowMap=Me,L.state=Re,L.info=It}M!==_n&&(F=new Rp(M,t.width,t.height,o,r,s));const ge=new hg(L,N);this.xr=ge,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const y=vt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=vt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(y){y!==void 0&&(Pe=y,this.setSize(He,$e,!1))},this.getSize=function(y){return y.set(He,$e)},this.setSize=function(y,U,Y=!0){if(ge.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}He=y,$e=U,t.width=Math.floor(y*Pe),t.height=Math.floor(U*Pe),Y===!0&&(t.style.width=y+"px",t.style.height=U+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(He*Pe,$e*Pe).floor()},this.setDrawingBufferSize=function(y,U,Y){He=y,$e=U,Pe=Y,t.width=Math.floor(y*Y),t.height=Math.floor(U*Y),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(M===_n){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(le)},this.getViewport=function(y){return y.copy(Xe)},this.setViewport=function(y,U,Y,V){y.isVector4?Xe.set(y.x,y.y,y.z,y.w):Xe.set(y,U,Y,V),Re.viewport(le.copy(Xe).multiplyScalar(Tt()).round())},this.getScissor=function(y){return y.copy(ht)},this.setScissor=function(y,U,Y,V){y.isVector4?ht.set(y.x,y.y,y.z,y.w):ht.set(y,U,Y,V),Re.scissor(Le.copy(ht).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(y){Re.setScissorTest(pt=y)},this.setOpaqueSort=function(y){Ze=y},this.setTransparentSort=function(y){Ut=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Y=!0){let V=0;if(y){let K=!1;if(te!==null){const Ae=te.texture.format;K=m.has(Ae)}if(K){const Ae=te.texture.type,Fe=p.has(Ae),be=I.getClearColor(),Se=I.getClearAlpha(),Oe=be.r,Ke=be.g,tt=be.b;Fe?(x[0]=Oe,x[1]=Ke,x[2]=tt,x[3]=Se,N.clearBufferuiv(N.COLOR,0,x)):(T[0]=Oe,T[1]=Ke,T[2]=tt,T[3]=Se,N.clearBufferiv(N.COLOR,0,T))}else V|=N.COLOR_BUFFER_BIT}U&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),W=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),I.dispose(),Te.dispose(),ne.dispose(),Ye.dispose(),ke.dispose(),R.dispose(),ue.dispose(),$.dispose(),ye.dispose(),Ve.dispose(),oe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Dr),ge.removeEventListener("sessionend",Ur),Kn.stop()};function Be(y){y.preventDefault(),Do("WebGLRenderer: Context Lost."),z=!0}function Qe(){Do("WebGLRenderer: Context Restored."),z=!1;const y=It.autoReset,U=Me.enabled,Y=Me.autoUpdate,V=Me.needsUpdate,K=Me.type;et(),It.autoReset=y,Me.enabled=U,Me.autoUpdate=Y,Me.needsUpdate=V,Me.type=K}function Ee(y){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function mt(y){const U=y.target;U.removeEventListener("dispose",mt),Bt(U)}function Bt(y){Dn(y),ke.remove(y)}function Dn(y){const U=ke.get(y).programs;U!==void 0&&(U.forEach(function(Y){oe.releaseProgram(Y)}),y.isShaderMaterial&&oe.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Y,V,K,Ae){U===null&&(U=rn);const Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,be=Nn(y,U,Y,V,K);Re.setMaterial(V,Fe);let Se=Y.index,Oe=1;if(V.wireframe===!0){if(Se=$.getWireframeAttribute(Y),Se===void 0)return;Oe=2}const Ke=Y.drawRange,tt=Y.attributes.position;let ze=Ke.start*Oe,it=(Ke.start+Ke.count)*Oe;Ae!==null&&(ze=Math.max(ze,Ae.start*Oe),it=Math.min(it,(Ae.start+Ae.count)*Oe)),Se!==null?(ze=Math.max(ze,0),it=Math.min(it,Se.count)):tt!=null&&(ze=Math.max(ze,0),it=Math.min(it,tt.count));const wt=it-ze;if(wt<0||wt===1/0)return;ye.setup(K,V,be,Y,Se);let St,gt=Q;if(Se!==null&&(St=v.get(Se),gt=me,gt.setIndex(St)),K.isMesh)V.wireframe===!0?(Re.setLineWidth(V.wireframeLinewidth*Tt()),gt.setMode(N.LINES)):gt.setMode(N.TRIANGLES);else if(K.isLine){let Kt=V.linewidth;Kt===void 0&&(Kt=1),Re.setLineWidth(Kt*Tt()),K.isLineSegments?gt.setMode(N.LINES):K.isLineLoop?gt.setMode(N.LINE_LOOP):gt.setMode(N.LINE_STRIP)}else K.isPoints?gt.setMode(N.POINTS):K.isSprite&&gt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))gt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Kt=K._multiDrawStarts,Ie=K._multiDrawCounts,Vt=K._multiDrawCount,ft=Se?v.get(Se).bytesPerElement:1,kn=ke.get(V).currentProgram.getUniforms();for(let qt=0;qt<Vt;qt++)kn.setValue(N,"_gl_DrawID",qt),gt.render(Kt[qt]/ft,Ie[qt])}else if(K.isInstancedMesh)gt.renderInstances(ze,wt,K.count);else if(Y.isInstancedBufferGeometry){const Kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,Kt);gt.renderInstances(ze,wt,Ie)}else gt.render(ze,wt)};function bn(y,U,Y,V){W!==null&&y.isNodeMaterial&&W.setObject(V,y),Ft===!0&&ie.setState(y,Y,!1),y.transparent===!0&&y.side===ei&&y.forceSinglePass===!1?(y.side=fn,y.needsUpdate=!0,Un(y,U,V),y.side=Ai,y.needsUpdate=!0,Un(y,U,V),y.side=ei):Un(y,U,V)}this.compile=function(y,U,Y=null){Y===null&&(Y=y),W!==null&&W.renderStart(y,U,Y),w=ne.get(Y),w.init(U),b.push(w),Y.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),y!==Y&&y.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),Nt=this.localClippingEnabled,Ft=ie.init(this.clippingPlanes,Nt),Ft===!0&&ie.setGlobalState(this.clippingPlanes,U),W!==null&&Me.render(w.state.shadowsArray,Y,U);const V=new Set;return y.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ae=K.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){const be=Ae[Fe];bn(be,Y,U,K),V.add(be)}else bn(Ae,Y,U,K),V.add(Ae)}),w=b.pop(),W!==null&&W.renderEnd(),V},this.compileAsync=function(y,U,Y=null){const V=this.compile(y,U,Y);return new Promise(K=>{function Ae(){if(V.forEach(function(Fe){const Se=ke.get(Fe).currentProgram;(Se===void 0||Se.isReady())&&V.delete(Fe)}),V.size===0){K(y);return}setTimeout(Ae,10)}vt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let $n=null;function Ds(y){$n&&$n(y)}function Dr(){Kn.stop()}function Ur(){Kn.start()}const Kn=new _c;Kn.setAnimationLoop(Ds),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(y){$n=y,ge.setAnimationLoop(y),y===null?Kn.stop():Kn.start()},ge.addEventListener("sessionstart",Dr),ge.addEventListener("sessionend",Ur),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;W!==null&&W.renderStart(y,U);const Y=ge.enabled===!0&&ge.isPresenting===!0,V=F!==null&&(te===null||Y)&&F.begin(L,te);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(U),U=ge.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,U,te),w=ne.get(y,b.length),w.init(U),w.state.textureUnits=Ye.getTextureUnits(),b.push(w),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Lt.setFromArrayCamera(U):nt.setFromProjectionMatrix(yt,In,U.reversedDepth),Nt=this.localClippingEnabled,Ft=ie.init(this.clippingPlanes,Nt),P=Te.get(y,_.length),P.init(),_.push(P),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){const Fe=L.xr.getDepthSensingMesh();Fe!==null&&tr(Fe,U,-1/0,L.sortObjects)}tr(y,U,0,L.sortObjects),P.finish(),W!==null&&W.updateLights(w.state.lightsArray),L.sortObjects===!0&&P.sort(Ze,Ut),At=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,At&&I.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&ie.beginShadows();const K=w.state.shadowsArray;if(Me.render(K,y,U),Ft===!0&&ie.endShadows(),(V&&F.hasRenderPass())===!1){const Fe=P.opaque,be=P.transmissive;if(w.setupLights(),U.isArrayCamera){const Se=U.cameras;if(be.length>0)for(let Oe=0,Ke=Se.length;Oe<Ke;Oe++){const tt=Se[Oe];ri(Fe,be,y,tt)}At&&I.render(y);for(let Oe=0,Ke=Se.length;Oe<Ke;Oe++){const tt=Se[Oe];Nr(P,y,tt,tt.viewport)}}else be.length>0&&ri(Fe,be,y,U),At&&I.render(y),Nr(P,y,U)}te!==null&&k===0&&(Ye.updateMultisampleRenderTarget(te),Ye.updateRenderTargetMipmap(te)),V&&F.end(L),y.isScene===!0&&y.onAfterRender(L,y,U),ye.resetDefaultState(),H=-1,re=null,b.pop(),b.length>0?(w=b[b.length-1],Ye.setTextureUnits(w.state.textureUnits),Ft===!0&&ie.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,W!==null&&W.renderEnd()};function tr(y,U,Y,V){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){const Fe=U.isArrayCamera?Lt:nt;if(!y.frustumCulled||y.intersectsFrustum(Fe)){V&&Ot.setFromMatrixPosition(y.matrixWorld).applyMatrix4(yt);const be=ue.update(y),Se=y.material;Se.visible&&P.push(y,be,Se,Y,Ot.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){const Fe=U.isArrayCamera?Lt:nt;if(!y.frustumCulled||y.intersectsFrustum(Fe)){const be=ue.update(y),Se=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ot.copy(y.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ot.copy(be.boundingSphere.center)),Ot.applyMatrix4(y.matrixWorld).applyMatrix4(yt)),Array.isArray(Se)){const Oe=be.groups;for(let Ke=0,tt=Oe.length;Ke<tt;Ke++){const ze=Oe[Ke],it=Se[ze.materialIndex];it&&it.visible&&P.push(y,be,it,Y,Ot.z,ze,U)}}else Se.visible&&P.push(y,be,Se,Y,Ot.z,null,U)}}}const Ae=y.children;for(let Fe=0,be=Ae.length;Fe<be;Fe++)tr(Ae[Fe],U,Y,V)}function Nr(y,U,Y,V){const{opaque:K,transmissive:Ae,transparent:Fe}=y;w.setupLightsView(Y),Ft===!0&&ie.setGlobalState(L.clippingPlanes,Y),V&&Re.viewport(le.copy(V)),K.length>0&&Ci(K,U,Y),Ae.length>0&&Ci(Ae,U,Y),Fe.length>0&&Ci(Fe,U,Y),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ri(y,U,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){const ze=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Gn(1,1,{generateMipmaps:!0,type:ze?Wn:_n,minFilter:pi,samples:Math.max(4,bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Ae=w.state.transmissionRenderTarget[V.id],Fe=V.viewport||le;Ae.setSize(Fe.z*L.transmissionResolutionScale,Fe.w*L.transmissionResolutionScale);const be=L.getRenderTarget(),Se=L.getActiveCubeFace(),Oe=L.getActiveMipmapLevel();L.setRenderTarget(Ae),L.getClearColor(ae),we=L.getClearAlpha(),we<1&&L.setClearColor(16777215,.5),L.clear(),At&&I.render(Y);const Ke=L.toneMapping;L.toneMapping=ni;const tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Ft===!0&&ie.setGlobalState(L.clippingPlanes,V),Ci(y,Y,V),Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let it=0,wt=U.length;it<wt;it++){const St=U[it],{object:gt,geometry:Kt,material:Ie,group:Vt}=St;if(Ie.side===ei&&gt.layers.test(V.layers)){const ft=Ie.side;Ie.side=fn,Ie.needsUpdate=!0,nr(gt,Y,V,Kt,Ie,Vt),Ie.side=ft,Ie.needsUpdate=!0,ze=!0}}ze===!0&&(Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae))}L.setRenderTarget(be,Se,Oe),L.setClearColor(ae,we),tt!==void 0&&(V.viewport=tt),L.toneMapping=Ke}function Ci(y,U,Y){const V=U.isScene===!0?U.overrideMaterial:null;for(let K=0,Ae=y.length;K<Ae;K++){const Fe=y[K],{object:be,geometry:Se,group:Oe}=Fe;let Ke=Fe.material;Ke.allowOverride===!0&&V!==null&&(Ke=V),be.layers.test(Y.layers)&&nr(be,U,Y,Se,Ke,Oe)}}function nr(y,U,Y,V,K,Ae){W!==null&&K.isNodeMaterial&&W.setObject(y,K),y.onBeforeRender(L,U,Y,V,K,Ae),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),K.onBeforeRender(L,U,Y,V,y,Ae),K.transparent===!0&&K.side===ei&&K.forceSinglePass===!1?(K.side=fn,K.needsUpdate=!0,L.renderBufferDirect(Y,U,V,K,y,Ae),K.side=Ai,K.needsUpdate=!0,L.renderBufferDirect(Y,U,V,K,y,Ae),K.side=ei):L.renderBufferDirect(Y,U,V,K,y,Ae),y.onAfterRender(L,U,Y,V,K,Ae)}function yi(y){let U=0;for(const Y of y)Y.texture!==null&&U++;return U}function Un(y,U,Y){U.isScene!==!0&&(U=rn);const V=ke.get(y),K=w.state.lights,Ae=w.state.shadowsArray,Fe=K.state.version,be=oe.getParameters(y,K.state,Ae,U,Y,w.state.lightProbeGridArray),Se=oe.getProgramCacheKey(be);let Oe=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;const Ke=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=R.get(y.envMap||V.environment,Ke),V.envMapRotation=V.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",mt),Oe=new Map,V.programs=Oe,V.programVariants=new Map);let tt=Oe.get(Se);if(tt!==void 0){if(V.currentProgram===tt&&V.lightsStateVersion===Fe)return sn(y,be),tt}else be.uniforms=oe.getUniforms(y),W!==null&&y.isNodeMaterial&&W.build(y,Y,be),y.onBeforeCompile(be,L),tt=oe.acquireProgram(be,Se),Oe.set(Se,tt),V.uniforms=be.uniforms;const ze=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ze.clippingPlanes=ie.uniform),sn(y,be),V.needsLights=kr(y),V.lightsStateVersion=Fe,V.needsLights&&(ze.ambientLightColor.value=K.state.ambient,ze.lightProbe.value=K.state.probe,ze.sunLights.value=K.state.sun,ze.sunLightShadows.value=K.state.sunShadow,ze.directionalLights.value=K.state.directional,ze.directionalLightShadows.value=K.state.directionalShadow,ze.spotLights.value=K.state.spot,ze.spotLightShadows.value=K.state.spotShadow,ze.rectAreaLights.value=K.state.rectArea,ze.ltc_1.value=K.state.rectAreaLTC1,ze.ltc_2.value=K.state.rectAreaLTC2,ze.pointLights.value=K.state.point,ze.pointLightShadows.value=K.state.pointShadow,ze.hemisphereLights.value=K.state.hemi,ze.sunShadowMatrix.value=K.state.sunShadowMatrix,ze.sunShadowCascade.value=K.state.sunShadowCascade,ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ze.spotLightMatrix.value=K.state.spotLightMatrix,ze.spotLightMap.value=K.state.spotLightMap,ze.pointShadowMatrix.value=K.state.pointShadowMatrix),V.numLightProbeGrids=yi(w.state.lightProbeGridArray),V.currentProgram=tt,V.uniformsList=null,tt}function Pi(y,U,Y,V,K){const Ae=ke.get(y),Fe=Ae.currentProgram.id+","+V+","+K;let be=Ae.programVariants.get(Fe);return be===void 0?(be=Un(y,U,Y),Ae.programVariants.set(Fe,be)):(Ae.currentProgram=be,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=K),be}function dn(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=xs.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function sn(y,U){const Y=ke.get(y);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Nn(y,U,Y,V,K){U.isScene!==!0&&(U=rn),Ye.resetTextureUnits();const Ae=U.fog,Fe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,be=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ut.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=R.get(V.envMap||Fe,Se),Ke=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,tt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ze=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color;let St=ni;V.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(St=L.toneMapping);const gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Kt=gt!==void 0?gt.length:0,Ie=ke.get(V),Vt=w.state.lights;if(Ft===!0&&(Nt===!0||y!==re)){const Mt=y===re&&V.id===H;ie.setState(V,y,Mt)}let ft=!1,kn=!1;V.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Vt.state.version||K.isBatchedMesh&&Ie.batching===!1||!K.isBatchedMesh&&Ie.batching===!0||K.isBatchedMesh&&Ie.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ie.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ie.instancing===!1||!K.isInstancedMesh&&Ie.instancing===!0||K.isSkinnedMesh&&Ie.skinning===!1||!K.isSkinnedMesh&&Ie.skinning===!0||K.isInstancedMesh&&Ie.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ie.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ie.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ie.instancingMorph===!1&&K.morphTexture!==null||Ie.envMap!==Oe||V.fog===!0&&Ie.fog!==Ae||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ie.numPlanes||Ie.numIntersection!==ie.numIntersection)||Ie.vertexAlphas!==Ke||Ie.vertexTangents!==tt||Ie.morphTargets!==ze||Ie.morphNormals!==it||Ie.morphColors!==wt||Ie.morphTargetsCount!==Kt||Ie.numLightProbeGrids!==yi(w.state.lightProbeGridArray)?ft=!0:(Ie.outputColorSpace!==be||Ie.toneMapping!==St)&&(kn=!0):(ft=!0,Ie.__version=V.version);let qt=Ie.currentProgram;(ft===!0||kn===!0)&&(qt=kn===!0?Pi(V,U,K,be,St):Un(V,U,K),W&&V.isNodeMaterial&&W.onUpdateProgram(V,qt,Ie));let Li=!1,en=!1,un=!1;const dt=qt.getUniforms(),Et=Ie.uniforms;if(Re.useProgram(qt.program)&&(Li=!0,en=!0,un=!0),V.id!==H&&(H=V.id,en=!0),Li||re!==y){Re.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),dt.setValue(N,"projectionMatrix",y.projectionMatrix),dt.setValue(N,"viewMatrix",y.matrixWorldInverse);const kt=dt.map.cameraPosition;kt!==void 0&&kt.setValue(N,pn.setFromMatrixPosition(y.matrixWorld)),bt.logarithmicDepthBuffer&&dt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),re!==y&&(re=y,en=!0,un=!0)}if(Ie.needsLights&&(Vt.state.sunShadowMap.length>0&&dt.setValue(N,"sunShadowMap",Vt.state.sunShadowMap,Ye),Vt.state.directionalShadowMap.length>0&&dt.setValue(N,"directionalShadowMap",Vt.state.directionalShadowMap,Ye),Vt.state.spotShadowMap.length>0&&dt.setValue(N,"spotShadowMap",Vt.state.spotShadowMap,Ye),Vt.state.pointShadowMap.length>0&&dt.setValue(N,"pointShadowMap",Vt.state.pointShadowMap,Ye)),K.isSkinnedMesh){dt.setOptional(N,K,"bindMatrix"),dt.setOptional(N,K,"bindMatrixInverse");const Mt=K.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),dt.setValue(N,"boneTexture",Mt.boneTexture,Ye))}K.isBatchedMesh&&(dt.setOptional(N,K,"batchingTexture"),dt.setValue(N,"batchingTexture",K._matricesTexture,Ye),dt.setOptional(N,K,"batchingIdTexture"),dt.setValue(N,"batchingIdTexture",K._indirectTexture,Ye),dt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&dt.setValue(N,"batchingColorTexture",K._colorsTexture,Ye));const zt=Y.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&se.update(K,Y,qt),(en||Ie.receiveShadow!==K.receiveShadow)&&(Ie.receiveShadow=K.receiveShadow,dt.setValue(N,"receiveShadow",K.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Et.envMapIntensity.value=U.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=_g()),en){if(dt.setValue(N,"toneMappingExposure",L.toneMappingExposure),Ie.needsLights&&ir(Et,un),Ae&&V.fog===!0&&xe.refreshFogUniforms(Et,Ae),xe.refreshMaterialUniforms(Et,V,Pe,$e,w.state.transmissionRenderTarget[y.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Mt=E;let kt=0;for(const En of w.state.lightProbeGridArray)En.texture!==null&&(Mt.textures[kt]=En.texture,Mt.min[kt]=En.boundingBox.min,Mt.max[kt]=En.boundingBox.max,Mt.resolution[kt]=En.resolution,kt++);for(const En in Mt)Mt[En].length=kt;Et.probesSH.value=Mt.textures,Et.probesMin.value=Mt.min,Et.probesMax.value=Mt.max,Et.probesResolution.value=Mt.resolution}xs.upload(N,dn(Ie),Et,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xs.upload(N,dn(Ie),Et,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(N,"center",K.center),dt.setValue(N,"modelViewMatrix",K.modelViewMatrix),dt.setValue(N,"normalMatrix",K.normalMatrix),dt.setValue(N,"modelMatrix",K.matrixWorld),V.uniformsGroups!==void 0){const Mt=V.uniformsGroups;for(let kt=0,En=Mt.length;kt<En;kt++){const S=Mt[kt];Ve.update(S,qt),Ve.bind(S,qt)}}return qt}function ir(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function kr(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(y,U,Y){const V=ke.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ke.get(y.texture).__webglTexture=U,ke.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){const Y=ke.get(y);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Y=0){te=y,X=U,k=Y;let V=null,K=!1,Ae=!1;if(y){const be=ke.get(y);if(be.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),le.copy(y.viewport),Le.copy(y.scissor),qe=y.scissorTest,Re.viewport(le),Re.scissor(Le),Re.setScissorTest(qe),H=-1;return}else if(be.__webglFramebuffer===void 0)Ye.setupRenderTarget(y);else if(be.__hasExternalTextures)Ye.rebindTextures(y,ke.get(y.texture).__webglTexture,ke.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ke=y.depthTexture;if(be.__boundDepthTexture!==Ke){if(Ke!==null&&ke.has(Ke)&&(y.width!==Ke.image.width||y.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(y)}}const Se=y.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(Ae=!0);const Oe=ke.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?V=Oe[U][Y]:V=Oe[U],K=!0):y.samples>0&&Ye.useMultisampledRTT(y)===!1?V=ke.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[Y]:V=Oe,le.copy(y.viewport),Le.copy(y.scissor),qe=y.scissorTest}else le.copy(Xe).multiplyScalar(Pe).floor(),Le.copy(ht).multiplyScalar(Pe).floor(),qe=pt;if(Y!==0&&(V=J),Re.bindFramebuffer(N.FRAMEBUFFER,V)&&Re.drawBuffers(y,V),Re.viewport(le),Re.scissor(Le),Re.setScissorTest(qe),K){const be=ke.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Y)}else if(Ae){const be=U;for(let Se=0;Se<y.textures.length;Se++){const Oe=ke.get(y.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Oe.__webglTexture,Y,be)}}else if(y!==null&&Y!==0){const be=ke.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,Y)}H=-1};function rr(y){const U=ke.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=bt.textureFormatReadable(y.format),U.__typeReadable=bt.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Y,V,K,Ae,Fe,be=0){if(!(y&&y.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ke.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(Se=Se[Fe],Array.isArray(Se)&&(Se=Se[0])),Se){Re.bindFramebuffer(N.FRAMEBUFFER,Se);try{const Oe=y.textures[be],Ke=Oe.format,tt=Oe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);const ze=rr(Oe);if(ze.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-V&&Y>=0&&Y<=y.height-K&&N.readPixels(U,Y,V,K,ve.convert(Ke),ve.convert(tt),Ae)}finally{const Oe=te!==null?ke.get(te).__webglFramebuffer:null;Re.bindFramebuffer(N.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,U,Y,V,K,Ae,Fe,be=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ke.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(Se=Se[Fe],Array.isArray(Se)&&(Se=Se[0])),Se)if(U>=0&&U<=y.width-V&&Y>=0&&Y<=y.height-K){Re.bindFramebuffer(N.FRAMEBUFFER,Se);const Oe=y.textures[be],Ke=Oe.format,tt=Oe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);const ze=rr(Oe);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.bufferData(N.PIXEL_PACK_BUFFER,Ae.byteLength,N.STREAM_READ),N.readPixels(U,Y,V,K,ve.convert(Ke),ve.convert(tt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const wt=te!==null?ke.get(te).__webglFramebuffer:null;Re.bindFramebuffer(N.FRAMEBUFFER,wt);const St=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Id(N,St,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ae),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(it),N.deleteSync(St),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Y=0){const V=Math.pow(2,-Y),K=Math.floor(y.image.width*V),Ae=Math.floor(y.image.height*V),Fe=U!==null?U.x:0,be=U!==null?U.y:0;Ye.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Fe,be,K,Ae),Re.unbindTexture()},this.copyTextureToTexture=function(y,U,Y=null,V=null,K=0,Ae=0){let Fe,be,Se,Oe,Ke,tt,ze,it,wt;const St=y.isCompressedTexture?y.mipmaps[Ae]:y.image;if(Y!==null)Fe=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Se=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,Ke=Y.min.y,tt=Y.isBox3?Y.min.z:0;else{const dt=Math.pow(2,-K);Fe=Math.floor(St.width*dt),be=Math.floor(St.height*dt),y.isDataArrayTexture?Se=St.depth:y.isData3DTexture?Se=Math.floor(St.depth*dt):Se=1,Oe=0,Ke=0,tt=0}V!==null?(ze=V.x,it=V.y,wt=V.z):(ze=0,it=0,wt=0);const gt=ve.convert(U.format),Kt=ve.convert(U.type);let Ie;U.isData3DTexture?(Ye.setTexture3D(U,0),Ie=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),Ie=N.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),Ie=N.TEXTURE_2D),Re.activeTexture(N.TEXTURE0),Re.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),Re.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Re.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const Vt=Re.getParameter(N.UNPACK_ROW_LENGTH),ft=Re.getParameter(N.UNPACK_IMAGE_HEIGHT),kn=Re.getParameter(N.UNPACK_SKIP_PIXELS),qt=Re.getParameter(N.UNPACK_SKIP_ROWS),Li=Re.getParameter(N.UNPACK_SKIP_IMAGES);Re.pixelStorei(N.UNPACK_ROW_LENGTH,St.width),Re.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St.height),Re.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),Re.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),Re.pixelStorei(N.UNPACK_SKIP_IMAGES,tt);const en=y.isDataArrayTexture||y.isData3DTexture,un=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const dt=ke.get(y),Et=ke.get(U),zt=ke.get(dt.__renderTarget),Mt=ke.get(Et.__renderTarget);Re.bindFramebuffer(N.READ_FRAMEBUFFER,zt.__webglFramebuffer),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let kt=0;kt<Se;kt++)en&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(y).__webglTexture,K,tt+kt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,Ae,wt+kt)),N.blitFramebuffer(Oe,Ke,Oe+Fe,Ke+be,ze,it,ze+Fe,it+be,N.DEPTH_BUFFER_BIT,N.NEAREST);Re.bindFramebuffer(N.READ_FRAMEBUFFER,null),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||y.isRenderTargetTexture||ke.has(y)){const dt=ke.get(y),Et=ke.get(U);Re.bindFramebuffer(N.READ_FRAMEBUFFER,C),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let zt=0;zt<Se;zt++)en?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dt.__webglTexture,K,tt+zt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,K),un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.__webglTexture,Ae,wt+zt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Et.__webglTexture,Ae),K!==0?N.blitFramebuffer(Oe,Ke,Oe+Fe,Ke+be,ze,it,ze+Fe,it+be,N.COLOR_BUFFER_BIT,N.NEAREST):un?N.copyTexSubImage3D(Ie,Ae,ze,it,wt+zt,Oe,Ke,Fe,be):N.copyTexSubImage2D(Ie,Ae,ze,it,Oe,Ke,Fe,be);Re.bindFramebuffer(N.READ_FRAMEBUFFER,null),Re.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else un?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Ie,Ae,ze,it,wt,Fe,be,Se,gt,Kt,St.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ie,Ae,ze,it,wt,Fe,be,Se,gt,St.data):N.texSubImage3D(Ie,Ae,ze,it,wt,Fe,be,Se,gt,Kt,St):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ae,ze,it,Fe,be,gt,Kt,St.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ae,ze,it,St.width,St.height,gt,St.data):N.texSubImage2D(N.TEXTURE_2D,Ae,ze,it,Fe,be,gt,Kt,St);Re.pixelStorei(N.UNPACK_ROW_LENGTH,Vt),Re.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),Re.pixelStorei(N.UNPACK_SKIP_PIXELS,kn),Re.pixelStorei(N.UNPACK_SKIP_ROWS,qt),Re.pixelStorei(N.UNPACK_SKIP_IMAGES,Li),Ae===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Ie),Re.unbindTexture()},this.initRenderTarget=function(y){ke.get(y).__webglFramebuffer===void 0&&Ye.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ye.setTextureCube(y,0):y.isData3DTexture?Ye.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ye.setTexture2DArray(y,0):Ye.setTexture2D(y,0),Re.unbindTexture()},this.resetState=function(){X=0,k=0,te=null,Re.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}class xg{constructor(e){De(this,"container");De(this,"scene",null);De(this,"camera",null);De(this,"renderer",null);De(this,"animFrameId",null);De(this,"particles",null);De(this,"hologramMesh",null);De(this,"isVisible",!1);De(this,"playbackSpeed",1);De(this,"isPaused",!1);this.container=e}init(){const e=this.container.clientWidth||400,t=this.container.clientHeight||300;this.scene=new Jd,this.camera=new Sn(45,e/t,.1,100),this.camera.position.set(0,0,5),this.renderer=new vg({alpha:!0,antialias:!0}),this.renderer.setSize(e,t),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.container.innerHTML="",this.container.appendChild(this.renderer.domElement);const n=new Mu(16772829,.6);this.scene.add(n);const r=new yu(13938487,2.5,10);r.position.set(2,3,4),this.scene.add(r),this.createDreamParticles(),this.createHologramGeometry(),this.startLoop()}createDreamParticles(){if(!this.scene)return;const e=350,t=new Xn,n=new Float32Array(e*3);for(let s=0;s<e*3;s+=3)n[s]=(Math.random()-.5)*8,n[s+1]=(Math.random()-.5)*6,n[s+2]=(Math.random()-.5)*6;t.setAttribute("position",new gi(n,3));const r=new dc({color:13938487,size:.055,transparent:!0,opacity:.75,blending:ma});this.particles=new lu(t,r),this.scene.add(this.particles)}createHologramGeometry(){if(!this.scene)return;const e=new vo(1.2,2),t=new mu({color:3718648,emissive:993866,roughness:.1,metalness:.15,transmission:.85,ior:1.52,wireframe:!0});this.hologramMesh=new xi(e,t),this.scene.add(this.hologramMesh)}setVisible(e){this.isVisible=e,this.container.style.display=e?"block":"none"}triggerPromptVisual(e){if(this.isVisible&&(console.log("[KrystDreamStage] Új álomkép lehívása prompt alapján:",e),this.hologramMesh)){const t=this.hologramMesh.material;e.toLowerCase().includes("vihar")||e.toLowerCase().includes("tiltott")?t.color.setHex(15680580):e.toLowerCase().includes("arany")||e.toLowerCase().includes("kincs")?t.color.setHex(16096779):t.color.setHex(3718648)}}startLoop(){const e=()=>{if(this.animFrameId=requestAnimationFrame(e),!(!this.isVisible||!this.renderer||!this.scene||!this.camera)){if(!this.isPaused){const t=this.playbackSpeed;this.particles&&(this.particles.rotation.y+=.0015*t),this.hologramMesh&&(this.hologramMesh.rotation.x+=.005*t,this.hologramMesh.rotation.y+=.008*t)}this.renderer.render(this.scene,this.camera)}};e()}setPlaybackSpeed(e){this.playbackSpeed=Math.max(.4,Math.min(e,2.5))}setPaused(e){this.isPaused=e}isAnimationPaused(){return this.isPaused}resize(){if(!this.renderer||!this.camera||!this.container)return;const e=this.container.clientWidth,t=this.container.clientHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}destroy(){this.animFrameId&&cancelAnimationFrame(this.animFrameId),this.renderer&&this.renderer.dispose()}}const Rt=[{id:"kryst_paideia_01",title:"A Tiltott Sziget és Paideia Kincse",author:"Krystohans Kapitány",type:"crystal_book",hasMultiVoiceMaster:!0,chapters:[{id:"chap_1",index:1,title:"I. Fejezet · A Ködös Kikötő Titka",paragraphs:["Az éjszaka leple alatt a hajó csendben siklott a fekete víztükrön. A kikötő fényei már rég a horizont mögé vesztek, amikor a fedélzetmester halkan odalépett a kormánykerékhez.","— Kapitány, az északi zátonyok felől különös fények villannak — suttogta, miközben a távcsövet a sűrűsödő köd felé irányította.","A kormányos nem válaszolt azonnal. Csak a fa recsegése és a hullámok lágy csobogása törte meg a némaságot. Tudta jól: a sziget, amely felé tartanak, nem szerepel a hivatalos térképeken."],tokens:[{text:"Az éjszaka leple alatt a hajó csendben siklott a fekete víztükrön.",startSec:0,endSec:4.5,speakerId:"narrator",visualPrompt:"Éjszakai csendes tenger, sötét hullámok"},{text:"A kikötő fényei már rég a horizont mögé vesztek, amikor a fedélzetmester halkan odalépett a kormánykerékhez.",startSec:4.5,endSec:10.2,speakerId:"narrator"},{text:"— Kapitány, az északi zátonyok felől különös fények villannak — suttogta, miközben a távcsövet a sűrűsödő köd felé irányította.",startSec:10.2,endSec:17.5,speakerId:"rozmar",threeDAnchor:"assets/models/kalozhajo01.glb"},{text:"A kormányos nem válaszolt azonnal. Csak a fa recsegése és a hullámok lágy csobogása törte meg a némaságot.",startSec:17.5,endSec:23,speakerId:"narrator"},{text:"Tudta jól: a sziget, amely felé tartanak, nem szerepel a hivatalos térképeken.",startSec:23,endSec:29,speakerId:"kapitany",visualPrompt:"Misztikus aranyszínű fény a ködben"}]},{id:"chap_2",index:2,title:"II. Fejezet · A Paideia Szobor Rejtélye",paragraphs:["A partot érve a legénység fáklyákkal vágott utat a trópusi liánok között. Az ősi kőromok között emelkedett ki a Paideia szent szobra, melynek tenyerében egy kék LETkristály pulzált.","— Ne érintsd meg puszta kézzel! — kiáltott fel a boszorkány, de már késő volt: a kristály rezonanciája végigfutott a sziget szikláin."],tokens:[{text:"A partot érve a legénység fáklyákkal vágott utat a trópusi liánok között.",startSec:0,endSec:5.2,speakerId:"narrator"},{text:"Az ősi kőromok között emelkedett ki a Paideia szent szobra, melynek tenyerében egy kék LETkristály pulzált.",startSec:5.2,endSec:12,speakerId:"narrator",visualPrompt:"Paideia arany szobra kék kristállyal"},{text:"— Ne érintsd meg puszta kézzel! — kiáltott fel a boszorkány, de már késő volt.",startSec:12,endSec:17.5,speakerId:"raven"},{text:"A kristály rezonanciája végigfutott a sziget szikláin.",startSec:17.5,endSec:22,speakerId:"narrator"}]}]},{id:"kryst_scroll_wind_02",title:"Viharos Passzátszelek és Áramlatok",author:"Ismeretlen Navigátor",type:"scroll",hasMultiVoiceMaster:!1,chapters:[{id:"scroll_1",index:1,title:"Tekercs 1. · Az Északi Örvény",paragraphs:["A 14. szélességi foknál a tenger sosem nyugszik. A szél hirtelen fordul és a mélybe rántja a felkészületlen bárkákat. Ezen a szakaszon a vitorlákat be kell vonni, a kormányrudat kötéllel rögzíteni szükséges."],tokens:[]}]},{id:"kryst_book_atlantis_03",title:"Az Elveszett Kincsesbárka Krónikája",author:"Rodrigo De Silva",type:"crystal_book",hasMultiVoiceMaster:!0,chapters:[{id:"chap_atlantis_1",index:1,title:"I. Fejezet · A Smaragd Lagúna Titka",paragraphs:["A spanyol flotta eltévedt hajója három héttel a vihar után futott zátonyra a lakatlan atoll sekély vízében. A raktérben háromszáz láda vert arany és tizenkét faragott jade szobor rejtőzött.","A túlélők naplójukban lejegyezték: a sziget belsejéből éjszakánként különös harangszó hallatszik, noha templomnak nyoma sincs."],tokens:[{text:"A spanyol flotta eltévedt hajója három héttel a vihar után futott zátonyra a lakatlan atoll sekély vízében.",startSec:0,endSec:6,speakerId:"narrator",visualPrompt:"Smaragd lagúna homokpadján pihenő aranyozott spanyol gálya",threeDAnchor:"assets/models/kalozhajo01.glb"},{text:"A raktérben háromszáz láda vert arany és tizenkét faragott jade szobor rejtőzött.",startSec:6,endSec:12,speakerId:"kapitany",visualPrompt:"Aranyérmék és jáde szobrok csillogása a hajó gyomrában"},{text:"A túlélők naplójukban lejegyezték: a sziget belsejéből éjszakánként különös harangszó hallatszik, noha templomnak nyoma sincs.",startSec:12,endSec:19.5,speakerId:"narrator",visualPrompt:"Ködbe burkolózó trópusi hegycsúcs misztikus haranggal"}]}]},{id:"kryst_scroll_sirens_04",title:"A Karibi Szirének Éneke Tekercs",author:"Morgana Tengerésznő",type:"scroll",hasMultiVoiceMaster:!1,chapters:[{id:"scroll_sirens_1",index:1,title:"Tekercs 1. · Az Elbűvölő Hullámok",paragraphs:["Óvakodj a holdtöltekor felcsendülő dallamtól a déli korallszirtek között! A víz kristályos csillogása elvakítja az elmédet, s a mélység királynője a hajóroncsok palotájába csalogat."],tokens:[{text:"Óvakodj a holdtöltekor felcsendülő dallamtól a déli korallszirtek között!",startSec:0,endSec:5.5,speakerId:"narrator"},{text:"A víz kristályos csillogása elvakítja az elmédet, s a mélység királynője a hajóroncsok palotájába csalogat.",startSec:5.5,endSec:12.5,speakerId:"narrator"}]}]}],Ct=[{id:"map_kalozsziget_01",title:"A Tiltott Szigetcsoport és Korallzátonyok",imageUrl:"https://images.unsplash.com/photo-1524654458049-e36be0721fa2?auto=format&fit=crop&w=1200&q=80",description:"Titkos hajózási térkép mélységvonalakkal és expedíciós jelölőkkel.",anchors:[{id:"anchor_koponya_szikla",xPercent:32.5,yPercent:28,name:"Koponya-szikla Zátony",coordinates:`ÉSz 14°18'20", NYh 75°12'45"`,dangerLevel:"Végzetes Zátony",windDirection:"Északkeleti orkán (8 csomó)",treasureNote:"Három spanyol aranygálya roncsa pihen 20 öl mélyen a zátony lábánál. Az 1684-es flotta zászlóshajója, a San Jeronimo fedélzetén 400 láda ezüsttallér és a királyi pecsétgyűrű merült a habokba. Csak a dagály csúcsán, teljes szélcsendben közelíthető meg kisméretű csónakkal, mert a rejtett éles sziklatüskék másodpercek alatt felhasítják a nehéz tölgyfa törzset."},{id:"anchor_paideia_obol",xPercent:68.2,yPercent:54,name:"Paideia Titkos Öböl",coordinates:`ÉSz 14°25'11", NYh 75°22'05"`,dangerLevel:"Biztonságos Kikötő",windDirection:"Csendes partmenti szellő (2 csomó)",treasureNote:"Természetes védett öböl mély kristálytiszta vízzel. A parttól pontosan száz lépésre, a trópusi fák árnyékában emelkedik az ősi Paideia márványszentély. Az oltárba vésett rúnák szerint a szentély alatt kiterjedt katakombarendszer húzódik, mely a sziget belső vulkáni kamráiba és a kristálybányákhoz vezet."},{id:"anchor_orveny",xPercent:50,yPercent:78.5,name:"Kék Rezonancia Örvény",coordinates:`ÉSz 14°09'55", NYh 75°18'30"`,dangerLevel:"Rejtélyes Örvény",windDirection:"Kiszámíthatatlan forgószél",treasureNote:"Mágneses és téridő-anomália övezte mélytengeri kráter. Az iránytűk vad pörgésbe kezdenek a tengerfenéken rejtőző gigantikus LETkristály-ágy rezonanciája miatt. A feljegyzések szerint az örvény középpontjában egy elsüllyedt ősi torony csúcsa látható a mélyben, ahol a fényhajlító prizmák még ma is működnek."}]},{id:"map_vulkansziget_02",title:"A Tűzfok és a Fekete Zátonyok Archipelagója",imageUrl:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",description:"Vulkáni hamufelhők alatt rejtőző sziklaszirtek és kalóz rejtekhelyek térképe.",anchors:[{id:"anchor_tuzfok",xPercent:44,yPercent:35,name:"Obszidián Krátertó",coordinates:`ÉSz 15°02'18", NYh 74°48'10"`,dangerLevel:"Magas Hőmérséklet",windDirection:"Kénes északi szél",treasureNote:"Az alvó vulkán kráterében forró ásványi források fakadnak. A kráterfalak mentén ősi obszidián pengék és rituális ékszerek maradtak fenn a pre-arkán korból."},{id:"anchor_fekete_fok",xPercent:72,yPercent:62,name:"Fekete Zátonyok Barlangja",coordinates:`ÉSz 14°55'40", NYh 74°35'22"`,dangerLevel:"Kalózlesállás",windDirection:"Erős délnyugati hullámverés",treasureNote:"Csak apálykor szárazon maradó tengeri barlangrendszer. A csempészek évtizedek óta itt rejtik el a rumos hordókat és a fegyverkészleteket."}]}],yg={"😤":{emoji:"😤",label:"Dühös / Csettintő",styleGuide:"Dühösen, pattogósan, elfojtott indulattal, a mondat végén éles csettintéssel.",contextNote:"Feszült parancsnoki vagy számonkérő kiszólás, szúrós tekintettel."},"🤫":{emoji:"🤫",label:"Suttogó / Titokzatos",styleGuide:"Halkan, bizalmas suttogással, közel a mikrofonhoz, lassított tempóban.",contextNote:"Titkos összeesküvés, éjszakai őrség vagy tiltott kincses hír átadása."},"😂":{emoji:"😂",label:"Hahotázó / Gúnyos",styleGuide:"Rekedtes kalóz-nevetéssel átszőve, kajánul és fölényesen.",contextNote:"Kocsmai ugratás, győzelmi mámor vagy az ellenség kinevetése."},"⚡":{emoji:"⚡",label:"Sürgető / Vészhelyzeti",styleGuide:"Gyors tempóban, emelt hangerővel, feszült lélegzetvétellel, riadót fújva.",contextNote:"Vihar közeledte, zátonyra futás veszélye vagy csata kezdete a fedélzeten."},"🌊":{emoji:"🌊",label:"Mesélő / Hullámzó",styleGuide:"Lágyan ívelő, dallamos, epikus mesélő hanglejtéssel, tengeri hullámzást idézve.",contextNote:"Távoli szigetek, ősi legendák és tengeri horizontok leírásakor."},"🤔":{emoji:"🤔",label:"Töprengő / Gyanakvó",styleGuide:"Meg-megállva, a szavakat ízlelgetve, kérdő-kutató hangsúllyal.",contextNote:"Rejtvényfejtés, gyanús nyomok vizsgálata vagy térkép-elemzés közben."},"😨":{emoji:"😨",label:"Rémült / Remegő",styleGuide:"Elcsukló, remegő hangon, kapkodó levegővétellel, babonás félelemmel.",contextNote:"Kísértethajó, mélytengeri szörny vagy halálos csapda felbukkanásakor."},"👑":{emoji:"👑",label:"Ünnepélyes / Kánoni",styleGuide:"Mély, zengő, méltóságteljes hanglejtéssel, kimért szünetekkel.",contextNote:"Királyi dekrétum, ősi eskü, vagy Abrigó kánoni törvényeinek kihirdetése."},"😢":{emoji:"😢",label:"Elérzékenyült /Bánatos",styleGuide:"Lassú, fátyolos, érzelmes hangon, sóhajjal a mondat végén.",contextNote:"Elveszett bajtársak, elsüllyedt hajó vagy búcsúzás pillanata."},"🔥":{emoji:"🔥",label:"Lelkesítő / Harci",styleGuide:"Tüzesen, harsányan, a legénységet tüzelő szónoki lendülettel!",contextNote:"Csatába hívó beszéd, roham indítása vagy eskü a zsákmányra."},"🎶":{emoji:"🎶",label:"Dúdoló /Bordal",styleGuide:"Ritmikus, éneklő-kántáló tengerész (shanty) hanglejtéssel.",contextNote:"Kötélhúzás, vasmacska felvonása vagy kocsmai mulatozás közben."},"⚓":{emoji:"⚓",label:"Parancsnoki /Határozott",styleGuide:"Kemény, ellentmondást nem tűrő, tiszta kapitányi vezényszóként.",contextNote:"Kormányosnak vagy vitorlamesternek adott közvetlen utasítás."}},ui={galley:{emoji:"⛵",label:"Kalózgálya / Vitorlás"},steamer:{emoji:"🚢",label:"Páncélos Gőzhajó"},walking:{emoji:"🥾",label:"Gyalogszer / Karaván"},horse_wagon:{emoji:"🐎",label:"Lovas Szekér / Hintó"},bicycle:{emoji:"🚲",label:"Mechanikus Velocipéd"},steam_train:{emoji:"🚂",label:"Gőzmozdony"},airship:{emoji:"🎈",label:"Kristály-Léghajó"},antigrav_speeder:{emoji:"🛸",label:"Antigrav Sikló"}};function us(i){if(!i)return"";let e=i;for(const[t,n]of Object.entries(yg))if(e.includes(t)){const r=n.label.replace(/"/g,"&quot;"),s=n.styleGuide.replace(/"/g,"&quot;"),a=n.contextNote.replace(/"/g,"&quot;"),o=`<span class="kryst-reader-intonation-badge" tabindex="0">${t}<span class="kryst-reader-intonation-bubble"><strong>${t} ${r}</strong><span class="bubble-row"><em>🎬 Rendezői instrukció:</em> ${s}</span><span class="bubble-row"><em>💡 Tipp:</em> ${a}</span></span></span>`;e=e.split(t).join(o)}return e}function Rc(i,e){const t=new Uint8Array(i);if(t.length<8||t[0]!==137||t[1]!==80||t[2]!==78||t[3]!==71)return null;const n=new DataView(i),r=new TextDecoder("utf-8"),s=new TextDecoder("iso-8859-1");let a=8;for(;a+8<=t.length;){const o=n.getUint32(a,!1),c=String.fromCharCode(t[a+4],t[a+5],t[a+6],t[a+7]),l=a+8,u=l+o;if(u>t.length)break;if(c==="iTXt"){const h=t.subarray(l,u),d=h.indexOf(0);if(d>0&&s.decode(h.subarray(0,d))==="KrystMapDataset"){let g=d+3;for(;g<h.length&&h[g]!==0;)g++;for(g++;g<h.length&&h[g]!==0;)g++;g++;const M=r.decode(h.subarray(g));try{const m=JSON.parse(M);return e&&(m.imageUrl=e),m}catch{}}}else if(c==="tEXt"){const h=t.subarray(l,u),d=h.indexOf(0);if(d>0&&s.decode(h.subarray(0,d))==="KrystMapDatasetBase64"){const g=s.decode(h.subarray(d+1));try{const M=atob(g),m=new Uint8Array(M.length);for(let x=0;x<M.length;x++)m[x]=M.charCodeAt(x);const p=JSON.parse(r.decode(m));return e&&(p.imageUrl=e),p}catch{}}}if(c==="IEND")break;a=u+4}return null}function ws(i){var o,c,l,u;const e=[],t=i,n=[`🌊 ${i.title} — ${i.description||"Kartográfiai és narratív térképkönyv."}`];i.anchors.forEach((h,d)=>{var g;const f=((g=h.narrativeHook)==null?void 0:g.entryNarrativeText)||h.treasureNote||"";n.push(`⚓ ${d+1}. Állomás: ${h.name} (${h.coordinates||`${Math.round(h.xPercent)}%, ${Math.round(h.yPercent)}%`}) — Veszély: ${h.dangerLevel}. ${f}`)}),e.push({id:`${i.id}_chap_anchors`,index:0,title:"1. Gráf Horgonyok & Helyszínek",paragraphs:n,tokens:n.map((h,d)=>({text:h,startSec:d*5,endSec:(d+1)*5,speakerId:"narrator"}))});const r=[],s=((c=(o=t.narrativeLayer)==null?void 0:o.travelogue)==null?void 0:c.stages)||[];Array.isArray(s)&&s.length>0&&s.forEach((h,d)=>{const f=i.anchors.find(p=>p.id===h.fromAnchorId),g=i.anchors.find(p=>p.id===h.toAnchorId),M=ui[h.vehicle||"galley"]||ui.galley,m=Array.isArray(h.directorSignposts)?h.directorSignposts.map(p=>p.summaryPrompt||p.title).join(" "):"";r.push(`${M.emoji} ${d+1}. Útszakasz: ${(f==null?void 0:f.name)||h.fromAnchorId} → ${(g==null?void 0:g.name)||h.toAnchorId} (${M.label}). ${m}`)});const a=((u=(l=i.narrativeLayer)==null?void 0:l.decisionGraph)==null?void 0:u.edges)||[];return a.length>0&&a.forEach(h=>{const d=i.anchors.find(g=>g.id===h.fromAnchorId),f=i.anchors.find(g=>g.id===h.toAnchorId);r.push(`⚡ Elágazás (${(d==null?void 0:d.name)||h.fromAnchorId} → ${(f==null?void 0:f.name)||h.toAnchorId}): «${h.choiceLabel}» — ${h.narrativeIntro||""}`)}),r.length>0&&e.push({id:`${i.id}_chap_routes`,index:1,title:"2. Expedíciós Útvonalak & Döntési Gráf",paragraphs:r,tokens:r.map((h,d)=>({text:h,startSec:d*5,endSec:(d+1)*5,speakerId:"zozo"}))}),{id:`mapbook_${i.id}`,title:`🗺️ ${i.title} (Mapbook)`,author:t.ownerPirateName||"Kryst Kartográfia",type:"crystal_book",chapters:e,hasMultiVoiceMaster:!0,defaultNarratorVoice:"ferenc"}}function yo(i){var n,r,s,a,o,c;const e=(i==null?void 0:i.bookScript)||(i==null?void 0:i.script)||((n=i==null?void 0:i.packageData)==null?void 0:n.bookScript)||((r=i==null?void 0:i.packageData)==null?void 0:r.script)||i;if(!e||!Array.isArray(e.chapters))return null;const t=e.chapters.map((l,u)=>{const h=Array.isArray(l.cues)&&l.cues.length>0?l.cues:Array.isArray(l.items)?l.items:[];let d=[],f=[];if(h.length>0){let g=0;h.forEach(M=>{var E,P,w;const m=String(M.text||"").trim();if(!m)return;const p=String(M.intonationEmoji||"").trim(),x=p&&!m.includes(p)?`${p} ${m}`:m,T=typeof M.audioDurationMs=="number"&&M.audioDurationMs>0?M.audioDurationMs/1e3:Math.max(2.5,Math.min(18,x.split(/\s+/).length*.45));d.push(x),f.push({text:x,startSec:Number(g.toFixed(2)),endSec:Number((g+T).toFixed(2)),speakerId:M.speakerId||M.character||"narrator",visualPrompt:M.contextNote||M.styleGuide||((E=M.scenePrompt3D)==null?void 0:E.environmentPreset)||void 0,threeDAnchor:((P=M.scene3d)==null?void 0:P.modelRef)||((w=M.scenePrompt3D)==null?void 0:w.actorModel)||void 0}),g+=T})}else if(Array.isArray(l.paragraphs)&&l.paragraphs.length>0)d=l.paragraphs.map(g=>String(g||"").trim()).filter(g=>g.length>0),f=d.map((g,M)=>({text:g,startSec:M*4,endSec:(M+1)*4,speakerId:"narrator"}));else if(typeof l.xhtmlContent=="string"&&l.xhtmlContent.trim()){const M=new DOMParser().parseFromString(l.xhtmlContent,"text/html");M.querySelectorAll(".kryst-watermark").forEach(m=>m.remove()),d=Array.from(M.body.querySelectorAll("h1,h2,h3,p,blockquote,li")).map(m=>(m.textContent||"").replace(/\s+/g," ").trim()).filter(m=>m.length>0),f=d.map((m,p)=>({text:m,startSec:p*4,endSec:(p+1)*4,speakerId:"narrator"}))}return d.length===0&&(d=[l.title||`${u+1}. Fejezet`]),{id:l.id||l.chapterId||`chap_${u+1}`,index:u,title:l.title||`${u+1}. Fejezet`,paragraphs:d,tokens:f}});return{id:((s=e.metadata)==null?void 0:s.bookId)||`studio_book_${Date.now()}`,title:((a=e.metadata)==null?void 0:a.title)||"Stúdió Kristálykönyv",author:((o=e.metadata)==null?void 0:o.author)||"LET.kryst Stúdió",type:"crystal_book",coverUrl:((c=e.metadata)==null?void 0:c.coverImageUrl)||(i==null?void 0:i.coverImageUrl)||void 0,chapters:t,hasMultiVoiceMaster:!0,defaultNarratorVoice:"ferenc"}}async function Sg(i){const e=new Uint8Array(i.byteLength);e.set(i);const t=globalThis.DecompressionStream;if(typeof t>"u")throw new Error("A böngésző nem támogatja a beépített DEFLATE tömörítés-kicsomagolást (DecompressionStream).");const n=new t("deflate-raw"),r=n.writable.getWriter(),s=new Response(n.readable).arrayBuffer();await r.write(e),await r.close();const a=await s;return new Uint8Array(a)}async function Mg(i){const e=new Uint8Array(i),t=new DataView(i),n=new TextDecoder("utf-8");let r=-1;const s=Math.max(0,e.length-65557);for(let u=e.length-22;u>=s;u--)if(t.getUint32(u,!0)===101010256){r=u;break}if(r===-1)throw new Error("Érvénytelen .kryst / ZIP archívum (hiányzó End-of-Central-Directory).");const a=t.getUint16(r+10,!0),o=t.getUint32(r+16,!0),c=new Map;let l=o;for(let u=0;u<a&&l+46<=e.length&&t.getUint32(l,!0)===33639248;u++){const h=t.getUint16(l+10,!0),d=t.getUint32(l+20,!0),f=t.getUint16(l+28,!0),g=t.getUint16(l+30,!0),M=t.getUint16(l+32,!0),m=t.getUint32(l+42,!0),p=n.decode(e.subarray(l+46,l+46+f)).replace(/\\/g,"/").replace(/^\/+/,"");if(l+=46+f+g+M,!p||p.endsWith("/")||m+30>e.length||t.getUint32(m,!0)!==67324752)continue;const x=t.getUint16(m+26,!0),T=t.getUint16(m+28,!0),E=m+30+x+T,P=Math.min(e.length,E+d),w=e.subarray(E,P);h===0?c.set(p,w.slice()):h===8&&c.set(p,await Sg(w))}return c}function El(i,e){let t="";for(let r=0;r<i.length;r+=8192)t+=String.fromCharCode.apply(null,Array.from(i.subarray(r,r+8192)));return`data:${e};base64,${btoa(t)}`}function Al(i,e){const t=decodeURIComponent(String(e||"").split("#")[0].split("?")[0]).replace(/^\/+/,"");if(!i)return t;const n=i.split("/").filter(Boolean);for(const r of t.split("/"))!r||r==="."||(r===".."?n.pop():n.push(r));return n.join("/")}async function bg(i){var f,g,M,m,p,x,T,E,P,w;const e=await i.arrayBuffer(),t=await Mg(e),n=new TextDecoder("utf-8"),r=_=>{const b=t.get(_);return b?n.decode(b):null};let s="";for(const[_,b]of t.entries()){const F=_.toLowerCase();if(/^(oebps\/images\/cover\.|oebps\/cover\.|cover\.)(png|jpe?g|webp|gif)$/i.test(F)){const L=F.endsWith(".png")?"image/png":F.endsWith(".webp")?"image/webp":F.endsWith(".gif")?"image/gif":"image/jpeg";s=El(b,L);break}}const a=r("META-INF/kryst_manifest.json");if(a)try{const _=JSON.parse(a),b=_.bookScript?yo(_.bookScript):null;if(b)return s&&!b.coverUrl&&(b.coverUrl=s),Array.isArray((f=_.bookScript)==null?void 0:f.chapters)&&b.chapters.forEach((F,L)=>{var W;if(F.audioUrl)return;const z=((W=_.bookScript.chapters[L])==null?void 0:W.cues)||[];for(const J of z){const C=t.get(`OEBPS/audio/${J.id}.wav`),O=C?null:t.get(`OEBPS/audio/${J.id}.mp3`),X=C||O;if(X){const k=new Uint8Array(X.byteLength);k.set(X),F.audioUrl=URL.createObjectURL(new Blob([k],{type:C?"audio/wav":"audio/mpeg"}));break}}}),{book:b,map:_.mapDataset||void 0,sourceLabel:`.kryst Konténer (${b.title})`}}catch(_){console.warn("[unpackKrystZipContainer] Manifest parse warn:",_)}const o=new DOMParser;let c=i.name.replace(/\.(kryst|epub)$/i,""),l="Ismeretlen Szerző";const u=[],h=r("META-INF/container.xml");if(h)try{const b=(g=o.parseFromString(h,"application/xml").querySelector("rootfile"))==null?void 0:g.getAttribute("full-path");if(b){const F=r(b);if(F){const L=o.parseFromString(F,"application/xml"),z=b.includes("/")?b.slice(0,b.lastIndexOf("/")):"",W=((m=(M=L.getElementsByTagNameNS("*","title")[0])==null?void 0:M.textContent)==null?void 0:m.trim())||((x=(p=L.querySelector("title"))==null?void 0:p.textContent)==null?void 0:x.trim()),J=((E=(T=L.getElementsByTagNameNS("*","creator")[0])==null?void 0:T.textContent)==null?void 0:E.trim())||((w=(P=L.querySelector("creator"))==null?void 0:P.textContent)==null?void 0:w.trim());W&&(c=W),J&&(l=J);const C=new Map;if(L.querySelectorAll("manifest > item").forEach(O=>{const X=O.getAttribute("id")||"",k=O.getAttribute("href")||"",te=O.getAttribute("media-type")||"",H=O.getAttribute("properties")||"";X&&k&&C.set(X,{href:k,mediaType:te,props:H})}),!s){for(const O of C.values())if(O.props.includes("cover-image")||/cover/i.test(O.href)){const X=Al(z,O.href),k=t.get(X);if(k&&O.mediaType.startsWith("image/")){s=El(k,O.mediaType);break}}}L.querySelectorAll("spine > itemref").forEach(O=>{const X=O.getAttribute("idref")||"",k=C.get(X);if(!k||k.props.split(/\s+/).includes("nav"))return;const te=Al(z,k.href);t.has(te)&&u.push(te)})}}}catch{}u.length===0&&Array.from(t.keys()).filter(_=>/\.(xhtml|html|htm)$/i.test(_)&&!/(nav|toc)\.(xhtml|html)$/i.test(_)).sort().forEach(_=>u.push(_));const d=[];if(u.forEach(_=>{var O,X;const b=r(_);if(!b)return;const F=o.parseFromString(b,"text/html");F.querySelectorAll(".kryst-watermark, script, style").forEach(k=>k.remove());const L=(X=(O=F.querySelector("h1, h2"))==null?void 0:O.textContent)==null?void 0:X.replace(/\s+/g," ").trim(),z=Array.from(F.body.querySelectorAll("h1,h2,h3,p,blockquote,li")).map(k=>(k.textContent||"").replace(/\s+/g," ").trim()).filter(k=>k.length>0);if(z.length===0)return;const W=d.length;let J=0;const C=z.map(k=>{const te=Math.max(2.5,Math.min(18,k.split(/\s+/).length*.45)),H={text:k,startSec:Number(J.toFixed(2)),endSec:Number((J+te).toFixed(2)),speakerId:"narrator"};return J+=te,H});d.push({id:`chap_${String(W+1).padStart(2,"0")}`,index:W,title:L||`${W+1}. Fejezet`,paragraphs:z,tokens:C})}),d.length===0)throw new Error("A .kryst / .epub archívumban nem található olvasható fejezet.");return{book:{id:`kryst_pkg_${Date.now()}`,title:c,author:l,type:"crystal_book",coverUrl:s||void 0,chapters:d,hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc"},sourceLabel:`ePub / .kryst Könyv (${c})`}}async function Eg(i){if(i.name.toLowerCase().endsWith(".png")){const o=await i.arrayBuffer(),c=await new Promise(u=>{const h=new FileReader;h.onload=()=>u(String(h.result||"")),h.readAsDataURL(i)}),l=Rc(o,c);if(l)return{map:l,book:ws(l),sourceLabel:`Hibrid PNG Térkép (${i.name})`};throw new Error("A PNG fájl nem tartalmaz beágyazott KrystMapDataset JSON metaadatot.")}const t=new Uint8Array(await i.slice(0,4).arrayBuffer());if(t.length>=4&&t[0]===80&&t[1]===75&&t[2]===3&&t[3]===4)return await bg(i);const n=await i.text(),r=JSON.parse(n),s=r.packageData||r;if(s.dataset||Array.isArray(s.anchors)){const o=s.dataset||s;return s.cleanPngDataUrl&&!o.imageUrl&&(o.imageUrl=s.cleanPngDataUrl),{map:o,book:ws(o),sourceLabel:`Kryst Térkép (${o.title||i.name})`}}const a=yo(s);if(a)return{book:a,map:s.mapDataset||void 0,sourceLabel:`Kristálykönyv (${a.title})`};if(Array.isArray(s.chapters))return{book:s,sourceLabel:`Könyv (${s.title||i.name})`};throw new Error("Nem felismerhető Kryst ökoszisztéma fájlformátum.")}async function Ag(){var s;const i=[],e=[],t=new Set,n=new Set;let r;try{const a=localStorage.getItem("kryst_abrigo_master_override_v1");if(a){const o=JSON.parse(a),c=(o==null?void 0:o.dataset)||o;c&&Array.isArray(c.anchors)&&(o.thumbnailDataUrl&&!c.imageUrl&&(c.imageUrl=o.thumbnailDataUrl),r=c)}}catch{}try{const a=localStorage.getItem("kryst_monk_virtual_disk_maps_v1");if(a){const o=JSON.parse(a);if(Array.isArray(o))for(const c of o){const l=c.dataset||c;l&&Array.isArray(l.anchors)&&(c.cleanPngDataUrl&&(l.imageUrl=c.cleanPngDataUrl),t.has(l.id)||(t.add(l.id),i.push(l)))}}}catch{}try{if("storage"in navigator&&typeof navigator.storage.getDirectory=="function"){const c=await(await(await navigator.storage.getDirectory()).getDirectoryHandle("kryst_monk_disk",{create:!1})).getDirectoryHandle("maps",{create:!1});for await(const[,l]of c.entries())if(l.kind==="file"){const u=await l.getFile(),h=JSON.parse(await u.text()),d=h.dataset||h;d&&Array.isArray(d.anchors)&&!t.has(d.id)&&(h.cleanPngDataUrl&&(d.imageUrl=h.cleanPngDataUrl),t.add(d.id),i.push(d))}}}catch{}try{const a=await fetch("http://localhost:3000/api/monk-disk/list");if(a.ok){const o=await a.json();if(Array.isArray(o.items))for(const c of o.items)try{const l=await fetch(`http://localhost:3000/api/monk-disk/read/${c.category}/${encodeURIComponent(c.filename)}`);if(l.ok){const u=await l.json(),h=((s=u.data)==null?void 0:s.packageData)||u.data;if(c.category==="maps"||h!=null&&h.dataset||Array.isArray(h==null?void 0:h.anchors)){const d=h.dataset||h;h.cleanPngDataUrl&&(d.imageUrl=h.cleanPngDataUrl),d&&Array.isArray(d.anchors)&&!t.has(d.id)&&(t.add(d.id),i.push(d))}else{const d=yo(h);d&&!n.has(d.id)&&(n.add(d.id),e.push(d))}}}catch{}}}catch{}return{maps:i,books:e,abrigoOverride:r}}function Tl(i){var s,a,o,c,l,u,h,d;const e=[],t=i,n=new Map;i.anchors.forEach(f=>n.set(f.id,f));const r=(a=(s=t.narrativeLayer)==null?void 0:s.travelogue)==null?void 0:a.stages;if(Array.isArray(r)&&r.length>0&&r.forEach((f,g)=>{var P,w;const M=n.get(f.fromAnchorId)||i.anchors[g],m=n.get(f.toAnchorId)||i.anchors[g+1];if(!M||!m)return;const p=f.vehicle||((P=i.expeditionState)==null?void 0:P.vehicle)||"galley",x=ui[p]||ui.galley,T=Array.isArray(f.directorSignposts)?f.directorSignposts[0]:null,E=f.routeAnimation||{};e.push({stageId:f.stageId||`stage_${g+1}`,stageNumber:g+1,fromAnchor:M,toAnchor:m,vehicle:p,vehicleEmoji:x.emoji,vehicleLabel:x.label,durationSec:Number(E.durationSec||5),bgMusicCue:E.bgMusicCue||(T==null?void 0:T.bgMusicCue)||"ocean_calm_voyage",sfxCue:E.sfxCue||(T==null?void 0:T.sfxCue)||"compass_click",cutEffect:E.cutEffect||"compass_wipe",narrationText:E.narrationText||(T==null?void 0:T.summaryPrompt)||((w=m.narrativeHook)==null?void 0:w.entryNarrativeText)||m.treasureNote||`Utazás ${M.name} kikötőjéből ${m.name} felé.`,speaker:(T==null?void 0:T.ttsVoicePersona)||"Narrátor"})}),e.length===0&&Array.isArray((c=(o=i.narrativeLayer)==null?void 0:o.travelogue)==null?void 0:c.waypointSequence)){const f=i.narrativeLayer.travelogue.waypointSequence;for(let g=0;g<f.length-1;g++){const M=n.get(f[g]),m=n.get(f[g+1]);if(!M||!m)continue;const p=((l=i.expeditionState)==null?void 0:l.vehicle)||"galley",x=ui[p]||ui.galley;e.push({stageId:`wp_stage_${g+1}`,stageNumber:g+1,fromAnchor:M,toAnchor:m,vehicle:p,vehicleEmoji:x.emoji,vehicleLabel:x.label,durationSec:5,bgMusicCue:"ocean_calm_voyage",sfxCue:"compass_click",cutEffect:"compass_wipe",narrationText:((u=m.narrativeHook)==null?void 0:u.entryNarrativeText)||m.treasureNote||`Hajózás ${M.name} állomásról ${m.name} irányába.`,speaker:"Narrátor"})}}if(e.length===0&&i.anchors.length>=2)for(let f=0;f<i.anchors.length-1;f++){const g=i.anchors[f],M=i.anchors[f+1],m=((h=i.expeditionState)==null?void 0:h.vehicle)||"galley",p=ui[m]||ui.galley;e.push({stageId:`auto_stage_${f+1}`,stageNumber:f+1,fromAnchor:g,toAnchor:M,vehicle:m,vehicleEmoji:p.emoji,vehicleLabel:p.label,durationSec:5,bgMusicCue:"ocean_calm_voyage",sfxCue:"compass_click",cutEffect:"compass_wipe",narrationText:((d=M.narrativeHook)==null?void 0:d.entryNarrativeText)||M.treasureNote||`Utazás ${g.name} pontból ${M.name} felé.`,speaker:"Narrátor"})}return e}function wl(i){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e,n=t.createOscillator(),r=t.createGain(),s=t.currentTime;i.includes("bell")||i.includes("gong")?(n.type="sine",n.frequency.setValueAtTime(528,s),n.frequency.exponentialRampToValueAtTime(264,s+.65)):i.includes("cannon")||i.includes("thunder")?(n.type="sawtooth",n.frequency.setValueAtTime(110,s),n.frequency.exponentialRampToValueAtTime(38,s+.55)):(n.type="triangle",n.frequency.setValueAtTime(660,s),n.frequency.exponentialRampToValueAtTime(880,s+.25)),r.gain.setValueAtTime(.08,s),r.gain.exponentialRampToValueAtTime(.001,s+.65),n.connect(r),r.connect(t.destination),n.start(s),n.stop(s+.66)}catch{}}document.addEventListener("DOMContentLoaded",()=>{const i=new Zc,e=document.getElementById("reader-chassis"),t=document.getElementById("view-browser"),n=document.getElementById("view-text"),r=document.getElementById("view-dream-stage"),s=document.getElementById("view-map"),a=document.getElementById("text-tokens-container"),o=document.getElementById("reader-lens-container"),c=document.getElementById("reader-coords-display");let l="",u=null,h=!1;const d=document.getElementById("btn-open-bookmarks"),f=document.getElementById("bookmark-modal-overlay"),g=document.getElementById("bookmark-search-input"),M=document.getElementById("bookmark-cards-scroll"),m=document.getElementById("btn-create-bookmark"),p=document.getElementById("btn-open-chapters"),x=document.getElementById("chapter-modal-overlay"),T=document.getElementById("chapter-cards-scroll"),E=document.getElementById("map-modal-overlay"),P=document.getElementById("map-cards-scroll"),w=document.getElementById("browser-search-input"),_=document.getElementById("btn-clear-browser-search"),b=document.querySelectorAll(".browser-filter-chip"),F=document.getElementById("browser-stats-text"),L=document.getElementById("browser-books-section"),z=document.getElementById("browser-maps-section"),W=document.getElementById("browser-empty-state"),J=document.getElementById("btn-reset-browser-filters");let C="",O="all";const X=document.getElementById("btn-font-decrease"),k=document.getElementById("btn-font-increase"),te=document.getElementById("btn-basis-back"),H=document.getElementById("btn-media-pause-play"),re=document.getElementById("icon-pause-play"),le=document.getElementById("btn-thumb-prev"),Le=document.getElementById("btn-thumb-next"),qe=document.getElementById("slider-bgm"),ae=document.getElementById("slider-voice"),we=document.getElementById("slider-speed"),He=document.getElementById("label-bgm-val"),$e=document.getElementById("label-voice-val"),Pe=document.getElementById("label-speed-val"),Ze=document.getElementById("map-image-wrapper"),Ut=document.getElementById("map-target-image"),Xe=document.getElementById("map-footer-dock"),ht=document.getElementById("map-footer-title"),pt=document.getElementById("map-footer-danger"),nt=document.getElementById("map-footer-text"),Lt=document.getElementById("map-footer-action-row"),Ft=document.getElementById("btn-poi-more"),Nt=document.getElementById("map-parchment-overlay"),yt=document.getElementById("parchment-scroll-area"),pn=document.getElementById("parchment-title"),Ot=document.getElementById("parchment-meta"),rn=document.getElementById("parchment-text-content");let At=null,Tt=null,N=!1,Qt=1,vt=0,bt=1,Re=1,It=!1;const ke=document.getElementById("chapter-media-lightbox"),Ye=document.getElementById("chapter-media-lightbox-title"),R=document.getElementById("btn-close-media-lightbox"),v=document.getElementById("chapter-media-active-img"),$=document.getElementById("chapter-media-thumbs");let ue=[];const oe=document.getElementById("library-hydration-overlay"),xe=document.getElementById("library-hydration-spinner"),Te=document.getElementById("library-hydration-title"),ne=document.getElementById("library-hydration-desc"),ie=document.getElementById("btn-hydration-fallback-legacy"),Me=document.getElementById("btn-hydration-cancel");let I=null,se=null,Q=null,me=null,ve=!1;Rt.forEach(S=>{!S.isUserOwned&&!S.sourceKind&&(S.sourceKind="demo")}),Ct.forEach(S=>{!S.isUserOwned&&!S.status&&(S.status="demo")});const ye=new xg(r);ye.init(),i.setDreamStage(ye);function Ve(S,A){return!A||S.title.toLowerCase().includes(A)||S.author.toLowerCase().includes(A)?!0:S.chapters.some(q=>q.title.toLowerCase().includes(A)||q.paragraphs.some(B=>B.toLowerCase().includes(A))||q.tokens.some(B=>B.text.toLowerCase().includes(A)))}function et(S,A){return!A||S.title.toLowerCase().includes(A)||S.description.toLowerCase().includes(A)?!0:S.anchors.some(q=>q.name.toLowerCase().includes(A)||q.treasureNote.toLowerCase().includes(A)||q.coordinates.toLowerCase().includes(A)||q.dangerLevel.toLowerCase().includes(A))}function ge(){w&&(w.value=""),C="",O="all",_&&(_.style.display="none"),Be("","all"),w&&w.focus()}function Be(S=C,A=O){C=S,O=A;const q=S.trim().toLowerCase();_&&(_.style.display=q.length>0?"block":"none"),b&&b.length>0&&b.forEach(ee=>{ee.classList.toggle("active",ee.getAttribute("data-category")===A)});const B=document.getElementById("browser-books-list");B.innerHTML="";const de=A==="all"||A==="crystal_book"||A==="copy"||A==="scroll"||A==="log"?Rt.filter(ee=>A==="crystal_book"&&ee.type!=="crystal_book"||A==="copy"&&ee.type!=="copy"&&ee.sourceKind!=="copy"||A==="scroll"&&(ee.type!=="scroll"||ee.sourceKind==="log")||A==="log"&&ee.sourceKind!=="log"?!1:Ve(ee,q)):[];de.forEach(ee=>{var Wt,at;const D=document.createElement("div");D.className="bookmark-card",D.style.cursor=ee.inPlay?"not-allowed":"pointer";const _e=ee.type==="crystal_book",fe=_e&&!!ee.hasMultiVoiceMaster;let he=_e?'<span class="browser-type-badge" style="color: var(--color-gold-glow);">💎 Kristálykönyv</span>':'<span class="browser-type-badge" style="color: #94a3b8;">📜 Tekercs</span>';ee.sourceKind==="book"?he='<span class="browser-type-badge" style="color: var(--color-gold-glow);">💎 Saját Priori Könyv</span>':ee.sourceKind==="copy"?he='<span class="browser-type-badge" style="color: #60a5fa;">📘 Saját Másolat</span>':ee.sourceKind==="scroll"?he='<span class="browser-type-badge" style="color: #cbd5e1;">📜 Saját Tekercs</span>':ee.sourceKind==="log"?he='<span class="browser-type-badge" style="color: #fbbf24;">📓 Hajónapló</span>':ee.sourceKind==="monastery"&&(he=`<span class="browser-type-badge" style="color: #c084fc;">🔒 OPFS Kézirat${ee.statusLabel?" · "+ee.statusLabel:""}</span>`);let Ce="";ee.inPlay?Ce='<span class="browser-cache-pill in-play">🎮 Játékban</span>':ee.isUserOwned?Ce=ee.cachedInOpfs||!ee.needsHydration?'<span class="browser-cache-pill opfs-ready">⚡ OPFS Kész</span>':'<span class="browser-cache-pill cloud-fetch">☁️ Felhő → OPFS</span>':ee.sourceKind==="demo"&&(Ce='<span class="browser-cache-pill demo-badge">Minta</span>');const We=ee.needsHydration?`Szerző: ${ee.author}${ee.chapterLabel?" · "+ee.chapterLabel:""} · Kattints a betöltéshez`:`Szerző: ${ee.author} · ${ee.chapters.length} fejezet`,Ne=ee.sourceKind==="demo"||Ct.some(an=>{var Ht;return((Ht=an.canonicalWorldGate)==null?void 0:Ht.associatedKrystBookId)===ee.id||`mapbook_${an.id}`===ee.id}),st=ee.inPlay?'<div class="bookmark-card-actions"><span style="font-size: 0.75rem; color: #fbbf24;">⚠️ Játékban lévő másolat jelenleg nem olvasható.</span></div>':`
          <div class="bookmark-card-actions">
            <button class="card-action-btn" data-action="read" title="1. Szint: eBook (Tiszta kinetikus olvasás)">📖 eBook</button>
            <button class="card-action-btn" data-action="listen" title="2. Szint: Audiobook (Olvasás + Felolvasó Szinkron)">🎧 Audiobook ▾</button>
            ${fe?'<button class="card-action-btn" data-action="dream" title="3. Szint: Multimedia-Book (Karaoke + 3D Álom-Színpad + Többszereplős Stúdió Szinkron)">🎬✨ Multimedia-Book ▾</button>':""}
            ${Ne?'<button class="card-action-btn" data-action="mapbook" title="4. Szint: Mapbook (Kapcsolt Interaktív Térkép & 2D Útvonal)">🗺️⛵ Mapbook</button>':""}
          </div>
        `;if(D.innerHTML=`
        <div class="bookmark-card-title">
          <span>${ee.title}</span>
          <span>${he}${Ce}</span>
        </div>
        <div class="browser-item-meta">${We}</div>
        ${st}
      `,!ee.inPlay){(Wt=D.querySelector('[data-action="read"]'))==null||Wt.addEventListener("click",qn=>{qn.stopPropagation(),Et(ee,"read")}),(at=D.querySelector('[data-action="mapbook"]'))==null||at.addEventListener("click",qn=>{qn.stopPropagation();const vn=Ct.find(Jt=>{var Yt;return((Yt=Jt.canonicalWorldGate)==null?void 0:Yt.associatedKrystBookId)===ee.id||`mapbook_${Jt.id}`===ee.id})||Ct[0];vn&&zt(vn,"map")});const an=D.querySelector('[data-action="listen"]');an==null||an.addEventListener("click",qn=>{qn.stopPropagation();const vn=D.querySelector(".scroll-voice-dropdown");if(vn){vn.remove(),an.classList.remove("active-dropdown");return}document.querySelectorAll(".scroll-voice-dropdown, .dream-stage-dropdown").forEach(Yt=>Yt.remove()),document.querySelectorAll('[data-action="listen"].active-dropdown, [data-action="dream"].active-dropdown').forEach(Yt=>Yt.classList.remove("active-dropdown")),an.classList.add("active-dropdown");const Jt=document.createElement("div");Jt.className="scroll-voice-dropdown",Jt.innerHTML=`
            <div class="scroll-voice-dropdown-header">
              <span>🎙️ Válassz magyar felolvasó karaktert:</span>
              <span class="scroll-voice-dropdown-badge">Piper TTS</span>
            </div>
            <div class="scroll-voice-list">
              ${gr.map(Yt=>`
                <button class="scroll-voice-item" data-voice="${Yt.id}">
                  <span class="voice-item-icon">${Yt.icon}</span>
                  <div class="voice-item-details">
                    <div class="voice-item-name">
                      ${Yt.name}
                      <span class="voice-item-role">${Yt.role}</span>
                    </div>
                    <div class="voice-item-desc">${Yt.description}</div>
                  </div>
                </button>
              `).join("")}
            </div>
          `,Jt.querySelectorAll(".scroll-voice-item").forEach(Yt=>{Yt.addEventListener("click",async Fr=>{Fr.stopPropagation();const An=Yt.getAttribute("data-voice")||"ferenc",Us=gr.find(Pc=>Pc.id===An),Cc=Us?`${Us.icon} ${Us.name}`:An;Jt.innerHTML=`
                <div class="scroll-voice-loading-bar">
                  <span>🎙️ Hang kiválasztva: <strong>${Cc}</strong> · Megnyitás...</span>
                </div>
              `,await Et(ee,"listen",An),Jt.remove(),an.classList.remove("active-dropdown")})}),D.appendChild(Jt)});const Ht=D.querySelector('[data-action="dream"]');Ht==null||Ht.addEventListener("click",qn=>{var Yt,Fr;qn.stopPropagation();const vn=D.querySelector(".dream-stage-dropdown");if(vn){vn.remove(),Ht.classList.remove("active-dropdown");return}document.querySelectorAll(".scroll-voice-dropdown, .dream-stage-dropdown").forEach(An=>An.remove()),document.querySelectorAll('[data-action="listen"].active-dropdown, [data-action="dream"].active-dropdown').forEach(An=>An.classList.remove("active-dropdown")),Ht.classList.add("active-dropdown");const Jt=document.createElement("div");Jt.className="dream-stage-dropdown",Jt.innerHTML=`
            <div class="dream-stage-dropdown-header">
              <span>✨ 3D Álom-Színpad Műsorközpont:</span>
              <span class="dream-stage-dropdown-badge">Stúdió Maszter</span>
            </div>
            <div class="dream-stage-list">
              <button class="dream-stage-item" data-dream-choice="studio_read">
                <span class="dream-item-icon">🎧</span>
                <div class="dream-item-details">
                  <div class="dream-item-name">
                    Olvasás + Többszereplős Stúdió Szinkron
                    <span class="dream-item-badge">Szöveglencse</span>
                  </div>
                  <div class="dream-item-desc">
                    Olvasás a lencsén a Stúdióban előre megszerkesztett, fejezethez igazított többhangos szinkronnal.
                  </div>
                </div>
              </button>
              <button class="dream-stage-item" data-dream-choice="stage_3d">
                <span class="dream-item-icon">🎭</span>
                <div class="dream-item-details">
                  <div class="dream-item-name">
                    3D Színpadi Előadás & Vetítés
                    <span class="dream-item-badge">3D Vászon</span>
                  </div>
                  <div class="dream-item-desc">
                    Prompt alapú 3D előadás, virtuális díszletek és vászonra vetített képsorozat stúdió szinkronnal.
                  </div>
                </div>
              </button>
            </div>
          `,(Yt=Jt.querySelector('[data-dream-choice="studio_read"]'))==null||Yt.addEventListener("click",An=>{An.stopPropagation(),Jt.remove(),Ht.classList.remove("active-dropdown"),Et(ee,"dream",void 0,"studio_read")}),(Fr=Jt.querySelector('[data-dream-choice="stage_3d"]'))==null||Fr.addEventListener("click",An=>{An.stopPropagation(),Jt.remove(),Ht.classList.remove("active-dropdown"),Et(ee,"dream",void 0,"stage_3d")}),D.appendChild(Jt)}),D.addEventListener("click",qn=>{const vn=qn.target;vn.closest(".card-action-btn")||vn.closest(".scroll-voice-dropdown")||vn.closest(".dream-stage-dropdown")||Et(ee,"read")})}B.appendChild(D)}),L&&(L.style.display=de.length>0?"block":"none");const G=document.getElementById("browser-maps-list");G.innerHTML="";const ce=A==="all"||A==="map"?Ct.filter(ee=>et(ee,q)):[];ce.forEach(ee=>{var Wt,at,an;const D=document.createElement("div");D.className="bookmark-card",D.style.cursor="pointer";const _e=Tl(ee),fe=ee.anchors.length>0||_e.length>0,he=!!(ee.isUserOwned&&!fe);let Ce="";ee.isUserOwned?Ce=ee.cachedInOpfs||!ee.needsHydration?'<span class="browser-cache-pill opfs-ready">⚡ OPFS Kész</span>':'<span class="browser-cache-pill cloud-fetch">☁️ Felhő → OPFS</span>':ee.status==="demo"&&(Ce='<span class="browser-cache-pill demo-badge">Minta</span>');const We=ee.isPendingPapat?'<span class="browser-type-badge" style="color: #f87171;">⚜️ Elbírálásra váró térkép</span>':'<span class="browser-type-badge" style="color: var(--color-crystal-blue);">🧭 Hajszáloptika & Mapbook</span>',Ne=ee.needsHydration&&!fe?`${ee.description||"Saját hajózási térkép"} · Kattints a betöltéshez`:`${ee.description} (${ee.anchors.length} horgony · ${_e.length} útszakasz)`,st=he?`
          <div class="bookmark-card-actions" style="margin-top: 6px;">
            <button class="card-action-btn" data-map-action="mapbook">🧭 Megnyitás (Hajszáloptika)</button>
          </div>
        `:`
          <div class="bookmark-card-actions" style="margin-top: 6px;">
            <button class="card-action-btn" data-map-action="mapbook">🗺️⛵ Mapbook (2D Útvonal)</button>
            <button class="card-action-btn" data-map-action="ebook">📖 eBook (Gráf)</button>
            <button class="card-action-btn" data-map-action="audiobook">🎧 Audiobook</button>
          </div>
        `;D.innerHTML=`
        <div class="bookmark-card-title">
          <span>${ee.title}</span>
          <span>${We}${Ce}</span>
        </div>
        <div class="browser-item-meta">${Ne}</div>
        ${st}
      `,(Wt=D.querySelector('[data-map-action="mapbook"]'))==null||Wt.addEventListener("click",Ht=>{Ht.stopPropagation(),zt(ee,"map")}),(at=D.querySelector('[data-map-action="ebook"]'))==null||at.addEventListener("click",Ht=>{Ht.stopPropagation(),zt(ee,"ebook")}),(an=D.querySelector('[data-map-action="audiobook"]'))==null||an.addEventListener("click",Ht=>{Ht.stopPropagation(),zt(ee,"audiobook")}),D.addEventListener("click",Ht=>{Ht.target.closest(".card-action-btn")||zt(ee,"map")}),G.appendChild(D)}),z&&(z.style.display=ce.length>0?"block":"none");const Ge=de.length+ce.length;if(Ge===0)W&&(W.style.display="flex"),F&&(F.textContent="0 találat az Adattárban");else if(W&&(W.style.display="none"),F){const ee=[];de.length>0&&ee.push(`${de.length} írás (könyv / másolat / tekercs / napló)`),ce.length>0&&ee.push(`${ce.length} térkép`);const D=ve?"💎 Saját LETkristály Adattár: ":"Találatok: ";F.textContent=`${D}${Ge} tétel (${ee.join(" · ")})`}}function Qe(){w&&(w.addEventListener("input",()=>{Be(w.value,O)}),w.addEventListener("keydown",S=>{S.key==="Escape"&&(S.preventDefault(),ge())})),_&&_.addEventListener("click",S=>{S.stopPropagation(),w&&(w.value="",w.focus()),Be("",O)}),b&&b.length>0&&b.forEach(S=>{S.addEventListener("click",A=>{A.stopPropagation();const q=S.getAttribute("data-category")||"all";Be(w?w.value:"",q)})}),J&&J.addEventListener("click",S=>{S.stopPropagation(),ge()})}function Ee(S){return String(S||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function mt(S){const A=String(S||"").trim();if(!A||A.indexOf("<")!==-1)return S;const q=A.replace(/\s+/g,"");if(q.length<40||q.length%4!==0||!/^[A-Za-z0-9+/=]+$/.test(q))return S;try{const B=atob(q),j=new Uint8Array(B.length);for(let G=0;G<B.length;G++)j[G]=B.charCodeAt(G);const de=new TextDecoder("utf-8",{fatal:!1}).decode(j);if(/<[a-z][\s\S]*>/i.test(de)||/[\u00C0-\u024F\s]{6,}/.test(de))return de}catch{}return S}function Bt(){var ee;const S=Math.max(1,n.scrollHeight-n.clientHeight),A=Math.max(0,Math.min(1,n.scrollTop/S)),q=n.getBoundingClientRect().top;let B="";const j=Array.from(a.querySelectorAll(".kryst-xhtml-chapter p, .kryst-xhtml-chapter h1, .kryst-xhtml-chapter h2, .kryst-xhtml-chapter h3, .kryst-xhtml-chapter blockquote, .kryst-xhtml-chapter li"));for(const D of j)if(D.getBoundingClientRect().bottom>q+12){const fe=(D.textContent||"").replace(/\s+/g," ").trim();if(fe.length>0){B=fe.slice(0,140);break}}const de=i.getActiveBook(),G=i.getState(),pe=(ee=de==null?void 0:de.chapters)==null?void 0:ee[G.activeChapterIndex];!B&&pe&&pe.paragraphs.length>0&&(B=String(pe.paragraphs[0]||"").slice(0,140));const ce=Math.max(1,i.reflowEngine.getTotalWordCount()),Ge=Math.round(A*Math.max(0,ce-1));return{scrollRatio:A,quoteSnippet:B,wordIdx:Ge}}function Dn(){h||(h=!0,n.addEventListener("contextmenu",S=>(S.preventDefault(),!1)),n.addEventListener("copy",S=>(S.preventDefault(),!1)),n.addEventListener("cut",S=>(S.preventDefault(),!1)),n.addEventListener("selectstart",S=>(S.preventDefault(),!1)))}function bn(S=!1){var _e;Dn();const A=i.getActiveBook(),q=i.getState(),B=(_e=A==null?void 0:A.chapters)==null?void 0:_e[q.activeChapterIndex];if(!A||!B){a.innerHTML="",l="";return}const j=`${A.id}::${q.activeChapterIndex}::${A.chapters.length}`;if(!S&&j===l){if(u!==null){const fe=u;u=null,(()=>{const Ce=Math.max(0,n.scrollHeight-n.clientHeight),We=n.style.scrollBehavior;n.style.scrollBehavior="auto",n.scrollTop=Math.round(fe*Ce),requestAnimationFrame(()=>{const Ne=Math.max(0,n.scrollHeight-n.clientHeight);n.scrollTop=Math.round(fe*Ne),n.style.scrollBehavior=We})})()}return}l=j,a.innerHTML="";const de=document.createElement("article");de.className="kryst-xhtml-chapter";let G=B.html?String(B.html):"";G.trim()||(G=(B.paragraphs||[]).map(fe=>{const he=String(fe||"").trim();return he?`<p${/^[–—―\-„«]/.test(he)?' class="kryst-dialogue"':""}>${Ee(he)}</p>`:""}).filter(Boolean).join(`
`));let pe="";if(q.activeChapterIndex===0){const fe=A.coverUrl&&G.indexOf(A.coverUrl)!==-1,he=A.metadata?Object.entries(A.metadata).filter(([,Ce])=>!!String(Ce||"").trim()):[];if(!fe||he.length>0){const Ce=!fe&&A.coverUrl?`<img class="kryst-book-frontmatter-cover" src="${Ee(A.coverUrl)}" alt="${Ee(A.title)} borító">`:"",We=he.length>0?`<div class="kryst-book-frontmatter-meta">${he.map(([Ne,st])=>`<span class="kryst-book-meta-pill">${Ee(Ne)}: ${Ee(st)}</span>`).join("")}</div>`:"";pe=`
          <header class="kryst-book-frontmatter">
            ${Ce}
            <h1 class="kryst-book-frontmatter-title">${Ee(A.title)}</h1>
            <div class="kryst-book-frontmatter-author">${Ee(A.author)}</div>
            ${We}
          </header>
        `}}const Ge=!/<h[12][^>]*>/i.test(G)&&B.title?`<h2 class="kryst-chapter-heading">${Ee(B.title)}</h2>`:"";de.innerHTML=pe+Ge+G,de.querySelectorAll("img").forEach(fe=>{fe.setAttribute("draggable","false"),fe.addEventListener("contextmenu",he=>(he.preventDefault(),!1)),fe.addEventListener("click",he=>{if(he.stopPropagation(),!ke||ue.length===0)return;const Ce=fe.getAttribute("src")||"",We=ue.findIndex(Ne=>Ne.src===Ce);kn(We>=0?We:0),ke.style.display="flex"})}),a.appendChild(de);const ee=u;u=null,(()=>{const fe=Math.max(0,n.scrollHeight-n.clientHeight),he=n.style.scrollBehavior;n.style.scrollBehavior="auto",n.scrollTop=ee!==null?Math.round(ee*fe):0,requestAnimationFrame(()=>{const Ce=Math.max(0,n.scrollHeight-n.clientHeight);n.scrollTop=ee!==null?Math.round(ee*Ce):0,n.style.scrollBehavior=he})})(),ee!==null&&ee>=.99&&de.querySelectorAll("img").forEach(fe=>{fe.complete||fe.addEventListener("load",()=>{if(l===j){const he=n.style.scrollBehavior;n.style.scrollBehavior="auto",n.scrollTop=Math.max(0,n.scrollHeight-n.clientHeight),n.style.scrollBehavior=he}},{once:!0})})}function $n(S=""){const A=i.getActiveBook(),q=i.bookmarkEngine.searchBookmarks(S,A?A.id:void 0);if(M.innerHTML="",q.length===0){M.innerHTML='<div style="text-align: center; color: var(--color-text-muted); font-size: 0.85rem; padding: 20px;">Nincs találat a könyvjelzők között.</div>';return}q.forEach(B=>{var G,pe,ce,Ge;const j=document.createElement("div");j.className="bookmark-card";const de=B.isAuto?'<span style="color: #38bdf8; font-size: 0.7rem;">[Auto-Mentés]</span>':"";j.innerHTML=`
        <div class="bookmark-card-title">
          <span>${B.title} ${de}</span>
          <span style="font-size: 0.7rem; color: #94a3b8;">${new Date(B.updatedAt).toLocaleDateString("hu-HU")}</span>
        </div>
        <div class="bookmark-card-snippet">«${B.quoteSnippet}»</div>
        ${B.note?`<div class="bookmark-card-note">📝 ${B.note}</div>`:""}
        <div class="bookmark-card-actions">
          <button class="card-action-btn" data-action="jump">🚀 Ugrás Ide</button>
          <button class="card-action-btn" data-action="edit">✏️ Módosítás</button>
          <button class="card-action-btn" data-action="copy">📋 Kimásolás</button>
          <button class="card-action-btn" data-action="delete" style="color: #f87171;">🗑️ Törlés</button>
        </div>
      `,(G=j.querySelector('[data-action="jump"]'))==null||G.addEventListener("click",()=>{const ee=Rt.find(D=>D.id===B.bookId)||Rt[0];if(f.style.display="none",u=typeof B.scrollRatio=="number"?B.scrollRatio:0,ee&&ee.needsHydration){Et(ee,"read",void 0,void 0,B.chapterIndex,B.wordIndex);return}i.loadBook(ee,B.chapterIndex,B.wordIndex),B.audioTimestamp!==void 0&&i.audioMixer.seek(B.audioTimestamp),i.setMode("read"),bn(!1)}),(pe=j.querySelector('[data-action="edit"]'))==null||pe.addEventListener("click",()=>{const ee=prompt("Könyvjelző új neve:",B.title);if(ee===null)return;const D=prompt("Személyes jegyzet szövege:",B.note);D!==null&&(i.bookmarkEngine.updateBookmark(B.id,{title:ee,note:D}),$n(g.value))}),(ce=j.querySelector('[data-action="copy"]'))==null||ce.addEventListener("click",async()=>{try{const ee=await i.bookmarkEngine.copyBookmarkToClipboard(B.id);alert(`Idézet és jegyzet a vágólapra másolva:

`+ee)}catch{alert("Nem sikerült a vágólapra másolni.")}}),(Ge=j.querySelector('[data-action="delete"]'))==null||Ge.addEventListener("click",()=>{confirm(`Biztosan törölni szeretnéd a(z) "${B.title}" könyvjelzőt?`)&&(i.bookmarkEngine.deleteBookmark(B.id),$n(g.value))}),j.addEventListener("click",ee=>{if(ee.target.closest(".card-action-btn"))return;const D=Rt.find(_e=>_e.id===B.bookId)||Rt[0];if(f.style.display="none",u=typeof B.scrollRatio=="number"?B.scrollRatio:0,D&&D.needsHydration){Et(D,"read",void 0,void 0,B.chapterIndex,B.wordIndex);return}i.loadBook(D,B.chapterIndex,B.wordIndex),B.audioTimestamp!==void 0&&i.audioMixer.seek(B.audioTimestamp),i.setMode("read"),bn(!1)}),M.appendChild(j)})}function Ds(){const S=i.getActiveBook();if(T.innerHTML="",!S){T.innerHTML='<div style="text-align: center; color: var(--color-text-muted); font-size: 0.85rem; padding: 20px;">Nincs betöltött könyv.</div>';return}S.chapters.forEach((A,q)=>{const B=document.createElement("div");B.className="bookmark-card",B.style.cursor="pointer",B.innerHTML=`
        <div class="bookmark-card-title">${A.title}</div>
        <div style="font-size: 0.78rem; color: var(--color-text-muted);">${A.paragraphs.length} bekezdés</div>
      `,B.addEventListener("click",()=>{x.style.display="none",sn(),u=0,i.loadChapter(q,!1)}),T.appendChild(B)})}function Dr(){P.innerHTML="",Ct.forEach(S=>{var j;const A=document.createElement("div");A.className="bookmark-card",A.style.cursor="pointer";const B=((j=i.getActiveMap())==null?void 0:j.id)===S.id?'<span style="color: var(--color-gold-glow); font-size: 0.7rem;">[Jelenleg betöltve]</span>':"";A.innerHTML=`
        <div class="bookmark-card-title">
          <span>${S.title} ${B}</span>
          <span style="font-size: 0.7rem; color: var(--color-crystal-blue);">${S.anchors.length} horgony</span>
        </div>
        <div style="font-size: 0.78rem; color: var(--color-text-muted);">${S.description}</div>
      `,A.addEventListener("click",()=>{E.style.display="none",zt(S,"map")}),P.appendChild(A)})}function Ur(S,A,q){let B=S.trim();if(B.length>28&&(B=B.replace(/\s+és\s+/gi," & "),B.length>28)){const de=B.split(" ");let G="";for(const pe of de){if((G+" "+pe).trim().length>25)break;G=(G+" "+pe).trim()}B=(G||B.slice(0,25))+"…"}let j=A.trim();if(j=j.replace(/\bFejezet\b/gi,"Fej."),/Fej\.|Tekercs|\b\d+\b/i.test(j)||(j=q+1+". Fej. · "+j),j.length>32){const de=j.split(" ");let G="";for(const pe of de){if((G+" "+pe).trim().length>30)break;G=(G+" "+pe).trim()}j=(G||j.slice(0,30))+"…"}return{main:B,sub:j}}function Kn(){let S=null;function A(q){c.classList.add("coords-copied");const B=c.getAttribute("data-original-title")||c.title||"Kattints az automatikus másoláshoz, vagy jelöld ki a kívánt részt!";c.setAttribute("data-original-title",B),c.title="✓ Másolva a vágólapra: "+q,S&&clearTimeout(S),S=setTimeout(()=>{c.classList.remove("coords-copied"),c.title=c.getAttribute("data-original-title")||"Kattints az automatikus másoláshoz, vagy jelöld ki a kívánt részt!"},1500)}c.addEventListener("click",async q=>{var G,pe,ce,Ge,ee;const B=window.getSelection();let de=B?B.toString().trim():"";if(!de){const D=q.target;if(D&&D.classList.contains("display-sub-line")){if(de=((G=D.textContent)==null?void 0:G.trim())||"",B)try{const _e=document.createRange();_e.selectNodeContents(D),B.removeAllRanges(),B.addRange(_e)}catch{}}else if(D&&D.classList.contains("display-main-line")){if(de=((pe=D.textContent)==null?void 0:pe.trim())||"",B)try{const _e=document.createRange();_e.selectNodeContents(D),B.removeAllRanges(),B.addRange(_e)}catch{}}else{const _e=c.querySelector(".display-main-line"),fe=c.querySelector(".display-sub-line"),he=((ce=_e==null?void 0:_e.textContent)==null?void 0:ce.trim())||"",Ce=((Ge=fe==null?void 0:fe.textContent)==null?void 0:Ge.trim())||"";if(de=he&&Ce?`${he} • ${Ce}`:he||Ce||((ee=c.textContent)==null?void 0:ee.trim())||"",B)try{const We=document.createRange();We.selectNodeContents(c),B.removeAllRanges(),B.addRange(We)}catch{}}}if(de)try{navigator.clipboard&&navigator.clipboard.writeText?await navigator.clipboard.writeText(de):document.execCommand("copy"),A(de)}catch(D){console.warn("Vágólap másolási hiba:",D)}}),c.addEventListener("copy",()=>{const q=window.getSelection(),B=q?q.toString().trim():"";A(B||"Kijelölt szöveg")})}function tr(){const S=[.78,.85,.92,1,1.1,1.22,1.36,1.52];let A=3;function q(){const j=S[A];o.style.setProperty("--reader-font-scale",j.toString()),document.documentElement.style.setProperty("--reader-font-scale",j.toString()),localStorage.setItem("kryst_reader_font_scale_idx",A.toString()),X.classList.toggle("disabled",A===0),k.classList.toggle("disabled",A===S.length-1);const de=Math.round(j*100);X.title=`Betűméret csökkentése (Aᴀ) · Skála: ${de}%`,k.title=`Betűméret növelése (ᴀA) · Skála: ${de}%`}const B=localStorage.getItem("kryst_reader_font_scale_idx");if(B!==null){const j=parseInt(B,10);!isNaN(j)&&j>=0&&j<S.length&&(A=j)}q(),X.addEventListener("click",j=>{j.stopPropagation(),A>0&&(A--,q(),(i.getState().mode==="read"||i.getState().mode==="read_listen")&&bn())}),k.addEventListener("click",j=>{j.stopPropagation(),A<S.length-1&&(A++,q(),(i.getState().mode==="read"||i.getState().mode==="read_listen")&&bn())}),te.addEventListener("click",j=>{var G;j.stopPropagation(),i.stopAllAudio(!1),f.style.display="none",x.style.display="none",E.style.display="none",ke&&(ke.style.display="none"),oe&&oe.style.display!=="none"&&un(!0),N&&(N=!1,Nt.style.display="none");const de=i.getState();if(de.mode==="map")i.mapEngine.resetZoom(),i.setMode("browse");else if(de.mode==="read"||de.mode==="read_listen"){const pe=Bt(),ce=i.getActiveBook(),Ge=(G=ce==null?void 0:ce.chapters)==null?void 0:G[de.activeChapterIndex];i.handleContentTap(),ce&&i.bookmarkEngine.addBookmark({bookId:ce.id,chapterIndex:de.activeChapterIndex,chapterTitle:Ge?Ge.title:"Fejezet",wordIndex:pe.wordIdx,charOffset:pe.wordIdx*6,quoteSnippet:pe.quoteSnippet,title:`Auto-Mentés: ${Ge?Ge.title:""}`,audioTimestamp:i.audioMixer.getCurrentTime(),scrollRatio:pe.scrollRatio,isAuto:!0})}else i.setMode("browse");sn()})}function Nr(){const S=document.getElementById("btn-toggle-orientation"),A=document.getElementById("orientation-icon"),q=document.getElementById("orientation-text");if(!S)return;const B=localStorage.getItem("kryst_reader_orientation");let j=!1;B==="landscape"?j=!0:B==="portrait"?j=!1:j=window.innerWidth>=880&&window.innerWidth>window.innerHeight;const de=ee=>{j=ee,e.classList.toggle("layout-landscape",j),e.classList.toggle("layout-portrait",!j),A&&(A.textContent=j?"📱":"🖥️"),q&&(q.textContent=j?"Álló":"Fekvő"),S.setAttribute("title",j?"Váltás Álló (Mobil/Hüvelykujjas) nézetre":"Váltás Fekvő (Asztali/Egér/Panoráma) nézetre"),localStorage.setItem("kryst_reader_orientation",j?"landscape":"portrait");const D=i.getState().mode;(D==="read"||D==="read_listen")&&bn(),ye.resize(),D==="map"&&Nn()};de(j),S.addEventListener("click",ee=>{ee.stopPropagation(),de(!j)});const G=document.getElementById("btn-toggle-fullscreen"),pe=document.getElementById("fullscreen-text"),ce=document.getElementById("fullscreen-icon"),Ge=()=>{const ee=!!(document.fullscreenElement||document.webkitFullscreenElement);pe&&(pe.textContent=ee?"Kilépés":"Teljes képernyő"),ce&&(ce.textContent=ee?"🗗":"⛶")};document.addEventListener("fullscreenchange",Ge),G==null||G.addEventListener("click",ee=>{if(ee.stopPropagation(),window.parent&&window.parent!==window){Ie({type:"KRYST_TOGGLE_FULLSCREEN"});return}if(document.fullscreenElement)document.exitFullscreen&&document.exitFullscreen().catch(()=>{});else{const D=document.documentElement;D.requestFullscreen&&D.requestFullscreen().catch(()=>{})}})}function ri(S){let A=!1,q=0,B=0,j=!1,de=0,G=0,pe=0,ce=null;const Ge=_e=>{if(_e.pointerType!=="mouse"||_e.button!==0)return;const fe=_e.target;fe&&(fe.tagName==="INPUT"||fe.tagName==="TEXTAREA"||fe.isContentEditable)||(ce!==null&&(cancelAnimationFrame(ce),ce=null),A=!0,j=!1,q=_e.clientY,B=S.scrollTop,de=_e.clientY,G=performance.now(),pe=0,window.addEventListener("pointermove",ee),window.addEventListener("pointerup",D),window.addEventListener("pointercancel",D))},ee=_e=>{var he;if(!A)return;const fe=_e.clientY-q;if(!j&&Math.abs(fe)>5&&(j=!0,(he=window.getSelection())==null||he.removeAllRanges(),S.classList.add("is-dragging-scroll")),j){_e.preventDefault(),S.scrollTop=B-fe;const Ce=performance.now(),We=Ce-G;We>8&&(pe=(_e.clientY-de)/We,de=_e.clientY,G=Ce)}},D=_e=>{if(A)if(A=!1,window.removeEventListener("pointermove",ee),window.removeEventListener("pointerup",D),window.removeEventListener("pointercancel",D),j){const fe=he=>{he.stopPropagation(),he.preventDefault()};if(window.addEventListener("click",fe,{capture:!0,once:!0}),setTimeout(()=>{window.removeEventListener("click",fe,{capture:!0}),S.classList.remove("is-dragging-scroll")},50),Math.abs(pe)>.15){let he=pe;const Ce=()=>{Math.abs(he)>.03&&!A?(S.scrollTop-=he*14,he*=.92,ce=requestAnimationFrame(Ce)):ce=null};ce=requestAnimationFrame(Ce)}j=!1}else S.classList.remove("is-dragging-scroll")};S.addEventListener("pointerdown",Ge)}function Ci(){ri(t),ri(M),ri(T),ri(P),ri(yt);const S=(A,q)=>{A.addEventListener("wheel",B=>{q.contains(B.target)||(q.scrollTop+=B.deltaY,B.preventDefault())},{passive:!1})};S(f,M),S(x,T),S(E,P),S(Nt,yt)}function nr(S){if(S==="map"){d.innerHTML='<span class="btn-text">Vissza</span>',d.setAttribute("title",N?"Visszatérés a hajszáloptikás térképre":"Térkép Alaphelyzet (Centrálás és 100% Zoom)"),p.innerHTML='<span class="btn-text">Térképtár</span>',p.setAttribute("title","Kartográfiai Térképtár Gyorslista"),le.innerHTML="−",Le.innerHTML="+",le.setAttribute("title","Kicsinyítés (Zoom -) · Tartsd nyomva a folyamatos kicsinyítéshez"),Le.setAttribute("title","Nagyítás (Zoom +) · Tartsd nyomva a folyamatos nagyításhoz");const A=i.getActiveMap(),q=i.mapEngine.getCurrentCoordinates();c.innerHTML='<span class="display-main-line">'+(A?A.title:"HAJSZÁLOPTIKÁS TÉRKÉP")+'</span><span class="display-sub-line">🧭 '+q+"</span>"}else{d.innerHTML='<span class="btn-text">Könyvjelzők</span>',d.setAttribute("title","Könyvjelzők és Jegyzetek Megnyitása"),p.innerHTML='<span class="btn-text">Fejezetek</span>',p.setAttribute("title","Fejezetválasztó Gyorslista"),le.innerHTML="◀",Le.innerHTML="▶",le.setAttribute("title","Hátra Léptetés (Előző szó)"),Le.setAttribute("title","Előre Léptetés (Következő szó)");const A=i.getActiveBook(),q=i.getState();if(A&&(S==="read"||S==="read_listen"||S==="audio_dream")){const B=A.chapters[q.activeChapterIndex],j=Ur(A.title,B?B.title:"Fejezet",q.activeChapterIndex);let de=j.sub;if((S==="read_listen"||S==="audio_dream")&&!q.isPlaying){const G=(q.selectedSingleVoice||"ferenc").toLowerCase(),pe=gr.find(Ge=>Ge.id===G),ce=pe?pe.name:G.toUpperCase();de+=" · 🎙️ "+ce+" (Indítás: ▶)"}c.innerHTML='<span class="display-main-line">'+j.main+'</span><span class="display-sub-line">'+de+"</span>"}else c.innerHTML='<span class="display-main-line">THE LET-LIBRARY MACHINE</span><span class="display-sub-line">v3.2 Master Console</span>';Xe.style.display="none",Nt.style.display="none",N=!1}if(sn(),H){const A=S==="read"||S==="read_listen"||S==="audio_dream";H.classList.toggle("disabled",!A)}}o.addEventListener("dblclick",S=>{const A=i.getState();A.mode==="map"||A.mode==="read"||A.mode==="read_listen"||S.target.closest(".card-action-btn")||S.target.closest(".bookmark-modal-overlay")||i.handleContentTap()});let yi=null,Un=null;function Pi(S){N||i.getState().mode!=="map"||(dn(),S==="in"?i.mapEngine.zoomIn(.12):i.mapEngine.zoomOut(.12),Nn(),yi=setTimeout(()=>{Un=setInterval(()=>{S==="in"?i.mapEngine.zoomIn(.045):i.mapEngine.zoomOut(.045),Nn()},35)},260))}function dn(){yi&&(clearTimeout(yi),yi=null),Un&&(clearInterval(Un),Un=null),setTimeout(()=>{},40)}le.addEventListener("mousedown",S=>{i.getState().mode==="map"&&!N&&(S.preventDefault(),Pi("out"))}),le.addEventListener("touchstart",S=>{i.getState().mode==="map"&&!N&&(S.preventDefault(),Pi("out"))},{passive:!1}),le.addEventListener("click",S=>{if(S.stopPropagation(),N){yt.scrollBy({top:-120,behavior:"smooth"});return}if(i.getState().mode==="map")return;const A=Math.max(120,Math.round(n.clientHeight*.84));if(n.scrollTop>24)n.scrollBy({top:-A,behavior:"smooth"});else{const q=i.getState();q.activeChapterIndex>0&&(u=1,i.loadChapter(q.activeChapterIndex-1,!1))}}),Le.addEventListener("mousedown",S=>{i.getState().mode==="map"&&!N&&(S.preventDefault(),Pi("in"))}),Le.addEventListener("touchstart",S=>{i.getState().mode==="map"&&!N&&(S.preventDefault(),Pi("in"))},{passive:!1}),Le.addEventListener("click",S=>{if(S.stopPropagation(),N){yt.scrollBy({top:120,behavior:"smooth"});return}if(i.getState().mode==="map")return;const A=Math.max(120,Math.round(n.clientHeight*.84));if(n.scrollTop+n.clientHeight<n.scrollHeight-24)n.scrollBy({top:A,behavior:"smooth"});else{const q=i.getState(),B=i.getActiveBook();B&&q.activeChapterIndex<B.chapters.length-1&&(u=0,i.loadChapter(q.activeChapterIndex+1,!1))}}),le.addEventListener("mouseup",dn),le.addEventListener("mouseleave",dn),le.addEventListener("touchend",dn),le.addEventListener("touchcancel",dn),Le.addEventListener("mouseup",dn),Le.addEventListener("mouseleave",dn),Le.addEventListener("touchend",dn),Le.addEventListener("touchcancel",dn),window.addEventListener("mouseup",dn),window.addEventListener("touchend",dn),qe.addEventListener("input",()=>{const S=parseInt(qe.value,10)/100;He.textContent=`${qe.value}%`,i.setBgmVolume(S)}),ae.addEventListener("input",()=>{const S=parseInt(ae.value,10)/100;$e.textContent=`${ae.value}%`,i.setVoiceVolume(S)}),we==null||we.addEventListener("input",()=>{const S=parseInt(we.value,10),A=Math.round((1+S*.01)*10)/10;Pe&&(Pe.textContent=S===0?"1.0×":`${A.toFixed(1)}×`),i.setPlaybackRate(A),e.style.setProperty("--reader-speed-scale",`${A}`)}),we==null||we.addEventListener("dblclick",()=>{we.value="0",Pe&&(Pe.textContent="1.0×"),i.setPlaybackRate(1),e.style.setProperty("--reader-speed-scale","1.0")}),H==null||H.addEventListener("click",S=>{S.stopPropagation(),!H.classList.contains("disabled")&&i.togglePlayPause()});function sn(){if(!te)return;f.style.display==="flex"||x.style.display==="flex"||E.style.display==="flex"?(te.classList.remove("disabled"),te.setAttribute("title","Visszatérés a Bázisra (B - Basis)")):i.getState().mode==="browse"?(te.classList.add("disabled"),te.setAttribute("title","Már a Letkristály Adattárban vagy (Basis)")):(te.classList.remove("disabled"),te.setAttribute("title","Visszatérés a Letkristály Adattárba (B - Basis)"))}d.addEventListener("click",S=>{if(S.stopPropagation(),i.getState().mode==="map"){N?ir():kr();return}if(f.style.display==="flex"){f.style.display="none",sn();return}x.style.display="none",E.style.display="none",$n(g.value),f.style.display="flex",sn()}),p.addEventListener("click",S=>{if(S.stopPropagation(),i.getState().mode==="map"){if(E.style.display==="flex"){E.style.display="none",sn();return}f.style.display="none",x.style.display="none",Dr(),E.style.display="flex",sn();return}if(x.style.display==="flex"){x.style.display="none",sn();return}f.style.display="none",E.style.display="none",Ds(),x.style.display="flex",sn()}),[f,x,E].forEach(S=>{S.addEventListener("click",A=>A.stopPropagation()),S.addEventListener("dblclick",A=>A.stopPropagation()),S.addEventListener("mousedown",A=>A.stopPropagation()),S.addEventListener("touchstart",A=>A.stopPropagation(),{passive:!0})}),document.addEventListener("click",S=>{const A=S.target;!(A!=null&&A.closest(".scroll-voice-dropdown"))&&!(A!=null&&A.closest(".dream-stage-dropdown"))&&!(A!=null&&A.closest('[data-action="listen"]'))&&!(A!=null&&A.closest('[data-action="dream"]'))&&(document.querySelectorAll(".scroll-voice-dropdown, .dream-stage-dropdown").forEach(q=>q.remove()),document.querySelectorAll('[data-action="listen"].active-dropdown, [data-action="dream"].active-dropdown').forEach(q=>q.classList.remove("active-dropdown")))}),g.addEventListener("input",()=>{$n(g.value)}),m.addEventListener("click",()=>{const S=i.getActiveBook();if(!S){alert("Nincs aktív könyv betöltve.");return}const A=prompt("Könyvjelző elnevezése:");if(!A)return;const q=prompt("Személyes jegyzet a könyvjelzőhöz:")||"",B=Bt(),j=S.chapters[i.getState().activeChapterIndex];i.bookmarkEngine.addBookmark({bookId:S.id,chapterIndex:i.getState().activeChapterIndex,chapterTitle:j?j.title:"Fejezet",wordIndex:B.wordIdx,charOffset:B.wordIdx*6,quoteSnippet:B.quoteSnippet,title:A,note:q,audioTimestamp:i.audioMixer.getCurrentTime(),scrollRatio:B.scrollRatio,isAuto:!1}),$n(g.value)});function Nn(){const S=i.mapEngine.getZoom(),A=i.mapEngine.getPan();Ze.style.transform=`translate(${A.x}px, ${A.y}px) scale(${S})`}function ir(){N&&(N=!1,Nt.style.display="none",le.innerHTML="−",Le.innerHTML="+",d.setAttribute("title","Térkép Alaphelyzet (Centrálás és 100% Zoom)"))}function kr(){i.mapEngine.resetZoom(),Ze.style.transition="transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1)",Nn(),setTimeout(()=>{Ze.style.transition=""},360)}s.addEventListener("mousedown",S=>{N||i.mapEngine.startDrag(S.clientX,S.clientY)}),window.addEventListener("mousemove",S=>{N||(i.mapEngine.dragMove(S.clientX,S.clientY),Nn())}),window.addEventListener("mouseup",()=>{i.mapEngine.endDrag()}),i.mapEngine.onTargetChanged((S,A,q,B)=>{const j=i.getActiveMap(),de=S&&S.coordinates?S.coordinates:A;let G=j?j.title:"HAJSZÁLOPTIKÁS TÉRKÉP";S?G=S.name:q&&(G=`📍 ${q.name}`);const pe=B?` | 🏔️ ${B.name} (${B.range})`:"";if(c.innerHTML='<span class="display-main-line">'+G+'</span><span class="display-sub-line">🧭 '+de+pe+"</span>",S)At=S,Tt=null,ht.textContent=S.name,pt.textContent=S.dangerLevel||"Ismeretlen",nt.innerHTML=us(S.treasureNote||"Expedíciós navigációs pont."),S.treasureNote&&S.treasureNote.length>85?Lt.style.display="flex":Lt.style.display="none",Xe.style.display="flex";else if(q){At=null,Tt=q,ht.textContent=q.name;const ce=q.dangerRating===1?"Békés Terület":q.dangerRating===2?"Fokozott Óvatosság":q.dangerRating===3?"Halálos Veszély":"Misztikus Anomália";pt.textContent=`${ce} (${q.dangerRating}/4)`,nt.textContent=q.description||"Feltérképezett földrajzi vektorterület.",q.description&&q.description.length>85?Lt.style.display="flex":Lt.style.display="none",Xe.style.display="flex"}else B?(At=null,Tt=null,ht.textContent=`🏔️ ${B.name}`,pt.textContent=`Tengerszint: ${B.range}`,nt.textContent=B.tooltip,Lt.style.display="none",Xe.style.display="flex"):(At=null,Tt=null,N||(Xe.style.display="none"))}),Ft.addEventListener("click",S=>{var A;if(S.stopPropagation(),At){N=!0,pn.textContent=At.name,Ot.textContent=`${At.dangerLevel} · Szél: ${At.windDirection||"Változó"} · ${At.coordinates||""}`;const q=us(At.treasureNote||"Nincs rögzített expedíciós bejegyzés."),B=(A=At.narrativeHook)!=null&&A.entryNarrativeText?`<p><strong>Belépési Narratíva:</strong> ${us(At.narrativeHook.entryNarrativeText)}</p>`:"";rn.innerHTML=`
        <p><strong>Navigátori Napló:</strong> ${q}</p>
        ${B}
        <p>A hajszáloptikás célkereszt jelenleg pontosan a horgony rögzített koordinátájára fókuszál. A körzetben található mélységvonalak és áramlatok fokozott figyelmet követelnek a vitorlázattól.</p>
      `,Nt.style.display="flex",d.setAttribute("title","Visszatérés a hajszáloptikás térképre")}else if(Tt){N=!0;const q=Tt.dangerRating===1?"Békés Terület":Tt.dangerRating===2?"Fokozott Óvatosság":Tt.dangerRating===3?"Halálos Veszély":"Misztikus Anomália";pn.textContent=`📍 ${Tt.name}`,Ot.textContent=`Veszélyességi szint: ${q} (${Tt.dangerRating}/4) · Elhatároló szín: ${Tt.colorKey.toUpperCase()}`,rn.innerHTML=`
        <p><strong>Földrajzi és Környezeti Leírás:</strong></p>
        <p>${Tt.description||"Nincs rögzített részletes leírás ehhez a vektorterülethez."}</p>
        <p><em>Ez a terület a 4. (Láthatatlan Vektorozó) rétegen került elhatárolásra a térképészeti kánon szerint.</em></p>
      `,Nt.style.display="flex",d.setAttribute("title","Visszatérés a hajszáloptikás térképre")}}),Nt.addEventListener("dblclick",S=>{S.stopPropagation(),ir()});function rr(S){return Math.hypot(S[0].clientX-S[1].clientX,S[0].clientY-S[1].clientY)}window.addEventListener("touchstart",S=>{S.touches.length===2?(vt=rr(S.touches),bt=i.mapEngine.getZoom(),Re=Qt,It=!!S.target.closest("#reader-lens-container")):S.touches.length===1&&i.getState().mode==="map"&&!N&&S.target.closest("#view-map")&&i.mapEngine.startDrag(S.touches[0].clientX,S.touches[0].clientY)},{passive:!1}),window.addEventListener("touchmove",S=>{if(S.touches.length===2&&vt>0){const q=rr(S.touches)/vt;It&&i.getState().mode==="map"&&!N?(i.mapEngine.setZoom(bt*q),Nn()):It||(Qt=Math.max(.65,Math.min(1.4,Re*q)),e.style.transform=`scale(${Qt})`),S.preventDefault()}else S.touches.length===1&&i.getState().mode==="map"&&!N&&(i.mapEngine.dragMove(S.touches[0].clientX,S.touches[0].clientY),Nn())},{passive:!1}),window.addEventListener("touchend",S=>{S.touches.length<2&&(vt=0),S.touches.length===0&&i.getState().mode==="map"&&i.mapEngine.endDrag()}),i.onStateChange(S=>{f.style.display="none",x.style.display="none",E.style.display="none",t.style.display=S.mode==="browse"?"flex":"none",n.style.display=S.mode==="read"||S.mode==="read_listen"?"flex":"none",r.style.display=S.mode==="audio_dream"?"block":"none",s.style.display=S.mode==="map"?"block":"none",o.classList.toggle("mode-map",S.mode==="map"),nr(S.mode),H&&re&&(S.isPlaying?(re.textContent="⏸",H.classList.remove("is-paused"),H.setAttribute("title","Szüneteltetés (Kísérő szinkron és animációk megállítása)")):(re.textContent="▶",H.classList.add("is-paused"),H.setAttribute("title","Folytatás (Kísérő szinkron és animációk indítása)"))),(S.mode==="read"||S.mode==="read_listen")&&bn(),S.mode==="map"&&i.getActiveMap()?(Ut.src=i.getActiveMap().imageUrl,Nn(),i.mapEngine.evaluateTarget(),St(i.getActiveMap())):ze(),qt(),Vt(S.mode)}),i.guideEngine.onWordFocus(S=>{a.querySelectorAll(".word-token:not(.invisible-line-filler)").forEach(q=>{const B=q;parseInt(B.dataset.index||"-1",10)===S?(B.classList.add("focused"),B.style.transform="scale(1.15)"):(B.classList.remove("focused"),B.style.transform="")})}),i.guideEngine.onPageTurn(()=>{bn()}),window.addEventListener("keydown",S=>{const A=S.target;if(!(A&&(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable))&&(S.key==="Backspace"||S.key==="Escape")){if(oe&&oe.style.display==="flex"){S.preventDefault(),un(!0);return}if(ke&&ke.style.display==="flex"){S.preventDefault(),ke.style.display="none";return}if(f.style.display==="flex"){S.preventDefault(),f.style.display="none",sn();return}if(x.style.display==="flex"){S.preventDefault(),x.style.display="none",sn();return}if(E.style.display==="flex"){S.preventDefault(),E.style.display="none",sn();return}i.getState().mode==="map"&&(S.preventDefault(),N?ir():kr())}}),window.addEventListener("resize",()=>{(i.getState().mode==="read"||i.getState().mode==="read_listen")&&bn()});const y=document.getElementById("map-route-svg-overlay"),U=document.getElementById("mapbook-route-hud"),Y=document.getElementById("mapbook-stage-select"),V=document.getElementById("btn-mapbook-play-route"),K=document.getElementById("btn-mapbook-prev-stage"),Ae=document.getElementById("btn-mapbook-next-stage"),Fe=document.getElementById("mapbook-route-status"),be=document.getElementById("mapbook-cut-effect-overlay");let Se=[],Oe=0,Ke=null,tt=!1;function ze(){Ke!==null&&(cancelAnimationFrame(Ke),Ke=null),tt=!1,V&&(V.textContent="▶ 2D Utazás")}function it(S){if(!y)return;const A=i.getActiveMap();if(!A){y.innerHTML="";return}let q="";if(Se.forEach((B,j)=>{const de=j===Oe,G=B.fromAnchor.xPercent,pe=B.fromAnchor.yPercent,ce=B.toAnchor.xPercent,Ge=B.toAnchor.yPercent,ee=(G+ce)/2,D=(pe+Ge)/2-3.5;q+=`<path d="M ${G} ${pe} Q ${ee} ${D} ${ce} ${Ge}" fill="none" stroke="${de?"#fbbf24":"rgba(56, 189, 248, 0.55)"}" stroke-width="${de?"0.65":"0.38"}" stroke-dasharray="${de?"1.2 0.6":"0.8 0.8"}" />`}),A.anchors.forEach(B=>{q+=`<circle cx="${B.xPercent}" cy="${B.yPercent}" r="0.85" fill="#0f172a" stroke="#f59e0b" stroke-width="0.28" />`}),S){const B=1.2+S.progress%.25*5;q+=`<circle cx="${S.x}" cy="${S.y}" r="${B.toFixed(2)}" fill="none" stroke="rgba(251, 191, 36, 0.65)" stroke-width="0.22" />`,q+=`<text x="${S.x}" y="${S.y}" text-anchor="middle" dominant-baseline="central" font-size="3.6">${S.emoji}</text>`}else if(Se[Oe]){const B=Se[Oe];q+=`<text x="${B.fromAnchor.xPercent}" y="${B.fromAnchor.yPercent}" text-anchor="middle" dominant-baseline="central" font-size="3.1">${B.vehicleEmoji}</text>`}y.innerHTML=q}function wt(S){if(ze(),S<0||S>=Se.length)return;Oe=S,Y&&(Y.value=String(S));const A=Se[S];tt=!0,V&&(V.textContent="⏹ Állj"),Fe&&(Fe.textContent=`${A.vehicleEmoji} ${A.fromAnchor.name} → ${A.toAnchor.name} (${A.bgMusicCue})`),wl(A.sfxCue),be&&(be.textContent=`✦ ${A.vehicleEmoji} ${A.fromAnchor.name} ➔ ${A.toAnchor.name} ✦`,be.classList.add("active"),setTimeout(()=>{be.classList.remove("active")},480)),ht.textContent=`${A.vehicleEmoji} ${A.stageNumber}. Útszakasz: ${A.fromAnchor.name} → ${A.toAnchor.name}`,pt.textContent=`${A.vehicleLabel} · 🎵 ${A.bgMusicCue}`,nt.innerHTML=us(A.narrationText),Xe.style.display="flex";const q=A.narrationText.replace(/[😤🤫😂⚡🌊🤔😨👑😢🔥🎶⚓]/gu,"").trim();q&&Vc(q,"ferenc");const B=Math.max(2e3,A.durationSec*1e3),j=performance.now(),de=A.fromAnchor.xPercent,G=A.fromAnchor.yPercent,pe=A.toAnchor.xPercent,ce=A.toAnchor.yPercent,Ge=(de+pe)/2,ee=(G+ce)/2-3.5,D=_e=>{if(!tt)return;const fe=Math.min(1,(_e-j)/B),he=1-fe,Ce=he*he*de+2*he*fe*Ge+fe*fe*pe,We=he*he*G+2*he*fe*ee+fe*fe*ce;it({x:Ce,y:We,emoji:A.vehicleEmoji,progress:fe}),fe<1?Ke=requestAnimationFrame(D):(tt=!1,Ke=null,wl("ship_bell_toll"),V&&(V.textContent="▶ 2D Utazás"),Fe&&(Fe.textContent=`⚓ Megérkezés: ${A.toAnchor.name}`))};Ke=requestAnimationFrame(D)}function St(S){if(ze(),Se=Tl(S),Oe=0,!(!U||!Y)){if(Se.length===0){U.style.display="none",it();return}U.style.display="flex",Y.innerHTML=Se.map((A,q)=>`<option value="${q}">${A.stageNumber}. ${A.vehicleEmoji} ${A.fromAnchor.name} → ${A.toAnchor.name}</option>`).join(""),Fe&&(Fe.textContent=`${Se.length} gráfpont-útszakasz`),it()}}Y==null||Y.addEventListener("change",S=>{S.stopPropagation(),Oe=parseInt(Y.value||"0",10)||0,it()}),V==null||V.addEventListener("click",S=>{S.stopPropagation(),tt?ze():wt(Oe)}),K==null||K.addEventListener("click",S=>{if(S.stopPropagation(),Se.length===0)return;const A=(Oe-1+Se.length)%Se.length;wt(A)}),Ae==null||Ae.addEventListener("click",S=>{if(S.stopPropagation(),Se.length===0)return;const A=(Oe+1)%Se.length;wt(A)}),[U].forEach(S=>{S==null||S.addEventListener("mousedown",A=>A.stopPropagation()),S==null||S.addEventListener("touchstart",A=>A.stopPropagation(),{passive:!0}),S==null||S.addEventListener("click",A=>A.stopPropagation())});async function gt(S=!1){try{const{maps:A,books:q,abrigoOverride:B}=await Ag();if(B){const j=Ct.findIndex(de=>de.id==="canon_map_abrigo_master"||de.id===B.id);j>=0?Ct[j]=B:Ct.unshift(B)}A.forEach(j=>{const de=Ct.findIndex(G=>G.id===j.id);de>=0?Ct[de]=j:Ct.unshift(j)}),q.forEach(j=>{const de=Rt.findIndex(G=>G.id===j.id);de>=0?Rt[de]=j:Rt.unshift(j)}),Be(),S&&F&&(F.textContent=`💿 OPFS Monk Virtuális Lemez szinkronizálva (${Rt.length} könyv · ${Ct.length} térkép)`)}catch(A){console.warn("OPFS Monk Lemez szinkron figyelmeztetés:",A)}}function Kt(){const S=document.getElementById("ecosystem-file-input"),A=document.getElementById("btn-import-ecosystem-file"),q=document.getElementById("btn-sync-monk-disk");if(A==null||A.addEventListener("click",B=>{B.stopPropagation(),S==null||S.click()}),S==null||S.addEventListener("change",async B=>{var de;const j=(de=B.target.files)==null?void 0:de[0];if(j){try{const G=await Eg(j);if(G.map){const pe=Ct.findIndex(ce=>ce.id===G.map.id);pe>=0?Ct[pe]=G.map:Ct.unshift(G.map)}if(G.book){const pe=Rt.findIndex(ce=>ce.id===G.book.id);pe>=0?Rt[pe]=G.book:Rt.unshift(G.book)}Be(),G.map?i.loadMap(G.map):G.book&&(i.loadBook(G.book,0,0),i.setMode("read"))}catch(G){alert((G==null?void 0:G.message)||"Hiba a fájl beolvasásakor.")}S.value=""}}),q==null||q.addEventListener("click",B=>{B.stopPropagation(),gt(!0)}),typeof BroadcastChannel<"u")try{const B=new BroadcastChannel("kryst_ecosystem_bridge");B.onmessage=()=>{gt(!0)}}catch{}gt(!1)}function Ie(S){if(window.parent&&window.parent!==window)try{window.parent.postMessage(S,"*")}catch{}if(window.opener&&!window.opener.closed)try{window.opener.postMessage(S,"*")}catch{}}function Vt(S){if(S==="map"){const A=i.getActiveMap();Ie({type:"KRYST_ACTIVE_LIBRARY_ITEM_CHANGED",mode:S,descriptor:A?{itemType:"map",libraryKey:A.libraryKey||A.id,id:A.id,title:A.title,fileId:A.fileId,isUserOwned:!!A.isUserOwned,isPendingPapat:!!A.isPendingPapat}:null});return}if(S==="read"||S==="read_listen"||S==="audio_dream"){const A=i.getActiveBook();Ie({type:"KRYST_ACTIVE_LIBRARY_ITEM_CHANGED",mode:S,descriptor:A?{itemType:A.sourceKind||A.type||"book",libraryKey:A.libraryKey||A.id,id:A.id,title:A.title,author:A.author,copyCode:A.copyCode,scrollToken:A.scrollToken,logId:A.logId,downloadLink:A.downloadLink,workId:A.workId,isUserOwned:!!A.isUserOwned}:null});return}Ie({type:"KRYST_ACTIVE_LIBRARY_ITEM_CHANGED",mode:S,descriptor:null})}function ft(S,A,q){let B=mt(String(S||""));const j=[],de=new Set,G={},pe=fe=>{if(!q||!fe)return null;if(q[fe])return q[fe];const he=fe.split("/").pop()||fe;if(q[he])return q[he];const Ce=he.replace(/\.[^/.]+$/,"")+".png";return q[Ce]?q[Ce]:null};if(q&&Object.keys(q).length>0&&B)for(const[fe,he]of Object.entries(q))he&&(B=B.split(`Images/${fe}`).join(he),B=B.split(`"${fe}"`).join(`"${he}"`));const ce=new Set(["float","clear","text-align","text-indent","margin","margin-top","margin-right","margin-bottom","margin-left","padding","padding-left","width","max-width","font-weight","font-style","text-decoration","vertical-align","display"]);let Ge=[],ee="";if(B.trim()){const he=new DOMParser().parseFromString(B,"text/html");Array.from(he.querySelectorAll("meta[name]")).forEach(We=>{const Ne=String(We.getAttribute("name")||"").toLowerCase().trim(),st=String(We.getAttribute("content")||"").trim();st&&(Ne==="author"||Ne==="dc.creator"?G.Szerző=st:Ne==="description"||Ne==="dc.description"?G.Leírás=st.slice(0,160):Ne==="publisher"||Ne==="dc.publisher"?G.Kiadó=st:Ne==="keywords"||Ne==="subject"?G.Téma=st:(Ne==="language"||Ne==="dc.language")&&(G.Nyelv=st))}),he.body&&(he.body.querySelectorAll("script, iframe, object, embed, link, style, meta").forEach(Ne=>Ne.remove()),he.body.querySelectorAll("img").forEach(Ne=>{let st=String(Ne.getAttribute("src")||"").trim();const Wt=pe(st);Wt&&(st=Wt,Ne.setAttribute("src",Wt)),st&&(st.indexOf("data:image/")!==0&&st.indexOf("http://")!==0&&st.indexOf("https://")!==0||de.has(st)||(de.add(st),j.push({src:st,alt:String(Ne.getAttribute("alt")||"Illusztráció").trim()||"Illusztráció"})))}),he.body.querySelectorAll("*").forEach(Ne=>{Array.from(Ne.attributes).forEach(Wt=>{const at=Wt.name.toLowerCase();(at.indexOf("on")===0||(at==="href"||at==="src")&&/^\s*javascript:/i.test(Wt.value))&&Ne.removeAttribute(Wt.name)});const st=Ne.getAttribute("style");if(st){const Wt=st.split(";").map(at=>at.trim()).filter(Boolean).filter(at=>{const an=at.indexOf(":");if(an===-1)return!1;const Ht=at.slice(0,an).trim().toLowerCase();return ce.has(Ht)});Wt.length>0?Ne.setAttribute("style",Wt.join("; ")):Ne.removeAttribute("style")}}),he.body.querySelectorAll("p").forEach(Ne=>{const st=(Ne.textContent||"").trim();/^[–—―\-„«]/.test(st)&&Ne.classList.add("kryst-dialogue")}),Ge=Array.from(he.body.querySelectorAll("p, h1, h2, h3, h4, h5, h6, li, blockquote")).map(Ne=>(Ne.textContent||"").replace(/\s+/g," ").trim()).filter(Ne=>Ne.length>0),Ge.length===0&&(Ge=(he.body.textContent||A||"").trim().split(/\n+/).map(st=>st.replace(/\s+/g," ").trim()).filter(st=>st.length>0)),ee=he.body.innerHTML.trim())}else A&&(Ge=String(A).split(/\n+/).map(fe=>fe.replace(/\s+/g," ").trim()).filter(fe=>fe.length>0));Ge.length===0&&(Ge=j.length>0?["(Illusztrált fejezet)"]:["(Üres fejezet)"]),ee||(ee=Ge.map(fe=>`<p${/^[–—―\-„«]/.test(fe)?' class="kryst-dialogue"':""}>${Ee(fe)}</p>`).join(`
`));const D=[];let _e=0;for(const fe of Ge){const he=fe.match(/[^.!?…]+[.!?…]*|[^.!?…]+/g)||[fe];for(const Ce of he){const We=Ce.trim();We&&(D.push({text:We,startSec:_e*4,endSec:(_e+1)*4,speakerId:"narrator"}),_e++)}}return D.length===0&&D.push({text:Ge[0],startSec:0,endSec:4,speakerId:"narrator"}),{paragraphs:Ge,tokens:D,images:j,sanitizedHtml:ee,metadata:G}}function kn(S){var B;if(!v||!$||ue.length===0)return;const A=Math.max(0,Math.min(S,ue.length-1)),q=ue[A];if(v.src=q.src,v.alt=q.alt||"Illusztráció",Ye){const j=((B=i.getActiveBook())==null?void 0:B.title)||"Kötet";Ye.textContent=`🖼️ ${j} (${A+1}/${ue.length})${q.alt?" · "+q.alt:""}`}$.innerHTML="",ue.forEach((j,de)=>{const G=document.createElement("button");G.type="button",G.className="chapter-media-thumb-btn"+(de===A?" active":""),G.title=j.alt||`Kép #${de+1}`,G.innerHTML=`<img src="${j.src}" alt="${(j.alt||"").replace(/"/g,"&quot;")}">`,G.addEventListener("click",pe=>{pe.stopPropagation(),kn(de)}),$.appendChild(G)})}function qt(){const S=i.getState(),A=i.getActiveBook(),q=[],B=new Set;if(A&&(S.mode==="read"||S.mode==="read_listen")){A.coverUrl&&(B.add(A.coverUrl),q.push({src:A.coverUrl,alt:"Borító"}));const j=A.chapters[S.activeChapterIndex];j&&Array.isArray(j.images)&&j.images.forEach(de=>{de&&de.src&&!B.has(de.src)&&(B.add(de.src),q.push(de))})}ue=q,!(S.mode==="read"||S.mode==="read_listen")&&ke&&(ke.style.display="none")}function Li(){R==null||R.addEventListener("click",S=>{S.stopPropagation(),ke&&(ke.style.display="none")}),ke==null||ke.addEventListener("contextmenu",S=>(S.preventDefault(),!1)),ke==null||ke.addEventListener("click",S=>S.stopPropagation()),ke==null||ke.addEventListener("dblclick",S=>S.stopPropagation())}function en(S,A,q,B){oe&&(Te&&(Te.textContent=S),ne&&(ne.textContent=A),xe&&(xe.textContent=B?"⚠️":"💎",xe.style.animation=B?"none":"krystPulseGlow 1.3s ease-in-out infinite"),ie&&(ie.style.display="inline-flex"),oe.style.display="flex")}function un(S=!1){me&&(clearTimeout(me),me=null),oe&&(oe.style.display="none"),S&&(I=null,se=null,Q=null)}function dt(S){try{const A=String(S||"").replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/,"").trim();if(!A||A.length<32)return null;const q=atob(A),B=new Uint8Array(q.length);for(let j=0;j<q.length;j++)B[j]=q.charCodeAt(j);return B.buffer}catch{return null}}async function Et(S,A,q,B,j=0,de=0){if(S.inPlay)return;if(!S.needsHydration&&S.chapters&&S.chapters.length>0){if(A==="listen"){const ce=(q||"ferenc").toLowerCase();i.prepareBookForAudio(S,ce,j,de)}else A==="dream"?(i.stopAllAudio(!1),i.loadBook(S,j,de),i.setMode(B==="stage_3d"?"audio_dream":"read_listen")):(i.stopAllAudio(!1),i.loadBook(S,j,de),i.setMode("read"));Vt(i.getState().mode);return}const G=String(S.libraryKey||S.id),pe={itemType:S.sourceKind||S.type||"book",libraryKey:G,id:S.id,title:S.title,author:S.author,copyCode:S.copyCode,scrollToken:S.scrollToken,logId:S.logId,downloadLink:S.downloadLink,workId:S.workId};me&&(clearTimeout(me),me=null),I=G,se=pe,Q={openMode:A,voiceId:q,dreamChoice:B,chapterIndex:j,wordIndex:de},en("LETkristály kiolvasása...",`«${S.title}» betöltése az OPFS gyorsítótárból / P2P & Drive tárhelyről...`,!0,!1),me=setTimeout(()=>{I===G&&en("⏳ Lassú kapcsolat / P2P letöltés",`«${S.title}» még töltődik (nagy terjedelmű mű esetén több időt igényelhet). Várhatsz tovább, vagy átválthatsz a B-verzióra.`,!0,!0)},6e4),Ie({type:"KRYST_REQUEST_LIBRARY_ITEM_CONTENT",requestKey:G,descriptor:pe})}async function zt(S,A="map"){if(!S.needsHydration&&S.imageUrl){if(A==="ebook"){const j=ws(S);i.stopAllAudio(!1),i.loadBook(j,0,0),i.setMode("read")}else if(A==="audiobook"){const j=ws(S);i.prepareBookForAudio(j,"ferenc",0,0)}else i.loadMap(S);Vt(i.getState().mode);return}const q=String(S.libraryKey||S.id),B={itemType:"map",libraryKey:q,id:S.id,title:S.title,fileId:S.fileId,rowIndex:S.rowIndex,isPendingPapat:!!S.isPendingPapat};me&&(clearTimeout(me),me=null),I=q,se=B,Q={openMode:A==="ebook"?"read":A==="audiobook"?"listen":"map",voiceId:A==="audiobook"?"ferenc":void 0},en("Térkép betöltése a Fényasztalra...",`«${S.title}» betöltése az OPFS gyorsítótárból / Drive-ról...`,!0,!1),me=setTimeout(()=>{I===q&&en("⏳ Lassú térkép-betöltés",`«${S.title}» még töltődik. Várhatsz tovább, vagy megnyithatod a B-verzióban (klasszikus képnézőben).`,!0,!0)},6e4),Ie({type:"KRYST_REQUEST_LIBRARY_ITEM_CONTENT",requestKey:q,descriptor:B})}function Mt(S,A,q){const B=Array.isArray(A==null?void 0:A.chapters)&&A.chapters.length>0?A.chapters:A!=null&&A.bodyHtml?[{id:"ch_001",order:1,title:(A==null?void 0:A.title)||"1. Fejezet",html:A.bodyHtml}]:[],j={};A!=null&&A.genre&&(j.Műfaj=String(A.genre)),A!=null&&A.language&&(j.Nyelv=String(A.language));const de=B.map((G,pe)=>{const ce=String(G.title||`${pe+1}. Fejezet`),Ge=ft(String(G.html||G.content||""),G.plainText?String(G.plainText):void 0,A==null?void 0:A.embeddedImages);return Object.assign(j,Ge.metadata),{id:String(G.id||`ch_${pe+1}`),index:pe,title:ce,paragraphs:Ge.paragraphs,tokens:Ge.tokens,images:Ge.images.length>0?Ge.images:void 0,html:Ge.sanitizedHtml}});if(de.length===0){const G="A kézirat tartalma az OPFS Monk Lemezről töltődik...";de.push({id:"ch_001",index:0,title:String((A==null?void 0:A.title)||"Kézirat"),paragraphs:[G],tokens:[{text:G,startSec:0,endSec:4,speakerId:"narrator"}],html:`<p>${Ee(G)}</p>`})}return{id:String((A==null?void 0:A.basicCode)||S),libraryKey:`monastery:${S}`,sourceKind:"monastery",workId:String(S),title:`${q?"🗑️ ":""}${String((A==null?void 0:A.title)||S)}`,author:String((A==null?void 0:A.authorName)||(A==null?void 0:A.author)||"Kalóz Szerző"),type:q?"scroll":(A==null?void 0:A.status)==="PUBLISHED_PRIORI"||A!=null&&A.basicCode?"crystal_book":"scroll",coverUrl:A!=null&&A.coverDataUrl?String(A.coverDataUrl):void 0,chapters:de,metadata:Object.keys(j).length>0?j:void 0,hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc"}}function kt(S){if(!S||typeof S!="object")return;const A=new Map;Rt.forEach(D=>{D.id&&A.set(D.id,D),D.libraryKey&&A.set(D.libraryKey,D)});const q=new Map;Ct.forEach(D=>{D.id&&q.set(D.id,D),D.libraryKey&&q.set(D.libraryKey,D),D.fileId&&q.set(`map:${D.fileId}`,D)});const B=[],j=new Set,de=D=>{const _e=D.libraryKey&&A.get(D.libraryKey)||A.get(D.id);return _e&&!_e.needsHydration&&_e.chapters&&_e.chapters.length>0&&D.needsHydration?{...D,coverUrl:_e.coverUrl||D.coverUrl,chapters:_e.chapters,cachedInOpfs:!0,needsHydration:!1}:D};Array.isArray(S.pendingMonasteryWorks)&&S.pendingMonasteryWorks.forEach(D=>{var Ne,st;if(!D||!D.workId)return;const _e=String(D.workId),fe=`monastery:${_e}`;if(j.has(fe))return;j.add(fe);const he=Array.isArray((Ne=D.krystVault)==null?void 0:Ne.previewChapters)?D.krystVault.previewChapters:[],We=he.length>0?Mt(_e,{title:D.title,authorName:D.author||D.authorEmail,status:D.status,coverDataUrl:(st=D.krystVault)==null?void 0:st.coverDataUrl,chapters:he},!!D.isAntipat):{id:_e,libraryKey:fe,sourceKind:"monastery",workId:_e,title:`${D.isAntipat?"🗑️ ":""}${String(D.title||_e)}`,author:String(D.author||D.authorEmail||"Kalóz Szerző"),type:D.isAntipat?"scroll":"crystal_book",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",needsHydration:!0};We.libraryKey=fe,We.sourceKind="monastery",We.isUserOwned=!0,We.statusLabel=String(D.status||""),We.cachedInOpfs=!We.needsHydration||!!D.cachedInOpfs,B.push(de(We))}),Array.isArray(S.books)&&S.books.forEach(D=>{var We,Ne;if(!D)return;const _e=String(D.downloadLink||D.krystWorkId||D.title||""),fe=String(D.krystWorkId||D.downloadLink||""),he=`book:${_e}`;if(j.has(he))return;j.add(he);const Ce={id:fe||_e,libraryKey:he,sourceKind:"book",isUserOwned:!0,downloadLink:String(D.downloadLink||""),workId:fe,title:String(D.title||"Névtelen Könyv"),author:String(D.author||"Ismeretlen"),type:"crystal_book",coverUrl:(We=D.krystVault)!=null&&We.coverDataUrl?String(D.krystVault.coverDataUrl):void 0,chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};if(Array.isArray((Ne=D.krystVault)==null?void 0:Ne.previewChapters)&&D.krystVault.previewChapters.length>0){const st=Mt(Ce.id,{workId:Ce.id,basicCode:D.downloadLink,title:D.title,authorName:D.author,status:"PUBLISHED_PRIORI",coverDataUrl:D.krystVault.coverDataUrl,chapters:D.krystVault.previewChapters},!1);Ce.chapters=st.chapters,Ce.needsHydration=!1,Ce.cachedInOpfs=!0}B.push(de(Ce))}),Array.isArray(S.copies)&&S.copies.forEach(D=>{var Ce,We;if(!D)return;const _e=String(D.code||""),fe=`copy:${_e||D.title}`;if(j.has(fe))return;j.add(fe);const he={id:`copy_${_e||D.title}`,libraryKey:fe,sourceKind:"copy",isUserOwned:!0,inPlay:!!D.inPlay,copyCode:_e,workId:String(D.krystWorkId||(_e.length>=6?_e.substring(0,6):"")),title:String(D.title||"Névtelen Másolat"),author:String(D.author||"Ismeretlen"),type:"copy",coverUrl:(Ce=D.krystVault)!=null&&Ce.coverDataUrl?String(D.krystVault.coverDataUrl):void 0,chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};if(Array.isArray((We=D.krystVault)==null?void 0:We.previewChapters)&&D.krystVault.previewChapters.length>0){const Ne=Mt(he.id,{workId:he.id,title:D.title,authorName:D.author,status:"PUBLISHED_PRIORI",coverDataUrl:D.krystVault.coverDataUrl,chapters:D.krystVault.previewChapters},!1);he.chapters=Ne.chapters,he.type="copy",he.needsHydration=!1,he.cachedInOpfs=!0}B.push(de(he))}),Array.isArray(S.scrolls)&&S.scrolls.forEach(D=>{if(!D)return;const _e=String(D.token||`${D.title}_${D.fejezet}`),fe=`scroll:${_e}`;if(j.has(fe))return;j.add(fe);const he={id:`scroll_${_e}`,libraryKey:fe,sourceKind:"scroll",isUserOwned:!0,scrollToken:String(D.token||""),copyCode:String(D.copyCode||""),workId:String(D.krystWorkId||""),chapterLabel:String(D.fejezet||""),title:`${String(D.title||"Tekercs")} — ${String(D.fejezet||"")}`,author:String(D.author||"Tekercsmester"),type:"scroll",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};B.push(de(he))}),Array.isArray(S.logs)&&S.logs.forEach(D=>{if(!D||!D.id)return;const _e=String(D.id),fe=`log:${_e}`;if(j.has(fe))return;j.add(fe);const he={id:`log_${_e}`,libraryKey:fe,sourceKind:"log",isUserOwned:!0,logId:_e,chapterLabel:`Napló ID: ${_e}`,title:String(D.name||`Hajónapló (${_e})`),author:"Hajónapló Archívum",type:"scroll",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};B.push(de(he))});const G=[],pe=new Set;[...Array.isArray(S.maps)?S.maps.map(D=>({...D,_pendingPapat:!1})):[],...Array.isArray(S.pendingMaps)?S.pendingMaps.map(D=>({...D,_pendingPapat:!0})):[]].forEach(D=>{if(!D||!D.fileId&&!D.identifier)return;const _e=String(D.fileId||D.identifier),fe=`map:${_e}`;if(pe.has(fe))return;pe.add(fe);const he=q.get(fe)||q.get(`map_${_e}`);if(he&&!he.needsHydration&&he.imageUrl){G.push({...he,libraryKey:fe,isUserOwned:!0,cachedInOpfs:!0,needsHydration:!1,isPendingPapat:!!D._pendingPapat});return}const Ce=String(D.identifier||_e),We=D.date?new Date(D.date).toLocaleDateString("hu-HU"):"";G.push({id:`map_${_e}`,libraryKey:fe,fileId:String(D.fileId||""),isUserOwned:!0,cachedInOpfs:!!D.cachedInOpfs,needsHydration:!D.cachedImageUrl,uploadedAt:We,status:String(D.status||(D._pendingPapat?"elbírálás alatt":"feltöltve")),rowIndex:typeof D.rowIndex=="number"?D.rowIndex:void 0,isPendingPapat:!!D._pendingPapat,title:D._pendingPapat?`⚜️ ${Ce}`:Ce,imageUrl:D.cachedImageUrl?String(D.cachedImageUrl):"",description:D._pendingPapat?`Feltöltő: ${D.email||"Kalóz"} (Papát elbírálásra vár)`:We?`Saját hajózási térkép · Feltöltve: ${We}`:"Saját hajózási térkép",anchors:Array.isArray(D.anchors)?D.anchors:[]})});const Ge=Rt.filter(D=>!D.isUserOwned&&!(D.libraryKey&&j.has(D.libraryKey)));Rt.splice(0,Rt.length,...B,...Ge);const ee=Ct.filter(D=>!D.isUserOwned&&!(D.libraryKey&&pe.has(D.libraryKey)));Ct.splice(0,Ct.length,...G,...ee),ve=!0,Be()}function En(){let S="";const A=new URLSearchParams(window.location.search),q=A.get("workId")||"",B=A.get("trash")==="1";Li(),Me==null||Me.addEventListener("click",G=>{G.stopPropagation(),un(!0)}),ie==null||ie.addEventListener("click",G=>{G.stopPropagation(),se&&Ie({type:"KRYST_FALLBACK_TO_LEGACY_READER",descriptor:se,reason:"user_fallback"}),un(!0)});const j=G=>{var he;const pe=String((G==null?void 0:G.workId)||((he=G==null?void 0:G.bookPackage)==null?void 0:he.workId)||q||"").trim();if(!pe)return;const ce=(G==null?void 0:G.bookPackage)||null;if(!ce)return;const Ge=Array.isArray(ce.chapters)?ce.chapters:[],ee=Ge.reduce((Ce,We)=>Ce+String(We.html||We.content||We.plainText||"").length,0),D=`${pe}::${ce.updatedAt||""}::${Ge.length}::${String(ce.bodyHtml||"").length}::${ee}`;if(D===S)return;S=D;const _e=Mt(pe,ce,B);_e.isUserOwned=!0,_e.cachedInOpfs=!0,_e.needsHydration=!1;const fe=Rt.findIndex(Ce=>Ce.id===_e.id||_e.libraryKey&&Ce.libraryKey===_e.libraryKey);fe>=0?Rt[fe]=_e:Rt.unshift(_e),Be(),i.loadBook(_e,0,0),i.setMode("read"),F&&(F.textContent=`📖 OPFS Kézirat megnyitva: ${_e.title} (${_e.chapters.length} fejezet)`)},de=async G=>{const pe=String((G==null?void 0:G.requestKey)||(G==null?void 0:G.libraryKey)||"");if(me&&(clearTimeout(me),me=null),!(G!=null&&G.success)||G!=null&&G.error){const Ce=String((G==null?void 0:G.error)||"A LETkristály tartalma jelenleg nem érhető el (pl. P2P letöltés vagy hálózati hiba).");G!=null&&G.descriptor&&(se=G.descriptor),en("Hiba a LETkristály betöltésekor",`${Ce} Megpróbálhatod megnyitni a B-verzióban (klasszikus olvasóban).`,!0,!0);return}const ce=I===pe&&Q?Q:{openMode:G.itemKind==="map"?"map":"read"};if(G.itemKind==="map"){const Ce=String(G.imageUrl||G.dataUrl||"").trim();if(!Ce){en("Üres térkép adat","A térképadat nem tartalmazott megjeleníthető képet.",!0,!0);return}const We=Ce.indexOf("data:image")===0||Ce.indexOf("http")===0?Ce:`data:image/png;base64,${Ce}`;let Ne=Ct.find(at=>pe&&at.libraryKey===pe||G.id&&at.id===G.id||G.fileId&&at.fileId===G.fileId);Ne?Ne.imageUrl=We:(Ne={id:String(G.id||`map_${G.fileId||Date.now()}`),libraryKey:pe||`map:${G.fileId||Date.now()}`,fileId:G.fileId?String(G.fileId):void 0,isUserOwned:!0,title:String(G.title||"Hajózási Térkép"),imageUrl:We,description:String(G.description||"Felhasználói térkép a LETkristály Adattárból"),anchors:[]},Ct.unshift(Ne));const st=dt(We);if(st){const at=Rc(st,We);at&&(Array.isArray(at.anchors)&&at.anchors.length>0&&(Ne.anchors=at.anchors),at.baseMapGeometry&&(Ne.baseMapGeometry=at.baseMapGeometry),at.elevationLayer&&(Ne.elevationLayer=at.elevationLayer),at.vectorZoneLayer&&(Ne.vectorZoneLayer=at.vectorZoneLayer),at.narrativeLayer&&(Ne.narrativeLayer=at.narrativeLayer),at.expeditionState&&(Ne.expeditionState=at.expeditionState),at.hierarchy&&(Ne.hierarchy=at.hierarchy),at.canonicalWorldGate&&(Ne.canonicalWorldGate=at.canonicalWorldGate),at.description&&(Ne.description=at.description))}Ne.cachedInOpfs=!0,Ne.needsHydration=!1,Be(),un(!0);const Wt=ce.openMode==="read"?"ebook":ce.openMode==="listen"?"audiobook":"map";await zt(Ne,Wt);return}const Ge=G.embeddedImages&&typeof G.embeddedImages=="object"?G.embeddedImages:void 0;let ee;if(G.coverDataUrl){const Ce=String(G.coverDataUrl).trim();ee=Ce.indexOf("data:")===0||Ce.indexOf("http")===0?Ce:`data:image/png;base64,${Ce}`}const D=Array.isArray(G.chapters)&&G.chapters.length>0?G.chapters:G.htmlContent?[{id:"ch_001",title:G.chapterLabel||G.title||"1. Fejezet",html:String(G.htmlContent)}]:[],_e={};G!=null&&G.metadata&&typeof G.metadata=="object"&&Object.entries(G.metadata).forEach(([Ce,We])=>{We&&(_e[Ce]=String(We))});const fe=D.map((Ce,We)=>{const Ne=ft(String(Ce.html||Ce.content||""),Ce.plainText?String(Ce.plainText):void 0,Ge);return Object.assign(_e,Ne.metadata),{id:String(Ce.id||`ch_${We+1}`),index:We,title:String(Ce.title||`${We+1}. Fejezet`),paragraphs:Ne.paragraphs,tokens:Ne.tokens,images:Ne.images.length>0?Ne.images:void 0,html:Ne.sanitizedHtml}});if(fe.length===0){en("Üres tartalom","A kért LETkristály nem tartalmazott olvasható fejezetet.",!0,!0);return}let he=Rt.find(Ce=>pe&&Ce.libraryKey===pe||G.id&&Ce.id===G.id);he?(he.chapters=fe,ee&&(he.coverUrl=ee),Object.keys(_e).length>0&&(he.metadata=_e),he.cachedInOpfs=!0,he.needsHydration=!1):(he={id:String(G.id||pe||`item_${Date.now()}`),libraryKey:pe||String(G.id||`item_${Date.now()}`),sourceKind:G.itemKind||"book",isUserOwned:!0,title:String(G.title||"Olvasmány"),author:String(G.author||"Kalóz Szerző"),type:G.itemKind==="scroll"||G.itemKind==="log"?"scroll":G.itemKind==="copy"?"copy":"crystal_book",coverUrl:ee,chapters:fe,metadata:Object.keys(_e).length>0?_e:void 0,hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!0,needsHydration:!1},Rt.unshift(he)),Be(),un(!0),await Et(he,ce.openMode==="listen"||ce.openMode==="dream"?ce.openMode:"read",ce.voiceId,ce.dreamChoice,ce.chapterIndex||0,ce.wordIndex||0)};window.addEventListener("message",G=>{const pe=G.data;if(!(!pe||typeof pe!="object")){if(pe.type==="KRYST_STOP_ALL_AUDIO"){i.stopAllAudio(!1);return}if(pe.type==="KRYST_LOAD_MONASTERY_WORK")i.stopAllAudio(!1),j(pe);else if(pe.type==="KRYST_PING_READER")Ie({type:"KRYST_READER_READY",version:"3.3-library-sync",workId:q});else if(pe.type==="KRYST_SYNC_USER_LIBRARY"&&pe.catalog)kt(pe.catalog);else if(pe.type==="KRYST_LOAD_LIBRARY_ITEM_CONTENT")de(pe);else if(pe.type==="KRYST_OPEN_LIBRARY_ITEM"){i.stopAllAudio(!1),pe.catalog&&kt(pe.catalog);const ce=pe.descriptor||pe,Ge=String(ce.libraryKey||"");if(ce.itemType==="map"){let ee=Ct.find(D=>Ge&&D.libraryKey===Ge||ce.fileId&&D.fileId===ce.fileId||ce.id&&D.id===ce.id);if(!ee){const D=String(ce.fileId||ce.id||Date.now());ee={id:String(ce.id||`map_${D}`),libraryKey:Ge||`map:${D}`,fileId:ce.fileId?String(ce.fileId):void 0,isUserOwned:!0,isPendingPapat:!!ce.isPendingPapat,title:String(ce.title||"Hajózási Térkép"),imageUrl:"",description:"Saját hajózási térkép",anchors:[],needsHydration:!0},Ct.unshift(ee),Be()}pe.contentPayload?de({...pe.contentPayload,success:!0,itemKind:"map",requestKey:ee.libraryKey||ee.id}):zt(ee,"map")}else{let ee=Rt.find(D=>Ge&&D.libraryKey===Ge||ce.id&&D.id===ce.id||ce.copyCode&&D.copyCode===ce.copyCode||ce.scrollToken&&D.scrollToken===ce.scrollToken||ce.logId&&D.logId===ce.logId||ce.downloadLink&&D.downloadLink===ce.downloadLink);if(!ee){const D=Ge||`${ce.itemType||"book"}:${ce.copyCode||ce.scrollToken||ce.logId||ce.downloadLink||ce.id||Date.now()}`;ee={id:String(ce.id||D),libraryKey:D,sourceKind:ce.itemType||"book",isUserOwned:!0,copyCode:ce.copyCode,scrollToken:ce.scrollToken,logId:ce.logId,downloadLink:ce.downloadLink,workId:ce.workId,title:String(ce.title||"Olvasmány"),author:String(ce.author||"Kalóz Szerző"),type:ce.itemType==="scroll"||ce.itemType==="log"?"scroll":ce.itemType==="copy"?"copy":"crystal_book",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",needsHydration:!0},Rt.unshift(ee),Be()}pe.contentPayload?de({...pe.contentPayload,success:!0,requestKey:ee.libraryKey||ee.id}):Et(ee,"read")}}}});try{const G=localStorage.getItem("kryst_user_library_catalog_v1");if(G){const pe=JSON.parse(G);kt(pe)}}catch{}q&&Ie({type:"KRYST_REQUEST_MONASTERY_WORK",workId:q,target:"reader",mode:"readonly"}),Ie({type:"KRYST_READER_READY",version:"3.3-library-sync",workId:q}),Ie({type:"KRYST_REQUEST_USER_LIBRARY"})}i.setStatusCallback(S=>{const A=c.querySelector(".display-main-line"),q=c.querySelector(".display-sub-line"),B=i.getActiveBook();A&&B&&(A.textContent=B.title.toUpperCase()),q&&(q.textContent=S)}),window.addEventListener("pagehide",()=>i.stopAllAudio(!1)),window.addEventListener("beforeunload",()=>i.stopAllAudio(!1)),Kn(),tr(),Nr(),Ci(),Qe(),Kt(),En(),Be(),nr("browse"),console.log("💎 [LET-Library Machine v3.2 Master Final] Sikeresen inicializálva a professzionális térképolvasóval!")});
