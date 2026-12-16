import{B as d,D as h,F as D,H as Ce,J as G,K as ae,L as Se,M as L,N as Te,O as ee,P as n,Q as i,R as r,S as Me,T as j,U as le,V as Ee,W as ce,X as Le,Y as $,Z as De,_ as ze,b as ve,c as R,d as q,et as Ie,f as Ve,g as Re,j as Y,k as _,m as fe,p as He,q as re,r as qe,t as Q,u as be,v as H,y as ye,z as Z}from"./client.JNghZhR3.js";import"./disclose-version.DwdwGuwu.js";import{n as W,t as J}from"./translation.CItIyv81.js";import{t as oe}from"./musicConfig.FHOoynvF.js";import{t as I}from"./Icon.Bj78s-cS.js";import"./tea-icons.zs8fm-uW.js";import{n as Be,r as Ae,t as Ke}from"./transition.w296G1le.js";import{n as Ne,t as y}from"./musicPlayerStore.LfBPsyV4.js";import{a as Xe,c as je,i as Ue,l as se,n as Fe,o as Ye,r as Oe,s as We,t as Je}from"./SidebarTrackInfo.CkEcoXmO.js";Le();var Qe=_('<div class="fab-music-panel card-base shadow-xl rounded-2xl p-4 w-[20rem] max-w-[80vw] svelte-1lty5dg"><div class="fab-music-header svelte-1lty5dg"><!> <!></div> <!> <!> <!></div>');function Ze(x,e){$(e,!0);let t=ce(Ee(y.getState())),o=ce(!1);function l(c){const E=c;E.detail&&le(t,E.detail,!0)}ve(()=>{window.addEventListener("music-sidebar:state",l)}),ye(()=>{typeof window<"u"&&window.removeEventListener("music-sidebar:state",l)});function s(){y.toggle()}function k(){y.prev()}function g(){y.next()}function p(){y.toggleMode()}function a(){le(o,!n(o))}function m(c){y.playIndex(c)}function u(c){y.seek(c)}function v(){y.toggleMute()}function C(c){y.setVolume(c)}var w=Qe(),b=r(w),P=r(b);Ue(P,{get currentSong(){return n(t).currentSong},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading}}),Je(d(P,2),{get currentSong(){return n(t).currentSong},get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},get volume(){return n(t).volume},get isMuted(){return n(t).isMuted},onToggleMute:v,onSetVolume:C}),i(b);var M=d(b,2);Fe(M,{get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},onSeek:u});var z=d(M,2);Xe(z,{get isPlaying(){return n(t).isPlaying},get isShuffled(){return n(t).isShuffled},get repeatMode(){return n(t).isRepeating},onToggleMode:p,onPrev:k,onNext:g,onTogglePlay:s,onTogglePlaylist:a}),Oe(d(z,2),{get playlist(){return n(t).playlist},get currentIndex(){return n(t).currentIndex},get isPlaying(){return n(t).isPlaying},get show(){return n(o)},onClose:a,onPlaySong:m}),i(w),h(x,w),G()}var Ge=_('<div class="flex-1 min-w-0"><div class="text-sm font-medium text-90 truncate"> </div> <div class="text-xs text-50 truncate"> </div></div>'),$e=_('<div class="text-xs text-30 mt-1"> </div>'),et=_('<div class="flex-1 min-w-0"><div class="song-title text-lg font-bold text-90 truncate mb-1"> </div> <div class="song-artist text-sm text-50 truncate"> </div> <!></div>');function de(x,e){$(e,!0);const t=Q(e,"showTime",3,!1),o=Q(e,"size",3,"mini");function l(a){return!Number.isFinite(a)||a<0?"0:00":`${Math.floor(a/60)}:${Math.floor(a%60).toString().padStart(2,"0")}`}var s=ee(),k=Z(s),g=a=>{var m=Ge(),u=r(m),v=r(u,!0);i(u);var C=d(u,2),w=r(C,!0);i(C),i(m),D(()=>{j(v,e.song.title),j(w,e.song.artist)}),h(a,m)},p=a=>{var m=et(),u=r(m),v=r(u,!0);i(u);var C=d(u,2),w=r(C,!0);i(C);var b=d(C,2),P=M=>{var z=$e(),c=r(z);i(z),D((E,U)=>j(c,`${E??""} / ${U??""}`),[()=>l(e.currentTime),()=>l(e.duration)]),h(M,z)};H(b,M=>{t()&&M(P)}),i(m),D(()=>{j(v,e.song.title),j(w,e.song.artist)}),h(a,m)};H(k,a=>{o()==="mini"?a(g):a(p,-1)}),h(x,s),G()}var tt=_('<!> <div class="flex-1 min-w-0 cursor-pointer" role="button" tabindex="0"><!></div> <div class="flex items-center gap-1"><button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button> <button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button></div>',1),nt=_('<div class="flex items-center gap-1"><button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button> <button><!></button></div>'),it=_("<!> <!> <!>",1),rt=_("<div><!></div>");function he(x,e){$(e,!0);const t=Q(e,"size",3,"mini"),o=Q(e,"showControls",3,!1),l=Q(e,"showPlaylist",3,!1);var s=rt(),k=r(s),g=a=>{var m=tt(),u=Z(m);se(u,{get cover(){return e.song.cover},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"mini",interactive:!0,get onclick(){return e.onCoverClick}});var v=d(u,2);de(r(v),{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},size:"mini"}),i(v);var C=d(v,2),w=r(C);I(r(w),{icon:"material-symbols:visibility-off",class:"text-lg"}),i(w);var b=d(w,2);I(r(b),{icon:"material-symbols:expand-less",class:"text-lg"}),i(b),i(C),D((P,M)=>{R(v,"aria-label",P),R(w,"title",M)},[()=>J(W.musicPlayerExpand),()=>J(W.musicPlayerHide)]),L("click",v,function(...P){e.onInfoClick?.apply(this,P)}),L("keydown",v,P=>{(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),e.onInfoClick?.())}),L("click",w,P=>{P.stopPropagation(),e.onHideClick?.()}),L("click",b,P=>{P.stopPropagation(),e.onExpandClick?.()}),h(a,m)},p=a=>{var m=it(),u=Z(m);se(u,{get cover(){return e.song.cover},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"expanded"});var v=d(u,2);de(v,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},showTime:!0,size:"expanded"});var C=d(v,2),w=b=>{var P=nt(),M=r(P);I(r(M),{icon:"material-symbols:visibility-off",class:"text-lg"}),i(M);var z=d(M,2);let c;I(r(z),{icon:"material-symbols:queue-music",class:"text-lg"}),i(z),i(P),D((E,U)=>{R(M,"title",E),c=q(z,1,"btn-plain w-8 h-8 rounded-lg flex items-center justify-center",null,c,{"text-[var(--primary)]":l()}),R(z,"title",U)},[()=>J(W.musicPlayerHide),()=>J(W.musicPlayerPlaylist)]),L("click",M,function(...E){e.onHideClick?.apply(this,E)}),L("click",z,function(...E){e.onPlaylistClick?.apply(this,E)}),h(b,P)};H(C,b=>{o()&&b(w)}),h(a,m)};H(k,a=>{t()==="mini"?a(g):a(p,-1)}),i(s),D(()=>q(s,1,Ve(t()==="mini"?"flex items-center gap-3 mb-0":"flex items-center gap-4 mb-4"))),h(x,s),G()}Y(["click","keydown"]);var at=_("<div><!></div>");function ot(x,e){var t=at();let o;he(r(t),{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"mini",get onCoverClick(){return e.onCoverClick},get onInfoClick(){return e.onInfoClick},get onHideClick(){return e.onHideClick},get onExpandClick(){return e.onExpandClick}}),i(t),D(()=>o=q(t,1,"mini-player card-base shadow-xl rounded-2xl p-3 absolute bottom-0 right-0 w-70 svelte-g9ac72",null,o,{"mini-enter":!e.isHidden,"mini-leave":e.isHidden,"pointer-events-none":e.isHidden})),h(x,t)}var ge=_("<button><!></button>");function me(x,e){const t=Q(e,"repeatMode",3,0),o=Q(e,"disabled",3,!1);var l=ee(),s=Z(l),k=p=>{var a=ge();let m;I(r(a),{icon:"material-symbols:shuffle",class:"text-lg"}),i(a),D(()=>{m=q(a,1,"w-10 h-10 rounded-lg",null,m,{"btn-regular":e.isActive,"btn-plain":!e.isActive}),a.disabled=o()}),L("click",a,function(...u){e.onclick?.apply(this,u)}),h(p,a)},g=p=>{var a=ge();let m;var u=r(a),v=b=>{I(b,{icon:"material-symbols:repeat-one",class:"text-lg"})},C=b=>{I(b,{icon:"material-symbols:repeat",class:"text-lg"})},w=b=>{I(b,{icon:"material-symbols:repeat",class:"text-lg opacity-50"})};H(u,b=>{t()===1?b(v):t()===2?b(C,1):b(w,-1)}),i(a),D(()=>m=q(a,1,"w-10 h-10 rounded-lg",null,m,{"btn-regular":e.isActive,"btn-plain":!e.isActive})),L("click",a,function(...b){e.onclick?.apply(this,b)}),h(p,a)};H(s,p=>{e.mode==="shuffle"?p(k):p(g,-1)}),h(x,l)}Y(["click"]);var lt=_('<div class="controls flex items-center justify-center gap-2 mb-4"><!> <!> <!> <!> <!></div>');function st(x,e){var t=lt(),o=r(t);me(o,{mode:"shuffle",get isActive(){return e.isShuffled},get onclick(){return e.onShuffleClick}});var l=d(o,2);Ye(l,{get onclick(){return e.onPrevClick},disabled:!1});var s=d(l,2);We(s,{get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},get onclick(){return e.onPlayClick}});var k=d(s,2);je(k,{get onclick(){return e.onNextClick},disabled:!1});var g=d(k,2);{let p=re(()=>e.isRepeating>0);me(g,{mode:"repeat",get isActive(){return n(p)},get repeatMode(){return e.isRepeating},get onclick(){return e.onRepeatClick}})}i(t),h(x,t)}var ut=_('<div class="progress-bar flex-1 h-2 bg-(--btn-regular-bg) rounded-full cursor-pointer" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><div class="h-full bg-(--primary) rounded-full transition-all duration-100"></div></div>');function ct(x,e){$(e,!0);var t=ut(),o=r(t);i(t),D(l=>{R(t,"aria-label",l),R(t,"aria-valuenow",e.duration>0?e.currentTime/e.duration*100:0),be(o,`width: ${e.duration>0?e.currentTime/e.duration*100:0}%`)},[()=>J(W.musicPlayerProgress)]),L("click",t,function(...l){e.onclick?.apply(this,l)}),L("keydown",t,function(...l){e.onkeydown?.apply(this,l)}),h(x,t),G()}Y(["click","keydown"]);var dt=_('<div class="progress-section mb-4"><!></div>');function gt(x,e){var t=dt();ct(r(t),{get currentTime(){return e.currentTime},get duration(){return e.duration},get onclick(){return e.onProgressClick},get onkeydown(){return e.onProgressKeyDown}}),i(t),h(x,t)}var mt=_('<button class="btn-plain w-8 h-8 rounded-lg"><!></button>');function vt(x,e){var t=mt(),o=r(t),l=g=>{I(g,{icon:"material-symbols:volume-off",class:"text-lg"})},s=g=>{I(g,{icon:"material-symbols:volume-down",class:"text-lg"})},k=g=>{I(g,{icon:"material-symbols:volume-up",class:"text-lg"})};H(o,g=>{e.isMuted||e.volume===0?g(l):e.volume<.5?g(s,1):g(k,-1)}),i(t),L("click",t,function(...g){e.onclick?.apply(this,g)}),h(x,t)}Y(["click"]);var ft=_('<div class="flex-1 h-2 bg-(--btn-regular-bg) rounded-full cursor-pointer touch-none" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><div></div></div>');function bt(x,e){var t=ft(),o=r(t);let l;i(t),He(t,s=>e.volumeBarRef?.(s)),D(()=>{R(t,"aria-label",e.ariaLabel),R(t,"aria-valuenow",e.volume*100),l=q(o,1,"h-full bg-(--primary) rounded-full transition-all",null,l,{"duration-100":!e.isVolumeDragging,"duration-0":e.isVolumeDragging}),be(o,`width: ${e.volume*100}%`)}),L("pointerdown",t,function(...s){e.onpointerdown?.apply(this,s)}),L("keydown",t,function(...s){e.onkeydown?.apply(this,s)}),h(x,t)}Y(["pointerdown","keydown"]);var yt=_('<div class="bottom-controls flex items-center gap-2"><!> <!> <!></div>');function ht(x,e){var t=yt(),o=r(t);vt(o,{get volume(){return e.volume},get isMuted(){return e.isMuted},get onclick(){return e.onVolumeButtonClick}});var l=d(o,2);{let k=re(()=>e.isMuted?0:e.volume);bt(l,{get volume(){return n(k)},get isVolumeDragging(){return e.isVolumeDragging},get volumeBarRef(){return e.volumeBarRef},get onpointerdown(){return e.onSliderPointerDown},get onkeydown(){return e.onSliderKeyDown},get ariaLabel(){return e.ariaLabel}})}var s=d(l,2);Me(s,()=>e.children??Ie),i(t),h(x,t)}var xt=_('<button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button>'),kt=_("<div><!> <!> <!> <!></div>");function wt(x,e){$(e,!0);var t=kt();let o;var l=r(t);he(l,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"expanded",showControls:!0,get showPlaylist(){return e.showPlaylist},get onHideClick(){return e.onHideClick},get onPlaylistClick(){return e.onPlaylistClick}});var s=d(l,2);gt(s,{get currentTime(){return e.currentTime},get duration(){return e.duration},get onProgressClick(){return e.onProgressClick},get onProgressKeyDown(){return e.onProgressKeyDown}});var k=d(s,2);st(k,{get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},get isShuffled(){return e.isShuffled},get isRepeating(){return e.isRepeating},get canSkip(){return e.canSkip},get onPlayClick(){return e.onPlayClick},get onPrevClick(){return e.onPrevClick},get onNextClick(){return e.onNextClick},get onShuffleClick(){return e.onShuffleClick},get onRepeatClick(){return e.onRepeatClick}});var g=d(k,2);{let p=re(()=>J(W.musicPlayerVolume));ht(g,{get volume(){return e.volume},get isMuted(){return e.isMuted},get isVolumeDragging(){return e.isVolumeDragging},get volumeBarRef(){return e.volumeBarRef},get onVolumeButtonClick(){return e.onVolumeButtonClick},get onSliderPointerDown(){return e.onSliderPointerDown},get onSliderKeyDown(){return e.onSliderKeyDown},get ariaLabel(){return n(p)},children:(a,m)=>{var u=xt();I(r(u),{icon:"material-symbols:expand-more",class:"text-lg"}),i(u),D(v=>R(u,"title",v),[()=>J(W.musicPlayerCollapse)]),L("click",u,function(...v){e.onCollapseClick?.apply(this,v)}),h(a,u)},$$slots:{default:!0}})}i(t),D(()=>o=q(t,1,"expanded-player card-base shadow-xl rounded-2xl p-4 transition-all duration-500 ease-in-out absolute bottom-0 right-0 w-80",null,o,{"opacity-0":e.isHidden,"scale-95":e.isHidden,"pointer-events-none":e.isHidden})),h(x,t),G()}Y(["click"]);var Pt=_('<span class="text-sm text-[var(--content-meta)]"> </span>'),_t=_('<div role="button" tabindex="0"><div class="w-6 h-6 flex items-center justify-center"><!></div> <div class="w-10 h-10 rounded-lg overflow-hidden bg-[var(--btn-regular-bg)] flex-shrink-0"><img decoding="async" class="w-full h-full object-cover"/></div> <div class="flex-1 min-w-0"><div> </div> <div> </div></div></div>');function pt(x,e){$(e,!0);const t=Q(e,"lazy",3,!0);var o=_t();let l;var s=r(o),k=r(s),g=c=>{I(c,{icon:"material-symbols:graphic-eq",class:"text-[var(--primary)] animate-pulse"})},p=c=>{I(c,{icon:"material-symbols:pause",class:"text-[var(--primary)]"})},a=c=>{var E=Pt(),U=r(E,!0);i(E),D(()=>j(U,e.index+1)),h(c,E)};H(k,c=>{e.isCurrent&&e.isPlaying?c(g):e.isCurrent?c(p,1):c(a,-1)}),i(s);var m=d(s,2),u=r(m);i(m);var v=d(m,2),C=r(v);let w;var b=r(C,!0);i(C);var P=d(C,2);let M;var z=r(P,!0);i(P),i(v),i(o),D(c=>{l=q(o,1,"playlist-item flex items-center gap-3 p-3 hover:bg-[var(--btn-plain-bg-hover)] cursor-pointer transition-colors",null,l,{"bg-[var(--btn-plain-bg)]":e.isCurrent,"text-[var(--primary)]":e.isCurrent}),R(o,"aria-label",`播放 ${e.song.title??""} - ${e.song.artist??""}`),R(u,"src",c),R(u,"alt",e.song.title),R(u,"loading",t()?"lazy":"eager"),w=q(C,1,"font-medium truncate",null,w,{"text-[var(--primary)]":e.isCurrent,"text-90":!e.isCurrent}),j(b,e.song.title),M=q(P,1,"text-sm text-[var(--content-meta)] truncate",null,M,{"text-[var(--primary)]":e.isCurrent}),j(z,e.song.artist)},[()=>Ne(e.song.cover||"/favicon/favicon.ico")]),L("click",o,function(...c){e.onclick?.apply(this,c)}),L("keydown",o,c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),e.onclick())}),h(x,o),G()}Y(["click","keydown"]);var Ct=_('<div class="playlist-panel card-base-transparent fixed bottom-70 right-4 w-80 max-h-96 overflow-hidden z-50 svelte-1v267om"><div class="playlist-header flex items-center justify-between p-4 border-b border-(--line-divider)"><h3 class="text-lg font-semibold text-90"> </h3> <button class="btn-plain w-8 h-8 rounded-lg"><!></button></div> <div class="playlist-content overflow-y-auto max-h-80 hide-scrollbar" role="presentation"></div></div>');function St(x,e){$(e,!0);var t=ee(),o=Z(t),l=s=>{var k=Ct(),g=r(k),p=r(g),a=r(p,!0);i(p);var m=d(p,2);I(r(m),{icon:"material-symbols:close",class:"text-lg"}),i(m),i(g);var u=d(g,2);Re(u,21,()=>e.playlist,ze,(v,C,w)=>{{let b=re(()=>w===e.currentIndex);pt(v,{get song(){return n(C)},index:w,get isCurrent(){return n(b)},get isPlaying(){return e.isPlaying},onclick:()=>e.onPlaySong(w),lazy:w!==0})}}),i(u),i(k),D(v=>j(a,v),[()=>J(W.musicPlayerPlaylist)]),L("click",m,function(...v){e.onClose?.apply(this,v)}),fe(3,k,()=>Be,()=>({duration:300,axis:"y"})),h(s,k)};H(o,s=>{e.show&&s(l)}),h(x,t),G()}Y(["click"]);var Tt=_('<div class="fixed bottom-20 right-4 z-60 max-w-sm"><div class="bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up"><!> <span class="text-sm flex-1"> </span> <button class="text-white/80 hover:text-white transition-colors"><!></button></div></div>'),Mt=_('<div class="music-player-fab-anchor fixed z-55"><div class="music-player-fab-shell"><!></div></div>'),Et=_("<div><div><!></div> <!> <!> <!></div>"),Lt=_(`<!> <!> <style>.music-player-fab-anchor {
			right: var(--fab-group-right, 1.5rem);
			bottom: calc(
				var(--fab-group-bottom, 10rem) +
					(
						var(--fab-button-size, 3rem) *
							var(--fab-visible-count, 1)
					) +
					(
						var(--fab-group-gap, 0.5rem) *
							(var(--fab-visible-count, 1) - 1)
					) +
					var(--fab-quick-menu-offset, 0px)
			);
			width: 0;
			height: 0;
			pointer-events: none;
		}

		.music-player-fab-shell {
			position: absolute;
			right: 0;
			bottom: 0.75rem;
			transform-origin: bottom right;
			pointer-events: auto;
			will-change: transform, opacity;
		}

		.orb-player-container {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		.orb-enter {
			animation: orbElasticIn 460ms cubic-bezier(0.22, 1.25, 0.36, 1)
				forwards;
		}

		.orb-leave {
			animation: orbElasticOut 360ms cubic-bezier(0.4, 0, 1, 1) forwards;
		}

		@keyframes orbElasticIn {
			0% {
				opacity: 0;
				transform: translateX(0) scale(0.55);
			}
			70% {
				opacity: 1;
				transform: translateX(0) scale(1.12);
			}
			100% {
				opacity: 1;
				transform: translateX(0) scale(1);
			}
		}

		@keyframes orbElasticOut {
			0% {
				opacity: 1;
				transform: translateX(0) scale(1);
			}
			100% {
				opacity: 0;
				transform: translateX(0) scale(0.6);
			}
		}

		.music-player.hidden-mode {
			width: 3rem;
			height: 3rem;
		}

		.music-player {
			width: 20rem;
			max-width: 20rem;
			min-width: 20rem;
			user-select: none;
		}

		:global(.mini-player) {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		:global(.expanded-player) {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		:global(.orb-player) {
			position: relative;
			backdrop-filter: blur(10px);
			-webkit-backdrop-filter: blur(10px);
		}

		:global(.orb-player::before) {
			content: "";
			position: absolute;
			inset: -0.125rem;
			background: linear-gradient(
				45deg,
				var(--primary),
				transparent,
				var(--primary)
			);
			border-radius: 50%;
			z-index: -1;
			opacity: 0;
			transition: opacity 0.3s ease;
		}

		:global(.orb-player:hover::before) {
			opacity: 0.3;
			animation: rotate 2s linear infinite;
		}

		:global(.orb-player .animate-pulse) {
			animation: musicWave 1.5s ease-in-out infinite;
		}

		@keyframes rotate {
			from {
				transform: rotate(0deg);
			}
			to {
				transform: rotate(360deg);
			}
		}

		@keyframes musicWave {
			0%,
			100% {
				transform: scaleY(0.5);
			}
			50% {
				transform: scaleY(1);
			}
		}

		:global(.animate-pulse) {
			animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
		}

		@keyframes pulse {
			0%,
			100% {
				opacity: 1;
			}
			50% {
				opacity: 0.5;
			}
		}

		:global(.progress-section div:hover),
		:global(.bottom-controls > div:hover) {
			transform: scaleY(1.2);
			transition: transform 0.2s ease;
		}

		@media (width < 768px) {
			.music-player-fab-anchor {
				right: var(--fab-group-right, 0.75rem) !important;
				bottom: calc(
					var(--fab-group-bottom, 5rem) +
						(
							var(--fab-button-size, 2.75rem) *
								var(--fab-visible-count, 1)
						) +
						(
							var(--fab-group-gap, 0.5rem) *
								(var(--fab-visible-count, 1) - 1)
						) +
						var(--fab-quick-menu-offset, 0px)
				) !important;
			}

			.music-player-fab-shell {
				right: 0 !important;
				bottom: 0.75rem !important;
			}

			.music-player {
				width: 280px !important;
				min-width: 280px !important;
				max-width: 280px !important;
				bottom: 0.5rem !important;
				right: 0.5rem !important;
			}
			:global(.mini-player) {
				width: 280px !important;
			}
			:global(.expanded-player) {
				width: 280px !important;
				max-width: 280px !important;
			}
			.music-player.expanded {
				width: 280px !important;
				min-width: 280px !important;
				max-width: 280px !important;
				right: 0.5rem !important;
			}
			:global(.playlist-panel) {
				width: 280px !important;
				right: 0.5rem !important;
				max-width: 280px !important;
			}
			:global(.controls) {
				gap: 8px;
			}
			:global(.controls button) {
				width: 36px;
				height: 36px;
			}
			:global(.controls button:nth-child(3)) {
				width: 44px;
				height: 44px;
			}
		}

		@media (width < 480px) {
			.music-player-fab-anchor {
				right: var(--fab-group-right, 0.5rem) !important;
				bottom: calc(
					var(--fab-group-bottom, 4.5rem) +
						(
							var(--fab-button-size, 2.5rem) *
								var(--fab-visible-count, 1)
						) +
						(
							var(--fab-group-gap, 0.5rem) *
								(var(--fab-visible-count, 1) - 1)
						) +
						var(--fab-quick-menu-offset, 0px)
				) !important;
			}

			.music-player-fab-shell {
				right: 0 !important;
				bottom: 0.75rem !important;
			}

			.music-player {
				width: 260px !important;
				min-width: 260px !important;
				max-width: 260px !important;
			}
			:global(.expanded-player) {
				width: 260px !important;
				max-width: 260px !important;
			}
			:global(.playlist-panel) {
				width: 260px !important;
				max-width: 260px !important;
				right: 0.5rem !important;
			}
			:global(.song-title) {
				font-size: 14px;
			}
			:global(.song-artist) {
				font-size: 12px;
			}
			:global(.controls) {
				gap: 6px;
				margin-bottom: 12px;
			}
			:global(.controls button) {
				width: 32px;
				height: 32px;
			}
			:global(.controls button:nth-child(3)) {
				width: 40px;
				height: 40px;
			}
			:global(.playlist-item) {
				padding: 8px 12px;
			}
			:global(.playlist-item .w-10) {
				width: 32px;
				height: 32px;
			}
		}

		@keyframes slide-up {
			from {
				transform: translateY(100%);
				opacity: 0;
			}
			to {
				transform: translateY(0);
				opacity: 1;
			}
		}

		.animate-slide-up {
			animation: slide-up 0.3s ease-out;
		}

		@media (hover: none) and (pointer: coarse) {
			:global(.music-player button),
			:global(.playlist-item) {
				min-height: 44px;
			}
			:global(.progress-section > div),
			:global(.bottom-controls > div:nth-child(2)) {
				height: 12px;
			}
		}

		@keyframes spin-continuous {
			from {
				transform: rotate(0deg);
			}
			to {
				transform: rotate(360deg);
			}
		}

		:global(.cover-container img) {
			animation: spin-continuous 3s linear infinite;
			animation-play-state: paused;
		}

		:global(.cover-container img.spinning) {
			animation-play-state: running;
		}

		:global(button.bg-\\\\[var\\\\(--primary\\\\)\\\\]) {
			box-shadow: 0 0 0 2px var(--primary);
			border: none;
		}</style>`,1);function Nt(x,e){$(e,!1);let t=Ce(y.getState());const o=oe.showFloatingPlayer,l=(oe.floatingEntryMode??"default")==="fab",s=o&&oe.enable;let k;function g(){y.toggle()}function p(){y.prev()}function a(){y.next()}function m(){y.toggleShuffle()}function u(){y.toggleRepeat()}function v(f){y.playIndex(f)}function C(f){const S=f.currentTarget;if(!S)return;const F=S.getBoundingClientRect(),N=(f.clientX-F.left)/F.width;y.setProgress(N)}function w(f){(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),y.setProgress(.5))}function b(){y.toggleMute()}function P(){y.toggleMute()}function M(f){const S=f.currentTarget;if(!S)return;const F=T=>{const B=S.getBoundingClientRect();if(B.width<=0)return;const A=Math.max(0,Math.min(1,(T-B.left)/B.width));y.setVolume(A)};F(f.clientX);const N=f.pointerId;S.setPointerCapture(N);const te=T=>{T.pointerId===N&&F(T.clientX)},ne=()=>{S.removeEventListener("pointermove",te),S.removeEventListener("pointerup",ie),S.removeEventListener("pointercancel",V),S.hasPointerCapture(N)&&S.releasePointerCapture(N)},ie=T=>{T.pointerId===N&&(F(T.clientX),ne())},V=T=>{T.pointerId===N&&ne()};S.addEventListener("pointermove",te),S.addEventListener("pointerup",ie),S.addEventListener("pointercancel",V)}function z(f){const S=f.target;if(!(S?.tagName==="INPUT"||S?.tagName==="TEXTAREA"||S?.contentEditable==="true")){if(f.key==="ArrowLeft"||f.key==="ArrowDown"){f.preventDefault(),y.setVolume(n(t).volume-.05);return}if(f.key==="ArrowRight"||f.key==="ArrowUp"){f.preventDefault(),y.setVolume(n(t).volume+.05);return}(f.key==="Enter"||f.key===" "||f.key==="m"||f.key==="M")&&(f.preventDefault(),b())}}function c(){y.togglePlaylist()}function E(){y.toggleExpanded()}function U(){y.toggleHidden()}function xe(){y.hideError()}function ke(f){}function we(){return y.canSkip()}ve(()=>{k=y.subscribe(f=>{le(t,f)}),y.initialize()}),ye(()=>{k&&k(),y.destroy()}),qe();var ue=ee();Te("keydown",Se,z);var Pe=Z(ue),_e=f=>{var S=Lt(),F=Z(S),N=V=>{var T=Tt(),B=r(T),A=r(B);I(A,{icon:"material-symbols:error",class:"text-xl shrink-0"});var X=d(A,2),O=r(X,!0);i(X);var K=d(X,2);I(r(K),{icon:"material-symbols:close",class:"text-lg"}),i(K),i(B),i(T),D(()=>j(O,n(t).errorMessage)),L("click",K,xe),h(V,T)};H(F,V=>{n(t).showError&&V(N)});var te=d(F,2),ne=V=>{var T=ee(),B=Z(T),A=X=>{var O=Mt(),K=r(O);Ze(r(K),{}),i(K),i(O),fe(3,K,()=>Ke,()=>({y:16,duration:280,opacity:.12,easing:Ae})),h(X,O)};H(B,X=>{n(t).isExpanded&&X(A)}),h(V,T)},ie=V=>{var T=Et();let B;var A=r(T);se(r(A),{get cover(){return n(t).currentSong.cover},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading},size:"orb",onclick:U}),i(A);var X=d(A,2);{let K=ae(()=>n(t).isExpanded||n(t).isHidden);ot(X,{get song(){return n(t).currentSong},get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading},get isHidden(){return n(K)},onCoverClick:g,onInfoClick:E,onHideClick:U,onExpandClick:E})}var O=d(X,2);{let K=ae(we),pe=ae(()=>!n(t).isExpanded);wt(O,{get song(){return n(t).currentSong},get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading},get isShuffled(){return n(t).isShuffled},get isRepeating(){return n(t).isRepeating},get showPlaylist(){return n(t).showPlaylist},get canSkip(){return n(K)},get volume(){return n(t).volume},get isMuted(){return n(t).isMuted},isVolumeDragging:!1,get isHidden(){return n(pe)},volumeBarRef:ke,onPlayClick:g,onPrevClick:p,onNextClick:()=>a(),onShuffleClick:m,onRepeatClick:u,onProgressClick:C,onProgressKeyDown:w,onVolumeButtonClick:P,onSliderPointerDown:M,onSliderKeyDown:z,onHideClick:U,onPlaylistClick:c,onCollapseClick:E})}St(d(O,2),{get playlist(){return n(t).playlist},get currentIndex(){return n(t).currentIndex},get isPlaying(){return n(t).isPlaying},get show(){return n(t).showPlaylist},onClose:c,onPlaySong:v}),i(T),D(()=>{B=q(T,1,"music-player fixed bottom-4 right-4 z-50 transition-all duration-300 ease-in-out",null,B,{expanded:n(t).isExpanded,"hidden-mode":n(t).isHidden}),q(A,1,`orb-player-container ${n(t).isHidden?"orb-enter pointer-events-auto":"orb-leave pointer-events-none"}`)}),h(V,T)};H(te,V=>{l?V(ne):V(ie,-1)}),De(2),h(f,S)};H(Pe,f=>{s&&f(_e)}),h(x,ue),G()}Y(["click"]);export{Nt as default};
