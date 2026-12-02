var Bc=Object.defineProperty;var zc=(i,e,t)=>e in i?Bc(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var De=(i,e,t)=>zc(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();class Hc{constructor(e=100){De(this,"words",[]);De(this,"currentStartIndex",0);De(this,"visibleWordCount",100);De(this,"isAnimating",!1);De(this,"leadingSpacerLines",0);De(this,"trailingSpacerLines",0);De(this,"inlineSpacerWidth",0);De(this,"anchoredWordIndex",null);this.visibleWordCount=e}setText(e,t=0){if(this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null,!e){this.words=[],this.currentStartIndex=0;return}this.words=e.split(/\s+/).filter(n=>n.length>0),this.currentStartIndex=Math.max(0,Math.min(t,Math.max(0,this.words.length-1)))}getEffectiveCapacity(){return this.visibleWordCount}setVisibleWordCount(e){this.visibleWordCount=Math.max(10,e)}getCandidateTokens(e=260){const t=Math.min(this.currentStartIndex+e,this.words.length),n=[];for(let r=this.currentStartIndex;r<t;r++)n.push({index:r,word:this.words[r],isLastVisible:r===t-1});return n}getVisibleTokens(){const e=Math.min(this.currentStartIndex+this.visibleWordCount,this.words.length),t=[];for(let n=this.currentStartIndex;n<e;n++)t.push({index:n,word:this.words[n],isLastVisible:n===e-1});return t}getLastVisibleWordIndex(){const e=Math.min(this.currentStartIndex+this.visibleWordCount,this.words.length);return Math.max(this.currentStartIndex,e-1)}getCurrentIndex(){return this.currentStartIndex}getTotalWordCount(){return this.words.length}getSnippetAt(e,t=18){const n=Math.max(0,e),r=Math.min(n+t,this.words.length);return this.words.slice(n,r).join(" ")+(r<this.words.length?"...":"")}isBusyAnimating(){return this.isAnimating}isAtChapterEnd(e){return(e!==void 0&&e>=this.currentStartIndex?e:this.getLastVisibleWordIndex())>=this.words.length-1}isAtChapterBeginning(e){return(e!==void 0&&e>=0?e:this.currentStartIndex)<=0&&this.currentStartIndex<=0}stepForward(e,t){if(this.isAnimating)return!1;let n,r=t;typeof e=="function"?(r=e,n=void 0):n=e;const s=n!==void 0&&n>=this.currentStartIndex?n:this.getLastVisibleWordIndex();return s>=this.words.length-1?!1:(this.isAnimating=!0,this.currentStartIndex=s,this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null,setTimeout(()=>{this.isAnimating=!1,r&&r()},180),!0)}stepBackward(e,t){if(this.isAnimating||this.currentStartIndex<=0)return!1;let n,r=t;typeof e=="function"?(r=e,n=void 0):n=e,this.isAnimating=!0;const s=n!==void 0&&n>=0?n:this.currentStartIndex,a=Math.max(1,this.visibleWordCount-1);return this.currentStartIndex=Math.max(0,s-a),this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null,setTimeout(()=>{this.isAnimating=!1,r&&r()},180),!0}dragOffset(e){const t=this.currentStartIndex+e;this.currentStartIndex=Math.max(0,Math.min(t,Math.max(0,this.words.length-this.visibleWordCount)))}jumpToWord(e){this.currentStartIndex=Math.max(0,Math.min(e,Math.max(0,this.words.length-1))),this.leadingSpacerLines=0,this.trailingSpacerLines=0,this.inlineSpacerWidth=0,this.anchoredWordIndex=null}getLeadingSpacerLines(){return this.leadingSpacerLines}getTrailingSpacerLines(){return this.trailingSpacerLines}setSpacers(e,t){this.leadingSpacerLines=Math.max(0,e),this.trailingSpacerLines=Math.max(0,t)}getInlineSpacerWidth(){return this.inlineSpacerWidth}getAnchoredWordIndex(){return this.anchoredWordIndex}setInlineSpacer(e,t){this.inlineSpacerWidth=Math.max(0,e),this.anchoredWordIndex=t}anchorWord2D(e,t,n,r=600,s=280,a=31.5){if(this.words.length===0)return;e=Math.max(0,Math.min(e,this.words.length-1)),this.anchoredWordIndex=e;const o=Math.max(3,Math.floor(s/a)),c=Math.max(0,Math.min(Math.floor(n/a),o-1)),l=60,d=Math.max(300,r||600),h=Math.max(4,Math.floor(d/l)),u=Math.max(0,d-80),f=Math.min(Math.max(0,t),u);let g=Math.floor(f/l);g=Math.max(0,Math.min(g,h-1));const v=f-g*l;this.inlineSpacerWidth=v>8?Math.round(v):0;const p=c*h+g;if(e>=p)this.currentStartIndex=e-p,this.leadingSpacerLines=0;else{this.currentStartIndex=0;const m=Math.max(0,e-g),y=Math.ceil(m/h);this.leadingSpacerLines=Math.max(0,c-y)}this.trailingSpacerLines=0}anchorWordToLine(e,t,n=8,r=9){this.anchorWord2D(e,0,t*31.5,r*65,n*31.5,31.5)}}class Vc{constructor(e){De(this,"reflowEngine");De(this,"currentActiveWordIndex",0);De(this,"isAutoAdvancing",!1);De(this,"isManualNavigating",!1);De(this,"onWordFocusCallback");De(this,"onPageTurnCallback");this.reflowEngine=e}onWordFocus(e){this.onWordFocusCallback=e}onPageTurn(e){this.onPageTurnCallback=e}setManualNavigating(e){this.isManualNavigating=e}syncAudioProgress(e){if(this.isManualNavigating)return;this.currentActiveWordIndex=e;const t=this.reflowEngine.getVisibleTokens(),n=t[t.length-1];this.onWordFocusCallback&&this.onWordFocusCallback(this.currentActiveWordIndex),n&&e>=n.index&&!this.isAutoAdvancing&&(this.isAutoAdvancing=!0,this.reflowEngine.stepForward(n.index,()=>{this.isAutoAdvancing=!1,this.onPageTurnCallback&&this.onPageTurnCallback()}))}getActiveWordIndex(){return this.currentActiveWordIndex}setActiveWordIndex(e){this.currentActiveWordIndex=e,this.onWordFocusCallback&&this.onWordFocusCallback(e)}}class Gc{constructor(){De(this,"audioCtx",null);De(this,"bgmAudio",null);De(this,"bgmGainNode",null);De(this,"bgmVolume",.6);De(this,"deckA",null);De(this,"deckB",null);De(this,"deckAWired",!1);De(this,"deckBWired",!1);De(this,"activeSlot","A");De(this,"deckUrls",{A:null,B:null});De(this,"deckOwnedBlob",{A:!1,B:!1});De(this,"voiceGainNode",null);De(this,"voiceFilterNode",null);De(this,"voiceVolume",.9);De(this,"expressionVolumeMultiplier",1);De(this,"playbackRate",1);De(this,"isDucking",!1);De(this,"narratorType","studio_master")}ensureAudioContext(){if(!this.audioCtx){const e=window.AudioContext||window.webkitAudioContext;this.audioCtx=new e}this.audioCtx.state==="suspended"&&this.audioCtx.resume()}ensureVoiceDecks(){if(this.deckA||(this.deckA=new Audio,this.deckA.crossOrigin="anonymous"),this.deckB||(this.deckB=new Audio,this.deckB.crossOrigin="anonymous"),!!this.audioCtx){if(this.voiceGainNode||(this.voiceGainNode=this.audioCtx.createGain(),this.voiceGainNode.gain.value=Math.max(0,Math.min(1.35,this.voiceVolume*this.expressionVolumeMultiplier))),this.voiceFilterNode||(this.voiceFilterNode=this.audioCtx.createBiquadFilter(),this.voiceFilterNode.type="peaking",this.voiceFilterNode.frequency.value=2400,this.voiceFilterNode.gain.value=1.5,this.voiceFilterNode.connect(this.voiceGainNode),this.voiceGainNode.connect(this.audioCtx.destination)),!this.deckAWired&&this.deckA)try{this.audioCtx.createMediaElementSource(this.deckA).connect(this.voiceFilterNode),this.deckAWired=!0}catch(e){console.warn("DeckA MediaElementSource hiba:",e)}if(!this.deckBWired&&this.deckB)try{this.audioCtx.createMediaElementSource(this.deckB).connect(this.voiceFilterNode),this.deckBWired=!0}catch(e){console.warn("DeckB MediaElementSource hiba:",e)}}}getDeck(e){return e==="A"?this.deckA:this.deckB}getActiveDeck(){return this.getDeck(this.activeSlot)}getStandbySlot(){return this.activeSlot==="A"?"B":"A"}clearSlot(e){const t=this.getDeck(e),n=this.deckUrls[e],r=this.deckOwnedBlob[e];if(this.deckUrls[e]=null,this.deckOwnedBlob[e]=!1,t){try{t.pause()}catch{}t.ontimeupdate=null,t.onended=null,t.onerror=null,t.removeAttribute("src"),t.src=""}if(r&&n&&n.startsWith("blob:"))try{URL.revokeObjectURL(n)}catch{}}setBgmVolume(e){this.bgmVolume=Math.max(0,Math.min(e,1)),this.applyBgmGain()}getBgmVolume(){return this.bgmVolume}setVoiceVolume(e){if(this.voiceVolume=Math.max(0,Math.min(e,1)),this.voiceGainNode&&this.audioCtx){const t=Math.max(0,Math.min(1.35,this.voiceVolume*this.expressionVolumeMultiplier));this.voiceGainNode.gain.setTargetAtTime(t,this.audioCtx.currentTime,.05)}}setVoiceExpressionGain(e){if(this.expressionVolumeMultiplier=Math.max(.45,Math.min(e||1,1.25)),this.voiceGainNode&&this.audioCtx){const t=Math.max(0,Math.min(1.35,this.voiceVolume*this.expressionVolumeMultiplier));this.voiceGainNode.gain.setTargetAtTime(t,this.audioCtx.currentTime,.04)}}getVoiceVolume(){return this.voiceVolume}setPlaybackRate(e){this.playbackRate=Math.max(.7,Math.min(e,2)),this.deckA&&(this.deckA.playbackRate=this.playbackRate),this.deckB&&(this.deckB.playbackRate=this.playbackRate)}getPlaybackRate(){return this.playbackRate}setDucking(e){this.isDucking=e,this.applyBgmGain()}applyBgmGain(){if(!this.bgmGainNode||!this.audioCtx)return;const e=this.isDucking?this.bgmVolume*.32:this.bgmVolume;this.bgmGainNode.gain.setTargetAtTime(e,this.audioCtx.currentTime,.15)}loadBgm(e,t=!0){if(this.ensureAudioContext(),this.bgmAudio&&this.bgmAudio.pause(),this.bgmAudio=new Audio(e),this.bgmAudio.loop=t,this.bgmAudio.crossOrigin="anonymous",this.audioCtx){const n=this.audioCtx.createMediaElementSource(this.bgmAudio);this.bgmGainNode=this.audioCtx.createGain(),this.applyBgmGain(),n.connect(this.bgmGainNode),this.bgmGainNode.connect(this.audioCtx.destination)}}bindDeckCallbacks(e,t,n,r,s=0){const a=this.deckUrls[e];if(s>0){const o=()=>{this.activeSlot===e&&this.deckUrls[e]===a&&t.duration&&(t.currentTime=Math.min(Math.max(0,t.duration-.2),s))};t.readyState>=1?o():t.addEventListener("loadedmetadata",o,{once:!0})}t.onended=n?()=>{this.activeSlot!==e||this.deckUrls[e]!==a||(n(),this.isVoicePlaying()||this.setDucking(!1))}:null,t.ontimeupdate=r?()=>{this.activeSlot!==e||this.deckUrls[e]!==a||r(t.currentTime)}:null}loadVoice(e,t,n,r=0){this.ensureAudioContext(),this.clearSlot(this.activeSlot),this.ensureVoiceDecks();const s=this.activeSlot,a=this.getDeck(s);a&&(this.deckUrls[s]=e,this.deckOwnedBlob[s]=e.startsWith("blob:"),a.crossOrigin="anonymous",a.preload="auto",a.playbackRate=this.playbackRate,a.src=e,this.bindDeckCallbacks(s,a,t,n,r))}preloadStandbyVoice(e){if(!e)return;this.ensureAudioContext(),this.ensureVoiceDecks();const t=this.getStandbySlot();if(this.deckUrls[t]===e)return;this.clearSlot(t);const n=this.getDeck(t);if(n){this.deckUrls[t]=e,this.deckOwnedBlob[t]=e.startsWith("blob:"),n.crossOrigin="anonymous",n.preload="auto",n.playbackRate=this.playbackRate,n.src=e;try{n.load()}catch{}}}getStandbyUrl(){return this.deckUrls[this.getStandbySlot()]}swapToStandbyVoice(e,t){const n=this.activeSlot,r=this.getStandbySlot();if(!this.deckUrls[r])return!1;const s=this.getDeck(r);if(!s)return!1;if(this.ensureAudioContext(),this.clearSlot(n),this.activeSlot=r,s.playbackRate=this.playbackRate,s.currentTime>.01)try{s.currentTime=0}catch{}return this.bindDeckCallbacks(r,s,e,t,0),this.bgmAudio&&this.bgmAudio.paused&&this.bgmAudio.play().catch(a=>console.warn("BGM play hiba:",a)),this.setDucking(!0),s.play().catch(a=>console.warn("Voice swap play hiba:",a)),!0}play(){this.ensureAudioContext(),this.bgmAudio&&this.bgmAudio.paused&&this.bgmAudio.play().catch(t=>console.warn("BGM play hiba:",t));const e=this.getActiveDeck();e&&this.deckUrls[this.activeSlot]&&e.paused&&(this.setDucking(!0),e.play().catch(t=>console.warn("Voice play hiba:",t)))}pause(){const e=this.getActiveDeck();e&&!e.paused&&e.pause(),this.bgmAudio&&!this.bgmAudio.paused&&this.bgmAudio.pause(),this.setDucking(!1)}seek(e){const t=this.getActiveDeck();t&&this.deckUrls[this.activeSlot]&&(t.currentTime=Math.max(0,e))}getCurrentTime(){const e=this.getActiveDeck();return e&&this.deckUrls[this.activeSlot]?e.currentTime:0}getDuration(){const e=this.getActiveDeck();return e&&this.deckUrls[this.activeSlot]&&e.duration||0}isVoicePlaying(){const e=this.getActiveDeck();return!!(e&&this.deckUrls[this.activeSlot]&&!e.paused)}hasVoice(){return!!this.deckUrls[this.activeSlot]}stopVoice(){const e=this.getActiveDeck();e&&this.deckUrls[this.activeSlot]&&(e.pause(),e.currentTime=0),this.setDucking(!1)}clearVoice(){this.clearSlot("A"),this.clearSlot("B"),this.expressionVolumeMultiplier=1,this.voiceGainNode&&this.audioCtx&&this.voiceGainNode.gain.setTargetAtTime(this.voiceVolume,this.audioCtx.currentTime,.04),this.setDucking(!1)}}const Wc=[{id:"water_deep",name:"Mélytenger / Árok",color:"#0b1d3a",category:"water",range:"< -2000m",tooltip:"Abisszális tengeri árkok (< -2000m)"},{id:"water_mid",name:"Nyílt Óceán",color:"#1a3c6e",category:"water",range:"-2000m .. -200m",tooltip:"Közepes tengermélység (-2000m .. -200m)"},{id:"water_shallow",name:"Sekély Tenger / Part",color:"#4fa3d1",category:"water",range:"-200m .. 0m",tooltip:"Part menti sekély vizek (-200m .. 0m)"},{id:"depression",name:"Mélyföld",color:"#1b4332",category:"lowland",range:"< 0m (Szárazföld)",tooltip:"Tengerszint alatti szárazföldi depressziók"},{id:"plain_low",name:"Alacsony Alföld",color:"#52b788",category:"lowland",range:"0m .. 100m",tooltip:"Tengerparti síkságok (0m .. 100m)"},{id:"plain_high",name:"Magas Alföld / Síkság",color:"#95d5b2",category:"lowland",range:"100m .. 200m",tooltip:"Emelkedő síkvidékek (100m .. 200m)"},{id:"hill_low",name:"Alacsony Dombság",color:"#e9d8a6",category:"hill",range:"200m .. 350m",tooltip:"Lankás dombvidékek (200m .. 350m)"},{id:"hill_high",name:"Magas Dombság",color:"#ee9b00",category:"hill",range:"350m .. 500m",tooltip:"Hullámos dombságok (350m .. 500m)"},{id:"mountain_low",name:"Alacsony Középhegység",color:"#ca6702",category:"mountain",range:"500m .. 800m",tooltip:"Erdős középhegységek (500m .. 800m)"},{id:"mountain_mid",name:"Középhegység",color:"#bb3e03",category:"mountain",range:"800m .. 1100m",tooltip:"Meredek hegygerincek (800m .. 1100m)"},{id:"mountain_high",name:"Magas Középhegység",color:"#9b2226",category:"mountain",range:"1100m .. 1500m",tooltip:"Fenyves bércek (1100m .. 1500m)"},{id:"alpine_rock",name:"Alpesi Sziklavilág",color:"#4a4e69",category:"mountain",range:"1500m .. 2200m",tooltip:"Fahatár feletti sziklák (1500m .. 2200m)"},{id:"alpine_peak",name:"Magashegység / Csúcs",color:"#6c757d",category:"mountain",range:"2200m .. 3000m",tooltip:"Ormok és csúcsok (2200m .. 3000m)"},{id:"snow_glacier",name:"Örök Hó & Gleccser",color:"#ffffff",category:"mountain",range:"> 3000m",tooltip:"Állandó hómezők (> 3000m)"},{id:"volcano_lava",name:"Vulkáni / Parázsmező",color:"#7f1d1d",category:"special",range:"Vulkáni Zóna",tooltip:"Vulkáni bazalt és láva"},{id:"wetland_swamp",name:"Mocsár / Lagúna",color:"#2d6a4f",category:"special",range:"Vadvíz / Láp",tooltip:"Tőzeglápok és mangrove"}];class Xc{constructor(){De(this,"mapData",null);De(this,"zoom",1);De(this,"panX",0);De(this,"panY",0);De(this,"isDragging",!1);De(this,"lastDragX",0);De(this,"lastDragY",0);De(this,"onTargetChangedCallback");De(this,"idCanvas",null);De(this,"idCtx",null)}loadMap(e){var t;if(this.mapData=e,this.zoom=1,this.panX=0,this.panY=0,this.idCanvas=null,this.idCtx=null,(t=e.vectorZoneLayer)!=null&&t.idMaskDataUrl){const n=new Image;n.onload=()=>{this.idCanvas=document.createElement("canvas"),this.idCanvas.width=n.naturalWidth||n.width||1408,this.idCanvas.height=n.naturalHeight||n.height||768,this.idCtx=this.idCanvas.getContext("2d",{willReadFrequently:!0}),this.idCtx&&(this.idCtx.drawImage(n,0,0),this.evaluateTarget())},n.src=e.vectorZoneLayer.idMaskDataUrl}this.evaluateTarget()}onTargetChanged(e){this.onTargetChangedCallback=e}setZoom(e){this.zoom=Math.max(.45,Math.min(e,5)),this.evaluateTarget()}getZoom(){return this.zoom}zoomIn(e=.25){this.setZoom(this.zoom+e)}zoomOut(e=.25){this.setZoom(this.zoom-e)}zoomByRatio(e){this.setZoom(this.zoom*e)}resetZoom(){this.zoom=1,this.panX=0,this.panY=0,this.evaluateTarget()}startDrag(e,t){this.isDragging=!0,this.lastDragX=e,this.lastDragY=t}dragMove(e,t){if(!this.isDragging)return;const n=e-this.lastDragX,r=t-this.lastDragY;this.panX+=n,this.panY+=r,this.lastDragX=e,this.lastDragY=t,this.evaluateTarget()}endDrag(){this.isDragging=!1}getPan(){return{x:this.panX,y:this.panY}}getCurrentCoordinates(){const e=Math.max(0,Math.min(100,50-this.panX/(300*this.zoom)*100)),t=Math.max(0,Math.min(100,50-this.panY/(300*this.zoom)*100)),n=Math.floor(10+t/100*8),r=Math.floor(t%10*6),s=Math.floor(65+e/100*15),a=Math.floor(e%10*6);return`ÉSz ${n}°${r.toString().padStart(2,"0")}', NYh ${s}°${a.toString().padStart(2,"0")}'`}evaluateTarget(){var c,l;if(!this.mapData||!this.onTargetChangedCallback)return;const e=Math.max(0,Math.min(100,50-this.panX/(300*this.zoom)*100)),t=Math.max(0,Math.min(100,50-this.panY/(300*this.zoom)*100)),n=this.getCurrentCoordinates();let r=null,s=7.5;for(const d of this.mapData.anchors){const h=Math.hypot(d.xPercent-e,d.yPercent-t);h<s&&(s=h,r=d)}let a=null;if((c=this.mapData.vectorZoneLayer)!=null&&c.zones){const u=e/100*1408,f=t/100*768;for(const g of this.mapData.vectorZoneLayer.zones)if(g.geometry&&g.geometry.length>0&&this.pointInMultiPolygon([u,f],g.geometry)){a=g;break}if(!a&&this.idCanvas&&this.idCtx){const g=Math.floor(e/100*this.idCanvas.width),v=Math.floor(t/100*this.idCanvas.height);if(g>=0&&g<this.idCanvas.width&&v>=0&&v<this.idCanvas.height){const p=this.idCtx.getImageData(g,v,1,1).data;if(p[3]>=30){const m=p[0]<<8|p[1];a=this.mapData.vectorZoneLayer.zones.find(y=>y.numericId===m)||null}}}}let o=null;if((l=this.mapData.elevationLayer)!=null&&l.levels){const u=e/100*1408,f=t/100*768;for(const g of Wc){const v=this.mapData.elevationLayer.levels[g.id];if(v&&v.length>0&&this.pointInMultiPolygon([u,f],v)){o=g;break}}}this.onTargetChangedCallback(r,n,a,o)}pointInRing(e,t){let n=!1;const r=e[0],s=e[1];for(let a=0,o=t.length-1;a<t.length;o=a++){const c=t[a][0],l=t[a][1],d=t[o][0],h=t[o][1];l>s!=h>s&&r<(d-c)*(s-l)/(h-l)+c&&(n=!n)}return n}pointInPolygon(e,t){if(!t||t.length===0||!this.pointInRing(e,t[0]))return!1;for(let n=1;n<t.length;n++)if(this.pointInRing(e,t[n]))return!1;return!0}pointInMultiPolygon(e,t){if(!t)return!1;for(const n of t)if(this.pointInPolygon(e,n))return!0;return!1}}class $c{constructor(){De(this,"isScrollMode",!1)}activate(e){this.isScrollMode=e}getStatusBadge(){return this.isScrollMode?{text:"📜 Soványított LETkristály Másolat (Zene és 3D Álomkép nélkül)",color:"#94a3b8",isDegraded:!0}:{text:"💎 Felszentelt Kristálykönyv (Full Multimédiás Éber Álom)",color:"#d4af37",isDegraded:!1}}allowsMultimedia(){return!this.isScrollMode}}const vr=class vr{constructor(){De(this,"bookmarks",[]);this.loadFromStorage()}loadFromStorage(){try{const e=localStorage.getItem(vr.STORAGE_KEY);e?this.bookmarks=JSON.parse(e):this.bookmarks=[]}catch(e){console.warn("[KrystBookmarkEngine] Nem sikerült beolvasni a könyvjelzőket:",e),this.bookmarks=[]}}saveToStorage(){try{localStorage.setItem(vr.STORAGE_KEY,JSON.stringify(this.bookmarks))}catch(e){console.error("[KrystBookmarkEngine] Hiba a könyvjelzők mentésekor:",e)}}addBookmark(e){var a,o;const t=new Date().toISOString(),n=`bm_${Date.now()}_${Math.random().toString(36).substring(2,7)}`,r=(a=e.title)!=null&&a.trim()?e.title.trim():`${e.chapterTitle} (${new Date().toLocaleTimeString("hu-HU",{hour:"2-digit",minute:"2-digit"})})`,s={id:n,bookId:e.bookId,title:r,charOffset:e.charOffset,wordIndex:e.wordIndex,chapterIndex:e.chapterIndex,chapterTitle:e.chapterTitle,quoteSnippet:e.quoteSnippet.trim(),note:((o=e.note)==null?void 0:o.trim())||"",audioTimestamp:e.audioTimestamp,scrollRatio:typeof e.scrollRatio=="number"?Math.max(0,Math.min(1,e.scrollRatio)):void 0,isAuto:!!e.isAuto,createdAt:t,updatedAt:t};return s.isAuto&&(this.bookmarks=this.bookmarks.filter(c=>!(c.bookId===e.bookId&&c.isAuto))),this.bookmarks.unshift(s),this.saveToStorage(),s}updateBookmark(e,t){const n=this.bookmarks.find(r=>r.id===e);return n?(t.title!==void 0&&(n.title=t.title.trim()),t.note!==void 0&&(n.note=t.note.trim()),n.updatedAt=new Date().toISOString(),this.saveToStorage(),!0):!1}deleteBookmark(e){const t=this.bookmarks.length;return this.bookmarks=this.bookmarks.filter(n=>n.id!==e),this.bookmarks.length!==t?(this.saveToStorage(),!0):!1}async copyBookmarkToClipboard(e){const t=this.bookmarks.find(s=>s.id===e);if(!t)throw new Error("A könyvjelző nem található.");const n=t.audioTimestamp!==void 0?` (Időkód: ${Math.floor(t.audioTimestamp/60)}:${Math.floor(t.audioTimestamp%60).toString().padStart(2,"0")})`:"";let r=`«${t.quoteSnippet}»
— ${t.chapterTitle}${n}`;return t.note&&(r+=`
📝 Jegyzet: ${t.note}`),navigator.clipboard&&navigator.clipboard.writeText&&await navigator.clipboard.writeText(r),r}searchBookmarks(e,t){let n=this.bookmarks;t&&(n=n.filter(s=>s.bookId===t));const r=e.trim().toLowerCase();return r?n.filter(s=>s.title.toLowerCase().includes(r)||s.note.toLowerCase().includes(r)||s.quoteSnippet.toLowerCase().includes(r)||s.chapterTitle.toLowerCase().includes(r)):n}getAutoBookmark(e){return this.bookmarks.find(t=>t.bookId===e&&t.isAuto)}getBookmarksByBook(e){return this.bookmarks.filter(t=>t.bookId===e)}};De(vr,"STORAGE_KEY","kryst_reader_bookmarks_v32");let ga=vr;function Kc(i,e=25,t=85,n=3){if(!i||i.byteLength<44)return i;const r=new DataView(i);if(r.getUint32(0,!1)!==1380533830||r.getUint32(8,!1)!==1463899717)return i;let s=0,a=0,o=0,c=0,l=-1,d=0,h=12;const u=i.byteLength;for(;h+8<=u;){const j=r.getUint32(h,!1),V=r.getUint32(h+4,!0),Q=h+8;if(j===1718449184&&Q+16<=u)s=r.getUint16(Q,!0),a=r.getUint16(Q+2,!0),o=r.getUint32(Q+4,!0),c=r.getUint16(Q+12+2,!0);else if(j===1684108385){l=Q,d=Math.min(V,Math.max(0,u-Q));break}h=Q+V+(V&1)}if(s!==1||c!==16||a<1||o<8e3||l<0||d<1024)return i;const f=a*2,g=Math.floor(d/f);if(g<=0)return i;const v=65;let p=g,m=-1;for(let j=0;j<g;j++){const V=l+j*f;let Q=!1;for(let X=0;X<a;X++){const me=r.getInt16(V+X*2,!0);if(me>v||me<-v){Q=!0;break}}if(Q){p=j;break}}if(p>=g)return i;for(let j=g-1;j>=p;j--){const V=l+j*f;let Q=!1;for(let X=0;X<a;X++){const me=r.getInt16(V+X*2,!0);if(me>v||me<-v){Q=!0;break}}if(Q){m=j;break}}if(p>m)return i;const y=Math.floor(o*e/1e3),A=Math.floor(o*t/1e3),M=Math.max(0,p-y),w=Math.min(g,m+1+A)-M,_=g-w,E=Math.floor(o*.03);if(_<E||w<=0)return i;const k=w*f,L=new ArrayBuffer(44+k),U=new DataView(L),W=new Uint8Array(L),ee=new Uint8Array(i);U.setUint32(0,1380533830,!1),U.setUint32(4,36+k,!0),U.setUint32(8,1463899717,!1),U.setUint32(12,1718449184,!1),U.setUint32(16,16,!0),U.setUint16(20,1,!0),U.setUint16(22,a,!0),U.setUint32(24,o,!0),U.setUint32(28,o*f,!0),U.setUint16(32,f,!0),U.setUint16(34,16,!0),U.setUint32(36,1684108385,!1),U.setUint32(40,k,!0);const C=l+M*f;W.set(ee.subarray(C,C+k),44);const H=Math.min(Math.floor(o*.003),Math.floor(w/4));if(H>1)for(let j=0;j<H;j++){const V=j/H,Q=44+j*f;for(let X=0;X<a;X++){const me=U.getInt16(Q+X*2,!0);U.setInt16(Q+X*2,Math.round(me*V),!0)}}const Y=Math.max(3,n),O=Math.min(Math.floor(o*(Y/1e3)),Math.floor(w/3));if(O>1)for(let j=0;j<O;j++){const V=j/O,Q=44+(w-1-j)*f;for(let X=0;X<a;X++){const me=U.getInt16(Q+X*2,!0);U.setInt16(Q+X*2,Math.round(me*V),!0)}}return L}const qc=new Set(["ki","kit","kinek","kivel","kitől","kinél","kihez","kiről","kik","kiket","kiknek","kikkel","kié","kiből","kibe","kiben","kire","kin","mi","mit","minek","mivel","mitől","minél","mihez","miről","mik","miket","miknek","mié","miből","mibe","miben","mire","min","miért","mért","hol","hova","hová","honnan","honnét","merre","merről","meddig","mikor","mikortól","mikorra","hogy","hogyan","miként","miképp","miképpen","hány","hányan","hányadik","hánykor","hányszor","hányas","hányat","mennyi","mennyit","mennyire","mennyibe","mennyien","mennyivel","mely","melyik","melyiket","melyiknek","melyek","melyeket","milyen","milyet","milyenek","miféle","mekkora"]),Yc=/^(?:na de|na és|és hát|de hát|és akkor|várj csak|és|de|hát|nos|na|szóval|tehát|vajon|ugyan|akkor|most|mondd|figyelj|várj|ugye)(?:[,\s]+|$)/iu;function Ss(i){const e=String(i||"").replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g,"").trim().replace(/[”"’»)\]]+$/g,"").trim();return/(?:\.{2,}|…|\.\s+\.\s+\.)$/.test(e)}function Ms(i){return String(i||"").replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g,"").trim().replace(/[”"’»)\]]+$/g,"").replace(/(?:\.{2,}|…|\.\s+\.\s+\.)+$/g,"").trim().endsWith("?")}function Zc(i){if(!Ms(i))return!1;const e=String(i||"").replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g,"").replace(/[„”«»]/g,'"').replace(/[’‘]/g,"'").replace(/\s+/g," ").trim(),t=e.replace(/((?:\.{2,}|…|\.\s+\.\s+\.|[.!?])[”"’»)\]]*)\s+(?=\S)/g,"$1\0").split("\0").map(c=>c.trim()).filter(Boolean),n=t.length>0?t[t.length-1]:e;if(/(?:^|[\s"„«'(–—-])[\p{L}]+-e(?=$|[\s,?!.;:"”’»)\]])/iu.test(n))return!0;const r=n.replace(/[?…."')\]}\s]+$/g,"");if(/(?:,|–|—)\s*(?:ugye|nem|igaz|jó|rendben|oké)$/iu.test(r))return!0;let s=n.replace(/^[\s"'(\[–—-]+/,"");for(let c=0;c<2;c++){const l=s.replace(Yc,"").replace(/^[\s"'(\[–—,-]+/,"");if(l===s)break;s=l}const a=s.match(/^([\p{L}]+)/u);if(!a)return!0;const o=a[1].toLowerCase();return!qc.has(o)}function Jc(i,e){return i===i.toUpperCase()&&i!==i.toLowerCase()?e.toUpperCase():i[0]===i[0].toUpperCase()&&i[0]!==i[0].toLowerCase()?e[0].toUpperCase()+e.slice(1):e}const jc={ddzs:"dzsdzs",ddz:"dzdz",ccs:"cscs",tty:"tyty",ggy:"gygy"},Qc={t:"y",d:"z",g:"y",c:"s"};function ed(i,e){const t=String(i||"");if(!t)return t;const n=/anna|zenia|zénia|zephyr/i.test(e||"");return t.replace(/[\p{L}]+/gu,(r,s,a)=>{const o=a.slice(Math.max(0,s-10),s).toLowerCase();if(o.endsWith("://")||o.endsWith("www.")||r.toLowerCase()==="http"||r.toLowerCase()==="https"||r.toLowerCase()==="www"||r===r.toUpperCase()&&r!==r.toLowerCase()&&(r.length<=3||!/[AEIOUÁÉÍÓÖŐÚÜŰ]/.test(r)))return r;let l=r.replace(/(ddzs|ddz(?!s)|ccs|tty|ggy)/gi,(d,h,u,f)=>{const g=d.toLowerCase();if(n&&(g==="ccs"||g==="tty")||u>0&&f[u-1].toLowerCase()===d[0].toLowerCase())return d;const v=jc[g];return v?Jc(d,v):d});return l=l.replace(/([rkpbtdgc])\1+/gi,(d,h,u,f)=>{if(d.length!==2)return d;const g=h.toLowerCase(),v=Qc[g],p=f[u+d.length];return v&&p&&p.toLowerCase()===v?d:d+d[1]}),l})}const Po={"🤫":{label:"Suttogó",rateMultiplier:.9,volumeMultiplier:.72,pauseBeforeMs:120,pauseAfterMs:220},"😢":{label:"Bánatos",rateMultiplier:.9,volumeMultiplier:.84,pauseBeforeMs:100,pauseAfterMs:260},"👑":{label:"Ünnepélyes",rateMultiplier:.91,volumeMultiplier:1.04,pauseBeforeMs:120,pauseAfterMs:260},"🌊":{label:"Mesélő",rateMultiplier:.94,volumeMultiplier:.96,pauseBeforeMs:0,pauseAfterMs:200},"🤔":{label:"Töprengő",rateMultiplier:.92,volumeMultiplier:.94,pauseBeforeMs:80,pauseAfterMs:240},"⚡":{label:"Sürgető",rateMultiplier:1.08,volumeMultiplier:1.12,pauseBeforeMs:0,pauseAfterMs:40},"🔥":{label:"Lelkesítő",rateMultiplier:1.07,volumeMultiplier:1.12,pauseBeforeMs:0,pauseAfterMs:80},"⚓":{label:"Parancsnoki",rateMultiplier:1.03,volumeMultiplier:1.1,pauseBeforeMs:0,pauseAfterMs:120},"😤":{label:"Dühös",rateMultiplier:1.05,volumeMultiplier:1.08,pauseBeforeMs:0,pauseAfterMs:100},"😂":{label:"Derűs",rateMultiplier:1.04,volumeMultiplier:1.04,pauseBeforeMs:0,pauseAfterMs:120},"😨":{label:"Rémült",rateMultiplier:1.06,volumeMultiplier:.9,pauseBeforeMs:60,pauseAfterMs:140},"🎶":{label:"Dúdoló",rateMultiplier:.96,volumeMultiplier:1,pauseBeforeMs:0,pauseAfterMs:160}};function co(i){return String(i||"").replace(/&#x([0-9a-f]+);/gi,(e,t)=>{const n=parseInt(t,16);return Number.isFinite(n)&&n>0&&n<=1114111?String.fromCodePoint(n):e}).replace(/&#([0-9]+);/g,(e,t)=>{const n=parseInt(t,10);return Number.isFinite(n)&&n>0&&n<=1114111?String.fromCodePoint(n):e})}function kl(i){const e=co(String(i||"")).replace(/[\uFE0E\uFE0F]/g,"");if(!e)return null;let t=1/0,n=null;for(const r of Object.keys(Po)){const s=e.indexOf(r);s!==-1&&s<t&&(t=s,n=r)}return n?{emoji:n,...Po[n]}:null}function Or(i){return kl(i)!==null}function uo(i,e=!1,t=!1,n){let r=co(String(i||"")).replace(/<span[^>]*class="[^"]*kryst-reader-intonation-bubble[^"]*"[^>]*>[\s\S]*?<\/span>/gi," ").replace(/<[^>]+>/g," ").replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g,"").replace(/[„”«»]/g,'"').replace(/[’‘]/g,"'").replace(/[–—]/g,", ").replace(/[\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200D\u20E3\uFE0E\uFE0F\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF]/gu," ").replace(new RegExp("\\p{Extended_Pictographic}","gu")," ").replace(/:[a-z0-9_+-]{2,24}:/gi," ").replace(/\b(?:smile|smiling|laugh|laughing|wink|cry|crying|angry|fire|whisper|heart|star|sad|happy)\s+emoji\b/gi," ").replace(/(?:\.\s+){2,}\./g,"…").replace(/\.{2,}/g,"…").replace(/…+/g,"…").replace(/([?!])\s*…/g,"$1").replace(/…\s*([?!])/g,"$1").replace(/([,;:])\s*…/g,"$1").replace(/^([\s"'(]*?)…+\s*/g,"$1").replace(/(["'(])\s*…+\s*/g,"$1").replace(/…+(?=\s*["')\]}]*$)/g,",").replace(/\s*…+\s*/g,", ").replace(/,\s*,+/g,",").replace(/\s+([,.!?;:])/g,"$1").replace(/^([\s"'(]*)[,;:]+\s*/g,"$1");return e&&(r=r.replace(/[^\p{L}\p{N}\s,.!?;:\-]/gu," ")),r=r.replace(/\s+/g," ").trim(),t?ed(r,n):r}function Lo(i,e,t,n,r,s){const a=Math.max(8,Math.floor(n/340)),o=Math.min(r-16,Math.floor(n/70)),c=Math.max(1,Math.floor((t-r)/s)+1),l=new Float32Array(c),d=new Uint8Array(c);if(o<=a+2)return{t0Grid:l,voiced:d,nFrames:c};const h=o-a,u=new Float32Array(h);for(let f=0;f<c;f++){const g=e+f*s,v=Math.min(r,i.length-g);if(v<o+16)continue;let p=0;for(let A=0;A<v;A++)p+=i[g+A];p/=v;let m=0;for(let A=0;A<v;A++){const M=i[g+A]-p;m+=M*M}if(m<1e5)continue;let y=-1;for(let A=0;A<h;A++){const M=a+A;let P=0;const w=v-M;for(let E=0;E<w;E++)P+=(i[g+E]-p)*(i[g+E+M]-p);const _=P/(m+1e-9);u[A]=_,_>y&&(y=_)}if(y>.36){const A=.88*y;let M=0;for(;M<h&&u[M]<A;)M++;if(M<h){for(;M+1<h&&u[M+1]>=u[M];)M++;l[f]=a+M,d[f]=1}}}return{t0Grid:l,voiced:d,nFrames:c}}function td(i,e=4.8){if(!i||i.byteLength<44)return i;const t=new DataView(i);if(t.getUint32(0,!1)!==1380533830||t.getUint32(8,!1)!==1463899717)return i;let n=0,r=0,s=0,a=0,o=-1,c=0,l=12;const d=i.byteLength;for(;l+8<=d;){const re=t.getUint32(l,!1),Ge=t.getUint32(l+4,!0),Ze=l+8;if(re===1718449184&&Ze+16<=d)n=t.getUint16(Ze,!0),r=t.getUint16(Ze+2,!0),s=t.getUint32(Ze+4,!0),a=t.getUint16(Ze+14,!0);else if(re===1684108385){o=Ze,c=Math.min(Ge,Math.max(0,d-Ze));break}l=Ze+Ge+(Ge&1)}if(n!==1||r!==1||a!==16||s<8e3||o<0)return i;const h=Math.floor(c/2);if(h<Math.floor(s*.2))return i;const u=new Float32Array(h);for(let re=0;re<h;re++)u[re]=t.getInt16(o+re*2,!0);let f=h,g=-1;for(let re=0;re<h;re++)if(u[re]>300||u[re]<-300){f=re;break}if(f>=h)return i;for(let re=h-1;re>=f;re--)if(u[re]>300||u[re]<-300){g=re+1;break}const v=g-f;if(v<Math.floor(s*.12))return i;const p=Math.floor(s*.03),m=Math.floor(s*.01),y=Math.min(v,Math.floor(s*.56)),A=g-y,M=Lo(u,A,y,s,p,m);let P=-1;for(let re=M.nFrames-1;re>=0;re--)if(M.voiced[re]){P=re;break}if(P<0)return i;const w=Math.min(g,A+P*m+p),_=Math.max(f,w-Math.floor(s*.44)),E=w-_;if(E<Math.floor(s*.12))return i;const k=Lo(u,_,E,s,p,m),L=[];for(let re=0;re<k.nFrames;re++)k.voiced[re]&&L.push(k.t0Grid[re]);if(L.length<3)return i;L.sort((re,Ge)=>re-Ge);const U=L[Math.floor(L.length/2)],W=s/U,ee=new Float32Array(k.nFrames),C=.65*U,H=1.45*U;for(let re=0;re<k.nFrames;re++)k.voiced[re]?ee[re]=Math.max(C,Math.min(H,k.t0Grid[re])):ee[re]=U;const Y=re=>{let Ge=Math.round((re-_-p*.5)/m);return Ge=Math.max(0,Math.min(k.nFrames-1,Ge)),{t0:ee[Ge],isV:k.voiced[Ge]===1}},O=[];let j=_;for(;j<w;){const{t0:re,isV:Ge}=Y(j);if(Ge){const Ze=Math.max(_,Math.floor(j-.35*re)),Ye=Math.min(w,Math.floor(j+.35*re)+1);let bt=Math.floor(j);if(Ye>Ze){let Tt=-1/0;for(let gt=Ze;gt<Ye;gt++)u[gt]>Tt&&(Tt=u[gt],bt=gt)}O.push({idx:bt,t0:re,isV:!0}),j=bt+re}else O.push({idx:Math.floor(j),t0:U,isV:!1}),j+=U}if(O.length<4)return i;const V=E>=Math.floor(s*.34)?.55:.48,Q=new Float32Array(E),X=new Float32Array(E);let me=_,qe=0;const le=Math.max(1,E-1);for(;me<w;){for(;qe+1<O.length&&Math.abs(O[qe+1].idx-me)<=Math.abs(O[qe].idx-me);)qe++;const re=O[qe],Ge=(me-_)/le;let Ze=re.t0;if(re.isV){let Ft;if(Ge<=V){const It=.5*(1-Math.cos(Math.PI*(Ge/V)));Ft=e*It}else{const It=(Ge-V)/Math.max(1e-6,1-V),Mt=.5*(1+Math.cos(Math.PI*It));Ft=-1.2+(e+1.2)*Mt}const St=s/Math.max(1,re.t0);if(Ge>.72&&St>W*1.15){const It=12*Math.log2(St/W);Ft=Math.min(Ft,-.6*It)}Ft=Math.max(-3.5,Math.min(6,Ft)),Ze=re.t0/Math.pow(2,Ft/12)}const Ye=Math.max(16,Math.round(re.t0)),bt=2*Ye+1,Tt=Math.round(me),gt=Math.max(-Ye,-re.idx,_-Tt),_t=Math.min(Ye,h-1-re.idx,w-1-Tt);if(_t>=gt){const Ft=2*Math.PI/(bt-1);for(let St=gt;St<=_t;St++){const It=.5*(1-Math.cos(Ft*(St+Ye))),Mt=Tt+St-_;Q[Mt]+=u[re.idx+St]*It,X[Mt]+=It}}me+=Math.max(12,Ze)}for(let re=0;re<E;re++)X[re]>1e-4?Q[re]/=X[re]:Q[re]=u[_+re];const Te=new Float32Array(u),ze=Math.min(Math.floor(s*.025),Math.floor(E/5)),Ke=w<g?Math.min(Math.floor(s*.015),Math.floor(E/6)):0;for(let re=0;re<E;re++){let Ge=Q[re];if(ze>1&&re<ze){const Ze=re/(ze-1);Ge=u[_+re]*(1-Ze)+Ge*Ze}else if(Ke>1&&re>=E-Ke){const Ye=(E-1-re)/(Ke-1);Ge=u[_+re]*(1-Ye)+Ge*Ye}Te[_+re]=Ge}const Pe=h*2,je=new ArrayBuffer(44+Pe),dt=new DataView(je);dt.setUint32(0,1380533830,!1),dt.setUint32(4,36+Pe,!0),dt.setUint32(8,1463899717,!1),dt.setUint32(12,1718449184,!1),dt.setUint32(16,16,!0),dt.setUint16(20,1,!0),dt.setUint16(22,1,!0),dt.setUint32(24,s,!0),dt.setUint32(28,s*2,!0),dt.setUint16(32,2,!0),dt.setUint16(34,16,!0),dt.setUint32(36,1684108385,!1),dt.setUint32(40,Pe,!0);for(let re=0;re<h;re++){const Ge=Math.max(-32768,Math.min(32767,Math.round(Te[re])));dt.setInt16(44+re*2,Ge,!0)}return je}const gr=[{id:"ferenc",name:"Ferenc",role:"Kalandor",icon:"⚓",gender:"male",description:"Mély, magabiztos tengerész férfihang"},{id:"peter",name:"Péter",role:"Fiatal kalóz",icon:"⚡",gender:"male",description:"Pörgős, vagány, érces kalózhang"},{id:"zenia",name:"Zénia",role:"Tengerésznő",icon:"🌊",gender:"female",description:"Tiszta, dallamos tengerész női hang"},{id:"csaba",name:"Csaba",role:"Veterán kapitány",icon:"📜",gender:"male",description:"Rekedtes, megfontolt mély bariton"}],Nl="http://127.0.0.1:5005";let fi=0;function Io(){if(fi++,"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}function nd(){try{const i=(window.location.hostname||"").toLowerCase();return i==="localhost"||i==="127.0.0.1"||i==="[::1]"}catch{return!1}}async function Do(i=800){if(!nd())return!1;const e=new AbortController,t=setTimeout(()=>e.abort(),i);try{return(await fetch(`${Nl}/health`,{method:"GET",signal:e.signal})).ok}catch{return!1}finally{clearTimeout(t)}}function Br(i,e=200,t){const n=co(String(i||"").replace(/<span[^>]*class="[^"]*kryst-reader-intonation-bubble[^"]*"[^>]*>[\s\S]*?<\/span>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/gi," ")).replace(/\r\n/g,`
`).trim();if(!n)return[];const r=typeof t=="number"&&t>0?t:e,s=[],a=n.split(/\n+/).map(o=>o.replace(/[ \t]+/g," ").trim()).filter(o=>o.length>0);for(const o of a){const c=/^[-–—„"«]/.test(o),l=[];let d="";const h=()=>s.length===0&&l.length===0?r:e,u=g=>{const v=g.trim();if(!v)return;const p=h();if(d)d.length+1+v.length<=p?d+=" "+v:(l.push(d),d="",u(v));else if(v.length<=p)d=v;else{const m=v.split(/\s+/);for(const y of m){const A=h();if(y.length>A){d&&(l.push(d),d="");for(let M=0;M<y.length;M+=A)l.push(y.slice(M,M+A))}else d?d.length+1+y.length<=A?d+=" "+y:(l.push(d),d=y):d=y}}},f=/(?:(?:\.{2,}|…|\.\s+\.\s+\.)|\?)[”"’»)\]]*\s+\S/.test(o);if(o.length<=h()&&!f&&!Or(o))u(o);else{const g=o.replace(/((?:\.{2,}|…|\.\s+\.\s+\.|[.!?])[”"’»)\]]*)\s+(?=\S)/g,"$1\0").split("\0").map(v=>v.trim()).filter(Boolean);for(const v of g)d&&Or(v)&&!Or(d)&&(l.push(d),d=""),u(v),d&&(Ss(d)||Ms(d)||Or(d))&&/[\p{L}\p{N}]/u.test(d)&&(l.push(d),d="")}d&&l.push(d),l.forEach((g,v)=>{const p=v===l.length-1,m=Ss(g),y=Ms(g),A=kl(g),M=p?"":l[v+1],P=!!(m&&!p&&M&&/^[\p{Ll}]/u.test(M.replace(/^[\s"„«'(–—-]+/,"")));s.push({text:g,endsParagraph:p,isDialogue:c||/^[-–—„"«]/.test(g),endsWithEllipsis:m,ellipsisMidSentence:P,endsWithQuestion:y,prosodyCue:A})})}return s}function id(i,e){var o,c,l;const t=((o=i==null?void 0:i.prosodyCue)==null?void 0:o.pauseAfterMs)??0,n=((c=e==null?void 0:e.prosodyCue)==null?void 0:c.pauseBeforeMs)??0;if(!!(i!=null&&i.endsWithEllipsis)||Ss((i==null?void 0:i.text)||"")){const d=i!=null&&i.endsParagraph?520:i!=null&&i.ellipsisMidSentence?340:460;return Math.max(d,n)}if(!!(i!=null&&i.endsWithQuestion)||Ms((i==null?void 0:i.text)||"")){if(!(i!=null&&i.endsParagraph)&&(e!=null&&e.text)&&/^[-–—]\s*[\p{Ll}]/u.test(e.text.trim()))return 90;const d=i!=null&&i.endsParagraph?240:200;return Math.max(d,t,n)}let a=0;return i!=null&&i.endsParagraph?a=180:(i!=null&&i.isDialogue||e!=null&&e.isDialogue)&&(a=70),((l=i==null?void 0:i.prosodyCue)==null?void 0:l.emoji)==="⚡"&&!(i!=null&&i.endsParagraph)&&n===0?40:Math.max(a,t,n)}const Fl="kryst_tts_wav_cache",rd=160,hr=new Set;function Ol(i,e,t){const n=`${i}|${e.toLowerCase()}|${t.trim()}`;let r=2166136261,s=3735928559;for(let c=0;c<n.length;c++){const l=n.charCodeAt(c);r^=l,r=Math.imul(r,16777619),s^=l,s=Math.imul(s,2246822507)}const a=i.replace(/[^a-z0-9_-]/gi,"").slice(0,12)||"tts",o=e.replace(/[^a-z0-9_-]/gi,"").slice(0,24)||"v";return`${a}_${o}_${(r>>>0).toString(16)}_${(s>>>0).toString(16)}_${n.length}.wav`}async function Bl(i,e,t){if(!navigator.storage||typeof navigator.storage.getDirectory!="function")return null;try{const n=Ol(i,e,t),o=await(await(await(await navigator.storage.getDirectory()).getDirectoryHandle(Fl,{create:!1})).getFileHandle(n,{create:!1})).getFile();return o.size<1e3?null:(hr.add(n),URL.createObjectURL(o))}catch{return null}}async function zl(i,e,t,n){if(!(!navigator.storage||typeof navigator.storage.getDirectory!="function"))try{const r=Ol(i,e,t),a=await(await navigator.storage.getDirectory()).getDirectoryHandle(Fl,{create:!0}),c=await(await a.getFileHandle(r,{create:!0})).createWritable();if(await c.write(n),await c.close(),hr.add(r),hr.size>rd){const l=hr.values().next().value;if(l){hr.delete(l);try{const d=a;typeof d.removeEntry=="function"&&await d.removeEntry(l)}catch{}}}}catch{}}async function Os(i,e="ferenc",t=1,n,r=45e3){if(n!=null&&n.aborted)return{success:!1,aborted:!0,engine:"aborted"};const s=Ss(i),a=Zc(i),o=uo(i,!1,!0,e);if(!/[\p{L}\p{N}]/u.test(o))return{success:!0,empty:!0,engine:"local_piper"};const c=`${e.toLowerCase()}@${(t||1).toFixed(2)}`,l=await Bl("local_v7",c,i);if(l)return{success:!0,audioUrl:l,engine:"local_piper_cache"};const d=new AbortController;let h=!1;const u=setTimeout(()=>{h=!0,d.abort()},r),f=()=>d.abort();n==null||n.addEventListener("abort",f,{once:!0});try{const g=await fetch(`${Nl}/synthesize`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:o,voice:e.toLowerCase(),lang:"hu",speed:t,applyQuestionIntonation:!1}),signal:d.signal});if(!g.ok)throw new Error(`HTTP ${g.status}: ${g.statusText}`);const v=await g.json();if(n!=null&&n.aborted)return{success:!1,aborted:!0,engine:"aborted"};if(v.success&&v.audioBase64){const p=window.atob(v.audioBase64),m=new Uint8Array(p.length);for(let w=0;w<p.length;w++)m[w]=p.charCodeAt(w);const y=a?td(m.buffer):m.buffer,A=Kc(y,25,s?115:85,s?14:3),M=new Blob([A],{type:"audio/wav"}),P=URL.createObjectURL(M);return zl("local_v7",c,i,M),{success:!0,audioUrl:P,engine:v.engine||"local_piper"}}else throw new Error(v.message||"Beszédszintézis nem adott vissza hanganyagot.")}catch(g){if(n!=null&&n.aborted&&!h)return{success:!1,aborted:!0,engine:"aborted"};const v=h?`Időtúllépés (${Math.round(r/1e3)} mp)`:g instanceof Error?g.message:String(g);return console.warn(`[PiperTtsBridge] Helyi Piper hiba (${v}).`),{success:!1,offline:!0,engine:"local_piper_offline",error:v}}finally{clearTimeout(u),n==null||n.removeEventListener("abort",f)}}function sd(i,e,t,n){if(!("speechSynthesis"in window)){console.error("Web Speech API nem támogatott a jelenlegi böngészőben.");return}const r=uo(i);if(!/[\p{L}\p{N}]/u.test(r)){n&&setTimeout(n,0);return}const s=++fi;window.speechSynthesis.cancel();const a=new SpeechSynthesisUtterance(r);a.lang="hu-HU";const c=window.speechSynthesis.getVoices().find(d=>d.lang.toLowerCase().startsWith("hu"));c&&(a.voice=c);const l=e.toLowerCase();l==="ferenc"?(a.pitch=.92,a.rate=1):l==="peter"?(a.pitch=1.15,a.rate=1.18):l==="zenia"?(a.pitch=1.25,a.rate=.95):l==="csaba"&&(a.pitch=.82,a.rate=.88),a.onboundary=d=>{s===fi&&d.name},a.onend=()=>{},a.onerror=d=>{s===fi&&console.warn("[WebSpeech Fallback] Lejátszási hiba:",d)},window.speechSynthesis.speak(a)}const Bs=new Map,Hl=new Map,zs=new Set,fs=new Map;let sr=null,ad=1;const fr=new Map,Pn=[];let xr=!1,Vl=1;const yr=[],Sr=[],Ln=new Map;function od(){const i=typeof navigator<"u"&&typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:0;return xr&&i>=6?2:1}function Gl(){return new Worker(new URL(""+new URL("opfsPiperWorker-Cfg5pYmO.js",import.meta.url).href,import.meta.url),{type:"module"})}function ld(){if(sr)return sr;const i=Gl();return i.onmessage=e=>{const t=e.data;if(!t||typeof t.id!="number")return;const n=fr.get(t.id);if(n){if(t.type==="progress"&&typeof t.pct=="number"&&n.voiceKey){Hl.set(n.voiceKey,t.pct);const r=fs.get(n.voiceKey);r&&r.forEach(s=>{try{s(t.pct)}catch{}});return}fr.delete(t.id),t.ok?n.resolve({stored:t.stored,ready:t.ready}):n.reject(new Error(t.error||"OPFS Worker hiba"))}},i.onerror=e=>{fr.forEach(t=>{t.reject(new Error(e.message||"OPFS Storage Worker hiba"))}),fr.clear();try{i.terminate()}catch{}sr===i&&(sr=null)},sr=i,i}function _a(i){const e=Pn[i];if(e)return e;const t=Gl(),n={id:i,worker:t,busyJob:null,warmedVoices:new Set};return t.onmessage=r=>{const s=r.data;if(!s||typeof s.id!="number")return;i===0&&s.ok&&(xr=!0);const a=Ln.get(s.id);if(!a){s.ok?i===0&&setTimeout(bs,0):(console.warn(`[PiperTtsBridge] OPFS Worker #${i} előmelegítési hiba:`,s.error||"Ismeretlen hiba"),n.warmedVoices.clear());return}if(Ln.delete(s.id),a.cleanup&&a.cleanup(),s.ok&&s.empty)a.resolve({success:!0,empty:!0,engine:"opfs_piper_wasm",speedMultiplier:a.speedMultiplier});else if(s.ok&&s.buffer instanceof ArrayBuffer){const o=new Blob([s.buffer],{type:"audio/wav"}),c=URL.createObjectURL(o);a.resolve({success:!0,audioUrl:c,engine:"opfs_piper_wasm",speedMultiplier:a.speedMultiplier})}else a.resolve({success:!1,engine:"opfs_piper_error",error:s.error||"OPFS WASM worker szintézis hiba"})},t.onerror=r=>{const s=r.message||`OPFS Synth Worker #${i} hiba`;Ln.forEach((a,o)=>{a.slotIdx===i&&(Ln.delete(o),a.cleanup&&a.cleanup(),a.resolve({success:!1,engine:"opfs_piper_error",error:s}))}),n.busyJob=null,n.warmedVoices.clear();try{t.terminate()}catch{}Pn[i]===n&&delete Pn[i],i===0&&(xr=!1)},Pn[i]=n,n}function cd(i=!1,e="all"){const t=r=>{for(let s=r.length-1;s>=0;s--){const a=r[s];(e==="all"||a.priority===e)&&(r.splice(s,1),a.aborted=!0,a.removeAbortListener&&a.removeAbortListener(),a.resolve({success:!1,aborted:!0,engine:"aborted"}))}};t(yr),t(Sr);let n=!1;Ln.forEach((r,s)=>{(e==="all"||r.priority===e)&&(n=!0,Ln.delete(s),r.cleanup&&r.cleanup(),r.resolve({success:!1,aborted:!0,engine:"aborted"}))});for(let r=0;r<Pn.length;r++){const s=Pn[r];if(s&&(s.busyJob&&(e==="all"||s.busyJob.priority===e)&&(s.busyJob=null),i&&n)){s.warmedVoices.clear();try{s.worker.terminate()}catch{}delete Pn[r]}}i&&n&&(Pn.length=0,xr=!1)}function Rr(i){const e=(i||"ferenc").toLowerCase();return e==="zenia"?{onnxVoiceId:"hu_HU-anna-medium",speedMultiplier:.95}:e==="peter"?{onnxVoiceId:"hu_HU-imre-medium",speedMultiplier:1.15}:e==="csaba"?{onnxVoiceId:"hu_HU-imre-medium",speedMultiplier:.88}:{onnxVoiceId:"hu_HU-imre-medium",speedMultiplier:1}}function Mr(){var i;try{if(typeof Worker!="function"||typeof WebAssembly!="object"||!navigator.storage||typeof navigator.storage.getDirectory!="function"||window.isSecureContext===!1)return!1;const e=navigator;if((i=e.connection)!=null&&i.saveData)return!1;const t=navigator.userAgent||"";return!(/Android|iPhone|iPad|iPod|Mobile/i.test(t)||typeof e.deviceMemory=="number"&&e.deviceMemory<4||typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<4)}catch{return!1}}async function ps(i){if(!Mr())return!1;try{const{onnxVoiceId:e}=Rr(i),n=await(await navigator.storage.getDirectory()).getDirectoryHandle("piper",{create:!1});return(await(await n.getFileHandle(`${e}.onnx`)).getFile()).size<5e5?!1:(await(await n.getFileHandle(`${e}.onnx.json`)).getFile()).size>50}catch{return!1}}function ar(i){if(!Mr())return;const{onnxVoiceId:e}=Rr(i),t=Pn[0];t&&t.warmedVoices.has(e)||ps(i).then(n=>{if(!n)return;const r=_a(0);if(!r.warmedVoices.has(e)){r.warmedVoices.add(e);try{const s=Vl++;r.worker.postMessage({id:s,type:"warmup",voiceId:e})}catch{r.warmedVoices.delete(e)}}})}function dd(i){const{onnxVoiceId:e}=Rr(i),t=Hl.get(e);return typeof t=="number"?t:null}function Uo(i,e){const{onnxVoiceId:t}=Rr(i);if(!Mr()||zs.has(t))return Promise.resolve(!1);if(e){let s=fs.get(t);s||(s=new Set,fs.set(t,s)),s.add(e)}const n=Bs.get(t);if(n)return n;const r=(async()=>{try{const s=ld(),a=ad++,o=await new Promise((c,l)=>{fr.set(a,{voiceKey:t,resolve:d=>c(!!d.ready),reject:l}),s.postMessage({id:a,type:"download",voiceId:t})});return o||zs.add(t),o}catch(s){return console.warn(`[PiperTtsBridge] OPFS P2P AI modell letöltés sikertelen (${t}):`,s),zs.add(t),!1}finally{Bs.delete(t),fs.delete(t)}})();return Bs.set(t,r),r}function bs(){const i=r=>{var s;for(;r.length>0;){const a=r.shift();if(!a.aborted&&!((s=a.externalSignal)!=null&&s.aborted))return a}},e=r=>{var s;for(;r.length>0&&(r[0].aborted||(s=r[0].externalSignal)!=null&&s.aborted);)r.shift();return r.length>0},t=(r,s)=>{s.busyJob=r,s.warmedVoices.add(r.onnxVoiceId);const a=r.id,o=l=>{s.busyJob===r&&(s.busyJob=null),r.removeAbortListener&&r.removeAbortListener(),r.resolve(l),setTimeout(bs,0)},c=setTimeout(()=>{if(Ln.has(a)){Ln.delete(a),s.busyJob===r&&(s.busyJob=null),s.warmedVoices.clear();try{s.worker.terminate()}catch{}Pn[s.id]===s&&delete Pn[s.id],s.id===0&&(xr=!1),o({success:!1,engine:"opfs_piper_timeout",error:"OPFS WASM szintézis időtúllépés (60 mp)"})}},6e4);Ln.set(a,{speedMultiplier:r.speedMultiplier,priority:r.priority,slotIdx:s.id,cleanup:()=>{clearTimeout(c),s.busyJob===r&&(s.busyJob=null),setTimeout(bs,0)},resolve:l=>{l.success&&l.audioUrl&&l.engine==="opfs_piper_wasm"&&fetch(l.audioUrl).then(d=>d.arrayBuffer()).then(d=>zl("opfs_v7",r.onnxVoiceId,r.text,d)).catch(()=>{}),o(l)}}),s.worker.postMessage({id:a,type:"predict",text:r.text.trim(),voiceId:r.onnxVoiceId,strict:r.strict})},n=od();for(;e(yr);){let r=null;for(let a=0;a<n;a++){const o=_a(a);if(!o.busyJob){r=o;break}}if(!r)break;const s=i(yr);if(!s)break;t(s,r)}if(e(Sr)){const r=_a(0);if(!r.busyJob){const s=i(Sr);s&&t(s,r)}}}async function zr(i,e,t,n=!1,r="high"){if(t!=null&&t.aborted)return{success:!1,aborted:!0,engine:"aborted"};const{onnxVoiceId:s,speedMultiplier:a}=Rr(e);if(!n){const o=await Bl("opfs_v7",s,i);if(o)return{success:!0,audioUrl:o,engine:"opfs_piper_cache",speedMultiplier:a};if(t!=null&&t.aborted)return{success:!1,aborted:!0,engine:"aborted"}}return await new Promise(o=>{const c=Vl++,l={id:c,priority:r,text:i,onnxVoiceId:s,strict:n,speedMultiplier:a,externalSignal:t,resolve:o,aborted:!1},d=()=>{var g,v;l.aborted=!0;const h=l.priority==="high"?yr:Sr,u=h.indexOf(l);if(u!==-1){h.splice(u,1),(g=l.removeAbortListener)==null||g.call(l),o({success:!1,aborted:!0,engine:"aborted"});return}const f=Ln.get(c);f?(Ln.delete(c),f.cleanup&&f.cleanup(),o({success:!1,aborted:!0,engine:"aborted"})):((v=l.removeAbortListener)==null||v.call(l),o({success:!1,aborted:!0,engine:"aborted"}))};t&&(t.addEventListener("abort",d,{once:!0}),l.removeAbortListener=()=>t.removeEventListener("abort",d)),r==="high"?yr.push(l):Sr.push(l),bs()})}function ud(i,e,t,n,r,s=.9){if(!("speechSynthesis"in window)){r&&r("A böngésző nem támogatja a Web Speech API-t.");return}const a=uo(i);if(!/[\p{L}\p{N}]/u.test(a)){setTimeout(n,0);return}const o=++fi;try{window.speechSynthesis.cancel()}catch{}const c=new SpeechSynthesisUtterance(a);c.lang="hu-HU",c.volume=Math.max(0,Math.min(1,typeof s=="number"?s:.9));const d=window.speechSynthesis.getVoices().find(f=>f.lang.toLowerCase().startsWith("hu"));d&&(c.voice=d);const h=(e||"ferenc").toLowerCase();let u=1;h==="ferenc"?(c.pitch=.92,u=1):h==="peter"?(c.pitch=1.15,u=1.12):h==="zenia"?(c.pitch=1.24,u=.95):h==="csaba"&&(c.pitch=.82,u=.9),c.rate=Math.max(.6,Math.min(2,u*(t||1))),c.onend=()=>{o===fi&&n()},c.onerror=f=>{o===fi&&(f.error==="canceled"||f.error==="interrupted"||r&&r(f.error||"WebSpeech hiba"))},window.speechSynthesis.speak(c)}class hd{constructor(){De(this,"state");De(this,"reflowEngine");De(this,"guideEngine");De(this,"audioMixer");De(this,"dreamStage");De(this,"mapEngine");De(this,"scrollReader");De(this,"bookmarkEngine");De(this,"activeBook",null);De(this,"activeMap",null);De(this,"onStateChangeCallback");De(this,"statusCallback");De(this,"playbackSessionId",0);De(this,"chapterBufferGenId",0);De(this,"interSegmentTimer",null);De(this,"ttsAbortController",null);De(this,"prefetchedUrls",new Set);De(this,"pausedChunkIndex",0);De(this,"isUsingWebSpeechChunk",!1);De(this,"activeVoiceSpeedMultiplier",1);De(this,"activeExpressionRateMultiplier",1);this.reflowEngine=new Hc(75),this.guideEngine=new Vc(this.reflowEngine),this.audioMixer=new Gc,this.mapEngine=new Xc,this.scrollReader=new $c,this.bookmarkEngine=new ga,this.state={mode:"browse",activeBookId:null,activeChapterIndex:0,activeWordIndex:0,isPlaying:!1,volumeBgm:.6,volumeVoice:.9,playbackRate:1,narratorType:"studio_master",selectedSingleVoice:"ferenc",isDucking:!1,activeMapId:null,mapZoom:1,mapPanX:0,mapPanY:0}}setDreamStage(e){this.dreamStage=e}setStatusCallback(e){this.statusCallback=e}setSelectedVoice(e){this.state.selectedSingleVoice=(e||"ferenc").toLowerCase(),ar(this.state.selectedSingleVoice),this.activeBook&&(this.state.mode==="read_listen"||this.state.mode==="audio_dream")&&this.startBackgroundChapterBuffer(),this.notify()}clearInterSegmentTimer(){this.interSegmentTimer!==null&&(clearTimeout(this.interSegmentTimer),this.interSegmentTimer=null)}cancelInflightAndClearAudio(e=!0,t=!1){if(this.playbackSessionId++,this.clearInterSegmentTimer(),t&&this.chapterBufferGenId++,this.ttsAbortController){try{this.ttsAbortController.abort()}catch{}this.ttsAbortController=null}cd(!1,t?"all":"high"),this.prefetchedUrls.forEach(n=>{if(n.startsWith("blob:"))try{URL.revokeObjectURL(n)}catch{}}),this.prefetchedUrls.clear(),this.audioMixer.clearVoice(),this.audioMixer.pause(),Io(),this.dreamStage&&this.dreamStage.setPaused(!0),this.isUsingWebSpeechChunk=!1,this.activeVoiceSpeedMultiplier=1,this.activeExpressionRateMultiplier=1,this.audioMixer.setVoiceExpressionGain(1),e&&(this.pausedChunkIndex=0),this.state.isPlaying=!1}stopAllAudio(e=!1){this.cancelInflightAndClearAudio(!0,!0),e&&(this.state.mode==="read_listen"||this.state.mode==="audio_dream")&&(this.state.mode="read"),this.notify()}onStateChange(e){this.onStateChangeCallback=e}notify(){this.onStateChangeCallback&&this.onStateChangeCallback({...this.state})}setMode(e){(e==="browse"||e==="map"||e==="bookmarks")&&this.cancelInflightAndClearAudio(!0,!0),this.state.mode=e,this.dreamStage&&this.dreamStage.setVisible(e==="audio_dream"),this.notify()}loadChapter(e,t=!1){if(!this.activeBook||e<0||e>=this.activeBook.chapters.length)return!1;this.cancelInflightAndClearAudio(!0,!0),this.state.activeChapterIndex=e;const n=this.activeBook.type==="scroll"||this.activeBook.type==="copy",r=this.activeBook.chapters[e];if(r){const s=r.paragraphs.join(`

`);let a=0;if(t){const o=s.split(/\s+/).filter(l=>l.length>0),c=Math.max(1,70);a=Math.max(0,o.length-c)}this.reflowEngine.setText(s,a),this.guideEngine.setActiveWordIndex(a),this.state.activeWordIndex=a,r.audioUrl&&!n&&this.audioMixer.loadVoice(r.audioUrl,()=>{this.state.isPlaying=!1,this.notify()},o=>{if(r.tokens&&r.tokens.length>0){const c=r.tokens.findIndex(l=>o>=l.startSec&&o<=l.endSec);c!==-1&&this.guideEngine.syncAudioProgress(c*8)}})}return this.notify(),!n&&(this.state.mode==="read_listen"||this.state.mode==="audio_dream")&&this.startBackgroundChapterBuffer(),!0}startBackgroundChapterBuffer(){if(!this.activeBook)return;const e=this.activeBook.chapters[this.state.activeChapterIndex];if(!e||e.audioUrl)return;const t=e.paragraphs.join(`

`);if(!t.trim())return;const n=(this.state.selectedSingleVoice||"ferenc").toLowerCase(),r=gr.find(o=>o.id===n),s=r?r.name:n.toUpperCase(),a=++this.chapterBufferGenId;(async()=>{const o=await Do(800);if(a!==this.chapterBufferGenId)return;const c=!o&&Mr()?await ps(n):!1;if(a!==this.chapterBufferGenId||!o&&!c)return;c&&ar(n);const l=o?Br(t,480,180):Br(t,180,120),d=Math.min(6,l.length);for(let h=0;h<d;h++){if(a!==this.chapterBufferGenId)return;for(;this.state.isPlaying&&a===this.chapterBufferGenId;)await new Promise(g=>setTimeout(g,400));if(a!==this.chapterBufferGenId)return;const u=l[h].text,f=o?await Os(u,n,this.state.playbackRate,void 0,45e3):await zr(u,n,void 0,!1,"low");if(f.audioUrl&&f.audioUrl.startsWith("blob:"))try{URL.revokeObjectURL(f.audioUrl)}catch{}if(a!==this.chapterBufferGenId)return;!this.state.isPlaying&&f.success&&this.statusCallback&&(h===d-1?this.statusCallback(`🎙️ ${s} (Azonnali indítás kész · ▶)`):this.statusCallback(`🎙️ ${s} (Előkészítve: ${h+1}/${d} · ▶)`))}})()}loadBook(e,t=0,n=0){this.activeBook=e,this.state.activeBookId=e.id;const r=e.type==="scroll"||e.type==="copy";this.scrollReader.activate(r),this.loadChapter(t,!1),n>0&&(this.reflowEngine.jumpToWord(n),this.guideEngine.setActiveWordIndex(n),this.state.activeWordIndex=n,this.notify())}loadMap(e){this.activeMap=e,this.state.activeMapId=e.id,this.mapEngine.loadMap(e),this.setMode("map")}handleContentTap(){if(!(this.state.mode==="browse"||this.state.mode==="bookmarks")){if(this.cancelInflightAndClearAudio(),this.activeBook){const e=this.activeBook.chapters[this.state.activeChapterIndex],t=this.guideEngine.getActiveWordIndex(),n=this.reflowEngine.getSnippetAt(t,16);this.bookmarkEngine.addBookmark({bookId:this.activeBook.id,chapterIndex:this.state.activeChapterIndex,chapterTitle:e?e.title:"Fejezet",wordIndex:t,charOffset:t*6,quoteSnippet:n,title:`Auto-Mentés: ${e?e.title:""}`,audioTimestamp:this.audioMixer.getCurrentTime(),isAuto:!0})}this.setMode("browse")}}resumeFromAutoBookmark(e){const t=this.bookmarkEngine.getAutoBookmark(e);if(!t||!this.activeBook)return!1;this.state.activeChapterIndex=t.chapterIndex;const n=this.activeBook.chapters[t.chapterIndex];return n&&(this.reflowEngine.setText(n.paragraphs.join(`

`),t.wordIndex),this.guideEngine.setActiveWordIndex(t.wordIndex),t.audioTimestamp!==void 0&&this.audioMixer.seek(t.audioTimestamp)),this.setMode("read_listen"),!0}togglePlayPause(){if(!(this.state.mode==="browse"||this.state.mode==="map"||this.state.mode==="bookmarks"))if(this.state.isPlaying)Io(),this.audioMixer.hasVoice()?(this.audioMixer.pause(),this.dreamStage&&this.dreamStage.setPaused(!0),this.state.isPlaying=!1,this.notify()):this.isUsingWebSpeechChunk?(this.cancelInflightAndClearAudio(!1),this.notify()):this.stopAllAudio(!1);else if(this.audioMixer.hasVoice())this.audioMixer.play(),this.dreamStage&&this.dreamStage.setPaused(!1),this.state.isPlaying=!0,this.notify();else{const e=this.reflowEngine.getCurrentIndex();this.playChapterVoice(this.state.activeChapterIndex,this.state.selectedSingleVoice,e,this.statusCallback,this.pausedChunkIndex)}}seekAudioToWordIndex(e){const t=this.reflowEngine.getTotalWordCount();if(!(t<=0)&&(this.guideEngine.setActiveWordIndex(e),this.state.activeWordIndex=e,this.audioMixer.hasVoice())){const n=this.audioMixer.getDuration();if(n>0){const s=Math.max(0,Math.min(.999,e/t))*n;this.audioMixer.seek(s)}}}async playChapterVoice(e,t,n=0,r,s=0){if(!this.activeBook||e<0||e>=this.activeBook.chapters.length)return;const a=C=>{r&&r(C),this.statusCallback&&this.statusCallback(C)};this.cancelInflightAndClearAudio(!0,!1);const o=this.playbackSessionId,c=new AbortController;this.ttsAbortController=c,this.state.activeChapterIndex=e;const l=this.activeBook.type==="scroll"||this.activeBook.type==="copy",d=this.activeBook.chapters[e];if(!d)return;const h=(t||this.state.selectedSingleVoice||"ferenc").toLowerCase();this.state.selectedSingleVoice=h;const u=gr.find(C=>C.id===h),f=u?u.name:h.toUpperCase(),g=d.paragraphs.join(`

`);if(!g.trim())return;this.reflowEngine.setText(g,n),this.guideEngine.setActiveWordIndex(n),this.state.activeWordIndex=n;const p=g.split(/\s+/).filter(C=>C.length>0).length;if(d.audioUrl&&!l){a(`🎧 Stúdió szinkron (${d.title})...`);let C=0;n>0&&p>0&&(C=Math.min(.999,n/p)*30),this.audioMixer.loadVoice(d.audioUrl,()=>{if(o!==this.playbackSessionId||!this.state.isPlaying)return;const H=this.state.activeChapterIndex+1;this.activeBook&&H<this.activeBook.chapters.length?this.playChapterVoice(H,h,0,r,0):this.stopAllAudio(!1)},H=>{if(o===this.playbackSessionId&&d.tokens&&d.tokens.length>0){const Y=d.tokens.findIndex(O=>H>=O.startSec&&H<=O.endSec);Y!==-1&&this.guideEngine.syncAudioProgress(Y*8)}},C),this.audioMixer.play(),this.state.isPlaying=!0,this.notify();return}this.state.isPlaying=!0,this.notify(),a(`🎙️ Hangmotor előkészítése (${f})...`);let m=await Do(800);if(o!==this.playbackSessionId||c.signal.aborted||!this.state.isPlaying)return;const y=m?Br(g,480,180):Br(g,180,120),A=y.map(C=>C.text);if(A.length===0){this.stopAllAudio(!1);return}const M=Math.max(0,Math.min(s,A.length-1));this.pausedChunkIndex=M;const P=!m&&Mr();let w=P?await ps(h):!1,_=!1;if(o!==this.playbackSessionId||c.signal.aborted||!this.state.isPlaying)return;!m&&P&&!w&&Uo(h,C=>{o===this.playbackSessionId&&this.state.isPlaying&&this.isUsingWebSpeechChunk&&a(`🔊 ${f} (Böngésző · P2P AI ${C}%)`)}).then(C=>{C&&(w=!0,ar(h))});const E=new Map;let k=-1;const L=(C,H)=>{if(C>=A.length)return;const Y=E.get(C);if(Y)return Y;const O=H==="local"?Os(A[C],h,this.state.playbackRate,c.signal,45e3):zr(A[C],h,c.signal,!1,"high");return O.then(j=>{if(j.success&&j.audioUrl)if(o!==this.playbackSessionId||c.signal.aborted)try{URL.revokeObjectURL(j.audioUrl)}catch{}else this.prefetchedUrls.add(j.audioUrl)}),E.set(C,O),O},U=(C,H)=>{const Y=L(C+1,H);Y&&Y.then(O=>{O.success&&O.audioUrl&&o===this.playbackSessionId&&!c.signal.aborted&&this.state.isPlaying&&k===C&&(this.prefetchedUrls.delete(O.audioUrl),this.audioMixer.preloadStandbyVoice(O.audioUrl))}),L(C+2,H),L(C+3,H),L(C+4,H)},W=(C,H,Y)=>{const O=j=>{if(o!==this.playbackSessionId)return;const V=this.audioMixer.getDuration();if(V>0&&p>0){const Q=Math.floor(H/A.length*p),X=Math.max(1,Math.floor(p/A.length)),me=Math.min(.999,j/V);this.guideEngine.syncAudioProgress(Math.min(p-1,Q+Math.floor(me*X)))}};this.audioMixer.getStandbyUrl()===C&&this.audioMixer.swapToStandbyVoice(Y,O)||(this.audioMixer.loadVoice(C,Y,O,0),this.audioMixer.play())},ee=async C=>{var j;if(o!==this.playbackSessionId||c.signal.aborted||!this.state.isPlaying)return;this.clearInterSegmentTimer(),this.pausedChunkIndex=C;const H=((j=y[C])==null?void 0:j.prosodyCue)||null;this.activeExpressionRateMultiplier=H?H.rateMultiplier:1,this.audioMixer.setVoiceExpressionGain(H?H.volumeMultiplier:1);const Y=()=>{if(o!==this.playbackSessionId||!this.state.isPlaying)return;const V=C+1;if(V<A.length){const Q=id(y[C],y[V]);this.pausedChunkIndex=V,Q<=0?ee(V):this.interSegmentTimer=setTimeout(()=>{this.interSegmentTimer=null,!(o!==this.playbackSessionId||!this.state.isPlaying)&&ee(V)},Q)}else{const Q=this.state.activeChapterIndex+1;this.activeBook&&Q<this.activeBook.chapters.length?this.playChapterVoice(Q,h,0,r,0):(this.stopAllAudio(!1),a("✅ Fejezet felolvasása befejezve"))}};if(m){a(`🎙️ ${f} (Helyi Piper AI · ${C+1}/${A.length})...`);const V=E.get(C);E.delete(C);const Q=V||Os(A[C],h,this.state.playbackRate,c.signal,45e3);C===M&&L(M+1,"local");const X=await Q;if(o!==this.playbackSessionId||c.signal.aborted||X.aborted||!this.state.isPlaying){if(X.audioUrl&&this.audioMixer.getStandbyUrl()!==X.audioUrl){this.prefetchedUrls.delete(X.audioUrl);try{URL.revokeObjectURL(X.audioUrl)}catch{}}return}if(X.success&&X.empty){Y();return}if(X.success&&X.audioUrl){this.isUsingWebSpeechChunk=!1,this.prefetchedUrls.delete(X.audioUrl),this.activeVoiceSpeedMultiplier=1;const me=Math.max(.7,Math.min(2,this.state.playbackRate*this.activeExpressionRateMultiplier));this.audioMixer.setPlaybackRate(me),k=C,W(X.audioUrl,C,Y),U(C,"local"),a(`🔊 ${f} (Helyi Piper AI · ${C+1}/${A.length})`);return}m=!1,E.clear(),P&&!w&&(w=await ps(h),w||Uo(h,me=>{o===this.playbackSessionId&&this.state.isPlaying&&this.isUsingWebSpeechChunk&&a(`🔊 ${f} (Böngésző · P2P AI ${me}%)`)}).then(me=>{me&&(w=!0,ar(h))}))}if(!m&&w){a(C===M?`🎙️ ${f} (P2P Piper AI indítása...)`:`🎙️ ${f} (P2P Piper AI · ${C+1}/${A.length})...`);const V=E.get(C);E.delete(C);const Q=V||zr(A[C],h,c.signal,!1,"high");C===M&&L(M+1,"opfs");let X=await Q;if(o!==this.playbackSessionId||c.signal.aborted||X.aborted||!this.state.isPlaying){if(X.audioUrl&&this.audioMixer.getStandbyUrl()!==X.audioUrl){this.prefetchedUrls.delete(X.audioUrl);try{URL.revokeObjectURL(X.audioUrl)}catch{}}return}if(!X.success&&_&&(X=await zr(A[C],h,c.signal,!0,"high"),o!==this.playbackSessionId||c.signal.aborted||X.aborted||!this.state.isPlaying)){if(X.audioUrl&&this.audioMixer.getStandbyUrl()!==X.audioUrl){this.prefetchedUrls.delete(X.audioUrl);try{URL.revokeObjectURL(X.audioUrl)}catch{}}return}if(X.success&&X.empty){_=!0,Y();return}if(X.success&&X.audioUrl){_=!0,this.isUsingWebSpeechChunk=!1,this.prefetchedUrls.delete(X.audioUrl),this.activeVoiceSpeedMultiplier=X.speedMultiplier||1;const me=Math.max(.7,Math.min(2,this.state.playbackRate*this.activeVoiceSpeedMultiplier*this.activeExpressionRateMultiplier));this.audioMixer.setPlaybackRate(me),k=C,W(X.audioUrl,C,Y),U(C,"opfs"),a(`🔊 ${f} (P2P Piper AI · ${C+1}/${A.length})`);return}if(_){console.warn(`[KrystConsoleController] P2P AI szakasz (${C+1}) kihagyva:`,X.error),Y();return}w=!1,E.clear()}this.isUsingWebSpeechChunk=!0;const O=P?dd(h):null;O!==null&&O<100?a(`🔊 ${f} (Böngésző · P2P AI ${O}%)`):a(`🔊 ${f} (Böngésző hang · ${C+1}/${A.length})`),ud(A[C],h,Math.max(.6,Math.min(2,this.state.playbackRate*this.activeExpressionRateMultiplier)),Y,()=>{o===this.playbackSessionId&&(this.stopAllAudio(!1),a("⚠️ A böngésző felolvasó nem elérhető ezen az eszközön."))},Math.max(0,Math.min(1,this.state.volumeVoice*(H?H.volumeMultiplier:1))))};await ee(M)}prepareBookForAudio(e,t="ferenc",n=0,r=0){this.stopAllAudio(!1),this.state.selectedSingleVoice=(t||"ferenc").toLowerCase(),ar(this.state.selectedSingleVoice),this.loadBook(e,n,r),this.setMode("read_listen"),this.startBackgroundChapterBuffer()}async playBookWithVoice(e,t="ferenc",n=0,r){this.activeBook=e,this.state.activeBookId=e.id,this.state.selectedSingleVoice=(t||"ferenc").toLowerCase();const s=e.type==="scroll"||e.type==="copy";this.scrollReader.activate(s),this.setMode("read_listen"),await this.playChapterVoice(this.state.activeChapterIndex||0,this.state.selectedSingleVoice,n,r)}async playScrollWithVoice(e,t="ferenc",n=0,r){return this.playBookWithVoice(e,t,n,r)}setBgmVolume(e){this.state.volumeBgm=e,this.audioMixer.setBgmVolume(e)}setVoiceVolume(e){this.state.volumeVoice=e,this.audioMixer.setVoiceVolume(e)}setPlaybackRate(e){const t=Math.max(.6,Math.min(e,2));this.state.playbackRate=t;const n=Math.max(.6,Math.min(2,t*this.activeVoiceSpeedMultiplier*this.activeExpressionRateMultiplier));this.audioMixer.setPlaybackRate(n),this.dreamStage&&this.dreamStage.setPlaybackSpeed(t)}stepForward(e){if(this.reflowEngine.isBusyAnimating())return!1;if(this.reflowEngine.isAtChapterEnd(e)){if(this.activeBook){const n=this.state.activeChapterIndex+1;if(n<this.activeBook.chapters.length)return this.loadChapter(n,!1),!0}return!1}if(this.guideEngine.setManualNavigating(!0),this.reflowEngine.stepForward(e,()=>{this.guideEngine.setManualNavigating(!1)})){const n=this.reflowEngine.getCurrentIndex();return this.seekAudioToWordIndex(n),this.notify(),!0}if(this.activeBook){const n=this.state.activeChapterIndex+1;if(n<this.activeBook.chapters.length)return this.loadChapter(n,!1),!0}return!1}stepBackward(e){if(this.reflowEngine.isBusyAnimating())return!1;if(this.reflowEngine.isAtChapterBeginning(e)){if(this.activeBook){const n=this.state.activeChapterIndex-1;if(n>=0)return this.loadChapter(n,!0),!0}return!1}if(this.guideEngine.setManualNavigating(!0),this.reflowEngine.stepBackward(e,()=>{this.guideEngine.setManualNavigating(!1)})){const n=this.reflowEngine.getCurrentIndex();return this.seekAudioToWordIndex(n),this.notify(),!0}if(this.activeBook){const n=this.state.activeChapterIndex-1;if(n>=0)return this.loadChapter(n,!0),!0}return!1}getState(){return{...this.state}}getActiveBook(){return this.activeBook}getActiveMap(){return this.activeMap}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ho="187",fd=0,ko=1,pd=2,ms=1,md=2,pr=3,Ai=0,pn=1,ei=2,Xi=0,_r=1,va=2,No=3,Fo=4,gd=5,Wi=100,_d=101,vd=102,xd=103,yd=104,Sd=200,Md=201,bd=202,Ed=203,Wl=204,Xl=205,Ad=206,Td=207,wd=208,Rd=209,Cd=210,Pd=211,Ld=212,Id=213,Dd=214,xa=0,ya=1,Sa=2,br=3,Ma=4,ba=5,Ea=6,Aa=7,$l=0,Ud=1,kd=2,ni=0,Kl=1,ql=2,Yl=3,Zl=4,Jl=5,jl=6,Ql=7,ec=300,qi=301,Er=302,Hs=303,Vs=304,Ta=1e3,ti=1001,wa=1002,en=1003,Nd=1004,Hr=1005,fn=1006,Gs=1007,pi=1008,_n=1009,tc=1010,nc=1011,Ar=1012,fo=1013,Gn=1014,zn=1015,Wn=1016,po=1017,mo=1018,Yi=1020,ic=35902,rc=35899,sc=1021,ac=1022,Hn=1023,_i=1026,mi=1027,oc=1028,go=1029,Ti=1030,_o=1031,vo=1033,gs=33776,_s=33777,vs=33778,xs=33779,Ra=35840,Ca=35841,Pa=35842,La=35843,Ia=36196,Da=37492,Ua=37496,ka=37488,Na=37489,Es=37490,Fa=37491,Oa=37808,Ba=37809,za=37810,Ha=37811,Va=37812,Ga=37813,Wa=37814,Xa=37815,$a=37816,Ka=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,ja=36492,Qa=36494,eo=36495,to=36283,no=36284,As=36285,io=36286,Fd=3200,ro=0,Od=1,hi="",yn="srgb",Ts="srgb-linear",ws="linear",At="srgb",Ws=7680,Bd=519,zd=512,Hd=513,Vd=514,lc=515,Gd=516,Wd=517,cc=518,dc=519,Xd=35044,Oo="300 es",In=2e3,Tr=2001;function $d(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){const i=Rs("canvas");return i.style.display="block",i}const Bo={};function zo(...i){const e="THREE."+i.shift();console.log(e,...i)}function uc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=uc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=uc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $i(...i){const e=i.join(" ");e in Bo||(Bo[e]=!0,et(...i))}function qd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Yd={[xa]:xa,[Sa]:Ea,[Ma]:Ma,[br]:ba,[ya]:ya,[Ea]:Sa,[Aa]:Aa,[ba]:br};class Ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xs=Math.PI/180,so=180/Math.PI;function Cr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Zd(i,e){return(i%e+e)%e}function $s(i,e,t){return(1-t)*i+t*e}function Jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qd(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const To=class To{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};To.prototype.isVector2=!0;let ct=To;class ji{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],d=n[r+2],h=n[r+3],u=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(h!==v||c!==u||l!==f||d!==g){let p=c*u+l*f+d*g+h*v;p<0&&(u=-u,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const y=Math.acos(p),A=Math.sin(y);m=Math.sin(m*y)/A,o=Math.sin(o*y)/A,c=c*m+u*o,l=l*m+f*o,d=d*m+g*o,h=h*m+v*o}else{c=c*m+u*o,l=l*m+f*o,d=d*m+g*o,h=h*m+v*o;const y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],d=n[r+3],h=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+d*h+c*f-l*u,e[t+1]=c*g+d*u+l*h-o*f,e[t+2]=l*g+d*f+o*u-c*h,e[t+3]=d*g-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(r/2),h=o(s/2),u=c(n/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-n*l,this._z=s*d+a*l+n*c-r*o,this._w=a*d-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const wo=class wo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ho.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ho.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),d=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-s*h,this.z=r+c*h+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ks.copy(this).projectOnVector(e),this.sub(Ks)}reflect(e){return this.sub(Ks.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wo.prototype.isVector3=!0;let J=wo;const Ks=new J,Ho=new ji,Ro=class Ro{constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=r[0],p=r[3],m=r[6],y=r[1],A=r[4],M=r[7],P=r[2],w=r[5],_=r[8];return s[0]=a*v+o*y+c*P,s[3]=a*p+o*A+c*w,s[6]=a*m+o*M+c*_,s[1]=l*v+d*y+h*P,s[4]=l*p+d*A+h*w,s[7]=l*m+d*M+h*_,s[2]=u*v+f*y+g*P,s[5]=u*p+f*A+g*w,s[8]=u*m+f*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*s*d+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*s,f=l*s-a*c,g=t*h+n*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*l-d*n)*v,e[2]=(o*n-r*a)*v,e[3]=u*v,e[4]=(d*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qs.makeScale(e,t)),this}rotate(e){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qs.makeRotation(-e)),this}translate(e,t){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ro.prototype.isMatrix3=!0;let tt=Ro;const qs=new tt,Vo=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Go=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eu(){const i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===At&&(r.r=ii(r.r),r.g=ii(r.g),r.b=ii(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:e,whitePoint:n,transfer:ws,toXYZ:Vo,fromXYZ:Go,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Vo,fromXYZ:Go,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}const pt=eu();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class tu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=Rs("canvas")),Ii.width=e.width,Ii.height=e.height;const r=Ii.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ii(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nu=0;class yo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ys(r[a].image)):s.push(Ys(r[a]))}else s=Ys(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ys(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let iu=0;const Zs=new J;class cn extends Ri{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,n=ti,r=ti,s=fn,a=pi,o=Hn,c=_n,l=cn.DEFAULT_ANISOTROPY,d=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Cr(),this.name="",this.source=new yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zs).x}get height(){return this.source.getSize(Zs).y}get depth(){return this.source.getSize(Zs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ta:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ta:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=ec;cn.DEFAULT_ANISOTROPY=1;const Co=class Co{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(l+1)/2,M=(f+1)/2,P=(m+1)/2,w=(d+u)/4,_=(h+v)/4,E=(g+p)/4;return A>M&&A>P?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=w/n,s=_/n):M>P?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=w/r,s=E/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=_/s,r=E/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Co.prototype.isVector4=!0;let Bt=Co;class ru extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new yo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends ru{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hc extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class su extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ls=class Ls{constructor(e,t,n,r,s,a,o,c,l,d,h,u,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,d,h,u,f,g,v,p)}set(e,t,n,r,s,a,o,c,l,d,h,u,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ls().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Di.setFromMatrixColumn(e,0).length(),s=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=a*d,f=a*h,g=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*d,f=a*h,g=o*d,v=o*h;t[0]=c*d,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=g*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+g,t[10]=u-v*h}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=a*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(au,e,ou)}lookAt(e,t,n){const r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),si.crossVectors(n,mn),si.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),si.crossVectors(n,mn)),si.normalize(),Vr.crossVectors(mn,si),r[0]=si.x,r[4]=Vr.x,r[8]=mn.x,r[1]=si.y,r[5]=Vr.y,r[9]=mn.y,r[2]=si.z,r[6]=Vr.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],A=n[7],M=n[11],P=n[15],w=r[0],_=r[4],E=r[8],k=r[12],L=r[1],U=r[5],W=r[9],ee=r[13],C=r[2],H=r[6],Y=r[10],O=r[14],j=r[3],V=r[7],Q=r[11],X=r[15];return s[0]=a*w+o*L+c*C+l*j,s[4]=a*_+o*U+c*H+l*V,s[8]=a*E+o*W+c*Y+l*Q,s[12]=a*k+o*ee+c*O+l*X,s[1]=d*w+h*L+u*C+f*j,s[5]=d*_+h*U+u*H+f*V,s[9]=d*E+h*W+u*Y+f*Q,s[13]=d*k+h*ee+u*O+f*X,s[2]=g*w+v*L+p*C+m*j,s[6]=g*_+v*U+p*H+m*V,s[10]=g*E+v*W+p*Y+m*Q,s[14]=g*k+v*ee+p*O+m*X,s[3]=y*w+A*L+M*C+P*j,s[7]=y*_+A*U+M*H+P*V,s[11]=y*E+A*W+M*Y+P*Q,s[15]=y*k+A*ee+M*O+P*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=c*f-l*u,A=o*f-l*h,M=o*u-c*h,P=a*f-l*d,w=a*u-c*d,_=a*h-o*d;return t*(v*y-p*A+m*M)-n*(g*y-p*P+m*w)+r*(g*A-v*P+m*_)-s*(g*M-v*w+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(s*d-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*o-n*a,A=t*c-r*a,M=t*l-s*a,P=n*c-r*o,w=n*l-s*o,_=r*l-s*c,E=d*v-h*g,k=d*p-u*g,L=d*m-f*g,U=h*p-u*v,W=h*m-f*v,ee=u*m-f*p,C=y*ee-A*W+M*U+P*L-w*k+_*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/C;return e[0]=(o*ee-c*W+l*U)*H,e[1]=(r*W-n*ee-s*U)*H,e[2]=(v*_-p*w+m*P)*H,e[3]=(u*w-h*_-f*P)*H,e[4]=(c*L-a*ee-l*k)*H,e[5]=(t*ee-r*L+s*k)*H,e[6]=(p*M-g*_-m*A)*H,e[7]=(d*_-u*M+f*A)*H,e[8]=(a*W-o*L+l*E)*H,e[9]=(n*L-t*W-s*E)*H,e[10]=(g*w-v*M+m*y)*H,e[11]=(h*M-d*w-f*y)*H,e[12]=(o*k-a*U-c*E)*H,e[13]=(t*U-n*k+r*E)*H,e[14]=(v*A-g*P-p*y)*H,e[15]=(d*P-h*A+u*y)*H,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+n,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,h=o+o,u=s*l,f=s*d,g=s*h,v=a*d,p=a*h,m=o*h,y=c*l,A=c*d,M=c*h,P=n.x,w=n.y,_=n.z;return r[0]=(1-(v+m))*P,r[1]=(f+M)*P,r[2]=(g-A)*P,r[3]=0,r[4]=(f-M)*w,r[5]=(1-(u+m))*w,r[6]=(p+y)*w,r[7]=0,r[8]=(g+A)*_,r[9]=(p-y)*_,r[10]=(1-(u+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Di.set(r[0],r[1],r[2]).length();const o=Di.set(r[4],r[5],r[6]).length(),c=Di.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Tn.copy(this);const l=1/a,d=1/o,h=1/c;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=d,Tn.elements[5]*=d,Tn.elements[6]*=d,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=In,c=!1){const l=this.elements,d=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r);let g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===In)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Tr)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=In,c=!1){const l=this.elements,d=2/(t-e),h=2/(n-r),u=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===In)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Tr)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ls.prototype.isMatrix4=!0;let Nt=Ls;const Di=new J,Tn=new Nt,au=new J(0,0,0),ou=new J(1,1,1),si=new J,Vr=new J,mn=new J,Wo=new Nt,Xo=new ji;class vi{constructor(e=0,t=0,n=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],h=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xo.setFromEuler(this),this.setFromQuaternion(Xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lu=0;const $o=new J,Ui=new ji,Yn=new Nt,Gr=new J,or=new J,cu=new J,du=new ji,Ko=new J(1,0,0),qo=new J(0,1,0),Yo=new J(0,0,1),Zo={type:"added"},uu={type:"removed"},ki={type:"childadded",child:null},Js={type:"childremoved",child:null};class dn extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new J,t=new vi,n=new ji,r=new J(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new tt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Ko,e)}rotateY(e){return this.rotateOnAxis(qo,e)}rotateZ(e){return this.rotateOnAxis(Yo,e)}translateOnAxis(e,t){return $o.copy(e).applyQuaternion(this.quaternion),this.position.add($o.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ko,e)}translateY(e){return this.translateOnAxis(qo,e)}translateZ(e){return this.translateOnAxis(Yo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(or,Gr,this.up):Yn.lookAt(Gr,or,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),Ui.setFromRotationMatrix(Yn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zo),ki.child=e,this.dispatchEvent(ki),ki.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uu),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zo),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,du,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dn.DEFAULT_UP=new J(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wr extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hu={type:"move"};class js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hu)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Wr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Qs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=Zd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Qs(a,s,e+1/3),this.g=Qs(a,s,e),this.b=Qs(a,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=yn){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const n=pc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return pt.workingToColorSpace(sn.copy(this),e),Math.round(ht(sn.r*255,0,255))*65536+Math.round(ht(sn.g*255,0,255))*256+Math.round(ht(sn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(sn.copy(this),t);const n=sn.r,r=sn.g,s=sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=yn){pt.workingToColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,r=sn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Xr);const n=$s(ai.h,Xr.h,t),r=$s(ai.s,Xr.s,t),s=$s(ai.l,Xr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new ut;ut.NAMES=pc;class fu extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new J,Zn=new J,ea=new J,Jn=new J,Ni=new J,Fi=new J,Jo=new J,ta=new J,na=new J,ia=new J,ra=new Bt,sa=new Bt,aa=new Bt;class Cn{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wn.subVectors(r,t),Zn.subVectors(n,t),ea.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Zn),c=wn.dot(ea),l=Zn.dot(Zn),d=Zn.dot(ea),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,g=(a*d-o*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return ra.setScalar(0),sa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,s.x),a.addScaledVector(sa,s.y),a.addScaledVector(aa,s.z),a}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),Zn.subVectors(e,t),wn.cross(Zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Ni.subVectors(r,n),Fi.subVectors(s,n),ta.subVectors(e,n);const c=Ni.dot(ta),l=Fi.dot(ta);if(c<=0&&l<=0)return t.copy(n);na.subVectors(e,r);const d=Ni.dot(na),h=Fi.dot(na);if(d>=0&&h<=d)return t.copy(r);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Ni,a);ia.subVectors(e,s);const f=Ni.dot(ia),g=Fi.dot(ia);if(g>=0&&f<=g)return t.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Fi,o);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Jo.subVectors(s,r),o=(h-d)/(h-d+(f-g)),t.copy(r).addScaledVector(Jo,o);const m=1/(p+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(Ni,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Pr{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),Kr.subVectors(this.max,lr),Oi.subVectors(e.a,lr),Bi.subVectors(e.b,lr),zi.subVectors(e.c,lr),oi.subVectors(Bi,Oi),li.subVectors(zi,Bi),Si.subVectors(Oi,zi);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Si.z,Si.y,oi.z,0,-oi.x,li.z,0,-li.x,Si.z,0,-Si.x,-oi.y,oi.x,0,-li.y,li.x,0,-Si.y,Si.x,0];return!oa(t,Oi,Bi,zi,Kr)||(t=[1,0,0,0,1,0,0,0,1],!oa(t,Oi,Bi,zi,Kr))?!1:(qr.crossVectors(oi,li),t=[qr.x,qr.y,qr.z],oa(t,Oi,Bi,zi,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const jn=[new J,new J,new J,new J,new J,new J,new J,new J],Rn=new J,$r=new Pr,Oi=new J,Bi=new J,zi=new J,oi=new J,li=new J,Si=new J,lr=new J,Kr=new J,qr=new J,Mi=new J;function oa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Mi.fromArray(i,s);const o=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),c=e.dot(Mi),l=t.dot(Mi),d=n.dot(Mi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Wt=new J,Yr=new ct;let pu=0;class gi extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?xo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}}class mc extends gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gc extends gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mn extends gi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const mu=new Pr,cr=new J,la=new J;class Is{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);const t=cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(la)),this.expandByPoint(cr.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let gu=0;const xn=new Nt,ca=new dn,Hi=new J,gn=new Pr,dr=new Pr,jt=new J;class Xn extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?gc:mc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(gn.min,dr.min),gn.expandByPoint(jt),jt.addVectors(gn.max,dr.max),gn.expandByPoint(jt)):(gn.expandByPoint(dr.min),gn.expandByPoint(dr.max))}gn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(jt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)jt.fromBufferAttribute(o,l),c&&(Hi.fromBufferAttribute(e,l),jt.add(Hi)),r=Math.max(r,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new J,c[k]=new J;const d=new J,h=new J,u=new J,f=new ct,g=new ct,v=new ct,p=new J,m=new J;function y(k,L,U){l[k]=l[L]=l[U]=1,d.fromBufferAttribute(n,k),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,U),f.fromBufferAttribute(s,k),g.fromBufferAttribute(s,L),v.fromBufferAttribute(s,U),h.sub(d),u.sub(d),g.sub(f),v.sub(f);const W=1/(g.x*v.y-v.x*g.y);isFinite(W)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(W),m.copy(u).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(W),o[k].add(p),o[L].add(p),o[U].add(p),c[k].add(m),c[L].add(m),c[U].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let k=0,L=A.length;k<L;++k){const U=A[k],W=U.start,ee=U.count;for(let C=W,H=W+ee;C<H;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new J,P=new J,w=new J,_=new J;function E(k){w.fromBufferAttribute(r,k),_.copy(w);const L=o[k];M.copy(L),M.sub(w.multiplyScalar(w.dot(L))).normalize(),P.crossVectors(_,L);const W=P.dot(c[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,W)}for(let k=0,L=n.count;k<L;++k)l[k]&&E(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new J,s=new J,a=new J,o=new J,c=new J,l=new J,d=new J,h=new J;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let m=0;m<d;m++)u[g++]=l[f++]}return new gi(u,d,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xn,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],h=s[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const da=new J,_u=new J,vu=new tt;class di{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=da.subVectors(n,t).cross(_u.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(da),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vu.getNormalMatrix(e),r=this.coplanarPoint(da).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let xu=0;class Qi extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=_r,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qn=new J,ua=new J,Zr=new J,Jr=new J;class _c{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ua.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(ua);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Jr.dot(this.direction),c=-Jr.dot(Zr),l=Jr.lengthSq(),d=Math.abs(1-a*a);let h,u,f,g;if(d>0)if(h=a*c-o,u=a*o-c,g=s*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+u*(u+2*c)+l);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ua).addScaledVector(Zr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),r=Qn.dot(Qn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),d>=0?(s=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,A=n.z-a.z,M=Math.abs(c),P=Math.abs(l),w=Math.abs(d);let _,E,k,L,U,W,ee,C,H,Y,O,j;if(M>=P&&M>=w?(k=c,W=h,H=g,j=m,c>=0?(_=l,E=d,L=u,U=f,ee=v,C=p,Y=y,O=A):(_=d,E=l,L=f,U=u,ee=p,C=v,Y=A,O=y)):P>=w?(k=l,W=u,H=v,j=y,l>=0?(_=d,E=c,L=f,U=h,ee=p,C=g,Y=A,O=m):(_=c,E=d,L=h,U=f,ee=g,C=p,Y=m,O=A)):(k=d,W=f,H=p,j=A,d>=0?(_=c,E=l,L=h,U=u,ee=g,C=v,Y=m,O=y):(_=l,E=c,L=u,U=h,ee=v,C=g,Y=y,O=m)),k===0)return null;const V=_/k,Q=E/k,X=1/k,me=L-V*W,qe=U-Q*W,le=ee-V*H,Te=C-Q*H,ze=Y-V*j,Ke=O-Q*j,Pe=ze*Te-Ke*le,je=me*Ke-qe*ze,dt=le*qe-Te*me;if(r){if(Pe<0||je<0||dt<0)return null}else if((Pe<0||je<0||dt<0)&&(Pe>0||je>0||dt>0))return null;const re=Pe+je+dt;if(re===0)return null;const Ge=X*(Pe*W+je*H+dt*j);return(re>0?Ge<0:Ge>0)?null:this.at(Ge/re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yu extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jo=new Nt,bi=new _c,jr=new Is,Qo=new J,Qr=new J,es=new J,ts=new J,ha=new J,ns=new J,el=new J,is=new J;class xi extends dn{constructor(e=new Xn,t=new yu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ns.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],h=s[c];d!==0&&(ha.fromBufferAttribute(h,e),a?ns.addScaledVector(ha,d):ns.addScaledVector(ha.sub(t),d))}t.add(ns)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),bi.copy(e.ray).recast(e.near),!(jr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(jr,Qo)===null||bi.origin.distanceToSquared(Qo)>(e.far-e.near)**2))&&(jo.copy(s).invert(),bi.copy(e.ray).applyMatrix4(jo),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,P=A;M<P;M+=3){const w=o.getX(M),_=o.getX(M+1),E=o.getX(M+2);r=rs(this,m,e,n,l,d,h,w,_,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);r=rs(this,a,e,n,l,d,h,y,A,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),A=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,P=A;M<P;M+=3){const w=M,_=M+1,E=M+2;r=rs(this,m,e,n,l,d,h,w,_,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=p,A=p+1,M=p+2;r=rs(this,a,e,n,l,d,h,y,A,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Su(i,e,t,n,r,s,a,o){let c;if(e.side===pn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Ai,o),c===null)return null;is.copy(o),is.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(is);return l<t.near||l>t.far?null:{distance:l,point:is.clone(),object:i}}function rs(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Qr),i.getVertexPosition(c,es),i.getVertexPosition(l,ts);const d=Su(i,e,t,n,Qr,es,ts,el);if(d){const h=new J;Cn.getBarycoord(el,Qr,es,ts,h),r&&(d.uv=Cn.getInterpolatedAttribute(r,o,c,l,h,new ct)),s&&(d.uv1=Cn.getInterpolatedAttribute(s,o,c,l,h,new ct)),a&&(d.normal=Cn.getInterpolatedAttribute(a,o,c,l,h,new J),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new J,materialIndex:0};Cn.getNormal(Qr,es,ts,u.normal),d.face=u,d.barycoord=h}return d}class Mu extends cn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=en,d=en,h,u){super(null,a,o,c,l,d,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ei=new Is,bu=new ct(.5,.5),ss=new J;class wr{constructor(e=new di,t=new di,n=new di,r=new di,s=new di,a=new di){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],h=s[5],u=s[6],f=s[7],g=s[8],v=s[9],p=s[10],m=s[11],y=s[12],A=s[13],M=s[14],P=s[15];if(r[0].setComponents(l-a,f-d,m-g,P-y).normalize(),r[1].setComponents(l+a,f+d,m+g,P+y).normalize(),r[2].setComponents(l+o,f+h,m+v,P+A).normalize(),r[3].setComponents(l-o,f-h,m-v,P-A).normalize(),n)r[4].setComponents(c,u,p,M).normalize(),r[5].setComponents(l-c,f-u,m-p,P-M).normalize();else if(r[4].setComponents(l-c,f-u,m-p,P-M).normalize(),t===In)r[5].setComponents(l+c,f+u,m+p,P+M).normalize();else if(t===Tr)r[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=bu.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ss.x=r.normal.x>0?e.max.x:e.min.x,ss.y=r.normal.y>0?e.max.y:e.min.y,ss.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ss)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tl=new Nt;class So{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];tl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new wr),n[r].setFromProjectionMatrix(tl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new So().copy(this)}}class vc extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nl=new Nt,ao=new _c,as=new Is,os=new J;class Eu extends dn{constructor(e=new Xn,t=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(r),as.radius+=s,e.ray.intersectsSphere(as)===!1)return;nl.copy(r).invert(),ao.copy(e.ray).applyMatrix4(nl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,v=f;g<v;g++){const p=l.getX(g);os.fromBufferAttribute(h,p),il(os,p,c,r,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,v=f;g<v;g++)os.fromBufferAttribute(h,g),il(os,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function il(i,e,t,n,r,s,a){const o=ao.distanceSqToPoint(i);if(o<t){const c=new J;ao.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class xc extends cn{constructor(e=[],t=qi,n,r,s,a,o,c,l,d){super(e,t,n,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zi extends cn{constructor(e,t,n=Gn,r,s,a,o=en,c=en,l,d=_i,h=1){if(d!==_i&&d!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yc extends Zi{constructor(e,t=Gn,n=qi,r,s,a=en,o=en,c,l=_i){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,r,s,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sc extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Lr extends Xn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Mn(l,3)),this.setAttribute("normal",new Mn(d,3)),this.setAttribute("uv",new Mn(h,2));function g(v,p,m,y,A,M,P,w,_,E,k){const L=M/_,U=P/E,W=M/2,ee=P/2,C=w/2,H=_+1,Y=E+1;let O=0,j=0;const V=new J;for(let Q=0;Q<Y;Q++){const X=Q*U-ee;for(let me=0;me<H;me++){const qe=me*L-W;V[v]=qe*y,V[p]=X*A,V[m]=C,l.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[m]=w>0?1:-1,d.push(V.x,V.y,V.z),h.push(me/_),h.push(1-Q/E),O+=1}}for(let Q=0;Q<E;Q++)for(let X=0;X<_;X++){const me=u+X+H*Q,qe=u+X+H*(Q+1),le=u+(X+1)+H*(Q+1),Te=u+(X+1)+H*Q;c.push(me,qe,Te),c.push(qe,le,Te),j+=6}o.addGroup(f,j,k),f+=j,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Mo extends Xn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),l(n),d(),this.setAttribute("position",new Mn(s,3)),this.setAttribute("normal",new Mn(s.slice(),3)),this.setAttribute("uv",new Mn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const A=new J,M=new J,P=new J;for(let w=0;w<t.length;w+=3)f(t[w+0],A),f(t[w+1],M),f(t[w+2],P),c(A,M,P,y)}function c(y,A,M,P){const w=P+1,_=[];for(let E=0;E<=w;E++){_[E]=[];const k=y.clone().lerp(M,E/w),L=A.clone().lerp(M,E/w),U=w-E;for(let W=0;W<=U;W++)W===0&&E===w?_[E][W]=k:_[E][W]=k.clone().lerp(L,W/U)}for(let E=0;E<w;E++)for(let k=0;k<2*(w-E)-1;k++){const L=Math.floor(k/2);k%2===0?(u(_[E][L+1]),u(_[E+1][L]),u(_[E][L])):(u(_[E][L+1]),u(_[E+1][L+1]),u(_[E+1][L]))}}function l(y){const A=new J;for(let M=0;M<s.length;M+=3)A.x=s[M+0],A.y=s[M+1],A.z=s[M+2],A.normalize().multiplyScalar(y),s[M+0]=A.x,s[M+1]=A.y,s[M+2]=A.z}function d(){const y=new J;for(let A=0;A<s.length;A+=3){y.x=s[A+0],y.y=s[A+1],y.z=s[A+2];const M=p(y)/2/Math.PI+.5,P=m(y)/Math.PI+.5;a.push(M,1-P)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const A=a[y+0],M=a[y+2],P=a[y+4],w=Math.max(A,M,P),_=Math.min(A,M,P);w>.9&&_<.1&&(A<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,A){const M=y*3;A.x=e[M+0],A.y=e[M+1],A.z=e[M+2]}function g(){const y=new J,A=new J,M=new J,P=new J,w=new ct,_=new ct,E=new ct;for(let k=0,L=0;k<s.length;k+=9,L+=6){y.set(s[k+0],s[k+1],s[k+2]),A.set(s[k+3],s[k+4],s[k+5]),M.set(s[k+6],s[k+7],s[k+8]),w.set(a[L+0],a[L+1]),_.set(a[L+2],a[L+3]),E.set(a[L+4],a[L+5]),P.copy(y).add(A).add(M).divideScalar(3);const U=p(P);v(w,L+0,y,U),v(_,L+2,A,U),v(E,L+4,M,U)}}function v(y,A,M,P){P<0&&y.x===1&&(a[A]=y.x-1),M.x===0&&M.z===0&&(a[A]=P/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.vertices,e.indices,e.radius,e.detail)}}class bo extends Mo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bo(e.radius,e.detail)}}class Ds extends Xn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,d=c+1,h=e/o,u=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const y=m*u-a;for(let A=0;A<l;A++){const M=A*h-s;g.push(M,-y,0),v.push(0,0,1),p.push(A/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){const A=y+l*m,M=y+l*(m+1),P=y+1+l*(m+1),w=y+1+l*m;f.push(A,M,w),f.push(M,P,w)}this.setIndex(f),this.setAttribute("position",new Mn(g,3)),this.setAttribute("normal",new Mn(v,3)),this.setAttribute("uv",new Mn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(rl(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(rl(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Ji(i[t]);for(const r in n)e[r]=n[r]}return e}function rl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Au(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Tu={clone:Ji,merge:ln};var wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=Au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(r.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(r.value);break;case"v3":this.uniforms[n].value=new J().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cu extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pu extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lu extends Pu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Iu extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Du extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bc extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const fa=new Nt,sl=new J,al=new J;class Uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(sl),al.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(al),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fa,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ls=new J,cs=new ji,Fn=new J;class Ec extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ls,cs,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ls,cs,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ls,cs,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ls,cs,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ci=new J,ol=new ct,ll=new ct;class Sn extends Ec{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,ol,ll),t.subVectors(ll,ol)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ku extends Uu{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class Nu extends bc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Fu extends Ec{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ou extends bc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Vi=-90,Gi=1;class oo extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Sn(Vi,Gi,e,t);r.layers=this.layers,this.add(r);const s=new Sn(Vi,Gi,e,t);s.layers=this.layers,this.add(s);const a=new Sn(Vi,Gi,e,t);a.layers=this.layers,this.add(a);const o=new Sn(Vi,Gi,e,t);o.layers=this.layers,this.add(o);const c=new Sn(Vi,Gi,e,t);c.layers=this.layers,this.add(c);const l=new Sn(Vi,Gi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bu extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function cl(i,e,t,n){const r=zu(n);switch(t){case sc:return i*e;case oc:return i*e/r.components*r.byteLength;case go:return i*e/r.components*r.byteLength;case Ti:return i*e*2/r.components*r.byteLength;case _o:return i*e*2/r.components*r.byteLength;case ac:return i*e*3/r.components*r.byteLength;case Hn:return i*e*4/r.components*r.byteLength;case vo:return i*e*4/r.components*r.byteLength;case gs:case _s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vs:case xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case La:return Math.max(i,16)*Math.max(e,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Da:case ka:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Es:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ja:case Qa:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*8;case As:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zu(i){switch(i){case _n:case tc:return{byteLength:1,components:1};case Ar:case nc:case Wn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Gn:case fo:case zn:return{byteLength:4,components:1};case ic:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ho}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ho);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ac(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Hu(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,Wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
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
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,th=`#ifdef USE_IRIDESCENCE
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
#endif`,nh=`#ifdef USE_BUMPMAP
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
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ch=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uh=`#define PI 3.141592653589793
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
} // validated`,hh=`vec3 transformedNormal = objectNormal;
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
#endif`,fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_h="gl_FragColor = linearToOutputTexel( gl_FragColor );",vh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xh=`#ifdef USE_ENVMAP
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
#endif`,yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sh=`#ifdef USE_ENVMAP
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
#endif`,Mh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bh=`#ifdef USE_ENVMAP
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
#endif`,Eh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ah=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Th=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rh=`#ifdef USE_GRADIENTMAP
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
}`,Ch=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ph=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ih=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oh=`PhysicalMaterial material;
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
#endif`,Bh=`uniform sampler2D dfgLUT;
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
}`,zh=`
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jh=`#if defined( USE_POINTS_UV )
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
#endif`,jh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tf=`#if defined( USE_MORPHCOLORS )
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
#endif`,nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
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
#endif`,sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wf=`float getShadowMask() {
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
}`,Rf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,If=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform float backgroundBlurriness;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,Zf=`#define DISTANCE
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
}`,Jf=`#define DISTANCE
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`uniform float scale;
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
}`,tp=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,ip=`uniform vec3 diffuse;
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
}`,rp=`#define LAMBERT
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
}`,sp=`#define LAMBERT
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
}`,ap=`#define MATCAP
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
}`,op=`#define MATCAP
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
}`,lp=`#define NORMAL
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
}`,cp=`#define NORMAL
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
}`,dp=`#define PHONG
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
}`,up=`#define PHONG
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
}`,hp=`#define STANDARD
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
}`,fp=`#define STANDARD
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
}`,pp=`#define TOON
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
}`,mp=`#define TOON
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
}`,gp=`uniform float size;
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,xp=`uniform vec3 color;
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
}`,yp=`uniform float rotation;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Vu,alphahash_pars_fragment:Gu,alphamap_fragment:Wu,alphamap_pars_fragment:Xu,alphatest_fragment:$u,alphatest_pars_fragment:Ku,aomap_fragment:qu,aomap_pars_fragment:Yu,batching_pars_vertex:Zu,batching_vertex:Ju,begin_vertex:ju,beginnormal_vertex:Qu,bsdfs:eh,iridescence_fragment:th,bumpmap_pars_fragment:nh,clipping_planes_fragment:ih,clipping_planes_pars_fragment:rh,clipping_planes_pars_vertex:sh,clipping_planes_vertex:ah,color_fragment:oh,color_pars_fragment:lh,color_pars_vertex:ch,color_vertex:dh,common:uh,defaultnormal_vertex:hh,displacementmap_pars_vertex:fh,displacementmap_vertex:ph,emissivemap_fragment:mh,emissivemap_pars_fragment:gh,colorspace_fragment:_h,colorspace_pars_fragment:vh,envmap_fragment:xh,envmap_common_pars_fragment:yh,envmap_pars_fragment:Sh,envmap_pars_vertex:Mh,envmap_physical_pars_fragment:Dh,envmap_vertex:bh,fog_vertex:Eh,fog_pars_vertex:Ah,fog_fragment:Th,fog_pars_fragment:wh,gradientmap_pars_fragment:Rh,lightmap_pars_fragment:Ch,lights_lambert_fragment:Ph,lights_lambert_pars_fragment:Lh,lights_pars_begin:Ih,lights_toon_fragment:Uh,lights_toon_pars_fragment:kh,lights_phong_fragment:Nh,lights_phong_pars_fragment:Fh,lights_physical_fragment:Oh,lights_physical_pars_fragment:Bh,lights_fragment_begin:zh,lights_fragment_maps:Hh,lights_fragment_end:Vh,lightprobes_pars_fragment:Gh,logdepthbuf_fragment:Wh,logdepthbuf_pars_fragment:Xh,logdepthbuf_pars_vertex:$h,logdepthbuf_vertex:Kh,map_fragment:qh,map_pars_fragment:Yh,map_particle_fragment:Zh,map_particle_pars_fragment:Jh,metalnessmap_fragment:jh,metalnessmap_pars_fragment:Qh,morphinstance_vertex:ef,morphcolor_vertex:tf,morphnormal_vertex:nf,morphtarget_pars_vertex:rf,morphtarget_vertex:sf,normal_fragment_begin:af,normal_fragment_maps:of,normal_pars_fragment:lf,normal_pars_vertex:cf,normal_vertex:df,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:ff,clearcoat_pars_fragment:pf,iridescence_pars_fragment:mf,opaque_fragment:gf,packing:_f,premultiplied_alpha_fragment:vf,project_vertex:xf,dithering_fragment:yf,dithering_pars_fragment:Sf,roughnessmap_fragment:Mf,roughnessmap_pars_fragment:bf,shadowmap_pars_fragment:Ef,shadowmap_pars_vertex:Af,shadowmap_vertex:Tf,shadowmask_pars_fragment:wf,skinbase_vertex:Rf,skinning_pars_vertex:Cf,skinning_vertex:Pf,skinnormal_vertex:Lf,specularmap_fragment:If,specularmap_pars_fragment:Df,tonemapping_fragment:Uf,tonemapping_pars_fragment:kf,transmission_fragment:Nf,transmission_pars_fragment:Ff,uv_pars_fragment:Of,uv_pars_vertex:Bf,uv_vertex:zf,worldpos_vertex:Hf,background_vert:Vf,background_frag:Gf,backgroundCube_vert:Wf,backgroundCube_frag:Xf,cube_vert:$f,cube_frag:Kf,depth_vert:qf,depth_frag:Yf,distance_vert:Zf,distance_frag:Jf,equirect_vert:jf,equirect_frag:Qf,linedashed_vert:ep,linedashed_frag:tp,meshbasic_vert:np,meshbasic_frag:ip,meshlambert_vert:rp,meshlambert_frag:sp,meshmatcap_vert:ap,meshmatcap_frag:op,meshnormal_vert:lp,meshnormal_frag:cp,meshphong_vert:dp,meshphong_frag:up,meshphysical_vert:hp,meshphysical_frag:fp,meshtoon_vert:pp,meshtoon_frag:mp,points_vert:gp,points_frag:_p,shadow_vert:vp,shadow_frag:xp,sprite_vert:yp,sprite_frag:Sp},ke={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Bn={basic:{uniforms:ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:ln([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:ln([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ut(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:ln([ke.points,ke.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:ln([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:ln([ke.common,ke.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:ln([ke.sprite,ke.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:ln([ke.common,ke.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:ln([ke.lights,ke.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Bn.physical={uniforms:ln([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const ds={r:0,b:0,g:0},Mp=new Nt,Tc=new tt;Tc.set(-1,0,0,0,1,0,0,0,1);function bp(i,e,t,n,r,s){const a=new ut(0);let o=r===!0?0:1,c,l,d=null,h=0,u=null;function f(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){const M=y.backgroundBlurriness>0;A=e.get(A,M)}return A}function g(y){let A=!1;const M=f(y);M===null?p(a,o):M&&M.isColor&&(p(M,1),A=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,A){const M=f(A);M&&M.isCubeTexture?(l===void 0&&(l=new xi(new Lr(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Ji(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tc),l.material.toneMapped=pt.getTransfer(M.colorSpace)!==At,(d!==M||h!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new xi(new Ds(2,2),new wi({name:"BackgroundMaterial",uniforms:Ji(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=pt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,A){y.getRGB(ds,Mc(i)),t.buffers.color.setClear(ds.r,ds.g,ds.b,A,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),o=A,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Ep(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(U,W,ee,C,H){let Y=!1;const O=h(U,C,ee,W);s!==O&&(s=O,l(s.object)),Y=f(U,C,ee,H),Y&&g(U,C,ee,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(U,W,ee,C),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function h(U,W,ee,C){const H=C.wireframe===!0;let Y=n[W.id];Y===void 0&&(Y={},n[W.id]=Y);const O=U.isInstancedMesh===!0?U.id:0;let j=Y[O];j===void 0&&(j={},Y[O]=j);let V=j[ee.id];V===void 0&&(V={},j[ee.id]=V);let Q=V[H];return Q===void 0&&(Q=u(c()),V[H]=Q),Q}function u(U){const W=[],ee=[],C=[];for(let H=0;H<t;H++)W[H]=0,ee[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:ee,attributeDivisors:C,object:U,attributes:{},index:null}}function f(U,W,ee,C){const H=s.attributes,Y=W.attributes;let O=0;const j=ee.getAttributes();for(const V in j)if(j[V].location>=0){const X=H[V];let me=Y[V];if(me===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(me=U.instanceColor)),X===void 0||X.attribute!==me||me&&X.data!==me.data)return!0;O++}return s.attributesNum!==O||s.index!==C}function g(U,W,ee,C){const H={},Y=W.attributes;let O=0;const j=ee.getAttributes();for(const V in j)if(j[V].location>=0){let X=Y[V];X===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(X=U.instanceColor));const me={};me.attribute=X,X&&X.data&&(me.data=X.data),H[V]=me,O++}s.attributes=H,s.attributesNum=O,s.index=C}function v(){const U=s.newAttributes;for(let W=0,ee=U.length;W<ee;W++)U[W]=0}function p(U){m(U,0)}function m(U,W){const ee=s.newAttributes,C=s.enabledAttributes,H=s.attributeDivisors;ee[U]=1,C[U]===0&&(i.enableVertexAttribArray(U),C[U]=1),H[U]!==W&&(i.vertexAttribDivisor(U,W),H[U]=W)}function y(){const U=s.newAttributes,W=s.enabledAttributes;for(let ee=0,C=W.length;ee<C;ee++)W[ee]!==U[ee]&&(i.disableVertexAttribArray(ee),W[ee]=0)}function A(U,W,ee,C,H,Y,O){O===!0?i.vertexAttribIPointer(U,W,ee,H,Y):i.vertexAttribPointer(U,W,ee,C,H,Y)}function M(U,W,ee,C){v();const H=C.attributes,Y=ee.getAttributes(),O=W.defaultAttributeValues;for(const j in Y){const V=Y[j];if(V.location>=0){let Q=H[j];if(Q===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){const X=Q.normalized,me=Q.itemSize,qe=e.get(Q);if(qe===void 0)continue;const le=qe.buffer,Te=qe.type,ze=qe.bytesPerElement,Ke=Te===i.INT||Te===i.UNSIGNED_INT||Q.gpuType===fo;if(Q.isInterleavedBufferAttribute){const Pe=Q.data,je=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,dt=Q.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)m(V.location+re,Pe.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let re=0;re<V.locationSize;re++)p(V.location+re);i.bindBuffer(i.ARRAY_BUFFER,le);for(let re=0;re<V.locationSize;re++)A(V.location+re,me/V.locationSize,Te,X,je*ze,(dt+me/V.locationSize*re)*ze,Ke)}else{if(Q.isInstancedBufferAttribute){for(let Pe=0;Pe<V.locationSize;Pe++)m(V.location+Pe,Q.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)p(V.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Pe=0;Pe<V.locationSize;Pe++)A(V.location+Pe,me/V.locationSize,Te,X,me*ze,me/V.locationSize*Pe*ze,Ke)}}else if(O!==void 0){const X=O[j];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(V.location,X);break;case 3:i.vertexAttrib3fv(V.location,X);break;case 4:i.vertexAttrib4fv(V.location,X);break;default:i.vertexAttrib1fv(V.location,X)}}}}y()}function P(){k();for(const U in n){const W=n[U];for(const ee in W){const C=W[ee];for(const H in C){const Y=C[H];for(const O in Y)d(Y[O].object),delete Y[O];delete C[H]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;const W=n[U.id];for(const ee in W){const C=W[ee];for(const H in C){const Y=C[H];for(const O in Y)d(Y[O].object),delete Y[O];delete C[H]}}delete n[U.id]}function _(U){for(const W in n){const ee=n[W];for(const C in ee){const H=ee[C];if(H[U.id]===void 0)continue;const Y=H[U.id];for(const O in Y)d(Y[O].object),delete Y[O];delete H[U.id]}}}function E(U){for(const W in n){const ee=n[W],C=U.isInstancedMesh===!0?U.id:0,H=ee[C];if(H!==void 0){for(const Y in H){const O=H[Y];for(const j in O)d(O[j].object),delete O[j];delete H[Y]}delete ee[C],Object.keys(ee).length===0&&delete n[W]}}}function k(){L(),a=!0,s!==r&&(s=r,l(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:k,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Ap(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Tp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const E=_===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==_n&&_!==zn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(et("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:P,samples:w}}function wp(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new di,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||r;return r=u,n=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?d(null):l();else{const y=s?0:n,A=y*4;let M=m.clippingState||null;c.value=M,M=d(g,u,A,f);for(let P=0;P!==A;++P)M[P]=t[P];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=f;A!==v;++A,M+=4)a.copy(h[A]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Eo extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lr(5,5,5),s=new wi({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Xi});s.uniforms.tEquirect.value=t;const a=new xi(r,s),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=fn),new oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const dl=256,Rp=3,Cp=20,wc=256,Rc=16,Pp=3,Lp=new J,Ip=new ut;class Cs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oo(1,10,null),this._boxMesh=new xi(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Lp}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Ip));const p=new oo(n,r,d);return p.position.copy(o),p.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dl,Jd(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===Er?this._setSize(e.image.length===0?dl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=ul(e,!1,!1),n=Math.log2(e)-Rp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ul(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qi||e.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=fl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dp(),this._integrationMaterial=Up());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Rc);for(let a=0;a<=n;a++){const o=Cs.lodToRoughness(a,n);if(a>n-Pp)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(wc*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kp());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function ul(i,e,t){return new Eo(i,{minFilter:pi,generateMipmaps:e,type:Wn,colorSpace:Ts,depthBuffer:t})}function Ir(i,e,t){return new wi({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:pn,blending:Xi,depthTest:!1,depthWrite:!1})}function Dp(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wc}u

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
	`)}function Up(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rc}},`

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
	`)}function kp(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cp}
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
	`)}function hl(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fl(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Np(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===Hs||f===Vs)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const v=new Eo(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===Hs||f===Vs,v=f===qi||f===Er;if(g||v){let p=t.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Cs(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const y=u.image;return g&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Cs(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function o(u,f){return f===Hs?u.mapping=qi:f===Vs&&(u.mapping=Er),u}function c(u){let f=0;const g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Fp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&$i("WebGLRenderer: "+n+" extension not supported."),r}}}function Op(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const v=s.get(g);v&&(e.remove(v),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(g){const v=g.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function h(g){const v=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const y=v!==null?v.array.length:p.array.length/3-1,A=p.count>=65535?gc:mc,M=new A(Math.ceil(y/3)*6,1),P=M.array;if(v!==null){const _=v.array;m=v.version;for(let E=0,k=0;E<y;E+=3){const L=_[E+0],U=_[E+1],W=_[E+2];P[k++]=L,P[k++]=U,P[k++]=U,P[k++]=W,P[k++]=W,P[k++]=L}}else{m=p.version;for(let _=0,E=0;_<y;_+=3){const k=_+0,L=_+1,U=_+2;P[E++]=k,P[E++]=L,P[E++]=L,P[E++]=U,P[E++]=U,P[E++]=k}}M.version=m;const w=s.get(g);w&&e.remove(w),s.set(g,M)}function u(g){const v=s.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&h(g)}else h(g);return s.get(g)}function f(){for(const g in r){const v=r[g].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function Bp(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,s,h*a),t.update(u,n,1)}function l(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,s,h*a,f),t.update(u,n,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,h,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function zp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Hp(i,e,t){const n=new WeakMap,r=new Bt;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let k=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let A=0;f===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let M=o.attributes.position.count*A,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*P*4*h),_=new hc(w,M,P,h);_.type=zn,_.needsUpdate=!0;const E=A*4;for(let L=0;L<h;L++){const U=p[L],W=m[L],ee=y[L],C=M*P*4*L;for(let H=0;H<U.count;H++){const Y=H*E;f===!0&&(r.fromBufferAttribute(U,H),w[C+Y+0]=r.x,w[C+Y+1]=r.y,w[C+Y+2]=r.z,w[C+Y+3]=0),g===!0&&(r.fromBufferAttribute(W,H),w[C+Y+4]=r.x,w[C+Y+5]=r.y,w[C+Y+6]=r.z,w[C+Y+7]=0),v===!0&&(r.fromBufferAttribute(ee,H),w[C+Y+8]=r.x,w[C+Y+9]=r.y,w[C+Y+10]=r.z,w[C+Y+11]=ee.itemSize===4?r.w:1)}}u={count:h,texture:_,size:new ct(M,P)},n.set(o,u),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Vp(i,e,t,n,r){let s=new WeakMap;function a(l){const d=r.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function o(){s=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Gp={[Kl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function Wp(i,e,t,n,r,s){const a=new Vn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new Xn;d.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mn([0,2,0,0,2,0],2));const h=new Cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xi(d,h),f=new Fu(-1,1,1,-1,0,1);let g=null,v=null,p=!1,m,y=null,A=[],M=!1;this.setSize=function(P,w){a.setSize(P,w),o!==null&&o.setSize(P,w),c!==null&&c.setSize(P,w);for(let _=0;_<A.length;_++){const E=A[_];E.setSize&&E.setSize(P,w)}},this.setEffects=function(P){A=P,M=A.length>0&&A[0].isRenderPass===!0;const w=a.width,_=a.height;A.length>0&&o===null&&(o=new Vn(w,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(w,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&A.some(k=>k.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new Zi(w,_),s===!0&&(l.format=mi,l.type=Yi)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let k=0;k<A.length;k++){const L=A[k];L.setSize&&L.setSize(w,_),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(P,w){if(p||P.toneMapping===ni&&A.length===0)return!1;if(y=w,w!==null){const _=w.width,E=w.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return M===!1&&P.setRenderTarget(a),m=P.toneMapping,P.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(P,w){P.toneMapping=m,p=!0;let _=a,E=o;for(let k=0;k<A.length;k++){const L=A[k];L.enabled!==!1&&(L.render(P,E,_,w),L.needsSwap!==!1&&(_=E,E=E===o?c:o))}if(g!==P.outputColorSpace||v!==P.toneMapping){g=P.outputColorSpace,v=P.toneMapping,h.defines={},pt.getTransfer(g)===At&&(h.defines.SRGB_TRANSFER="");const k=Gp[v];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(y),P.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const Cc=new cn,Pc=new Zi(1,1),Lc=new yc(1),Ic=new hc,Dc=new su,Uc=new xc,pl=[],ml=[],gl=new Float32Array(16),_l=new Float32Array(9),vl=new Float32Array(4);function er(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=pl[r];if(s===void 0&&(s=new Float32Array(r),pl[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Us(i,e){let t=ml[e];t===void 0&&(t=new Int32Array(e),ml[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Kp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Yp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Kt(t,n))return;vl.set(n),i.uniformMatrix2fv(this.addr,!1,vl),qt(t,n)}}function Zp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Kt(t,n))return;_l.set(n),i.uniformMatrix3fv(this.addr,!1,_l),qt(t,n)}}function Jp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Kt(t,n))return;gl.set(n),i.uniformMatrix4fv(this.addr,!1,gl),qt(t,n)}}function jp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function nm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function ks(i){return i.version===0&&(i.compareFunction=dc,i.needsUpdate=!0),i}function am(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ks(Pc):s=Cc,t.setTexture2D(e||s,r)}function om(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Dc,r)}function lm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ks(Lc):s=Uc,t.setTextureCube(e||s,r)}function cm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ic,r)}function dm(i){switch(i){case 5126:return Xp;case 35664:return $p;case 35665:return Kp;case 35666:return qp;case 35674:return Yp;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return jp;case 35667:case 35671:return Qp;case 35668:case 35672:return em;case 35669:case 35673:return tm;case 5125:return nm;case 36294:return im;case 36295:return rm;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return cm}}function um(i,e){i.uniform1fv(this.addr,e)}function hm(i,e){const t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function fm(i,e){const t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function pm(i,e){const t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function mm(i,e){const t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gm(i,e){const t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _m(i,e){const t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vm(i,e){i.uniform1iv(this.addr,e)}function xm(i,e){i.uniform2iv(this.addr,e)}function ym(i,e){i.uniform3iv(this.addr,e)}function Sm(i,e){i.uniform4iv(this.addr,e)}function Mm(i,e){i.uniform1uiv(this.addr,e)}function bm(i,e){i.uniform2uiv(this.addr,e)}function Em(i,e){i.uniform3uiv(this.addr,e)}function Am(i,e){i.uniform4uiv(this.addr,e)}function Tm(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ks(Pc):a=Cc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function wm(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Dc,s[a])}function Rm(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ks(Lc):a=Uc;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Cm(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ic,s[a])}function Pm(i){switch(i){case 5126:return um;case 35664:return hm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return _m;case 5124:case 35670:return vm;case 35667:case 35671:return xm;case 35668:case 35672:return ym;case 35669:case 35673:return Sm;case 5125:return Mm;case 36294:return bm;case 36295:return Em;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}class Lm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dm(t.type)}}class Im{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pm(t.type)}}class Dm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function xl(i,e){i.seq.push(e),i.map[e.id]=e}function Um(i,e,t){const n=i.name,r=n.length;for(pa.lastIndex=0;;){const s=pa.exec(n),a=pa.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){xl(t,l===void 0?new Lm(o,i,e):new Im(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Dm(o),xl(t,h)),t=h}}}class ys{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Um(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function yl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const km=37297;let Nm=0;function Fm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Sl=new tt;function Om(i){pt._getMatrix(Sl,pt.workingColorSpace,i);const e=`mat3( ${Sl.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ws:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ml(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Fm(i.getShaderSource(e),o)}else return s}function Bm(i,e){const t=Om(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zm={[Kl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[Zl]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Jl]:"Custom"};function Hm(i,e){const t=zm[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const us=new J;function Vm(){pt.getLuminanceCoefficients(us);const i=us.x.toFixed(4),e=us.y.toFixed(4),t=us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Wm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function mr(i){return i!==""}function bl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function El(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(i){return i.replace($m,Km)}function Km(i,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lo(t)}const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Al(i){return i.replace(qm,Ym)}function Ym(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Zm={[ms]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Jm(i){return Zm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jm={[Er]:"ENVMAP_MODE_REFRACTION"};function Qm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const eg={[$l]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function tg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eg[i.combine]||"ENVMAP_BLENDING_NONE"}function ng(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Jm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Qm(t),h=tg(t),u=Gm(t),f=Wm(s),g=r.createProgram();let v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(v=[Tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[Tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?at.tonemapping_pars_fragment:"",t.toneMapping!==ni?Hm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Bm("linearToOutputTexel",t.outputColorSpace),Vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),a=lo(a),a=bl(a,t),a=El(a,t),o=lo(o),o=bl(o,t),o=El(o,t),a=Al(a),o=Al(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=m+v+a,A=m+p+o,M=yl(r,r.VERTEX_SHADER,y),P=yl(r,r.FRAGMENT_SHADER,A);r.attachShader(g,M),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(g)||"",W=r.getShaderInfoLog(M)||"",ee=r.getShaderInfoLog(P)||"",C=U.trim(),H=W.trim(),Y=ee.trim();let O=!0,j=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,M,P);else{const V=Ml(r,M,"vertex"),Q=Ml(r,P,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+V+`
`+Q)}else C!==""?et("WebGLProgram: Program Info Log:",C):(H===""||Y==="")&&(j=!1);j&&(L.diagnostics={runnable:O,programLog:C,vertexShader:{log:H,prefix:v},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(M),r.deleteShader(P),_=new ys(r,g),E=Xm(r,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(g,km)),k},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=P,this}let ig=0;class rg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sg(e),t.set(e,n)),n}}class sg{constructor(e){this.id=ig++,this.code=e,this.usedTimes=0}}function ag(i){return i===Ti||i===Es||i===As}function og(i,e,t,n,r,s){const a=new fc,o=new rg,c=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,E,k,L,U,W){const ee=L.fog,C=U.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||H,Y),j=u[_.type];let V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,X=Q!==void 0?Q.length:0;let me=0;C.morphAttributes.position!==void 0&&(me=1),C.morphAttributes.normal!==void 0&&(me=2),C.morphAttributes.color!==void 0&&(me=3);let qe,le,Te,ze;if(j){const we=Bn[j];qe=we.vertexShader,le=we.fragmentShader}else{qe=_.vertexShader,le=_.fragmentShader;const we=o.getVertexShaderStage(_),vt=o.getFragmentShaderStage(_);o.update(_,we,vt),Te=we.id,ze=vt.id}const Ke=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),je=U.isInstancedMesh===!0,dt=U.isBatchedMesh===!0,re=!!_.map,Ge=!!_.matcap,Ze=!!O,Ye=Ze&&O.isPMREMTexture===!0,bt=!!_.aoMap,Tt=!!_.lightMap,gt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,Ft=!!_.displacementMap,St=!!_.emissiveMap,It=!!_.metalnessMap,Mt=!!_.roughnessMap,Lt=_.anisotropy>0,F=_.clearcoat>0,tn=_.diffuseRoughness>0,Et=_.dispersion>0,Ct=_.retroreflectivity>0,Le=_.iridescence>0,Ot=_.sheen>0,Fe=_.transmission>0,Qe=Lt&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,x=F&&!!_.clearcoatNormalMap,$=F&&!!_.clearcoatRoughnessMap,he=tn&&!!_.diffuseRoughnessMap,ce=Le&&!!_.iridescenceMap,Se=Le&&!!_.iridescenceThicknessMap,Ce=Ot&&!!_.sheenColorMap,se=Ot&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Ee=!!_.specularColorMap,I=!!_.specularIntensityMap,oe=Fe&&!!_.transmissionMap,ne=Fe&&!!_.thicknessMap,_e=!!_.gradientMap,ye=!!_.alphaMap,Me=_.alphaTest>0,Xe=!!_.alphaHash,it=!!_.extensions;let ve=ni;_.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(ve=i.toneMapping);const He=Ye?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,nt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:le,defines:_.defines,customVertexShaderID:Te,customFragmentShaderID:ze,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:dt,batchingColor:dt&&U._colorsTexture!==null,instancing:je,instancingColor:je&&U.instanceColor!==null,instancingMorph:je&&U.morphTexture!==null,outputColorSpace:Ke===null?i.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:Ge,envMap:Ze,envMapMode:Ze&&O.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?He.length-1:null,envMapSize:Ye?He[0].width:null,aoMap:bt,lightMap:Tt,bumpMap:gt,normalMap:_t,displacementMap:Ft,emissiveMap:St,normalMapObjectSpace:_t&&_.normalMapType===Od,normalMapTangentSpace:_t&&_.normalMapType===ro,packedNormalMap:_t&&_.normalMapType===ro&&ag(_.normalMap.format),metalnessMap:It,roughnessMap:Mt,anisotropy:Lt,anisotropyMap:Qe,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:$,diffuseRoughness:tn,diffuseRoughnessMap:he,dispersion:Et,retroreflection:Ct,iridescence:Le,iridescenceMap:ce,iridescenceThicknessMap:Se,sheen:Ot,sheenColorMap:Ce,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Ee,specularIntensityMap:I,transmission:Fe,transmissionMap:oe,thicknessMap:ne,gradientMap:_e,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:Me,alphaHash:Xe,combine:_.combine,mapUv:re&&f(_.map.channel),aoMapUv:bt&&f(_.aoMap.channel),lightMapUv:Tt&&f(_.lightMap.channel),bumpMapUv:gt&&f(_.bumpMap.channel),normalMapUv:_t&&f(_.normalMap.channel),displacementMapUv:Ft&&f(_.displacementMap.channel),emissiveMapUv:St&&f(_.emissiveMap.channel),metalnessMapUv:It&&f(_.metalnessMap.channel),roughnessMapUv:Mt&&f(_.roughnessMap.channel),anisotropyMapUv:Qe&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:ae&&f(_.specularMap.channel),specularColorMapUv:Ee&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:oe&&f(_.transmissionMap.channel),thicknessMapUv:ne&&f(_.thicknessMap.channel),alphaMapUv:ye&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_t||Lt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(re||ye),fog:!!ee,useFog:_.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Pe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:me,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:W.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:St&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ei,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function v(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const k in _.defines)E.push(k),E.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(p(E,_),m(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const E=u[_.type];let k;if(E){const L=Bn[E];k=Tu.clone(L.uniforms)}else k=_.uniforms;return k}function A(_,E){let k=d.get(E);return k!==void 0?++k.usedTimes:(k=new ng(i,E,_,r),l.push(k),d.set(E,k)),k}function M(_){if(--_.usedTimes===0){const E=l.indexOf(_);l[E]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:P,programs:l,dispose:w}}function lg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function cg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rl(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,v,p,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function c(u,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);const A=o(u,f,g,v,p,m);g.transmission>0?n.push(A):g.transparent===!0?r.push(A):t.push(A)}function l(u,f,g,v,p,m){const y=o(u,f,g,v,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function d(u,f){t.length>1&&t.sort(u||cg),n.length>1&&n.sort(f||wl),r.length>1&&r.sort(f||wl)}function h(){for(let u=e,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:h,sort:d}}function dg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Rl,i.set(n,[a])):r>=s.length?(a=new Rl,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ug(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new ut};break;case"SpotLight":t={position:new J,direction:new J,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function hg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fg=0;function pg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mg(i){const e=new ug,t=hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new J);const r=new J,s=new Nt,a=new Nt;function o(l){let d=0,h=0,u=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,A=0,M=0,P=0,w=0,_=0,E=0,k=0,L=0;l.sort(pg);for(let W=0,ee=l.length;W<ee;W++){const C=l[W],H=C.color,Y=C.intensity,O=C.distance;let j=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ti?j=C.shadow.map.texture:j=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)d+=H.r*Y,h+=H.g*Y,u+=H.b*Y;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],Y);L++}else if(C.isSunLight){const V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=j;const me=Q.getViewportCount();for(let qe=0;qe<me;qe++)n.sunShadowMatrix[v+qe]=Q.getMatrix(qe),n.sunShadowCascade[v+qe]=Q._cascadeData[qe];v+=me,g++}n.sun[f]=V,f++}else if(C.isDirectionalLight){const V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=C.shadow.matrix,P++}n.directional[p]=V,p++}else if(C.isSpotLight){const V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(H).multiplyScalar(Y),V.distance=O,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[y]=V;const Q=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,Q.updateMatrices(C),C.castShadow&&k++),n.spotLightMatrix[y]=Q.matrix,C.castShadow){const X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=j,_++}y++}else if(C.isRectAreaLight){const V=e.get(C);V.color.copy(H).multiplyScalar(Y),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=V,A++}else if(C.isPointLight){const V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=V,m++}else if(C.isHemisphereLight){const V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(Y),V.groundColor.copy(C.groundColor).multiplyScalar(Y),n.hemi[M]=V,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==y||U.rectAreaLength!==A||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==P||U.numPointShadows!==w||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-k,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=L,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=y,U.rectAreaLength=A,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=P,U.numPointShadows=w,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=L,n.version=fg++)}function c(l,d){let h=0,u=0,f=0,g=0,v=0,p=0;const m=d.matrixWorldInverse;for(let y=0,A=l.length;y<A;y++){const M=l[y];if(M.isSunLight){const P=n.sun[h];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const P=n.directional[u];P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),u++}else if(M.isSpotLight){const P=n.spot[g];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const P=n.rectArea[v];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const P=n.point[f];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const P=n.hemi[p];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Cl(i){const e=new mg(i),t=[],n=[],r=[];function s(h){d.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function gg(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Cl(i),e.set(r,[o])):s>=a.length?(o=new Cl(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`,xg=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],yg=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Pl=new Nt,ur=new J,ma=new J;function Sg(i,e,t){let n=new wr;const r=new ct,s=new ct,a=new Bt,o=new Iu,c=new Du,l={},d=t.maxTextureSize,h={[Ai]:pn,[pn]:Ai,[ei]:ei},u=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:_g,fragmentShader:vg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Xn;g.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xi(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let m=this.type;this.render=function(w,_,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===md&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);const k=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Xi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const ee=m!==this.type;ee&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=w.length;C<H;C++){const Y=w[C],O=Y.shadow;if(O===void 0){et("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const j=O.getFrameExtents();r.multiply(j),s.copy(O.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/j.x),r.x=s.x*j.x,O.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/j.y),r.y=s.y*j.y,O.mapSize.y=s.y));const V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||ee===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===pr){if(Y.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vn(r.x,r.y,{format:Ti,type:Wn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new Zi(r.x,r.y,zn),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=_i,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en}else Y.isPointLight?(O.map=new Eo(r.x),O.map.depthTexture=new yc(r.x,Gn)):(O.map=new Vn(r.x,r.y),O.map.depthTexture=new Zi(r.x,r.y,Gn)),O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=_i,this.type===ms?(O.map.depthTexture.compareFunction=V?cc:lc,O.map.depthTexture.minFilter=fn,O.map.depthTexture.magFilter=fn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Y.isPointLight!==!0&&O.updateMatrices(Y,E);const X=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let me=0;me<Q;me++){const qe=O.getCamera(me);if(Y.isPointLight){const le=O.camera,Te=O.matrix,ze=Y.distance||le.far;ze!==le.far&&(le.far=ze,le.updateProjectionMatrix()),ur.setFromMatrixPosition(Y.matrixWorld),le.position.copy(ur),ma.copy(le.position),ma.add(xg[me]),le.up.copy(yg[me]),le.lookAt(ma),le.updateMatrixWorld(),Te.makeTranslation(-ur.x,-ur.y,-ur.z),Pl.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Pl,le.coordinateSystem,le.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,me),i.clear();else{me===0&&(i.setRenderTarget(O.map),i.clear());const le=O.getViewport(me);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),W.viewport(a)}n=O.getFrustum(me),M(_,E,qe,Y,X,this.type)}O.isPointLightShadow!==!0&&this.type===pr&&y(O,E),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(k,L,U)};function y(w,_){const E=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vn(r.x,r.y,{format:Ti,type:Wn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,E,f,v,null)}function A(w,_,E,k){let L=null;const U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)L=U;else if(L=E.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const W=L.uuid,ee=_.uuid;let C=l[W];C===void 0&&(C={},l[W]=C);let H=C[ee];H===void 0&&(H=L.clone(),C[ee]=H,_.addEventListener("dispose",P)),L=H}if(L.visible=_.visible,L.wireframe=_.wireframe,k===pr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:h[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const W=i.properties.get(L);W.light=E}return L}function M(w,_,E,k,L,U){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===pr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const C=e.update(w),H=w.material;if(Array.isArray(H)){const Y=C.groups;for(let O=0,j=Y.length;O<j;O++){const V=Y[O],Q=H[V.materialIndex];if(Q&&Q.visible){const X=A(w,Q,k,U);w.onBeforeShadow(i,w,_,E,C,X,V),i.renderBufferDirect(E,null,C,X,w,V),w.onAfterShadow(i,w,_,E,C,X,V)}}}else if(H.visible){const Y=A(w,H,k,U);w.onBeforeShadow(i,w,_,E,C,Y,null),i.renderBufferDirect(E,null,C,Y,w,null),w.onAfterShadow(i,w,_,E,C,Y,null)}}const ee=w.children;for(let C=0,H=ee.length;C<H;C++)M(ee[C],_,E,k,L,U)}function P(w){w.target.removeEventListener("dispose",P);for(const E in l){const k=l[E],L=w.target.uuid;L in k&&(k[L].dispose(),delete k[L])}}}function Mg(i,e){function t(){let I=!1;const oe=new Bt;let ne=null;const _e=new Bt(0,0,0,0);return{setMask:function(ye){ne!==ye&&!I&&(i.colorMask(ye,ye,ye,ye),ne=ye)},setLocked:function(ye){I=ye},setClear:function(ye,Me,Xe,it,ve){ve===!0&&(ye*=it,Me*=it,Xe*=it),oe.set(ye,Me,Xe,it),_e.equals(oe)===!1&&(i.clearColor(ye,Me,Xe,it),_e.copy(oe))},reset:function(){I=!1,ne=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,oe=!1,ne=null,_e=null,ye=null;return{setReversed:function(Me){if(oe!==Me){const Xe=e.get("EXT_clip_control");Me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),oe=Me;const it=ye;ye=null,this.setClear(it)}},getReversed:function(){return oe},setTest:function(Me){Me?Pe(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(Me){ne!==Me&&!I&&(i.depthMask(Me),ne=Me)},setFunc:function(Me){if(oe&&(Me=Yd[Me]),_e!==Me){switch(Me){case xa:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ea:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Me}},setLocked:function(Me){I=Me},setClear:function(Me){ye!==Me&&(ye=Me,oe&&(Me=1-Me),i.clearDepth(Me))},reset:function(){I=!1,ne=null,_e=null,ye=null,oe=!1}}}function r(){let I=!1,oe=null,ne=null,_e=null,ye=null,Me=null,Xe=null,it=null,ve=null;return{setTest:function(He){I||(He?Pe(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function(He){oe!==He&&!I&&(i.stencilMask(He),oe=He)},setFunc:function(He,nt,we){(ne!==He||_e!==nt||ye!==we)&&(i.stencilFunc(He,nt,we),ne=He,_e=nt,ye=we)},setOp:function(He,nt,we){(Me!==He||Xe!==nt||it!==we)&&(i.stencilOp(He,nt,we),Me=He,Xe=nt,it=we)},setLocked:function(He){I=He},setClear:function(He){ve!==He&&(i.clearStencil(He),ve=He)},reset:function(){I=!1,oe=null,ne=null,_e=null,ye=null,Me=null,Xe=null,it=null,ve=null}}}const s=new t,a=new n,o=new r;let c={};const l=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,A=null,M=null,P=null,w=null,_=null,E=new ut(0,0,0),k=0,L=!1,U=null,W=null,ee=null,C=null,H=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,j=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=j>=2);let Q=null,X={};const me=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),le=new Bt().fromArray(me),Te=new Bt().fromArray(qe);function ze(I,oe,ne,_e){const ye=new Uint8Array(4),Me=i.createTexture();i.bindTexture(I,Me),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ne;Xe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(oe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Me}const Ke={};Ke[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Ke[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ke[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(i.DEPTH_TEST),a.setFunc(br),gt(!1),_t(ko),Pe(i.CULL_FACE),bt(Xi);function Pe(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function je(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function dt(I,oe){return u[I]!==oe?(i.bindFramebuffer(I,oe),u[I]=oe,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function re(I,oe){let ne=g,_e=!1;if(I){ne=f.get(oe),ne===void 0&&(ne=[],f.set(oe,ne));const ye=I.textures;if(ne.length!==ye.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Xe=ye.length;Me<Xe;Me++)ne[Me]=i.COLOR_ATTACHMENT0+Me;ne.length=ye.length,_e=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ne)}function Ge(I){return v!==I?(i.useProgram(I),v=I,!0):!1}const Ze={[Wi]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};Ze[xd]=i.MIN,Ze[yd]=i.MAX;const Ye={[Sd]:i.ZERO,[Md]:i.ONE,[bd]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(I,oe,ne,_e,ye,Me,Xe,it,ve,He){if(I===Xi){p===!0&&(je(i.BLEND),p=!1);return}if(p===!1&&(Pe(i.BLEND),p=!0),I!==gd){if(I!==m||He!==L){if((y!==Wi||P!==Wi)&&(i.blendEquation(i.FUNC_ADD),y=Wi,P=Wi),He)switch(I){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",I);break}else switch(I){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case No:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",I);break}A=null,M=null,w=null,_=null,E.set(0,0,0),k=0,m=I,L=He}return}ye=ye||oe,Me=Me||ne,Xe=Xe||_e,(oe!==y||ye!==P)&&(i.blendEquationSeparate(Ze[oe],Ze[ye]),y=oe,P=ye),(ne!==A||_e!==M||Me!==w||Xe!==_)&&(i.blendFuncSeparate(Ye[ne],Ye[_e],Ye[Me],Ye[Xe]),A=ne,M=_e,w=Me,_=Xe),(it.equals(E)===!1||ve!==k)&&(i.blendColor(it.r,it.g,it.b,ve),E.copy(it),k=ve),m=I,L=!1}function Tt(I,oe){I.side===ei?je(i.CULL_FACE):Pe(i.CULL_FACE);let ne=I.side===pn;oe&&(ne=!ne),gt(ne),I.blending===_r&&I.transparent===!1?bt(Xi):bt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),St(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function _t(I){I!==fd?(Pe(i.CULL_FACE),I!==W&&(I===ko?i.cullFace(i.BACK):I===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),W=I}function Ft(I){I!==ee&&(O&&i.lineWidth(I),ee=I)}function St(I,oe,ne){I?(Pe(i.POLYGON_OFFSET_FILL),(C!==oe||H!==ne)&&(C=oe,H=ne,a.getReversed()&&(oe=-oe,ne=-ne),i.polygonOffset(oe,ne))):je(i.POLYGON_OFFSET_FILL)}function It(I){I?Pe(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function Mt(I){I===void 0&&(I=i.TEXTURE0+Y-1),Q!==I&&(i.activeTexture(I),Q=I)}function Lt(I,oe,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+Y-1:ne=Q);let _e=X[ne];_e===void 0&&(_e={type:void 0,texture:void 0},X[ne]=_e),(_e.type!==I||_e.texture!==oe)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(I,oe||Ke[I]),_e.type=I,_e.texture=oe)}function F(){const I=X[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tn(){try{i.compressedTexImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function Le(){try{i.texSubImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function Qe(){try{i.texStorage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function x(){try{i.texImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function $(){try{i.texImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function he(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function ce(I,oe){h[I]!==oe&&(i.pixelStorei(I,oe),h[I]=oe)}function Se(I){le.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),le.copy(I))}function Ce(I){Te.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Te.copy(I))}function se(I,oe){let ne=l.get(oe);ne===void 0&&(ne=new WeakMap,l.set(oe,ne));let _e=ne.get(I);_e===void 0&&(_e=i.getUniformBlockIndex(oe,I.name),i.uniformBlockBinding(oe,_e,_e),ne.set(I,_e))}function ae(I,oe,ne){const ye=l.get(oe).get(I);c[ye]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ne),c[ye]=ne)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},Q=null,X={},u={},c={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,A=null,M=null,P=null,w=null,_=null,E=new ut(0,0,0),k=0,L=!1,U=null,W=null,ee=null,C=null,H=null,le.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Pe,disable:je,bindFramebuffer:dt,drawBuffers:re,useProgram:Ge,setBlending:bt,setMaterial:Tt,setFlipSided:gt,setCullFace:_t,setLineWidth:Ft,setPolygonOffset:St,setScissorTest:It,activeTexture:Mt,bindTexture:Lt,unbindTexture:F,compressedTexImage2D:tn,compressedTexImage3D:Et,texImage2D:x,texImage3D:$,pixelStorei:ce,getParameter:he,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:Qe,texStorage3D:R,texSubImage2D:Ct,texSubImage3D:Le,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Fe,scissor:Se,viewport:Ce,reset:Ee}}function bg(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,d=new WeakMap,h=new Set;let u;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,x){return p?new OffscreenCanvas(R,x):Rs("canvas")}function y(R,x,$){let he=1;const ce=Qe(R);if((ce.width>$||ce.height>$)&&(he=$/Math.max(ce.width,ce.height)),he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Se=Math.floor(he*ce.width),Ce=Math.floor(he*ce.height);u===void 0&&(u=m(Se,Ce));const se=x?m(Se,Ce):u;return se.width=Se,se.height=Ce,se.getContext("2d").drawImage(R,0,0,Se,Ce),et("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Se+"x"+Ce+")."),se}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function A(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,x,$,he,ce,Se=!1){if(R!==null){if(i[R]!==void 0)return i[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ce;he&&(Ce=e.get("EXT_texture_norm16"),Ce||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=x;if(x===i.RED&&($===i.FLOAT&&(se=i.R32F),$===i.HALF_FLOAT&&(se=i.R16F),$===i.UNSIGNED_BYTE&&(se=i.R8),$===i.UNSIGNED_SHORT&&Ce&&(se=Ce.R16_EXT),$===i.SHORT&&Ce&&(se=Ce.R16_SNORM_EXT)),x===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.R8UI),$===i.UNSIGNED_SHORT&&(se=i.R16UI),$===i.UNSIGNED_INT&&(se=i.R32UI),$===i.BYTE&&(se=i.R8I),$===i.SHORT&&(se=i.R16I),$===i.INT&&(se=i.R32I)),x===i.RG&&($===i.FLOAT&&(se=i.RG32F),$===i.HALF_FLOAT&&(se=i.RG16F),$===i.UNSIGNED_BYTE&&(se=i.RG8),$===i.UNSIGNED_SHORT&&Ce&&(se=Ce.RG16_EXT),$===i.SHORT&&Ce&&(se=Ce.RG16_SNORM_EXT)),x===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RG8UI),$===i.UNSIGNED_SHORT&&(se=i.RG16UI),$===i.UNSIGNED_INT&&(se=i.RG32UI),$===i.BYTE&&(se=i.RG8I),$===i.SHORT&&(se=i.RG16I),$===i.INT&&(se=i.RG32I)),x===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGB8UI),$===i.UNSIGNED_SHORT&&(se=i.RGB16UI),$===i.UNSIGNED_INT&&(se=i.RGB32UI),$===i.BYTE&&(se=i.RGB8I),$===i.SHORT&&(se=i.RGB16I),$===i.INT&&(se=i.RGB32I)),x===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),$===i.UNSIGNED_INT&&(se=i.RGBA32UI),$===i.BYTE&&(se=i.RGBA8I),$===i.SHORT&&(se=i.RGBA16I),$===i.INT&&(se=i.RGBA32I)),x===i.RGB&&($===i.UNSIGNED_SHORT&&Ce&&(se=Ce.RGB16_EXT),$===i.SHORT&&Ce&&(se=Ce.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),x===i.RGBA){const ae=Se?ws:pt.getTransfer(ce);$===i.FLOAT&&(se=i.RGBA32F),$===i.HALF_FLOAT&&(se=i.RGBA16F),$===i.UNSIGNED_BYTE&&(se=ae===At?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ce&&(se=Ce.RGBA16_EXT),$===i.SHORT&&Ce&&(se=Ce.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(R,x){let $;return R?x===null||x===Gn||x===Yi?$=i.DEPTH24_STENCIL8:x===zn?$=i.DEPTH32F_STENCIL8:x===Ar&&($=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Gn||x===Yi?$=i.DEPTH_COMPONENT24:x===zn?$=i.DEPTH_COMPONENT32F:x===Ar&&($=i.DEPTH_COMPONENT16),$}function E(R,x){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==fn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function k(R){const x=new WeakRef(R);n.get(R).__ref=x,g.add(x),v.register(R,x,x)}function L(R){const x=n.get(R).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function U(R){ee(R.target)}function W(R){C(R.target)}function ee(R){R.removeEventListener("dispose",U),L(R),Y(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function C(R){R.removeEventListener("dispose",W),L(R),j(R)}function H(){for(const R of g){const x=R.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):ee(x))}g.clear(),h.clear()}function Y(R){const x=n.get(R);if(x.__webglInit===void 0)return;const $=R.source,he=f.get($);if(he){const ce=he[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&O(R),Object.keys(he).length===0&&f.delete($)}n.remove(R)}function O(R){const x=n.get(R);i.deleteTexture(x.__webglTexture);const $=R.source,he=f.get($);delete he[x.__cacheKey],a.memory.textures--}function j(R){const x=n.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();const $=R.depthTexture;if($&&$.renderTarget===R&&ee($),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(x.__webglFramebuffer[ce]))for(let Se=0;Se<x.__webglFramebuffer[ce].length;Se++)i.deleteFramebuffer(x.__webglFramebuffer[ce][Se]);else i.deleteFramebuffer(x.__webglFramebuffer[ce]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ce])}else{if(Array.isArray(x.__webglFramebuffer))for(let ce=0;ce<x.__webglFramebuffer.length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[ce]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ce=0;ce<x.__webglColorRenderbuffer.length;ce++)x.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ce]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const he=R.textures;for(let ce=0,Se=he.length;ce<Se;ce++){const Ce=n.get(he[ce]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(he[ce])}n.remove(R)}let V=0;function Q(){V=0}function X(){return V}function me(R){V=R}function qe(){const R=V;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,R}function le(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function Te(R,x){const $=n.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){const he=R.image;if(he===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt($,R,x);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+x)}function ze(R,x){const $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Tt($,R,x);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+x)}function Ke(R,x){const $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Tt($,R,x);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+x)}function Pe(R,x){const $=n.get(R);if(R.version>0&&$.__version!==R.version){gt($,R,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+x)}const je={[Ta]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},dt={[en]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Gs]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},re={[zd]:i.NEVER,[dc]:i.ALWAYS,[Hd]:i.LESS,[lc]:i.LEQUAL,[Vd]:i.EQUAL,[cc]:i.GEQUAL,[Gd]:i.GREATER,[Wd]:i.NOTEQUAL};function Ge(R,x){if(x.type===zn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===fn||x.magFilter===Gs||x.magFilter===Hr||x.magFilter===pi||x.minFilter===fn||x.minFilter===Gs||x.minFilter===Hr||x.minFilter===pi)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,je[x.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,je[x.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,je[x.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,dt[x.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,re[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===en||x.minFilter!==Hr&&x.minFilter!==pi||x.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ze(R,x){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",U),k(x));const he=x.source;let ce=f.get(he);ce===void 0&&(ce={},f.set(he,ce));const Se=le(x);if(Se!==R.__cacheKey){ce[Se]===void 0&&(ce[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ce[Se].usedTimes++;const Ce=ce[R.__cacheKey];Ce!==void 0&&(ce[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&O(x)),R.__cacheKey=Se,R.__webglTexture=ce[Se].texture}return $}function Ye(R,x,$){return Math.floor(Math.floor(R/$)/x)}function bt(R,x,$,he){const Se=R.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,$,he,x.data);else{Se.sort((I,oe)=>I.start-oe.start);let Ce=0;for(let I=1;I<Se.length;I++){const oe=Se[Ce],ne=Se[I],_e=oe.start+oe.count,ye=Ye(ne.start,x.width,4),Me=Ye(oe.start,x.width,4);ne.start<=_e+1&&ye===Me&&Ye(ne.start+ne.count-1,x.width,4)===ye?oe.count=Math.max(oe.count,ne.start+ne.count-oe.start):(++Ce,Se[Ce]=ne)}Se.length=Ce+1;const se=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let I=0,oe=Se.length;I<oe;I++){const ne=Se[I],_e=Math.floor(ne.start/4),ye=Math.ceil(ne.count/4),Me=_e%x.width,Xe=Math.floor(_e/x.width),it=ye,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Me,Xe,it,ve,$,he,x.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function Tt(R,x,$){let he=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(he=i.TEXTURE_3D);const ce=Ze(R,x),Se=x.source;t.bindTexture(he,R.__webglTexture,i.TEXTURE0+$);const Ce=n.get(Se);if(Se.version!==Ce.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ve=pt.getPrimaries(pt.workingColorSpace),He=x.colorSpace===hi?null:pt.getPrimaries(x.colorSpace),nt=x.colorSpace===hi||ve===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ae=y(x.image,!1,r.maxTextureSize);ae=Fe(x,ae);const Ee=s.convert(x.format,x.colorSpace),I=s.convert(x.type);let oe=w(x.internalFormat,Ee,I,x.normalized,x.colorSpace,x.isVideoTexture);Ge(he,x);let ne;const _e=x.mipmaps,ye=x.isVideoTexture!==!0,Me=Ce.__version===void 0||ce===!0,Xe=Se.dataReady,it=E(x,ae);if(x.isDepthTexture)oe=_(x.format===mi,x.type),Me&&(ye?t.texStorage2D(i.TEXTURE_2D,1,oe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Ee,I,null));else if(x.isDataTexture)if(_e.length>0){ye&&Me&&t.texStorage2D(i.TEXTURE_2D,it,oe,_e[0].width,_e[0].height);for(let ve=0,He=_e.length;ve<He;ve++)ne=_e[ve],ye?Xe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ne.width,ne.height,Ee,I,ne.data):t.texImage2D(i.TEXTURE_2D,ve,oe,ne.width,ne.height,0,Ee,I,ne.data);x.generateMipmaps=!1}else ye?(Me&&t.texStorage2D(i.TEXTURE_2D,it,oe,ae.width,ae.height),Xe&&bt(x,ae,Ee,I)):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Ee,I,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ye&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,oe,_e[0].width,_e[0].height,ae.depth);for(let ve=0,He=_e.length;ve<He;ve++)if(ne=_e[ve],x.format!==Hn)if(Ee!==null)if(ye){if(Xe)if(x.layerUpdates.size>0){const nt=cl(ne.width,ne.height,x.format,x.type);for(const we of x.layerUpdates){const vt=ne.data.subarray(we*nt/ne.data.BYTES_PER_ELEMENT,(we+1)*nt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,we,ne.width,ne.height,1,Ee,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,ae.depth,Ee,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,oe,ne.width,ne.height,ae.depth,0,ne.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,ae.depth,Ee,I,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,oe,ne.width,ne.height,ae.depth,0,Ee,I,ne.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ye&&Me&&t.texStorage2D(i.TEXTURE_2D,it,oe,_e[0].width,_e[0].height);for(let ve=0,He=_e.length;ve<He;ve++)ne=_e[ve],x.format!==Hn?Ee!==null?ye?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,ne.width,ne.height,Ee,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,oe,ne.width,ne.height,0,ne.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Xe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ne.width,ne.height,Ee,I,ne.data):t.texImage2D(i.TEXTURE_2D,ve,oe,ne.width,ne.height,0,Ee,I,ne.data)}else if(x.isDataArrayTexture)if(ye){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,oe,ae.width,ae.height,ae.depth),Xe)if(x.layerUpdates.size>0){const ve=cl(ae.width,ae.height,x.format,x.type);for(const He of x.layerUpdates){const nt=ae.data.subarray(He*ve/ae.data.BYTES_PER_ELEMENT,(He+1)*ve/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ae.width,ae.height,1,Ee,I,nt)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,I,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ae.width,ae.height,ae.depth,0,Ee,I,ae.data);else if(x.isData3DTexture)ye?(Me&&t.texStorage3D(i.TEXTURE_3D,it,oe,ae.width,ae.height,ae.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,I,ae.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ae.width,ae.height,ae.depth,0,Ee,I,ae.data);else if(x.isFramebufferTexture){if(Me)if(ye)t.texStorage2D(i.TEXTURE_2D,it,oe,ae.width,ae.height);else{let ve=ae.width,He=ae.height;for(let nt=0;nt<it;nt++)t.texImage2D(i.TEXTURE_2D,nt,oe,ve,He,0,Ee,I,null),ve>>=1,He>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),ae.parentNode!==ve){ve.appendChild(ae),h.add(x),ve.onpaint=He=>{const nt=He.changedElements;for(const we of h)nt.includes(we.image)&&(we.needsUpdate=!0)},ve.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const nt=i.RGBA,we=i.RGBA,vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,we,vt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ye&&Me){const ve=Qe(_e[0]);t.texStorage2D(i.TEXTURE_2D,it,oe,ve.width,ve.height)}for(let ve=0,He=_e.length;ve<He;ve++)ne=_e[ve],ye?Xe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ee,I,ne):t.texImage2D(i.TEXTURE_2D,ve,oe,Ee,I,ne);x.generateMipmaps=!1}else if(ye){if(Me){const ve=Qe(ae);t.texStorage2D(i.TEXTURE_2D,it,oe,ve.width,ve.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,I,ae)}else t.texImage2D(i.TEXTURE_2D,0,oe,Ee,I,ae);A(x)&&x.mipmapsAutoUpdate===!0&&M(he),Ce.__version=Se.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function gt(R,x,$){if(x.image.length!==6)return;const he=Ze(R,x),ce=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);const Se=n.get(ce);if(ce.version!==Se.__version||he===!0){t.activeTexture(i.TEXTURE0+$);const Ce=pt.getPrimaries(pt.workingColorSpace),se=x.colorSpace===hi?null:pt.getPrimaries(x.colorSpace),ae=x.colorSpace===hi||Ce===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,I=x.image[0]&&x.image[0].isDataTexture,oe=[];for(let we=0;we<6;we++)!Ee&&!I?oe[we]=y(x.image[we],!0,r.maxCubemapSize):oe[we]=I?x.image[we].image:x.image[we],oe[we]=Fe(x,oe[we]);const ne=oe[0],_e=s.convert(x.format,x.colorSpace),ye=s.convert(x.type);let Me=w(x.internalFormat,_e,ye,x.normalized,x.colorSpace);const Xe=x.isVideoTexture!==!0,it=Se.__version===void 0||he===!0,ve=ce.dataReady;let He=E(x,ne);Ge(i.TEXTURE_CUBE_MAP,x);let nt;if(x.isDepthTexture){if(Me=_(x.format===mi,x.type),it)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ne.width,ne.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,ne.width,ne.height,0,_e,ye,null)}else if(Ee){Xe&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Me,ne.width,ne.height);for(let we=0;we<6;we++){nt=oe[we].mipmaps;for(let vt=0;vt<nt.length;vt++){const Ht=nt[vt];x.format!==Hn?_e!==null?Xe?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,Ht.width,Ht.height,_e,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,Me,Ht.width,Ht.height,0,Ht.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,Ht.width,Ht.height,_e,ye,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,Me,Ht.width,Ht.height,0,_e,ye,Ht.data)}}}else{if(nt=x.mipmaps,Xe&&it){nt.length>0&&He++;const we=Qe(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Me,we.width,we.height)}for(let we=0;we<6;we++)if(I){Xe?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,oe[we].width,oe[we].height,_e,ye,oe[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,oe[we].width,oe[we].height,0,_e,ye,oe[we].data);for(let vt=0;vt<nt.length;vt++){const Dn=nt[vt].image[we].image;Xe?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,Dn.width,Dn.height,_e,ye,Dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,Me,Dn.width,Dn.height,0,_e,ye,Dn.data)}}else{Xe?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,_e,ye,oe[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,_e,ye,oe[we]);for(let vt=0;vt<nt.length;vt++){const Ht=nt[vt];Xe?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,_e,ye,Ht.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,Me,_e,ye,Ht.image[we])}}}A(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Se.__version=ce.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function _t(R,x,$,he,ce,Se){const Ce=s.convert($.format,$.colorSpace),se=s.convert($.type),ae=w($.internalFormat,Ce,se,$.normalized,$.colorSpace),Ee=n.get(x),I=n.get($);if(I.__renderTarget=x,!Ee.__hasExternalTextures){const oe=Math.max(1,x.width>>Se),ne=Math.max(1,x.height>>Se);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Se,ae,oe,ne,x.depth,0,Ce,se,null):t.texImage2D(ce,Se,ae,oe,ne,0,Ce,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ce,I.__webglTexture,0,Ct(x)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ce,I.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(R,x,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),x.depthBuffer){const he=x.depthTexture,ce=he&&he.isDepthTexture?he.type:null,Se=_(x.stencilBuffer,ce),Ce=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(x),Se,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(x),Se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{const he=x.textures;for(let ce=0;ce<he.length;ce++){const Se=he[ce],Ce=s.convert(Se.format,Se.colorSpace),se=s.convert(Se.type),ae=w(Se.internalFormat,Ce,se,Se.normalized,Se.colorSpace);Le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(x),ae,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(x),ae,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ae,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(R,x,$){const he=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=n.get(x.depthTexture);ce.__renderTarget=x;const Se=he?x.depthTexture.image[0]:x.depthTexture.image;(!ce.__webglTexture||Se.width!==x.width||Se.height!==x.height)&&(Se.width=x.width,Se.height=x.height,x.depthTexture.needsUpdate=!0),he?Pe(x.depthTexture,0):Te(x.depthTexture,0);const Ce=ce.__webglTexture,se=Ct(x),ae=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Ee=x.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===_i)Le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ae,Ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ae,Ce,0);else if(x.depthTexture.format===mi)Le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ae,Ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ae,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(R){const x=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const he=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),he){const ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,he.removeEventListener("dispose",ce)};he.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=he}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if($)for(let he=0;he<6;he++)St(x.__webglFramebuffer[he],R,he);else R.texture.mipmaps.length>0?St(x.__webglFramebuffer[0],R,0):St(x.__webglFramebuffer,R,0);else if($){x.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[he]),x.__webglDepthbuffer[he]===void 0)x.__webglDepthbuffer[he]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[he],R,!1);else{const ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=x.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Se)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,R,!1);else{const ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(R,x,$){const he=n.get(R);x!==void 0&&_t(he.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&It(R)}function Lt(R){const x=R.texture,$=n.get(R),he=n.get(x);R.addEventListener("dispose",W),k(R);const ce=R.textures,Se=R.isWebGLCubeRenderTarget===!0,Ce=ce.length>1;if(Ce||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=x.version,a.memory.textures++),Se){$.__webglFramebuffer=[];for(let se=0;se<6;se++)if(x.mipmaps.length>0){$.__webglFramebuffer[se]=[];for(let ae=0;ae<x.mipmaps.length;ae++)$.__webglFramebuffer[se][ae]=i.createFramebuffer()}else $.__webglFramebuffer[se]=i.createFramebuffer()}else{if(x.mipmaps.length>0){$.__webglFramebuffer=[];for(let se=0;se<x.mipmaps.length;se++)$.__webglFramebuffer[se]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let se=0,ae=ce.length;se<ae;se++){const Ee=n.get(ce[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Le(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){const ae=ce[se];$.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const Ee=s.convert(ae.format,ae.colorSpace),I=s.convert(ae.type),oe=w(ae.internalFormat,Ee,I,ae.normalized,ae.colorSpace,R.isXRRenderTarget===!0),ne=Ct(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,oe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,$.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,x);for(let se=0;se<6;se++)if(x.mipmaps.length>0)for(let ae=0;ae<x.mipmaps.length;ae++)_t($.__webglFramebuffer[se][ae],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else _t($.__webglFramebuffer[se],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);A(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let se=0,ae=ce.length;se<ae;se++){const Ee=ce[se],I=n.get(Ee);let oe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,I.__webglTexture),Ge(oe,Ee),_t($.__webglFramebuffer,R,Ee,i.COLOR_ATTACHMENT0+se,oe,0),A(Ee)&&M(oe)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,he.__webglTexture),Ge(se,x),x.mipmaps.length>0)for(let ae=0;ae<x.mipmaps.length;ae++)_t($.__webglFramebuffer[ae],R,x,i.COLOR_ATTACHMENT0,se,ae);else _t($.__webglFramebuffer,R,x,i.COLOR_ATTACHMENT0,se,0);A(x)?M(se):x.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&It(R)}function F(R){const x=R.textures;for(let $=0,he=x.length;$<he;$++){const ce=x[$];if(A(ce)&&ce.mipmapsAutoUpdate===!0){const Se=P(R),Ce=n.get(ce).__webglTexture;t.bindTexture(Se,Ce),M(Se),t.unbindTexture()}}}const tn=[];function Et(R){if(R.samples>0){if(Le(R)===!1){const x=R.textures,$=R.width,he=R.height;let ce=i.COLOR_BUFFER_BIT;const Se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),se=x.length>1;if(se)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const I=n.get(x[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,$,he,0,0,$,he,ce,i.NEAREST),c===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&tn.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const I=n.get(x[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const x=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ct(R){return Math.min(r.maxSamples,R.samples)}function Le(R){const x=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ot(R){const x=a.render.frame;d.get(R)!==x&&(d.set(R,x),R.update())}function Fe(R,x){const $=R.colorSpace,he=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==Ts&&$!==hi&&(pt.getTransfer($)===At?(he!==Hn||ce!==_n)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",$)),x}function Qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=qe,this.resetTextureUnits=Q,this.getTextureUnits=X,this.setTextureUnits=me,this.setTexture2D=Te,this.setTexture2DArray=ze,this.setTexture3D=Ke,this.setTextureCube=Pe,this.rebindTextures=Mt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Le,this.dispose=H}function Eg(i,e){function t(n,r=hi){let s;const a=pt.getTransfer(r);if(n===_n)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tc)return i.BYTE;if(n===nc)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===ac)return i.RGB;if(n===Hn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===gs||n===_s||n===vs||n===xs)if(a===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===gs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===gs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Pa||n===La)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ra)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Da||n===Ua||n===ka||n===Na||n===Es||n===Fa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ia||n===Da)return a===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ka)return s.COMPRESSED_R11_EAC;if(n===Na)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Es)return s.COMPRESSED_RG11_EAC;if(n===Fa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ba||n===za||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===$a||n===Ka||n===qa||n===Ya||n===Za||n===Ja)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Oa)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Qa||n===eo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ja)return a===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===to||n===no||n===As||n===io)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===to)return s.COMPRESSED_RED_RGTC1_EXT;if(n===no)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===As)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`;class wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wi({vertexShader:Ag,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xi(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rg extends Ri{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new wg,m={},y=t.getContextAttributes();let A=null,M=null;const P=[],w=[],_=new ct;let E=null,k=null;const L=new Sn;L.viewport=new Bt;const U=new Sn;U.viewport=new Bt;const W=[L,U],ee=new Bu;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Te=P[le];return Te===void 0&&(Te=new js,P[le]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(le){let Te=P[le];return Te===void 0&&(Te=new js,P[le]=Te),Te.getGripSpace()},this.getHand=function(le){let Te=P[le];return Te===void 0&&(Te=new js,P[le]=Te),Te.getHandSpace()};function Y(le){const Te=w.indexOf(le.inputSource);if(Te===-1)return;const ze=P[Te];ze!==void 0&&(ze.update(le.inputSource,le.frame,l||a),ze.dispatchEvent({type:le.type,data:le.inputSource}))}function O(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",j);for(let le=0;le<P.length;le++){const Te=w[le];Te!==null&&(w[le]=null,P[le].disconnect(Te))}C=null,H=null,p.reset();for(const le in m)delete m[le];if(e.setRenderTarget(A),f=null,u=null,h=null,r=null,M=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),k!==null){const le=k.camera;le.fov=k.fov,le.zoom=k.zoom,le.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(le){l=le},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",O),r.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Ke=null,Pe=null;y.depth&&(Pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=y.stencil?mi:_i,Ke=y.stencil?Yi:Gn);const je={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(je),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Vn(u.textureWidth,u.textureHeight,{format:Hn,type:_n,depthTexture:new Zi(u.textureWidth,u.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ze={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ze),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Vn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(le){for(let Te=0;Te<le.removed.length;Te++){const ze=le.removed[Te],Ke=w.indexOf(ze);Ke>=0&&(w[Ke]=null,P[Ke].disconnect(ze))}for(let Te=0;Te<le.added.length;Te++){const ze=le.added[Te];let Ke=w.indexOf(ze);if(Ke===-1){for(let je=0;je<P.length;je++)if(je>=w.length){w.push(ze),Ke=je;break}else if(w[je]===null){w[je]=ze,Ke=je;break}if(Ke===-1)break}const Pe=P[Ke];Pe&&Pe.connect(ze)}}function V(le,Te){Te===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Te.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let Te=le.near,ze=le.far;p.texture!==null&&(p.depthNear>0&&(Te=p.depthNear),p.depthFar>0&&(ze=p.depthFar)),ee.near=U.near=L.near=Te,ee.far=U.far=L.far=ze,(C!==ee.near||H!==ee.far)&&(r.updateRenderState({depthNear:ee.near,depthFar:ee.far}),C=ee.near,H=ee.far),ee.layers.mask=le.layers.mask|6,L.layers.mask=ee.layers.mask&-5,U.layers.mask=ee.layers.mask&-3;const Ke=le.parent,Pe=ee.cameras;V(ee,Ke);for(let je=0;je<Pe.length;je++)V(Pe[je],Ke);ee.projectionMatrix.copy(L.projectionMatrix),ee.projectionMatrixInverse.copy(L.projectionMatrixInverse),k===null&&le.isPerspectiveCamera&&(k={camera:le,fov:le.fov,zoom:le.zoom}),Q(le,ee,Ke)};function Q(le,Te,ze){ze===null?le.matrix.copy(Te.matrixWorld):(le.matrix.copy(ze.matrixWorld),le.matrix.invert(),le.matrix.multiply(Te.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Te.projectionMatrix),le.projectionMatrixInverse.copy(Te.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=so*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(le){c=le,u!==null&&(u.fixedFoveation=le),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=le)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(ee)},this.getCameraTexture=function(le){return m[le]};let X=null;function me(le,Te){if(d=Te.getViewerPose(l||a),g=Te,d!==null){const ze=d.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ke=!1;ze.length!==ee.cameras.length&&(ee.cameras.length=0,Ke=!0);for(let re=0;re<ze.length;re++){const Ge=ze[re];let Ze=null;if(f!==null)Ze=f.getViewport(Ge);else{const bt=h.getViewSubImage(u,Ge);Ze=bt.viewport,re===0&&(e.setRenderTargetTextures(M,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(M))}let Ye=W[re];Ye===void 0&&(Ye=new Sn,Ye.layers.enable(re),Ye.viewport=new Bt,W[re]=Ye),Ye.matrix.fromArray(Ge.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Ge.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),re===0&&(ee.matrix.copy(Ye.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),Ke===!0&&ee.cameras.push(Ye)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const re=h.getDepthInformation(ze[0]);re&&re.isValid&&re.texture&&p.init(re,r.renderState)}if(Pe&&Pe.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<ze.length;re++){const Ge=ze[re].camera;if(Ge){let Ze=m[Ge];Ze||(Ze=new Sc,m[Ge]=Ze);const Ye=h.getCameraImage(Ge);Ze.sourceTexture=Ye}}}}for(let ze=0;ze<P.length;ze++){const Ke=w[ze],Pe=P[ze];Ke!==null&&Pe!==void 0&&Pe.update(Ke,Te,l||a)}X&&X(le,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),g=null}const qe=new Ac;qe.setAnimationLoop(me),this.setAnimationLoop=function(le){X=le},this.dispose=function(){}}}const Cg=new Nt,kc=new tt;kc.set(-1,0,0,0,1,0,0,0,1);function Pg(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Mc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,y,A):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),A=y.envMap,M=y.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(kc),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=A*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Lg(i,e,t,n){let r={},s={};function a(y,A){const M=A.program;n.uniformBlockBinding(y,M,r[y.id])}function o(y,A){let M=r[y.id];M===void 0&&(g(y),M=c(y),r[y.id]=M,y.addEventListener("dispose",p));const P=A.program;n.updateUBOMapping(y,P);const w=e.render.frame;s[y.id]!==w&&(l(y),s[y.id]=w)}function c(y){const A=i.createBuffer(),M=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,P),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(y){const A=r[y.id],M=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,_=M.length;w<_;w++){const E=M[w];if(Array.isArray(E))for(let k=0,L=E.length;k<L;k++)d(E[k],w,k,P);else d(E,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,A,M,P){if(u(y,A,M,P)===!0){const w=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let k=0;k<_.length;k++){const L=_[k],U=v(L,!0);h(L,y.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function u(y,A,M,P){const w=y.value,_=A+"_"+M;if(Array.isArray(w)){P[_]===void 0&&(P[_]=[]);const E=P[_];let k=!1;for(let L=0;L<w.length;L++)f(w[L],E,L)===!0&&(k=!0);return k}return f(w,P,_)}function f(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{const P=A[M];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function g(y){const A=y.uniforms;let M=0;const P=16;for(let _=0,E=A.length;_<E;_++){const k=Array.isArray(A[_])?A[_]:[A[_]];for(let L=0,U=k.length;L<U;L++){const W=k[L],ee=Array.isArray(W.value)?W.value:[W.value],C=Array.isArray(A[_])||Array.isArray(W.value);let H=M;for(let O=0,j=ee.length;O<j;O++){const V=ee[O],Q=v(V,C),X=M%P,me=X%Q.boundary,qe=X+me;M+=me,qe!==0&&P-qe<Q.storage&&(M+=P-qe),O===0&&(H=M),M+=Q.storage}const Y=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Y((M-H)/Float32Array.BYTES_PER_ELEMENT),W.__offset=H}}const w=M%P;return w>0&&(M+=P-w),y.__size=M,y.__cache={},this}function v(y,A){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):et("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){const A=y.target;A.removeEventListener("dispose",p),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(const y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:m}}const Ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function Dg(){return On===null&&(On=new Mu(Ig,16,16,Ti,Wn),On.name="DFG_LUT",On.minFilter=fn,On.magFilter=fn,On.wrapS=ti,On.wrapT=ti,On.generateMipmaps=!1,On.needsUpdate=!0),On}class Ug{constructor(e={}){const{canvas:t=Kd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,p=new Set([vo,_o,go]),m=new Set([_n,Gn,Ar,Yi,po,mo]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let P=null,w=null;const _=[],E=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let U=!1,W=null,ee=null,C=null,H=null;this._outputColorSpace=yn;let Y=0,O=0,j=null,V=-1,Q=null;const X=new Bt,me=new Bt;let qe=null;const le=new ut(0);let Te=0,ze=t.width,Ke=t.height,Pe=1,je=null,dt=null;const re=new Bt(0,0,ze,Ke),Ge=new Bt(0,0,ze,Ke);let Ze=!1;const Ye=new wr,bt=new So;let Tt=!1,gt=!1;const _t=new Nt,Ft=new J,St=new Bt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function Lt(){return j===null?Pe:1}let F=n;function tn(S,N){return t.getContext(S,N)}let Et,Ct,Le,Ot,Fe,Qe,R,x,$,he,ce,Se,Ce,se,ae,Ee,I,oe,ne,_e,ye,Me,Xe;try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ho}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",we,!1),F===null){const N="webgl2";if(F=tn(N,S),F===null)throw tn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(S){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",we,!1),yt("WebGLRenderer: "+S.message),S}function it(){Et=new Fp(F),Et.init(),ye=new Eg(F,Et),Ct=new Tp(F,Et,e,ye),Le=new Mg(F,Et),Ct.reversedDepthBuffer&&u&&Le.buffers.depth.setReversed(!0),ee=F.createFramebuffer(),C=F.createFramebuffer(),H=F.createFramebuffer(),Ot=new zp(F),Fe=new lg,Qe=new bg(F,Et,Le,Fe,Ct,ye,Ot),R=new Np(L),x=new Hu(F),Me=new Ep(F,x),$=new Op(F,x,Ot,Me),he=new Vp(F,$,x,Me,Ot),oe=new Hp(F,Ct,Qe),ae=new wp(Fe),ce=new og(L,R,Et,Ct,Me,ae),Se=new Pg(L,Fe),Ce=new dg,se=new gg(Et),I=new bp(L,R,Le,he,g,c),Ee=new Sg(L,he,Ct),Xe=new Lg(F,Ot,Ct,Le),ne=new Ap(F,Et,Ot),_e=new Bp(F,Et,Ot),Ot.programs=ce.programs,L.capabilities=Ct,L.extensions=Et,L.properties=Fe,L.renderLists=Ce,L.shadowMap=Ee,L.state=Le,L.info=Ot}v!==_n&&(k=new Wp(v,t.width,t.height,o,r,s));const ve=new Rg(L,F);this.xr=ve,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=Et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(S){S!==void 0&&(Pe=S,this.setSize(ze,Ke,!1))},this.getSize=function(S){return S.set(ze,Ke)},this.setSize=function(S,N,Z=!0){if(ve.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=S,Ke=N,t.width=Math.floor(S*Pe),t.height=Math.floor(N*Pe),Z===!0&&(t.style.width=S+"px",t.style.height=N+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ze*Pe,Ke*Pe).floor()},this.setDrawingBufferSize=function(S,N,Z){ze=S,Ke=N,Pe=Z,t.width=Math.floor(S*Z),t.height=Math.floor(N*Z),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===_n){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(X)},this.getViewport=function(S){return S.copy(re)},this.setViewport=function(S,N,Z,G){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,N,Z,G),Le.viewport(X.copy(re).multiplyScalar(Lt()).round())},this.getScissor=function(S){return S.copy(Ge)},this.setScissor=function(S,N,Z,G){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,N,Z,G),Le.scissor(me.copy(Ge).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){Le.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){je=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Z=!0){let G=0;if(S){let K=!1;if(j!==null){const Re=j.texture.format;K=p.has(Re)}if(K){const Re=j.texture.type,Oe=m.has(Re),Ae=I.getClearColor(),be=I.getClearAlpha(),Be=Ae.r,Je=Ae.g,rt=Ae.b;Oe?(y[0]=Be,y[1]=Je,y[2]=rt,y[3]=be,F.clearBufferuiv(F.COLOR,0,y)):(A[0]=Be,A[1]=Je,A[2]=rt,A[3]=be,F.clearBufferiv(F.COLOR,0,A))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),W=S},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",we,!1),I.dispose(),Ce.dispose(),se.dispose(),Qe.dispose(),Fe.dispose(),R.dispose(),he.dispose(),$.dispose(),Me.dispose(),Xe.dispose(),ce.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Dr),ve.removeEventListener("sessionend",Ur),Kn.stop()};function He(S){S.preventDefault(),zo("WebGLRenderer: Context Lost."),U=!0}function nt(){zo("WebGLRenderer: Context Restored."),U=!1;const S=Ot.autoReset,N=Ee.enabled,Z=Ee.autoUpdate,G=Ee.needsUpdate,K=Ee.type;it(),Ot.autoReset=S,Ee.enabled=N,Ee.autoUpdate=Z,Ee.needsUpdate=G,Ee.type=K}function we(S){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function vt(S){const N=S.target;N.removeEventListener("dispose",vt),Ht(N)}function Ht(S){Dn(S),Fe.remove(S)}function Dn(S){const N=Fe.get(S).programs;N!==void 0&&(N.forEach(function(Z){ce.releaseProgram(Z)}),S.isShaderMaterial&&ce.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Z,G,K,Re){N===null&&(N=It);const Oe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ae=kn(S,N,Z,G,K);Le.setMaterial(G,Oe);let be=Z.index,Be=1;if(G.wireframe===!0){if(be=$.getWireframeAttribute(Z),be===void 0)return;Be=2}const Je=Z.drawRange,rt=Z.attributes.position;let Ve=Je.start*Be,st=(Je.start+Je.count)*Be;Re!==null&&(Ve=Math.max(Ve,Re.start*Be),st=Math.min(st,(Re.start+Re.count)*Be)),be!==null?(Ve=Math.max(Ve,0),st=Math.min(st,be.count)):rt!=null&&(Ve=Math.max(Ve,0),st=Math.min(st,rt.count));const Dt=st-Ve;if(Dt<0||Dt===1/0)return;Me.setup(K,G,Ae,Z,be);let wt,xt=ne;if(be!==null&&(wt=x.get(be),xt=_e,xt.setIndex(wt)),K.isMesh)G.wireframe===!0?(Le.setLineWidth(G.wireframeLinewidth*Lt()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(K.isLine){let Yt=G.linewidth;Yt===void 0&&(Yt=1),Le.setLineWidth(Yt*Lt()),K.isLineSegments?xt.setMode(F.LINES):K.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else K.isPoints?xt.setMode(F.POINTS):K.isSprite&&xt.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))xt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Yt=K._multiDrawStarts,Ue=K._multiDrawCounts,Xt=K._multiDrawCount,mt=be?x.get(be).bytesPerElement:1,Nn=Fe.get(G).currentProgram.getUniforms();for(let Zt=0;Zt<Xt;Zt++)Nn.setValue(F,"_gl_DrawID",Zt),xt.render(Yt[Zt]/mt,Ue[Zt])}else if(K.isInstancedMesh)xt.renderInstances(Ve,Dt,K.count);else if(Z.isInstancedBufferGeometry){const Yt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ue=Math.min(Z.instanceCount,Yt);xt.renderInstances(Ve,Dt,Ue)}else xt.render(Ve,Dt)};function bn(S,N,Z,G){W!==null&&S.isNodeMaterial&&W.setObject(G,S),Tt===!0&&ae.setState(S,Z,!1),S.transparent===!0&&S.side===ei&&S.forceSinglePass===!1?(S.side=pn,S.needsUpdate=!0,Un(S,N,G),S.side=Ai,S.needsUpdate=!0,Un(S,N,G),S.side=ei):Un(S,N,G)}this.compile=function(S,N,Z=null){Z===null&&(Z=S),W!==null&&W.renderStart(S,N,Z),w=se.get(Z),w.init(N),E.push(w),Z.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),S!==Z&&S.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),gt=this.localClippingEnabled,Tt=ae.init(this.clippingPlanes,gt),Tt===!0&&ae.setGlobalState(this.clippingPlanes,N),W!==null&&Ee.render(w.state.shadowsArray,Z,N);const G=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Re=K.material;if(Re)if(Array.isArray(Re))for(let Oe=0;Oe<Re.length;Oe++){const Ae=Re[Oe];bn(Ae,Z,N,K),G.add(Ae)}else bn(Re,Z,N,K),G.add(Re)}),w=E.pop(),W!==null&&W.renderEnd(),G},this.compileAsync=function(S,N,Z=null){const G=this.compile(S,N,Z);return new Promise(K=>{function Re(){if(G.forEach(function(Oe){const be=Fe.get(Oe).currentProgram;(be===void 0||be.isReady())&&G.delete(Oe)}),G.size===0){K(S);return}setTimeout(Re,10)}Et.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let $n=null;function Ns(S){$n&&$n(S)}function Dr(){Kn.stop()}function Ur(){Kn.start()}const Kn=new Ac;Kn.setAnimationLoop(Ns),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(S){$n=S,ve.setAnimationLoop(S),S===null?Kn.stop():Kn.start()},ve.addEventListener("sessionstart",Dr),ve.addEventListener("sessionend",Ur),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;W!==null&&W.renderStart(S,N);const Z=ve.enabled===!0&&ve.isPresenting===!0,G=k!==null&&(j===null||Z)&&k.begin(L,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(N),N=ve.getCamera()),S.isScene===!0&&S.onBeforeRender(L,S,N,j),w=se.get(S,E.length),w.init(N),w.state.textureUnits=Qe.getTextureUnits(),E.push(w),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?bt.setFromArrayCamera(N):Ye.setFromProjectionMatrix(_t,In,N.reversedDepth),gt=this.localClippingEnabled,Tt=ae.init(this.clippingPlanes,gt),P=Ce.get(S,_.length),P.init(),_.push(P),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){const Oe=L.xr.getDepthSensingMesh();Oe!==null&&tr(Oe,N,-1/0,L.sortObjects)}tr(S,N,0,L.sortObjects),P.finish(),W!==null&&W.updateLights(w.state.lightsArray),L.sortObjects===!0&&P.sort(je,dt),Mt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Mt&&I.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&ae.beginShadows();const K=w.state.shadowsArray;if(Ee.render(K,S,N),Tt===!0&&ae.endShadows(),(G&&k.hasRenderPass())===!1){const Oe=P.opaque,Ae=P.transmissive;if(w.setupLights(),N.isArrayCamera){const be=N.cameras;if(Ae.length>0)for(let Be=0,Je=be.length;Be<Je;Be++){const rt=be[Be];ri(Oe,Ae,S,rt)}Mt&&I.render(S);for(let Be=0,Je=be.length;Be<Je;Be++){const rt=be[Be];kr(P,S,rt,rt.viewport)}}else Ae.length>0&&ri(Oe,Ae,S,N),Mt&&I.render(S),kr(P,S,N)}j!==null&&O===0&&(Qe.updateMultisampleRenderTarget(j),Qe.updateRenderTargetMipmap(j)),G&&k.end(L),S.isScene===!0&&S.onAfterRender(L,S,N),Me.resetDefaultState(),V=-1,Q=null,E.pop(),E.length>0?(w=E[E.length-1],Qe.setTextureUnits(w.state.textureUnits),Tt===!0&&ae.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,W!==null&&W.renderEnd()};function tr(S,N,Z,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const Oe=N.isArrayCamera?bt:Ye;if(!S.frustumCulled||S.intersectsFrustum(Oe)){G&&St.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);const Ae=he.update(S),be=S.material;be.visible&&P.push(S,Ae,be,Z,St.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){const Oe=N.isArrayCamera?bt:Ye;if(!S.frustumCulled||S.intersectsFrustum(Oe)){const Ae=he.update(S),be=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),St.copy(S.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),St.copy(Ae.boundingSphere.center)),St.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(be)){const Be=Ae.groups;for(let Je=0,rt=Be.length;Je<rt;Je++){const Ve=Be[Je],st=be[Ve.materialIndex];st&&st.visible&&P.push(S,Ae,st,Z,St.z,Ve,N)}}else be.visible&&P.push(S,Ae,be,Z,St.z,null,N)}}}const Re=S.children;for(let Oe=0,Ae=Re.length;Oe<Ae;Oe++)tr(Re[Oe],N,Z,G)}function kr(S,N,Z,G){const{opaque:K,transmissive:Re,transparent:Oe}=S;w.setupLightsView(Z),Tt===!0&&ae.setGlobalState(L.clippingPlanes,Z),G&&Le.viewport(X.copy(G)),K.length>0&&Ci(K,N,Z),Re.length>0&&Ci(Re,N,Z),Oe.length>0&&Ci(Oe,N,Z),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function ri(S,N,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const Ve=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Vn(1,1,{generateMipmaps:!0,type:Ve?Wn:_n,minFilter:pi,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Re=w.state.transmissionRenderTarget[G.id],Oe=G.viewport||X;Re.setSize(Oe.z*L.transmissionResolutionScale,Oe.w*L.transmissionResolutionScale);const Ae=L.getRenderTarget(),be=L.getActiveCubeFace(),Be=L.getActiveMipmapLevel();L.setRenderTarget(Re),L.getClearColor(le),Te=L.getClearAlpha(),Te<1&&L.setClearColor(16777215,.5),L.clear(),Mt&&I.render(Z);const Je=L.toneMapping;L.toneMapping=ni;const rt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Tt===!0&&ae.setGlobalState(L.clippingPlanes,G),Ci(S,Z,G),Qe.updateMultisampleRenderTarget(Re),Qe.updateRenderTargetMipmap(Re),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let st=0,Dt=N.length;st<Dt;st++){const wt=N[st],{object:xt,geometry:Yt,material:Ue,group:Xt}=wt;if(Ue.side===ei&&xt.layers.test(G.layers)){const mt=Ue.side;Ue.side=pn,Ue.needsUpdate=!0,nr(xt,Z,G,Yt,Ue,Xt),Ue.side=mt,Ue.needsUpdate=!0,Ve=!0}}Ve===!0&&(Qe.updateMultisampleRenderTarget(Re),Qe.updateRenderTargetMipmap(Re))}L.setRenderTarget(Ae,be,Be),L.setClearColor(le,Te),rt!==void 0&&(G.viewport=rt),L.toneMapping=Je}function Ci(S,N,Z){const G=N.isScene===!0?N.overrideMaterial:null;for(let K=0,Re=S.length;K<Re;K++){const Oe=S[K],{object:Ae,geometry:be,group:Be}=Oe;let Je=Oe.material;Je.allowOverride===!0&&G!==null&&(Je=G),Ae.layers.test(Z.layers)&&nr(Ae,N,Z,be,Je,Be)}}function nr(S,N,Z,G,K,Re){W!==null&&K.isNodeMaterial&&W.setObject(S,K),S.onBeforeRender(L,N,Z,G,K,Re),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(L,N,Z,G,S,Re),K.transparent===!0&&K.side===ei&&K.forceSinglePass===!1?(K.side=pn,K.needsUpdate=!0,L.renderBufferDirect(Z,N,G,K,S,Re),K.side=Ai,K.needsUpdate=!0,L.renderBufferDirect(Z,N,G,K,S,Re),K.side=ei):L.renderBufferDirect(Z,N,G,K,S,Re),S.onAfterRender(L,N,Z,G,K,Re)}function yi(S){let N=0;for(const Z of S)Z.texture!==null&&N++;return N}function Un(S,N,Z){N.isScene!==!0&&(N=It);const G=Fe.get(S),K=w.state.lights,Re=w.state.shadowsArray,Oe=K.state.version,Ae=ce.getParameters(S,K.state,Re,N,Z,w.state.lightProbeGridArray),be=ce.getProgramCacheKey(Ae);let Be=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const Je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=R.get(S.envMap||G.environment,Je),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Be===void 0&&(S.addEventListener("dispose",vt),Be=new Map,G.programs=Be,G.programVariants=new Map);let rt=Be.get(be);if(rt!==void 0){if(G.currentProgram===rt&&G.lightsStateVersion===Oe)return an(S,Ae),rt}else Ae.uniforms=ce.getUniforms(S),W!==null&&S.isNodeMaterial&&W.build(S,Z,Ae),S.onBeforeCompile(Ae,L),rt=ce.acquireProgram(Ae,be),Be.set(be,rt),G.uniforms=Ae.uniforms;const Ve=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ve.clippingPlanes=ae.uniform),an(S,Ae),G.needsLights=Nr(S),G.lightsStateVersion=Oe,G.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.lightProbe.value=K.state.probe,Ve.sunLights.value=K.state.sun,Ve.sunLightShadows.value=K.state.sunShadow,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.sunShadowMatrix.value=K.state.sunShadowMatrix,Ve.sunShadowCascade.value=K.state.sunShadowCascade,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),G.numLightProbeGrids=yi(w.state.lightProbeGridArray),G.currentProgram=rt,G.uniformsList=null,rt}function Pi(S,N,Z,G,K){const Re=Fe.get(S),Oe=Re.currentProgram.id+","+G+","+K;let Ae=Re.programVariants.get(Oe);return Ae===void 0?(Ae=Un(S,N,Z),Re.programVariants.set(Oe,Ae)):(Re.currentProgram=Ae,Re.uniformsList=null,Re.outputColorSpace=G,Re.toneMapping=K),Ae}function un(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=ys.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function an(S,N){const Z=Fe.get(S);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function kn(S,N,Z,G,K){N.isScene!==!0&&(N=It),Qe.resetTextureUnits();const Re=N.fog,Oe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,Ae=j===null?L.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pt.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Be=R.get(G.envMap||Oe,be),Je=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,rt=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ve=!!Z.morphAttributes.position,st=!!Z.morphAttributes.normal,Dt=!!Z.morphAttributes.color;let wt=ni;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(wt=L.toneMapping);const xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Yt=xt!==void 0?xt.length:0,Ue=Fe.get(G),Xt=w.state.lights;if(Tt===!0&&(gt===!0||S!==Q)){const Rt=S===Q&&G.id===V;ae.setState(G,S,Rt)}let mt=!1,Nn=!1;G.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Xt.state.version||K.isBatchedMesh&&Ue.batching===!1||!K.isBatchedMesh&&Ue.batching===!0||K.isBatchedMesh&&Ue.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ue.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ue.instancing===!1||!K.isInstancedMesh&&Ue.instancing===!0||K.isSkinnedMesh&&Ue.skinning===!1||!K.isSkinnedMesh&&Ue.skinning===!0||K.isInstancedMesh&&Ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ue.instancingMorph===!1&&K.morphTexture!==null||Ue.envMap!==Be||G.fog===!0&&Ue.fog!==Re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ae.numPlanes||Ue.numIntersection!==ae.numIntersection)||Ue.vertexAlphas!==Je||Ue.vertexTangents!==rt||Ue.morphTargets!==Ve||Ue.morphNormals!==st||Ue.morphColors!==Dt||Ue.morphTargetsCount!==Yt||Ue.numLightProbeGrids!==yi(w.state.lightProbeGridArray)?mt=!0:(Ue.outputColorSpace!==Ae||Ue.toneMapping!==wt)&&(Nn=!0):(mt=!0,Ue.__version=G.version);let Zt=Ue.currentProgram;(mt===!0||Nn===!0)&&(Zt=Nn===!0?Pi(G,N,K,Ae,wt):Un(G,N,K),W&&G.isNodeMaterial&&W.onUpdateProgram(G,Zt,Ue));let Li=!1,nn=!1,hn=!1;const ft=Zt.getUniforms(),Pt=Ue.uniforms;if(Le.useProgram(Zt.program)&&(Li=!0,nn=!0,hn=!0),G.id!==V&&(V=G.id,nn=!0),Li||Q!==S){Le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ft.setValue(F,"projectionMatrix",S.projectionMatrix),ft.setValue(F,"viewMatrix",S.matrixWorldInverse);const zt=ft.map.cameraPosition;zt!==void 0&&zt.setValue(F,Ft.setFromMatrixPosition(S.matrixWorld)),Ct.logarithmicDepthBuffer&&ft.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ft.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,nn=!0,hn=!0)}if(Ue.needsLights&&(Xt.state.sunShadowMap.length>0&&ft.setValue(F,"sunShadowMap",Xt.state.sunShadowMap,Qe),Xt.state.directionalShadowMap.length>0&&ft.setValue(F,"directionalShadowMap",Xt.state.directionalShadowMap,Qe),Xt.state.spotShadowMap.length>0&&ft.setValue(F,"spotShadowMap",Xt.state.spotShadowMap,Qe),Xt.state.pointShadowMap.length>0&&ft.setValue(F,"pointShadowMap",Xt.state.pointShadowMap,Qe)),K.isSkinnedMesh){ft.setOptional(F,K,"bindMatrix"),ft.setOptional(F,K,"bindMatrixInverse");const Rt=K.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ft.setValue(F,"boneTexture",Rt.boneTexture,Qe))}K.isBatchedMesh&&(ft.setOptional(F,K,"batchingTexture"),ft.setValue(F,"batchingTexture",K._matricesTexture,Qe),ft.setOptional(F,K,"batchingIdTexture"),ft.setValue(F,"batchingIdTexture",K._indirectTexture,Qe),ft.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&ft.setValue(F,"batchingColorTexture",K._colorsTexture,Qe));const Vt=Z.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&oe.update(K,Z,Zt),(nn||Ue.receiveShadow!==K.receiveShadow)&&(Ue.receiveShadow=K.receiveShadow,ft.setValue(F,"receiveShadow",K.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Pt.envMapIntensity.value=N.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=Dg()),nn){if(ft.setValue(F,"toneMappingExposure",L.toneMappingExposure),Ue.needsLights&&ir(Pt,hn),Re&&G.fog===!0&&Se.refreshFogUniforms(Pt,Re),Se.refreshMaterialUniforms(Pt,G,Pe,Ke,w.state.transmissionRenderTarget[S.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Rt=M;let zt=0;for(const En of w.state.lightProbeGridArray)En.texture!==null&&(Rt.textures[zt]=En.texture,Rt.min[zt]=En.boundingBox.min,Rt.max[zt]=En.boundingBox.max,Rt.resolution[zt]=En.resolution,zt++);for(const En in Rt)Rt[En].length=zt;Pt.probesSH.value=Rt.textures,Pt.probesMin.value=Rt.min,Pt.probesMax.value=Rt.max,Pt.probesResolution.value=Rt.resolution}ys.upload(F,un(Ue),Pt,Qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ys.upload(F,un(Ue),Pt,Qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ft.setValue(F,"center",K.center),ft.setValue(F,"modelViewMatrix",K.modelViewMatrix),ft.setValue(F,"normalMatrix",K.normalMatrix),ft.setValue(F,"modelMatrix",K.matrixWorld),G.uniformsGroups!==void 0){const Rt=G.uniformsGroups;for(let zt=0,En=Rt.length;zt<En;zt++){const b=Rt[zt];Xe.update(b,Zt),Xe.bind(b,Zt)}}return Zt}function ir(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Nr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,N,Z){const G=Fe.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(S.texture).__webglTexture=N,Fe.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const Z=Fe.get(S);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Z=0){j=S,Y=N,O=Z;let G=null,K=!1,Re=!1;if(S){const Ae=Fe.get(S);if(Ae.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(F.FRAMEBUFFER,Ae.__webglFramebuffer),X.copy(S.viewport),me.copy(S.scissor),qe=S.scissorTest,Le.viewport(X),Le.scissor(me),Le.setScissorTest(qe),V=-1;return}else if(Ae.__webglFramebuffer===void 0)Qe.setupRenderTarget(S);else if(Ae.__hasExternalTextures)Qe.rebindTextures(S,Fe.get(S.texture).__webglTexture,Fe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Je=S.depthTexture;if(Ae.__boundDepthTexture!==Je){if(Je!==null&&Fe.has(Je)&&(S.width!==Je.image.width||S.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(S)}}const be=S.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Re=!0);const Be=Fe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?G=Be[N][Z]:G=Be[N],K=!0):S.samples>0&&Qe.useMultisampledRTT(S)===!1?G=Fe.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?G=Be[Z]:G=Be,X.copy(S.viewport),me.copy(S.scissor),qe=S.scissorTest}else X.copy(re).multiplyScalar(Pe).floor(),me.copy(Ge).multiplyScalar(Pe).floor(),qe=Ze;if(Z!==0&&(G=ee),Le.bindFramebuffer(F.FRAMEBUFFER,G)&&Le.drawBuffers(S,G),Le.viewport(X),Le.scissor(me),Le.setScissorTest(qe),K){const Ae=Fe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,Z)}else if(Re){const Ae=N;for(let be=0;be<S.textures.length;be++){const Be=Fe.get(S.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Be.__webglTexture,Z,Ae)}}else if(S!==null&&Z!==0){const Ae=Fe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,Z)}V=-1};function rr(S){const N=Fe.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Ct.textureFormatReadable(S.format),N.__typeReadable=Ct.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Z,G,K,Re,Oe,Ae=0){if(!(S&&S.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(be=be[Oe],Array.isArray(be)&&(be=be[0])),be){Le.bindFramebuffer(F.FRAMEBUFFER,be);try{const Be=S.textures[Ae],Je=Be.format,rt=Be.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae);const Ve=rr(Be);if(Ve.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&Z>=0&&Z<=S.height-K&&F.readPixels(N,Z,G,K,ye.convert(Je),ye.convert(rt),Re)}finally{const Be=j!==null?Fe.get(j).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(S,N,Z,G,K,Re,Oe,Ae=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(be=be[Oe],Array.isArray(be)&&(be=be[0])),be)if(N>=0&&N<=S.width-G&&Z>=0&&Z<=S.height-K){Le.bindFramebuffer(F.FRAMEBUFFER,be);const Be=S.textures[Ae],Je=Be.format,rt=Be.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae);const Ve=rr(Be);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,Re.byteLength,F.STREAM_READ),F.readPixels(N,Z,G,K,ye.convert(Je),ye.convert(rt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Dt=j!==null?Fe.get(j).__webglFramebuffer:null;Le.bindFramebuffer(F.FRAMEBUFFER,Dt);const wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qd(F,wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Re),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(st),F.deleteSync(wt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Z=0){const G=Math.pow(2,-Z),K=Math.floor(S.image.width*G),Re=Math.floor(S.image.height*G),Oe=N!==null?N.x:0,Ae=N!==null?N.y:0;Qe.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Oe,Ae,K,Re),Le.unbindTexture()},this.copyTextureToTexture=function(S,N,Z=null,G=null,K=0,Re=0){let Oe,Ae,be,Be,Je,rt,Ve,st,Dt;const wt=S.isCompressedTexture?S.mipmaps[Re]:S.image;if(Z!==null)Oe=Z.max.x-Z.min.x,Ae=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Be=Z.min.x,Je=Z.min.y,rt=Z.isBox3?Z.min.z:0;else{const ft=Math.pow(2,-K);Oe=Math.floor(wt.width*ft),Ae=Math.floor(wt.height*ft),S.isDataArrayTexture?be=wt.depth:S.isData3DTexture?be=Math.floor(wt.depth*ft):be=1,Be=0,Je=0,rt=0}G!==null?(Ve=G.x,st=G.y,Dt=G.z):(Ve=0,st=0,Dt=0);const xt=ye.convert(N.format),Yt=ye.convert(N.type);let Ue;N.isData3DTexture?(Qe.setTexture3D(N,0),Ue=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qe.setTexture2DArray(N,0),Ue=F.TEXTURE_2D_ARRAY):(Qe.setTexture2D(N,0),Ue=F.TEXTURE_2D),Le.activeTexture(F.TEXTURE0),Le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),Le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Le.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const Xt=Le.getParameter(F.UNPACK_ROW_LENGTH),mt=Le.getParameter(F.UNPACK_IMAGE_HEIGHT),Nn=Le.getParameter(F.UNPACK_SKIP_PIXELS),Zt=Le.getParameter(F.UNPACK_SKIP_ROWS),Li=Le.getParameter(F.UNPACK_SKIP_IMAGES);Le.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),Le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),Le.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),Le.pixelStorei(F.UNPACK_SKIP_ROWS,Je),Le.pixelStorei(F.UNPACK_SKIP_IMAGES,rt);const nn=S.isDataArrayTexture||S.isData3DTexture,hn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const ft=Fe.get(S),Pt=Fe.get(N),Vt=Fe.get(ft.__renderTarget),Rt=Fe.get(Pt.__renderTarget);Le.bindFramebuffer(F.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let zt=0;zt<be;zt++)nn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(S).__webglTexture,K,rt+zt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,Re,Dt+zt)),F.blitFramebuffer(Be,Je,Be+Oe,Je+Ae,Ve,st,Ve+Oe,st+Ae,F.DEPTH_BUFFER_BIT,F.NEAREST);Le.bindFramebuffer(F.READ_FRAMEBUFFER,null),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||Fe.has(S)){const ft=Fe.get(S),Pt=Fe.get(N);Le.bindFramebuffer(F.READ_FRAMEBUFFER,C),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let Vt=0;Vt<be;Vt++)nn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ft.__webglTexture,K,rt+Vt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,K),hn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.__webglTexture,Re,Dt+Vt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,Re),K!==0?F.blitFramebuffer(Be,Je,Be+Oe,Je+Ae,Ve,st,Ve+Oe,st+Ae,F.COLOR_BUFFER_BIT,F.NEAREST):hn?F.copyTexSubImage3D(Ue,Re,Ve,st,Dt+Vt,Be,Je,Oe,Ae):F.copyTexSubImage2D(Ue,Re,Ve,st,Be,Je,Oe,Ae);Le.bindFramebuffer(F.READ_FRAMEBUFFER,null),Le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else hn?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Ue,Re,Ve,st,Dt,Oe,Ae,be,xt,Yt,wt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ue,Re,Ve,st,Dt,Oe,Ae,be,xt,wt.data):F.texSubImage3D(Ue,Re,Ve,st,Dt,Oe,Ae,be,xt,Yt,wt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Re,Ve,st,Oe,Ae,xt,Yt,wt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Re,Ve,st,wt.width,wt.height,xt,wt.data):F.texSubImage2D(F.TEXTURE_2D,Re,Ve,st,Oe,Ae,xt,Yt,wt);Le.pixelStorei(F.UNPACK_ROW_LENGTH,Xt),Le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt),Le.pixelStorei(F.UNPACK_SKIP_PIXELS,Nn),Le.pixelStorei(F.UNPACK_SKIP_ROWS,Zt),Le.pixelStorei(F.UNPACK_SKIP_IMAGES,Li),Re===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ue),Le.unbindTexture()},this.initRenderTarget=function(S){Fe.get(S).__webglFramebuffer===void 0&&Qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qe.setTextureCube(S,0):S.isData3DTexture?Qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qe.setTexture2DArray(S,0):Qe.setTexture2D(S,0),Le.unbindTexture()},this.resetState=function(){Y=0,O=0,j=null,Le.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class kg{constructor(e){De(this,"container");De(this,"scene",null);De(this,"camera",null);De(this,"renderer",null);De(this,"animFrameId",null);De(this,"particles",null);De(this,"hologramMesh",null);De(this,"isVisible",!1);De(this,"playbackSpeed",1);De(this,"isPaused",!1);this.container=e}init(){const e=this.container.clientWidth||400,t=this.container.clientHeight||300;this.scene=new fu,this.camera=new Sn(45,e/t,.1,100),this.camera.position.set(0,0,5),this.renderer=new Ug({alpha:!0,antialias:!0}),this.renderer.setSize(e,t),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.container.innerHTML="",this.container.appendChild(this.renderer.domElement);const n=new Ou(16772829,.6);this.scene.add(n);const r=new Nu(13938487,2.5,10);r.position.set(2,3,4),this.scene.add(r),this.createDreamParticles(),this.createHologramGeometry(),this.startLoop()}createDreamParticles(){if(!this.scene)return;const e=350,t=new Xn,n=new Float32Array(e*3);for(let s=0;s<e*3;s+=3)n[s]=(Math.random()-.5)*8,n[s+1]=(Math.random()-.5)*6,n[s+2]=(Math.random()-.5)*6;t.setAttribute("position",new gi(n,3));const r=new vc({color:13938487,size:.055,transparent:!0,opacity:.75,blending:va});this.particles=new Eu(t,r),this.scene.add(this.particles)}createHologramGeometry(){if(!this.scene)return;const e=new bo(1.2,2),t=new Lu({color:3718648,emissive:993866,roughness:.1,metalness:.15,transmission:.85,ior:1.52,wireframe:!0});this.hologramMesh=new xi(e,t),this.scene.add(this.hologramMesh)}setVisible(e){this.isVisible=e,this.container.style.display=e?"block":"none"}triggerPromptVisual(e){if(this.isVisible&&(console.log("[KrystDreamStage] Új álomkép lehívása prompt alapján:",e),this.hologramMesh)){const t=this.hologramMesh.material;e.toLowerCase().includes("vihar")||e.toLowerCase().includes("tiltott")?t.color.setHex(15680580):e.toLowerCase().includes("arany")||e.toLowerCase().includes("kincs")?t.color.setHex(16096779):t.color.setHex(3718648)}}startLoop(){const e=()=>{if(this.animFrameId=requestAnimationFrame(e),!(!this.isVisible||!this.renderer||!this.scene||!this.camera)){if(!this.isPaused){const t=this.playbackSpeed;this.particles&&(this.particles.rotation.y+=.0015*t),this.hologramMesh&&(this.hologramMesh.rotation.x+=.005*t,this.hologramMesh.rotation.y+=.008*t)}this.renderer.render(this.scene,this.camera)}};e()}setPlaybackSpeed(e){this.playbackSpeed=Math.max(.4,Math.min(e,2.5))}setPaused(e){this.isPaused=e}isAnimationPaused(){return this.isPaused}resize(){if(!this.renderer||!this.camera||!this.container)return;const e=this.container.clientWidth,t=this.container.clientHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}destroy(){this.animFrameId&&cancelAnimationFrame(this.animFrameId),this.renderer&&this.renderer.dispose()}}const Ut=[{id:"kryst_paideia_01",title:"A Tiltott Sziget és Paideia Kincse",author:"Krystohans Kapitány",type:"crystal_book",hasMultiVoiceMaster:!0,chapters:[{id:"chap_1",index:1,title:"I. Fejezet · A Ködös Kikötő Titka",paragraphs:["Az éjszaka leple alatt a hajó csendben siklott a fekete víztükrön. A kikötő fényei már rég a horizont mögé vesztek, amikor a fedélzetmester halkan odalépett a kormánykerékhez.","— Kapitány, az északi zátonyok felől különös fények villannak — suttogta, miközben a távcsövet a sűrűsödő köd felé irányította.","A kormányos nem válaszolt azonnal. Csak a fa recsegése és a hullámok lágy csobogása törte meg a némaságot. Tudta jól: a sziget, amely felé tartanak, nem szerepel a hivatalos térképeken."],tokens:[{text:"Az éjszaka leple alatt a hajó csendben siklott a fekete víztükrön.",startSec:0,endSec:4.5,speakerId:"narrator",visualPrompt:"Éjszakai csendes tenger, sötét hullámok"},{text:"A kikötő fényei már rég a horizont mögé vesztek, amikor a fedélzetmester halkan odalépett a kormánykerékhez.",startSec:4.5,endSec:10.2,speakerId:"narrator"},{text:"— Kapitány, az északi zátonyok felől különös fények villannak — suttogta, miközben a távcsövet a sűrűsödő köd felé irányította.",startSec:10.2,endSec:17.5,speakerId:"rozmar",threeDAnchor:"assets/models/kalozhajo01.glb"},{text:"A kormányos nem válaszolt azonnal. Csak a fa recsegése és a hullámok lágy csobogása törte meg a némaságot.",startSec:17.5,endSec:23,speakerId:"narrator"},{text:"Tudta jól: a sziget, amely felé tartanak, nem szerepel a hivatalos térképeken.",startSec:23,endSec:29,speakerId:"kapitany",visualPrompt:"Misztikus aranyszínű fény a ködben"}]},{id:"chap_2",index:2,title:"II. Fejezet · A Paideia Szobor Rejtélye",paragraphs:["A partot érve a legénység fáklyákkal vágott utat a trópusi liánok között. Az ősi kőromok között emelkedett ki a Paideia szent szobra, melynek tenyerében egy kék LETkristály pulzált.","— Ne érintsd meg puszta kézzel! — kiáltott fel a boszorkány, de már késő volt: a kristály rezonanciája végigfutott a sziget szikláin."],tokens:[{text:"A partot érve a legénység fáklyákkal vágott utat a trópusi liánok között.",startSec:0,endSec:5.2,speakerId:"narrator"},{text:"Az ősi kőromok között emelkedett ki a Paideia szent szobra, melynek tenyerében egy kék LETkristály pulzált.",startSec:5.2,endSec:12,speakerId:"narrator",visualPrompt:"Paideia arany szobra kék kristállyal"},{text:"— Ne érintsd meg puszta kézzel! — kiáltott fel a boszorkány, de már késő volt.",startSec:12,endSec:17.5,speakerId:"raven"},{text:"A kristály rezonanciája végigfutott a sziget szikláin.",startSec:17.5,endSec:22,speakerId:"narrator"}]}]},{id:"kryst_scroll_wind_02",title:"Viharos Passzátszelek és Áramlatok",author:"Ismeretlen Navigátor",type:"scroll",hasMultiVoiceMaster:!1,chapters:[{id:"scroll_1",index:1,title:"Tekercs 1. · Az Északi Örvény",paragraphs:["A 14. szélességi foknál a tenger sosem nyugszik. A szél hirtelen fordul és a mélybe rántja a felkészületlen bárkákat. Ezen a szakaszon a vitorlákat be kell vonni, a kormányrudat kötéllel rögzíteni szükséges."],tokens:[]}]},{id:"kryst_book_atlantis_03",title:"Az Elveszett Kincsesbárka Krónikája",author:"Rodrigo De Silva",type:"crystal_book",hasMultiVoiceMaster:!0,chapters:[{id:"chap_atlantis_1",index:1,title:"I. Fejezet · A Smaragd Lagúna Titka",paragraphs:["A spanyol flotta eltévedt hajója három héttel a vihar után futott zátonyra a lakatlan atoll sekély vízében. A raktérben háromszáz láda vert arany és tizenkét faragott jade szobor rejtőzött.","A túlélők naplójukban lejegyezték: a sziget belsejéből éjszakánként különös harangszó hallatszik, noha templomnak nyoma sincs."],tokens:[{text:"A spanyol flotta eltévedt hajója három héttel a vihar után futott zátonyra a lakatlan atoll sekély vízében.",startSec:0,endSec:6,speakerId:"narrator",visualPrompt:"Smaragd lagúna homokpadján pihenő aranyozott spanyol gálya",threeDAnchor:"assets/models/kalozhajo01.glb"},{text:"A raktérben háromszáz láda vert arany és tizenkét faragott jade szobor rejtőzött.",startSec:6,endSec:12,speakerId:"kapitany",visualPrompt:"Aranyérmék és jáde szobrok csillogása a hajó gyomrában"},{text:"A túlélők naplójukban lejegyezték: a sziget belsejéből éjszakánként különös harangszó hallatszik, noha templomnak nyoma sincs.",startSec:12,endSec:19.5,speakerId:"narrator",visualPrompt:"Ködbe burkolózó trópusi hegycsúcs misztikus haranggal"}]}]},{id:"kryst_scroll_sirens_04",title:"A Karibi Szirének Éneke Tekercs",author:"Morgana Tengerésznő",type:"scroll",hasMultiVoiceMaster:!1,chapters:[{id:"scroll_sirens_1",index:1,title:"Tekercs 1. · Az Elbűvölő Hullámok",paragraphs:["Óvakodj a holdtöltekor felcsendülő dallamtól a déli korallszirtek között! A víz kristályos csillogása elvakítja az elmédet, s a mélység királynője a hajóroncsok palotájába csalogat."],tokens:[{text:"Óvakodj a holdtöltekor felcsendülő dallamtól a déli korallszirtek között!",startSec:0,endSec:5.5,speakerId:"narrator"},{text:"A víz kristályos csillogása elvakítja az elmédet, s a mélység királynője a hajóroncsok palotájába csalogat.",startSec:5.5,endSec:12.5,speakerId:"narrator"}]}]}],kt=[{id:"map_kalozsziget_01",title:"A Tiltott Szigetcsoport és Korallzátonyok",imageUrl:"https://images.unsplash.com/photo-1524654458049-e36be0721fa2?auto=format&fit=crop&w=1200&q=80",description:"Titkos hajózási térkép mélységvonalakkal és expedíciós jelölőkkel.",anchors:[{id:"anchor_koponya_szikla",xPercent:32.5,yPercent:28,name:"Koponya-szikla Zátony",coordinates:`ÉSz 14°18'20", NYh 75°12'45"`,dangerLevel:"Végzetes Zátony",windDirection:"Északkeleti orkán (8 csomó)",treasureNote:"Három spanyol aranygálya roncsa pihen 20 öl mélyen a zátony lábánál. Az 1684-es flotta zászlóshajója, a San Jeronimo fedélzetén 400 láda ezüsttallér és a királyi pecsétgyűrű merült a habokba. Csak a dagály csúcsán, teljes szélcsendben közelíthető meg kisméretű csónakkal, mert a rejtett éles sziklatüskék másodpercek alatt felhasítják a nehéz tölgyfa törzset."},{id:"anchor_paideia_obol",xPercent:68.2,yPercent:54,name:"Paideia Titkos Öböl",coordinates:`ÉSz 14°25'11", NYh 75°22'05"`,dangerLevel:"Biztonságos Kikötő",windDirection:"Csendes partmenti szellő (2 csomó)",treasureNote:"Természetes védett öböl mély kristálytiszta vízzel. A parttól pontosan száz lépésre, a trópusi fák árnyékában emelkedik az ősi Paideia márványszentély. Az oltárba vésett rúnák szerint a szentély alatt kiterjedt katakombarendszer húzódik, mely a sziget belső vulkáni kamráiba és a kristálybányákhoz vezet."},{id:"anchor_orveny",xPercent:50,yPercent:78.5,name:"Kék Rezonancia Örvény",coordinates:`ÉSz 14°09'55", NYh 75°18'30"`,dangerLevel:"Rejtélyes Örvény",windDirection:"Kiszámíthatatlan forgószél",treasureNote:"Mágneses és téridő-anomália övezte mélytengeri kráter. Az iránytűk vad pörgésbe kezdenek a tengerfenéken rejtőző gigantikus LETkristály-ágy rezonanciája miatt. A feljegyzések szerint az örvény középpontjában egy elsüllyedt ősi torony csúcsa látható a mélyben, ahol a fényhajlító prizmák még ma is működnek."}]},{id:"map_vulkansziget_02",title:"A Tűzfok és a Fekete Zátonyok Archipelagója",imageUrl:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",description:"Vulkáni hamufelhők alatt rejtőző sziklaszirtek és kalóz rejtekhelyek térképe.",anchors:[{id:"anchor_tuzfok",xPercent:44,yPercent:35,name:"Obszidián Krátertó",coordinates:`ÉSz 15°02'18", NYh 74°48'10"`,dangerLevel:"Magas Hőmérséklet",windDirection:"Kénes északi szél",treasureNote:"Az alvó vulkán kráterében forró ásványi források fakadnak. A kráterfalak mentén ősi obszidián pengék és rituális ékszerek maradtak fenn a pre-arkán korból."},{id:"anchor_fekete_fok",xPercent:72,yPercent:62,name:"Fekete Zátonyok Barlangja",coordinates:`ÉSz 14°55'40", NYh 74°35'22"`,dangerLevel:"Kalózlesállás",windDirection:"Erős délnyugati hullámverés",treasureNote:"Csak apálykor szárazon maradó tengeri barlangrendszer. A csempészek évtizedek óta itt rejtik el a rumos hordókat és a fegyverkészleteket."}]}],Ng={"😤":{emoji:"😤",label:"Dühös / Csettintő",styleGuide:"Dühösen, pattogósan, elfojtott indulattal, a mondat végén éles csettintéssel.",contextNote:"Feszült parancsnoki vagy számonkérő kiszólás, szúrós tekintettel."},"🤫":{emoji:"🤫",label:"Suttogó / Titokzatos",styleGuide:"Halkan, bizalmas suttogással, közel a mikrofonhoz, lassított tempóban.",contextNote:"Titkos összeesküvés, éjszakai őrség vagy tiltott kincses hír átadása."},"😂":{emoji:"😂",label:"Hahotázó / Gúnyos",styleGuide:"Rekedtes kalóz-nevetéssel átszőve, kajánul és fölényesen.",contextNote:"Kocsmai ugratás, győzelmi mámor vagy az ellenség kinevetése."},"⚡":{emoji:"⚡",label:"Sürgető / Vészhelyzeti",styleGuide:"Gyors tempóban, emelt hangerővel, feszült lélegzetvétellel, riadót fújva.",contextNote:"Vihar közeledte, zátonyra futás veszélye vagy csata kezdete a fedélzeten."},"🌊":{emoji:"🌊",label:"Mesélő / Hullámzó",styleGuide:"Lágyan ívelő, dallamos, epikus mesélő hanglejtéssel, tengeri hullámzást idézve.",contextNote:"Távoli szigetek, ősi legendák és tengeri horizontok leírásakor."},"🤔":{emoji:"🤔",label:"Töprengő / Gyanakvó",styleGuide:"Meg-megállva, a szavakat ízlelgetve, kérdő-kutató hangsúllyal.",contextNote:"Rejtvényfejtés, gyanús nyomok vizsgálata vagy térkép-elemzés közben."},"😨":{emoji:"😨",label:"Rémült / Remegő",styleGuide:"Elcsukló, remegő hangon, kapkodó levegővétellel, babonás félelemmel.",contextNote:"Kísértethajó, mélytengeri szörny vagy halálos csapda felbukkanásakor."},"👑":{emoji:"👑",label:"Ünnepélyes / Kánoni",styleGuide:"Mély, zengő, méltóságteljes hanglejtéssel, kimért szünetekkel.",contextNote:"Királyi dekrétum, ősi eskü, vagy Abrigó kánoni törvényeinek kihirdetése."},"😢":{emoji:"😢",label:"Elérzékenyült /Bánatos",styleGuide:"Lassú, fátyolos, érzelmes hangon, sóhajjal a mondat végén.",contextNote:"Elveszett bajtársak, elsüllyedt hajó vagy búcsúzás pillanata."},"🔥":{emoji:"🔥",label:"Lelkesítő / Harci",styleGuide:"Tüzesen, harsányan, a legénységet tüzelő szónoki lendülettel!",contextNote:"Csatába hívó beszéd, roham indítása vagy eskü a zsákmányra."},"🎶":{emoji:"🎶",label:"Dúdoló /Bordal",styleGuide:"Ritmikus, éneklő-kántáló tengerész (shanty) hanglejtéssel.",contextNote:"Kötélhúzás, vasmacska felvonása vagy kocsmai mulatozás közben."},"⚓":{emoji:"⚓",label:"Parancsnoki /Határozott",styleGuide:"Kemény, ellentmondást nem tűrő, tiszta kapitányi vezényszóként.",contextNote:"Kormányosnak vagy vitorlamesternek adott közvetlen utasítás."}},ui={galley:{emoji:"⛵",label:"Kalózgálya / Vitorlás"},steamer:{emoji:"🚢",label:"Páncélos Gőzhajó"},walking:{emoji:"🥾",label:"Gyalogszer / Karaván"},horse_wagon:{emoji:"🐎",label:"Lovas Szekér / Hintó"},bicycle:{emoji:"🚲",label:"Mechanikus Velocipéd"},steam_train:{emoji:"🚂",label:"Gőzmozdony"},airship:{emoji:"🎈",label:"Kristály-Léghajó"},antigrav_speeder:{emoji:"🛸",label:"Antigrav Sikló"}};function hs(i){if(!i)return"";let e=i;for(const[t,n]of Object.entries(Ng))if(e.includes(t)){const r=n.label.replace(/"/g,"&quot;"),s=n.styleGuide.replace(/"/g,"&quot;"),a=n.contextNote.replace(/"/g,"&quot;"),o=`<span class="kryst-reader-intonation-badge" tabindex="0">${t}<span class="kryst-reader-intonation-bubble"><strong>${t} ${r}</strong><span class="bubble-row"><em>🎬 Rendezői instrukció:</em> ${s}</span><span class="bubble-row"><em>💡 Tipp:</em> ${a}</span></span></span>`;e=e.split(t).join(o)}return e}function Nc(i,e){const t=new Uint8Array(i);if(t.length<8||t[0]!==137||t[1]!==80||t[2]!==78||t[3]!==71)return null;const n=new DataView(i),r=new TextDecoder("utf-8"),s=new TextDecoder("iso-8859-1");let a=8;for(;a+8<=t.length;){const o=n.getUint32(a,!1),c=String.fromCharCode(t[a+4],t[a+5],t[a+6],t[a+7]),l=a+8,d=l+o;if(d>t.length)break;if(c==="iTXt"){const h=t.subarray(l,d),u=h.indexOf(0);if(u>0&&s.decode(h.subarray(0,u))==="KrystMapDataset"){let g=u+3;for(;g<h.length&&h[g]!==0;)g++;for(g++;g<h.length&&h[g]!==0;)g++;g++;const v=r.decode(h.subarray(g));try{const p=JSON.parse(v);return e&&(p.imageUrl=e),p}catch{}}}else if(c==="tEXt"){const h=t.subarray(l,d),u=h.indexOf(0);if(u>0&&s.decode(h.subarray(0,u))==="KrystMapDatasetBase64"){const g=s.decode(h.subarray(u+1));try{const v=atob(g),p=new Uint8Array(v.length);for(let y=0;y<v.length;y++)p[y]=v.charCodeAt(y);const m=JSON.parse(r.decode(p));return e&&(m.imageUrl=e),m}catch{}}}if(c==="IEND")break;a=d+4}return null}function Ps(i){var o,c,l,d;const e=[],t=i,n=[`🌊 ${i.title} — ${i.description||"Kartográfiai és narratív térképkönyv."}`];i.anchors.forEach((h,u)=>{var g;const f=((g=h.narrativeHook)==null?void 0:g.entryNarrativeText)||h.treasureNote||"";n.push(`⚓ ${u+1}. Állomás: ${h.name} (${h.coordinates||`${Math.round(h.xPercent)}%, ${Math.round(h.yPercent)}%`}) — Veszély: ${h.dangerLevel}. ${f}`)}),e.push({id:`${i.id}_chap_anchors`,index:0,title:"1. Gráf Horgonyok & Helyszínek",paragraphs:n,tokens:n.map((h,u)=>({text:h,startSec:u*5,endSec:(u+1)*5,speakerId:"narrator"}))});const r=[],s=((c=(o=t.narrativeLayer)==null?void 0:o.travelogue)==null?void 0:c.stages)||[];Array.isArray(s)&&s.length>0&&s.forEach((h,u)=>{const f=i.anchors.find(m=>m.id===h.fromAnchorId),g=i.anchors.find(m=>m.id===h.toAnchorId),v=ui[h.vehicle||"galley"]||ui.galley,p=Array.isArray(h.directorSignposts)?h.directorSignposts.map(m=>m.summaryPrompt||m.title).join(" "):"";r.push(`${v.emoji} ${u+1}. Útszakasz: ${(f==null?void 0:f.name)||h.fromAnchorId} → ${(g==null?void 0:g.name)||h.toAnchorId} (${v.label}). ${p}`)});const a=((d=(l=i.narrativeLayer)==null?void 0:l.decisionGraph)==null?void 0:d.edges)||[];return a.length>0&&a.forEach(h=>{const u=i.anchors.find(g=>g.id===h.fromAnchorId),f=i.anchors.find(g=>g.id===h.toAnchorId);r.push(`⚡ Elágazás (${(u==null?void 0:u.name)||h.fromAnchorId} → ${(f==null?void 0:f.name)||h.toAnchorId}): «${h.choiceLabel}» — ${h.narrativeIntro||""}`)}),r.length>0&&e.push({id:`${i.id}_chap_routes`,index:1,title:"2. Expedíciós Útvonalak & Döntési Gráf",paragraphs:r,tokens:r.map((h,u)=>({text:h,startSec:u*5,endSec:(u+1)*5,speakerId:"zozo"}))}),{id:`mapbook_${i.id}`,title:`🗺️ ${i.title} (Mapbook)`,author:t.ownerPirateName||"Kryst Kartográfia",type:"crystal_book",chapters:e,hasMultiVoiceMaster:!0,defaultNarratorVoice:"ferenc"}}function Ao(i){var n,r,s,a,o,c;const e=(i==null?void 0:i.bookScript)||(i==null?void 0:i.script)||((n=i==null?void 0:i.packageData)==null?void 0:n.bookScript)||((r=i==null?void 0:i.packageData)==null?void 0:r.script)||i;if(!e||!Array.isArray(e.chapters))return null;const t=e.chapters.map((l,d)=>{const h=Array.isArray(l.cues)&&l.cues.length>0?l.cues:Array.isArray(l.items)?l.items:[];let u=[],f=[];if(h.length>0){let g=0;h.forEach(v=>{var M,P,w;const p=String(v.text||"").trim();if(!p)return;const m=String(v.intonationEmoji||"").trim(),y=m&&!p.includes(m)?`${m} ${p}`:p,A=typeof v.audioDurationMs=="number"&&v.audioDurationMs>0?v.audioDurationMs/1e3:Math.max(2.5,Math.min(18,y.split(/\s+/).length*.45));u.push(y),f.push({text:y,startSec:Number(g.toFixed(2)),endSec:Number((g+A).toFixed(2)),speakerId:v.speakerId||v.character||"narrator",visualPrompt:v.contextNote||v.styleGuide||((M=v.scenePrompt3D)==null?void 0:M.environmentPreset)||void 0,threeDAnchor:((P=v.scene3d)==null?void 0:P.modelRef)||((w=v.scenePrompt3D)==null?void 0:w.actorModel)||void 0}),g+=A})}else if(Array.isArray(l.paragraphs)&&l.paragraphs.length>0)u=l.paragraphs.map(g=>String(g||"").trim()).filter(g=>g.length>0),f=u.map((g,v)=>({text:g,startSec:v*4,endSec:(v+1)*4,speakerId:"narrator"}));else if(typeof l.xhtmlContent=="string"&&l.xhtmlContent.trim()){const v=new DOMParser().parseFromString(l.xhtmlContent,"text/html");v.querySelectorAll(".kryst-watermark").forEach(p=>p.remove()),u=Array.from(v.body.querySelectorAll("h1,h2,h3,p,blockquote,li")).map(p=>(p.textContent||"").replace(/\s+/g," ").trim()).filter(p=>p.length>0),f=u.map((p,m)=>({text:p,startSec:m*4,endSec:(m+1)*4,speakerId:"narrator"}))}return u.length===0&&(u=[l.title||`${d+1}. Fejezet`]),{id:l.id||l.chapterId||`chap_${d+1}`,index:d,title:l.title||`${d+1}. Fejezet`,paragraphs:u,tokens:f}});return{id:((s=e.metadata)==null?void 0:s.bookId)||`studio_book_${Date.now()}`,title:((a=e.metadata)==null?void 0:a.title)||"Stúdió Kristálykönyv",author:((o=e.metadata)==null?void 0:o.author)||"LET.kryst Stúdió",type:"crystal_book",coverUrl:((c=e.metadata)==null?void 0:c.coverImageUrl)||(i==null?void 0:i.coverImageUrl)||void 0,chapters:t,hasMultiVoiceMaster:!0,defaultNarratorVoice:"ferenc"}}async function Fg(i){const e=new Uint8Array(i.byteLength);e.set(i);const t=globalThis.DecompressionStream;if(typeof t>"u")throw new Error("A böngésző nem támogatja a beépített DEFLATE tömörítés-kicsomagolást (DecompressionStream).");const n=new t("deflate-raw"),r=n.writable.getWriter(),s=new Response(n.readable).arrayBuffer();await r.write(e),await r.close();const a=await s;return new Uint8Array(a)}async function Og(i){const e=new Uint8Array(i),t=new DataView(i),n=new TextDecoder("utf-8");let r=-1;const s=Math.max(0,e.length-65557);for(let d=e.length-22;d>=s;d--)if(t.getUint32(d,!0)===101010256){r=d;break}if(r===-1)throw new Error("Érvénytelen .kryst / ZIP archívum (hiányzó End-of-Central-Directory).");const a=t.getUint16(r+10,!0),o=t.getUint32(r+16,!0),c=new Map;let l=o;for(let d=0;d<a&&l+46<=e.length&&t.getUint32(l,!0)===33639248;d++){const h=t.getUint16(l+10,!0),u=t.getUint32(l+20,!0),f=t.getUint16(l+28,!0),g=t.getUint16(l+30,!0),v=t.getUint16(l+32,!0),p=t.getUint32(l+42,!0),m=n.decode(e.subarray(l+46,l+46+f)).replace(/\\/g,"/").replace(/^\/+/,"");if(l+=46+f+g+v,!m||m.endsWith("/")||p+30>e.length||t.getUint32(p,!0)!==67324752)continue;const y=t.getUint16(p+26,!0),A=t.getUint16(p+28,!0),M=p+30+y+A,P=Math.min(e.length,M+u),w=e.subarray(M,P);h===0?c.set(m,w.slice()):h===8&&c.set(m,await Fg(w))}return c}function Ll(i,e){let t="";for(let r=0;r<i.length;r+=8192)t+=String.fromCharCode.apply(null,Array.from(i.subarray(r,r+8192)));return`data:${e};base64,${btoa(t)}`}function Il(i,e){const t=decodeURIComponent(String(e||"").split("#")[0].split("?")[0]).replace(/^\/+/,"");if(!i)return t;const n=i.split("/").filter(Boolean);for(const r of t.split("/"))!r||r==="."||(r===".."?n.pop():n.push(r));return n.join("/")}async function Bg(i){var f,g,v,p,m,y,A,M,P,w;const e=await i.arrayBuffer(),t=await Og(e),n=new TextDecoder("utf-8"),r=_=>{const E=t.get(_);return E?n.decode(E):null};let s="";for(const[_,E]of t.entries()){const k=_.toLowerCase();if(/^(oebps\/images\/cover\.|oebps\/cover\.|cover\.)(png|jpe?g|webp|gif)$/i.test(k)){const L=k.endsWith(".png")?"image/png":k.endsWith(".webp")?"image/webp":k.endsWith(".gif")?"image/gif":"image/jpeg";s=Ll(E,L);break}}const a=r("META-INF/kryst_manifest.json");if(a)try{const _=JSON.parse(a),E=_.bookScript?Ao(_.bookScript):null;if(E)return s&&!E.coverUrl&&(E.coverUrl=s),Array.isArray((f=_.bookScript)==null?void 0:f.chapters)&&E.chapters.forEach((k,L)=>{var W;if(k.audioUrl)return;const U=((W=_.bookScript.chapters[L])==null?void 0:W.cues)||[];for(const ee of U){const C=t.get(`OEBPS/audio/${ee.id}.wav`),H=C?null:t.get(`OEBPS/audio/${ee.id}.mp3`),Y=C||H;if(Y){const O=new Uint8Array(Y.byteLength);O.set(Y),k.audioUrl=URL.createObjectURL(new Blob([O],{type:C?"audio/wav":"audio/mpeg"}));break}}}),{book:E,map:_.mapDataset||void 0,sourceLabel:`.kryst Konténer (${E.title})`}}catch(_){console.warn("[unpackKrystZipContainer] Manifest parse warn:",_)}const o=new DOMParser;let c=i.name.replace(/\.(kryst|epub)$/i,""),l="Ismeretlen Szerző";const d=[],h=r("META-INF/container.xml");if(h)try{const E=(g=o.parseFromString(h,"application/xml").querySelector("rootfile"))==null?void 0:g.getAttribute("full-path");if(E){const k=r(E);if(k){const L=o.parseFromString(k,"application/xml"),U=E.includes("/")?E.slice(0,E.lastIndexOf("/")):"",W=((p=(v=L.getElementsByTagNameNS("*","title")[0])==null?void 0:v.textContent)==null?void 0:p.trim())||((y=(m=L.querySelector("title"))==null?void 0:m.textContent)==null?void 0:y.trim()),ee=((M=(A=L.getElementsByTagNameNS("*","creator")[0])==null?void 0:A.textContent)==null?void 0:M.trim())||((w=(P=L.querySelector("creator"))==null?void 0:P.textContent)==null?void 0:w.trim());W&&(c=W),ee&&(l=ee);const C=new Map;if(L.querySelectorAll("manifest > item").forEach(H=>{const Y=H.getAttribute("id")||"",O=H.getAttribute("href")||"",j=H.getAttribute("media-type")||"",V=H.getAttribute("properties")||"";Y&&O&&C.set(Y,{href:O,mediaType:j,props:V})}),!s){for(const H of C.values())if(H.props.includes("cover-image")||/cover/i.test(H.href)){const Y=Il(U,H.href),O=t.get(Y);if(O&&H.mediaType.startsWith("image/")){s=Ll(O,H.mediaType);break}}}L.querySelectorAll("spine > itemref").forEach(H=>{const Y=H.getAttribute("idref")||"",O=C.get(Y);if(!O||O.props.split(/\s+/).includes("nav"))return;const j=Il(U,O.href);t.has(j)&&d.push(j)})}}}catch{}d.length===0&&Array.from(t.keys()).filter(_=>/\.(xhtml|html|htm)$/i.test(_)&&!/(nav|toc)\.(xhtml|html)$/i.test(_)).sort().forEach(_=>d.push(_));const u=[];if(d.forEach(_=>{var H,Y;const E=r(_);if(!E)return;const k=o.parseFromString(E,"text/html");k.querySelectorAll(".kryst-watermark, script, style").forEach(O=>O.remove());const L=(Y=(H=k.querySelector("h1, h2"))==null?void 0:H.textContent)==null?void 0:Y.replace(/\s+/g," ").trim(),U=Array.from(k.body.querySelectorAll("h1,h2,h3,p,blockquote,li")).map(O=>(O.textContent||"").replace(/\s+/g," ").trim()).filter(O=>O.length>0);if(U.length===0)return;const W=u.length;let ee=0;const C=U.map(O=>{const j=Math.max(2.5,Math.min(18,O.split(/\s+/).length*.45)),V={text:O,startSec:Number(ee.toFixed(2)),endSec:Number((ee+j).toFixed(2)),speakerId:"narrator"};return ee+=j,V});u.push({id:`chap_${String(W+1).padStart(2,"0")}`,index:W,title:L||`${W+1}. Fejezet`,paragraphs:U,tokens:C})}),u.length===0)throw new Error("A .kryst / .epub archívumban nem található olvasható fejezet.");return{book:{id:`kryst_pkg_${Date.now()}`,title:c,author:l,type:"crystal_book",coverUrl:s||void 0,chapters:u,hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc"},sourceLabel:`ePub / .kryst Könyv (${c})`}}async function zg(i){if(i.name.toLowerCase().endsWith(".png")){const o=await i.arrayBuffer(),c=await new Promise(d=>{const h=new FileReader;h.onload=()=>d(String(h.result||"")),h.readAsDataURL(i)}),l=Nc(o,c);if(l)return{map:l,book:Ps(l),sourceLabel:`Hibrid PNG Térkép (${i.name})`};throw new Error("A PNG fájl nem tartalmaz beágyazott KrystMapDataset JSON metaadatot.")}const t=new Uint8Array(await i.slice(0,4).arrayBuffer());if(t.length>=4&&t[0]===80&&t[1]===75&&t[2]===3&&t[3]===4)return await Bg(i);const n=await i.text(),r=JSON.parse(n),s=r.packageData||r;if(s.dataset||Array.isArray(s.anchors)){const o=s.dataset||s;return s.cleanPngDataUrl&&!o.imageUrl&&(o.imageUrl=s.cleanPngDataUrl),{map:o,book:Ps(o),sourceLabel:`Kryst Térkép (${o.title||i.name})`}}const a=Ao(s);if(a)return{book:a,map:s.mapDataset||void 0,sourceLabel:`Kristálykönyv (${a.title})`};if(Array.isArray(s.chapters))return{book:s,sourceLabel:`Könyv (${s.title||i.name})`};throw new Error("Nem felismerhető Kryst ökoszisztéma fájlformátum.")}async function Hg(){var s;const i=[],e=[],t=new Set,n=new Set;let r;try{const a=localStorage.getItem("kryst_abrigo_master_override_v1");if(a){const o=JSON.parse(a),c=(o==null?void 0:o.dataset)||o;c&&Array.isArray(c.anchors)&&(o.thumbnailDataUrl&&!c.imageUrl&&(c.imageUrl=o.thumbnailDataUrl),r=c)}}catch{}try{const a=localStorage.getItem("kryst_monk_virtual_disk_maps_v1");if(a){const o=JSON.parse(a);if(Array.isArray(o))for(const c of o){const l=c.dataset||c;l&&Array.isArray(l.anchors)&&(c.cleanPngDataUrl&&(l.imageUrl=c.cleanPngDataUrl),t.has(l.id)||(t.add(l.id),i.push(l)))}}}catch{}try{if("storage"in navigator&&typeof navigator.storage.getDirectory=="function"){const c=await(await(await navigator.storage.getDirectory()).getDirectoryHandle("kryst_monk_disk",{create:!1})).getDirectoryHandle("maps",{create:!1});for await(const[,l]of c.entries())if(l.kind==="file"){const d=await l.getFile(),h=JSON.parse(await d.text()),u=h.dataset||h;u&&Array.isArray(u.anchors)&&!t.has(u.id)&&(h.cleanPngDataUrl&&(u.imageUrl=h.cleanPngDataUrl),t.add(u.id),i.push(u))}}}catch{}try{const a=await fetch("http://localhost:3000/api/monk-disk/list");if(a.ok){const o=await a.json();if(Array.isArray(o.items))for(const c of o.items)try{const l=await fetch(`http://localhost:3000/api/monk-disk/read/${c.category}/${encodeURIComponent(c.filename)}`);if(l.ok){const d=await l.json(),h=((s=d.data)==null?void 0:s.packageData)||d.data;if(c.category==="maps"||h!=null&&h.dataset||Array.isArray(h==null?void 0:h.anchors)){const u=h.dataset||h;h.cleanPngDataUrl&&(u.imageUrl=h.cleanPngDataUrl),u&&Array.isArray(u.anchors)&&!t.has(u.id)&&(t.add(u.id),i.push(u))}else{const u=Ao(h);u&&!n.has(u.id)&&(n.add(u.id),e.push(u))}}}catch{}}}catch{}return{maps:i,books:e,abrigoOverride:r}}function Dl(i){var s,a,o,c,l,d,h,u;const e=[],t=i,n=new Map;i.anchors.forEach(f=>n.set(f.id,f));const r=(a=(s=t.narrativeLayer)==null?void 0:s.travelogue)==null?void 0:a.stages;if(Array.isArray(r)&&r.length>0&&r.forEach((f,g)=>{var P,w;const v=n.get(f.fromAnchorId)||i.anchors[g],p=n.get(f.toAnchorId)||i.anchors[g+1];if(!v||!p)return;const m=f.vehicle||((P=i.expeditionState)==null?void 0:P.vehicle)||"galley",y=ui[m]||ui.galley,A=Array.isArray(f.directorSignposts)?f.directorSignposts[0]:null,M=f.routeAnimation||{};e.push({stageId:f.stageId||`stage_${g+1}`,stageNumber:g+1,fromAnchor:v,toAnchor:p,vehicle:m,vehicleEmoji:y.emoji,vehicleLabel:y.label,durationSec:Number(M.durationSec||5),bgMusicCue:M.bgMusicCue||(A==null?void 0:A.bgMusicCue)||"ocean_calm_voyage",sfxCue:M.sfxCue||(A==null?void 0:A.sfxCue)||"compass_click",cutEffect:M.cutEffect||"compass_wipe",narrationText:M.narrationText||(A==null?void 0:A.summaryPrompt)||((w=p.narrativeHook)==null?void 0:w.entryNarrativeText)||p.treasureNote||`Utazás ${v.name} kikötőjéből ${p.name} felé.`,speaker:(A==null?void 0:A.ttsVoicePersona)||"Narrátor"})}),e.length===0&&Array.isArray((c=(o=i.narrativeLayer)==null?void 0:o.travelogue)==null?void 0:c.waypointSequence)){const f=i.narrativeLayer.travelogue.waypointSequence;for(let g=0;g<f.length-1;g++){const v=n.get(f[g]),p=n.get(f[g+1]);if(!v||!p)continue;const m=((l=i.expeditionState)==null?void 0:l.vehicle)||"galley",y=ui[m]||ui.galley;e.push({stageId:`wp_stage_${g+1}`,stageNumber:g+1,fromAnchor:v,toAnchor:p,vehicle:m,vehicleEmoji:y.emoji,vehicleLabel:y.label,durationSec:5,bgMusicCue:"ocean_calm_voyage",sfxCue:"compass_click",cutEffect:"compass_wipe",narrationText:((d=p.narrativeHook)==null?void 0:d.entryNarrativeText)||p.treasureNote||`Hajózás ${v.name} állomásról ${p.name} irányába.`,speaker:"Narrátor"})}}if(e.length===0&&i.anchors.length>=2)for(let f=0;f<i.anchors.length-1;f++){const g=i.anchors[f],v=i.anchors[f+1],p=((h=i.expeditionState)==null?void 0:h.vehicle)||"galley",m=ui[p]||ui.galley;e.push({stageId:`auto_stage_${f+1}`,stageNumber:f+1,fromAnchor:g,toAnchor:v,vehicle:p,vehicleEmoji:m.emoji,vehicleLabel:m.label,durationSec:5,bgMusicCue:"ocean_calm_voyage",sfxCue:"compass_click",cutEffect:"compass_wipe",narrationText:((u=v.narrativeHook)==null?void 0:u.entryNarrativeText)||v.treasureNote||`Utazás ${g.name} pontból ${v.name} felé.`,speaker:"Narrátor"})}return e}function Ul(i){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e,n=t.createOscillator(),r=t.createGain(),s=t.currentTime;i.includes("bell")||i.includes("gong")?(n.type="sine",n.frequency.setValueAtTime(528,s),n.frequency.exponentialRampToValueAtTime(264,s+.65)):i.includes("cannon")||i.includes("thunder")?(n.type="sawtooth",n.frequency.setValueAtTime(110,s),n.frequency.exponentialRampToValueAtTime(38,s+.55)):(n.type="triangle",n.frequency.setValueAtTime(660,s),n.frequency.exponentialRampToValueAtTime(880,s+.25)),r.gain.setValueAtTime(.08,s),r.gain.exponentialRampToValueAtTime(.001,s+.65),n.connect(r),r.connect(t.destination),n.start(s),n.stop(s+.66)}catch{}}document.addEventListener("DOMContentLoaded",()=>{const i=new hd,e=document.getElementById("reader-chassis"),t=document.getElementById("view-browser"),n=document.getElementById("view-text"),r=document.getElementById("view-dream-stage"),s=document.getElementById("view-map"),a=document.getElementById("text-tokens-container"),o=document.getElementById("reader-lens-container"),c=document.getElementById("reader-coords-display");let l="",d=null,h=!1;const u=document.getElementById("btn-open-bookmarks"),f=document.getElementById("bookmark-modal-overlay"),g=document.getElementById("bookmark-search-input"),v=document.getElementById("bookmark-cards-scroll"),p=document.getElementById("btn-create-bookmark"),m=document.getElementById("btn-open-chapters"),y=document.getElementById("chapter-modal-overlay"),A=document.getElementById("chapter-cards-scroll"),M=document.getElementById("map-modal-overlay"),P=document.getElementById("map-cards-scroll"),w=document.getElementById("browser-search-input"),_=document.getElementById("btn-clear-browser-search"),E=document.querySelectorAll(".browser-filter-chip"),k=document.getElementById("browser-stats-text"),L=document.getElementById("browser-books-section"),U=document.getElementById("browser-maps-section"),W=document.getElementById("browser-empty-state"),ee=document.getElementById("btn-reset-browser-filters");let C="",H="all";const Y=document.getElementById("btn-font-decrease"),O=document.getElementById("btn-font-increase"),j=document.getElementById("btn-basis-back"),V=document.getElementById("btn-media-pause-play"),Q=document.getElementById("icon-pause-play"),X=document.getElementById("btn-thumb-prev"),me=document.getElementById("btn-thumb-next"),qe=document.getElementById("slider-bgm"),le=document.getElementById("slider-voice"),Te=document.getElementById("slider-speed"),ze=document.getElementById("label-bgm-val"),Ke=document.getElementById("label-voice-val"),Pe=document.getElementById("label-speed-val"),je=document.getElementById("map-image-wrapper"),dt=document.getElementById("map-target-image"),re=document.getElementById("map-footer-dock"),Ge=document.getElementById("map-footer-title"),Ze=document.getElementById("map-footer-danger"),Ye=document.getElementById("map-footer-text"),bt=document.getElementById("map-footer-action-row"),Tt=document.getElementById("btn-poi-more"),gt=document.getElementById("map-parchment-overlay"),_t=document.getElementById("parchment-scroll-area"),Ft=document.getElementById("parchment-title"),St=document.getElementById("parchment-meta"),It=document.getElementById("parchment-text-content");let Mt=null,Lt=null,F=!1,tn=1,Et=0,Ct=1,Le=1,Ot=!1;const Fe=document.getElementById("chapter-media-lightbox"),Qe=document.getElementById("chapter-media-lightbox-title"),R=document.getElementById("btn-close-media-lightbox"),x=document.getElementById("chapter-media-active-img"),$=document.getElementById("chapter-media-thumbs");let he=[];const ce=document.getElementById("library-hydration-overlay"),Se=document.getElementById("library-hydration-spinner"),Ce=document.getElementById("library-hydration-title"),se=document.getElementById("library-hydration-desc"),ae=document.getElementById("btn-hydration-fallback-legacy"),Ee=document.getElementById("btn-hydration-cancel");let I=null,oe=null,ne=null,_e=null,ye=!1;Ut.forEach(b=>{!b.isUserOwned&&!b.sourceKind&&(b.sourceKind="demo")}),kt.forEach(b=>{!b.isUserOwned&&!b.status&&(b.status="demo")});const Me=new kg(r);Me.init(),i.setDreamStage(Me);function Xe(b,T){return!T||b.title.toLowerCase().includes(T)||b.author.toLowerCase().includes(T)?!0:b.chapters.some(q=>q.title.toLowerCase().includes(T)||q.paragraphs.some(B=>B.toLowerCase().includes(T))||q.tokens.some(B=>B.text.toLowerCase().includes(T)))}function it(b,T){return!T||b.title.toLowerCase().includes(T)||b.description.toLowerCase().includes(T)?!0:b.anchors.some(q=>q.name.toLowerCase().includes(T)||q.treasureNote.toLowerCase().includes(T)||q.coordinates.toLowerCase().includes(T)||q.dangerLevel.toLowerCase().includes(T))}function ve(){w&&(w.value=""),C="",H="all",_&&(_.style.display="none"),He("","all"),w&&w.focus()}function He(b=C,T=H){C=b,H=T;const q=b.trim().toLowerCase();_&&(_.style.display=q.length>0?"block":"none"),E&&E.length>0&&E.forEach(ie=>{ie.classList.toggle("active",ie.getAttribute("data-category")===T)});const B=document.getElementById("browser-books-list");B.innerHTML="";const ue=T==="all"||T==="crystal_book"||T==="copy"||T==="scroll"||T==="log"?Ut.filter(ie=>T==="crystal_book"&&ie.type!=="crystal_book"||T==="copy"&&ie.type!=="copy"&&ie.sourceKind!=="copy"||T==="scroll"&&(ie.type!=="scroll"||ie.sourceKind==="log")||T==="log"&&ie.sourceKind!=="log"?!1:Xe(ie,q)):[];ue.forEach(ie=>{var $t,lt;const D=document.createElement("div");D.className="bookmark-card",D.style.cursor=ie.inPlay?"not-allowed":"pointer";const xe=ie.type==="crystal_book",pe=xe&&!!ie.hasMultiVoiceMaster;let fe=xe?'<span class="browser-type-badge" style="color: var(--color-gold-glow);">💎 Kristálykönyv</span>':'<span class="browser-type-badge" style="color: #94a3b8;">📜 Tekercs</span>';ie.sourceKind==="book"?fe='<span class="browser-type-badge" style="color: var(--color-gold-glow);">💎 Saját Priori Könyv</span>':ie.sourceKind==="copy"?fe='<span class="browser-type-badge" style="color: #60a5fa;">📘 Saját Másolat</span>':ie.sourceKind==="scroll"?fe='<span class="browser-type-badge" style="color: #cbd5e1;">📜 Saját Tekercs</span>':ie.sourceKind==="log"?fe='<span class="browser-type-badge" style="color: #fbbf24;">📓 Hajónapló</span>':ie.sourceKind==="monastery"&&(fe=`<span class="browser-type-badge" style="color: #c084fc;">🔒 OPFS Kézirat${ie.statusLabel?" · "+ie.statusLabel:""}</span>`);let Ie="";ie.inPlay?Ie='<span class="browser-cache-pill in-play">🎮 Játékban</span>':ie.isUserOwned?Ie=ie.cachedInOpfs||!ie.needsHydration?'<span class="browser-cache-pill opfs-ready">⚡ OPFS Kész</span>':'<span class="browser-cache-pill cloud-fetch">☁️ Felhő → OPFS</span>':ie.sourceKind==="demo"&&(Ie='<span class="browser-cache-pill demo-badge">Minta</span>');const $e=ie.needsHydration?`Szerző: ${ie.author}${ie.chapterLabel?" · "+ie.chapterLabel:""} · Kattints a betöltéshez`:`Szerző: ${ie.author} · ${ie.chapters.length} fejezet`,Ne=ie.sourceKind==="demo"||kt.some(on=>{var Gt;return((Gt=on.canonicalWorldGate)==null?void 0:Gt.associatedKrystBookId)===ie.id||`mapbook_${on.id}`===ie.id}),ot=ie.inPlay?'<div class="bookmark-card-actions"><span style="font-size: 0.75rem; color: #fbbf24;">⚠️ Játékban lévő másolat jelenleg nem olvasható.</span></div>':`
          <div class="bookmark-card-actions">
            <button class="card-action-btn" data-action="read" title="1. Szint: eBook (Tiszta kinetikus olvasás)">📖 eBook</button>
            <button class="card-action-btn" data-action="listen" title="2. Szint: Audiobook (Olvasás + Felolvasó Szinkron)">🎧 Audiobook ▾</button>
            ${pe?'<button class="card-action-btn" data-action="dream" title="3. Szint: Multimedia-Book (Karaoke + 3D Álom-Színpad + Többszereplős Stúdió Szinkron)">🎬✨ Multimedia-Book ▾</button>':""}
            ${Ne?'<button class="card-action-btn" data-action="mapbook" title="4. Szint: Mapbook (Kapcsolt Interaktív Térkép & 2D Útvonal)">🗺️⛵ Mapbook</button>':""}
          </div>
        `;if(D.innerHTML=`
        <div class="bookmark-card-title">
          <span>${ie.title}</span>
          <span>${fe}${Ie}</span>
        </div>
        <div class="browser-item-meta">${$e}</div>
        ${ot}
      `,!ie.inPlay){($t=D.querySelector('[data-action="read"]'))==null||$t.addEventListener("click",qn=>{qn.stopPropagation(),Pt(ie,"read")}),(lt=D.querySelector('[data-action="mapbook"]'))==null||lt.addEventListener("click",qn=>{qn.stopPropagation();const vn=kt.find(Qt=>{var Jt;return((Jt=Qt.canonicalWorldGate)==null?void 0:Jt.associatedKrystBookId)===ie.id||`mapbook_${Qt.id}`===ie.id})||kt[0];vn&&Vt(vn,"map")});const on=D.querySelector('[data-action="listen"]');on==null||on.addEventListener("click",qn=>{qn.stopPropagation();const vn=D.querySelector(".scroll-voice-dropdown");if(vn){vn.remove(),on.classList.remove("active-dropdown");return}document.querySelectorAll(".scroll-voice-dropdown, .dream-stage-dropdown").forEach(Jt=>Jt.remove()),document.querySelectorAll('[data-action="listen"].active-dropdown, [data-action="dream"].active-dropdown').forEach(Jt=>Jt.classList.remove("active-dropdown")),on.classList.add("active-dropdown");const Qt=document.createElement("div");Qt.className="scroll-voice-dropdown",Qt.innerHTML=`
            <div class="scroll-voice-dropdown-header">
              <span>🎙️ Válassz magyar felolvasó karaktert:</span>
              <span class="scroll-voice-dropdown-badge">Piper TTS</span>
            </div>
            <div class="scroll-voice-list">
              ${gr.map(Jt=>`
                <button class="scroll-voice-item" data-voice="${Jt.id}">
                  <span class="voice-item-icon">${Jt.icon}</span>
                  <div class="voice-item-details">
                    <div class="voice-item-name">
                      ${Jt.name}
                      <span class="voice-item-role">${Jt.role}</span>
                    </div>
                    <div class="voice-item-desc">${Jt.description}</div>
                  </div>
                </button>
              `).join("")}
            </div>
          `,Qt.querySelectorAll(".scroll-voice-item").forEach(Jt=>{Jt.addEventListener("click",async Fr=>{Fr.stopPropagation();const An=Jt.getAttribute("data-voice")||"ferenc",Fs=gr.find(Oc=>Oc.id===An),Fc=Fs?`${Fs.icon} ${Fs.name}`:An;Qt.innerHTML=`
                <div class="scroll-voice-loading-bar">
                  <span>🎙️ Hang kiválasztva: <strong>${Fc}</strong> · Megnyitás...</span>
                </div>
              `,await Pt(ie,"listen",An),Qt.remove(),on.classList.remove("active-dropdown")})}),D.appendChild(Qt)});const Gt=D.querySelector('[data-action="dream"]');Gt==null||Gt.addEventListener("click",qn=>{var Jt,Fr;qn.stopPropagation();const vn=D.querySelector(".dream-stage-dropdown");if(vn){vn.remove(),Gt.classList.remove("active-dropdown");return}document.querySelectorAll(".scroll-voice-dropdown, .dream-stage-dropdown").forEach(An=>An.remove()),document.querySelectorAll('[data-action="listen"].active-dropdown, [data-action="dream"].active-dropdown').forEach(An=>An.classList.remove("active-dropdown")),Gt.classList.add("active-dropdown");const Qt=document.createElement("div");Qt.className="dream-stage-dropdown",Qt.innerHTML=`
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
          `,(Jt=Qt.querySelector('[data-dream-choice="studio_read"]'))==null||Jt.addEventListener("click",An=>{An.stopPropagation(),Qt.remove(),Gt.classList.remove("active-dropdown"),Pt(ie,"dream",void 0,"studio_read")}),(Fr=Qt.querySelector('[data-dream-choice="stage_3d"]'))==null||Fr.addEventListener("click",An=>{An.stopPropagation(),Qt.remove(),Gt.classList.remove("active-dropdown"),Pt(ie,"dream",void 0,"stage_3d")}),D.appendChild(Qt)}),D.addEventListener("click",qn=>{const vn=qn.target;vn.closest(".card-action-btn")||vn.closest(".scroll-voice-dropdown")||vn.closest(".dream-stage-dropdown")||Pt(ie,"read")})}B.appendChild(D)}),L&&(L.style.display=ue.length>0?"block":"none");const z=document.getElementById("browser-maps-list");z.innerHTML="";const de=T==="all"||T==="map"?kt.filter(ie=>it(ie,q)):[];de.forEach(ie=>{var $t,lt,on;const D=document.createElement("div");D.className="bookmark-card",D.style.cursor="pointer";const xe=Dl(ie),pe=ie.anchors.length>0||xe.length>0,fe=!!(ie.isUserOwned&&!pe);let Ie="";ie.isUserOwned?Ie=ie.cachedInOpfs||!ie.needsHydration?'<span class="browser-cache-pill opfs-ready">⚡ OPFS Kész</span>':'<span class="browser-cache-pill cloud-fetch">☁️ Felhő → OPFS</span>':ie.status==="demo"&&(Ie='<span class="browser-cache-pill demo-badge">Minta</span>');const $e=ie.isPendingPapat?'<span class="browser-type-badge" style="color: #f87171;">⚜️ Elbírálásra váró térkép</span>':'<span class="browser-type-badge" style="color: var(--color-crystal-blue);">🧭 Hajszáloptika & Mapbook</span>',Ne=ie.needsHydration&&!pe?`${ie.description||"Saját hajózási térkép"} · Kattints a betöltéshez`:`${ie.description} (${ie.anchors.length} horgony · ${xe.length} útszakasz)`,ot=fe?`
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
          <span>${ie.title}</span>
          <span>${$e}${Ie}</span>
        </div>
        <div class="browser-item-meta">${Ne}</div>
        ${ot}
      `,($t=D.querySelector('[data-map-action="mapbook"]'))==null||$t.addEventListener("click",Gt=>{Gt.stopPropagation(),Vt(ie,"map")}),(lt=D.querySelector('[data-map-action="ebook"]'))==null||lt.addEventListener("click",Gt=>{Gt.stopPropagation(),Vt(ie,"ebook")}),(on=D.querySelector('[data-map-action="audiobook"]'))==null||on.addEventListener("click",Gt=>{Gt.stopPropagation(),Vt(ie,"audiobook")}),D.addEventListener("click",Gt=>{Gt.target.closest(".card-action-btn")||Vt(ie,"map")}),z.appendChild(D)}),U&&(U.style.display=de.length>0?"block":"none");const We=ue.length+de.length;if(We===0)W&&(W.style.display="flex"),k&&(k.textContent="0 találat az Adattárban");else if(W&&(W.style.display="none"),k){const ie=[];ue.length>0&&ie.push(`${ue.length} írás (könyv / másolat / tekercs / napló)`),de.length>0&&ie.push(`${de.length} térkép`);const D=ye?"💎 Saját LETkristály Adattár: ":"Találatok: ";k.textContent=`${D}${We} tétel (${ie.join(" · ")})`}}function nt(){w&&(w.addEventListener("input",()=>{He(w.value,H)}),w.addEventListener("keydown",b=>{b.key==="Escape"&&(b.preventDefault(),ve())})),_&&_.addEventListener("click",b=>{b.stopPropagation(),w&&(w.value="",w.focus()),He("",H)}),E&&E.length>0&&E.forEach(b=>{b.addEventListener("click",T=>{T.stopPropagation();const q=b.getAttribute("data-category")||"all";He(w?w.value:"",q)})}),ee&&ee.addEventListener("click",b=>{b.stopPropagation(),ve()})}function we(b){return String(b||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function vt(b){const T=String(b||"").trim();if(!T||T.indexOf("<")!==-1)return b;const q=T.replace(/\s+/g,"");if(q.length<40||q.length%4!==0||!/^[A-Za-z0-9+/=]+$/.test(q))return b;try{const B=atob(q),te=new Uint8Array(B.length);for(let z=0;z<B.length;z++)te[z]=B.charCodeAt(z);const ue=new TextDecoder("utf-8",{fatal:!1}).decode(te);if(/<[a-z][\s\S]*>/i.test(ue)||/[\u00C0-\u024F\s]{6,}/.test(ue))return ue}catch{}return b}function Ht(){var ie;const b=Math.max(1,n.scrollHeight-n.clientHeight),T=Math.max(0,Math.min(1,n.scrollTop/b)),q=n.getBoundingClientRect().top;let B="";const te=Array.from(a.querySelectorAll(".kryst-xhtml-chapter p, .kryst-xhtml-chapter h1, .kryst-xhtml-chapter h2, .kryst-xhtml-chapter h3, .kryst-xhtml-chapter blockquote, .kryst-xhtml-chapter li"));for(const D of te)if(D.getBoundingClientRect().bottom>q+12){const pe=(D.textContent||"").replace(/\s+/g," ").trim();if(pe.length>0){B=pe.slice(0,140);break}}const ue=i.getActiveBook(),z=i.getState(),ge=(ie=ue==null?void 0:ue.chapters)==null?void 0:ie[z.activeChapterIndex];!B&&ge&&ge.paragraphs.length>0&&(B=String(ge.paragraphs[0]||"").slice(0,140));const de=Math.max(1,i.reflowEngine.getTotalWordCount()),We=Math.round(T*Math.max(0,de-1));return{scrollRatio:T,quoteSnippet:B,wordIdx:We}}function Dn(){h||(h=!0,n.addEventListener("contextmenu",b=>(b.preventDefault(),!1)),n.addEventListener("copy",b=>(b.preventDefault(),!1)),n.addEventListener("cut",b=>(b.preventDefault(),!1)),n.addEventListener("selectstart",b=>(b.preventDefault(),!1)))}function bn(b=!1){var xe;Dn();const T=i.getActiveBook(),q=i.getState(),B=(xe=T==null?void 0:T.chapters)==null?void 0:xe[q.activeChapterIndex];if(!T||!B){a.innerHTML="",l="";return}const te=`${T.id}::${q.activeChapterIndex}::${T.chapters.length}`;if(!b&&te===l){if(d!==null){const pe=d;d=null,(()=>{const Ie=Math.max(0,n.scrollHeight-n.clientHeight),$e=n.style.scrollBehavior;n.style.scrollBehavior="auto",n.scrollTop=Math.round(pe*Ie),requestAnimationFrame(()=>{const Ne=Math.max(0,n.scrollHeight-n.clientHeight);n.scrollTop=Math.round(pe*Ne),n.style.scrollBehavior=$e})})()}return}l=te,a.innerHTML="";const ue=document.createElement("article");ue.className="kryst-xhtml-chapter";let z=B.html?String(B.html):"";z.trim()||(z=(B.paragraphs||[]).map(pe=>{const fe=String(pe||"").trim();return fe?`<p${/^[–—―\-„«]/.test(fe)?' class="kryst-dialogue"':""}>${we(fe)}</p>`:""}).filter(Boolean).join(`
`));let ge="";if(q.activeChapterIndex===0){const pe=T.coverUrl&&z.indexOf(T.coverUrl)!==-1,fe=T.metadata?Object.entries(T.metadata).filter(([,Ie])=>!!String(Ie||"").trim()):[];if(!pe||fe.length>0){const Ie=!pe&&T.coverUrl?`<img class="kryst-book-frontmatter-cover" src="${we(T.coverUrl)}" alt="${we(T.title)} borító">`:"",$e=fe.length>0?`<div class="kryst-book-frontmatter-meta">${fe.map(([Ne,ot])=>`<span class="kryst-book-meta-pill">${we(Ne)}: ${we(ot)}</span>`).join("")}</div>`:"";ge=`
          <header class="kryst-book-frontmatter">
            ${Ie}
            <h1 class="kryst-book-frontmatter-title">${we(T.title)}</h1>
            <div class="kryst-book-frontmatter-author">${we(T.author)}</div>
            ${$e}
          </header>
        `}}const We=!/<h[12][^>]*>/i.test(z)&&B.title?`<h2 class="kryst-chapter-heading">${we(B.title)}</h2>`:"";ue.innerHTML=ge+We+z,ue.querySelectorAll("img").forEach(pe=>{pe.setAttribute("draggable","false"),pe.addEventListener("contextmenu",fe=>(fe.preventDefault(),!1)),pe.addEventListener("click",fe=>{if(fe.stopPropagation(),!Fe||he.length===0)return;const Ie=pe.getAttribute("src")||"",$e=he.findIndex(Ne=>Ne.src===Ie);Nn($e>=0?$e:0),Fe.style.display="flex"})}),a.appendChild(ue);const ie=d;d=null,(()=>{const pe=Math.max(0,n.scrollHeight-n.clientHeight),fe=n.style.scrollBehavior;n.style.scrollBehavior="auto",n.scrollTop=ie!==null?Math.round(ie*pe):0,requestAnimationFrame(()=>{const Ie=Math.max(0,n.scrollHeight-n.clientHeight);n.scrollTop=ie!==null?Math.round(ie*Ie):0,n.style.scrollBehavior=fe})})(),ie!==null&&ie>=.99&&ue.querySelectorAll("img").forEach(pe=>{pe.complete||pe.addEventListener("load",()=>{if(l===te){const fe=n.style.scrollBehavior;n.style.scrollBehavior="auto",n.scrollTop=Math.max(0,n.scrollHeight-n.clientHeight),n.style.scrollBehavior=fe}},{once:!0})})}function $n(b=""){const T=i.getActiveBook(),q=i.bookmarkEngine.searchBookmarks(b,T?T.id:void 0);if(v.innerHTML="",q.length===0){v.innerHTML='<div style="text-align: center; color: var(--color-text-muted); font-size: 0.85rem; padding: 20px;">Nincs találat a könyvjelzők között.</div>';return}q.forEach(B=>{var z,ge,de,We;const te=document.createElement("div");te.className="bookmark-card";const ue=B.isAuto?'<span style="color: #38bdf8; font-size: 0.7rem;">[Auto-Mentés]</span>':"";te.innerHTML=`
        <div class="bookmark-card-title">
          <span>${B.title} ${ue}</span>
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
      `,(z=te.querySelector('[data-action="jump"]'))==null||z.addEventListener("click",()=>{const ie=Ut.find(D=>D.id===B.bookId)||Ut[0];if(f.style.display="none",d=typeof B.scrollRatio=="number"?B.scrollRatio:0,ie&&ie.needsHydration){Pt(ie,"read",void 0,void 0,B.chapterIndex,B.wordIndex);return}i.loadBook(ie,B.chapterIndex,B.wordIndex),B.audioTimestamp!==void 0&&i.audioMixer.seek(B.audioTimestamp),i.setMode("read"),bn(!1)}),(ge=te.querySelector('[data-action="edit"]'))==null||ge.addEventListener("click",()=>{const ie=prompt("Könyvjelző új neve:",B.title);if(ie===null)return;const D=prompt("Személyes jegyzet szövege:",B.note);D!==null&&(i.bookmarkEngine.updateBookmark(B.id,{title:ie,note:D}),$n(g.value))}),(de=te.querySelector('[data-action="copy"]'))==null||de.addEventListener("click",async()=>{try{const ie=await i.bookmarkEngine.copyBookmarkToClipboard(B.id);alert(`Idézet és jegyzet a vágólapra másolva:

`+ie)}catch{alert("Nem sikerült a vágólapra másolni.")}}),(We=te.querySelector('[data-action="delete"]'))==null||We.addEventListener("click",()=>{confirm(`Biztosan törölni szeretnéd a(z) "${B.title}" könyvjelzőt?`)&&(i.bookmarkEngine.deleteBookmark(B.id),$n(g.value))}),te.addEventListener("click",ie=>{if(ie.target.closest(".card-action-btn"))return;const D=Ut.find(xe=>xe.id===B.bookId)||Ut[0];if(f.style.display="none",d=typeof B.scrollRatio=="number"?B.scrollRatio:0,D&&D.needsHydration){Pt(D,"read",void 0,void 0,B.chapterIndex,B.wordIndex);return}i.loadBook(D,B.chapterIndex,B.wordIndex),B.audioTimestamp!==void 0&&i.audioMixer.seek(B.audioTimestamp),i.setMode("read"),bn(!1)}),v.appendChild(te)})}function Ns(){const b=i.getActiveBook();if(A.innerHTML="",!b){A.innerHTML='<div style="text-align: center; color: var(--color-text-muted); font-size: 0.85rem; padding: 20px;">Nincs betöltött könyv.</div>';return}b.chapters.forEach((T,q)=>{const B=document.createElement("div");B.className="bookmark-card",B.style.cursor="pointer",B.innerHTML=`
        <div class="bookmark-card-title">${T.title}</div>
        <div style="font-size: 0.78rem; color: var(--color-text-muted);">${T.paragraphs.length} bekezdés</div>
      `,B.addEventListener("click",()=>{y.style.display="none",an(),d=0,i.loadChapter(q,!1)}),A.appendChild(B)})}function Dr(){P.innerHTML="",kt.forEach(b=>{var te;const T=document.createElement("div");T.className="bookmark-card",T.style.cursor="pointer";const B=((te=i.getActiveMap())==null?void 0:te.id)===b.id?'<span style="color: var(--color-gold-glow); font-size: 0.7rem;">[Jelenleg betöltve]</span>':"";T.innerHTML=`
        <div class="bookmark-card-title">
          <span>${b.title} ${B}</span>
          <span style="font-size: 0.7rem; color: var(--color-crystal-blue);">${b.anchors.length} horgony</span>
        </div>
        <div style="font-size: 0.78rem; color: var(--color-text-muted);">${b.description}</div>
      `,T.addEventListener("click",()=>{M.style.display="none",Vt(b,"map")}),P.appendChild(T)})}function Ur(b,T,q){let B=b.trim();if(B.length>28&&(B=B.replace(/\s+és\s+/gi," & "),B.length>28)){const ue=B.split(" ");let z="";for(const ge of ue){if((z+" "+ge).trim().length>25)break;z=(z+" "+ge).trim()}B=(z||B.slice(0,25))+"…"}let te=T.trim();if(te=te.replace(/\bFejezet\b/gi,"Fej."),/Fej\.|Tekercs|\b\d+\b/i.test(te)||(te=q+1+". Fej. · "+te),te.length>32){const ue=te.split(" ");let z="";for(const ge of ue){if((z+" "+ge).trim().length>30)break;z=(z+" "+ge).trim()}te=(z||te.slice(0,30))+"…"}return{main:B,sub:te}}function Kn(){let b=null;function T(q){c.classList.add("coords-copied");const B=c.getAttribute("data-original-title")||c.title||"Kattints az automatikus másoláshoz, vagy jelöld ki a kívánt részt!";c.setAttribute("data-original-title",B),c.title="✓ Másolva a vágólapra: "+q,b&&clearTimeout(b),b=setTimeout(()=>{c.classList.remove("coords-copied"),c.title=c.getAttribute("data-original-title")||"Kattints az automatikus másoláshoz, vagy jelöld ki a kívánt részt!"},1500)}c.addEventListener("click",async q=>{var z,ge,de,We,ie;const B=window.getSelection();let ue=B?B.toString().trim():"";if(!ue){const D=q.target;if(D&&D.classList.contains("display-sub-line")){if(ue=((z=D.textContent)==null?void 0:z.trim())||"",B)try{const xe=document.createRange();xe.selectNodeContents(D),B.removeAllRanges(),B.addRange(xe)}catch{}}else if(D&&D.classList.contains("display-main-line")){if(ue=((ge=D.textContent)==null?void 0:ge.trim())||"",B)try{const xe=document.createRange();xe.selectNodeContents(D),B.removeAllRanges(),B.addRange(xe)}catch{}}else{const xe=c.querySelector(".display-main-line"),pe=c.querySelector(".display-sub-line"),fe=((de=xe==null?void 0:xe.textContent)==null?void 0:de.trim())||"",Ie=((We=pe==null?void 0:pe.textContent)==null?void 0:We.trim())||"";if(ue=fe&&Ie?`${fe} • ${Ie}`:fe||Ie||((ie=c.textContent)==null?void 0:ie.trim())||"",B)try{const $e=document.createRange();$e.selectNodeContents(c),B.removeAllRanges(),B.addRange($e)}catch{}}}if(ue)try{navigator.clipboard&&navigator.clipboard.writeText?await navigator.clipboard.writeText(ue):document.execCommand("copy"),T(ue)}catch(D){console.warn("Vágólap másolási hiba:",D)}}),c.addEventListener("copy",()=>{const q=window.getSelection(),B=q?q.toString().trim():"";T(B||"Kijelölt szöveg")})}function tr(){const b=[.78,.85,.92,1,1.1,1.22,1.36,1.52];let T=3;function q(){const te=b[T];o.style.setProperty("--reader-font-scale",te.toString()),document.documentElement.style.setProperty("--reader-font-scale",te.toString()),localStorage.setItem("kryst_reader_font_scale_idx",T.toString()),Y.classList.toggle("disabled",T===0),O.classList.toggle("disabled",T===b.length-1);const ue=Math.round(te*100);Y.title=`Betűméret csökkentése (Aᴀ) · Skála: ${ue}%`,O.title=`Betűméret növelése (ᴀA) · Skála: ${ue}%`}const B=localStorage.getItem("kryst_reader_font_scale_idx");if(B!==null){const te=parseInt(B,10);!isNaN(te)&&te>=0&&te<b.length&&(T=te)}q(),Y.addEventListener("click",te=>{te.stopPropagation(),T>0&&(T--,q(),(i.getState().mode==="read"||i.getState().mode==="read_listen")&&bn())}),O.addEventListener("click",te=>{te.stopPropagation(),T<b.length-1&&(T++,q(),(i.getState().mode==="read"||i.getState().mode==="read_listen")&&bn())}),j.addEventListener("click",te=>{var z;te.stopPropagation(),i.stopAllAudio(!1),f.style.display="none",y.style.display="none",M.style.display="none",Fe&&(Fe.style.display="none"),ce&&ce.style.display!=="none"&&hn(!0),F&&(F=!1,gt.style.display="none");const ue=i.getState();if(ue.mode==="map")i.mapEngine.resetZoom(),i.setMode("browse");else if(ue.mode==="read"||ue.mode==="read_listen"){const ge=Ht(),de=i.getActiveBook(),We=(z=de==null?void 0:de.chapters)==null?void 0:z[ue.activeChapterIndex];i.handleContentTap(),de&&i.bookmarkEngine.addBookmark({bookId:de.id,chapterIndex:ue.activeChapterIndex,chapterTitle:We?We.title:"Fejezet",wordIndex:ge.wordIdx,charOffset:ge.wordIdx*6,quoteSnippet:ge.quoteSnippet,title:`Auto-Mentés: ${We?We.title:""}`,audioTimestamp:i.audioMixer.getCurrentTime(),scrollRatio:ge.scrollRatio,isAuto:!0})}else i.setMode("browse");an()})}function kr(){const b=document.getElementById("btn-toggle-orientation"),T=document.getElementById("orientation-icon"),q=document.getElementById("orientation-text");if(!b)return;const B=localStorage.getItem("kryst_reader_orientation");let te=!1;B==="landscape"?te=!0:B==="portrait"?te=!1:te=window.innerWidth>=880&&window.innerWidth>window.innerHeight;const ue=ie=>{te=ie,e.classList.toggle("layout-landscape",te),e.classList.toggle("layout-portrait",!te),T&&(T.textContent=te?"📱":"🖥️"),q&&(q.textContent=te?"Álló":"Fekvő"),b.setAttribute("title",te?"Váltás Álló (Mobil/Hüvelykujjas) nézetre":"Váltás Fekvő (Asztali/Egér/Panoráma) nézetre"),localStorage.setItem("kryst_reader_orientation",te?"landscape":"portrait");const D=i.getState().mode;(D==="read"||D==="read_listen")&&bn(),Me.resize(),D==="map"&&kn()};ue(te),b.addEventListener("click",ie=>{ie.stopPropagation(),ue(!te)});const z=document.getElementById("btn-toggle-fullscreen"),ge=document.getElementById("fullscreen-text"),de=document.getElementById("fullscreen-icon"),We=()=>{const ie=!!(document.fullscreenElement||document.webkitFullscreenElement);ge&&(ge.textContent=ie?"Kilépés":"Teljes képernyő"),de&&(de.textContent=ie?"🗗":"⛶")};document.addEventListener("fullscreenchange",We),z==null||z.addEventListener("click",ie=>{if(ie.stopPropagation(),window.parent&&window.parent!==window){Ue({type:"KRYST_TOGGLE_FULLSCREEN"});return}if(document.fullscreenElement)document.exitFullscreen&&document.exitFullscreen().catch(()=>{});else{const D=document.documentElement;D.requestFullscreen&&D.requestFullscreen().catch(()=>{})}})}function ri(b){let T=!1,q=0,B=0,te=!1,ue=0,z=0,ge=0,de=null;const We=xe=>{if(xe.pointerType!=="mouse"||xe.button!==0)return;const pe=xe.target;pe&&(pe.tagName==="INPUT"||pe.tagName==="TEXTAREA"||pe.isContentEditable)||(de!==null&&(cancelAnimationFrame(de),de=null),T=!0,te=!1,q=xe.clientY,B=b.scrollTop,ue=xe.clientY,z=performance.now(),ge=0,window.addEventListener("pointermove",ie),window.addEventListener("pointerup",D),window.addEventListener("pointercancel",D))},ie=xe=>{var fe;if(!T)return;const pe=xe.clientY-q;if(!te&&Math.abs(pe)>5&&(te=!0,(fe=window.getSelection())==null||fe.removeAllRanges(),b.classList.add("is-dragging-scroll")),te){xe.preventDefault(),b.scrollTop=B-pe;const Ie=performance.now(),$e=Ie-z;$e>8&&(ge=(xe.clientY-ue)/$e,ue=xe.clientY,z=Ie)}},D=xe=>{if(T)if(T=!1,window.removeEventListener("pointermove",ie),window.removeEventListener("pointerup",D),window.removeEventListener("pointercancel",D),te){const pe=fe=>{fe.stopPropagation(),fe.preventDefault()};if(window.addEventListener("click",pe,{capture:!0,once:!0}),setTimeout(()=>{window.removeEventListener("click",pe,{capture:!0}),b.classList.remove("is-dragging-scroll")},50),Math.abs(ge)>.15){let fe=ge;const Ie=()=>{Math.abs(fe)>.03&&!T?(b.scrollTop-=fe*14,fe*=.92,de=requestAnimationFrame(Ie)):de=null};de=requestAnimationFrame(Ie)}te=!1}else b.classList.remove("is-dragging-scroll")};b.addEventListener("pointerdown",We)}function Ci(){ri(t),ri(v),ri(A),ri(P),ri(_t);const b=(T,q)=>{T.addEventListener("wheel",B=>{q.contains(B.target)||(q.scrollTop+=B.deltaY,B.preventDefault())},{passive:!1})};b(f,v),b(y,A),b(M,P),b(gt,_t)}function nr(b){if(b==="map"){u.innerHTML='<span class="btn-text">Vissza</span>',u.setAttribute("title",F?"Visszatérés a hajszáloptikás térképre":"Térkép Alaphelyzet (Centrálás és 100% Zoom)"),m.innerHTML='<span class="btn-text">Térképtár</span>',m.setAttribute("title","Kartográfiai Térképtár Gyorslista"),X.innerHTML="−",me.innerHTML="+",X.setAttribute("title","Kicsinyítés (Zoom -) · Tartsd nyomva a folyamatos kicsinyítéshez"),me.setAttribute("title","Nagyítás (Zoom +) · Tartsd nyomva a folyamatos nagyításhoz");const T=i.getActiveMap(),q=i.mapEngine.getCurrentCoordinates();c.innerHTML='<span class="display-main-line">'+(T?T.title:"HAJSZÁLOPTIKÁS TÉRKÉP")+'</span><span class="display-sub-line">🧭 '+q+"</span>"}else{u.innerHTML='<span class="btn-text">Könyvjelzők</span>',u.setAttribute("title","Könyvjelzők és Jegyzetek Megnyitása"),m.innerHTML='<span class="btn-text">Fejezetek</span>',m.setAttribute("title","Fejezetválasztó Gyorslista"),X.innerHTML="◀",me.innerHTML="▶",X.setAttribute("title","Hátra Léptetés (Előző szó)"),me.setAttribute("title","Előre Léptetés (Következő szó)");const T=i.getActiveBook(),q=i.getState();if(T&&(b==="read"||b==="read_listen"||b==="audio_dream")){const B=T.chapters[q.activeChapterIndex],te=Ur(T.title,B?B.title:"Fejezet",q.activeChapterIndex);let ue=te.sub;if((b==="read_listen"||b==="audio_dream")&&!q.isPlaying){const z=(q.selectedSingleVoice||"ferenc").toLowerCase(),ge=gr.find(We=>We.id===z),de=ge?ge.name:z.toUpperCase();ue+=" · 🎙️ "+de+" (Indítás: ▶)"}c.innerHTML='<span class="display-main-line">'+te.main+'</span><span class="display-sub-line">'+ue+"</span>"}else c.innerHTML='<span class="display-main-line">THE LET-LIBRARY MACHINE</span><span class="display-sub-line">v3.2 Master Console</span>';re.style.display="none",gt.style.display="none",F=!1}if(an(),V){const T=b==="read"||b==="read_listen"||b==="audio_dream";V.classList.toggle("disabled",!T)}}o.addEventListener("dblclick",b=>{const T=i.getState();T.mode==="map"||T.mode==="read"||T.mode==="read_listen"||b.target.closest(".card-action-btn")||b.target.closest(".bookmark-modal-overlay")||i.handleContentTap()});let yi=null,Un=null;function Pi(b){F||i.getState().mode!=="map"||(un(),b==="in"?i.mapEngine.zoomIn(.12):i.mapEngine.zoomOut(.12),kn(),yi=setTimeout(()=>{Un=setInterval(()=>{b==="in"?i.mapEngine.zoomIn(.045):i.mapEngine.zoomOut(.045),kn()},35)},260))}function un(){yi&&(clearTimeout(yi),yi=null),Un&&(clearInterval(Un),Un=null),setTimeout(()=>{},40)}X.addEventListener("mousedown",b=>{i.getState().mode==="map"&&!F&&(b.preventDefault(),Pi("out"))}),X.addEventListener("touchstart",b=>{i.getState().mode==="map"&&!F&&(b.preventDefault(),Pi("out"))},{passive:!1}),X.addEventListener("click",b=>{if(b.stopPropagation(),F){_t.scrollBy({top:-120,behavior:"smooth"});return}if(i.getState().mode==="map")return;const T=Math.max(120,Math.round(n.clientHeight*.84));if(n.scrollTop>24)n.scrollBy({top:-T,behavior:"smooth"});else{const q=i.getState();q.activeChapterIndex>0&&(d=1,i.loadChapter(q.activeChapterIndex-1,!1))}}),me.addEventListener("mousedown",b=>{i.getState().mode==="map"&&!F&&(b.preventDefault(),Pi("in"))}),me.addEventListener("touchstart",b=>{i.getState().mode==="map"&&!F&&(b.preventDefault(),Pi("in"))},{passive:!1}),me.addEventListener("click",b=>{if(b.stopPropagation(),F){_t.scrollBy({top:120,behavior:"smooth"});return}if(i.getState().mode==="map")return;const T=Math.max(120,Math.round(n.clientHeight*.84));if(n.scrollTop+n.clientHeight<n.scrollHeight-24)n.scrollBy({top:T,behavior:"smooth"});else{const q=i.getState(),B=i.getActiveBook();B&&q.activeChapterIndex<B.chapters.length-1&&(d=0,i.loadChapter(q.activeChapterIndex+1,!1))}}),X.addEventListener("mouseup",un),X.addEventListener("mouseleave",un),X.addEventListener("touchend",un),X.addEventListener("touchcancel",un),me.addEventListener("mouseup",un),me.addEventListener("mouseleave",un),me.addEventListener("touchend",un),me.addEventListener("touchcancel",un),window.addEventListener("mouseup",un),window.addEventListener("touchend",un),qe.addEventListener("input",()=>{const b=parseInt(qe.value,10)/100;ze.textContent=`${qe.value}%`,i.setBgmVolume(b)}),le.addEventListener("input",()=>{const b=parseInt(le.value,10)/100;Ke.textContent=`${le.value}%`,i.setVoiceVolume(b)}),Te==null||Te.addEventListener("input",()=>{const b=parseInt(Te.value,10),T=Math.round((1+b*.01)*10)/10;Pe&&(Pe.textContent=b===0?"1.0×":`${T.toFixed(1)}×`),i.setPlaybackRate(T),e.style.setProperty("--reader-speed-scale",`${T}`)}),Te==null||Te.addEventListener("dblclick",()=>{Te.value="0",Pe&&(Pe.textContent="1.0×"),i.setPlaybackRate(1),e.style.setProperty("--reader-speed-scale","1.0")}),V==null||V.addEventListener("click",b=>{b.stopPropagation(),!V.classList.contains("disabled")&&i.togglePlayPause()});function an(){if(!j)return;f.style.display==="flex"||y.style.display==="flex"||M.style.display==="flex"?(j.classList.remove("disabled"),j.setAttribute("title","Visszatérés a Bázisra (B - Basis)")):i.getState().mode==="browse"?(j.classList.add("disabled"),j.setAttribute("title","Már a Letkristály Adattárban vagy (Basis)")):(j.classList.remove("disabled"),j.setAttribute("title","Visszatérés a Letkristály Adattárba (B - Basis)"))}u.addEventListener("click",b=>{if(b.stopPropagation(),i.getState().mode==="map"){F?ir():Nr();return}if(f.style.display==="flex"){f.style.display="none",an();return}y.style.display="none",M.style.display="none",$n(g.value),f.style.display="flex",an()}),m.addEventListener("click",b=>{if(b.stopPropagation(),i.getState().mode==="map"){if(M.style.display==="flex"){M.style.display="none",an();return}f.style.display="none",y.style.display="none",Dr(),M.style.display="flex",an();return}if(y.style.display==="flex"){y.style.display="none",an();return}f.style.display="none",M.style.display="none",Ns(),y.style.display="flex",an()}),[f,y,M].forEach(b=>{b.addEventListener("click",T=>T.stopPropagation()),b.addEventListener("dblclick",T=>T.stopPropagation()),b.addEventListener("mousedown",T=>T.stopPropagation()),b.addEventListener("touchstart",T=>T.stopPropagation(),{passive:!0})}),document.addEventListener("click",b=>{const T=b.target;!(T!=null&&T.closest(".scroll-voice-dropdown"))&&!(T!=null&&T.closest(".dream-stage-dropdown"))&&!(T!=null&&T.closest('[data-action="listen"]'))&&!(T!=null&&T.closest('[data-action="dream"]'))&&(document.querySelectorAll(".scroll-voice-dropdown, .dream-stage-dropdown").forEach(q=>q.remove()),document.querySelectorAll('[data-action="listen"].active-dropdown, [data-action="dream"].active-dropdown').forEach(q=>q.classList.remove("active-dropdown")))}),g.addEventListener("input",()=>{$n(g.value)}),p.addEventListener("click",()=>{const b=i.getActiveBook();if(!b){alert("Nincs aktív könyv betöltve.");return}const T=prompt("Könyvjelző elnevezése:");if(!T)return;const q=prompt("Személyes jegyzet a könyvjelzőhöz:")||"",B=Ht(),te=b.chapters[i.getState().activeChapterIndex];i.bookmarkEngine.addBookmark({bookId:b.id,chapterIndex:i.getState().activeChapterIndex,chapterTitle:te?te.title:"Fejezet",wordIndex:B.wordIdx,charOffset:B.wordIdx*6,quoteSnippet:B.quoteSnippet,title:T,note:q,audioTimestamp:i.audioMixer.getCurrentTime(),scrollRatio:B.scrollRatio,isAuto:!1}),$n(g.value)});function kn(){const b=i.mapEngine.getZoom(),T=i.mapEngine.getPan();je.style.transform=`translate(${T.x}px, ${T.y}px) scale(${b})`}function ir(){F&&(F=!1,gt.style.display="none",X.innerHTML="−",me.innerHTML="+",u.setAttribute("title","Térkép Alaphelyzet (Centrálás és 100% Zoom)"))}function Nr(){i.mapEngine.resetZoom(),je.style.transition="transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1)",kn(),setTimeout(()=>{je.style.transition=""},360)}s.addEventListener("mousedown",b=>{F||i.mapEngine.startDrag(b.clientX,b.clientY)}),window.addEventListener("mousemove",b=>{F||(i.mapEngine.dragMove(b.clientX,b.clientY),kn())}),window.addEventListener("mouseup",()=>{i.mapEngine.endDrag()}),i.mapEngine.onTargetChanged((b,T,q,B)=>{const te=i.getActiveMap(),ue=b&&b.coordinates?b.coordinates:T;let z=te?te.title:"HAJSZÁLOPTIKÁS TÉRKÉP";b?z=b.name:q&&(z=`📍 ${q.name}`);const ge=B?` | 🏔️ ${B.name} (${B.range})`:"";if(c.innerHTML='<span class="display-main-line">'+z+'</span><span class="display-sub-line">🧭 '+ue+ge+"</span>",b)Mt=b,Lt=null,Ge.textContent=b.name,Ze.textContent=b.dangerLevel||"Ismeretlen",Ye.innerHTML=hs(b.treasureNote||"Expedíciós navigációs pont."),b.treasureNote&&b.treasureNote.length>85?bt.style.display="flex":bt.style.display="none",re.style.display="flex";else if(q){Mt=null,Lt=q,Ge.textContent=q.name;const de=q.dangerRating===1?"Békés Terület":q.dangerRating===2?"Fokozott Óvatosság":q.dangerRating===3?"Halálos Veszély":"Misztikus Anomália";Ze.textContent=`${de} (${q.dangerRating}/4)`,Ye.textContent=q.description||"Feltérképezett földrajzi vektorterület.",q.description&&q.description.length>85?bt.style.display="flex":bt.style.display="none",re.style.display="flex"}else B?(Mt=null,Lt=null,Ge.textContent=`🏔️ ${B.name}`,Ze.textContent=`Tengerszint: ${B.range}`,Ye.textContent=B.tooltip,bt.style.display="none",re.style.display="flex"):(Mt=null,Lt=null,F||(re.style.display="none"))}),Tt.addEventListener("click",b=>{var T;if(b.stopPropagation(),Mt){F=!0,Ft.textContent=Mt.name,St.textContent=`${Mt.dangerLevel} · Szél: ${Mt.windDirection||"Változó"} · ${Mt.coordinates||""}`;const q=hs(Mt.treasureNote||"Nincs rögzített expedíciós bejegyzés."),B=(T=Mt.narrativeHook)!=null&&T.entryNarrativeText?`<p><strong>Belépési Narratíva:</strong> ${hs(Mt.narrativeHook.entryNarrativeText)}</p>`:"";It.innerHTML=`
        <p><strong>Navigátori Napló:</strong> ${q}</p>
        ${B}
        <p>A hajszáloptikás célkereszt jelenleg pontosan a horgony rögzített koordinátájára fókuszál. A körzetben található mélységvonalak és áramlatok fokozott figyelmet követelnek a vitorlázattól.</p>
      `,gt.style.display="flex",u.setAttribute("title","Visszatérés a hajszáloptikás térképre")}else if(Lt){F=!0;const q=Lt.dangerRating===1?"Békés Terület":Lt.dangerRating===2?"Fokozott Óvatosság":Lt.dangerRating===3?"Halálos Veszély":"Misztikus Anomália";Ft.textContent=`📍 ${Lt.name}`,St.textContent=`Veszélyességi szint: ${q} (${Lt.dangerRating}/4) · Elhatároló szín: ${Lt.colorKey.toUpperCase()}`,It.innerHTML=`
        <p><strong>Földrajzi és Környezeti Leírás:</strong></p>
        <p>${Lt.description||"Nincs rögzített részletes leírás ehhez a vektorterülethez."}</p>
        <p><em>Ez a terület a 4. (Láthatatlan Vektorozó) rétegen került elhatárolásra a térképészeti kánon szerint.</em></p>
      `,gt.style.display="flex",u.setAttribute("title","Visszatérés a hajszáloptikás térképre")}}),gt.addEventListener("dblclick",b=>{b.stopPropagation(),ir()});function rr(b){return Math.hypot(b[0].clientX-b[1].clientX,b[0].clientY-b[1].clientY)}window.addEventListener("touchstart",b=>{b.touches.length===2?(Et=rr(b.touches),Ct=i.mapEngine.getZoom(),Le=tn,Ot=!!b.target.closest("#reader-lens-container")):b.touches.length===1&&i.getState().mode==="map"&&!F&&b.target.closest("#view-map")&&i.mapEngine.startDrag(b.touches[0].clientX,b.touches[0].clientY)},{passive:!1}),window.addEventListener("touchmove",b=>{if(b.touches.length===2&&Et>0){const q=rr(b.touches)/Et;Ot&&i.getState().mode==="map"&&!F?(i.mapEngine.setZoom(Ct*q),kn()):Ot||(tn=Math.max(.65,Math.min(1.4,Le*q)),e.style.transform=`scale(${tn})`),b.preventDefault()}else b.touches.length===1&&i.getState().mode==="map"&&!F&&(i.mapEngine.dragMove(b.touches[0].clientX,b.touches[0].clientY),kn())},{passive:!1}),window.addEventListener("touchend",b=>{b.touches.length<2&&(Et=0),b.touches.length===0&&i.getState().mode==="map"&&i.mapEngine.endDrag()}),i.onStateChange(b=>{f.style.display="none",y.style.display="none",M.style.display="none",t.style.display=b.mode==="browse"?"flex":"none",n.style.display=b.mode==="read"||b.mode==="read_listen"?"flex":"none",r.style.display=b.mode==="audio_dream"?"block":"none",s.style.display=b.mode==="map"?"block":"none",o.classList.toggle("mode-map",b.mode==="map"),nr(b.mode),V&&Q&&(b.isPlaying?(Q.textContent="⏸",V.classList.remove("is-paused"),V.setAttribute("title","Szüneteltetés (Kísérő szinkron és animációk megállítása)")):(Q.textContent="▶",V.classList.add("is-paused"),V.setAttribute("title","Folytatás (Kísérő szinkron és animációk indítása)"))),(b.mode==="read"||b.mode==="read_listen")&&bn(),b.mode==="map"&&i.getActiveMap()?(dt.src=i.getActiveMap().imageUrl,kn(),i.mapEngine.evaluateTarget(),wt(i.getActiveMap())):Ve(),Zt(),Xt(b.mode)}),i.guideEngine.onWordFocus(b=>{a.querySelectorAll(".word-token:not(.invisible-line-filler)").forEach(q=>{const B=q;parseInt(B.dataset.index||"-1",10)===b?(B.classList.add("focused"),B.style.transform="scale(1.15)"):(B.classList.remove("focused"),B.style.transform="")})}),i.guideEngine.onPageTurn(()=>{bn()}),window.addEventListener("keydown",b=>{const T=b.target;if(!(T&&(T.tagName==="INPUT"||T.tagName==="TEXTAREA"||T.isContentEditable))&&(b.key==="Backspace"||b.key==="Escape")){if(ce&&ce.style.display==="flex"){b.preventDefault(),hn(!0);return}if(Fe&&Fe.style.display==="flex"){b.preventDefault(),Fe.style.display="none";return}if(f.style.display==="flex"){b.preventDefault(),f.style.display="none",an();return}if(y.style.display==="flex"){b.preventDefault(),y.style.display="none",an();return}if(M.style.display==="flex"){b.preventDefault(),M.style.display="none",an();return}i.getState().mode==="map"&&(b.preventDefault(),F?ir():Nr())}}),window.addEventListener("resize",()=>{(i.getState().mode==="read"||i.getState().mode==="read_listen")&&bn()});const S=document.getElementById("map-route-svg-overlay"),N=document.getElementById("mapbook-route-hud"),Z=document.getElementById("mapbook-stage-select"),G=document.getElementById("btn-mapbook-play-route"),K=document.getElementById("btn-mapbook-prev-stage"),Re=document.getElementById("btn-mapbook-next-stage"),Oe=document.getElementById("mapbook-route-status"),Ae=document.getElementById("mapbook-cut-effect-overlay");let be=[],Be=0,Je=null,rt=!1;function Ve(){Je!==null&&(cancelAnimationFrame(Je),Je=null),rt=!1,G&&(G.textContent="▶ 2D Utazás")}function st(b){if(!S)return;const T=i.getActiveMap();if(!T){S.innerHTML="";return}let q="";if(be.forEach((B,te)=>{const ue=te===Be,z=B.fromAnchor.xPercent,ge=B.fromAnchor.yPercent,de=B.toAnchor.xPercent,We=B.toAnchor.yPercent,ie=(z+de)/2,D=(ge+We)/2-3.5;q+=`<path d="M ${z} ${ge} Q ${ie} ${D} ${de} ${We}" fill="none" stroke="${ue?"#fbbf24":"rgba(56, 189, 248, 0.55)"}" stroke-width="${ue?"0.65":"0.38"}" stroke-dasharray="${ue?"1.2 0.6":"0.8 0.8"}" />`}),T.anchors.forEach(B=>{q+=`<circle cx="${B.xPercent}" cy="${B.yPercent}" r="0.85" fill="#0f172a" stroke="#f59e0b" stroke-width="0.28" />`}),b){const B=1.2+b.progress%.25*5;q+=`<circle cx="${b.x}" cy="${b.y}" r="${B.toFixed(2)}" fill="none" stroke="rgba(251, 191, 36, 0.65)" stroke-width="0.22" />`,q+=`<text x="${b.x}" y="${b.y}" text-anchor="middle" dominant-baseline="central" font-size="3.6">${b.emoji}</text>`}else if(be[Be]){const B=be[Be];q+=`<text x="${B.fromAnchor.xPercent}" y="${B.fromAnchor.yPercent}" text-anchor="middle" dominant-baseline="central" font-size="3.1">${B.vehicleEmoji}</text>`}S.innerHTML=q}function Dt(b){if(Ve(),b<0||b>=be.length)return;Be=b,Z&&(Z.value=String(b));const T=be[b];rt=!0,G&&(G.textContent="⏹ Állj"),Oe&&(Oe.textContent=`${T.vehicleEmoji} ${T.fromAnchor.name} → ${T.toAnchor.name} (${T.bgMusicCue})`),Ul(T.sfxCue),Ae&&(Ae.textContent=`✦ ${T.vehicleEmoji} ${T.fromAnchor.name} ➔ ${T.toAnchor.name} ✦`,Ae.classList.add("active"),setTimeout(()=>{Ae.classList.remove("active")},480)),Ge.textContent=`${T.vehicleEmoji} ${T.stageNumber}. Útszakasz: ${T.fromAnchor.name} → ${T.toAnchor.name}`,Ze.textContent=`${T.vehicleLabel} · 🎵 ${T.bgMusicCue}`,Ye.innerHTML=hs(T.narrationText),re.style.display="flex";const q=T.narrationText.replace(/[😤🤫😂⚡🌊🤔😨👑😢🔥🎶⚓]/gu,"").trim();q&&sd(q,"ferenc",()=>{},()=>{});const B=Math.max(2e3,T.durationSec*1e3),te=performance.now(),ue=T.fromAnchor.xPercent,z=T.fromAnchor.yPercent,ge=T.toAnchor.xPercent,de=T.toAnchor.yPercent,We=(ue+ge)/2,ie=(z+de)/2-3.5,D=xe=>{if(!rt)return;const pe=Math.min(1,(xe-te)/B),fe=1-pe,Ie=fe*fe*ue+2*fe*pe*We+pe*pe*ge,$e=fe*fe*z+2*fe*pe*ie+pe*pe*de;st({x:Ie,y:$e,emoji:T.vehicleEmoji,progress:pe}),pe<1?Je=requestAnimationFrame(D):(rt=!1,Je=null,Ul("ship_bell_toll"),G&&(G.textContent="▶ 2D Utazás"),Oe&&(Oe.textContent=`⚓ Megérkezés: ${T.toAnchor.name}`))};Je=requestAnimationFrame(D)}function wt(b){if(Ve(),be=Dl(b),Be=0,!(!N||!Z)){if(be.length===0){N.style.display="none",st();return}N.style.display="flex",Z.innerHTML=be.map((T,q)=>`<option value="${q}">${T.stageNumber}. ${T.vehicleEmoji} ${T.fromAnchor.name} → ${T.toAnchor.name}</option>`).join(""),Oe&&(Oe.textContent=`${be.length} gráfpont-útszakasz`),st()}}Z==null||Z.addEventListener("change",b=>{b.stopPropagation(),Be=parseInt(Z.value||"0",10)||0,st()}),G==null||G.addEventListener("click",b=>{b.stopPropagation(),rt?Ve():Dt(Be)}),K==null||K.addEventListener("click",b=>{if(b.stopPropagation(),be.length===0)return;const T=(Be-1+be.length)%be.length;Dt(T)}),Re==null||Re.addEventListener("click",b=>{if(b.stopPropagation(),be.length===0)return;const T=(Be+1)%be.length;Dt(T)}),[N].forEach(b=>{b==null||b.addEventListener("mousedown",T=>T.stopPropagation()),b==null||b.addEventListener("touchstart",T=>T.stopPropagation(),{passive:!0}),b==null||b.addEventListener("click",T=>T.stopPropagation())});async function xt(b=!1){try{const{maps:T,books:q,abrigoOverride:B}=await Hg();if(B){const te=kt.findIndex(ue=>ue.id==="canon_map_abrigo_master"||ue.id===B.id);te>=0?kt[te]=B:kt.unshift(B)}T.forEach(te=>{const ue=kt.findIndex(z=>z.id===te.id);ue>=0?kt[ue]=te:kt.unshift(te)}),q.forEach(te=>{const ue=Ut.findIndex(z=>z.id===te.id);ue>=0?Ut[ue]=te:Ut.unshift(te)}),He(),b&&k&&(k.textContent=`💿 OPFS Monk Virtuális Lemez szinkronizálva (${Ut.length} könyv · ${kt.length} térkép)`)}catch(T){console.warn("OPFS Monk Lemez szinkron figyelmeztetés:",T)}}function Yt(){const b=document.getElementById("ecosystem-file-input"),T=document.getElementById("btn-import-ecosystem-file"),q=document.getElementById("btn-sync-monk-disk");if(T==null||T.addEventListener("click",B=>{B.stopPropagation(),b==null||b.click()}),b==null||b.addEventListener("change",async B=>{var ue;const te=(ue=B.target.files)==null?void 0:ue[0];if(te){try{const z=await zg(te);if(z.map){const ge=kt.findIndex(de=>de.id===z.map.id);ge>=0?kt[ge]=z.map:kt.unshift(z.map)}if(z.book){const ge=Ut.findIndex(de=>de.id===z.book.id);ge>=0?Ut[ge]=z.book:Ut.unshift(z.book)}He(),z.map?i.loadMap(z.map):z.book&&(i.loadBook(z.book,0,0),i.setMode("read"))}catch(z){alert((z==null?void 0:z.message)||"Hiba a fájl beolvasásakor.")}b.value=""}}),q==null||q.addEventListener("click",B=>{B.stopPropagation(),xt(!0)}),typeof BroadcastChannel<"u")try{const B=new BroadcastChannel("kryst_ecosystem_bridge");B.onmessage=()=>{xt(!0)}}catch{}xt(!1)}function Ue(b){if(window.parent&&window.parent!==window)try{window.parent.postMessage(b,"*")}catch{}if(window.opener&&!window.opener.closed)try{window.opener.postMessage(b,"*")}catch{}}function Xt(b){if(b==="map"){const T=i.getActiveMap();Ue({type:"KRYST_ACTIVE_LIBRARY_ITEM_CHANGED",mode:b,descriptor:T?{itemType:"map",libraryKey:T.libraryKey||T.id,id:T.id,title:T.title,fileId:T.fileId,isUserOwned:!!T.isUserOwned,isPendingPapat:!!T.isPendingPapat}:null});return}if(b==="read"||b==="read_listen"||b==="audio_dream"){const T=i.getActiveBook();Ue({type:"KRYST_ACTIVE_LIBRARY_ITEM_CHANGED",mode:b,descriptor:T?{itemType:T.sourceKind||T.type||"book",libraryKey:T.libraryKey||T.id,id:T.id,title:T.title,author:T.author,copyCode:T.copyCode,scrollToken:T.scrollToken,logId:T.logId,downloadLink:T.downloadLink,workId:T.workId,isUserOwned:!!T.isUserOwned}:null});return}Ue({type:"KRYST_ACTIVE_LIBRARY_ITEM_CHANGED",mode:b,descriptor:null})}function mt(b,T,q){let B=vt(String(b||""));const te=[],ue=new Set,z={},ge=pe=>{if(!q||!pe)return null;if(q[pe])return q[pe];const fe=pe.split("/").pop()||pe;if(q[fe])return q[fe];const Ie=fe.replace(/\.[^/.]+$/,"")+".png";return q[Ie]?q[Ie]:null};if(q&&Object.keys(q).length>0&&B)for(const[pe,fe]of Object.entries(q))fe&&(B=B.split(`Images/${pe}`).join(fe),B=B.split(`"${pe}"`).join(`"${fe}"`));const de=new Set(["float","clear","text-align","text-indent","margin","margin-top","margin-right","margin-bottom","margin-left","padding","padding-left","width","max-width","font-weight","font-style","text-decoration","vertical-align","display"]);let We=[],ie="";if(B.trim()){const fe=new DOMParser().parseFromString(B,"text/html");Array.from(fe.querySelectorAll("meta[name]")).forEach($e=>{const Ne=String($e.getAttribute("name")||"").toLowerCase().trim(),ot=String($e.getAttribute("content")||"").trim();ot&&(Ne==="author"||Ne==="dc.creator"?z.Szerző=ot:Ne==="description"||Ne==="dc.description"?z.Leírás=ot.slice(0,160):Ne==="publisher"||Ne==="dc.publisher"?z.Kiadó=ot:Ne==="keywords"||Ne==="subject"?z.Téma=ot:(Ne==="language"||Ne==="dc.language")&&(z.Nyelv=ot))}),fe.body&&(fe.body.querySelectorAll("script, iframe, object, embed, link, style, meta").forEach(Ne=>Ne.remove()),fe.body.querySelectorAll("img").forEach(Ne=>{let ot=String(Ne.getAttribute("src")||"").trim();const $t=ge(ot);$t&&(ot=$t,Ne.setAttribute("src",$t)),ot&&(ot.indexOf("data:image/")!==0&&ot.indexOf("http://")!==0&&ot.indexOf("https://")!==0||ue.has(ot)||(ue.add(ot),te.push({src:ot,alt:String(Ne.getAttribute("alt")||"Illusztráció").trim()||"Illusztráció"})))}),fe.body.querySelectorAll("*").forEach(Ne=>{Array.from(Ne.attributes).forEach($t=>{const lt=$t.name.toLowerCase();(lt.indexOf("on")===0||(lt==="href"||lt==="src")&&/^\s*javascript:/i.test($t.value))&&Ne.removeAttribute($t.name)});const ot=Ne.getAttribute("style");if(ot){const $t=ot.split(";").map(lt=>lt.trim()).filter(Boolean).filter(lt=>{const on=lt.indexOf(":");if(on===-1)return!1;const Gt=lt.slice(0,on).trim().toLowerCase();return de.has(Gt)});$t.length>0?Ne.setAttribute("style",$t.join("; ")):Ne.removeAttribute("style")}}),fe.body.querySelectorAll("p").forEach(Ne=>{const ot=(Ne.textContent||"").trim();/^[–—―\-„«]/.test(ot)&&Ne.classList.add("kryst-dialogue")}),We=Array.from(fe.body.querySelectorAll("p, h1, h2, h3, h4, h5, h6, li, blockquote")).map(Ne=>(Ne.textContent||"").replace(/\s+/g," ").trim()).filter(Ne=>Ne.length>0),We.length===0&&(We=(fe.body.textContent||T||"").trim().split(/\n+/).map(ot=>ot.replace(/\s+/g," ").trim()).filter(ot=>ot.length>0)),ie=fe.body.innerHTML.trim())}else T&&(We=String(T).split(/\n+/).map(pe=>pe.replace(/\s+/g," ").trim()).filter(pe=>pe.length>0));We.length===0&&(We=te.length>0?["(Illusztrált fejezet)"]:["(Üres fejezet)"]),ie||(ie=We.map(pe=>`<p${/^[–—―\-„«]/.test(pe)?' class="kryst-dialogue"':""}>${we(pe)}</p>`).join(`
`));const D=[];let xe=0;for(const pe of We){const fe=pe.match(/[^.!?…]+[.!?…]*|[^.!?…]+/g)||[pe];for(const Ie of fe){const $e=Ie.trim();$e&&(D.push({text:$e,startSec:xe*4,endSec:(xe+1)*4,speakerId:"narrator"}),xe++)}}return D.length===0&&D.push({text:We[0],startSec:0,endSec:4,speakerId:"narrator"}),{paragraphs:We,tokens:D,images:te,sanitizedHtml:ie,metadata:z}}function Nn(b){var B;if(!x||!$||he.length===0)return;const T=Math.max(0,Math.min(b,he.length-1)),q=he[T];if(x.src=q.src,x.alt=q.alt||"Illusztráció",Qe){const te=((B=i.getActiveBook())==null?void 0:B.title)||"Kötet";Qe.textContent=`🖼️ ${te} (${T+1}/${he.length})${q.alt?" · "+q.alt:""}`}$.innerHTML="",he.forEach((te,ue)=>{const z=document.createElement("button");z.type="button",z.className="chapter-media-thumb-btn"+(ue===T?" active":""),z.title=te.alt||`Kép #${ue+1}`,z.innerHTML=`<img src="${te.src}" alt="${(te.alt||"").replace(/"/g,"&quot;")}">`,z.addEventListener("click",ge=>{ge.stopPropagation(),Nn(ue)}),$.appendChild(z)})}function Zt(){const b=i.getState(),T=i.getActiveBook(),q=[],B=new Set;if(T&&(b.mode==="read"||b.mode==="read_listen")){T.coverUrl&&(B.add(T.coverUrl),q.push({src:T.coverUrl,alt:"Borító"}));const te=T.chapters[b.activeChapterIndex];te&&Array.isArray(te.images)&&te.images.forEach(ue=>{ue&&ue.src&&!B.has(ue.src)&&(B.add(ue.src),q.push(ue))})}he=q,!(b.mode==="read"||b.mode==="read_listen")&&Fe&&(Fe.style.display="none")}function Li(){R==null||R.addEventListener("click",b=>{b.stopPropagation(),Fe&&(Fe.style.display="none")}),Fe==null||Fe.addEventListener("contextmenu",b=>(b.preventDefault(),!1)),Fe==null||Fe.addEventListener("click",b=>b.stopPropagation()),Fe==null||Fe.addEventListener("dblclick",b=>b.stopPropagation())}function nn(b,T,q,B){ce&&(Ce&&(Ce.textContent=b),se&&(se.textContent=T),Se&&(Se.textContent=B?"⚠️":"💎",Se.style.animation=B?"none":"krystPulseGlow 1.3s ease-in-out infinite"),ae&&(ae.style.display="inline-flex"),ce.style.display="flex")}function hn(b=!1){_e&&(clearTimeout(_e),_e=null),ce&&(ce.style.display="none"),b&&(I=null,oe=null,ne=null)}function ft(b){try{const T=String(b||"").replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/,"").trim();if(!T||T.length<32)return null;const q=atob(T),B=new Uint8Array(q.length);for(let te=0;te<q.length;te++)B[te]=q.charCodeAt(te);return B.buffer}catch{return null}}async function Pt(b,T,q,B,te=0,ue=0){if(b.inPlay)return;if(!b.needsHydration&&b.chapters&&b.chapters.length>0){if(T==="listen"){const de=(q||"ferenc").toLowerCase();i.prepareBookForAudio(b,de,te,ue)}else T==="dream"?(i.stopAllAudio(!1),i.loadBook(b,te,ue),i.setMode(B==="stage_3d"?"audio_dream":"read_listen")):(i.stopAllAudio(!1),i.loadBook(b,te,ue),i.setMode("read"));Xt(i.getState().mode);return}const z=String(b.libraryKey||b.id),ge={itemType:b.sourceKind||b.type||"book",libraryKey:z,id:b.id,title:b.title,author:b.author,copyCode:b.copyCode,scrollToken:b.scrollToken,logId:b.logId,downloadLink:b.downloadLink,workId:b.workId};_e&&(clearTimeout(_e),_e=null),I=z,oe=ge,ne={openMode:T,voiceId:q,dreamChoice:B,chapterIndex:te,wordIndex:ue},nn("LETkristály kiolvasása...",`«${b.title}» betöltése az OPFS gyorsítótárból / P2P & Drive tárhelyről...`,!0,!1),_e=setTimeout(()=>{I===z&&nn("⏳ Lassú kapcsolat / P2P letöltés",`«${b.title}» még töltődik (nagy terjedelmű mű esetén több időt igényelhet). Várhatsz tovább, vagy átválthatsz a B-verzióra.`,!0,!0)},6e4),Ue({type:"KRYST_REQUEST_LIBRARY_ITEM_CONTENT",requestKey:z,descriptor:ge})}async function Vt(b,T="map"){if(!b.needsHydration&&b.imageUrl){if(T==="ebook"){const te=Ps(b);i.stopAllAudio(!1),i.loadBook(te,0,0),i.setMode("read")}else if(T==="audiobook"){const te=Ps(b);i.prepareBookForAudio(te,"ferenc",0,0)}else i.loadMap(b);Xt(i.getState().mode);return}const q=String(b.libraryKey||b.id),B={itemType:"map",libraryKey:q,id:b.id,title:b.title,fileId:b.fileId,rowIndex:b.rowIndex,isPendingPapat:!!b.isPendingPapat};_e&&(clearTimeout(_e),_e=null),I=q,oe=B,ne={openMode:T==="ebook"?"read":T==="audiobook"?"listen":"map",voiceId:T==="audiobook"?"ferenc":void 0},nn("Térkép betöltése a Fényasztalra...",`«${b.title}» betöltése az OPFS gyorsítótárból / Drive-ról...`,!0,!1),_e=setTimeout(()=>{I===q&&nn("⏳ Lassú térkép-betöltés",`«${b.title}» még töltődik. Várhatsz tovább, vagy megnyithatod a B-verzióban (klasszikus képnézőben).`,!0,!0)},6e4),Ue({type:"KRYST_REQUEST_LIBRARY_ITEM_CONTENT",requestKey:q,descriptor:B})}function Rt(b,T,q){const B=Array.isArray(T==null?void 0:T.chapters)&&T.chapters.length>0?T.chapters:T!=null&&T.bodyHtml?[{id:"ch_001",order:1,title:(T==null?void 0:T.title)||"1. Fejezet",html:T.bodyHtml}]:[],te={};T!=null&&T.genre&&(te.Műfaj=String(T.genre)),T!=null&&T.language&&(te.Nyelv=String(T.language));const ue=B.map((z,ge)=>{const de=String(z.title||`${ge+1}. Fejezet`),We=mt(String(z.html||z.content||""),z.plainText?String(z.plainText):void 0,T==null?void 0:T.embeddedImages);return Object.assign(te,We.metadata),{id:String(z.id||`ch_${ge+1}`),index:ge,title:de,paragraphs:We.paragraphs,tokens:We.tokens,images:We.images.length>0?We.images:void 0,html:We.sanitizedHtml}});if(ue.length===0){const z="A kézirat tartalma az OPFS Monk Lemezről töltődik...";ue.push({id:"ch_001",index:0,title:String((T==null?void 0:T.title)||"Kézirat"),paragraphs:[z],tokens:[{text:z,startSec:0,endSec:4,speakerId:"narrator"}],html:`<p>${we(z)}</p>`})}return{id:String((T==null?void 0:T.basicCode)||b),libraryKey:`monastery:${b}`,sourceKind:"monastery",workId:String(b),title:`${q?"🗑️ ":""}${String((T==null?void 0:T.title)||b)}`,author:String((T==null?void 0:T.authorName)||(T==null?void 0:T.author)||"Kalóz Szerző"),type:q?"scroll":(T==null?void 0:T.status)==="PUBLISHED_PRIORI"||T!=null&&T.basicCode?"crystal_book":"scroll",coverUrl:T!=null&&T.coverDataUrl?String(T.coverDataUrl):void 0,chapters:ue,metadata:Object.keys(te).length>0?te:void 0,hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc"}}function zt(b){if(!b||typeof b!="object")return;const T=new Map;Ut.forEach(D=>{D.id&&T.set(D.id,D),D.libraryKey&&T.set(D.libraryKey,D)});const q=new Map;kt.forEach(D=>{D.id&&q.set(D.id,D),D.libraryKey&&q.set(D.libraryKey,D),D.fileId&&q.set(`map:${D.fileId}`,D)});const B=[],te=new Set,ue=D=>{const xe=D.libraryKey&&T.get(D.libraryKey)||T.get(D.id);return xe&&!xe.needsHydration&&xe.chapters&&xe.chapters.length>0&&D.needsHydration?{...D,coverUrl:xe.coverUrl||D.coverUrl,chapters:xe.chapters,cachedInOpfs:!0,needsHydration:!1}:D};Array.isArray(b.pendingMonasteryWorks)&&b.pendingMonasteryWorks.forEach(D=>{var Ne,ot;if(!D||!D.workId)return;const xe=String(D.workId),pe=`monastery:${xe}`;if(te.has(pe))return;te.add(pe);const fe=Array.isArray((Ne=D.krystVault)==null?void 0:Ne.previewChapters)?D.krystVault.previewChapters:[],$e=fe.length>0?Rt(xe,{title:D.title,authorName:D.author||D.authorEmail,status:D.status,coverDataUrl:(ot=D.krystVault)==null?void 0:ot.coverDataUrl,chapters:fe},!!D.isAntipat):{id:xe,libraryKey:pe,sourceKind:"monastery",workId:xe,title:`${D.isAntipat?"🗑️ ":""}${String(D.title||xe)}`,author:String(D.author||D.authorEmail||"Kalóz Szerző"),type:D.isAntipat?"scroll":"crystal_book",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",needsHydration:!0};$e.libraryKey=pe,$e.sourceKind="monastery",$e.isUserOwned=!0,$e.statusLabel=String(D.status||""),$e.cachedInOpfs=!$e.needsHydration||!!D.cachedInOpfs,B.push(ue($e))}),Array.isArray(b.books)&&b.books.forEach(D=>{var $e,Ne;if(!D)return;const xe=String(D.downloadLink||D.krystWorkId||D.title||""),pe=String(D.krystWorkId||D.downloadLink||""),fe=`book:${xe}`;if(te.has(fe))return;te.add(fe);const Ie={id:pe||xe,libraryKey:fe,sourceKind:"book",isUserOwned:!0,downloadLink:String(D.downloadLink||""),workId:pe,title:String(D.title||"Névtelen Könyv"),author:String(D.author||"Ismeretlen"),type:"crystal_book",coverUrl:($e=D.krystVault)!=null&&$e.coverDataUrl?String(D.krystVault.coverDataUrl):void 0,chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};if(Array.isArray((Ne=D.krystVault)==null?void 0:Ne.previewChapters)&&D.krystVault.previewChapters.length>0){const ot=Rt(Ie.id,{workId:Ie.id,basicCode:D.downloadLink,title:D.title,authorName:D.author,status:"PUBLISHED_PRIORI",coverDataUrl:D.krystVault.coverDataUrl,chapters:D.krystVault.previewChapters},!1);Ie.chapters=ot.chapters,Ie.needsHydration=!1,Ie.cachedInOpfs=!0}B.push(ue(Ie))}),Array.isArray(b.copies)&&b.copies.forEach(D=>{var Ie,$e;if(!D)return;const xe=String(D.code||""),pe=`copy:${xe||D.title}`;if(te.has(pe))return;te.add(pe);const fe={id:`copy_${xe||D.title}`,libraryKey:pe,sourceKind:"copy",isUserOwned:!0,inPlay:!!D.inPlay,copyCode:xe,workId:String(D.krystWorkId||(xe.length>=6?xe.substring(0,6):"")),title:String(D.title||"Névtelen Másolat"),author:String(D.author||"Ismeretlen"),type:"copy",coverUrl:(Ie=D.krystVault)!=null&&Ie.coverDataUrl?String(D.krystVault.coverDataUrl):void 0,chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};if(Array.isArray(($e=D.krystVault)==null?void 0:$e.previewChapters)&&D.krystVault.previewChapters.length>0){const Ne=Rt(fe.id,{workId:fe.id,title:D.title,authorName:D.author,status:"PUBLISHED_PRIORI",coverDataUrl:D.krystVault.coverDataUrl,chapters:D.krystVault.previewChapters},!1);fe.chapters=Ne.chapters,fe.type="copy",fe.needsHydration=!1,fe.cachedInOpfs=!0}B.push(ue(fe))}),Array.isArray(b.scrolls)&&b.scrolls.forEach(D=>{if(!D)return;const xe=String(D.token||`${D.title}_${D.fejezet}`),pe=`scroll:${xe}`;if(te.has(pe))return;te.add(pe);const fe={id:`scroll_${xe}`,libraryKey:pe,sourceKind:"scroll",isUserOwned:!0,scrollToken:String(D.token||""),copyCode:String(D.copyCode||""),workId:String(D.krystWorkId||""),chapterLabel:String(D.fejezet||""),title:`${String(D.title||"Tekercs")} — ${String(D.fejezet||"")}`,author:String(D.author||"Tekercsmester"),type:"scroll",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};B.push(ue(fe))}),Array.isArray(b.logs)&&b.logs.forEach(D=>{if(!D||!D.id)return;const xe=String(D.id),pe=`log:${xe}`;if(te.has(pe))return;te.add(pe);const fe={id:`log_${xe}`,libraryKey:pe,sourceKind:"log",isUserOwned:!0,logId:xe,chapterLabel:`Napló ID: ${xe}`,title:String(D.name||`Hajónapló (${xe})`),author:"Hajónapló Archívum",type:"scroll",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!!D.cachedInOpfs,needsHydration:!0};B.push(ue(fe))});const z=[],ge=new Set;[...Array.isArray(b.maps)?b.maps.map(D=>({...D,_pendingPapat:!1})):[],...Array.isArray(b.pendingMaps)?b.pendingMaps.map(D=>({...D,_pendingPapat:!0})):[]].forEach(D=>{if(!D||!D.fileId&&!D.identifier)return;const xe=String(D.fileId||D.identifier),pe=`map:${xe}`;if(ge.has(pe))return;ge.add(pe);const fe=q.get(pe)||q.get(`map_${xe}`);if(fe&&!fe.needsHydration&&fe.imageUrl){z.push({...fe,libraryKey:pe,isUserOwned:!0,cachedInOpfs:!0,needsHydration:!1,isPendingPapat:!!D._pendingPapat});return}const Ie=String(D.identifier||xe),$e=D.date?new Date(D.date).toLocaleDateString("hu-HU"):"";z.push({id:`map_${xe}`,libraryKey:pe,fileId:String(D.fileId||""),isUserOwned:!0,cachedInOpfs:!!D.cachedInOpfs,needsHydration:!D.cachedImageUrl,uploadedAt:$e,status:String(D.status||(D._pendingPapat?"elbírálás alatt":"feltöltve")),rowIndex:typeof D.rowIndex=="number"?D.rowIndex:void 0,isPendingPapat:!!D._pendingPapat,title:D._pendingPapat?`⚜️ ${Ie}`:Ie,imageUrl:D.cachedImageUrl?String(D.cachedImageUrl):"",description:D._pendingPapat?`Feltöltő: ${D.email||"Kalóz"} (Papát elbírálásra vár)`:$e?`Saját hajózási térkép · Feltöltve: ${$e}`:"Saját hajózási térkép",anchors:Array.isArray(D.anchors)?D.anchors:[]})});const We=Ut.filter(D=>!D.isUserOwned&&!(D.libraryKey&&te.has(D.libraryKey)));Ut.splice(0,Ut.length,...B,...We);const ie=kt.filter(D=>!D.isUserOwned&&!(D.libraryKey&&ge.has(D.libraryKey)));kt.splice(0,kt.length,...z,...ie),ye=!0,He()}function En(){let b="";const T=new URLSearchParams(window.location.search),q=T.get("workId")||"",B=T.get("trash")==="1";Li(),Ee==null||Ee.addEventListener("click",z=>{z.stopPropagation(),hn(!0)}),ae==null||ae.addEventListener("click",z=>{z.stopPropagation(),oe&&Ue({type:"KRYST_FALLBACK_TO_LEGACY_READER",descriptor:oe,reason:"user_fallback"}),hn(!0)});const te=z=>{var fe;const ge=String((z==null?void 0:z.workId)||((fe=z==null?void 0:z.bookPackage)==null?void 0:fe.workId)||q||"").trim();if(!ge)return;const de=(z==null?void 0:z.bookPackage)||null;if(!de)return;const We=Array.isArray(de.chapters)?de.chapters:[],ie=We.reduce((Ie,$e)=>Ie+String($e.html||$e.content||$e.plainText||"").length,0),D=`${ge}::${de.updatedAt||""}::${We.length}::${String(de.bodyHtml||"").length}::${ie}`;if(D===b)return;b=D;const xe=Rt(ge,de,B);xe.isUserOwned=!0,xe.cachedInOpfs=!0,xe.needsHydration=!1;const pe=Ut.findIndex(Ie=>Ie.id===xe.id||xe.libraryKey&&Ie.libraryKey===xe.libraryKey);pe>=0?Ut[pe]=xe:Ut.unshift(xe),He(),i.loadBook(xe,0,0),i.setMode("read"),k&&(k.textContent=`📖 OPFS Kézirat megnyitva: ${xe.title} (${xe.chapters.length} fejezet)`)},ue=async z=>{const ge=String((z==null?void 0:z.requestKey)||(z==null?void 0:z.libraryKey)||"");if(_e&&(clearTimeout(_e),_e=null),!(z!=null&&z.success)||z!=null&&z.error){const Ie=String((z==null?void 0:z.error)||"A LETkristály tartalma jelenleg nem érhető el (pl. P2P letöltés vagy hálózati hiba).");z!=null&&z.descriptor&&(oe=z.descriptor),nn("Hiba a LETkristály betöltésekor",`${Ie} Megpróbálhatod megnyitni a B-verzióban (klasszikus olvasóban).`,!0,!0);return}const de=I===ge&&ne?ne:{openMode:z.itemKind==="map"?"map":"read"};if(z.itemKind==="map"){const Ie=String(z.imageUrl||z.dataUrl||"").trim();if(!Ie){nn("Üres térkép adat","A térképadat nem tartalmazott megjeleníthető képet.",!0,!0);return}const $e=Ie.indexOf("data:image")===0||Ie.indexOf("http")===0?Ie:`data:image/png;base64,${Ie}`;let Ne=kt.find(lt=>ge&&lt.libraryKey===ge||z.id&&lt.id===z.id||z.fileId&&lt.fileId===z.fileId);Ne?Ne.imageUrl=$e:(Ne={id:String(z.id||`map_${z.fileId||Date.now()}`),libraryKey:ge||`map:${z.fileId||Date.now()}`,fileId:z.fileId?String(z.fileId):void 0,isUserOwned:!0,title:String(z.title||"Hajózási Térkép"),imageUrl:$e,description:String(z.description||"Felhasználói térkép a LETkristály Adattárból"),anchors:[]},kt.unshift(Ne));const ot=ft($e);if(ot){const lt=Nc(ot,$e);lt&&(Array.isArray(lt.anchors)&&lt.anchors.length>0&&(Ne.anchors=lt.anchors),lt.baseMapGeometry&&(Ne.baseMapGeometry=lt.baseMapGeometry),lt.elevationLayer&&(Ne.elevationLayer=lt.elevationLayer),lt.vectorZoneLayer&&(Ne.vectorZoneLayer=lt.vectorZoneLayer),lt.narrativeLayer&&(Ne.narrativeLayer=lt.narrativeLayer),lt.expeditionState&&(Ne.expeditionState=lt.expeditionState),lt.hierarchy&&(Ne.hierarchy=lt.hierarchy),lt.canonicalWorldGate&&(Ne.canonicalWorldGate=lt.canonicalWorldGate),lt.description&&(Ne.description=lt.description))}Ne.cachedInOpfs=!0,Ne.needsHydration=!1,He(),hn(!0);const $t=de.openMode==="read"?"ebook":de.openMode==="listen"?"audiobook":"map";await Vt(Ne,$t);return}const We=z.embeddedImages&&typeof z.embeddedImages=="object"?z.embeddedImages:void 0;let ie;if(z.coverDataUrl){const Ie=String(z.coverDataUrl).trim();ie=Ie.indexOf("data:")===0||Ie.indexOf("http")===0?Ie:`data:image/png;base64,${Ie}`}const D=Array.isArray(z.chapters)&&z.chapters.length>0?z.chapters:z.htmlContent?[{id:"ch_001",title:z.chapterLabel||z.title||"1. Fejezet",html:String(z.htmlContent)}]:[],xe={};z!=null&&z.metadata&&typeof z.metadata=="object"&&Object.entries(z.metadata).forEach(([Ie,$e])=>{$e&&(xe[Ie]=String($e))});const pe=D.map((Ie,$e)=>{const Ne=mt(String(Ie.html||Ie.content||""),Ie.plainText?String(Ie.plainText):void 0,We);return Object.assign(xe,Ne.metadata),{id:String(Ie.id||`ch_${$e+1}`),index:$e,title:String(Ie.title||`${$e+1}. Fejezet`),paragraphs:Ne.paragraphs,tokens:Ne.tokens,images:Ne.images.length>0?Ne.images:void 0,html:Ne.sanitizedHtml}});if(pe.length===0){nn("Üres tartalom","A kért LETkristály nem tartalmazott olvasható fejezetet.",!0,!0);return}let fe=Ut.find(Ie=>ge&&Ie.libraryKey===ge||z.id&&Ie.id===z.id);fe?(fe.chapters=pe,ie&&(fe.coverUrl=ie),Object.keys(xe).length>0&&(fe.metadata=xe),fe.cachedInOpfs=!0,fe.needsHydration=!1):(fe={id:String(z.id||ge||`item_${Date.now()}`),libraryKey:ge||String(z.id||`item_${Date.now()}`),sourceKind:z.itemKind||"book",isUserOwned:!0,title:String(z.title||"Olvasmány"),author:String(z.author||"Kalóz Szerző"),type:z.itemKind==="scroll"||z.itemKind==="log"?"scroll":z.itemKind==="copy"?"copy":"crystal_book",coverUrl:ie,chapters:pe,metadata:Object.keys(xe).length>0?xe:void 0,hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",cachedInOpfs:!0,needsHydration:!1},Ut.unshift(fe)),He(),hn(!0),await Pt(fe,de.openMode==="listen"||de.openMode==="dream"?de.openMode:"read",de.voiceId,de.dreamChoice,de.chapterIndex||0,de.wordIndex||0)};window.addEventListener("message",z=>{const ge=z.data;if(!(!ge||typeof ge!="object")){if(ge.type==="KRYST_STOP_ALL_AUDIO"){i.stopAllAudio(!1);return}if(ge.type==="KRYST_LOAD_MONASTERY_WORK")i.stopAllAudio(!1),te(ge);else if(ge.type==="KRYST_PING_READER")Ue({type:"KRYST_READER_READY",version:"3.3-library-sync",workId:q});else if(ge.type==="KRYST_SYNC_USER_LIBRARY"&&ge.catalog)zt(ge.catalog);else if(ge.type==="KRYST_LOAD_LIBRARY_ITEM_CONTENT")ue(ge);else if(ge.type==="KRYST_OPEN_LIBRARY_ITEM"){i.stopAllAudio(!1),ge.catalog&&zt(ge.catalog);const de=ge.descriptor||ge,We=String(de.libraryKey||"");if(de.itemType==="map"){let ie=kt.find(D=>We&&D.libraryKey===We||de.fileId&&D.fileId===de.fileId||de.id&&D.id===de.id);if(!ie){const D=String(de.fileId||de.id||Date.now());ie={id:String(de.id||`map_${D}`),libraryKey:We||`map:${D}`,fileId:de.fileId?String(de.fileId):void 0,isUserOwned:!0,isPendingPapat:!!de.isPendingPapat,title:String(de.title||"Hajózási Térkép"),imageUrl:"",description:"Saját hajózási térkép",anchors:[],needsHydration:!0},kt.unshift(ie),He()}ge.contentPayload?ue({...ge.contentPayload,success:!0,itemKind:"map",requestKey:ie.libraryKey||ie.id}):Vt(ie,"map")}else{let ie=Ut.find(D=>We&&D.libraryKey===We||de.id&&D.id===de.id||de.copyCode&&D.copyCode===de.copyCode||de.scrollToken&&D.scrollToken===de.scrollToken||de.logId&&D.logId===de.logId||de.downloadLink&&D.downloadLink===de.downloadLink);if(!ie){const D=We||`${de.itemType||"book"}:${de.copyCode||de.scrollToken||de.logId||de.downloadLink||de.id||Date.now()}`;ie={id:String(de.id||D),libraryKey:D,sourceKind:de.itemType||"book",isUserOwned:!0,copyCode:de.copyCode,scrollToken:de.scrollToken,logId:de.logId,downloadLink:de.downloadLink,workId:de.workId,title:String(de.title||"Olvasmány"),author:String(de.author||"Kalóz Szerző"),type:de.itemType==="scroll"||de.itemType==="log"?"scroll":de.itemType==="copy"?"copy":"crystal_book",chapters:[],hasMultiVoiceMaster:!1,defaultNarratorVoice:"ferenc",needsHydration:!0},Ut.unshift(ie),He()}ge.contentPayload?ue({...ge.contentPayload,success:!0,requestKey:ie.libraryKey||ie.id}):Pt(ie,"read")}}}});try{const z=localStorage.getItem("kryst_user_library_catalog_v1");if(z){const ge=JSON.parse(z);zt(ge)}}catch{}q&&Ue({type:"KRYST_REQUEST_MONASTERY_WORK",workId:q,target:"reader",mode:"readonly"}),Ue({type:"KRYST_READER_READY",version:"3.3-library-sync",workId:q}),Ue({type:"KRYST_REQUEST_USER_LIBRARY"})}i.setStatusCallback(b=>{const T=c.querySelector(".display-main-line"),q=c.querySelector(".display-sub-line"),B=i.getActiveBook();T&&B&&(T.textContent=B.title.toUpperCase()),q&&(q.textContent=b)}),window.addEventListener("pagehide",()=>i.stopAllAudio(!1)),window.addEventListener("beforeunload",()=>i.stopAllAudio(!1)),Kn(),tr(),kr(),Ci(),nt(),Yt(),En(),He(),nr("browse"),console.log("💎 [LET-Library Machine v3.2 Master Final] Sikeresen inicializálva a professzionális térképolvasóval!")});
