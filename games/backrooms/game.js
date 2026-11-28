var o1=Object.create;var eu=Object.defineProperty;var l1=Object.getOwnPropertyDescriptor;var u1=Object.getOwnPropertyNames;var c1=Object.getPrototypeOf,d1=Object.prototype.hasOwnProperty;var f1=(n,e,t)=>e in n?eu(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ve=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Qi=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},h1=(n,e)=>{for(var t in e)eu(n,t,{get:e[t],enumerable:!0})},p1=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of u1(e))!d1.call(n,a)&&a!==t&&eu(n,a,{get:()=>e[a],enumerable:!(i=l1(e,a))||i.enumerable});return n};var Ye=(n,e,t)=>(t=n!=null?o1(c1(n)):{},p1(e||!n||!n.__esModule?eu(t,"default",{value:n,enumerable:!0}):t,n));var E=(n,e,t)=>f1(n,typeof e!="symbol"?e+"":e,t);var vx=Qi($e=>{"use strict";var bo=Symbol.for("react.element"),m1=Symbol.for("react.portal"),g1=Symbol.for("react.fragment"),x1=Symbol.for("react.strict_mode"),v1=Symbol.for("react.profiler"),y1=Symbol.for("react.provider"),_1=Symbol.for("react.context"),S1=Symbol.for("react.forward_ref"),w1=Symbol.for("react.suspense"),M1=Symbol.for("react.memo"),b1=Symbol.for("react.lazy"),lx=Symbol.iterator;function L1(n){return n===null||typeof n!="object"?null:(n=lx&&n[lx]||n["@@iterator"],typeof n=="function"?n:null)}var dx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fx=Object.assign,hx={};function us(n,e,t){this.props=n,this.context=e,this.refs=hx,this.updater=t||dx}us.prototype.isReactComponent={};us.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};us.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function px(){}px.prototype=us.prototype;function af(n,e,t){this.props=n,this.context=e,this.refs=hx,this.updater=t||dx}var rf=af.prototype=new px;rf.constructor=af;fx(rf,us.prototype);rf.isPureReactComponent=!0;var ux=Array.isArray,mx=Object.prototype.hasOwnProperty,sf={current:null},gx={key:!0,ref:!0,__self:!0,__source:!0};function xx(n,e,t){var i,a={},r=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(r=""+e.key),e)mx.call(e,i)&&!gx.hasOwnProperty(i)&&(a[i]=e[i]);var o=arguments.length-2;if(o===1)a.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];a.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)a[i]===void 0&&(a[i]=o[i]);return{$$typeof:bo,type:n,key:r,ref:s,props:a,_owner:sf.current}}function C1(n,e){return{$$typeof:bo,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function of(n){return typeof n=="object"&&n!==null&&n.$$typeof===bo}function I1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var cx=/\/+/g;function nf(n,e){return typeof n=="object"&&n!==null&&n.key!=null?I1(""+n.key):e.toString(36)}function nu(n,e,t,i,a){var r=typeof n;(r==="undefined"||r==="boolean")&&(n=null);var s=!1;if(n===null)s=!0;else switch(r){case"string":case"number":s=!0;break;case"object":switch(n.$$typeof){case bo:case m1:s=!0}}if(s)return s=n,a=a(s),n=i===""?"."+nf(s,0):i,ux(a)?(t="",n!=null&&(t=n.replace(cx,"$&/")+"/"),nu(a,e,t,"",function(u){return u})):a!=null&&(of(a)&&(a=C1(a,t+(!a.key||s&&s.key===a.key?"":(""+a.key).replace(cx,"$&/")+"/")+n)),e.push(a)),1;if(s=0,i=i===""?".":i+":",ux(n))for(var o=0;o<n.length;o++){r=n[o];var l=i+nf(r,o);s+=nu(r,e,t,l,a)}else if(l=L1(n),typeof l=="function")for(n=l.call(n),o=0;!(r=n.next()).done;)r=r.value,l=i+nf(r,o++),s+=nu(r,e,t,l,a);else if(r==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function tu(n,e,t){if(n==null)return n;var i=[],a=0;return nu(n,i,"","",function(r){return e.call(t,r,a++)}),i}function E1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var wn={current:null},iu={transition:null},T1={ReactCurrentDispatcher:wn,ReactCurrentBatchConfig:iu,ReactCurrentOwner:sf};$e.Children={map:tu,forEach:function(n,e,t){tu(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return tu(n,function(){e++}),e},toArray:function(n){return tu(n,function(e){return e})||[]},only:function(n){if(!of(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};$e.Component=us;$e.Fragment=g1;$e.Profiler=v1;$e.PureComponent=af;$e.StrictMode=x1;$e.Suspense=w1;$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=T1;$e.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=fx({},n.props),a=n.key,r=n.ref,s=n._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,s=sf.current),e.key!==void 0&&(a=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)mx.call(e,l)&&!gx.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:bo,type:n.type,key:a,ref:r,props:i,_owner:s}};$e.createContext=function(n){return n={$$typeof:_1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:y1,_context:n},n.Consumer=n};$e.createElement=xx;$e.createFactory=function(n){var e=xx.bind(null,n);return e.type=n,e};$e.createRef=function(){return{current:null}};$e.forwardRef=function(n){return{$$typeof:S1,render:n}};$e.isValidElement=of;$e.lazy=function(n){return{$$typeof:b1,_payload:{_status:-1,_result:n},_init:E1}};$e.memo=function(n,e){return{$$typeof:M1,type:n,compare:e===void 0?null:e}};$e.startTransition=function(n){var e=iu.transition;iu.transition={};try{n()}finally{iu.transition=e}};$e.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};$e.useCallback=function(n,e){return wn.current.useCallback(n,e)};$e.useContext=function(n){return wn.current.useContext(n)};$e.useDebugValue=function(){};$e.useDeferredValue=function(n){return wn.current.useDeferredValue(n)};$e.useEffect=function(n,e){return wn.current.useEffect(n,e)};$e.useId=function(){return wn.current.useId()};$e.useImperativeHandle=function(n,e,t){return wn.current.useImperativeHandle(n,e,t)};$e.useInsertionEffect=function(n,e){return wn.current.useInsertionEffect(n,e)};$e.useLayoutEffect=function(n,e){return wn.current.useLayoutEffect(n,e)};$e.useMemo=function(n,e){return wn.current.useMemo(n,e)};$e.useReducer=function(n,e,t){return wn.current.useReducer(n,e,t)};$e.useRef=function(n){return wn.current.useRef(n)};$e.useState=function(n){return wn.current.useState(n)};$e.useSyncExternalStore=function(n,e,t){return wn.current.useSyncExternalStore(n,e,t)};$e.useTransition=function(){return wn.current.useTransition()};$e.version="18.2.0"});var tn=Qi((PP,yx)=>{"use strict";yx.exports=vx()});var _x,Sx=Ve(()=>{_x=[{type:"image",id:"tex_l0_wall",url:"./assets/image/tex_l0_wall.webp"},{type:"image",id:"tex_l0_floor",url:"./assets/image/tex_l0_floor.webp"},{type:"image",id:"tex_l0_ceil",url:"./assets/image/tex_l0_ceil.webp"},{type:"image",id:"tex_concrete_wall",url:"./assets/image/tex_concrete_wall.webp"},{type:"image",id:"tex_concrete_floor",url:"./assets/image/tex_concrete_floor.webp"},{type:"image",id:"tex_concrete_ceil",url:"./assets/image/tex_concrete_ceil.webp"},{type:"image",id:"tex_pipe_wall",url:"./assets/image/tex_pipe_wall.webp"},{type:"image",id:"tex_pipe_floor",url:"./assets/image/tex_pipe_floor.webp"},{type:"image",id:"tex_pipe_ceil",url:"./assets/image/tex_pipe_ceil.webp"},{type:"image",id:"tex_brick_wall",url:"./assets/image/tex_brick_wall.webp"},{type:"image",id:"tex_metal",url:"./assets/image/tex_metal.webp"},{type:"image",id:"tex_office_wall",url:"./assets/image/tex_office_wall.webp"},{type:"image",id:"tex_office_floor",url:"./assets/image/tex_office_floor.webp"},{type:"image",id:"tex_office_ceil",url:"./assets/image/tex_office_ceil.webp"},{type:"image",id:"tex_pool_tile",url:"./assets/image/tex_pool_tile.webp"},{type:"image",id:"tex_fun_wall",url:"./assets/image/tex_fun_wall.webp"},{type:"image",id:"tex_fun_floor",url:"./assets/image/tex_fun_floor.webp"},{type:"image",id:"tex_run_wall",url:"./assets/image/tex_run_wall.webp"},{type:"image",id:"tex_crate",url:"./assets/image/tex_crate.webp"},{type:"image",id:"tex_light_panel",url:"./assets/image/tex_light_panel.webp"},{type:"image",id:"prop_door",url:"./assets/image/prop_door.webp"},{type:"image",id:"prop_door_sealed",url:"./assets/image/prop_door_sealed.webp"},{type:"image",id:"prop_door_maint",url:"./assets/image/prop_door_maint.webp"},{type:"image",id:"prop_door_weird",url:"./assets/image/prop_door_weird.webp"},{type:"image",id:"prop_cage",url:"./assets/image/prop_cage.webp"},{type:"image",id:"prop_rock",url:"./assets/image/prop_rock.webp"},{type:"image",id:"prop_generator",url:"./assets/image/prop_generator.webp"},{type:"image",id:"prop_terminal",url:"./assets/image/prop_terminal.webp"},{type:"image",id:"prop_breaker",url:"./assets/image/prop_breaker.webp"},{type:"image",id:"prop_elevator",url:"./assets/image/prop_elevator.webp"},{type:"image",id:"prop_poster_fun",url:"./assets/image/prop_poster_fun.webp"},{type:"image",id:"prop_radio",url:"./assets/image/prop_radio.webp"},{type:"image",id:"item_battery",url:"./assets/image/item_battery.webp"},{type:"image",id:"item_keycard",url:"./assets/image/item_keycard.webp"},{type:"image",id:"item_key",url:"./assets/image/item_key.webp"},{type:"image",id:"item_note",url:"./assets/image/item_note.webp"},{type:"image",id:"ent_smiler",url:"./assets/image/ent_smiler.webp"},{type:"image",id:"ent_hound",url:"./assets/image/ent_hound.webp"},{type:"image",id:"ent_stalker",url:"./assets/image/ent_stalker.webp"},{type:"image",id:"ent_wretch",url:"./assets/image/ent_wretch.webp"},{type:"image",id:"ent_partygoer",url:"./assets/image/ent_partygoer.webp"},{type:"image",id:"ent_chaser",url:"./assets/image/ent_chaser.webp"},{type:"image",id:"face_hound",url:"./assets/image/face_hound.webp"},{type:"image",id:"face_stalker",url:"./assets/image/face_stalker.webp"},{type:"image",id:"face_wretch",url:"./assets/image/face_wretch.webp"},{type:"image",id:"face_partygoer",url:"./assets/image/face_partygoer.webp"},{type:"image",id:"face_chaser",url:"./assets/image/face_chaser.webp"},{type:"image",id:"face_lurker",url:"./assets/image/face_lurker.webp"},{type:"image",id:"ui_title_bg",url:"./assets/image/ui_title_bg.webp"},{type:"image",id:"ui_ending_bg",url:"./assets/image/ui_ending_bg.webp"},{type:"music",id:"amb_hub",url:"./assets/music/amb_hub.mp3"},{type:"music",id:"amb_l0",url:"./assets/music/amb_l0.mp3"},{type:"music",id:"amb_l1",url:"./assets/music/amb_l1.mp3"},{type:"music",id:"amb_l2",url:"./assets/music/amb_l2.mp3"},{type:"music",id:"amb_l3",url:"./assets/music/amb_l3.mp3"},{type:"music",id:"amb_l4",url:"./assets/music/amb_l4.mp3"},{type:"music",id:"amb_l6",url:"./assets/music/amb_l6.mp3"},{type:"music",id:"amb_pool",url:"./assets/music/amb_pool.mp3"},{type:"music",id:"amb_fun",url:"./assets/music/amb_fun.mp3"},{type:"music",id:"amb_run",url:"./assets/music/amb_run.mp3"},{type:"music",id:"mus_ending",url:"./assets/music/mus_ending.mp3"},{type:"sound_effect",id:"loop_hum",url:"./assets/sound_effect/loop_hum.wav"},{type:"sound_effect",id:"loop_radio",url:"./assets/sound_effect/loop_radio.wav"},{type:"sound_effect",id:"loop_generator",url:"./assets/sound_effect/loop_generator.wav"},{type:"sound_effect",id:"loop_heartbeat",url:"./assets/sound_effect/loop_heartbeat.wav"},{type:"sound_effect",id:"loop_chase",url:"./assets/sound_effect/loop_chase.wav"},{type:"sound_effect",id:"step_carpet",url:"./assets/sound_effect/step_carpet.wav"},{type:"sound_effect",id:"step_concrete",url:"./assets/sound_effect/step_concrete.wav"},{type:"sound_effect",id:"step_tile",url:"./assets/sound_effect/step_tile.wav"},{type:"sound_effect",id:"step_water",url:"./assets/sound_effect/step_water.wav"},{type:"sound_effect",id:"sfx_pickup",url:"./assets/sound_effect/sfx_pickup.wav"},{type:"sound_effect",id:"sfx_battery",url:"./assets/sound_effect/sfx_battery.wav"},{type:"sound_effect",id:"sfx_flashlight",url:"./assets/sound_effect/sfx_flashlight.wav"},{type:"sound_effect",id:"sfx_door_open",url:"./assets/sound_effect/sfx_door_open.wav"},{type:"sound_effect",id:"sfx_locked",url:"./assets/sound_effect/sfx_locked.wav"},{type:"sound_effect",id:"sfx_switch",url:"./assets/sound_effect/sfx_switch.wav"},{type:"sound_effect",id:"sfx_keycard",url:"./assets/sound_effect/sfx_keycard.wav"},{type:"sound_effect",id:"sfx_generator_start",url:"./assets/sound_effect/sfx_generator_start.mp3"},{type:"sound_effect",id:"sfx_breaker",url:"./assets/sound_effect/sfx_breaker.wav"},{type:"sound_effect",id:"sfx_elevator",url:"./assets/sound_effect/sfx_elevator.mp3"},{type:"sound_effect",id:"sfx_paper",url:"./assets/sound_effect/sfx_paper.wav"},{type:"sound_effect",id:"sfx_ui_click",url:"./assets/sound_effect/sfx_ui_click.wav"},{type:"sound_effect",id:"sfx_objective",url:"./assets/sound_effect/sfx_objective.wav"},{type:"sound_effect",id:"sfx_noclip",url:"./assets/sound_effect/sfx_noclip.mp3"},{type:"sound_effect",id:"sfx_blackout",url:"./assets/sound_effect/sfx_blackout.wav"},{type:"sound_effect",id:"sfx_power_on",url:"./assets/sound_effect/sfx_power_on.wav"},{type:"sound_effect",id:"sfx_steam",url:"./assets/sound_effect/sfx_steam.wav"},{type:"sound_effect",id:"sfx_whisper",url:"./assets/sound_effect/sfx_whisper.mp3"},{type:"sound_effect",id:"sfx_jumpscare",url:"./assets/sound_effect/sfx_jumpscare.wav"},{type:"sound_effect",id:"sfx_death",url:"./assets/sound_effect/sfx_death.mp3"},{type:"sound_effect",id:"sfx_scare",url:"./assets/sound_effect/sfx_scare.wav"},{type:"sound_effect",id:"sfx_static",url:"./assets/sound_effect/sfx_static.wav"},{type:"sound_effect",id:"sfx_scald",url:"./assets/sound_effect/sfx_scald.wav"},{type:"sound_effect",id:"sfx_door_burst",url:"./assets/sound_effect/sfx_door_burst.wav"},{type:"sound_effect",id:"sfx_cage",url:"./assets/sound_effect/sfx_cage.wav"},{type:"sound_effect",id:"sfx_cage_break",url:"./assets/sound_effect/sfx_cage_break.mp3"},{type:"sound_effect",id:"sfx_cage_open",url:"./assets/sound_effect/sfx_cage_open.wav"},{type:"sound_effect",id:"sfx_drag",url:"./assets/sound_effect/sfx_drag.wav"},{type:"sound_effect",id:"sfx_wrong_door",url:"./assets/sound_effect/sfx_wrong_door.wav"},{type:"sound_effect",id:"sfx_wall_rise",url:"./assets/sound_effect/sfx_wall_rise.wav"},{type:"sound_effect",id:"sfx_rock",url:"./assets/sound_effect/sfx_rock.wav"},{type:"sound_effect",id:"sfx_strobe",url:"./assets/sound_effect/sfx_strobe.wav"},{type:"sound_effect",id:"sfx_smiler",url:"./assets/sound_effect/sfx_smiler.wav"},{type:"sound_effect",id:"sfx_hound_growl",url:"./assets/sound_effect/sfx_hound_growl.wav"},{type:"sound_effect",id:"sfx_hound_bark",url:"./assets/sound_effect/sfx_hound_bark.wav"},{type:"sound_effect",id:"sfx_stalker",url:"./assets/sound_effect/sfx_stalker.wav"},{type:"sound_effect",id:"sfx_wretch",url:"./assets/sound_effect/sfx_wretch.mp3"},{type:"sound_effect",id:"sfx_partygoer",url:"./assets/sound_effect/sfx_partygoer.wav"},{type:"sound_effect",id:"sfx_smiler_laugh",url:"./assets/sound_effect/sfx_smiler_laugh.mp3"},{type:"sound_effect",id:"sfx_hound_drop",url:"./assets/sound_effect/sfx_hound_drop.wav"},{type:"sound_effect",id:"sfx_steam_figure",url:"./assets/sound_effect/sfx_steam_figure.mp3"},{type:"sound_effect",id:"sfx_lurker",url:"./assets/sound_effect/sfx_lurker.wav"},{type:"sound_effect",id:"sfx_chaser",url:"./assets/sound_effect/sfx_chaser.mp3"}]});async function wx(){await Promise.all(_x.map(async({type:n,id:e,url:t,meta:i})=>{if(n==="music"||n==="sound_effect"){let r=new Audio;r.preload="none",r.src=t,r.loop=n==="music",lf[n][e]={audio:r,set loop(s){r.loop=s},get playbackRate(){return r.playbackRate},set playbackRate(s){r.playbackRate=s},setVolume(s){r.volume=Math.min(1,Math.max(0,s))},start({offset:s=0}={}){r.currentTime=s,r.play().catch(()=>{})},stop(){r.pause(),r.currentTime=0}};return}let a=new Image;a.src=t,await a.decode(),lf[n][e]=n==="image"?a:{meta:i,drawFrame(r,s,o,l,u,c){let f=i.frame_rects[s%i.frame_count];r.drawImage(a,f.x,f.y,f.w,f.h,o,l,u,c)}}}))}function Mx(){let[n,e]=(0,Ci.useState)(document.hidden);return(0,Ci.useEffect)(()=>{let t=()=>e(document.hidden);return document.addEventListener("visibilitychange",t),()=>document.removeEventListener("visibilitychange",t)},[]),{paused:n,audioReady:navigator.userActivation?.hasBeenActive??!0,safeArea:{}}}function bx(n){let e=(0,Ci.useRef)(n);e.current=n,(0,Ci.useEffect)(()=>{let t=()=>{document.hidden?e.current.onHide?.():e.current.onShow?.()};return document.addEventListener("visibilitychange",t),()=>document.removeEventListener("visibilitychange",t)},[])}function Cx({maxPixelRatio:n,minPixelRatio:e=Math.min(.8,n)}){let[t,i]=(0,Ci.useState)(n),a=(0,Ci.useRef)({elapsed:0,count:0});return{pixelRatio:t,reportFrame:r=>{let s=a.current;if(s.elapsed+=r,s.count++,s.elapsed<2)return;let o=s.count/s.elapsed;o<38?i(l=>Math.max(e,l-.15)):o>55&&i(l=>Math.min(n,l+.05)),s.count=s.elapsed=0}}}function P1(n){let e=(0,Ci.useRef)(n);e.current=n,(0,Ci.useEffect)(()=>{let t=performance.now(),i;function a(r){let s=Math.max(0,Math.min((r-t)/1e3,.1));t=r,document.hidden||e.current(s),i=requestAnimationFrame(a)}return i=requestAnimationFrame(a),()=>cancelAnimationFrame(i)},[])}function Ix({update:n}){P1(n)}var Ci,lf,A1,Ea,R1,Lx,Sr=Ve(()=>{Ci=Ye(tn());Sx();lf={image:{},sprite:{},sound_effect:{},music:{}},A1=[];Ea=()=>({assets:lf,errors:A1,isReady:!0,hasErrors:!1});R1=async n=>{navigator.userActivation&&!navigator.userActivation.hasBeenActive||navigator.vibrate?.({light:12,medium:24,heavy:40,success:32,warning:28,error:20}[n]||12)},Lx=()=>({vibrate:R1})});var ce,Ta=Ve(()=>{ce={radius:.32,eyeHeight:1.62,walkSpeed:3,sprintSpeed:5.5,waterSlow:.62,stepHeight:.56,gravity:18,staminaDrain:17,staminaRegen:11,staminaRecover:25,batterySeconds:30,maxSpareBatteries:3,strobeCost:5,strobeCooldown:.45,strobeDecay:1.9,strobeNerve:14,maxHp:2,hurtInvulnSeconds:1.5,glitchEveryMin:8,glitchEveryMax:13,glitchSecondsMin:.35,glitchSecondsMax:.9,deathScareSeconds:.8,flickerRange:13,darkLevel:.11,nerveDrain:2.5,nerveRegen:9,portalDepth:3.2,pickupRadius:1.05,noteRadius:1.7,noteGuardMs:450,fov:68,maxVerticalFov:100,minVerticalFov:58,maxPixelRatio:1.75,volume:.8,ambienceVolume:.3,humVolume:.12}});var Ii,Ke,Pn,un=Ve(()=>{Ii={lightColor2:[1,.12,.08],grade:[1,1,1],staminaRegenMul:1,batteryDrainMul:1,torch:"beam",mapPickups:!1,calm:!1},Ke={hub:{...Ii,id:"hub",calm:!0,seed:7001,name:"THE HUB",title:"The Way Back",mats:[{tex:"tex_concrete_wall",scale:2.4,tint:[.62,.64,.7]},{tex:"tex_concrete_floor",scale:2.4,tint:[.7,.72,.76]},{tex:"tex_concrete_ceil",scale:2.4,tint:[.5,.52,.58]}],wallH:3.4,lightColor:[1,.9,.72],flicker:.15,ambient:[.012,.013,.016],fog:[.015,.017,.022],fogDensity:.04,exposure:1.25,ambience:"amb_hub",humVolume:.15,surface:"concrete",next:null,accent:"#c9c2a8"},l0:{...Ii,id:"l0",seed:1996,name:"LEVEL 0",title:"The Lobby",mats:[{tex:"tex_l0_wall",scale:2},{tex:"tex_l0_floor",scale:2},{tex:"tex_l0_ceil",scale:2}],wallH:2.8,lightColor:[1,.93,.7],flicker:.3,ambient:[.009,.008,.005],fog:[.24,.205,.105],fogDensity:.03,exposure:1.35,grade:[1.03,1,.9],ambience:"amb_l0",humVolume:.6,surface:"carpet",next:"l1",accent:"#e0c95a"},l1:{...Ii,id:"l1",seed:1101,name:"LEVEL 1",title:"Habitable Zone",mats:[{tex:"tex_concrete_wall",scale:2.4},{tex:"tex_concrete_floor",scale:2.4},{tex:"tex_concrete_ceil",scale:2.4},{tex:"tex_crate",scale:1.2}],wallH:4.2,lightColor:[.82,.95,1],flicker:.4,ambient:[.003,.0035,.004],fog:[.005,.006,.0075],fogDensity:.033,exposure:1.3,grade:[.96,1,1.04],ambience:"amb_l1",humVolume:.35,surface:"concrete",next:"l2",accent:"#9fc4d6"},l2:{...Ii,id:"l2",seed:2202,name:"LEVEL 2",title:"Pipe Dreams",mats:[{tex:"tex_pipe_wall",scale:2.2},{tex:"tex_pipe_floor",scale:2.2},{tex:"tex_pipe_ceil",scale:2.2}],wallH:2.6,lightColor:[1,.7,.42],flicker:.7,ambient:[.003,.0024,.002],fog:[.007,.005,.004],fogDensity:.05,exposure:1.45,grade:[1.04,.99,.92],ambience:"amb_l2",humVolume:.1,surface:"concrete",next:"l3",accent:"#d08a4a"},l3:{...Ii,id:"l3",seed:3303,name:"LEVEL 3",title:"Electrical Station",mats:[{tex:"tex_brick_wall",scale:2},{tex:"tex_concrete_floor",scale:2.4,tint:[.85,.82,.78]},{tex:"tex_concrete_ceil",scale:2.4,tint:[.7,.68,.66]},{tex:"tex_metal",scale:2}],wallH:3,lightColor:[1,.92,.74],lightColor2:[1,.16,.08],flicker:.5,ambient:[.003,.0027,.0024],fog:[.006,.005,.0042],fogDensity:.038,exposure:1.4,grade:[1.03,1,.94],ambience:"amb_l3",humVolume:.3,surface:"concrete",staminaRegenMul:.85,next:"l4",accent:"#d9a441"},l4:{...Ii,id:"l4",calm:!0,seed:4404,name:"LEVEL 4",title:"Abandoned Office",mats:[{tex:"tex_office_wall",scale:2.4},{tex:"tex_office_floor",scale:2},{tex:"tex_office_ceil",scale:2}],wallH:2.9,lightColor:[.92,.97,1],flicker:.45,ambient:[.004,.0042,.0048],fog:[.008,.009,.011],fogDensity:.03,exposure:1.3,grade:[.98,1,1.03],ambience:"amb_l4",humVolume:.2,surface:"carpet",mapPickups:!0,next:"l6",accent:"#a9b8c8"},l6:{...Ii,id:"l6",seed:6606,name:"LEVEL 6",title:"Lights Out",mats:[{tex:"tex_pipe_wall",scale:2.2,tint:[.7,.72,.78]},{tex:"tex_pipe_floor",scale:2.2,tint:[.8,.8,.85]},{tex:"tex_pipe_ceil",scale:2.2,tint:[.6,.62,.68]}],wallH:2.6,lightColor:[1,.86,.62],flicker:.2,ambient:[.0015,.0015,.002],fog:[0,0,0],fogDensity:.075,exposure:1.5,ambience:"amb_l6",humVolume:0,surface:"concrete",torch:"strobe",next:"pool",accent:"#6f7f96"},pool:{...Ii,id:"pool",calm:!0,seed:3737,name:"LEVEL 37",title:"The Poolrooms",mats:[{tex:"tex_pool_tile",scale:2},{tex:"tex_pool_tile",scale:2,tint:[.92,.98,1]},{tex:"tex_pool_tile",scale:2}],wallH:5.2,lightColor:[.95,1,1],lightColor2:[.2,.9,.85],flicker:0,ambient:[.16,.18,.185],fog:[.46,.6,.62],fogDensity:.016,exposure:1.1,grade:[.97,1,1.02],ambience:"amb_pool",humVolume:0,surface:"tile",next:"fun",accent:"#7fd6d0"},fun:{...Ii,id:"fun",seed:2626,name:"LEVEL FUN",title:"The SS Fun =)",mats:[{tex:"tex_fun_wall",scale:2.2},{tex:"tex_fun_floor",scale:2},{tex:"tex_l0_ceil",scale:2,tint:[1,.9,.86]}],wallH:2.7,lightColor:[1,.88,.7],lightColor2:[1,.3,.6],flicker:.35,ambient:[.004,.003,.0026],fog:[.012,.007,.006],fogDensity:.03,exposure:1.3,grade:[1.05,1,.94],ambience:"amb_fun",humVolume:.2,surface:"carpet",next:"run",accent:"#f0c93a"},l5:{...Ii,id:"l5",calm:!0,seed:5505,name:"LEVEL 5",title:"Pick a Door =)",mats:[{tex:"tex_fun_wall",scale:2.2,tint:[.8,.72,.78]},{tex:"tex_fun_floor",scale:2,tint:[.75,.7,.7]},{tex:"tex_l0_ceil",scale:2,tint:[.8,.7,.7]}],wallH:2.9,lightColor:[1,.8,.62],lightColor2:[.35,1,.5],flicker:.5,ambient:[.004,.003,.003],fog:[.012,.006,.007],fogDensity:.04,exposure:1.3,grade:[1.06,.98,.94],ambience:"amb_fun",humVolume:.2,surface:"carpet",next:"fun",accent:"#f0c93a"},run:{...Ii,id:"run",calm:!0,seed:9999,name:"LEVEL !",title:"Run For Your Life",mats:[{tex:"tex_run_wall",scale:2.6},{tex:"tex_pool_tile",scale:2,tint:[.75,.72,.7]},{tex:"tex_concrete_ceil",scale:2.4,tint:[.6,.55,.55]},{tex:"tex_crate",scale:1.2}],wallH:3,lightColor:[1,.1,.06],lightColor2:[1,1,.95],flicker:1,ambient:[.028,.004,.004],fog:[.12,.008,.008],fogDensity:.032,exposure:1.4,grade:[1.1,.92,.92],ambience:"amb_run",humVolume:.1,surface:"tile",staminaRegenMul:1.35,next:null,accent:"#ff5148"}},Pn=["l0","l1","l2","l3","l4","l6","pool","fun","run"]});var Fx=Qi(lu=>{"use strict";var j1=tn(),J1=Symbol.for("react.element"),Q1=Symbol.for("react.fragment"),eb=Object.prototype.hasOwnProperty,tb=j1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,nb={key:!0,ref:!0,__self:!0,__source:!0};function Dx(n,e,t){var i,a={},r=null,s=null;t!==void 0&&(r=""+t),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)eb.call(e,i)&&!nb.hasOwnProperty(i)&&(a[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)a[i]===void 0&&(a[i]=e[i]);return{$$typeof:J1,type:n,key:r,ref:s,props:a,_owner:tb.current}}lu.Fragment=Q1;lu.jsx=Dx;lu.jsxs=Dx});var Pt=Qi((aD,zx)=>{"use strict";zx.exports=Fx()});var Ue,Re,Bo,ri,Ei,Hx,Pa,Et,bt=Ve(()=>{Ue=[0,1,0,-1],Re=[-1,0,1,0],Bo=[0,-Math.PI/2,Math.PI,Math.PI/2],ri=1,Ei=2,Hx=4,Pa=255,Et=class{constructor(e,t,i){E(this,"w");E(this,"h");E(this,"wallH");E(this,"solid");E(this,"wallMat");E(this,"floorMat");E(this,"ceilMat");E(this,"floorY");E(this,"ceilY");E(this,"flags");E(this,"sector");E(this,"lights",[]);E(this,"portals",[]);E(this,"objects",[]);E(this,"points",{});E(this,"spawn",{x:0,z:0,yaw:0});E(this,"waterY",0);this.w=e,this.h=t,this.wallH=i;let a=e*t;this.solid=new Uint8Array(a).fill(1),this.wallMat=new Uint8Array(a),this.floorMat=new Uint8Array(a).fill(1),this.ceilMat=new Uint8Array(a).fill(2),this.floorY=new Float32Array(a),this.ceilY=new Float32Array(a).fill(i),this.flags=new Uint8Array(a),this.sector=new Uint8Array(a)}idx(e,t){return t*this.w+e}inb(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}isSolid(e,t){return!this.inb(e,t)||this.solid[t*this.w+e]===1}isVoid(e,t){return this.inb(e,t)&&(this.flags[t*this.w+e]&ri)!==0}isWalkable(e,t){if(!this.inb(e,t))return!1;let i=t*this.w+e;return this.solid[i]===0&&(this.flags[i]&ri)===0}isFullHeight(e,t){let i=t*this.w+e;return this.ceilY[i]-this.floorY[i]>this.wallH-.05}carve(e,t){this.inb(e,t)&&(this.solid[this.idx(e,t)]=0)}fill(e,t){this.inb(e,t)&&(this.solid[this.idx(e,t)]=1)}carveRect(e,t,i,a){for(let r=t;r<=a;r++)for(let s=e;s<=i;s++)this.carve(s,r)}fillRect(e,t,i,a){for(let r=t;r<=a;r++)for(let s=e;s<=i;s++)this.fill(s,r)}eachRect(e,t,i,a,r){for(let s=Math.max(0,t);s<=Math.min(this.h-1,a);s++)for(let o=Math.max(0,e);o<=Math.min(this.w-1,i);o++)r(s*this.w+o,o,s)}cellCenter(e,t){return{x:(e+.5)*2,z:(t+.5)*2}}cellOf(e,t){return{cx:Math.floor(e/2),cz:Math.floor(t/2)}}floorAt(e,t){let i=Math.floor(e/2),a=Math.floor(t/2);return this.inb(i,a)?this.floorY[a*this.w+i]:0}addLight(e,t,i={}){let a=this.idx(e,t),r={x:(e+.5)*2,z:(t+.5)*2,y:this.ceilY[a]-.05,radius:9,power:1,chan:0,fixture:"panel",on:!0,...i};return this.lights.push(r),r}addPortal(e,t=2.2){let{cx:i,cz:a,dir:r}=e,s=this.idx(i,a);this.solid[s]=0,this.ceilY[s]=Math.min(t,this.wallH),this.flags[s]&=~ri;for(let o=1;o<=3;o++){let l=i+Ue[r]*o,u=a+Re[r]*o;if(!this.inb(l,u))throw new Error(`portal ${e.id} runs out of the map at ${l},${u}`);let c=this.idx(l,u);this.solid[c]=0,this.flags[c]|=ri,this.ceilY[c]=Math.min(t,this.wallH),this.floorY[c]=this.floorY[s]}return this.portals.push(e),e}portal(e){let t=this.portals.find(i=>i.id===e);if(!t)throw new Error(`portal "${e}" not found`);return t}distanceField(e,t){let i=new Int32Array(this.w*this.h).fill(-1);if(!this.isWalkable(e,t))return i;let a=new Int32Array(this.w*this.h),r=0,s=0;for(a[s++]=this.idx(e,t),i[this.idx(e,t)]=0;r<s;){let o=a[r++],l=o%this.w,u=o/this.w|0;for(let c=0;c<4;c++){let f=l+Ue[c],d=u+Re[c];if(!this.isWalkable(f,d))continue;let h=d*this.w+f;i[h]===-1&&(Math.abs(this.floorY[h]-this.floorY[o])>.55||(i[h]=i[o]+1,a[s++]=h))}}return i}sealUnreachable(e,t){let i=this.distanceField(e,t);for(let a=0;a<i.length;a++)this.solid[a]===0&&(this.flags[a]&ri)===0&&i[a]===-1&&this.floorY[a]<.6&&(this.solid[a]=1);return i}opaque(e,t){if(!this.inb(e,t))return!0;let i=t*this.w+e;return this.solid[i]===1||this.floorY[i]>1.6}lineOfSight(e,t,i,a){let r=i-e,s=a-t,o=Math.sqrt(r*r+s*s),l=Math.ceil(o/.45);for(let u=1;u<l;u++){let c=u/l;if(this.opaque(Math.floor((e+r*c)/2),Math.floor((t+s*c)/2)))return!1}return!0}walkLine(e,t,i,a){let r=i-e,s=a-t,o=Math.sqrt(r*r+s*s),l=Math.ceil(o/.4),u=this.floorAt(e,t);for(let c=1;c<=l;c++){let f=c/l,d=Math.floor((e+r*f)/2),h=Math.floor((t+s*f)/2);if(!this.isWalkable(d,h))return!1;let g=this.floorY[h*this.w+d];if(Math.abs(g-u)>.55)return!1;u=g}return!0}}});function Ti(n){return lb.has(n)}function Je(n,e){return Ti(n)?n:e}var lb,Mn=Ve(()=>{lb=new Set(["tex_l0_wall","tex_l0_floor","tex_l0_ceil","tex_concrete_wall","tex_concrete_floor","tex_concrete_ceil","tex_pipe_wall","tex_pipe_floor","tex_pipe_ceil","tex_brick_wall","tex_metal","tex_office_wall","tex_office_floor","tex_office_ceil","tex_pool_tile","tex_fun_wall","tex_fun_floor","tex_run_wall","tex_crate","tex_light_panel","prop_door","prop_door_sealed","prop_door_maint","prop_door_weird","prop_cage","prop_rock","prop_generator","prop_terminal","prop_breaker","prop_elevator","prop_poster_fun","prop_radio","item_battery","item_keycard","item_key","item_note","ent_smiler","ent_hound","ent_stalker","ent_wretch","ent_partygoer","ent_chaser","face_hound","face_stalker","face_wretch","face_partygoer","face_chaser","face_lurker","ui_title_bg","ui_ending_bg","amb_hub","amb_l0","amb_l1","amb_l2","amb_l3","amb_l4","amb_l6","amb_pool","amb_fun","amb_run","mus_ending","loop_hum","loop_radio","loop_generator","loop_heartbeat","loop_chase","step_carpet","step_concrete","step_tile","step_water","sfx_pickup","sfx_battery","sfx_flashlight","sfx_door_open","sfx_locked","sfx_switch","sfx_keycard","sfx_generator_start","sfx_breaker","sfx_elevator","sfx_paper","sfx_ui_click","sfx_objective","sfx_noclip","sfx_blackout","sfx_power_on","sfx_steam","sfx_whisper","sfx_jumpscare","sfx_death","sfx_scare","sfx_static","sfx_scald","sfx_door_burst","sfx_cage","sfx_cage_break","sfx_cage_open","sfx_drag","sfx_wrong_door","sfx_wall_rise","sfx_rock","sfx_strobe","sfx_smiler","sfx_hound_growl","sfx_hound_bark","sfx_stalker","sfx_wretch","sfx_partygoer","sfx_smiler_laugh","sfx_hound_drop","sfx_steam_figure","sfx_lurker","sfx_chaser"])});function Kx(n){let e=oi[n];return e.closeup&&Ti(e.closeup)?{image:e.closeup,...ub}:e.image?{image:e.image,fx:e.fx,fy:e.fy,zoom:e.zoom,across:e.across===!0}:null}var oi,ub,fs=Ve(()=>{Mn();oi={smiler:{image:"ent_smiler",fx:.5,fy:.62,zoom:1.35,across:!0,width:.95,height:.95,lift:1.05,emissive:1.6,voice:"sfx_smiler"},hound:{image:"ent_hound",closeup:"face_hound",fx:.5,fy:.46,zoom:3.4,across:!0,width:1.7,height:1.15,lift:0,emissive:0,voice:"sfx_hound_bark"},stalker:{image:"ent_stalker",closeup:"face_stalker",fx:.5,fy:.08,zoom:4.6,width:1,height:2.45,lift:0,emissive:0,voice:"sfx_stalker"},wretch:{image:"ent_wretch",closeup:"face_wretch",fx:.4,fy:.11,zoom:4.2,width:1,height:1.95,lift:0,emissive:0,voice:"sfx_wretch"},partygoer:{image:"ent_partygoer",closeup:"face_partygoer",fx:.55,fy:.125,zoom:4.4,width:1,height:2.1,lift:0,emissive:0,voice:"sfx_partygoer"},chaser:{image:"ent_chaser",closeup:"face_chaser",fx:.5,fy:.33,zoom:2.6,width:1.9,height:2.6,lift:0,emissive:.25,voice:"sfx_chaser"},lurker:{image:null,closeup:"face_lurker",fx:.5,fy:.5,zoom:1,width:1,height:1,lift:0,emissive:0,voice:Je("sfx_lurker","step_water")}},ub={fx:.5,fy:.5,zoom:1.5,across:!0}});async function hf(n){if(document.pointerLockElement===n)return!0;if(typeof n.requestPointerLock!="function")return!1;try{return await n.requestPointerLock(),document.pointerLockElement===n}catch{return!1}}function a0(n,e,t){let i=new Set,a=()=>{let d=(i.has("KeyD")||i.has("ArrowRight")?1:0)-(i.has("KeyA")||i.has("ArrowLeft")?1:0),h=(i.has("KeyW")||i.has("ArrowUp")?1:0)-(i.has("KeyS")||i.has("ArrowDown")?1:0),g=Math.hypot(d,h)||1;e.moveX=d/g,e.moveY=h/g,e.sprintKey=i.has("ShiftLeft")||i.has("ShiftRight")},r=d=>{if(d.repeat)return;let h=db[d.code];if(h==="pause"){e.press(h);return}t()&&(h&&e.press(h),i.add(d.code),a())},s=d=>{i.delete(d.code)&&a()},o=()=>{i.clear(),a()},l=d=>{document.pointerLockElement!==n||!t()||e.addLook(-d.movementX*i0,-d.movementY*i0)},u=d=>{d.button!==0||!t()||hf(n).then(h=>{h&&!t()&&document.exitPointerLock()})},c=!1,f=()=>{let d=document.pointerLockElement===n;if(d&&!t()){document.exitPointerLock();return}c&&!d&&t()&&e.press("pause"),c=d};return document.addEventListener("pointerlockchange",f),window.addEventListener("keydown",r),window.addEventListener("keyup",s),window.addEventListener("blur",o),document.addEventListener("mousemove",l),n.addEventListener("mousedown",u),()=>{window.removeEventListener("keydown",r),window.removeEventListener("keyup",s),window.removeEventListener("blur",o),document.removeEventListener("mousemove",l),document.removeEventListener("pointerlockchange",f),n.removeEventListener("mousedown",u),document.pointerLockElement===n&&document.exitPointerLock()}}var fu,i0,db,hu=Ve(()=>{fu=class{constructor(){E(this,"moveX",0);E(this,"moveY",0);E(this,"sprintKey",!1);E(this,"sprintHeld",!1);E(this,"lookX",0);E(this,"lookY",0);E(this,"queue",[])}get sprint(){return this.sprintKey||this.sprintHeld}addLook(e,t){this.lookX+=e,this.lookY+=t}consumeLook(){let e={dx:this.lookX,dy:this.lookY};return this.lookX=0,this.lookY=0,e}press(e){this.queue.length<8&&this.queue.push(e)}consumeActions(){return this.queue.splice(0,this.queue.length)}reset(){this.moveX=0,this.moveY=0,this.sprintKey=!1,this.sprintHeld=!1,this.lookX=0,this.lookY=0,this.queue.length=0}},i0=.0022;db={KeyE:"interact",KeyF:"flashlight",KeyM:"map",Escape:"pause"}});function tl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function Dn(n,e,t){return Math.max(e,Math.min(t,n))}function iL(n,e){return(n%e+e)%e}function xf(n,e,t){return(1-t)*n+t*e}function Go(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function bv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ju(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function aL(){let n=ju("canvas");return n.style.display="block",n}function Wu(n){n in w0||(w0[n]=!0,console.warn(n))}function rL(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function sL(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function oL(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yf(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function _f(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function wf(n,e,t,i,a){for(let r=0,s=n.length-3;r<=s;r+=3){Lr.fromArray(n,r);let o=a.x*Math.abs(Lr.x)+a.y*Math.abs(Lr.y)+a.z*Math.abs(Lr.z),l=e.dot(Lr),u=t.dot(Lr),c=i.dot(Lr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}function Ff(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function _L(n,e,t,i,a,r,s,o){let l;if(e.side===Un?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,e.side===Wa,o),l===null)return null;Au.copy(o),Au.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Au);return u<t.near||u>t.far?null:{distance:u,point:Au.clone(),object:n}}function Ru(n,e,t,i,a,r,s,o,l,u){n.getVertexPosition(o,Cu),n.getVertexPosition(l,Iu),n.getVertexPosition(u,Eu);let c=_L(n,e,t,i,Cu,Iu,Eu,z0);if(c){let f=new N;Pr.getBarycoord(z0,Cu,Iu,Eu,f),a&&(c.uv=Pr.getInterpolatedAttribute(a,o,l,u,f,new rt)),r&&(c.uv1=Pr.getInterpolatedAttribute(r,o,l,u,f,new rt)),s&&(c.normal=Pr.getInterpolatedAttribute(s,o,l,u,f,new N),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new N,materialIndex:0};Pr.getNormal(Cu,Iu,Eu,d.normal),c.face=d,c.barycoord=f}return c}function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let a in i)e[a]=i[a]}return e}function SL(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cv(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}function Iv(){let n=null,e=!1,t=null,i=null;function a(r,s){t(r,s),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function IL(n){let e=new WeakMap;function t(o,l){let u=o.array,c=o.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,u){let c=l.array,f=l.updateRanges;if(n.bindBuffer(u,o),f.length===0)n.bufferSubData(u,0,c);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],y=f[h];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,f[d]=y)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let y=f[h];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:a,remove:r,update:s}}function lE(n,e,t,i,a,r,s){let o=new qe(0),l=r===!0?0:1,u,c,f=null,d=0,h=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function y(x){let v=!1,S=g(x);S===null?p(o,l):S&&S.isColor&&(p(S,1),v=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){let S=g(v);S&&(S.isCubeTexture||S.mapping===hc)?(c===void 0&&(c=new At(new Nr(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Os(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Er.copy(v.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(oE.makeRotationFromEuler(Er)),c.material.toneMapped=dt.getTransfer(S.colorSpace)!==Lt,(f!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new At(new ki(2,2),new Ht({name:"BackgroundMaterial",uniforms:Os(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Wa,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=dt.getTransfer(S.colorSpace)!==Lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,d=S.version,h=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function p(x,v){x.getRGB(ku,Cv(n)),i.buffers.color.setClear(ku.r,ku.g,ku.b,v,s)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:y,addToRenderList:m}}function uE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null),r=a,s=!1;function o(_,M,H,B,G){let J=!1,V=f(B,H,M);r!==V&&(r=V,u(r.object)),J=h(_,B,H,G),J&&g(_,B,H,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,S(_,M,H,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function u(_){return n.bindVertexArray(_)}function c(_){return n.deleteVertexArray(_)}function f(_,M,H){let B=H.wireframe===!0,G=i[_.id];G===void 0&&(G={},i[_.id]=G);let J=G[M.id];J===void 0&&(J={},G[M.id]=J);let V=J[B];return V===void 0&&(V=d(l()),J[B]=V),V}function d(_){let M=[],H=[],B=[];for(let G=0;G<t;G++)M[G]=0,H[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:H,attributeDivisors:B,object:_,attributes:{},index:null}}function h(_,M,H,B){let G=r.attributes,J=M.attributes,V=0,ne=H.getAttributes();for(let W in ne)if(ne[W].location>=0){let pe=G[W],we=J[W];if(we===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(we=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(we=_.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(_,M,H,B){let G={},J=M.attributes,V=0,ne=H.getAttributes();for(let W in ne)if(ne[W].location>=0){let pe=J[W];pe===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor));let we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),G[W]=we,V++}r.attributes=G,r.attributesNum=V,r.index=B}function y(){let _=r.newAttributes;for(let M=0,H=_.length;M<H;M++)_[M]=0}function m(_){p(_,0)}function p(_,M){let H=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;H[_]=1,B[_]===0&&(n.enableVertexAttribArray(_),B[_]=1),G[_]!==M&&(n.vertexAttribDivisor(_,M),G[_]=M)}function x(){let _=r.newAttributes,M=r.enabledAttributes;for(let H=0,B=M.length;H<B;H++)M[H]!==_[H]&&(n.disableVertexAttribArray(H),M[H]=0)}function v(_,M,H,B,G,J,V){V===!0?n.vertexAttribIPointer(_,M,H,G,J):n.vertexAttribPointer(_,M,H,B,G,J)}function S(_,M,H,B){y();let G=B.attributes,J=H.getAttributes(),V=M.defaultAttributeValues;for(let ne in J){let W=J[ne];if(W.location>=0){let oe=G[ne];if(oe===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor)),oe!==void 0){let pe=oe.normalized,we=oe.itemSize,je=e.get(oe);if(je===void 0)continue;let ot=je.buffer,Y=je.type,te=je.bytesPerElement,_e=Y===n.INT||Y===n.UNSIGNED_INT||oe.gpuType===sp;if(oe.isInterleavedBufferAttribute){let de=oe.data,Be=de.stride,Z=oe.offset;if(de.isInstancedInterleavedBuffer){for(let Ie=0;Ie<W.locationSize;Ie++)p(W.location+Ie,de.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)m(W.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Ie=0;Ie<W.locationSize;Ie++)v(W.location+Ie,we/W.locationSize,Y,pe,Be*te,(Z+we/W.locationSize*Ie)*te,_e)}else{if(oe.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)p(W.location+de,oe.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let de=0;de<W.locationSize;de++)m(W.location+de);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let de=0;de<W.locationSize;de++)v(W.location+de,we/W.locationSize,Y,pe,we*te,we/W.locationSize*de*te,_e)}}else if(V!==void 0){let pe=V[ne];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(W.location,pe);break;case 3:n.vertexAttrib3fv(W.location,pe);break;case 4:n.vertexAttrib4fv(W.location,pe);break;default:n.vertexAttrib1fv(W.location,pe)}}}}x()}function C(){A();for(let _ in i){let M=i[_];for(let H in M){let B=M[H];for(let G in B)c(B[G].object),delete B[G];delete M[H]}delete i[_]}}function I(_){if(i[_.id]===void 0)return;let M=i[_.id];for(let H in M){let B=M[H];for(let G in B)c(B[G].object),delete B[G];delete M[H]}delete i[_.id]}function L(_){for(let M in i){let H=i[M];if(H[_.id]===void 0)continue;let B=H[_.id];for(let G in B)c(B[G].object),delete B[G];delete H[_.id]}}function A(){F(),s=!0,r!==a&&(r=a,u(r.object))}function F(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:F,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function cE(n,e,t){let i;function a(u){i=u}function r(u,c){n.drawArrays(i,u,c),t.update(c,i,1)}function s(u,c,f){f!==0&&(n.drawArraysInstanced(i,u,c,f),t.update(c,i,f))}function o(u,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,f);let h=0;for(let g=0;g<f;g++)h+=c[g];t.update(h,i,1)}function l(u,c,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<u.length;g++)s(u[g],c[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,u,0,c,0,d,0,f);let g=0;for(let y=0;y<f;y++)g+=c[y];for(let y=0;y<d.length;y++)t.update(g,i,d[y])}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dE(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(L){return!(L!==Kn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let A=L===el&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==pa&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==da&&!A)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let L=e.get("EXT_clip_control");L.clipControlEXT(L.LOWER_LEFT_EXT,L.ZERO_TO_ONE_EXT)}let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:C,maxSamples:I}}function fE(n){let e=this,t=null,i=0,a=!1,r=!1,s=new ua,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||a;return a=d,i=f.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!a||g===null||g.length===0||r&&!m)r?c(null):u();else{let x=r?0:i,v=x*4,S=p.clippingState||null;l.value=S,S=c(g,d,v,h);for(let C=0;C!==v;++C)S[C]=t[C];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,h,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=h+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,S=h;v!==y;++v,S+=4)s.copy(f[v]).applyMatrix4(x,o),s.normal.toArray(m,S),m[S+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function hE(n){let e=new WeakMap;function t(s,o){return o===eh?s.mapping=ks:o===th&&(s.mapping=Ds),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===eh||o===th)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let u=new Fh(l.height);return u.fromEquirectangularTexture(n,s),e.set(s,u),s.addEventListener("dispose",a),t(u.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function pE(n){let e=[],t=[],i=[],a=n,r=n-Is+1+O0.length;for(let s=0;s<r;s++){let o=Math.pow(2,a);t.push(o);let l=1/o;s>n-Is?l=O0[s-n+Is-1]:s===0&&(l=0),i.push(l);let u=1/(o-2),c=-u,f=1+u,d=[c,c,f,c,f,f,c,c,f,f,c,f],h=6,g=6,y=3,m=2,p=1,x=new Float32Array(y*g*h),v=new Float32Array(m*g*h),S=new Float32Array(p*g*h);for(let I=0;I<h;I++){let L=I%3*2/3-1,A=I>2?0:-1,F=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];x.set(F,y*g*I),v.set(d,m*g*I);let _=[I,I,I,I,I,I];S.set(_,p*g*I)}let C=new di;C.setAttribute("position",new ui(x,y)),C.setAttribute("uv",new ui(v,m)),C.setAttribute("faceIndex",new ui(S,p)),e.push(C),a>Is&&a--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function V0(n,e,t){let i=new ma(n,e,t);return i.texture.mapping=hc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Du(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function mE(n,e,t){let i=new Float32Array(kr),a=new N(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function G0(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function W0(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function hp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gE(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,u=l===eh||l===th,c=l===ks||l===Ds;if(u||c){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new oc(n)),f=u?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return u&&h&&h.height>0||c&&h&&a(h)?(t===null&&(t=new oc(n)),f=u?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function a(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function xE(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Wu("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function vE(n,e,t,i){let a={},r=new WeakMap;function s(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}d.removeEventListener("dispose",s),delete a[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let h=f.morphAttributes;for(let g in h){let y=h[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function u(f){let d=[],h=f.index,g=f.attributes.position,y=0;if(h!==null){let x=h.array;y=h.version;for(let v=0,S=x.length;v<S;v+=3){let C=x[v+0],I=x[v+1],L=x[v+2];d.push(C,I,I,L,L,C)}}else if(g!==void 0){let x=g.array;y=g.version;for(let v=0,S=x.length/3-1;v<S;v+=3){let C=v+0,I=v+1,L=v+2;d.push(C,I,I,L,L,C)}}else return;let m=new(bv(d)?ic:nc)(d,1);m.version=y;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function c(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&u(f)}else u(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function yE(n,e,t){let i;function a(d){i=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*s),t.update(h,i,1)}function u(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,d*s,g),t.update(h,i,g))}function c(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function f(d,h,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)u(d[p]/s,h[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,y,0,g);let p=0;for(let x=0;x<g;x++)p+=h[x];for(let x=0;x<y.length;x++)t.update(p,i,y[x])}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function _E(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function SE(n,e,t){let i=new WeakMap,a=new kt;function r(s,o,l){let u=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==f){let F=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;h===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let S=o.attributes.position.count*v,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let I=new Float32Array(S*C*4*f),L=new Qu(I,S,C,f);L.type=da,L.needsUpdate=!0;let A=v*4;for(let _=0;_<f;_++){let M=m[_],H=p[_],B=x[_],G=S*C*4*_;for(let J=0;J<M.count;J++){let V=J*A;h===!0&&(a.fromBufferAttribute(M,J),I[G+V+0]=a.x,I[G+V+1]=a.y,I[G+V+2]=a.z,I[G+V+3]=0),g===!0&&(a.fromBufferAttribute(H,J),I[G+V+4]=a.x,I[G+V+5]=a.y,I[G+V+6]=a.z,I[G+V+7]=0),y===!0&&(a.fromBufferAttribute(B,J),I[G+V+8]=a.x,I[G+V+9]=a.y,I[G+V+10]=a.z,I[G+V+11]=B.itemSize===4?a.w:1)}}d={count:f,texture:L,size:new rt(S,C)},i.set(o,d),o.addEventListener("dispose",F)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let y=0;y<u.length;y++)h+=u[y];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function wE(n,e,t,i){let a=new WeakMap;function r(l){let u=i.render.frame,c=l.geometry,f=e.get(l,c);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==u&&(d.update(),a.set(d,u))}return f}function s(){a=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:s}}function Vs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=X0[a];if(r===void 0&&(r=new Float32Array(a),X0[a]=r),e!==0){i.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mc(n,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ME(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function LE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function CE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function IE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;K0.set(i),n.uniformMatrix2fv(this.addr,!1,K0),jt(t,i)}}function EE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;$0.set(i),n.uniformMatrix3fv(this.addr,!1,$0),jt(t,i)}}function TE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;Y0.set(i),n.uniformMatrix4fv(this.addr,!1,Y0),jt(t,i)}}function AE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function RE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function PE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function kE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function DE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function FE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function zE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function UE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function NE(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?(q0.compareFunction=Mv,r=q0):r=Ev,t.setTexture2D(e||r,a)}function OE(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Av,a)}function BE(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Rv,a)}function HE(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Tv,a)}function VE(n){switch(n){case 5126:return ME;case 35664:return bE;case 35665:return LE;case 35666:return CE;case 35674:return IE;case 35675:return EE;case 35676:return TE;case 5124:case 35670:return AE;case 35667:case 35671:return RE;case 35668:case 35672:return PE;case 35669:case 35673:return kE;case 5125:return DE;case 36294:return FE;case 36295:return zE;case 36296:return UE;case 35678:case 36198:case 36298:case 36306:case 35682:return NE;case 35679:case 36299:case 36307:return OE;case 35680:case 36300:case 36308:case 36293:return BE;case 36289:case 36303:case 36311:case 36292:return HE}}function GE(n,e){n.uniform1fv(this.addr,e)}function WE(n,e){let t=Vs(e,this.size,2);n.uniform2fv(this.addr,t)}function qE(n,e){let t=Vs(e,this.size,3);n.uniform3fv(this.addr,t)}function XE(n,e){let t=Vs(e,this.size,4);n.uniform4fv(this.addr,t)}function ZE(n,e){let t=Vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function YE(n,e){let t=Vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $E(n,e){let t=Vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KE(n,e){n.uniform1iv(this.addr,e)}function jE(n,e){n.uniform2iv(this.addr,e)}function JE(n,e){n.uniform3iv(this.addr,e)}function QE(n,e){n.uniform4iv(this.addr,e)}function eT(n,e){n.uniform1uiv(this.addr,e)}function tT(n,e){n.uniform2uiv(this.addr,e)}function nT(n,e){n.uniform3uiv(this.addr,e)}function iT(n,e){n.uniform4uiv(this.addr,e)}function aT(n,e,t){let i=this.cache,a=e.length,r=mc(t,a);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||Ev,r[s])}function rT(n,e,t){let i=this.cache,a=e.length,r=mc(t,a);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Av,r[s])}function sT(n,e,t){let i=this.cache,a=e.length,r=mc(t,a);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||Rv,r[s])}function oT(n,e,t){let i=this.cache,a=e.length,r=mc(t,a);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Tv,r[s])}function lT(n){switch(n){case 5126:return GE;case 35664:return WE;case 35665:return qE;case 35666:return XE;case 35674:return ZE;case 35675:return YE;case 35676:return $E;case 5124:case 35670:return KE;case 35667:case 35671:return jE;case 35668:case 35672:return JE;case 35669:case 35673:return QE;case 5125:return eT;case 36294:return tT;case 36295:return nT;case 36296:return iT;case 35678:case 36198:case 36298:case 36306:case 35682:return aT;case 35679:case 36299:case 36307:return rT;case 35680:case 36300:case 36308:case 36293:return sT;case 36289:case 36303:case 36311:case 36292:return oT}}function j0(n,e){n.seq.push(e),n.map[e.id]=e}function uT(n,e,t){let i=n.name,a=i.length;for(Wf.lastIndex=0;;){let r=Wf.exec(i),s=Wf.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===a){j0(t,u===void 0?new Uh(o,n,e):new Nh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Oh(o),j0(t,f)),t=f}}}function J0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function fT(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function hT(n){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(n),i;switch(e===t?i="":e===$u&&t===Yu?i="LinearDisplayP3ToLinearSRGB":e===Yu&&t===$u&&(i="LinearSRGBToLinearDisplayP3"),n){case Za:case pc:return[i,"LinearTransferOETF"];case mn:case fp:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Q0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=n.getShaderInfoLog(e).trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+fT(n.getShaderSource(e),s)}else return a}function pT(n,e){let t=hT(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function mT(n,e){let t;switch(e){case Nb:t="Linear";break;case Ob:t="Reinhard";break;case Bb:t="Cineon";break;case Hb:t="ACESFilmic";break;case Gb:t="AgX";break;case Wb:t="Neutral";break;case Vb:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function gT(){dt.getLuminanceCoefficients(Fu);let n=Fu.x.toFixed(4),e=Fu.y.toFixed(4),t=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function vT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),s=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function $o(n){return n!==""}function ev(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Bh(n){return n.replace(_T,wT)}function wT(n,e){let t=Xe[e];if(t===void 0){let i=ST.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}function nv(n){return n.replace(MT,bT)}function bT(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function iv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function LT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cv?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xb?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===la&&(e="SHADOWMAP_TYPE_VSM"),e}function CT(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ks:case Ds:e="ENVMAP_TYPE_CUBE";break;case hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function IT(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function ET(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dv:e="ENVMAP_BLENDING_MULTIPLY";break;case zb:e="ENVMAP_BLENDING_MIX";break;case Ub:e="ENVMAP_BLENDING_ADD";break}return e}function TT(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function AT(n,e,t,i){let a=n.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=LT(t),u=CT(t),c=IT(t),f=ET(t),d=TT(t),h=xT(t),g=vT(r),y=a.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),p.length>0&&(p+=`
`)):(m=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ga?"#define TONE_MAPPING":"",t.toneMapping!==Ga?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ga?mT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,pT("linearToOutputTexel",t.outputColorSpace),gT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),s=Bh(s),s=ev(s,t),s=tv(s,t),o=Bh(o),o=ev(o,t),o=tv(o,t),s=nv(s),o=nv(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===S0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===S0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+s,S=x+p+o,C=J0(a,a.VERTEX_SHADER,v),I=J0(a,a.FRAGMENT_SHADER,S);a.attachShader(y,C),a.attachShader(y,I),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function L(M){if(n.debug.checkShaderErrors){let H=a.getProgramInfoLog(y).trim(),B=a.getShaderInfoLog(C).trim(),G=a.getShaderInfoLog(I).trim(),J=!0,V=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,y,C,I);else{let ne=Q0(a,C,"vertex"),W=Q0(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+H+`
`+ne+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||G==="")&&(V=!1);V&&(M.diagnostics={runnable:J,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:G,prefix:p}})}a.deleteShader(C),a.deleteShader(I),A=new Rs(a,y),F=yT(a,y)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let F;this.getAttributes=function(){return F===void 0&&L(this),F};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=a.getProgramParameter(y,cT)),_},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dT++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=I,this}function PT(n,e,t,i,a,r,s){let o=new tc,l=new Hh,u=new Set,c=[],f=a.logarithmicDepthBuffer,d=a.reverseDepthBuffer,h=a.vertexTextures,g=a.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return u.add(_),_===0?"uv":`uv${_}`}function p(_,M,H,B,G){let J=B.fog,V=G.geometry,ne=_.isMeshStandardMaterial?B.environment:null,W=(_.isMeshStandardMaterial?t:e).get(_.envMap||ne),oe=W&&W.mapping===hc?W.image.height:null,pe=y[_.type];_.precision!==null&&(g=a.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let we=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,je=we!==void 0?we.length:0,ot=0;V.morphAttributes.position!==void 0&&(ot=1),V.morphAttributes.normal!==void 0&&(ot=2),V.morphAttributes.color!==void 0&&(ot=3);let Y,te,_e,de;if(pe){let Rn=qi[pe];Y=Rn.vertexShader,te=Rn.fragmentShader}else Y=_.vertexShader,te=_.fragmentShader,l.update(_),_e=l.getVertexShaderID(_),de=l.getFragmentShaderID(_);let Be=n.getRenderTarget(),Z=G.isInstancedMesh===!0,Ie=G.isBatchedMesh===!0,Ae=!!_.map,Ee=!!_.matcap,R=!!W,yt=!!_.aoMap,He=!!_.lightMap,Ge=!!_.bumpMap,ke=!!_.normalMap,pt=!!_.displacementMap,De=!!_.emissiveMap,T=!!_.metalnessMap,w=!!_.roughnessMap,z=_.anisotropy>0,K=_.clearcoat>0,Q=_.dispersion>0,$=_.iridescence>0,Le=_.sheen>0,se=_.transmission>0,ge=z&&!!_.anisotropyMap,at=K&&!!_.clearcoatMap,ie=K&&!!_.clearcoatNormalMap,ve=K&&!!_.clearcoatRoughnessMap,Ne=$&&!!_.iridescenceMap,Oe=$&&!!_.iridescenceThicknessMap,ye=Le&&!!_.sheenColorMap,Qe=Le&&!!_.sheenRoughnessMap,We=!!_.specularMap,_t=!!_.specularColorMap,P=!!_.specularIntensityMap,fe=se&&!!_.transmissionMap,q=se&&!!_.thicknessMap,j=!!_.gradientMap,le=!!_.alphaMap,he=_.alphaTest>0,tt=!!_.alphaHash,Wt=!!_.extensions,An=Ga;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(An=n.toneMapping);let lt={shaderID:pe,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:te,defines:_.defines,customVertexShaderID:_e,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Ie,batchingColor:Ie&&G._colorsTexture!==null,instancing:Z,instancingColor:Z&&G.instanceColor!==null,instancingMorph:Z&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Be===null?n.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Za,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:Ee,envMap:R,envMapMode:R&&W.mapping,envMapCubeUVHeight:oe,aoMap:yt,lightMap:He,bumpMap:Ge,normalMap:ke,displacementMap:h&&pt,emissiveMap:De,normalMapObjectSpace:ke&&_.normalMapType===$b,normalMapTangentSpace:ke&&_.normalMapType===Yb,metalnessMap:T,roughnessMap:w,anisotropy:z,anisotropyMap:ge,clearcoat:K,clearcoatMap:at,clearcoatNormalMap:ie,clearcoatRoughnessMap:ve,dispersion:Q,iridescence:$,iridescenceMap:Ne,iridescenceThicknessMap:Oe,sheen:Le,sheenColorMap:ye,sheenRoughnessMap:Qe,specularMap:We,specularColorMap:_t,specularIntensityMap:P,transmission:se,transmissionMap:fe,thicknessMap:q,gradientMap:j,opaque:_.transparent===!1&&_.blending===Es&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:tt,combine:_.combine,mapUv:Ae&&m(_.map.channel),aoMapUv:yt&&m(_.aoMap.channel),lightMapUv:He&&m(_.lightMap.channel),bumpMapUv:Ge&&m(_.bumpMap.channel),normalMapUv:ke&&m(_.normalMap.channel),displacementMapUv:pt&&m(_.displacementMap.channel),emissiveMapUv:De&&m(_.emissiveMap.channel),metalnessMapUv:T&&m(_.metalnessMap.channel),roughnessMapUv:w&&m(_.roughnessMap.channel),anisotropyMapUv:ge&&m(_.anisotropyMap.channel),clearcoatMapUv:at&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&m(_.sheenRoughnessMap.channel),specularMapUv:We&&m(_.specularMap.channel),specularColorMapUv:_t&&m(_.specularColorMap.channel),specularIntensityMapUv:P&&m(_.specularIntensityMap.channel),transmissionMapUv:fe&&m(_.transmissionMap.channel),thicknessMapUv:q&&m(_.thicknessMap.channel),alphaMapUv:le&&m(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ke||z),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(Ae||le),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:G.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:An,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$n,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return lt.vertexUv1s=u.has(1),lt.vertexUv2s=u.has(2),lt.vertexUv3s=u.has(3),u.clear(),lt}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)M.push(H),M.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(v(M,_),S(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function S(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),_.push(o.mask)}function C(_){let M=y[_.type],H;if(M){let B=qi[M];H=wL.clone(B.uniforms)}else H=_.uniforms;return H}function I(_,M){let H;for(let B=0,G=c.length;B<G;B++){let J=c[B];if(J.cacheKey===M){H=J,++H.usedTimes;break}}return H===void 0&&(H=new AT(n,M,_,r),c.push(H)),H}function L(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),_.destroy()}}function A(_){l.remove(_)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:C,acquireProgram:I,releaseProgram:L,releaseShaderCache:A,programs:c,dispose:F}}function kT(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function a(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function DT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function av(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rv(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function s(f,d,h,g,y,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=y,p.group=m),e++,p}function o(f,d,h,g,y,m){let p=s(f,d,h,g,y,m);h.transmission>0?i.push(p):h.transparent===!0?a.push(p):t.push(p)}function l(f,d,h,g,y,m){let p=s(f,d,h,g,y,m);h.transmission>0?i.unshift(p):h.transparent===!0?a.unshift(p):t.unshift(p)}function u(f,d){t.length>1&&t.sort(f||DT),i.length>1&&i.sort(d||av),a.length>1&&a.sort(d||av)}function c(){for(let f=e,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:o,unshift:l,finish:c,sort:u}}function FT(){let n=new WeakMap;function e(i,a){let r=n.get(i),s;return r===void 0?(s=new rv,n.set(i,[s])):a>=r.length?(s=new rv,r.push(s)):s=r[a],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function zT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function UT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function OT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function BT(n){let e=new zT,t=UT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);let a=new N,r=new Xt,s=new Xt;function o(u){let c=0,f=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let h=0,g=0,y=0,m=0,p=0,x=0,v=0,S=0,C=0,I=0,L=0;u.sort(OT);for(let F=0,_=u.length;F<_;F++){let M=u[F],H=M.color,B=M.intensity,G=M.distance,J=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)c+=H.r*B,f+=H.g*B,d+=H.b*B;else if(M.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(M.sh.coefficients[V],B);L++}else if(M.isDirectionalLight){let V=e.get(M);if(V.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let ne=M.shadow,W=t.get(M);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=J,i.directionalShadowMatrix[h]=M.shadow.matrix,x++}i.directional[h]=V,h++}else if(M.isSpotLight){let V=e.get(M);V.position.setFromMatrixPosition(M.matrixWorld),V.color.copy(H).multiplyScalar(B),V.distance=G,V.coneCos=Math.cos(M.angle),V.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),V.decay=M.decay,i.spot[y]=V;let ne=M.shadow;if(M.map&&(i.spotLightMap[C]=M.map,C++,ne.updateMatrices(M),M.castShadow&&I++),i.spotLightMatrix[y]=ne.matrix,M.castShadow){let W=t.get(M);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,i.spotShadow[y]=W,i.spotShadowMap[y]=J,S++}y++}else if(M.isRectAreaLight){let V=e.get(M);V.color.copy(H).multiplyScalar(B),V.halfWidth.set(M.width*.5,0,0),V.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=V,m++}else if(M.isPointLight){let V=e.get(M);if(V.color.copy(M.color).multiplyScalar(M.intensity),V.distance=M.distance,V.decay=M.decay,M.castShadow){let ne=M.shadow,W=t.get(M);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,W.shadowCameraNear=ne.camera.near,W.shadowCameraFar=ne.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=M.shadow.matrix,v++}i.point[g]=V,g++}else if(M.isHemisphereLight){let V=e.get(M);V.skyColor.copy(M.color).multiplyScalar(B),V.groundColor.copy(M.groundColor).multiplyScalar(B),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==h||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==v||A.numSpotShadows!==S||A.numSpotMaps!==C||A.numLightProbes!==L)&&(i.directional.length=h,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=S+C-I,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,A.directionalLength=h,A.pointLength=g,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=v,A.numSpotShadows=S,A.numSpotMaps=C,A.numLightProbes=L,i.version=NT++)}function l(u,c){let f=0,d=0,h=0,g=0,y=0,m=c.matrixWorldInverse;for(let p=0,x=u.length;p<x;p++){let v=u[p];if(v.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),f++}else if(v.isSpotLight){let S=i.spot[h];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),h++}else if(v.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),s.identity(),r.copy(v.matrixWorld),r.premultiply(m),s.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),g++}else if(v.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let S=i.hemi[y];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function sv(n){let e=new BT(n),t=[],i=[];function a(c){u.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function s(c){i.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function HT(n){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new sv(n),e.set(a,[o])):r>=s.length?(o=new sv(n),s.push(o)):o=s[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function WT(n,e,t){let i=new sc,a=new rt,r=new rt,s=new kt,o=new Gh({depthPacking:Zb}),l=new Wh,u={},c=t.maxTextureSize,f={[Wa]:Un,[Un]:Wa,[$n]:$n},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:VT,fragmentShader:GT}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new di;g.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cv;let p=this.type;this.render=function(I,L,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let F=n.getRenderTarget(),_=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Va),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=p!==la&&this.type===la,G=p===la&&this.type!==la;for(let J=0,V=I.length;J<V;J++){let ne=I[J],W=ne.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);let oe=W.getFrameExtents();if(a.multiply(oe),r.copy(W.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(r.x=Math.floor(c/oe.x),a.x=r.x*oe.x,W.mapSize.x=r.x),a.y>c&&(r.y=Math.floor(c/oe.y),a.y=r.y*oe.y,W.mapSize.y=r.y)),W.map===null||B===!0||G===!0){let we=this.type!==la?{minFilter:zn,magFilter:zn}:{};W.map!==null&&W.map.dispose(),W.map=new ma(a.x,a.y,we),W.map.texture.name=ne.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let pe=W.getViewportCount();for(let we=0;we<pe;we++){let je=W.getViewport(we);s.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),H.viewport(s),W.updateMatrices(ne,we),i=W.getFrustum(),S(L,A,W.camera,ne,this.type)}W.isPointLightShadow!==!0&&this.type===la&&x(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(F,_,M)};function x(I,L){let A=e.update(y);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,h.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ma(a.x,a.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,A,d,y,null),h.uniforms.shadow_pass.value=I.mapPass.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,A,h,y,null)}function v(I,L,A,F){let _=null,M=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(M!==void 0)_=M;else if(_=A.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let H=_.uuid,B=L.uuid,G=u[H];G===void 0&&(G={},u[H]=G);let J=G[B];J===void 0&&(J=_.clone(),G[B]=J,L.addEventListener("dispose",C)),_=J}if(_.visible=L.visible,_.wireframe=L.wireframe,F===la?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:f[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let H=n.properties.get(_);H.light=A}return _}function S(I,L,A,F,_){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===la)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let B=e.update(I),G=I.material;if(Array.isArray(G)){let J=B.groups;for(let V=0,ne=J.length;V<ne;V++){let W=J[V],oe=G[W.materialIndex];if(oe&&oe.visible){let pe=v(I,oe,F,_);I.onBeforeShadow(n,I,L,A,B,pe,W),n.renderBufferDirect(A,null,B,pe,I,W),I.onAfterShadow(n,I,L,A,B,pe,W)}}}else if(G.visible){let J=v(I,G,F,_);I.onBeforeShadow(n,I,L,A,B,J,null),n.renderBufferDirect(A,null,B,J,I,null),I.onAfterShadow(n,I,L,A,B,J,null)}}let H=I.children;for(let B=0,G=H.length;B<G;B++)S(H[B],L,A,F,_)}function C(I){I.target.removeEventListener("dispose",C);for(let A in u){let F=u[A],_=I.target.uuid;_ in F&&(F[_].dispose(),delete F[_])}}}function XT(n){function e(){let P=!1,fe=new kt,q=null,j=new kt(0,0,0,0);return{setMask:function(le){q!==le&&!P&&(n.colorMask(le,le,le,le),q=le)},setLocked:function(le){P=le},setClear:function(le,he,tt,Wt,An){An===!0&&(le*=Wt,he*=Wt,tt*=Wt),fe.set(le,he,tt,Wt),j.equals(fe)===!1&&(n.clearColor(le,he,tt,Wt),j.copy(fe))},reset:function(){P=!1,q=null,j.set(-1,0,0,0)}}}function t(){let P=!1,fe=!1,q=null,j=null,le=null;return{setReversed:function(he){fe=he},setTest:function(he){he?_e(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(he){q!==he&&!P&&(n.depthMask(he),q=he)},setFunc:function(he){if(fe&&(he=qT[he]),j!==he){switch(he){case Zf:n.depthFunc(n.NEVER);break;case Yf:n.depthFunc(n.ALWAYS);break;case $f:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case Kf:n.depthFunc(n.EQUAL);break;case jf:n.depthFunc(n.GEQUAL);break;case Jf:n.depthFunc(n.GREATER);break;case Qf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=he}},setLocked:function(he){P=he},setClear:function(he){le!==he&&(n.clearDepth(he),le=he)},reset:function(){P=!1,q=null,j=null,le=null}}}function i(){let P=!1,fe=null,q=null,j=null,le=null,he=null,tt=null,Wt=null,An=null;return{setTest:function(lt){P||(lt?_e(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(lt){fe!==lt&&!P&&(n.stencilMask(lt),fe=lt)},setFunc:function(lt,Rn,Ji){(q!==lt||j!==Rn||le!==Ji)&&(n.stencilFunc(lt,Rn,Ji),q=lt,j=Rn,le=Ji)},setOp:function(lt,Rn,Ji){(he!==lt||tt!==Rn||Wt!==Ji)&&(n.stencilOp(lt,Rn,Ji),he=lt,tt=Rn,Wt=Ji)},setLocked:function(lt){P=lt},setClear:function(lt){An!==lt&&(n.clearStencil(lt),An=lt)},reset:function(){P=!1,fe=null,q=null,j=null,le=null,he=null,tt=null,Wt=null,An=null}}}let a=new e,r=new t,s=new i,o=new WeakMap,l=new WeakMap,u={},c={},f=new WeakMap,d=[],h=null,g=!1,y=null,m=null,p=null,x=null,v=null,S=null,C=null,I=new qe(0,0,0),L=0,A=!1,F=null,_=null,M=null,H=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,V=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(ne)[1]),J=V>=1):ne.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),J=V>=2);let W=null,oe={},pe=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),je=new kt().fromArray(pe),ot=new kt().fromArray(we);function Y(P,fe,q,j){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(P,he),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<q;tt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(fe+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let te={};te[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),s.setClear(0),_e(n.DEPTH_TEST),r.setFunc(Ps),He(!1),Ge(h0),_e(n.CULL_FACE),R(Va);function _e(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function de(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Be(P,fe){return c[P]!==fe?(n.bindFramebuffer(P,fe),c[P]=fe,P===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=fe),P===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Z(P,fe){let q=d,j=!1;if(P){q=f.get(fe),q===void 0&&(q=[],f.set(fe,q));let le=P.textures;if(q.length!==le.length||q[0]!==n.COLOR_ATTACHMENT0){for(let he=0,tt=le.length;he<tt;he++)q[he]=n.COLOR_ATTACHMENT0+he;q.length=le.length,j=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,j=!0);j&&n.drawBuffers(q)}function Ie(P){return h!==P?(n.useProgram(P),h=P,!0):!1}let Ae={[Rr]:n.FUNC_ADD,[yb]:n.FUNC_SUBTRACT,[_b]:n.FUNC_REVERSE_SUBTRACT};Ae[Sb]=n.MIN,Ae[wb]=n.MAX;let Ee={[Mb]:n.ZERO,[bb]:n.ONE,[Lb]:n.SRC_COLOR,[qf]:n.SRC_ALPHA,[Rb]:n.SRC_ALPHA_SATURATE,[Tb]:n.DST_COLOR,[Ib]:n.DST_ALPHA,[Cb]:n.ONE_MINUS_SRC_COLOR,[Xf]:n.ONE_MINUS_SRC_ALPHA,[Ab]:n.ONE_MINUS_DST_COLOR,[Eb]:n.ONE_MINUS_DST_ALPHA,[Pb]:n.CONSTANT_COLOR,[kb]:n.ONE_MINUS_CONSTANT_COLOR,[Db]:n.CONSTANT_ALPHA,[Fb]:n.ONE_MINUS_CONSTANT_ALPHA};function R(P,fe,q,j,le,he,tt,Wt,An,lt){if(P===Va){g===!0&&(de(n.BLEND),g=!1);return}if(g===!1&&(_e(n.BLEND),g=!0),P!==vb){if(P!==y||lt!==A){if((m!==Rr||v!==Rr)&&(n.blendEquation(n.FUNC_ADD),m=Rr,v=Rr),lt)switch(P){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFunc(n.ONE,n.ONE);break;case p0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case m0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case p0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case m0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}p=null,x=null,S=null,C=null,I.set(0,0,0),L=0,y=P,A=lt}return}le=le||fe,he=he||q,tt=tt||j,(fe!==m||le!==v)&&(n.blendEquationSeparate(Ae[fe],Ae[le]),m=fe,v=le),(q!==p||j!==x||he!==S||tt!==C)&&(n.blendFuncSeparate(Ee[q],Ee[j],Ee[he],Ee[tt]),p=q,x=j,S=he,C=tt),(Wt.equals(I)===!1||An!==L)&&(n.blendColor(Wt.r,Wt.g,Wt.b,An),I.copy(Wt),L=An),y=P,A=!1}function yt(P,fe){P.side===$n?de(n.CULL_FACE):_e(n.CULL_FACE);let q=P.side===Un;fe&&(q=!q),He(q),P.blending===Es&&P.transparent===!1?R(Va):R(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let j=P.stencilWrite;s.setTest(j),j&&(s.setMask(P.stencilWriteMask),s.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),s.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function Ge(P){P!==mb?(_e(n.CULL_FACE),P!==_&&(P===h0?n.cullFace(n.BACK):P===gb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),_=P}function ke(P){P!==M&&(J&&n.lineWidth(P),M=P)}function pt(P,fe,q){P?(_e(n.POLYGON_OFFSET_FILL),(H!==fe||B!==q)&&(n.polygonOffset(fe,q),H=fe,B=q)):de(n.POLYGON_OFFSET_FILL)}function De(P){P?_e(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function T(P){P===void 0&&(P=n.TEXTURE0+G-1),W!==P&&(n.activeTexture(P),W=P)}function w(P,fe,q){q===void 0&&(W===null?q=n.TEXTURE0+G-1:q=W);let j=oe[q];j===void 0&&(j={type:void 0,texture:void 0},oe[q]=j),(j.type!==P||j.texture!==fe)&&(W!==q&&(n.activeTexture(q),W=q),n.bindTexture(P,fe||te[P]),j.type=P,j.texture=fe)}function z(){let P=oe[W];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Oe(P){je.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),je.copy(P))}function ye(P){ot.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ot.copy(P))}function Qe(P,fe){let q=l.get(fe);q===void 0&&(q=new WeakMap,l.set(fe,q));let j=q.get(P);j===void 0&&(j=n.getUniformBlockIndex(fe,P.name),q.set(P,j))}function We(P,fe){let j=l.get(fe).get(P);o.get(fe)!==j&&(n.uniformBlockBinding(fe,j,P.__bindingPointIndex),o.set(fe,j))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},W=null,oe={},c={},f=new WeakMap,d=[],h=null,g=!1,y=null,m=null,p=null,x=null,v=null,S=null,C=null,I=new qe(0,0,0),L=0,A=!1,F=null,_=null,M=null,H=null,B=null,je.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),s.reset()}return{buffers:{color:a,depth:r,stencil:s},enable:_e,disable:de,bindFramebuffer:Be,drawBuffers:Z,useProgram:Ie,setBlending:R,setMaterial:yt,setFlipSided:He,setCullFace:Ge,setLineWidth:ke,setPolygonOffset:pt,setScissorTest:De,activeTexture:T,bindTexture:w,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:ve,texImage3D:Ne,updateUBOMapping:Qe,uniformBlockBinding:We,texStorage2D:at,texStorage3D:ie,texSubImage2D:$,texSubImage3D:Le,compressedTexSubImage2D:se,compressedTexSubImage3D:ge,scissor:Oe,viewport:ye,reset:_t}}function ov(n,e,t,i){let a=ZT(i);switch(t){case gv:return n*e;case vv:return n*e;case yv:return n*e*2;case _v:return n*e/a.components*a.byteLength;case up:return n*e/a.components*a.byteLength;case Sv:return n*e*2/a.components*a.byteLength;case cp:return n*e*2/a.components*a.byteLength;case xv:return n*e*3/a.components*a.byteLength;case Kn:return n*e*4/a.components*a.byteLength;case dp:return n*e*4/a.components*a.byteLength;case Ou:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case sh:return Math.max(n,16)*Math.max(e,8)/4;case ih:case rh:return Math.max(n,8)*Math.max(e,8)/2;case oh:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gu:case bh:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wv:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ih:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ZT(n){switch(n){case pa:case hv:return{byteLength:1,components:1};case Jo:case pv:case el:return{byteLength:2,components:1};case op:case lp:return{byteLength:2,components:4};case Fr:case sp:case da:return{byteLength:4,components:1};case mv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function YT(n,e,t,i,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new rt,c=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return h?new OffscreenCanvas(T,w):ju("canvas")}function y(T,w,z){let K=1,Q=De(T);if((Q.width>z||Q.height>z)&&(K=z/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(K*Q.width),Le=Math.floor(K*Q.height);f===void 0&&(f=g($,Le));let se=w?g($,Le):f;return se.width=$,se.height=Le,se.getContext("2d").drawImage(T,0,0,$,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Le+")."),se}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps&&T.minFilter!==zn&&T.minFilter!==Fn}function p(T){n.generateMipmap(T)}function x(T,w,z,K,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=w;if(w===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),w===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),w===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),w===n.RGBA){let Le=Q?Zu:dt.getTransfer(K);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=Le===Lt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(T,w){let z;return T?w===null||w===Fr||w===Fs?z=n.DEPTH24_STENCIL8:w===da?z=n.DEPTH32F_STENCIL8:w===Jo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fr||w===Fs?z=n.DEPTH_COMPONENT24:w===da?z=n.DEPTH_COMPONENT32F:w===Jo&&(z=n.DEPTH_COMPONENT16),z}function S(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==zn&&T.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function C(T){let w=T.target;w.removeEventListener("dispose",C),L(w),w.isVideoTexture&&c.delete(w)}function I(T){let w=T.target;w.removeEventListener("dispose",I),F(w)}function L(T){let w=i.get(T);if(w.__webglInit===void 0)return;let z=T.source,K=d.get(z);if(K){let Q=K[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&A(T),Object.keys(K).length===0&&d.delete(z)}i.remove(T)}function A(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let z=T.source,K=d.get(z);delete K[w.__cacheKey],s.memory.textures--}function F(T){let w=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let Q=0;Q<w.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)n.deleteFramebuffer(w.__webglFramebuffer[K]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=T.textures;for(let K=0,Q=z.length;K<Q;K++){let $=i.get(z[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(z[K])}i.remove(T)}let _=0;function M(){_=0}function H(){let T=_;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),_+=1,T}function B(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function G(T,w){let z=i.get(T);if(T.isVideoTexture&&ke(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(z,T,w);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function J(T,w){let z=i.get(T);if(T.version>0&&z.__version!==T.version){ot(z,T,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function V(T,w){let z=i.get(T);if(T.version>0&&z.__version!==T.version){ot(z,T,w);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function ne(T,w){let z=i.get(T);if(T.version>0&&z.__version!==T.version){Y(z,T,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}let W={[jo]:n.REPEAT,[ca]:n.CLAMP_TO_EDGE,[nh]:n.MIRRORED_REPEAT},oe={[zn]:n.NEAREST,[qb]:n.NEAREST_MIPMAP_NEAREST,[mu]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[pf]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},pe={[Kb]:n.NEVER,[nL]:n.ALWAYS,[jb]:n.LESS,[Mv]:n.LEQUAL,[Jb]:n.EQUAL,[tL]:n.GEQUAL,[Qb]:n.GREATER,[eL]:n.NOTEQUAL};function we(T,w){if(w.type===da&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===pf||w.magFilter===mu||w.magFilter===Dr||w.minFilter===Fn||w.minFilter===pf||w.minFilter===mu||w.minFilter===Dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,W[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,W[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,W[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zn||w.minFilter!==mu&&w.minFilter!==Dr||w.type===da&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function je(T,w){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",C));let K=w.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let $=B(w);if($!==T.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),Q[$].usedTimes++;let Le=Q[T.__cacheKey];Le!==void 0&&(Q[T.__cacheKey].usedTimes--,Le.usedTimes===0&&A(w)),T.__cacheKey=$,T.__webglTexture=Q[$].texture}return z}function ot(T,w,z){let K=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=n.TEXTURE_3D);let Q=je(T,w),$=w.source;t.bindTexture(K,T.__webglTexture,n.TEXTURE0+z);let Le=i.get($);if($.version!==Le.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);let se=dt.getPrimaries(dt.workingColorSpace),ge=w.colorSpace===Ha?null:dt.getPrimaries(w.colorSpace),at=w.colorSpace===Ha||se===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let ie=y(w.image,!1,a.maxTextureSize);ie=pt(w,ie);let ve=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),Oe=x(w.internalFormat,ve,Ne,w.colorSpace,w.isVideoTexture);we(K,w);let ye,Qe=w.mipmaps,We=w.isVideoTexture!==!0,_t=Le.__version===void 0||Q===!0,P=$.dataReady,fe=S(w,ie);if(w.isDepthTexture)Oe=v(w.format===zs,w.type),_t&&(We?t.texStorage2D(n.TEXTURE_2D,1,Oe,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ie.width,ie.height,0,ve,Ne,null));else if(w.isDataTexture)if(Qe.length>0){We&&_t&&t.texStorage2D(n.TEXTURE_2D,fe,Oe,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)ye=Qe[q],We?P&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,ve,Ne,ye.data):t.texImage2D(n.TEXTURE_2D,q,Oe,ye.width,ye.height,0,ve,Ne,ye.data);w.generateMipmaps=!1}else We?(_t&&t.texStorage2D(n.TEXTURE_2D,fe,Oe,ie.width,ie.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,ve,Ne,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,ie.width,ie.height,0,ve,Ne,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){We&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Oe,Qe[0].width,Qe[0].height,ie.depth);for(let q=0,j=Qe.length;q<j;q++)if(ye=Qe[q],w.format!==Kn)if(ve!==null)if(We){if(P)if(w.layerUpdates.size>0){let le=ov(ye.width,ye.height,w.format,w.type);for(let he of w.layerUpdates){let tt=ye.data.subarray(he*le/ye.data.BYTES_PER_ELEMENT,(he+1)*le/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,he,ye.width,ye.height,1,ve,tt,0,0)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,ie.depth,ve,ye.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Oe,ye.width,ye.height,ie.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,ie.depth,ve,Ne,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Oe,ye.width,ye.height,ie.depth,0,ve,Ne,ye.data)}else{We&&_t&&t.texStorage2D(n.TEXTURE_2D,fe,Oe,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)ye=Qe[q],w.format!==Kn?ve!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Oe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?P&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,ve,Ne,ye.data):t.texImage2D(n.TEXTURE_2D,q,Oe,ye.width,ye.height,0,ve,Ne,ye.data)}else if(w.isDataArrayTexture)if(We){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Oe,ie.width,ie.height,ie.depth),P)if(w.layerUpdates.size>0){let q=ov(ie.width,ie.height,w.format,w.type);for(let j of w.layerUpdates){let le=ie.data.subarray(j*q/ie.data.BYTES_PER_ELEMENT,(j+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ie.width,ie.height,1,ve,Ne,le)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,Ne,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ie.width,ie.height,ie.depth,0,ve,Ne,ie.data);else if(w.isData3DTexture)We?(_t&&t.texStorage3D(n.TEXTURE_3D,fe,Oe,ie.width,ie.height,ie.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,Ne,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ie.width,ie.height,ie.depth,0,ve,Ne,ie.data);else if(w.isFramebufferTexture){if(_t)if(We)t.texStorage2D(n.TEXTURE_2D,fe,Oe,ie.width,ie.height);else{let q=ie.width,j=ie.height;for(let le=0;le<fe;le++)t.texImage2D(n.TEXTURE_2D,le,Oe,q,j,0,ve,Ne,null),q>>=1,j>>=1}}else if(Qe.length>0){if(We&&_t){let q=De(Qe[0]);t.texStorage2D(n.TEXTURE_2D,fe,Oe,q.width,q.height)}for(let q=0,j=Qe.length;q<j;q++)ye=Qe[q],We?P&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ve,Ne,ye):t.texImage2D(n.TEXTURE_2D,q,Oe,ve,Ne,ye);w.generateMipmaps=!1}else if(We){if(_t){let q=De(ie);t.texStorage2D(n.TEXTURE_2D,fe,Oe,q.width,q.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ne,ie)}else t.texImage2D(n.TEXTURE_2D,0,Oe,ve,Ne,ie);m(w)&&p(K),Le.__version=$.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Y(T,w,z){if(w.image.length!==6)return;let K=je(T,w),Q=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);let $=i.get(Q);if(Q.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+z);let Le=dt.getPrimaries(dt.workingColorSpace),se=w.colorSpace===Ha?null:dt.getPrimaries(w.colorSpace),ge=w.colorSpace===Ha||Le===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,ie=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let j=0;j<6;j++)!at&&!ie?ve[j]=y(w.image[j],!0,a.maxCubemapSize):ve[j]=ie?w.image[j].image:w.image[j],ve[j]=pt(w,ve[j]);let Ne=ve[0],Oe=r.convert(w.format,w.colorSpace),ye=r.convert(w.type),Qe=x(w.internalFormat,Oe,ye,w.colorSpace),We=w.isVideoTexture!==!0,_t=$.__version===void 0||K===!0,P=Q.dataReady,fe=S(w,Ne);we(n.TEXTURE_CUBE_MAP,w);let q;if(at){We&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Qe,Ne.width,Ne.height);for(let j=0;j<6;j++){q=ve[j].mipmaps;for(let le=0;le<q.length;le++){let he=q[le];w.format!==Kn?Oe!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,0,0,he.width,he.height,Oe,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,Qe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,0,0,he.width,he.height,Oe,ye,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le,Qe,he.width,he.height,0,Oe,ye,he.data)}}}else{if(q=w.mipmaps,We&&_t){q.length>0&&fe++;let j=De(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Qe,j.width,j.height)}for(let j=0;j<6;j++)if(ie){We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ve[j].width,ve[j].height,Oe,ye,ve[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,ve[j].width,ve[j].height,0,Oe,ye,ve[j].data);for(let le=0;le<q.length;le++){let tt=q[le].image[j].image;We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,0,0,tt.width,tt.height,Oe,ye,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,Qe,tt.width,tt.height,0,Oe,ye,tt.data)}}else{We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Oe,ye,ve[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,Oe,ye,ve[j]);for(let le=0;le<q.length;le++){let he=q[le];We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,0,0,Oe,ye,he.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,le+1,Qe,Oe,ye,he.image[j])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),$.__version=Q.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function te(T,w,z,K,Q,$){let Le=r.convert(z.format,z.colorSpace),se=r.convert(z.type),ge=x(z.internalFormat,Le,se,z.colorSpace);if(!i.get(w).__hasExternalTextures){let ie=Math.max(1,w.width>>$),ve=Math.max(1,w.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,ge,ie,ve,w.depth,0,Le,se,null):t.texImage2D(Q,$,ge,ie,ve,0,Le,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ge(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,i.get(z).__webglTexture,0,He(w)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,i.get(z).__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(T,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let K=w.depthTexture,Q=K&&K.isDepthTexture?K.type:null,$=v(w.stencilBuffer,Q),Le=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=He(w);Ge(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,$,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,T)}else{let K=w.textures;for(let Q=0;Q<K.length;Q++){let $=K[Q],Le=r.convert($.format,$.colorSpace),se=r.convert($.type),ge=x($.internalFormat,Le,se,$.colorSpace),at=He(w);z&&Ge(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ge,w.width,w.height):Ge(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,ge,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ge,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let K=i.get(w.depthTexture).__webglTexture,Q=He(w);if(w.depthTexture.format===Ts)Ge(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(w.depthTexture.format===zs)Ge(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Be(T){let w=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=K}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");de(w.__webglFramebuffer,T)}else if(z){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=n.createRenderbuffer(),_e(w.__webglDepthbuffer[K],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),_e(w.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(T,w,z){let K=i.get(T);w!==void 0&&te(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Be(T)}function Ie(T){let w=T.texture,z=i.get(T),K=i.get(w);T.addEventListener("dispose",I);let Q=T.textures,$=T.isWebGLCubeRenderTarget===!0,Le=Q.length>1;if(Le||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=w.version,s.memory.textures++),$){z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[se]=[];for(let ge=0;ge<w.mipmaps.length;ge++)z.__webglFramebuffer[se][ge]=n.createFramebuffer()}else z.__webglFramebuffer[se]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)z.__webglFramebuffer[se]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Le)for(let se=0,ge=Q.length;se<ge;se++){let at=i.get(Q[se]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Ge(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let se=0;se<Q.length;se++){let ge=Q[se];z.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[se]);let at=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),ve=x(ge.internalFormat,at,ie,ge.colorSpace,T.isXRRenderTarget===!0),Ne=He(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ve,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,z.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),we(n.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)te(z.__webglFramebuffer[se][ge],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge);else te(z.__webglFramebuffer[se],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let se=0,ge=Q.length;se<ge;se++){let at=Q[se],ie=i.get(at);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),we(n.TEXTURE_2D,at),te(z.__webglFramebuffer,T,at,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),m(at)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,K.__webglTexture),we(se,w),w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)te(z.__webglFramebuffer[ge],T,w,n.COLOR_ATTACHMENT0,se,ge);else te(z.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,se,0);m(w)&&p(se),t.unbindTexture()}T.depthBuffer&&Be(T)}function Ae(T){let w=T.textures;for(let z=0,K=w.length;z<K;z++){let Q=w[z];if(m(Q)){let $=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Le=i.get(Q).__webglTexture;t.bindTexture($,Le),p($),t.unbindTexture()}}}let Ee=[],R=[];function yt(T){if(T.samples>0){if(Ge(T)===!1){let w=T.textures,z=T.width,K=T.height,Q=n.COLOR_BUFFER_BIT,$=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(T),se=w.length>1;if(se)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[ge]);let at=i.get(w[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,z,K,0,0,z,K,Q,n.NEAREST),l===!0&&(Ee.length=0,R.length=0,Ee.push(n.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ee.push($),R.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Le.__webglColorRenderbuffer[ge]);let at=i.get(w[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function He(T){return Math.min(a.maxSamples,T.samples)}function Ge(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ke(T){let w=s.render.frame;c.get(T)!==w&&(c.set(T,w),T.update())}function pt(T,w){let z=T.colorSpace,K=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Za&&z!==Ha&&(dt.getTransfer(z)===Lt?(K!==Kn||Q!==pa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function De(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=M,this.setTexture2D=G,this.setTexture2DArray=J,this.setTexture3D=V,this.setTextureCube=ne,this.rebindTextures=Z,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ge}function $T(n,e){function t(i,a=Ha){let r,s=dt.getTransfer(a);if(i===pa)return n.UNSIGNED_BYTE;if(i===op)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mv)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hv)return n.BYTE;if(i===pv)return n.SHORT;if(i===Jo)return n.UNSIGNED_SHORT;if(i===sp)return n.INT;if(i===Fr)return n.UNSIGNED_INT;if(i===da)return n.FLOAT;if(i===el)return n.HALF_FLOAT;if(i===gv)return n.ALPHA;if(i===xv)return n.RGB;if(i===Kn)return n.RGBA;if(i===vv)return n.LUMINANCE;if(i===yv)return n.LUMINANCE_ALPHA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===_v)return n.RED;if(i===up)return n.RED_INTEGER;if(i===Sv)return n.RG;if(i===cp)return n.RG_INTEGER;if(i===dp)return n.RGBA_INTEGER;if(i===Ou||i===Bu||i===Hu||i===Vu)if(s===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ou)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ou)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===ah||i===rh||i===sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===lh||i===uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oh||i===lh)return s===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ch||i===dh||i===fh||i===hh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===Sh||i===wh||i===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return s===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gu||i===bh||i===Lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gu)return s===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wv||i===Ch||i===Ih||i===Eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function eA(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Cv(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,x,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,v):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,S=x.envMapRotation;v&&(m.envMap.value=v,Tr.copy(S),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(QT.makeRotationFromEuler(Tr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function tA(n,e,t,i){let a={},r={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let S=v.program;i.uniformBlockBinding(x,S)}function u(x,v){let S=a[x.id];S===void 0&&(g(x),S=c(x),a[x.id]=S,x.addEventListener("dispose",m));let C=v.program;i.updateUBOMapping(x,C);let I=e.render.frame;r[x.id]!==I&&(d(x),r[x.id]=I)}function c(x){let v=f();x.__bindingPointIndex=v;let S=n.createBuffer(),C=x.__size,I=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,C,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function f(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=a[x.id],S=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let I=0,L=S.length;I<L;I++){let A=Array.isArray(S[I])?S[I]:[S[I]];for(let F=0,_=A.length;F<_;F++){let M=A[F];if(h(M,I,F,C)===!0){let H=M.__offset,B=Array.isArray(M.value)?M.value:[M.value],G=0;for(let J=0;J<B.length;J++){let V=B[J],ne=y(V);typeof V=="number"||typeof V=="boolean"?(M.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,H+G,M.__data)):V.isMatrix3?(M.__data[0]=V.elements[0],M.__data[1]=V.elements[1],M.__data[2]=V.elements[2],M.__data[3]=0,M.__data[4]=V.elements[3],M.__data[5]=V.elements[4],M.__data[6]=V.elements[5],M.__data[7]=0,M.__data[8]=V.elements[6],M.__data[9]=V.elements[7],M.__data[10]=V.elements[8],M.__data[11]=0):(V.toArray(M.__data,G),G+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,v,S,C){let I=x.value,L=v+"_"+S;if(C[L]===void 0)return typeof I=="number"||typeof I=="boolean"?C[L]=I:C[L]=I.clone(),!0;{let A=C[L];if(typeof I=="number"||typeof I=="boolean"){if(A!==I)return C[L]=I,!0}else if(A.equals(I)===!1)return A.copy(I),!0}return!1}function g(x){let v=x.uniforms,S=0,C=16;for(let L=0,A=v.length;L<A;L++){let F=Array.isArray(v[L])?v[L]:[v[L]];for(let _=0,M=F.length;_<M;_++){let H=F[_],B=Array.isArray(H.value)?H.value:[H.value];for(let G=0,J=B.length;G<J;G++){let V=B[G],ne=y(V),W=S%C,oe=W%ne.boundary,pe=W+oe;S+=oe,pe!==0&&C-pe<ne.storage&&(S+=C-pe),H.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=ne.storage}}}let I=S%C;return I>0&&(S+=C-I),x.__size=S,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let S=s.indexOf(v.__bindingPointIndex);s.splice(S,1),n.deleteBuffer(a[v.id]),delete a[v.id],delete r[v.id]}function p(){for(let x in a)n.deleteBuffer(a[x]);s=[],a={},r={}}return{bind:l,update:u,dispose:p}}function uv(n,e,t,i,a,r,s){let o=$h.distanceSqToPoint(n);if(o<t){let l=new N;$h.closestPointToPoint(n,l),l.applyMatrix4(i);let u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}function Nu(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nA(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var mb,h0,gb,cv,xb,la,Wa,Un,$n,Va,Es,qu,p0,m0,vb,Rr,yb,_b,Sb,wb,Mb,bb,Lb,Cb,qf,Xf,Ib,Eb,Tb,Ab,Rb,Pb,kb,Db,Fb,Zf,Yf,$f,Ps,Kf,jf,Jf,Qf,dv,zb,Ub,Ga,Nb,Ob,Bb,Hb,Vb,Gb,Wb,fv,ks,Ds,eh,th,hc,jo,ca,nh,zn,qb,mu,Fn,pf,Dr,pa,hv,pv,Jo,sp,Fr,da,el,op,lp,Fs,mv,gv,xv,Kn,vv,yv,Ts,zs,_v,up,Sv,cp,dp,Ou,Bu,Hu,Vu,ih,ah,rh,sh,oh,lh,uh,ch,dh,fh,hh,ph,mh,gh,xh,vh,yh,_h,Sh,wh,Mh,Gu,bh,Lh,wv,Ch,Ih,Eh,Xu,Th,mf,g0,x0,v0,Xb,Zb,Yb,$b,Ha,mn,Za,fp,pc,Zu,Lt,Yu,$u,hs,y0,Kb,jb,Jb,Mv,Qb,eL,tL,nL,_0,S0,fa,Ku,qa,hn,gf,Ah,rt,Ze,vf,w0,M0,b0,Wo,lL,dt,ps,Rh,uL,Ju,cL,gn,kt,Ph,ma,Qu,kh,Xa,N,Sf,L0,zr,ia,Ai,gu,ms,gs,xs,Fa,za,br,qo,xu,vu,Lr,dL,Xo,Mf,Us,aa,bf,yu,Ua,Lf,_u,Cf,ec,Xt,vs,Ri,fL,hL,Na,Su,Zn,C0,I0,ga,tc,pL,E0,ys,ra,wu,Zo,mL,gL,T0,A0,R0,P0,xL,_s,If,ci,Pi,sa,Ef,oa,Ss,ws,k0,Tf,Af,Rf,Pf,kf,Df,Pr,Lv,Oa,Mu,qe,pn,vL,Ur,Ns,qt,bu,ui,nc,ic,Zt,yL,li,zf,Ms,Yn,Yo,rn,di,D0,Cr,Lu,F0,Cu,Iu,Eu,Uf,Tu,z0,Au,At,Nr,wL,ML,bL,Ht,ac,Ba,U0,N0,Ln,bs,Ls,Dh,rc,Fh,Nf,LL,CL,ua,Ir,Pu,sc,ki,EL,TL,AL,RL,PL,kL,DL,FL,zL,UL,NL,OL,BL,HL,VL,GL,WL,qL,XL,ZL,YL,$L,KL,jL,JL,QL,eC,tC,nC,iC,aC,rC,sC,oC,lC,uC,cC,dC,fC,hC,pC,mC,gC,xC,vC,yC,_C,SC,wC,MC,bC,LC,CC,IC,EC,TC,AC,RC,PC,kC,DC,FC,zC,UC,NC,OC,BC,HC,VC,GC,WC,qC,XC,ZC,YC,$C,KC,jC,JC,QC,eI,tI,nI,iI,aI,rI,sI,oI,lI,uI,cI,dI,fI,hI,pI,mI,gI,xI,vI,yI,_I,SI,wI,MI,bI,LI,CI,II,EI,TI,AI,RI,PI,kI,DI,FI,zI,UI,NI,OI,BI,HI,VI,GI,WI,qI,XI,ZI,YI,$I,KI,jI,JI,QI,eE,tE,nE,iE,aE,rE,sE,Xe,re,qi,ku,Er,oE,zh,Is,O0,kr,Of,B0,Bf,Hf,Vf,Gf,Ar,Cs,H0,oc,lc,Ev,q0,Tv,Av,Rv,X0,Z0,Y0,$0,K0,Uh,Nh,Oh,Wf,Rs,cT,dT,Fu,_T,ST,MT,RT,Hh,Vh,NT,Gh,Wh,VT,GT,qT,qh,ha,KT,Ko,jT,JT,Xh,Zh,Tr,QT,uc,cc,dc,Yh,lv,$h,zu,Uu,Bs,Qo,Hs,Kh,jh,Jh,Di,Or,Qh,ep,tp,fc,Br,np,ip,iA,ap,pp,aA,mp,rA,sA,oA,lA,uA,cA,dA,rp,Tt,n3,Ya=Ve(()=>{mb=0,h0=1,gb=2,cv=1,xb=2,la=3,Wa=0,Un=1,$n=2,Va=0,Es=1,qu=2,p0=3,m0=4,vb=5,Rr=100,yb=101,_b=102,Sb=103,wb=104,Mb=200,bb=201,Lb=202,Cb=203,qf=204,Xf=205,Ib=206,Eb=207,Tb=208,Ab=209,Rb=210,Pb=211,kb=212,Db=213,Fb=214,Zf=0,Yf=1,$f=2,Ps=3,Kf=4,jf=5,Jf=6,Qf=7,dv=0,zb=1,Ub=2,Ga=0,Nb=1,Ob=2,Bb=3,Hb=4,Vb=5,Gb=6,Wb=7,fv=300,ks=301,Ds=302,eh=303,th=304,hc=306,jo=1e3,ca=1001,nh=1002,zn=1003,qb=1004,mu=1005,Fn=1006,pf=1007,Dr=1008,pa=1009,hv=1010,pv=1011,Jo=1012,sp=1013,Fr=1014,da=1015,el=1016,op=1017,lp=1018,Fs=1020,mv=35902,gv=1021,xv=1022,Kn=1023,vv=1024,yv=1025,Ts=1026,zs=1027,_v=1028,up=1029,Sv=1030,cp=1031,dp=1033,Ou=33776,Bu=33777,Hu=33778,Vu=33779,ih=35840,ah=35841,rh=35842,sh=35843,oh=36196,lh=37492,uh=37496,ch=37808,dh=37809,fh=37810,hh=37811,ph=37812,mh=37813,gh=37814,xh=37815,vh=37816,yh=37817,_h=37818,Sh=37819,wh=37820,Mh=37821,Gu=36492,bh=36494,Lh=36495,wv=36283,Ch=36284,Ih=36285,Eh=36286,Xu=2300,Th=2301,mf=2302,g0=2400,x0=2401,v0=2402,Xb=3200,Zb=3201,Yb=0,$b=1,Ha="",mn="srgb",Za="srgb-linear",fp="display-p3",pc="display-p3-linear",Zu="linear",Lt="srgb",Yu="rec709",$u="p3",hs=7680,y0=519,Kb=512,jb=513,Jb=514,Mv=515,Qb=516,eL=517,tL=518,nL=519,_0=35044,S0="300 es",fa=2e3,Ku=2001,qa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=Math.PI/180,Ah=180/Math.PI;rt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*a+e.x,this.y=r*a+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class n{constructor(e,t,i,a,r,s,o,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,u)}set(e,t,i,a,r,s,o,l,u){let c=this.elements;return c[0]=e,c[1]=a,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=s,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],h=i[5],g=i[8],y=a[0],m=a[3],p=a[6],x=a[1],v=a[4],S=a[7],C=a[2],I=a[5],L=a[8];return r[0]=s*y+o*x+l*C,r[3]=s*m+o*v+l*I,r[6]=s*p+o*S+l*L,r[1]=u*y+c*x+f*C,r[4]=u*m+c*v+f*I,r[7]=u*p+c*S+f*L,r[2]=d*y+h*x+g*C,r[5]=d*m+h*v+g*I,r[8]=d*p+h*S+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*s*c-t*o*u-i*r*c+i*o*l+a*r*u-a*s*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=c*s-o*u,d=o*l-c*r,h=u*r-s*l,g=t*f+i*d+a*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(a*u-c*i)*y,e[2]=(o*i-a*s)*y,e[3]=d*y,e[4]=(c*t-a*l)*y,e[5]=(a*r-o*t)*y,e[6]=h*y,e[7]=(i*l-u*t)*y,e[8]=(s*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,s,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*s+u*o)+s+e,-a*u,a*l,-a*(-u*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vf.makeScale(e,t)),this}rotate(e){return this.premultiply(vf.makeRotation(-e)),this}translate(e,t){return this.premultiply(vf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vf=new Ze;w0={};M0=new Ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),b0=new Ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wo={[Za]:{transfer:Zu,primaries:Yu,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[mn]:{transfer:Lt,primaries:Yu,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[pc]:{transfer:Zu,primaries:$u,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(b0),fromReference:n=>n.applyMatrix3(M0)},[fp]:{transfer:Lt,primaries:$u,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(b0),fromReference:n=>n.applyMatrix3(M0).convertLinearToSRGB()}},lL=new Set([Za,pc]),dt={enabled:!0,_workingColorSpace:Za,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!lL.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Wo[e].toReference,a=Wo[t].fromReference;return a(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Wo[n].primaries},getTransfer:function(n){return n===Ha?Zu:Wo[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Wo[e].luminanceCoefficients)}};Rh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=ju("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ju("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=As(r[s]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(As(t[i]/255)*255):t[i]=As(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uL=0,Ju=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uL++}),this.uuid=tl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(_f(a[s].image)):r.push(_f(a[s]))}else r=_f(a);i.url=r}return t||(e.images[this.uuid]=i),i}};cL=0,gn=class n extends qa{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ca,a=ca,r=Fn,s=Dr,o=Kn,l=pa,u=n.DEFAULT_ANISOTROPY,c=Ha){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cL++}),this.uuid=tl(),this.name="",this.source=new Ju(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case ca:e.x=e.x<0?0:1;break;case nh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case ca:e.y=e.y<0?0:1;break;case nh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=fv;gn.DEFAULT_ANISOTROPY=1;kt=class n{constructor(e=0,t=0,i=0,a=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*a+s[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],h=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(u+1)/2,S=(h+1)/2,C=(p+1)/2,I=(c+d)/4,L=(f+y)/4,A=(g+m)/4;return v>S&&v>C?v<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(v),a=I/i,r=L/i):S>C?S<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(S),i=I/a,r=A/a):C<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(C),i=L/r,a=A/r),this.set(i,a,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-y)/x,this.z=(d-c)/x,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ph=class extends qa{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let a={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new gn(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ju(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ma=class extends Ph{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qu=class extends gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=zn,this.minFilter=zn,this.wrapR=ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},kh=class extends gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=zn,this.minFilter=zn,this.wrapR=ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xa=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,s,o){let l=i[a+0],u=i[a+1],c=i[a+2],f=i[a+3],d=r[s+0],h=r[s+1],g=r[s+2],y=r[s+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=y;return}if(f!==y||l!==d||u!==h||c!==g){let m=1-o,p=l*d+u*h+c*g+f*y,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),I=Math.atan2(C,p*x);m=Math.sin(m*I)/C,o=Math.sin(o*I)/C}let S=o*x;if(l=l*m+d*S,u=u*m+h*S,c=c*m+g*S,f=f*m+y*S,m===1-o){let C=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=C,u*=C,c*=C,f*=C}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,a,r,s){let o=i[a],l=i[a+1],u=i[a+2],c=i[a+3],f=r[s],d=r[s+1],h=r[s+2],g=r[s+3];return e[t]=o*g+c*f+l*h-u*d,e[t+1]=l*g+c*d+u*f-o*h,e[t+2]=u*g+c*h+o*d-l*f,e[t+3]=c*g-o*f-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(a/2),f=o(r/2),d=l(i/2),h=l(a/2),g=l(r/2);switch(s){case"XYZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"YXZ":this._x=d*c*f+u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"ZXY":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f-d*h*g;break;case"ZYX":this._x=d*c*f-u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f+d*h*g;break;case"YZX":this._x=d*c*f+u*h*g,this._y=u*h*f+d*c*g,this._z=u*c*g-d*h*f,this._w=u*c*f-d*h*g;break;case"XZY":this._x=d*c*f-u*h*g,this._y=u*h*f-d*c*g,this._z=u*c*g+d*h*f,this._w=u*c*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],u=t[2],c=t[6],f=t[10],d=i+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(r-u)*h,this._z=(s-a)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(c-l)/h,this._x=.25*h,this._y=(a+s)/h,this._z=(r+u)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(r-u)/h,this._x=(a+s)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(s-a)/h,this._x=(r+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+s*o+a*u-r*l,this._y=a*c+s*l+r*o-i*u,this._z=r*c+s*u+i*l-a*o,this._w=s*c-i*o-a*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,a=this._y,r=this._z,s=this._w,o=s*e._w+i*e._x+a*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=a,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*s+t*this._w,this._x=h*i+t*this._x,this._y=h*a+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),f=Math.sin((1-t)*c)/u,d=Math.sin(t*c)/u;return this._w=s*f+this._w*d,this._x=i*f+this._x*d,this._y=a*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(L0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(L0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,u=2*(s*a-o*i),c=2*(o*t-r*a),f=2*(r*i-s*t);return this.x=t+l*u+s*f-o*c,this.y=i+l*c+o*u-r*f,this.z=a+l*f+r*c-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sf=new N,L0=new Xa,zr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Ai):Ai.fromBufferAttribute(r,s),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gu.copy(i.boundingBox)),gu.applyMatrix4(e.matrixWorld),this.union(gu)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),xu.subVectors(this.max,qo),ms.subVectors(e.a,qo),gs.subVectors(e.b,qo),xs.subVectors(e.c,qo),Fa.subVectors(gs,ms),za.subVectors(xs,gs),br.subVectors(ms,xs);let t=[0,-Fa.z,Fa.y,0,-za.z,za.y,0,-br.z,br.y,Fa.z,0,-Fa.x,za.z,0,-za.x,br.z,0,-br.x,-Fa.y,Fa.x,0,-za.y,za.x,0,-br.y,br.x,0];return!wf(t,ms,gs,xs,xu)||(t=[1,0,0,0,1,0,0,0,1],!wf(t,ms,gs,xs,xu))?!1:(vu.crossVectors(Fa,za),t=[vu.x,vu.y,vu.z],wf(t,ms,gs,xs,xu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ia=[new N,new N,new N,new N,new N,new N,new N,new N],Ai=new N,gu=new zr,ms=new N,gs=new N,xs=new N,Fa=new N,za=new N,br=new N,qo=new N,xu=new N,vu=new N,Lr=new N;dL=new zr,Xo=new N,Mf=new N,Us=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dL.setFromPoints(e).getCenter(i);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Xo,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(Mf)),this.expandByPoint(Xo.copy(e.center).sub(Mf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},aa=new N,bf=new N,yu=new N,Ua=new N,Lf=new N,_u=new N,Cf=new N,ec=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,aa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=aa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(aa.copy(this.origin).addScaledVector(this.direction,t),aa.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){bf.copy(e).add(t).multiplyScalar(.5),yu.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(bf);let r=e.distanceTo(t)*.5,s=-this.direction.dot(yu),o=Ua.dot(this.direction),l=-Ua.dot(yu),u=Ua.lengthSq(),c=Math.abs(1-s*s),f,d,h,g;if(c>0)if(f=s*l-o,d=s*o-l,g=r*c,f>=0)if(d>=-g)if(d<=g){let y=1/c;f*=y,d*=y,h=f*(f+s*d+2*o)+d*(s*f+d+2*l)+u}else d=r,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*l)+u;else d=-r,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*l)+u;else d<=-g?(f=Math.max(0,-(-s*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+u):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+u):(f=Math.max(0,-(s*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+u);else d=s>0?-r:r,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(bf).addScaledVector(yu,d),h}intersectSphere(e,t){aa.subVectors(e.center,this.origin);let i=aa.dot(this.direction),a=aa.dot(aa)-i*i,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,s,o,l,u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,a=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,a=(e.min.x-d.x)*u),c>=0?(r=(e.min.y-d.y)*c,s=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,s=(e.min.y-d.y)*c),i>s||r>a||((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,aa)!==null}intersectTriangle(e,t,i,a,r){Lf.subVectors(t,e),_u.subVectors(i,e),Cf.crossVectors(Lf,_u);let s=this.direction.dot(Cf),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Ua.subVectors(this.origin,e);let l=o*this.direction.dot(_u.crossVectors(Ua,_u));if(l<0)return null;let u=o*this.direction.dot(Lf.cross(Ua));if(u<0||l+u>s)return null;let c=-o*Ua.dot(Cf);return c<0?null:this.at(c/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class n{constructor(e,t,i,a,r,s,o,l,u,c,f,d,h,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,u,c,f,d,h,g,y,m)}set(e,t,i,a,r,s,o,l,u,c,f,d,h,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=a,p[1]=r,p[5]=s,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,a=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),s=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),u=Math.sin(a),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=s*c,h=s*f,g=o*c,y=o*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=h+g*u,t[5]=d-y*u,t[9]=-o*l,t[2]=y-d*u,t[6]=g+h*u,t[10]=s*l}else if(e.order==="YXZ"){let d=l*c,h=l*f,g=u*c,y=u*f;t[0]=d+y*o,t[4]=g*o-h,t[8]=s*u,t[1]=s*f,t[5]=s*c,t[9]=-o,t[2]=h*o-g,t[6]=y+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*c,h=l*f,g=u*c,y=u*f;t[0]=d-y*o,t[4]=-s*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=s*c,t[9]=y-d*o,t[2]=-s*u,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*c,h=s*f,g=o*c,y=o*f;t[0]=l*c,t[4]=g*u-h,t[8]=d*u+y,t[1]=l*f,t[5]=y*u+d,t[9]=h*u-g,t[2]=-u,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,h=s*u,g=o*l,y=o*u;t[0]=l*c,t[4]=y-d*f,t[8]=g*f+h,t[1]=f,t[5]=s*c,t[9]=-o*c,t[2]=-u*c,t[6]=h*f+g,t[10]=d-y*f}else if(e.order==="XZY"){let d=s*l,h=s*u,g=o*l,y=o*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=d*f+y,t[5]=s*c,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*c,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fL,e,hL)}lookAt(e,t,i){let a=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Na.crossVectors(i,Zn),Na.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Na.crossVectors(i,Zn)),Na.normalize(),Su.crossVectors(Zn,Na),a[0]=Na.x,a[4]=Su.x,a[8]=Zn.x,a[1]=Na.y,a[5]=Su.y,a[9]=Zn.y,a[2]=Na.z,a[6]=Su.z,a[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],h=i[13],g=i[2],y=i[6],m=i[10],p=i[14],x=i[3],v=i[7],S=i[11],C=i[15],I=a[0],L=a[4],A=a[8],F=a[12],_=a[1],M=a[5],H=a[9],B=a[13],G=a[2],J=a[6],V=a[10],ne=a[14],W=a[3],oe=a[7],pe=a[11],we=a[15];return r[0]=s*I+o*_+l*G+u*W,r[4]=s*L+o*M+l*J+u*oe,r[8]=s*A+o*H+l*V+u*pe,r[12]=s*F+o*B+l*ne+u*we,r[1]=c*I+f*_+d*G+h*W,r[5]=c*L+f*M+d*J+h*oe,r[9]=c*A+f*H+d*V+h*pe,r[13]=c*F+f*B+d*ne+h*we,r[2]=g*I+y*_+m*G+p*W,r[6]=g*L+y*M+m*J+p*oe,r[10]=g*A+y*H+m*V+p*pe,r[14]=g*F+y*B+m*ne+p*we,r[3]=x*I+v*_+S*G+C*W,r[7]=x*L+v*M+S*J+C*oe,r[11]=x*A+v*H+S*V+C*pe,r[15]=x*F+v*B+S*ne+C*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],h=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*f-a*u*f-r*o*d+i*u*d+a*o*h-i*l*h)+y*(+t*l*h-t*u*d+r*s*d-a*s*h+a*u*c-r*l*c)+m*(+t*u*f-t*o*h-r*s*f+i*s*h+r*o*c-i*u*c)+p*(-a*o*c-t*l*f+t*o*d+a*s*f-i*s*d+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],h=e[11],g=e[12],y=e[13],m=e[14],p=e[15],x=f*m*u-y*d*u+y*l*h-o*m*h-f*l*p+o*d*p,v=g*d*u-c*m*u-g*l*h+s*m*h+c*l*p-s*d*p,S=c*y*u-g*f*u+g*o*h-s*y*h-c*o*p+s*f*p,C=g*f*l-c*y*l-g*o*d+s*y*d+c*o*m-s*f*m,I=t*x+i*v+a*S+r*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=x*L,e[1]=(y*d*r-f*m*r-y*a*h+i*m*h+f*a*p-i*d*p)*L,e[2]=(o*m*r-y*l*r+y*a*u-i*m*u-o*a*p+i*l*p)*L,e[3]=(f*l*r-o*d*r-f*a*u+i*d*u+o*a*h-i*l*h)*L,e[4]=v*L,e[5]=(c*m*r-g*d*r+g*a*h-t*m*h-c*a*p+t*d*p)*L,e[6]=(g*l*r-s*m*r-g*a*u+t*m*u+s*a*p-t*l*p)*L,e[7]=(s*d*r-c*l*r+c*a*u-t*d*u-s*a*h+t*l*h)*L,e[8]=S*L,e[9]=(g*f*r-c*y*r-g*i*h+t*y*h+c*i*p-t*f*p)*L,e[10]=(s*y*r-g*o*r+g*i*u-t*y*u-s*i*p+t*o*p)*L,e[11]=(c*o*r-s*f*r-c*i*u+t*f*u+s*i*h-t*o*h)*L,e[12]=C*L,e[13]=(c*y*a-g*f*a+g*i*d-t*y*d-c*i*m+t*f*m)*L,e[14]=(g*o*a-s*y*a-g*i*l+t*y*l+s*i*m-t*o*m)*L,e[15]=(s*f*a-c*o*a+c*i*l-t*f*l-s*i*d+t*o*d)*L,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,s=e.x,o=e.y,l=e.z,u=r*s,c=r*o;return this.set(u*s+i,u*o-a*l,u*l+a*o,0,u*o+a*l,c*o+i,c*l-a*s,0,u*l-a*o,c*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,s){return this.set(1,i,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,u=r+r,c=s+s,f=o+o,d=r*u,h=r*c,g=r*f,y=s*c,m=s*f,p=o*f,x=l*u,v=l*c,S=l*f,C=i.x,I=i.y,L=i.z;return a[0]=(1-(y+p))*C,a[1]=(h+S)*C,a[2]=(g-v)*C,a[3]=0,a[4]=(h-S)*I,a[5]=(1-(d+p))*I,a[6]=(m+x)*I,a[7]=0,a[8]=(g+v)*L,a[9]=(m-x)*L,a[10]=(1-(d+y))*L,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements,r=vs.set(a[0],a[1],a[2]).length(),s=vs.set(a[4],a[5],a[6]).length(),o=vs.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Ri.copy(this);let u=1/r,c=1/s,f=1/o;return Ri.elements[0]*=u,Ri.elements[1]*=u,Ri.elements[2]*=u,Ri.elements[4]*=c,Ri.elements[5]*=c,Ri.elements[6]*=c,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,t.setFromRotationMatrix(Ri),i.x=r,i.y=s,i.z=o,this}makePerspective(e,t,i,a,r,s,o=fa){let l=this.elements,u=2*r/(t-e),c=2*r/(i-a),f=(t+e)/(t-e),d=(i+a)/(i-a),h,g;if(o===fa)h=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(o===Ku)h=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,a,r,s,o=fa){let l=this.elements,u=1/(t-e),c=1/(i-a),f=1/(s-r),d=(t+e)*u,h=(i+a)*c,g,y;if(o===fa)g=(s+r)*f,y=-2*f;else if(o===Ku)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vs=new N,Ri=new Xt,fL=new N(0,0,0),hL=new N(1,1,1),Na=new N,Su=new N,Zn=new N,C0=new Xt,I0=new Xa,ga=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],u=a[5],c=a[9],f=a[2],d=a[6],h=a[10];switch(t){case"XYZ":this._y=Math.asin(Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return C0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(C0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return I0.setFromEuler(this),this.setFromQuaternion(I0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ga.DEFAULT_ORDER="XYZ";tc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pL=0,E0=new N,ys=new Xa,ra=new Xt,wu=new N,Zo=new N,mL=new N,gL=new Xa,T0=new N(1,0,0),A0=new N(0,1,0),R0=new N(0,0,1),P0={type:"added"},xL={type:"removed"},_s={type:"childadded",child:null},If={type:"childremoved",child:null},ci=class n extends qa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pL++}),this.uuid=tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new ga,i=new Xa,a=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Ze}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(T0,e)}rotateY(e){return this.rotateOnAxis(A0,e)}rotateZ(e){return this.rotateOnAxis(R0,e)}translateOnAxis(e,t){return E0.copy(e).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(T0,e)}translateY(e){return this.translateOnAxis(A0,e)}translateZ(e){return this.translateOnAxis(R0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ra.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wu.copy(e):wu.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ra.lookAt(Zo,wu,this.up):ra.lookAt(wu,Zo,this.up),this.quaternion.setFromRotationMatrix(ra),a&&(ra.extractRotation(a.matrixWorld),ys.setFromRotationMatrix(ra),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P0),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xL),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P0),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,mL),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,gL,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let f=l[u];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),u=s(e.textures),c=s(e.images),f=s(e.shapes),d=s(e.skeletons),h=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=a,i;function s(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}};ci.DEFAULT_UP=new N(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Pi=new N,sa=new N,Ef=new N,oa=new N,Ss=new N,ws=new N,k0=new N,Tf=new N,Af=new N,Rf=new N,Pf=new kt,kf=new kt,Df=new kt,Pr=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Pi.subVectors(e,t),a.cross(Pi);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){Pi.subVectors(a,t),sa.subVectors(i,t),Ef.subVectors(e,t);let s=Pi.dot(Pi),o=Pi.dot(sa),l=Pi.dot(Ef),u=sa.dot(sa),c=sa.dot(Ef),f=s*u-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(u*l-o*c)*d,g=(s*c-o*l)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,oa)===null?!1:oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,t,i,a,r,s,o,l){return this.getBarycoord(e,t,i,a,oa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oa.x),l.addScaledVector(s,oa.y),l.addScaledVector(o,oa.z),l)}static getInterpolatedAttribute(e,t,i,a,r,s){return Pf.setScalar(0),kf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(e,t),kf.fromBufferAttribute(e,i),Df.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Pf,r.x),s.addScaledVector(kf,r.y),s.addScaledVector(Df,r.z),s}static isFrontFacing(e,t,i,a){return Pi.subVectors(i,t),sa.subVectors(e,t),Pi.cross(sa).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),Pi.cross(sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,s,o;Ss.subVectors(a,i),ws.subVectors(r,i),Tf.subVectors(e,i);let l=Ss.dot(Tf),u=ws.dot(Tf);if(l<=0&&u<=0)return t.copy(i);Af.subVectors(e,a);let c=Ss.dot(Af),f=ws.dot(Af);if(c>=0&&f<=c)return t.copy(a);let d=l*f-c*u;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),t.copy(i).addScaledVector(Ss,s);Rf.subVectors(e,r);let h=Ss.dot(Rf),g=ws.dot(Rf);if(g>=0&&h<=g)return t.copy(r);let y=h*u-l*g;if(y<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector(ws,o);let m=c*g-h*f;if(m<=0&&f-c>=0&&h-g>=0)return k0.subVectors(r,a),o=(f-c)/(f-c+(h-g)),t.copy(a).addScaledVector(k0,o);let p=1/(m+y+d);return s=y*p,o=d*p,t.copy(i).addScaledVector(Ss,s).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oa={h:0,s:0,l:0},Mu={h:0,s:0,l:0};qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,a=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,a),this}setHSL(e,t,i,a=dt.workingColorSpace){if(e=iL(e,1),t=Dn(t,0,1),i=Dn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Ff(s,r,e+1/3),this.g=Ff(s,r,e),this.b=Ff(s,r,e-1/3)}return dt.toWorkingColorSpace(this,a),this}setStyle(e,t=mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=Lv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=yf(e.r),this.g=yf(e.g),this.b=yf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return dt.fromWorkingColorSpace(pn.copy(this),e),Math.round(Dn(pn.r*255,0,255))*65536+Math.round(Dn(pn.g*255,0,255))*256+Math.round(Dn(pn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(pn.copy(this),t);let i=pn.r,a=pn.g,r=pn.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,u,c=(o+s)/2;if(o===s)l=0,u=0;else{let f=s-o;switch(u=c<=.5?f/(s+o):f/(2-s-o),s){case i:l=(a-r)/f+(a<r?6:0);break;case a:l=(r-i)/f+2;break;case r:l=(i-a)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=mn){dt.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,a=pn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Oa),this.setHSL(Oa.h+e,Oa.s+t,Oa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oa),e.getHSL(Mu);let i=xf(Oa.h,Mu.h,t),a=xf(Oa.s,Mu.s,t),r=xf(Oa.l,Mu.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new qe;qe.NAMES=Lv;vL=0,Ur=class extends qa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vL++}),this.uuid=tl(),this.name="",this.type="Material",this.blending=Es,this.side=Wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qf,this.blendDst=Xf,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Wa&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qf&&(i.blendSrc=this.blendSrc),this.blendDst!==Xf&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==y0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ns=class extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ga,this.combine=dv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qt=new N,bu=new rt,ui=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_0,this.updateRanges=[],this.gpuType=da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bu.fromBufferAttribute(this,t),bu.applyMatrix3(e),this.setXY(t,bu.x,bu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Go(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Go(t,this.array)),t}setX(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Go(t,this.array)),t}setY(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Go(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Go(t,this.array)),t}setW(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),a=kn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),a=kn(a,this.array),r=kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_0&&(e.usage=this.usage),e}},nc=class extends ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ic=class extends ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Zt=class extends ui{constructor(e,t,i){super(new Float32Array(e),t,i)}},yL=0,li=new Xt,zf=new ci,Ms=new N,Yn=new zr,Yo=new zr,rn=new N,di=class n extends qa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yL++}),this.uuid=tl(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bv(e)?ic:nc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Zt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];Yo.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Yn.min,Yo.min),Yn.expandByPoint(rn),rn.addVectors(Yn.max,Yo.max),Yn.expandByPoint(rn)):(Yn.expandByPoint(Yo.min),Yn.expandByPoint(Yo.max))}Yn.getCenter(i);let a=0;for(let r=0,s=e.count;r<s;r++)rn.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(rn));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)rn.fromBufferAttribute(o,u),l&&(Ms.fromBufferAttribute(e,u),rn.add(Ms)),a=Math.max(a,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new N,l[A]=new N;let u=new N,c=new N,f=new N,d=new rt,h=new rt,g=new rt,y=new N,m=new N;function p(A,F,_){u.fromBufferAttribute(i,A),c.fromBufferAttribute(i,F),f.fromBufferAttribute(i,_),d.fromBufferAttribute(r,A),h.fromBufferAttribute(r,F),g.fromBufferAttribute(r,_),c.sub(u),f.sub(u),h.sub(d),g.sub(d);let M=1/(h.x*g.y-g.x*h.y);isFinite(M)&&(y.copy(c).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(M),m.copy(f).multiplyScalar(h.x).addScaledVector(c,-g.x).multiplyScalar(M),o[A].add(y),o[F].add(y),o[_].add(y),l[A].add(m),l[F].add(m),l[_].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,F=x.length;A<F;++A){let _=x[A],M=_.start,H=_.count;for(let B=M,G=M+H;B<G;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new N,S=new N,C=new N,I=new N;function L(A){C.fromBufferAttribute(a,A),I.copy(C);let F=o[A];v.copy(F),v.sub(C.multiplyScalar(C.dot(F))).normalize(),S.crossVectors(I,F);let M=S.dot(l[A])<0?-1:1;s.setXYZW(A,v.x,v.y,v.z,M)}for(let A=0,F=x.length;A<F;++A){let _=x[A],M=_.start,H=_.count;for(let B=M,G=M+H;B<G;B+=3)L(e.getX(B+0)),L(e.getX(B+1)),L(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ui(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let a=new N,r=new N,s=new N,o=new N,l=new N,u=new N,c=new N,f=new N;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,m),c.subVectors(s,r),f.subVectors(a,r),c.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),o.add(c),l.add(c),u.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)a.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),c.subVectors(s,r),f.subVectors(a,r),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,f=o.normalized,d=new u.constructor(l.length*c),h=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*c;for(let p=0;p<c;p++)d[g++]=u[h++]}return new ui(d,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],u=e(l,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,f=u.length;c<f;c++){let d=u[c],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){let h=u[f];c.push(h.toJSON(e.data))}c.length>0&&(a[l]=c,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let a=e.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(t))}let r=e.morphAttributes;for(let u in r){let c=[],f=r[u];for(let d=0,h=f.length;d<h;d++)c.push(f[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let u=0,c=s.length;u<c;u++){let f=s[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},D0=new Xt,Cr=new ec,Lu=new Us,F0=new N,Cu=new N,Iu=new N,Eu=new N,Uf=new N,Tu=new N,z0=new N,Au=new N,At=class extends ci{constructor(e=new di,t=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){Tu.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=o[l],f=r[l];c!==0&&(Uf.fromBufferAttribute(f,e),s?Tu.addScaledVector(Uf,c):Tu.addScaledVector(Uf.sub(t),c))}t.add(Tu)}return t}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lu.copy(i.boundingSphere),Lu.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(Lu.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Lu,F0)===null||Cr.origin.distanceToSquared(F0)>(e.far-e.near)**2))&&(D0.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(D0),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=s[m.materialIndex],x=Math.max(m.start,h.start),v=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let S=x,C=v;S<C;S+=3){let I=o.getX(S),L=o.getX(S+1),A=o.getX(S+2);a=Ru(this,p,e,i,u,c,f,I,L,A),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let x=o.getX(m),v=o.getX(m+1),S=o.getX(m+2);a=Ru(this,s,e,i,u,c,f,x,v,S),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=s[m.materialIndex],x=Math.max(m.start,h.start),v=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let S=x,C=v;S<C;S+=3){let I=S,L=S+1,A=S+2;a=Ru(this,p,e,i,u,c,f,I,L,A),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let x=m,v=m+1,S=m+2;a=Ru(this,s,e,i,u,c,f,x,v,S),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}};Nr=class n extends di{constructor(e=1,t=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],u=[],c=[],f=[],d=0,h=0;g("z","y","x",-1,-1,i,t,e,s,r,0),g("z","y","x",1,-1,i,t,-e,s,r,1),g("x","z","y",1,1,e,i,t,a,s,2),g("x","z","y",1,-1,e,i,-t,a,s,3),g("x","y","z",1,-1,e,t,i,a,r,4),g("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(f,2));function g(y,m,p,x,v,S,C,I,L,A,F){let _=S/L,M=C/A,H=S/2,B=C/2,G=I/2,J=L+1,V=A+1,ne=0,W=0,oe=new N;for(let pe=0;pe<V;pe++){let we=pe*M-B;for(let je=0;je<J;je++){let ot=je*_-H;oe[y]=ot*x,oe[m]=we*v,oe[p]=G,u.push(oe.x,oe.y,oe.z),oe[y]=0,oe[m]=0,oe[p]=I>0?1:-1,c.push(oe.x,oe.y,oe.z),f.push(je/L),f.push(1-pe/A),ne+=1}}for(let pe=0;pe<A;pe++)for(let we=0;we<L;we++){let je=d+we+J*pe,ot=d+we+J*(pe+1),Y=d+(we+1)+J*(pe+1),te=d+(we+1)+J*pe;l.push(je,ot,te),l.push(ot,Y,te),W+=6}o.addGroup(h,W,F),h+=W,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};wL={clone:Os,merge:bn},ML=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ML,this.fragmentShader=bL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=SL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ac=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=fa}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ba=new N,U0=new rt,N0=new rt,Ln=class extends ac{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ah*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ah*2*Math.atan(Math.tan(gf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ba.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ba.x,Ba.y).multiplyScalar(-e/Ba.z),Ba.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ba.x,Ba.y).multiplyScalar(-e/Ba.z)}getViewSize(e,t){return this.getViewBounds(e,U0,N0),t.subVectors(N0,U0)}setViewOffset(e,t,i,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gf*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,u=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*i/u,a*=s.width/l,i*=s.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,Ls=1,Dh=class extends ci{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Ln(bs,Ls,e,t);a.layers=this.layers,this.add(a);let r=new Ln(bs,Ls,e,t);r.layers=this.layers,this.add(r);let s=new Ln(bs,Ls,e,t);s.layers=this.layers,this.add(s);let o=new Ln(bs,Ls,e,t);o.layers=this.layers,this.add(o);let l=new Ln(bs,Ls,e,t);l.layers=this.layers,this.add(l);let u=new Ln(bs,Ls,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,s,o,l]=t;for(let u of t)this.remove(u);if(e===fa)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ku)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,r),e.setRenderTarget(i,1,a),e.render(t,s),e.setRenderTarget(i,2,a),e.render(t,o),e.setRenderTarget(i,3,a),e.render(t,l),e.setRenderTarget(i,4,a),e.render(t,u),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,a),e.render(t,c),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},rc=class extends gn{constructor(e,t,i,a,r,s,o,l,u,c){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,i,a,r,s,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fh=class extends ma{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new rc(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Nr(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Va});r.uniforms.tEquirect.value=t;let s=new At(a,r),o=t.minFilter;return t.minFilter===Dr&&(t.minFilter=Fn),new Dh(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,a){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(r)}},Nf=new N,LL=new N,CL=new Ze,ua=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Nf.subVectors(i,t).cross(LL.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nf),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||CL.getNormalMatrix(e),a=this.coplanarPoint(Nf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ir=new Us,Pu=new N,sc=class{constructor(e=new ua,t=new ua,i=new ua,a=new ua,r=new ua,s=new ua){this.planes=[e,t,i,a,r,s]}set(e,t,i,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fa){let i=this.planes,a=e.elements,r=a[0],s=a[1],o=a[2],l=a[3],u=a[4],c=a[5],f=a[6],d=a[7],h=a[8],g=a[9],y=a[10],m=a[11],p=a[12],x=a[13],v=a[14],S=a[15];if(i[0].setComponents(l-r,d-u,m-h,S-p).normalize(),i[1].setComponents(l+r,d+u,m+h,S+p).normalize(),i[2].setComponents(l+s,d+c,m+g,S+x).normalize(),i[3].setComponents(l-s,d-c,m-g,S-x).normalize(),i[4].setComponents(l-o,d-f,m-y,S-v).normalize(),t===fa)i[5].setComponents(l+o,d+f,m+y,S+v).normalize();else if(t===Ku)i[5].setComponents(o,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Pu.x=a.normal.x>0?e.max.x:e.min.x,Pu.y=a.normal.y>0?e.max.y:e.min.y,Pu.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ki=class n extends di{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(i),l=Math.floor(a),u=o+1,c=l+1,f=e/o,d=t/l,h=[],g=[],y=[],m=[];for(let p=0;p<c;p++){let x=p*d-s;for(let v=0;v<u;v++){let S=v*f-r;g.push(S,-x,0),y.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let v=x+u*p,S=x+u*(p+1),C=x+1+u*(p+1),I=x+1+u*p;h.push(v,S,I),h.push(S,C,I)}this.setIndex(h),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},EL=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,TL=`#ifdef USE_ALPHAHASH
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
#endif`,AL=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,RL=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PL=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kL=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DL=`#ifdef USE_AOMAP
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
#endif`,FL=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zL=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,UL=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NL=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OL=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,BL=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HL=`#ifdef USE_IRIDESCENCE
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
#endif`,VL=`#ifdef USE_BUMPMAP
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
#endif`,GL=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XL=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZL=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,YL=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$L=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,KL=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jL=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,JL=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,QL=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,eC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aC="gl_FragColor = linearToOutputTexel( gl_FragColor );",rC=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,oC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lC=`#ifdef USE_ENVMAP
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
#endif`,uC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mC=`#ifdef USE_GRADIENTMAP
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
}`,gC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yC=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,_C=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,SC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,CC=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,IC=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,EC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,TC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AC=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RC=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PC=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kC=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UC=`#if defined( USE_POINTS_UV )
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
#endif`,NC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GC=`#ifdef USE_MORPHTARGETS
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
#endif`,WC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,XC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ZC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$C=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,KC=`#ifdef USE_NORMALMAP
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
#endif`,jC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eI=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tI=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nI=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iI=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aI=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rI=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sI=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oI=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lI=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uI=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cI=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,dI=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,fI=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,hI=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pI=`#ifdef USE_SKINNING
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
#endif`,mI=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gI=`#ifdef USE_SKINNING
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
#endif`,xI=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vI=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_I=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SI=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wI=`#ifdef USE_TRANSMISSION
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
#endif`,MI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,II=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EI=`uniform sampler2D t2D;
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
}`,TI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AI=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kI=`#include <common>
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
}`,DI=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,FI=`#define DISTANCE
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
}`,zI=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,UI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OI=`uniform float scale;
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
}`,BI=`uniform vec3 diffuse;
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
}`,HI=`#include <common>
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
}`,VI=`uniform vec3 diffuse;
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
}`,GI=`#define LAMBERT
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
}`,WI=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qI=`#define MATCAP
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
}`,XI=`#define MATCAP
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
}`,ZI=`#define NORMAL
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
}`,YI=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$I=`#define PHONG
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
}`,KI=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jI=`#define STANDARD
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
}`,JI=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,QI=`#define TOON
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
}`,eE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tE=`uniform float size;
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
}`,nE=`uniform vec3 diffuse;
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
}`,iE=`#include <common>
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
}`,aE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rE=`uniform float rotation;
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
}`,sE=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:EL,alphahash_pars_fragment:TL,alphamap_fragment:AL,alphamap_pars_fragment:RL,alphatest_fragment:PL,alphatest_pars_fragment:kL,aomap_fragment:DL,aomap_pars_fragment:FL,batching_pars_vertex:zL,batching_vertex:UL,begin_vertex:NL,beginnormal_vertex:OL,bsdfs:BL,iridescence_fragment:HL,bumpmap_pars_fragment:VL,clipping_planes_fragment:GL,clipping_planes_pars_fragment:WL,clipping_planes_pars_vertex:qL,clipping_planes_vertex:XL,color_fragment:ZL,color_pars_fragment:YL,color_pars_vertex:$L,color_vertex:KL,common:jL,cube_uv_reflection_fragment:JL,defaultnormal_vertex:QL,displacementmap_pars_vertex:eC,displacementmap_vertex:tC,emissivemap_fragment:nC,emissivemap_pars_fragment:iC,colorspace_fragment:aC,colorspace_pars_fragment:rC,envmap_fragment:sC,envmap_common_pars_fragment:oC,envmap_pars_fragment:lC,envmap_pars_vertex:uC,envmap_physical_pars_fragment:_C,envmap_vertex:cC,fog_vertex:dC,fog_pars_vertex:fC,fog_fragment:hC,fog_pars_fragment:pC,gradientmap_pars_fragment:mC,lightmap_pars_fragment:gC,lights_lambert_fragment:xC,lights_lambert_pars_fragment:vC,lights_pars_begin:yC,lights_toon_fragment:SC,lights_toon_pars_fragment:wC,lights_phong_fragment:MC,lights_phong_pars_fragment:bC,lights_physical_fragment:LC,lights_physical_pars_fragment:CC,lights_fragment_begin:IC,lights_fragment_maps:EC,lights_fragment_end:TC,logdepthbuf_fragment:AC,logdepthbuf_pars_fragment:RC,logdepthbuf_pars_vertex:PC,logdepthbuf_vertex:kC,map_fragment:DC,map_pars_fragment:FC,map_particle_fragment:zC,map_particle_pars_fragment:UC,metalnessmap_fragment:NC,metalnessmap_pars_fragment:OC,morphinstance_vertex:BC,morphcolor_vertex:HC,morphnormal_vertex:VC,morphtarget_pars_vertex:GC,morphtarget_vertex:WC,normal_fragment_begin:qC,normal_fragment_maps:XC,normal_pars_fragment:ZC,normal_pars_vertex:YC,normal_vertex:$C,normalmap_pars_fragment:KC,clearcoat_normal_fragment_begin:jC,clearcoat_normal_fragment_maps:JC,clearcoat_pars_fragment:QC,iridescence_pars_fragment:eI,opaque_fragment:tI,packing:nI,premultiplied_alpha_fragment:iI,project_vertex:aI,dithering_fragment:rI,dithering_pars_fragment:sI,roughnessmap_fragment:oI,roughnessmap_pars_fragment:lI,shadowmap_pars_fragment:uI,shadowmap_pars_vertex:cI,shadowmap_vertex:dI,shadowmask_pars_fragment:fI,skinbase_vertex:hI,skinning_pars_vertex:pI,skinning_vertex:mI,skinnormal_vertex:gI,specularmap_fragment:xI,specularmap_pars_fragment:vI,tonemapping_fragment:yI,tonemapping_pars_fragment:_I,transmission_fragment:SI,transmission_pars_fragment:wI,uv_pars_fragment:MI,uv_pars_vertex:bI,uv_vertex:LI,worldpos_vertex:CI,background_vert:II,background_frag:EI,backgroundCube_vert:TI,backgroundCube_frag:AI,cube_vert:RI,cube_frag:PI,depth_vert:kI,depth_frag:DI,distanceRGBA_vert:FI,distanceRGBA_frag:zI,equirect_vert:UI,equirect_frag:NI,linedashed_vert:OI,linedashed_frag:BI,meshbasic_vert:HI,meshbasic_frag:VI,meshlambert_vert:GI,meshlambert_frag:WI,meshmatcap_vert:qI,meshmatcap_frag:XI,meshnormal_vert:ZI,meshnormal_frag:YI,meshphong_vert:$I,meshphong_frag:KI,meshphysical_vert:jI,meshphysical_frag:JI,meshtoon_vert:QI,meshtoon_frag:eE,points_vert:tE,points_frag:nE,shadow_vert:iE,shadow_frag:aE,sprite_vert:rE,sprite_frag:sE},re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},qi={basic:{uniforms:bn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:bn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new qe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:bn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:bn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:bn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new qe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:bn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:bn([re.points,re.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:bn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:bn([re.common,re.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:bn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:bn([re.sprite,re.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:bn([re.common,re.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:bn([re.lights,re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};qi.physical={uniforms:bn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};ku={r:0,b:0,g:0},Er=new ga,oE=new Xt;zh=class extends ac{constructor(e=-1,t=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,s=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,s=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Is=4,O0=[.125,.215,.35,.446,.526,.582],kr=20,Of=new zh,B0=new qe,Bf=null,Hf=0,Vf=0,Gf=!1,Ar=(1+Math.sqrt(5))/2,Cs=1/Ar,H0=[new N(-Ar,Cs,0),new N(Ar,Cs,0),new N(-Cs,0,Ar),new N(Cs,0,Ar),new N(0,Ar,-Cs),new N(0,Ar,Cs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100){Bf=this._renderer.getRenderTarget(),Hf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bf,Hf,Vf),this._renderer.xr.enabled=Gf,e.scissorTest=!1,Du(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bf=this._renderer.getRenderTarget(),Hf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:el,format:Kn,colorSpace:Za,depthBuffer:!1},a=V0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=V0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pE(r)),this._blurMaterial=mE(r,e,t)}return a}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Of)}_sceneToCubeUV(e,t,i,a){let o=new Ln(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(B0),c.toneMapping=Ga,c.autoClear=!1;let h=new Ns({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),g=new At(new Nr,h),y=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,y=!0):(h.color.copy(B0),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(u[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,u[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,u[p]));let v=this._cubeSize;Du(a,x*v,p>2?v:0,v,v),c.setRenderTarget(a),y&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,a=e.mapping===ks||e.mapping===Ds;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G0());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Du(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Of)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=H0[(a-r-1)%H0.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,a,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,a,"latitudinal",r),this._halfBlur(s,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,s,o){let l=this._renderer,u=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new At(this._lodPlanes[a],u),d=u.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*kr-1),y=r/g,m=isFinite(r)?1+Math.floor(c*y):kr;m>kr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${kr}`);let p=[],x=0;for(let L=0;L<kr;++L){let A=L/y,F=Math.exp(-A*A/2);p.push(F),L===0?x+=F:L<m&&(x+=2*F)}for(let L=0;L<p.length;L++)p[L]=p[L]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let S=this._sizeLods[a],C=3*S*(a>v-Is?a-v+Is:0),I=4*(this._cubeSize-S);Du(t,C,I,3*S,2*S),l.setRenderTarget(t),l.render(f,Of)}};lc=class extends gn{constructor(e,t,i,a,r,s,o,l,u,c=Ts){if(c!==Ts&&c!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Ts&&(i=Fr),i===void 0&&c===zs&&(i=Fs),super(null,a,r,s,o,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ev=new gn,q0=new lc(1,1),Tv=new Qu,Av=new kh,Rv=new rc,X0=[],Z0=[],Y0=new Float32Array(16),$0=new Float32Array(9),K0=new Float32Array(4);Uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=VE(t.type)}},Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lT(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],i)}}},Wf=/(\w+)(\])?(\[|\.)?/g;Rs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let r=e.getActiveUniform(t,a),s=e.getUniformLocation(t,r.name);uT(r,s,this)}}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&i.push(s)}return i}};cT=37297,dT=0;Fu=new N;_T=/^[ \t]*#include +<([\w\d./]+)>/gm;ST=new Map;MT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;RT=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vh(e),t.set(e,i)),i}},Vh=class{constructor(e){this.id=RT++,this.code=e,this.usedTimes=0}};NT=0;Gh=class extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wh=class extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},VT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;qT={[Zf]:Yf,[$f]:Jf,[Kf]:Qf,[Ps]:jf,[Yf]:Zf,[Jf]:$f,[Qf]:Kf,[jf]:Ps};qh=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ha=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},KT={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(u,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),h=.02,g=.005;u.inputState.pinching&&d>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(KT)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ha;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JT=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let a=new gn,r=e.properties.get(a);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ht({vertexShader:jT,fragmentShader:JT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends qa{constructor(e,t){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,u=null,c=null,f=null,d=null,h=null,g=null,y=new Xh,m=t.getContextAttributes(),p=null,x=null,v=[],S=[],C=new rt,I=null,L=new Ln;L.layers.enable(1),L.viewport=new kt;let A=new Ln;A.layers.enable(2),A.viewport=new kt;let F=[L,A],_=new qh;_.layers.enable(1),_.layers.enable(2);let M=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=v[Y];return te===void 0&&(te=new Ko,v[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=v[Y];return te===void 0&&(te=new Ko,v[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=v[Y];return te===void 0&&(te=new Ko,v[Y]=te),te.getHandSpace()};function B(Y){let te=S.indexOf(Y.inputSource);if(te===-1)return;let _e=v[te];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,u||s),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){a.removeEventListener("select",B),a.removeEventListener("selectstart",B),a.removeEventListener("selectend",B),a.removeEventListener("squeeze",B),a.removeEventListener("squeezestart",B),a.removeEventListener("squeezeend",B),a.removeEventListener("end",G),a.removeEventListener("inputsourceschange",J);for(let Y=0;Y<v.length;Y++){let te=S[Y];te!==null&&(S[Y]=null,v[Y].disconnect(te))}M=null,H=null,y.reset(),e.setRenderTarget(p),h=null,d=null,f=null,a=null,x=null,ot.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(p=e.getRenderTarget(),a.addEventListener("select",B),a.addEventListener("selectstart",B),a.addEventListener("selectend",B),a.addEventListener("squeeze",B),a.addEventListener("squeezestart",B),a.addEventListener("squeezeend",B),a.addEventListener("end",G),a.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),a.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(a,t,te),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new ma(h.framebufferWidth,h.framebufferHeight,{format:Kn,type:pa,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,_e=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?zs:Ts,_e=m.stencil?Fs:Fr);let Be={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=new XRWebGLBinding(a,t),d=f.createProjectionLayer(Be),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ma(d.textureWidth,d.textureHeight,{format:Kn,type:pa,depthTexture:new lc(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await a.requestReferenceSpace(o),ot.setContext(a),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(Y){for(let te=0;te<Y.removed.length;te++){let _e=Y.removed[te],de=S.indexOf(_e);de>=0&&(S[de]=null,v[de].disconnect(_e))}for(let te=0;te<Y.added.length;te++){let _e=Y.added[te],de=S.indexOf(_e);if(de===-1){for(let Z=0;Z<v.length;Z++)if(Z>=S.length){S.push(_e),de=Z;break}else if(S[Z]===null){S[Z]=_e,de=Z;break}if(de===-1)break}let Be=v[de];Be&&Be.connect(_e)}}let V=new N,ne=new N;function W(Y,te,_e){V.setFromMatrixPosition(te.matrixWorld),ne.setFromMatrixPosition(_e.matrixWorld);let de=V.distanceTo(ne),Be=te.projectionMatrix.elements,Z=_e.projectionMatrix.elements,Ie=Be[14]/(Be[10]-1),Ae=Be[14]/(Be[10]+1),Ee=(Be[9]+1)/Be[5],R=(Be[9]-1)/Be[5],yt=(Be[8]-1)/Be[0],He=(Z[8]+1)/Z[0],Ge=Ie*yt,ke=Ie*He,pt=de/(-yt+He),De=pt*-yt;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(De),Y.translateZ(pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Be[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let T=Ie+pt,w=Ae+pt,z=Ge-De,K=ke+(de-De),Q=Ee*Ae/w*T,$=R*Ae/w*T;Y.projectionMatrix.makePerspective(z,K,Q,$,T,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function oe(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let te=Y.near,_e=Y.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(_e=y.depthFar)),_.near=A.near=L.near=te,_.far=A.far=L.far=_e,(M!==_.near||H!==_.far)&&(a.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,H=_.far);let de=Y.parent,Be=_.cameras;oe(_,de);for(let Z=0;Z<Be.length;Z++)oe(Be[Z],de);Be.length===2?W(_,L,A):_.projectionMatrix.copy(L.projectionMatrix),pe(Y,_,de)};function pe(Y,te,_e){_e===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ah*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let we=null;function je(Y,te){if(c=te.getViewerPose(u||s),g=te,c!==null){let _e=c.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let de=!1;_e.length!==_.cameras.length&&(_.cameras.length=0,de=!0);for(let Z=0;Z<_e.length;Z++){let Ie=_e[Z],Ae=null;if(h!==null)Ae=h.getViewport(Ie);else{let R=f.getViewSubImage(d,Ie);Ae=R.viewport,Z===0&&(e.setRenderTargetTextures(x,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(x))}let Ee=F[Z];Ee===void 0&&(Ee=new Ln,Ee.layers.enable(Z),Ee.viewport=new kt,F[Z]=Ee),Ee.matrix.fromArray(Ie.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Ie.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Z===0&&(_.matrix.copy(Ee.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),de===!0&&_.cameras.push(Ee)}let Be=a.enabledFeatures;if(Be&&Be.includes("depth-sensing")){let Z=f.getDepthInformation(_e[0]);Z&&Z.isValid&&Z.texture&&y.init(e,Z,a.renderState)}}for(let _e=0;_e<v.length;_e++){let de=S[_e],Be=v[_e];de!==null&&Be!==void 0&&Be.update(de,te,u||s)}we&&we(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let ot=new Iv;ot.setAnimationLoop(je),this.setAnimationLoop=function(Y){we=Y},this.dispose=function(){}}},Tr=new ga,QT=new Xt;uc=class{constructor(e={}){let{canvas:t=aL(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let h=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=Ga,this.toneMappingExposure=1;let v=this,S=!1,C=0,I=0,L=null,A=-1,F=null,_=new kt,M=new kt,H=null,B=new qe(0),G=0,J=t.width,V=t.height,ne=1,W=null,oe=null,pe=new kt(0,0,J,V),we=new kt(0,0,J,V),je=!1,ot=new sc,Y=!1,te=!1,_e=new Xt,de=new Xt,Be=new N,Z=new kt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ee(){return L===null?ne:1}let R=i;function yt(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",he,!1),R===null){let k="webgl2";if(R=yt(k,b),R===null)throw yt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let He,Ge,ke,pt,De,T,w,z,K,Q,$,Le,se,ge,at,ie,ve,Ne,Oe,ye,Qe,We,_t,P;function fe(){He=new xE(R),He.init(),We=new $T(R,He),Ge=new dE(R,He,e,We),ke=new XT(R),Ge.reverseDepthBuffer&&ke.buffers.depth.setReversed(!0),pt=new _E(R),De=new kT,T=new YT(R,He,ke,De,Ge,We,pt),w=new hE(v),z=new gE(v),K=new IL(R),_t=new uE(R,K),Q=new vE(R,K,pt,_t),$=new wE(R,Q,K,pt),Oe=new SE(R,Ge,T),ie=new fE(De),Le=new PT(v,w,z,He,Ge,_t,ie),se=new eA(v,De),ge=new FT,at=new HT(He),Ne=new lE(v,w,z,ke,$,d,l),ve=new WT(v,$,Ge),P=new tA(R,pt,Ge,ke),ye=new cE(R,He,pt),Qe=new yE(R,He,pt),pt.programs=Le.programs,v.capabilities=Ge,v.extensions=He,v.properties=De,v.renderLists=ge,v.shadowMap=ve,v.state=ke,v.info=pt}fe();let q=new Zh(v,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=He.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=He.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(J,V,!1))},this.getSize=function(b){return b.set(J,V)},this.setSize=function(b,k,U=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=b,V=k,t.width=Math.floor(b*ne),t.height=Math.floor(k*ne),U===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(J*ne,V*ne).floor()},this.setDrawingBufferSize=function(b,k,U){J=b,V=k,ne=U,t.width=Math.floor(b*U),t.height=Math.floor(k*U),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(_)},this.getViewport=function(b){return b.copy(pe)},this.setViewport=function(b,k,U,O){b.isVector4?pe.set(b.x,b.y,b.z,b.w):pe.set(b,k,U,O),ke.viewport(_.copy(pe).multiplyScalar(ne).round())},this.getScissor=function(b){return b.copy(we)},this.setScissor=function(b,k,U,O){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,k,U,O),ke.scissor(M.copy(we).multiplyScalar(ne).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(b){ke.setScissorTest(je=b)},this.setOpaqueSort=function(b){W=b},this.setTransparentSort=function(b){oe=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(b=!0,k=!0,U=!0){let O=0;if(b){let D=!1;if(L!==null){let ae=L.texture.format;D=ae===dp||ae===cp||ae===up}if(D){let ae=L.texture.type,ue=ae===pa||ae===Fr||ae===Jo||ae===Fs||ae===op||ae===lp,Se=Ne.getClearColor(),Me=Ne.getClearAlpha(),Fe=Se.r,ze=Se.g,Ce=Se.b;ue?(h[0]=Fe,h[1]=ze,h[2]=Ce,h[3]=Me,R.clearBufferuiv(R.COLOR,0,h)):(g[0]=Fe,g[1]=ze,g[2]=Ce,g[3]=Me,R.clearBufferiv(R.COLOR,0,g))}else O|=R.COLOR_BUFFER_BIT}k&&(O|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),U&&(O|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ge.dispose(),at.dispose(),De.dispose(),w.dispose(),z.dispose(),$.dispose(),_t.dispose(),P.dispose(),Le.dispose(),q.dispose(),q.removeEventListener("sessionstart",ex),q.removeEventListener("sessionend",tx),_r.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let b=pt.autoReset,k=ve.enabled,U=ve.autoUpdate,O=ve.needsUpdate,D=ve.type;fe(),pt.autoReset=b,ve.enabled=k,ve.autoUpdate=U,ve.needsUpdate=O,ve.type=D}function he(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function tt(b){let k=b.target;k.removeEventListener("dispose",tt),Wt(k)}function Wt(b){An(b),De.remove(b)}function An(b){let k=De.get(b).programs;k!==void 0&&(k.forEach(function(U){Le.releaseProgram(U)}),b.isShaderMaterial&&Le.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,U,O,D,ae){k===null&&(k=Ie);let ue=D.isMesh&&D.matrixWorld.determinant()<0,Se=i1(b,k,U,O,D);ke.setMaterial(O,ue);let Me=U.index,Fe=1;if(O.wireframe===!0){if(Me=Q.getWireframeAttribute(U),Me===void 0)return;Fe=2}let ze=U.drawRange,Ce=U.attributes.position,ft=ze.start*Fe,Mt=(ze.start+ze.count)*Fe;ae!==null&&(ft=Math.max(ft,ae.start*Fe),Mt=Math.min(Mt,(ae.start+ae.count)*Fe)),Me!==null?(ft=Math.max(ft,0),Mt=Math.min(Mt,Me.count)):Ce!=null&&(ft=Math.max(ft,0),Mt=Math.min(Mt,Ce.count));let Ut=Mt-ft;if(Ut<0||Ut===1/0)return;_t.setup(D,O,Se,U,Me);let Wn,ut=ye;if(Me!==null&&(Wn=K.get(Me),ut=Qe,ut.setIndex(Wn)),D.isMesh)O.wireframe===!0?(ke.setLineWidth(O.wireframeLinewidth*Ee()),ut.setMode(R.LINES)):ut.setMode(R.TRIANGLES);else if(D.isLine){let Te=O.linewidth;Te===void 0&&(Te=1),ke.setLineWidth(Te*Ee()),D.isLineSegments?ut.setMode(R.LINES):D.isLineLoop?ut.setMode(R.LINE_LOOP):ut.setMode(R.LINE_STRIP)}else D.isPoints?ut.setMode(R.POINTS):D.isSprite&&ut.setMode(R.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ut.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))ut.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Te=D._multiDrawStarts,ln=D._multiDrawCounts,ct=D._multiDrawCount,Li=Me?K.get(Me).bytesPerElement:1,ls=De.get(O).currentProgram.getUniforms();for(let qn=0;qn<ct;qn++)ls.setValue(R,"_gl_DrawID",qn),ut.render(Te[qn]/Li,ln[qn])}else if(D.isInstancedMesh)ut.renderInstances(ft,Ut,D.count);else if(U.isInstancedBufferGeometry){let Te=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,ln=Math.min(U.instanceCount,Te);ut.renderInstances(ft,Ut,ln)}else ut.render(ft,Ut)};function lt(b,k,U){b.transparent===!0&&b.side===$n&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,Ql(b,k,U),b.side=Wa,b.needsUpdate=!0,Ql(b,k,U),b.side=$n):Ql(b,k,U)}this.compile=function(b,k,U=null){U===null&&(U=b),m=at.get(U),m.init(k),x.push(m),U.traverseVisible(function(D){D.isLight&&D.layers.test(k.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),b!==U&&b.traverseVisible(function(D){D.isLight&&D.layers.test(k.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();let O=new Set;return b.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ae=D.material;if(ae)if(Array.isArray(ae))for(let ue=0;ue<ae.length;ue++){let Se=ae[ue];lt(Se,U,D),O.add(Se)}else lt(ae,U,D),O.add(ae)}),x.pop(),m=null,O},this.compileAsync=function(b,k,U=null){let O=this.compile(b,k,U);return new Promise(D=>{function ae(){if(O.forEach(function(ue){De.get(ue).currentProgram.isReady()&&O.delete(ue)}),O.size===0){D(b);return}setTimeout(ae,10)}He.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Rn=null;function Ji(b){Rn&&Rn(b)}function ex(){_r.stop()}function tx(){_r.start()}let _r=new Iv;_r.setAnimationLoop(Ji),typeof self<"u"&&_r.setContext(self),this.setAnimationLoop=function(b){Rn=b,q.setAnimationLoop(b),b===null?_r.stop():_r.start()},q.addEventListener("sessionstart",ex),q.addEventListener("sessionend",tx),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,k,L),m=at.get(b,x.length),m.init(k),x.push(m),de.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ot.setFromProjectionMatrix(de),te=this.localClippingEnabled,Y=ie.init(this.clippingPlanes,te),y=ge.get(b,p.length),y.init(),p.push(y),q.enabled===!0&&q.isPresenting===!0){let ae=v.xr.getDepthSensingMesh();ae!==null&&Jd(ae,k,-1/0,v.sortObjects)}Jd(b,k,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(W,oe),Ae=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ae&&Ne.addToRenderList(y,b),this.info.render.frame++,Y===!0&&ie.beginShadows();let U=m.state.shadowsArray;ve.render(U,b,k),Y===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=y.opaque,D=y.transmissive;if(m.setupLights(),k.isArrayCamera){let ae=k.cameras;if(D.length>0)for(let ue=0,Se=ae.length;ue<Se;ue++){let Me=ae[ue];ix(O,D,b,Me)}Ae&&Ne.render(b);for(let ue=0,Se=ae.length;ue<Se;ue++){let Me=ae[ue];nx(y,b,Me,Me.viewport)}}else D.length>0&&ix(O,D,b,k),Ae&&Ne.render(b),nx(y,b,k);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(v,b,k),_t.resetDefaultState(),A=-1,F=null,x.pop(),x.length>0?(m=x[x.length-1],Y===!0&&ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Jd(b,k,U,O){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)U=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ot.intersectsSprite(b)){O&&Z.setFromMatrixPosition(b.matrixWorld).applyMatrix4(de);let ue=$.update(b),Se=b.material;Se.visible&&y.push(b,ue,Se,U,Z.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ot.intersectsObject(b))){let ue=$.update(b),Se=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Z.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Z.copy(ue.boundingSphere.center)),Z.applyMatrix4(b.matrixWorld).applyMatrix4(de)),Array.isArray(Se)){let Me=ue.groups;for(let Fe=0,ze=Me.length;Fe<ze;Fe++){let Ce=Me[Fe],ft=Se[Ce.materialIndex];ft&&ft.visible&&y.push(b,ue,ft,U,Z.z,Ce)}}else Se.visible&&y.push(b,ue,Se,U,Z.z,null)}}let ae=b.children;for(let ue=0,Se=ae.length;ue<Se;ue++)Jd(ae[ue],k,U,O)}function nx(b,k,U,O){let D=b.opaque,ae=b.transmissive,ue=b.transparent;m.setupLightsView(U),Y===!0&&ie.setGlobalState(v.clippingPlanes,U),O&&ke.viewport(_.copy(O)),D.length>0&&Jl(D,k,U),ae.length>0&&Jl(ae,k,U),ue.length>0&&Jl(ue,k,U),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function ix(b,k,U,O){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[O.id]===void 0&&(m.state.transmissionRenderTarget[O.id]=new ma(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?el:pa,minFilter:Dr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ae=m.state.transmissionRenderTarget[O.id],ue=O.viewport||_;ae.setSize(ue.z,ue.w);let Se=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(B),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Ae&&Ne.render(U);let Me=v.toneMapping;v.toneMapping=Ga;let Fe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),m.setupLightsView(O),Y===!0&&ie.setGlobalState(v.clippingPlanes,O),Jl(b,U,O),T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae),He.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ce=0,ft=k.length;Ce<ft;Ce++){let Mt=k[Ce],Ut=Mt.object,Wn=Mt.geometry,ut=Mt.material,Te=Mt.group;if(ut.side===$n&&Ut.layers.test(O.layers)){let ln=ut.side;ut.side=Un,ut.needsUpdate=!0,ax(Ut,U,O,Wn,ut,Te),ut.side=ln,ut.needsUpdate=!0,ze=!0}}ze===!0&&(T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae))}v.setRenderTarget(Se),v.setClearColor(B,G),Fe!==void 0&&(O.viewport=Fe),v.toneMapping=Me}function Jl(b,k,U){let O=k.isScene===!0?k.overrideMaterial:null;for(let D=0,ae=b.length;D<ae;D++){let ue=b[D],Se=ue.object,Me=ue.geometry,Fe=O===null?ue.material:O,ze=ue.group;Se.layers.test(U.layers)&&ax(Se,k,U,Me,Fe,ze)}}function ax(b,k,U,O,D,ae){b.onBeforeRender(v,k,U,O,D,ae),b.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),D.onBeforeRender(v,k,U,O,b,ae),D.transparent===!0&&D.side===$n&&D.forceSinglePass===!1?(D.side=Un,D.needsUpdate=!0,v.renderBufferDirect(U,k,O,D,b,ae),D.side=Wa,D.needsUpdate=!0,v.renderBufferDirect(U,k,O,D,b,ae),D.side=$n):v.renderBufferDirect(U,k,O,D,b,ae),b.onAfterRender(v,k,U,O,D,ae)}function Ql(b,k,U){k.isScene!==!0&&(k=Ie);let O=De.get(b),D=m.state.lights,ae=m.state.shadowsArray,ue=D.state.version,Se=Le.getParameters(b,D.state,ae,k,U),Me=Le.getProgramCacheKey(Se),Fe=O.programs;O.environment=b.isMeshStandardMaterial?k.environment:null,O.fog=k.fog,O.envMap=(b.isMeshStandardMaterial?z:w).get(b.envMap||O.environment),O.envMapRotation=O.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",tt),Fe=new Map,O.programs=Fe);let ze=Fe.get(Me);if(ze!==void 0){if(O.currentProgram===ze&&O.lightsStateVersion===ue)return sx(b,Se),ze}else Se.uniforms=Le.getUniforms(b),b.onBeforeCompile(Se,v),ze=Le.acquireProgram(Se,Me),Fe.set(Me,ze),O.uniforms=Se.uniforms;let Ce=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=ie.uniform),sx(b,Se),O.needsLights=r1(b),O.lightsStateVersion=ue,O.needsLights&&(Ce.ambientLightColor.value=D.state.ambient,Ce.lightProbe.value=D.state.probe,Ce.directionalLights.value=D.state.directional,Ce.directionalLightShadows.value=D.state.directionalShadow,Ce.spotLights.value=D.state.spot,Ce.spotLightShadows.value=D.state.spotShadow,Ce.rectAreaLights.value=D.state.rectArea,Ce.ltc_1.value=D.state.rectAreaLTC1,Ce.ltc_2.value=D.state.rectAreaLTC2,Ce.pointLights.value=D.state.point,Ce.pointLightShadows.value=D.state.pointShadow,Ce.hemisphereLights.value=D.state.hemi,Ce.directionalShadowMap.value=D.state.directionalShadowMap,Ce.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ce.spotShadowMap.value=D.state.spotShadowMap,Ce.spotLightMatrix.value=D.state.spotLightMatrix,Ce.spotLightMap.value=D.state.spotLightMap,Ce.pointShadowMap.value=D.state.pointShadowMap,Ce.pointShadowMatrix.value=D.state.pointShadowMatrix),O.currentProgram=ze,O.uniformsList=null,ze}function rx(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Rs.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function sx(b,k){let U=De.get(b);U.outputColorSpace=k.outputColorSpace,U.batching=k.batching,U.batchingColor=k.batchingColor,U.instancing=k.instancing,U.instancingColor=k.instancingColor,U.instancingMorph=k.instancingMorph,U.skinning=k.skinning,U.morphTargets=k.morphTargets,U.morphNormals=k.morphNormals,U.morphColors=k.morphColors,U.morphTargetsCount=k.morphTargetsCount,U.numClippingPlanes=k.numClippingPlanes,U.numIntersection=k.numClipIntersection,U.vertexAlphas=k.vertexAlphas,U.vertexTangents=k.vertexTangents,U.toneMapping=k.toneMapping}function i1(b,k,U,O,D){k.isScene!==!0&&(k=Ie),T.resetTextureUnits();let ae=k.fog,ue=O.isMeshStandardMaterial?k.environment:null,Se=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Za,Me=(O.isMeshStandardMaterial?z:w).get(O.envMap||ue),Fe=O.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,ze=!!U.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ce=!!U.morphAttributes.position,ft=!!U.morphAttributes.normal,Mt=!!U.morphAttributes.color,Ut=Ga;O.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ut=v.toneMapping);let Wn=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ut=Wn!==void 0?Wn.length:0,Te=De.get(O),ln=m.state.lights;if(Y===!0&&(te===!0||b!==F)){let ai=b===F&&O.id===A;ie.setState(O,b,ai)}let ct=!1;O.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ln.state.version||Te.outputColorSpace!==Se||D.isBatchedMesh&&Te.batching===!1||!D.isBatchedMesh&&Te.batching===!0||D.isBatchedMesh&&Te.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Te.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Te.instancing===!1||!D.isInstancedMesh&&Te.instancing===!0||D.isSkinnedMesh&&Te.skinning===!1||!D.isSkinnedMesh&&Te.skinning===!0||D.isInstancedMesh&&Te.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Te.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Te.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Te.instancingMorph===!1&&D.morphTexture!==null||Te.envMap!==Me||O.fog===!0&&Te.fog!==ae||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ie.numPlanes||Te.numIntersection!==ie.numIntersection)||Te.vertexAlphas!==Fe||Te.vertexTangents!==ze||Te.morphTargets!==Ce||Te.morphNormals!==ft||Te.morphColors!==Mt||Te.toneMapping!==Ut||Te.morphTargetsCount!==ut)&&(ct=!0):(ct=!0,Te.__version=O.version);let Li=Te.currentProgram;ct===!0&&(Li=Ql(O,k,D));let ls=!1,qn=!1,Qd=!1,Bt=Li.getUniforms(),Ia=Te.uniforms;if(ke.useProgram(Li.program)&&(ls=!0,qn=!0,Qd=!0),O.id!==A&&(A=O.id,qn=!0),ls||F!==b){Ge.reverseDepthBuffer?(_e.copy(b.projectionMatrix),sL(_e),oL(_e),Bt.setValue(R,"projectionMatrix",_e)):Bt.setValue(R,"projectionMatrix",b.projectionMatrix),Bt.setValue(R,"viewMatrix",b.matrixWorldInverse);let ai=Bt.map.cameraPosition;ai!==void 0&&ai.setValue(R,Be.setFromMatrixPosition(b.matrixWorld)),Ge.logarithmicDepthBuffer&&Bt.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Bt.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),F!==b&&(F=b,qn=!0,Qd=!0)}if(D.isSkinnedMesh){Bt.setOptional(R,D,"bindMatrix"),Bt.setOptional(R,D,"bindMatrixInverse");let ai=D.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),Bt.setValue(R,"boneTexture",ai.boneTexture,T))}D.isBatchedMesh&&(Bt.setOptional(R,D,"batchingTexture"),Bt.setValue(R,"batchingTexture",D._matricesTexture,T),Bt.setOptional(R,D,"batchingIdTexture"),Bt.setValue(R,"batchingIdTexture",D._indirectTexture,T),Bt.setOptional(R,D,"batchingColorTexture"),D._colorsTexture!==null&&Bt.setValue(R,"batchingColorTexture",D._colorsTexture,T));let ef=U.morphAttributes;if((ef.position!==void 0||ef.normal!==void 0||ef.color!==void 0)&&Oe.update(D,U,Li),(qn||Te.receiveShadow!==D.receiveShadow)&&(Te.receiveShadow=D.receiveShadow,Bt.setValue(R,"receiveShadow",D.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Ia.envMap.value=Me,Ia.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&k.environment!==null&&(Ia.envMapIntensity.value=k.environmentIntensity),qn&&(Bt.setValue(R,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&a1(Ia,Qd),ae&&O.fog===!0&&se.refreshFogUniforms(Ia,ae),se.refreshMaterialUniforms(Ia,O,ne,V,m.state.transmissionRenderTarget[b.id]),Rs.upload(R,rx(Te),Ia,T)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Rs.upload(R,rx(Te),Ia,T),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Bt.setValue(R,"center",D.center),Bt.setValue(R,"modelViewMatrix",D.modelViewMatrix),Bt.setValue(R,"normalMatrix",D.normalMatrix),Bt.setValue(R,"modelMatrix",D.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let ai=O.uniformsGroups;for(let tf=0,s1=ai.length;tf<s1;tf++){let ox=ai[tf];P.update(ox,Li),P.bind(ox,Li)}}return Li}function a1(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function r1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,k,U){De.get(b.texture).__webglTexture=k,De.get(b.depthTexture).__webglTexture=U;let O=De.get(b);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=U===void 0,O.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){let U=De.get(b);U.__webglFramebuffer=k,U.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,U=0){L=b,C=k,I=U;let O=!0,D=null,ae=!1,ue=!1;if(b){let Me=De.get(b);if(Me.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(R.FRAMEBUFFER,null),O=!1;else if(Me.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Me.__hasExternalTextures)T.rebindTextures(b,De.get(b.texture).__webglTexture,De.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ce=b.depthTexture;if(Me.__boundDepthTexture!==Ce){if(Ce!==null&&De.has(Ce)&&(b.width!==Ce.image.width||b.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ue=!0);let ze=De.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?D=ze[k][U]:D=ze[k],ae=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?D=De.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?D=ze[U]:D=ze,_.copy(b.viewport),M.copy(b.scissor),H=b.scissorTest}else _.copy(pe).multiplyScalar(ne).floor(),M.copy(we).multiplyScalar(ne).floor(),H=je;if(ke.bindFramebuffer(R.FRAMEBUFFER,D)&&O&&ke.drawBuffers(b,D),ke.viewport(_),ke.scissor(M),ke.setScissorTest(H),ae){let Me=De.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Me.__webglTexture,U)}else if(ue){let Me=De.get(b.texture),Fe=k||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Me.__webglTexture,U||0,Fe)}A=-1},this.readRenderTargetPixels=function(b,k,U,O,D,ae,ue){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(Se=Se[ue]),Se){ke.bindFramebuffer(R.FRAMEBUFFER,Se);try{let Me=b.texture,Fe=Me.format,ze=Me.type;if(!Ge.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-O&&U>=0&&U<=b.height-D&&R.readPixels(k,U,O,D,We.convert(Fe),We.convert(ze),ae)}finally{let Me=L!==null?De.get(L).__webglFramebuffer:null;ke.bindFramebuffer(R.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(b,k,U,O,D,ae,ue){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(Se=Se[ue]),Se){let Me=b.texture,Fe=Me.format,ze=Me.type;if(!Ge.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-O&&U>=0&&U<=b.height-D){ke.bindFramebuffer(R.FRAMEBUFFER,Se);let Ce=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ce),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),R.readPixels(k,U,O,D,We.convert(Fe),We.convert(ze),0);let ft=L!==null?De.get(L).__webglFramebuffer:null;ke.bindFramebuffer(R.FRAMEBUFFER,ft);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await rL(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ce),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(Ce),R.deleteSync(Mt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,U=0){b.isTexture!==!0&&(Wu("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);let O=Math.pow(2,-U),D=Math.floor(b.image.width*O),ae=Math.floor(b.image.height*O),ue=k!==null?k.x:0,Se=k!==null?k.y:0;T.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,U,0,0,ue,Se,D,ae),ke.unbindTexture()},this.copyTextureToTexture=function(b,k,U=null,O=null,D=0){b.isTexture!==!0&&(Wu("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1],k=arguments[2],D=arguments[3]||0,U=null);let ae,ue,Se,Me,Fe,ze;U!==null?(ae=U.max.x-U.min.x,ue=U.max.y-U.min.y,Se=U.min.x,Me=U.min.y):(ae=b.image.width,ue=b.image.height,Se=0,Me=0),O!==null?(Fe=O.x,ze=O.y):(Fe=0,ze=0);let Ce=We.convert(k.format),ft=We.convert(k.type);T.setTexture2D(k,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let Mt=R.getParameter(R.UNPACK_ROW_LENGTH),Ut=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Wn=R.getParameter(R.UNPACK_SKIP_PIXELS),ut=R.getParameter(R.UNPACK_SKIP_ROWS),Te=R.getParameter(R.UNPACK_SKIP_IMAGES),ln=b.isCompressedTexture?b.mipmaps[D]:b.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,ln.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ln.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Se),R.pixelStorei(R.UNPACK_SKIP_ROWS,Me),b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,D,Fe,ze,ae,ue,Ce,ft,ln.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,D,Fe,ze,ln.width,ln.height,Ce,ln.data):R.texSubImage2D(R.TEXTURE_2D,D,Fe,ze,ae,ue,Ce,ft,ln),R.pixelStorei(R.UNPACK_ROW_LENGTH,Mt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ut),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wn),R.pixelStorei(R.UNPACK_SKIP_ROWS,ut),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Te),D===0&&k.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ke.unbindTexture()},this.copyTextureToTexture3D=function(b,k,U=null,O=null,D=0){b.isTexture!==!0&&(Wu("WebGLRenderer: copyTextureToTexture3D function signature has changed."),U=arguments[0]||null,O=arguments[1]||null,b=arguments[2],k=arguments[3],D=arguments[4]||0);let ae,ue,Se,Me,Fe,ze,Ce,ft,Mt,Ut=b.isCompressedTexture?b.mipmaps[D]:b.image;U!==null?(ae=U.max.x-U.min.x,ue=U.max.y-U.min.y,Se=U.max.z-U.min.z,Me=U.min.x,Fe=U.min.y,ze=U.min.z):(ae=Ut.width,ue=Ut.height,Se=Ut.depth,Me=0,Fe=0,ze=0),O!==null?(Ce=O.x,ft=O.y,Mt=O.z):(Ce=0,ft=0,Mt=0);let Wn=We.convert(k.format),ut=We.convert(k.type),Te;if(k.isData3DTexture)T.setTexture3D(k,0),Te=R.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)T.setTexture2DArray(k,0),Te=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let ln=R.getParameter(R.UNPACK_ROW_LENGTH),ct=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Li=R.getParameter(R.UNPACK_SKIP_PIXELS),ls=R.getParameter(R.UNPACK_SKIP_ROWS),qn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ut.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ut.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Me),R.pixelStorei(R.UNPACK_SKIP_ROWS,Fe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ze),b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Te,D,Ce,ft,Mt,ae,ue,Se,Wn,ut,Ut.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(Te,D,Ce,ft,Mt,ae,ue,Se,Wn,Ut.data):R.texSubImage3D(Te,D,Ce,ft,Mt,ae,ue,Se,Wn,ut,Ut),R.pixelStorei(R.UNPACK_ROW_LENGTH,ln),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ct),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Li),R.pixelStorei(R.UNPACK_SKIP_ROWS,ls),R.pixelStorei(R.UNPACK_SKIP_IMAGES,qn),D===0&&k.generateMipmaps&&R.generateMipmap(Te),ke.unbindTexture()},this.initRenderTarget=function(b){De.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),ke.unbindTexture()},this.resetState=function(){C=0,I=0,L=null,ke.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===fp?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===pc?"display-p3":"srgb"}},cc=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ga,this.environmentIntensity=1,this.environmentRotation=new ga,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},dc=class extends gn{constructor(e=null,t=1,i=1,a,r,s,o,l,u=zn,c=zn,f,d){super(null,s,o,l,u,c,a,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=class extends Ur{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lv=new Xt,$h=new ec,zu=new Us,Uu=new N,Bs=class extends ci{constructor(e=new di,t=new Yh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zu.copy(i.boundingSphere),zu.applyMatrix4(a),zu.radius+=r,e.ray.intersectsSphere(zu)===!1)return;lv.copy(a).invert(),$h.copy(e.ray).applyMatrix4(lv);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let g=d,y=h;g<y;g++){let m=u.getX(g);Uu.fromBufferAttribute(f,m),uv(Uu,m,l,a,e,t,this)}}else{let d=Math.max(0,s.start),h=Math.min(f.count,s.start+s.count);for(let g=d,y=h;g<y;g++)Uu.fromBufferAttribute(f,g),uv(Uu,g,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Qo=class extends gn{constructor(e,t,i,a,r,s,o,l,u){super(e,t,i,a,r,s,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};Hs=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];e:{t:{let s;n:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=t[++i],e<a)break t}s=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break t}s=i,i=0;break n}break e}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=i[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kh=class extends Hs{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:g0,endingEnd:g0}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case x0:r=e,o=2*t-i;break;case v0:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case x0:s=e,l=2*i-t;break;case v0:s=1,l=i+a[1]-a[0];break;default:s=e-1,l=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-t)/(a-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,x=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-h)*m+(1.5+h)*y+.5*g,S=h*m-h*y;for(let C=0;C!==o;++C)r[C]=p*s[c+C]+x*s[u+C]+v*s[l+C]+S*s[f+C];return r}},jh=class extends Hs{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(a-t),f=1-c;for(let d=0;d!==o;++d)r[d]=s[u+d]*f+s[l+d]*c;return r}},Jh=class extends Hs{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nu(t,this.TimeBufferType),this.values=Nu(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nu(e.times,Array),values:Nu(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xu:t=this.InterpolantFactoryMethodDiscrete;break;case Th:t=this.InterpolantFactoryMethodLinear;break;case mf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xu;case this.InterpolantFactoryMethodLinear:return Th;case this.InterpolantFactoryMethodSmooth:return mf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e}return this}trim(e,t){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<e;)++r;for(;s!==-1&&i[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&nA(a))for(let o=0,l=a.length;o!==l;++o){let u=a[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===mf,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(a)l=!0;else{let f=o*i,d=f-i,h=f+i;for(let g=0;g!==i;++g){let y=t[f+g];if(y!==t[d+g]||y!==t[h+g]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,d=s*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++s}}if(r>0){e[s]=e[r];for(let o=r*i,l=s*i,u=0;u!==i;++u)t[l+u]=t[o+u];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Th;Or=class extends Di{constructor(e,t,i){super(e,t,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Xu;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;Qh=class extends Di{};Qh.prototype.ValueTypeName="color";ep=class extends Di{};ep.prototype.ValueTypeName="number";tp=class extends Hs{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),u=e*o;for(let c=u+o;u!==c;u+=4)Xa.slerpFlat(r,0,s,u-o,s,u,l);return r}},fc=class extends Di{InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}};fc.prototype.ValueTypeName="quaternion";fc.prototype.InterpolantFactoryMethodSmooth=void 0;Br=class extends Di{constructor(e,t,i){super(e,t,i)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Xu;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;np=class extends Di{};np.prototype.ValueTypeName="vector";ip=class{constructor(e,t,i){let a=this,r=!1,s=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&a.onStart!==void 0&&a.onStart(c,s,o),r=!0},this.itemEnd=function(c){s++,a.onProgress!==void 0&&a.onProgress(c,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return u.push(c,f),this},this.removeHandler=function(c){let f=u.indexOf(c);return f!==-1&&u.splice(f,2),this},this.getHandler=function(c){for(let f=0,d=u.length;f<d;f+=2){let h=u[f],g=u[f+1];if(h.global&&(h.lastIndex=0),h.test(c))return g}return null}}},iA=new ip,ap=class{constructor(e){this.manager=e!==void 0?e:iA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ap.DEFAULT_MATERIAL_NAME="__DEFAULT";pp="\\[\\]\\.:\\/",aA=new RegExp("["+pp+"]","g"),mp="[^"+pp+"]",rA="[^"+pp.replace("\\.","")+"]",sA=/((?:WC+[\/:])*)/.source.replace("WC",mp),oA=/(WCOD+)?/.source.replace("WCOD",rA),lA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mp),uA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mp),cA=new RegExp("^"+sA+oA+lA+uA+"$"),dA=["material","materials","bones","map"],rp=class{constructor(e,t,i){let a=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(aA,"")}static parseTrackName(e){let t=cA.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);dA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let s=e[a];if(s===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=rp;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];n3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169")});function Nt(n,e,t){return n<e?e:n>t?t:n}function kv(n,e,t){let i=Nt((t-n)/(e-n),0,1);return i*i*(3-2*i)}function Jt(n,e){return 1-Math.exp(-n*e)}function Fi(n){return n=(n+Math.PI)%Pv,n<0&&(n+=Pv),n-Math.PI}var Pv,Gs=Ve(()=>{Pv=Math.PI*2});var gp,nt,fi=Ve(()=>{Gs();gp=.004,nt=class{constructor(e){E(this,"assets",e);E(this,"master",.8);E(this,"loops",new Map)}play(e,t=1,i=1){let a=Nt(t,0,1)*this.master;if(a<=gp)return;let r=this.assets.audio("sound_effect",e);r&&(r.loop=!1,r.playbackRate=i,r.setVolume(a),r.start())}static falloff(e,t){let i=Nt(1-e/t,0,1);return i*i}loop(e,t,i,a=1){let r=this.loops.get(e);r||(r={bus:t,volume:0,target:0,playing:!1,touched:!1,rate:1},this.loops.set(e,r)),r.target=Nt(i,0,1),r.rate=a,r.touched=!0}update(e){let t=Jt(3.2,e),i=this.master<=.001;for(let[a,r]of this.loops){(!r.touched||i)&&(r.target=0),r.touched=!1,r.volume+=(r.target-r.volume)*t;let s=this.assets.audio(r.bus,a);s&&(r.volume>gp&&!r.playing?(s.loop=!0,s.setVolume(r.volume*this.master),s.start(),r.playing=!0):r.playing&&r.volume<=gp&&r.target===0&&(s.stop(),r.playing=!1,r.volume=0),r.playing&&(s.setVolume(r.volume*this.master),s.playbackRate!==r.rate&&(s.playbackRate=r.rate)))}}silence(){for(let[e,t]of this.loops)t.playing&&this.assets.audio(t.bus,e)?.stop(),t.playing=!1,t.volume=0,t.target=0,t.touched=!1}}});var Ws,Dv=Ve(()=>{Ws=class{constructor(e){E(this,"s");this.s=e>>>0}next(){this.s=this.s+1831565813>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){let i=Math.floor(this.next()*(t+1)),a=e[t];e[t]=e[i],e[i]=a}return e}}});function Fv(){return{uTime:{value:0},uLightMap:{value:null},uLmScale:{value:new rt(1,1)},uLightA:{value:new qe(1,1,1)},uLightB:{value:new qe(1,0,0)},uAmbient:{value:new qe(.02,.02,.02)},uFogColor:{value:new qe(0,0,0)},uFogDensity:{value:.03},uFlick:{value:new N(1,1,1)},uExposure:{value:1},uFlash:{value:new kt(0,.9,.97,22)},uFlashColor:{value:new qe(1,.95,.82)},uFlashAim:{value:new rt(0,0)},uGrade:{value:new qe(1,1,1)},uFx:{value:new N(.035,1,0)},uGlitch:{value:new rt(0,0)}}}function Xs(n,e,t=[1,1,1],i=0){return new Ht({uniforms:{...n,map:{value:e},uTint:{value:new qe(t[0],t[1],t[2])},uEmissive:{value:i}},vertexShader:zv,fragmentShader:fA})}function Uv(n,e){return new Ht({uniforms:{...n,map:{value:e}},vertexShader:zv,fragmentShader:hA,side:$n})}function Nv(n,e){return new Ht({uniforms:{...n,map:{value:e}},vertexShader:pA,fragmentShader:mA})}function Ov(n){return new Ht({uniforms:{...n,uPixelScale:{value:600}},vertexShader:gA,fragmentShader:xA,blending:qu,depthWrite:!1,transparent:!0})}function gc(n,e,t,i){return new Ht({uniforms:{...n,map:{value:e},uSize:{value:new rt(t,i)},uLight:{value:new qe(1,1,1)},uEmissive:{value:0},uOpacity:{value:1},uFlip:{value:0}},vertexShader:vA,fragmentShader:yA,side:$n})}function Bv(n){return new Ht({uniforms:{...n},vertexShader:_A,fragmentShader:SA,transparent:!0,depthWrite:!1})}function Hv(n){return new Ht({uniforms:{uTime:n.uTime,uOpacity:{value:0}},vertexShader:wA,fragmentShader:MA,transparent:!0,depthWrite:!1})}function Vv(n,e){return new Ht({uniforms:{...n,uOpacity:{value:0},uSeed:{value:e}},vertexShader:bA,fragmentShader:LA,transparent:!0,depthWrite:!1,side:$n})}function Gv(){return new Ns({color:0})}var qs,zv,fA,hA,pA,mA,gA,xA,vA,yA,_A,SA,wA,MA,bA,LA,nl=Ve(()=>{Ya();qs=`
uniform float uTime;
uniform sampler2D uLightMap;
uniform vec3 uLightA;
uniform vec3 uLightB;
uniform vec3 uAmbient;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uFlick;
uniform float uExposure;
uniform vec4 uFlash;
uniform vec3 uFlashColor;
uniform vec2 uFlashAim;
uniform vec3 uGrade;
uniform vec3 uFx;
uniform vec2 uGlitch;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 bakedLight(vec4 lm) {
  return uAmbient
    + uLightA * (lm.r * 2.0 + lm.g * 2.0 * uFlick.x) * uFlick.z
    + uLightB * (lm.a * 2.0 * uFlick.y);
}

// Hand-held torch: a cone around the view direction, computed entirely in view space.
vec3 flashlight(vec3 viewPos, vec3 viewNormal) {
  float dist = length(viewPos);
  vec3 dir = viewPos / max(dist, 0.001);
  vec3 aim = normalize(vec3(uFlashAim, -1.0));
  float cone = smoothstep(uFlash.y, uFlash.z, dot(dir, aim));
  float hot = smoothstep(uFlash.z, 1.0, dot(dir, aim));
  // A faint spill outside the beam: enough to read the walls beside you, not enough to light a room.
  float spill = smoothstep(0.3, uFlash.y, dot(dir, aim)) * 0.07;
  float att = clamp(1.0 - dist / uFlash.w, 0.0, 1.0);
  att = att * att / (1.0 + dist * dist * 0.035);
  float facing = clamp(dot(viewNormal, -dir), 0.0, 1.0) * 0.75 + 0.25;
  return uFlashColor * (uFlash.x * (spill + cone * 0.75 + hot * 0.6) * att * facing);
}

vec3 finish(vec3 lit, float dist) {
  float f = dist * uFogDensity;
  float fog = 1.0 - exp(-f * f);
  vec3 col = mix(lit, uFogColor, fog);
  col = vec3(1.0) - exp(-col * uExposure);
  col = pow(col, vec3(0.4545));
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, uFx.y) * uGrade;
  col.r += uFx.z * (0.25 + 0.5 * luma);
  col += (hash12(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * uFx.x;
  if (uGlitch.x > 0.001) {
    // The tape loses tracking: colour drains away, the picture is crushed, and a few bands of it turn to snow.
    float band = step(0.8, hash12(vec2(floor(gl_FragCoord.y / 18.0), uGlitch.y)));
    float snow = hash12(gl_FragCoord.xy * 0.5 + uGlitch.y);
    col = mix(col, vec3(luma), uGlitch.x);
    col = mix(col, smoothstep(0.12, 0.7, col), uGlitch.x * 0.8);
    col = mix(col, vec3(snow * 0.85 + 0.1), band * uGlitch.x * 0.75);
    col *= 1.0 + uGlitch.x * 0.25 * sin(gl_FragCoord.y * 1.3 + uTime * 50.0);
  }
  return col;
}
`,zv=`
attribute vec2 aWall;
uniform vec2 uLmScale;
varying vec2 vUv;
varying vec2 vLm;
varying vec3 vView;
varying vec3 vNormal;
varying vec2 vWall;
void main() {
  vUv = uv;
  vWall = aWall;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 wn = normalize(mat3(modelMatrix) * normal);
  // Nudge the lookup off the surface so walls read the light of the room they face.
  vLm = (wp.xz + wn.xz * 0.27) * uLmScale;
  vec4 mv = viewMatrix * wp;
  vView = mv.xyz;
  vNormal = mat3(viewMatrix) * wn;
  gl_Position = projectionMatrix * mv;
}
`,fA=`
${qs}
uniform sampler2D map;
uniform vec3 uTint;
uniform float uEmissive;
varying vec2 vUv;
varying vec2 vLm;
varying vec3 vView;
varying vec3 vNormal;
varying vec2 vWall;
void main() {
  vec4 tex = texture2D(map, vUv);
  vec4 lm = texture2D(uLightMap, vLm);
  float ao = mix(0.5, 1.0, lm.b);
  if (vWall.y > 0.0) {
    // Contact shadow where walls meet the floor and the ceiling.
    ao *= mix(0.62, 1.0, smoothstep(0.0, 0.5, vWall.x)) * mix(0.72, 1.0, smoothstep(0.0, 0.4, vWall.y - vWall.x));
  }
  vec3 light = bakedLight(lm) * ao + flashlight(vView, normalize(vNormal));
  vec3 albedo = tex.rgb * uTint;
  vec3 lit = albedo * light + albedo * uEmissive;
  gl_FragColor = vec4(finish(lit, length(vView)), 1.0);
}
`;hA=`
${qs}
uniform sampler2D map;
varying vec2 vUv;
varying vec2 vLm;
varying vec3 vView;
varying vec3 vNormal;
void main() {
  vec4 tex = texture2D(map, vUv);
  if (tex.a < 0.5) discard;
  vec4 lm = texture2D(uLightMap, vLm);
  // Seen from either side, so the torch always catches the face turned towards it.
  vec3 n = normalize(vNormal);
  if (dot(n, vView) > 0.0) n = -n;
  vec3 light = bakedLight(lm) + flashlight(vView, n);
  gl_FragColor = vec4(finish(tex.rgb * light, length(vView)), 1.0);
}
`;pA=`
attribute float aChan;
uniform vec3 uFlick;
varying vec2 vUv;
varying vec3 vView;
varying float vGlow;
varying float vAlt;
void main() {
  vUv = uv;
  // aChan: 0 steady, 1 flicker, 2 alternate, negative = dead tube.
  float g = aChan < -0.5 ? 0.0 : (aChan < 0.5 ? uFlick.z : (aChan < 1.5 ? uFlick.x * uFlick.z : uFlick.y));
  vGlow = g;
  vAlt = step(1.5, aChan);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,mA=`
${qs}
uniform sampler2D map;
varying vec2 vUv;
varying vec3 vView;
varying float vGlow;
varying float vAlt;
void main() {
  vec3 tex = texture2D(map, vUv).rgb;
  vec3 lit = tex * (uAmbient * 2.0 + mix(uLightA, uLightB, vAlt) * vGlow * 3.2);
  gl_FragColor = vec4(finish(lit, length(vView)), 1.0);
}
`;gA=`
attribute float aChan;
attribute float aSize;
uniform vec3 uFlick;
uniform float uPixelScale;
varying float vGlow;
varying float vDist;
varying float vAlt;
void main() {
  float g = aChan < -0.5 ? 0.0 : (aChan < 0.5 ? uFlick.z : (aChan < 1.5 ? uFlick.x * uFlick.z : uFlick.y));
  vGlow = g;
  vAlt = step(1.5, aChan);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vDist = length(mv.xyz);
  gl_PointSize = min(aSize * uPixelScale / max(-mv.z, 0.5), 420.0);
  gl_Position = projectionMatrix * mv;
}
`,xA=`
uniform vec3 uLightA;
uniform vec3 uLightB;
uniform float uFogDensity;
varying float vGlow;
varying float vDist;
varying float vAlt;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float r = length(p) * 2.0;
  float a = pow(max(0.0, 1.0 - r), 2.4);
  float f = vDist * uFogDensity;
  gl_FragColor = vec4(mix(uLightA, uLightB, vAlt) * (a * vGlow * 0.5 * exp(-f * f * 0.5)), 1.0);
}
`;vA=`
uniform vec2 uSize;
varying vec2 vUv;
varying vec3 vView;
void main() {
  vUv = uv;
  vec3 center = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 wp = center + camRight * (position.x * uSize.x) + vec3(0.0, position.y * uSize.y, 0.0);
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,yA=`
${qs}
uniform sampler2D map;
uniform vec3 uLight;
uniform float uEmissive;
uniform float uOpacity;
uniform float uFlip;
varying vec2 vUv;
varying vec3 vView;
void main() {
  vec2 uv = vec2(mix(vUv.x, 1.0 - vUv.x, uFlip), vUv.y);
  vec4 tex = texture2D(map, uv);
  // Screen-door fade: no blending, so sprites never need depth sorting.
  if (tex.a * uOpacity <= 0.12 + 0.76 * hash12(gl_FragCoord.xy) * step(uOpacity, 0.995)) discard;
  if (tex.a < 0.35) discard;
  vec3 light = uLight + flashlight(vView, vec3(0.0, 0.0, 1.0));
  vec3 lit = tex.rgb * light + tex.rgb * uEmissive;
  // Self-lit sprites (the Smiler) must punch through fog, otherwise darkness hides them completely.
  float dist = length(vView) * (1.0 - clamp(uEmissive, 0.0, 0.85));
  gl_FragColor = vec4(finish(lit, dist), 1.0);
}
`;_A=`
uniform vec2 uLmScale;
varying vec2 vLm;
varying vec3 vView;
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vLm = wp.xz * uLmScale;
  vec4 mv = viewMatrix * wp;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,SA=`
${qs}
varying vec2 vLm;
varying vec3 vView;
varying vec3 vWorld;
void main() {
  vec4 lm = texture2D(uLightMap, vLm);
  float t = uTime * 0.6;
  float w = sin(vWorld.x * 2.1 + t) * sin(vWorld.z * 1.7 - t * 1.3) + 0.5 * sin((vWorld.x + vWorld.z) * 4.3 + t * 2.1);
  float dist = length(vView);
  float grazing = pow(1.0 - clamp(abs(normalize(vView).y), 0.0, 1.0), 3.0);
  vec3 light = bakedLight(lm);
  vec3 deep = vec3(0.07, 0.36, 0.38);
  vec3 lit = deep * light * (1.0 + 0.25 * w) + light * grazing * 0.4 + light * smoothstep(1.2, 1.5, w) * 0.25;
  gl_FragColor = vec4(finish(lit, dist), mix(0.55, 0.9, grazing));
}
`;wA=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,MA=`
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  // A blunt head (p.y > 0) and a long tail that sways, with soft edges: a shape seen through moving water.
  float sway = sin(uTime * 3.2 + p.y * 3.0) * 0.16 * (0.5 - p.y * 0.5);
  float body = length(vec2((p.x + sway) * (1.55 + 0.9 * max(0.0, -p.y)), p.y * (p.y > 0.0 ? 1.3 : 1.0)));
  float a = smoothstep(1.0, 0.3, body) * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.0, 0.01, 0.016, a);
}
`;bA=`
uniform vec2 uLmScale;
varying vec2 vUv;
varying vec2 vLm;
varying vec3 vView;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vLm = wp.xz * uLmScale;
  vec4 mv = viewMatrix * wp;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,LA=`
${qs}
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;
varying vec2 vLm;
varying vec3 vView;

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  // The jet comes out of the pipes overhead and rolls down: noise scrolls downwards, two octaves.
  vec2 q = vec2(vUv.x * 3.0 + uSeed, vUv.y * 2.4 + uTime * 1.9);
  float n = vnoise(q) * 0.65 + vnoise(q * 2.3 + 4.0) * 0.35;
  float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x) * smoothstep(1.0, 0.86, vUv.y);
  float a = smoothstep(0.22, 0.75, n) * edge * uOpacity;
  if (a < 0.02) discard;
  vec4 lm = texture2D(uLightMap, vLm);
  // Steam catches whatever light there is, and always a little of its own so it reads in a black tunnel.
  vec3 light = bakedLight(lm) + flashlight(vView, vec3(0.0, 0.0, 1.0)) + vec3(0.035);
  gl_FragColor = vec4(finish(vec3(0.82, 0.84, 0.86) * light, length(vView) * 0.5), a * 0.9);
}
`});function xp(n,e,t,i,a,r){let s=i-e,o=a-t,l=Math.hypot(s,o);if(l<.01)return!0;let u=-o/l*r,c=s/l*r;return n.walkLine(e,t,i,a)&&n.walkLine(e+u,t+c,i+u,a+c)&&n.walkLine(e-u,t-c,i-u,a-c)}var CA,il,hi,$a=Ve(()=>{Ya();Gs();nl();bt();CA=new ki(1,1).translate(0,.5,0);il=class{constructor(e,t){E(this,"x");E(this,"z");E(this,"y",0);E(this,"yaw",0);E(this,"alive",!0);E(this,"threat",0);this.x=e,this.z=t}get present(){return!0}release(e){return!1}travel(e,t,i,a,r,s){let o=t.zone.map,l=i,u=a,c=Math.hypot(i-this.x,a-this.z);if(c>.6&&s&&!xp(o,this.x,this.z,i,a,.3)){let g=Math.floor(this.x/2),y=Math.floor(this.z/2),m=o.inb(g,y)?s[o.idx(g,y)]:-1,p=m<0?1e9:m;for(let x=0;x<4;x++){let v=g+Ue[x],S=y+Re[x];if(!o.isWalkable(v,S))continue;let C=s[o.idx(v,S)];C>=0&&C<p&&(p=C,l=(v+.5)*2,u=(S+.5)*2)}if(l!==i||u!==a){let x=(g+.5)*2,v=(y+.5)*2;(Math.abs(l-x)>.1&&Math.abs(this.z-v)>.35||Math.abs(u-v)>.1&&Math.abs(this.x-x)>.35)&&(l=x,u=v)}}let f=l-this.x,d=u-this.z,h=Math.hypot(f,d);if(h>.02){let g=Math.min(h,r*e);this.x+=f/h*g,this.z+=d/h*g,this.yaw=Math.atan2(-f,-d)}return c}facingPlayer(e,t){let i=e.player,a=Math.atan2(-(i.x-this.x),-(i.z-this.z));return Math.abs(Fi(a-this.yaw))<t}dispose(){this.mesh.removeFromParent()}},hi=class extends il{constructor(t,i,a,r,s,o){super(s,o);E(this,"mesh");E(this,"mat");E(this,"profile",!1);E(this,"lastX");E(this,"lastZ");this.lastX=s,this.lastZ=o,this.mat=gc(t.shared,t.bank.get(i,!1),a,r),this.mesh=new At(CA,this.mat),this.mesh.frustumCulled=!1}set opacity(t){this.mat.uniforms.uOpacity.value=t,this.mesh.visible=t>.02}set emissive(t){this.mat.uniforms.uEmissive.value=t}sync(t,i=0){let a=t.zone.map;this.y=a.floorAt(this.x,this.z),this.mesh.position.set(this.x,this.y+i,this.z);let r=t.lightAt(this.x,this.z),s=t.zone.def.lightColor,o=t.zone.def.ambient;if(this.mat.uniforms.uLight.value.setRGB(o[0]*2+s[0]*r,o[1]*2+s[1]*r,o[2]*2+s[2]*r),this.profile){let l=(this.x-this.lastX)*Math.cos(t.player.yaw)-(this.z-this.lastZ)*Math.sin(t.player.yaw);Math.abs(l)>1e-4&&(this.mat.uniforms.uFlip.value=l>0?1:0)}this.lastX=this.x,this.lastZ=this.z}dispose(){super.dispose(),this.mat.dispose()}}});var xc,Wv=Ve(()=>{fs();fi();$a();xc=class extends hi{constructor(t,i,a,r,s={}){let o=oi[i];super(t,o.image??"ent_smiler",o.width,o.height,a,r);E(this,"face",i);E(this,"life");E(this,"seenLeft");E(this,"near");E(this,"sting");E(this,"lift");E(this,"noticed",!1);this.life=s.ttl??12,this.seenLeft=s.seen??.6,this.near=s.near??2,this.sting=s.sting!==!1,this.lift=o.lift,this.emissive=s.glow??o.emissive}get present(){return!1}update(t,i){let a=i.player,r=Math.hypot(a.x-this.x,a.z-this.z);if(this.life-=t,!this.noticed&&r<40&&i.playerSees(this.x,this.z,.7)&&(this.noticed=!0,this.sting&&(i.audio.play(oi[this.face].voice,.45+.55*nt.falloff(r,26)),i.haptic("warning"),i.jolt(.35))),this.noticed&&(this.seenLeft-=t),this.life<=0||this.seenLeft<=0||r<this.near){this.alive=!1;return}this.sync(i,this.lift)}}});var vp,vc,qv=Ve(()=>{Ta();Gs();bt();vp=5,vc=class{constructor(){E(this,"x",0);E(this,"y",0);E(this,"z",0);E(this,"vx",0);E(this,"vz",0);E(this,"vy",0);E(this,"yaw",0);E(this,"pitch",0);E(this,"sprinting",!1);E(this,"exhausted",!1);E(this,"inWater",!1);E(this,"noise",0);E(this,"speed",0);E(this,"stamina",100);E(this,"sanity",100);E(this,"battery",100);E(this,"flashlight",!1);E(this,"batteries",1);E(this,"hp",ce.maxHp);E(this,"knockX",0);E(this,"knockZ",0);E(this,"keyItems",new Set);E(this,"stride",0);E(this,"eye",ce.eyeHeight);E(this,"stepped",!1);E(this,"speedMul",1)}place(e,t,i,a){this.x=e,this.z=t,this.y=a.map.floorAt(e,t),this.yaw=i,this.pitch=0,this.vx=this.vz=this.vy=0,this.knockX=this.knockZ=0}push(e,t,i){let a=Math.hypot(e,t);a<1e-4||(this.knockX=e/a*i*vp,this.knockZ=t/a*i*vp)}forwardX(){return-Math.sin(this.yaw)}forwardZ(){return-Math.cos(this.yaw)}update(e,t,i,a){let r=i.map,o=Math.min(1,Math.hypot(t.x,t.y))>.08;this.stamina<=0?this.exhausted=!0:this.stamina>=ce.staminaRecover&&(this.exhausted=!1),this.sprinting=t.sprint&&o&&t.y>.2&&!this.exhausted;let l=r.idx(Nt(Math.floor(this.x/2),0,r.w-1),Nt(Math.floor(this.z/2),0,r.h-1));this.inWater=(r.flags[l]&Ei)!==0&&this.y<r.waterY-.15;let u=this.sprinting?ce.sprintSpeed:ce.walkSpeed;this.inWater&&(u*=ce.waterSlow),u*=this.speedMul;let c=this.forwardX(),f=this.forwardZ(),d=-f,h=c,g=(d*t.x+c*t.y)*u,y=(h*t.x+f*t.y)*u,m=Jt(o?11:14,e);this.vx+=(g-this.vx)*m,this.vz+=(y-this.vz)*m;let p=this.x,x=this.z;this.x+=(this.vx+this.knockX)*e,this.z+=(this.vz+this.knockZ)*e;let v=Math.exp(-vp*e);this.knockX*=v,this.knockZ*=v,this.resolve(i);let S=this.x-p,C=this.z-x,I=Math.hypot(S,C);this.speed=e>0?I/e:0;let L=r.floorAt(this.x,this.z);L>=this.y-.06?(this.y+=(L-this.y)*Jt(16,e),Math.abs(L-this.y)<.01&&(this.y=L),this.vy=0):(this.vy-=ce.gravity*e,this.y=Math.max(L,this.y+this.vy*e)),this.sprinting?this.stamina=Math.max(0,this.stamina-ce.staminaDrain*e):this.stamina=Math.min(100,this.stamina+ce.staminaRegen*a*(o?.7:1)*e);let A=this.stride;this.stride+=I*(this.sprinting?.82:1.05),this.stepped=this.speed>.6&&Math.floor(A/Math.PI)!==Math.floor(this.stride/Math.PI),this.noise=this.speed<.5?0:this.sprinting?2:1}resolve(e){let t=e.map,i=ce.radius;for(let a=0;a<3;a++){let r=!1,s=Math.floor((this.x-i)/2),o=Math.floor((this.x+i)/2),l=Math.floor((this.z-i)/2),u=Math.floor((this.z+i)/2);for(let c=l;c<=u;c++)for(let f=s;f<=o;f++)this.blocks(e,f,c)&&this.pushOut(f*2,c*2,(f+1)*2,(c+1)*2)&&(r=!0);for(let c of e.colliders)c.active&&this.pushOut(c.x0,c.z0,c.x1,c.z1)&&(r=!0);if(!r)break}}blocks(e,t,i){let a=e.map;return a.isSolid(t,i)?!0:a.floorY[a.idx(t,i)]-this.y>ce.stepHeight}pushOut(e,t,i,a){let r=ce.radius,s=Nt(this.x,e,i),o=Nt(this.z,t,a),l=this.x-s,u=this.z-o,c=l*l+u*u;if(c>=r*r)return!1;if(c>1e-9){let f=Math.sqrt(c),d=(r-f)/f;this.x+=l*d,this.z+=u*d}else{let f=this.x-e,d=i-this.x,h=this.z-t,g=a-this.z,y=Math.min(f,d,h,g);l=u=0,y===f?this.x=e-r:y===d?this.x=i+r:y===h?this.z=t-r:this.z=a+r}return!0}}});function Xv(n){return!!n&&n.complete&&n.naturalWidth>1&&n.naturalHeight>1}function IA(n){let e=document.createElement("canvas");e.width=4,e.height=4;let t=e.getContext("2d");return t&&(t.fillStyle=n,t.fillRect(0,0,4,4)),e}var yc,Zv=Ve(()=>{Ya();yc=class{constructor(e,t){E(this,"source",e);E(this,"maxAnisotropy",t);E(this,"cache",new Map);E(this,"labels",new Map);E(this,"lastUse",new Map);E(this,"generation",0);E(this,"pending",[]);E(this,"pollTimer",0)}get(e,t){let i=`${e}|${t?"t":"c"}`,a=this.cache.get(i);if(a)return this.lastUse.set(a,this.generation),a;let r=this.source(e),s=Xv(r),o=new gn(s?r:IA("#6b6b66"));return o.colorSpace=mn,o.wrapS=o.wrapT=t?jo:ca,o.anisotropy=t?Math.min(4,this.maxAnisotropy):1,o.needsUpdate=!0,this.cache.set(i,o),this.lastUse.set(o,this.generation),s||this.pending.push({id:e,texture:o}),o}nextGeneration(){this.generation++;for(let[e,t]of this.lastUse)t<this.generation-1&&e.dispose()}update(e){this.pending.length!==0&&(this.pollTimer-=e,!(this.pollTimer>0)&&(this.pollTimer=.5,this.pending=this.pending.filter(({id:t,texture:i})=>{let a=this.source(t);return Xv(a)?(i.dispose(),i.image=a,i.needsUpdate=!0,!1):!0})))}label(e,t={}){let i=JSON.stringify([e,t]),a=this.labels.get(i);if(a)return a;let r=t.width??512,s=t.height??160,o=document.createElement("canvas");o.width=r,o.height=s;let l=o.getContext("2d");if(l){l.fillStyle=t.background??"#0d0d0b",l.fillRect(0,0,r,s),l.strokeStyle=t.color??"#e8dfb0",l.lineWidth=6,l.strokeRect(7,7,r-14,s-14),l.fillStyle=t.color??"#e8dfb0",l.textAlign="center",l.textBaseline="middle";let c=t.font??'"Courier New", "PingFang SC", "Noto Sans SC", monospace',f=t.sub?s*.42:s*.56;l.font=`bold ${f}px ${c}`;let d=r-48,h=l.measureText(e).width;if(h>d&&(f*=d/h,l.font=`bold ${f}px ${c}`),l.fillText(e,r/2,t.sub?s*.38:s*.53),t.sub){let g=s*.24;l.font=`bold ${g}px ${c}`;let y=l.measureText(t.sub).width;y>d&&(g*=d/y,l.font=`bold ${g}px ${c}`),l.fillText(t.sub,r/2,s*.76)}}let u=new Qo(o);return u.colorSpace=mn,u.anisotropy=Math.min(4,this.maxAnisotropy),this.labels.set(i,u),u}bars(){let e="bars",t=this.labels.get(e);if(t)return t;let i=document.createElement("canvas");i.width=256,i.height=256;let a=i.getContext("2d");if(a){a.clearRect(0,0,256,256);for(let s=0;s<8;s++){let o=8+s*34,l=a.createLinearGradient(o,0,o+12,0);l.addColorStop(0,"#1d1b18"),l.addColorStop(.45,"#7a756a"),l.addColorStop(1,"#141310"),a.fillStyle=l,a.fillRect(o,0,12,256)}a.fillStyle="#35322c";for(let s of[10,118,232])a.fillRect(0,s,256,14);a.globalCompositeOperation="source-atop",a.fillStyle="rgba(92, 44, 20, 0.5)";for(let s=0;s<40;s++)a.fillRect(s*97%256,s*53%256,6+s%5*3,10+s%7*4);a.globalCompositeOperation="source-over"}let r=new Qo(i);return r.colorSpace=mn,this.labels.set(e,r),r}dispose(){for(let e of this.cache.values())e.dispose();for(let e of this.labels.values())e.dispose();this.cache.clear(),this.labels.clear(),this.lastUse.clear(),this.pending=[]}}});var Ka,EA,_c,Yv=Ve(()=>{bt();Ka=2/4,EA=2,_c=class{constructor(e){E(this,"map",e);E(this,"tw");E(this,"th");E(this,"data");E(this,"steady");E(this,"flicker");E(this,"alt");E(this,"ao");E(this,"open");this.tw=e.w*4,this.th=e.h*4;let t=this.tw*this.th;this.data=new Uint8Array(t*4),this.steady=new Float32Array(t),this.flicker=new Float32Array(t),this.alt=new Float32Array(t),this.ao=new Float32Array(t),this.open=new Uint8Array(t);for(let i=0;i<this.th;i++)for(let a=0;a<this.tw;a++){let r=Math.floor(i/4)*e.w+Math.floor(a/4);this.open[i*this.tw+a]=e.solid[r]===0&&(e.flags[r]&ri)===0?1:0}this.bakeOcclusion(),this.bake()}bake(){let{map:e,tw:t,th:i,steady:a,flicker:r,alt:s,open:o}=this;a.fill(0),r.fill(0),s.fill(0);for(let l of e.lights){if(!l.on||l.power<=0)continue;let u=l.chan===0?a:l.chan===1?r:s,c=l.radius,f=c*c,d=Math.max(0,Math.floor((l.x-c)/Ka)),h=Math.min(t-1,Math.ceil((l.x+c)/Ka)),g=Math.max(0,Math.floor((l.z-c)/Ka)),y=Math.min(i-1,Math.ceil((l.z+c)/Ka)),m=Math.floor(l.x/2),p=Math.floor(l.z/2);for(let x=g;x<=y;x++){let v=(x+.5)*Ka,S=v-l.z;for(let C=d;C<=h;C++){let I=x*t+C;if(o[I]===0)continue;let L=(C+.5)*Ka,A=L-l.x,F=A*A+S*S;if(F>=f)continue;let _=Math.floor(C/4),M=Math.floor(x/4);if((_!==m||M!==p)&&!e.lineOfSight(l.x,l.z,L,v))continue;let H=Math.max(.4,l.y-e.floorY[M*e.w+_]-1.1),B=1-F/f;u[I]+=l.power*B*B/(1+(F+H*H)*.085)}}}this.bounce(a),this.bounce(r),this.bounce(s),this.encode()}bounce(e){let{tw:t,th:i,open:a}=this,r=new Float32Array(e.length),s=3;for(let o=0;o<2;o++)for(let l=0;l<i;l++)for(let u=0;u<t;u++){let c=l*t+u;if(a[c]===0)continue;let f=0,d=0;for(let h=-s;h<=s;h++){let g=o===0?u+h:u,y=o===0?l:l+h;if(g<0||y<0||g>=t||y>=i)continue;let m=y*t+g;a[m]!==0&&(f+=o===0?e[m]:r[m],d++)}o===0?r[c]=f/d:e[c]=e[c]*.78+f/d*.34}}bakeOcclusion(){let{tw:e,th:t,open:i,ao:a}=this;for(let r=0;r<t;r++)for(let s=0;s<e;s++){let o=r*e+s;if(i[o]===0)continue;let l=0;for(let u=-2;u<=2;u++)for(let c=-2;c<=2;c++){let f=s+c,d=r+u;(f<0||d<0||f>=e||d>=t||i[d*e+f]===0)&&(l+=Math.abs(c)<=1&&Math.abs(u)<=1?2:1)}a[o]=1-Math.min(1,l/22)}}encode(){let{tw:e,th:t,open:i,steady:a,flicker:r,alt:s,ao:o,data:l}=this,u=255/EA;for(let c=0;c<t;c++)for(let f=0;f<e;f++){let d=c*e+f,h=a[d],g=r[d],y=s[d],m=o[d];if(i[d]===0){let x=0;h=g=y=m=0;for(let v=-1;v<=1;v++)for(let S=-1;S<=1;S++){let C=f+S,I=c+v;if(C<0||I<0||C>=e||I>=t)continue;let L=I*e+C;i[L]!==0&&(h+=a[L],g+=r[L],y+=s[L],m+=o[L],x++)}x>0&&(h/=x,g/=x,y/=x,m/=x)}let p=d*4;l[p]=Math.min(255,h*u),l[p+1]=Math.min(255,g*u),l[p+2]=Math.min(255,m*255),l[p+3]=Math.min(255,y*u)}}sample(e,t){let i=Math.floor(e/Ka),a=Math.floor(t/Ka);if(i<0||a<0||i>=this.tw||a>=this.th)return 0;let r=a*this.tw+i;return this.steady[r]+this.flicker[r]+this.alt[r]}}});function Kv(n,e){let t=new Map,i=(l,u,c)=>{let f=`${Math.floor(l/$v)}:${Math.floor(u/$v)}:${c}`,d=t.get(f);return d||(d={mat:c,b:new wc},t.set(f,d)),d.b},a=l=>l===Pa?1:e[l]?.scale??2,r=new wc;for(let l=0;l<n.h;l++)for(let u=0;u<n.w;u++){let c=n.idx(u,l);if(n.solid[c])continue;let f=(n.flags[c]&ri)!==0,d=u*2,h=d+2,g=l*2,y=g+2,m=n.floorY[c],p=n.ceilY[c],x=p-m,v=f?Pa:n.floorMat[c],S=a(v);if(i(u,l,v).quad([d,m,g,d,m,y,h,m,y,h,m,g],[0,1,0],[d/S,g/S,d/S,y/S,h/S,y/S,h/S,g/S],Sc),(n.flags[c]&Hx)===0){let C=f?Pa:n.ceilMat[c];S=a(C),i(u,l,C).quad([d,p,g,d,p,y,h,p,y,h,p,g],[0,-1,0],[d/S,g/S,d/S,y/S,h/S,y/S,h/S,g/S],Sc)}if((n.flags[c]&Ei)!==0){let C=n.waterY;r.quad([d,C,g,d,C,y,h,C,y,h,C,g],[0,1,0],Sc,Sc)}for(let C=0;C<4;C++){let I=u+Ue[C],L=l+Re[C],A=[];if(n.isSolid(I,L)){let F=f?Pa:n.inb(I,L)?n.wallMat[n.idx(I,L)]:0;A.push([m,p,F])}else{let F=n.idx(I,L),_=(n.flags[F]&ri)!==0,M=f||_?Pa:n.wallMat[F];n.floorY[F]>m+yp&&A.push([m,Math.min(n.floorY[F],p),M]),n.ceilY[F]<p-yp&&A.push([Math.max(n.ceilY[F],m),p,M])}for(let[F,_,M]of A){if(_-F<yp)continue;let H=a(M),B,G,J;C===0?(B=[d,F,g,h,F,g,h,_,g,d,_,g],G=d,J=h):C===2?(B=[d,F,y,h,F,y,h,_,y,d,_,y],G=d,J=h):C===1?(B=[h,F,g,h,F,y,h,_,y,h,_,g],G=g,J=y):(B=[d,F,g,d,F,y,d,_,y,d,_,g],G=g,J=y),i(u,l,M).quad(B,[-Ue[C],0,-Re[C]],[G/H,F/H,J/H,F/H,J/H,_/H,G/H,_/H],[F-m,x,F-m,x,_-m,x,_-m,x])}}}let s=[];for(let{mat:l,b:u}of t.values())u.empty||s.push({mat:l,geometry:u.build()});let o=n.lights.filter(l=>l.fixture!=="none");return{chunks:s,fixtures:o.length>0?TA(o):null,glow:o.length>0?AA(o):null,water:r.empty?null:r.build()}}function Mc(n){return n.on?n.chan:-1}function TA(n){let e=[],t=[],i=[],a=[];n.forEach((s,o)=>{let l=s.fixture==="panel"?.62:.14,u=s.fixture==="panel"?.31:.14,c=s.fixture==="panel"?s.y+.04:s.y-.22,f=Mc(s);e.push(s.x-l,c,s.z-u,s.x+l,c,s.z-u,s.x+l,c,s.z+u,s.x-l,c,s.z+u),t.push(0,0,1,0,1,1,0,1),i.push(f,f,f,f);let d=o*4;a.push(d,d+1,d+2,d,d+2,d+3)});let r=new di;return r.setAttribute("position",new Zt(e,3)),r.setAttribute("uv",new Zt(t,2)),r.setAttribute("aChan",new Zt(i,1)),r.setIndex(a),r}function AA(n){let e=[],t=[],i=[];for(let r of n)e.push(r.x,r.fixture==="panel"?r.y-.06:r.y-.3,r.z),t.push(Mc(r)),i.push(r.fixture==="panel"?2.6:1.5);let a=new di;return a.setAttribute("position",new Zt(e,3)),a.setAttribute("aChan",new Zt(t,1)),a.setAttribute("aSize",new Zt(i,1)),a}function jv(n,e,t){let i=n.lights.filter(a=>a.fixture!=="none");if(e){let a=e.getAttribute("aChan");i.forEach((r,s)=>{let o=Mc(r);for(let l=0;l<4;l++)a.setX(s*4+l,o)}),a.needsUpdate=!0}if(t){let a=t.getAttribute("aChan");i.forEach((r,s)=>a.setX(s,Mc(r))),a.needsUpdate=!0}}var $v,yp,wc,Sc,Jv=Ve(()=>{Ya();bt();$v=10,yp=.01,wc=class{constructor(){E(this,"pos",[]);E(this,"uv",[]);E(this,"nrm",[]);E(this,"wall",[]);E(this,"idx",[])}get empty(){return this.idx.length===0}quad(e,t,i,a){let r=this.pos.length/3;for(let h=0;h<4;h++)this.pos.push(e[h*3],e[h*3+1],e[h*3+2]),this.nrm.push(t[0],t[1],t[2]),this.uv.push(i[h*2],i[h*2+1]),this.wall.push(a[h*2],a[h*2+1]);let s=e[3]-e[0],o=e[4]-e[1],l=e[5]-e[2],u=e[6]-e[0],c=e[7]-e[1],f=e[8]-e[2];(o*f-l*c)*t[0]+(l*u-s*f)*t[1]+(s*c-o*u)*t[2]>=0?this.idx.push(r,r+1,r+2,r,r+2,r+3):this.idx.push(r,r+2,r+1,r,r+3,r+2)}build(){let e=new di;return e.setAttribute("position",new Zt(this.pos,3)),e.setAttribute("normal",new Zt(this.nrm,3)),e.setAttribute("uv",new Zt(this.uv,2)),e.setAttribute("aWall",new Zt(this.wall,2)),e.setIndex(this.idx),e.computeBoundingSphere(),e.computeBoundingBox(),e}},Sc=[0,0,0,0,0,0,0,0]});function Qv(n){return Math.atan2(-Ue[n],-Re[n])}var RA,_p,PA,al,ey=Ve(()=>{Ya();Mn();nl();Yv();Jv();bt();RA=new ki(1,1).translate(0,.5,0),_p=new ki(1,1),PA={battery:{tex:"item_battery",size:.4},keycard:{tex:"item_keycard",size:.44},key:{tex:"item_key",size:.46}};al=class{constructor(e,t,i,a,r){E(this,"def",e);E(this,"map",t);E(this,"shared",i);E(this,"bank",a);E(this,"save",r);E(this,"group",new ha);E(this,"bake");E(this,"objects",[]);E(this,"colliders",[]);E(this,"lightTex");E(this,"geometry");E(this,"materials",[]);E(this,"ownedGeometries",[]);E(this,"portalDoors",new Map);E(this,"steam",new Map);E(this,"time",0);this.bake=new _c(t),this.lightTex=new dc(this.bake.data,this.bake.tw,this.bake.th,Kn),this.lightTex.magFilter=Fn,this.lightTex.minFilter=Fn,this.lightTex.needsUpdate=!0,this.geometry=Kv(t,e.mats);let s=e.mats.map(l=>this.track(Xs(i,a.get(l.tex,!0),l.tint))),o=this.track(Gv());for(let l of this.geometry.chunks){let u=new At(l.geometry,l.mat===Pa?o:s[l.mat]??s[0]);u.matrixAutoUpdate=!1,this.group.add(u)}if(this.geometry.fixtures){let l=new At(this.geometry.fixtures,this.track(Nv(i,a.get("tex_light_panel",!1))));l.frustumCulled=!1,l.matrixAutoUpdate=!1,this.group.add(l)}if(this.geometry.glow){let l=new Bs(this.geometry.glow,this.track(Ov(i)));l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=5,this.group.add(l)}if(this.geometry.water){let l=new At(this.geometry.water,this.track(Bv(i)));l.matrixAutoUpdate=!1,l.renderOrder=4,this.group.add(l)}for(let l of t.portals)this.buildPortal(l);for(let l of t.objects)this.buildObject(l)}track(e){return this.materials.push(e),e}flatTexture(e){if(e.startsWith("label:")){let[t,i]=e.slice(6).split("|");return this.bank.label(t,{sub:i,width:768,height:240})}return this.bank.get(e,!1)}wallQuad(e,t,i,a,r,s,o,l,u=!1){let c=this.track(Xs(this.shared,o,[1,1,1],l)),f=new At(_p,c),d=this.map.cellCenter(e,t);return f.position.set(d.x+Ue[i]*(2/2-.03),s,d.z+Re[i]*(2/2-.03)),f.rotation.y=Qv(i),f.scale.set(u?-a:a,r,1),f.updateMatrix(),f.matrixAutoUpdate=!1,this.group.add(f),f}buildPortal(e){let t=e.cx-Ue[e.dir],i=e.cz-Re[e.dir],a=this.map.idx(t,i),r=this.map.ceilY[this.map.idx(e.cx,e.cz)],s=this.map.floorY[a],o=this.map.ceilY[a]-r;if(e.label&&o>.25){let l=Math.min(.6,o-.08),u=this.bank.label(e.label,{sub:e.labelSub,color:e.labelColor,width:512,height:176});this.wallQuad(t,i,e.dir,Math.min(1.75,l*2.9),l,r+o/2,u,.85)}if(e.doorTex){let l=this.bank.get(e.doorTex,!1),u=this.wallQuad(t,i,e.dir,2,r-s,s+(r-s)/2,l,.04),c=this.map.cellCenter(t,i),f=c.x+Ue[e.dir]*(2/2),d=c.z+Re[e.dir]*(2/2),h=Re[e.dir]!==0,g={x0:f-(h?2/2:.18),x1:f+(h?2/2:.18),z0:d-(h?.18:2/2),z1:d+(h?.18:2/2),active:!0};this.colliders.push(g);let y={id:`door_${e.id}`,kind:"door",def:null,x:f,y:s+1.1,z:d,mesh:u,sprite:null,collider:g,prompt:null,reach:2.2,active:!0,phase:0};this.objects.push(y),this.portalDoors.set(e.id,y),this.setPortalLocked(e.id,e.locked===!0)}}setPortalLocked(e,t){let i=this.map.portal(e);i.locked=t;let a=this.portalDoors.get(e);a&&(a.mesh.visible=t,a.active=t,a.collider&&(a.collider.active=t))}portalDoor(e){return this.portalDoors.get(e)}addSprite(e,t,i,a,r,s,o,l,u){let c=this.track(gc(this.shared,this.bank.get(a,!1),r,r));c.uniforms.uEmissive.value=u;let f=new At(RA,c);f.frustumCulled=!1;let d=this.map.floorAt(s,o)+l;f.position.set(s,d,o),this.group.add(f);let h={id:e,kind:t,def:i,x:s,y:d,z:o,mesh:f,sprite:c,collider:null,prompt:null,reach:1.9,active:!0,phase:(s*7.3+o*3.1)%6.28};return this.objects.push(h),this.relight(h),h}buildObject(e){if(e.type==="item"){if(this.save.taken.includes(e.id))return;let t=PA[e.item];this.addSprite(e.id,"item",e,t.tex,t.size,e.x,e.z,(e.y??0)+.18,.3)}else if(e.type==="note"){let t=this.addSprite(e.id,"note",e,"item_note",.42,e.x,e.z,.12,.3);t.prompt="Read note"}else if(e.type==="radio")this.addSprite(e.id,"radio",e,"prop_radio",.52,e.x,e.z,0,.12);else if(e.type==="box"){let t=new Nr(e.w,e.h,e.d);this.ownedGeometries.push(t);let i=this.track(Xs(this.shared,this.flatTexture(e.tex),[1,1,1],.05)),a=e.sideTex?this.track(Xs(this.shared,this.bank.get(e.sideTex,!0),[.8,.8,.8])):this.track(Xs(this.shared,this.flatTexture(e.tex),[.35,.35,.35])),r=[5,0,4,1][e.face],s=[a,a,a,a,a,a];s[r]=i;let o=new At(t,s),l=(e.y??0)+this.map.floorAt(e.x,e.z);o.position.set(e.x,l+e.h/2,e.z),o.updateMatrix(),o.matrixAutoUpdate=!1,this.group.add(o);let u=null;e.solid!==!1&&(u={x0:e.x-e.w/2,x1:e.x+e.w/2,z0:e.z-e.d/2,z1:e.z+e.d/2,active:!0},this.colliders.push(u)),this.objects.push({id:e.id,kind:"box",def:e,x:e.x+Ue[e.face]*(e.w/2),y:l+Math.min(1.2,e.h*.6),z:e.z+Re[e.face]*(e.d/2),mesh:o,sprite:null,collider:u,prompt:e.prompt??null,reach:2.5,active:!0,phase:0})}else if(e.type==="cage"){let t=this.map.cellCenter(e.cx,e.cz),i=this.map.idx(e.cx,e.cz),a=this.map.floorY[i],r=this.map.ceilY[i]-a,s=Ti("prop_cage")?this.bank.get("prop_cage",!1):this.bank.bars(),o=new At(_p,this.track(Uv(this.shared,s))),l=t.x+Ue[e.dir]*(2/2-.06),u=t.z+Re[e.dir]*(2/2-.06);o.position.set(l,a+r/2,u),o.rotation.y=Qv(e.dir),o.scale.set(2,r,1),o.updateMatrix(),o.matrixAutoUpdate=!1,this.group.add(o);let c=Re[e.dir]!==0,f={x0:l-(c?2/2:.12),x1:l+(c?2/2:.12),z0:u-(c?.12:2/2),z1:u+(c?.12:2/2),active:!0};this.colliders.push(f),this.objects.push({id:e.id,kind:"cage",def:e,x:l,y:a+1.2,z:u,mesh:o,sprite:null,collider:f,prompt:null,reach:2.6,active:!0,phase:0})}else if(e.type==="steam"){let t=this.map.cellCenter(e.cx,e.cz),i=this.map.idx(e.cx,e.cz),a=this.map.floorY[i],r=this.map.ceilY[i]-a,s=new ha,o=[];for(let f=0;f<3;f++){let d=this.track(Vv(this.shared,(e.cx*3.1+e.cz*1.7+f*5.3)%17));o.push(d);let h=new At(_p,d),g=(f-1)*.42;h.position.set(t.x+(e.alongX?g:0),a+r/2,t.z+(e.alongX?0:g)),h.rotation.y=e.alongX?Math.PI/2:0,h.scale.set(2,r,1),h.renderOrder=6,h.updateMatrix(),h.matrixAutoUpdate=!1,s.add(h)}s.visible=!1,this.group.add(s);let l=.3,u={x0:t.x-(e.alongX?l:2/2),x1:t.x+(e.alongX?l:2/2),z0:t.z-(e.alongX?2/2:l),z1:t.z+(e.alongX?2/2:l),active:!1};this.colliders.push(u);let c={id:e.id,kind:"steam",def:e,x:t.x,y:a+1.2,z:t.z,mesh:s,sprite:null,collider:u,prompt:null,reach:0,active:!0,phase:0};this.objects.push(c),this.steam.set(c,o)}else{let t=this.wallQuad(e.cx,e.cz,e.dir,e.w,e.h,this.map.floorY[this.map.idx(e.cx,e.cz)]+e.y,this.flatTexture(e.tex),e.emissive??.05,e.flipU);this.objects.push({id:e.id,kind:"quad",def:e,x:t.position.x,y:t.position.y,z:t.position.z,mesh:t,sprite:null,collider:null,prompt:e.prompt??null,reach:2.4,active:!0,phase:0})}}relight(e){if(!e.sprite)return;let t=this.bake.sample(e.x,e.z),i=this.def.lightColor,a=this.def.ambient;e.sprite.uniforms.uLight.value.setRGB(a[0]*2+i[0]*t,a[1]*2+i[1]*t,a[2]*2+i[2]*t)}object(e){return this.objects.find(t=>t.id===e)}setSteam(e,t){let i=this.steam.get(e);if(i){for(let a of i)a.uniforms.uOpacity.value=t;e.mesh.visible=t>.02,e.collider&&(e.collider.active=t>.5)}}removeObject(e){e.active=!1,e.mesh.visible=!1,e.collider&&(e.collider.active=!1)}restoreObject(e){e.active=!0,e.mesh.visible=!0,e.collider&&(e.collider.active=!0)}liftObject(e,t){if(e.def?.type!=="box")return;let i=(e.def.y??0)+this.map.floorAt(e.def.x,e.def.z)+e.def.h/2;e.mesh.position.y=i+t,e.mesh.visible=t>-e.def.h+.02,e.mesh.updateMatrix(),e.collider&&(e.collider.active=Math.abs(t)<e.def.h*.5)}get viewDistance(){return Math.min(170,2.5/this.def.fogDensity)}hazeColor(e,t=1){let i=this.def,a=(r,s)=>Math.pow(1-Math.exp(-r*t*i.exposure),1/2.2)*s;return e.setRGB(a(i.fog[0],i.grade[0]),a(i.fog[1],i.grade[1]),a(i.fog[2],i.grade[2]),mn)}setHaze(e){let t=this.def;this.shared.uFogColor.value.setRGB(t.fog[0]*e,t.fog[1]*e,t.fog[2]*e)}applyEnvironment(){let e=this.shared,t=this.def;e.uLightMap.value=this.lightTex,e.uLmScale.value.set(1/(this.map.w*2),1/(this.map.h*2)),e.uLightA.value.setRGB(t.lightColor[0],t.lightColor[1],t.lightColor[2]),e.uLightB.value.setRGB(t.lightColor2[0],t.lightColor2[1],t.lightColor2[2]),e.uAmbient.value.setRGB(t.ambient[0],t.ambient[1],t.ambient[2]),e.uFogColor.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),e.uFogDensity.value=t.fogDensity,e.uExposure.value=t.exposure,e.uGrade.value.setRGB(t.grade[0],t.grade[1],t.grade[2])}setLightGroup(e,t){let i=!1;for(let a of this.map.lights)a.group===e&&a.on!==t&&(a.on=t,i=!0);i&&this.refreshLights()}refreshLights(){this.bake.bake(),this.lightTex.needsUpdate=!0,jv(this.map,this.geometry.fixtures,this.geometry.glow);for(let e of this.objects)this.relight(e)}update(e){this.time+=e;for(let t of this.objects)!t.active||t.kind!=="item"||(t.mesh.position.y=t.y+Math.sin(this.time*2.2+t.phase)*.05)}dispose(){for(let e of this.geometry.chunks)e.geometry.dispose();this.geometry.fixtures?.dispose(),this.geometry.glow?.dispose(),this.geometry.water?.dispose();for(let e of this.ownedGeometries)e.dispose();for(let e of this.materials)e.dispose();this.lightTex.dispose(),this.group.removeFromParent()}}});var ty,ny,iy,ay,ry,sy,Gr=Ve(()=>{ty={tex:"ent_hound",face:"hound",width:1.7,height:1.15,profile:!0,roamSpeed:1.2,chaseSpeed:2.5,sight:7.5,hearWalk:0,hearRun:9,lightLure:0,memory:3.5,windup:1,killRange:1.05,bump:1.1,prowl:0,keepClose:!1,territory:3,alertSfx:"sfx_hound_bark",idleSfx:"sfx_hound_growl",deathTitle:"Taken down by a hound",deathText:`They are slower than you, and they only go for what comes close.
Do not squeeze past one: give it room and go round.`},ny={tex:"ent_stalker",face:"stalker",width:1,height:2.45,roamSpeed:1.2,chaseSpeed:2.45,sight:9,hearWalk:0,hearRun:10,lightLure:26,memory:6,windup:0,killRange:1,bump:1.1,prowl:.5,keepClose:!1,alertSfx:"sfx_stalker",idleSfx:"sfx_stalker",deathTitle:"It came out of the steam",deathText:`It walks. You can walk faster.
When the steam throws you back, turn around and take another tunnel.`},iy={tex:"ent_stalker",face:"stalker",width:1,height:2.45,roamSpeed:2.3,chaseSpeed:2.3,sight:0,hearWalk:0,hearRun:0,lightLure:0,relentless:!0,memory:999,windup:0,killRange:1,bump:1.1,prowl:0,keepClose:!1,alertSfx:"sfx_stalker",idleSfx:"sfx_stalker",deathTitle:"They came out of the doors",deathText:`Every generator lets one more out, and none of them ever stops.
Keep moving: they are slower than a walk.`},ay={tex:"ent_wretch",face:"wretch",width:1,height:1.95,roamSpeed:1.5,chaseSpeed:3.9,sight:0,hearWalk:4.5,hearRun:18,lightLure:0,memory:4,windup:1.3,killRange:.95,bump:.6,prowl:.35,keepClose:!0,alertSfx:"sfx_wretch",idleSfx:"sfx_wretch",deathTitle:"It heard you",deathText:`The wretch cannot see, but your footsteps were too loud.
Do not run. When it comes close, stand still.`},ry={tex:"ent_partygoer",face:"partygoer",width:1,height:2.1,roamSpeed:2.6,chaseSpeed:2.6,sight:0,hearWalk:0,hearRun:0,lightLure:0,relentless:!0,memory:999,windup:0,killRange:1,bump:1.1,prowl:0,keepClose:!1,alertSfx:"sfx_partygoer",idleSfx:"sfx_partygoer",deathTitle:"=)",deathText:`"You came to the party!"
They are slow, but they never stop. Do not linger in dead ends.`},sy={tex:"ent_chaser",face:"chaser",width:1.9,height:2.6,roamSpeed:3.75,chaseSpeed:3.75,sight:0,hearWalk:0,hearRun:0,lightLure:0,relentless:!0,memory:999,windup:0,killRange:1.15,bump:1.1,prowl:0,keepClose:!1,alertSfx:"sfx_chaser",idleSfx:"sfx_chaser",deathTitle:"Do not stop",deathText:`You slowed down.
Ease off before your stamina runs out, not after.`}});function oy(n,e,t,i=!1){let a=n.zone.map,r=n.player,s=n.playerFlow(),o=a.points.exit?.[0],l=o?Math.hypot(o.x-r.x,o.z-r.z):0,u=null,c=0,f=null,d=0;for(let h=0;h<a.h;h++)for(let g=0;g<a.w;g++){let y=s[h*a.w+g];if(y<e||y>t)continue;let m=(g+.5)*2,p=(h+.5)*2;a.lineOfSight(r.x,r.z,m,p)||(n.rng.chance(1/++c)&&(u={x:m,z:p}),i&&o&&Math.hypot(o.x-m,o.z-p)<l&&n.rng.chance(1/++d)&&(f={x:m,z:p}))}return f??u}function ly(n,e,t,i){let a=n.zone.map,r=n.player,s=n.playerFlow(),o=a.points.exit?.[0],l=o?Math.hypot(o.x-r.x,o.z-r.z):0,u=null,c=1e9;for(let f=0;f<a.h;f++)for(let d=0;d<a.w;d++){if(s[f*a.w+d]<i)continue;let h=(d+.5)*2,g=(f+.5)*2;if(o&&Math.hypot(o.x-h,o.z-g)<l-2)continue;let y=Math.hypot(h-e,g-t);y<c&&(c=y,u={x:h,z:g})}return u}var uy=Ve(()=>{bt()});var kA,DA,Nn,Wr=Ve(()=>{fi();bt();$a();uy();kA=16,DA=6,Nn=class extends hi{constructor(t,i,a,r){super(t,i.tex,i.width,i.height,a,r);E(this,"spec",i);E(this,"state","roam");E(this,"speedMul",1);E(this,"sightMul",1);E(this,"hearRunMul",1);E(this,"hearWalkBonus",0);E(this,"lightLureBonus",0);E(this,"goalX");E(this,"goalZ");E(this,"field",null);E(this,"senseTimer",0);E(this,"memory",0);E(this,"windup",0);E(this,"pause",0);E(this,"idleTimer",4);E(this,"stuck",0);E(this,"stun",0);E(this,"farTime",0);E(this,"leaving",!1);E(this,"fall",0);E(this,"fallSpeed",0);E(this,"forced",0);E(this,"homeField",null);E(this,"homeX");E(this,"homeZ");E(this,"shape",1);this.profile=i.profile===!0,this.goalX=a,this.goalZ=r,this.homeX=a,this.homeZ=r}lure(t,i,a){this.state==="chase"||this.stun>0||(this.state="search",this.memory=this.spec.memory,this.setGoal(t,i,a))}dropFrom(t){this.fall=t,this.fallSpeed=0}emerge(t){this.shape=0,this.stun=t}hunt(t,i){this.state="chase",this.windup=0,this.memory=i,this.goalX=t.player.x,this.goalZ=t.player.z,this.field=t.playerFlow(),this.forced=i}moveTo(t,i){this.x=t,this.z=i,this.state="roam",this.goalX=t,this.goalZ=i,this.field=null,this.pause=0,this.farTime=0}retire(){this.leaving=!0}release(t){let i=ly(t,this.x,this.z,9);return i&&(this.x=i.x,this.z=i.z),this.state="roam",this.memory=0,this.windup=0,this.pause=0,this.farTime=0,this.goalX=this.x,this.goalZ=this.z,this.field=null,this.stun=i?4:6,this.threat=0,this.sync(t),!0}setGoal(t,i,a){this.goalX=t,this.goalZ=i,this.field=a.zone.map.distanceField(Math.floor(t/2),Math.floor(i/2))}pickRoamGoal(t){let i=t.zone.map;if(t.rng.chance(this.spec.prowl)){let l=i.cellOf(t.player.x,t.player.z);if(i.isWalkable(l.cx,l.cz)){this.setGoal(t.player.x,t.player.z,t);return}}let a=this.spec.territory;a!==void 0&&!this.homeField&&(this.homeField=i.distanceField(Math.floor(this.homeX/2),Math.floor(this.homeZ/2)));let r=a!==void 0&&this.homeField?this.homeField:i.distanceField(Math.floor(this.x/2),Math.floor(this.z/2)),s=a!==void 0?1:6,o=a??34;for(let l=0;l<30;l++){let u=a!==void 0?Math.floor(this.homeX/2)+t.rng.int(-a,a):t.rng.int(0,i.w-1),c=a!==void 0?Math.floor(this.homeZ/2)+t.rng.int(-a,a):t.rng.int(0,i.h-1);if(!i.inb(u,c))continue;let f=r[i.idx(u,c)];if(f>=s&&f<=o){this.setGoal((u+.5)*2,(c+.5)*2,t);return}}this.pause=2}keepClose(t,i,a){if(this.state!=="roam"||this.leaving){this.farTime=0;return}let r=i.zone.map,s=Math.floor(this.x/2),o=Math.floor(this.z/2),l=r.inb(s,o)?i.playerFlow()[r.idx(s,o)]:-1;if(l>=0&&l<=kA){this.farTime=0;return}if(this.farTime+=t,this.farTime<DA)return;this.farTime=0;let u=i.player;if(a<45&&r.lineOfSight(u.x,u.z,this.x,this.z))return;let c=r.cellOf(u.x,u.z);if(!r.isWalkable(c.cx,c.cz))return;let f=oy(i,8,12,!0);f&&(this.x=f.x,this.z=f.z,this.pause=0,this.setGoal(u.x,u.z,i))}detects(t,i){let a=this.spec,r=t.player;if(a.relentless)return!0;let s=t.zone.map;if(i<a.bump||r.noise===2&&i<a.hearRun*this.hearRunMul||r.noise===1&&i<a.hearWalk+this.hearWalkBonus)return!0;let o=i<40&&s.lineOfSight(this.x,this.z,r.x,r.z);if(r.flashlight&&i<a.lightLure+this.lightLureBonus&&o)return!0;if(a.sight>0&&o){let l=t.lightAt(r.x,r.z)<.12&&!r.flashlight,u=a.sight*this.sightMul*(l?.45:1);if((this.state==="chase"||this.state==="alert")&&(u=a.sight*1.2),i<u&&(i<2.5||this.state==="chase"||this.state==="alert"||this.facingPlayer(t,1)))return!0}return!1}update(t,i){let a=this.spec,r=i.player,s=Math.hypot(r.x-this.x,r.z-this.z);if(this.leaving&&!(s<45&&i.playerSees(this.x,this.z,1.3))){this.alive=!1;return}if(this.fall>0){this.fallSpeed+=26*t,this.fall=Math.max(0,this.fall-this.fallSpeed*t),this.threat=.4,this.sync(i,this.fall),this.fall<=0&&(this.stun=.9,i.audio.play(a.idleSfx,.5+.5*nt.falloff(s,22)),i.jolt(.55*nt.falloff(s,18)),s<14&&i.haptic("heavy"));return}if(this.shape<1&&(this.shape=Math.min(1,this.shape+t*2),this.opacity=this.shape),this.stun>0){this.stun-=t,this.threat=this.shape<1?.5:0,this.yaw=Math.atan2(-(r.x-this.x),-(r.z-this.z)),this.sync(i);return}!a.relentless&&a.keepClose&&this.keepClose(t,i,s),this.forced=Math.max(0,this.forced-t),this.senseTimer-=t,this.senseTimer<=0&&(this.senseTimer=.15,(this.forced>0||this.detects(i,s))&&(this.state!=="chase"&&this.state!=="alert"&&(i.audio.play(a.alertSfx,.35+.65*nt.falloff(s,30)),i.haptic("warning"),this.state=a.windup>0?"alert":"chase",this.windup=a.windup),this.memory=a.memory,this.goalX=r.x,this.goalZ=r.z,this.field=i.playerFlow()));let o=this.x,l=this.z;this.state==="alert"?(this.yaw=Math.atan2(-(r.x-this.x),-(r.z-this.z)),this.windup-=t,this.windup<=0&&(this.state="chase")):this.state==="chase"?(this.memory-=t,this.travel(t,i,this.goalX,this.goalZ,a.chaseSpeed*this.speedMul,this.field),this.memory<=0&&(this.state="search",this.pause=2.5)):this.pause>0?this.pause-=t:this.travel(t,i,this.goalX,this.goalZ,a.roamSpeed*this.speedMul*(this.state==="search"?1.35:1),this.field)<.7&&(this.state="roam",this.pause=i.rng.range(.8,3),this.pickRoamGoal(i)),this.pause<=0&&this.state!=="alert"&&Math.hypot(this.x-o,this.z-l)<.2*t?(this.stuck+=t,this.stuck>2.5&&this.state!=="chase"&&(this.stuck=0,this.pickRoamGoal(i))):this.stuck=0,this.idleTimer-=t,this.idleTimer<=0&&(this.idleTimer=i.rng.range(5,11),i.audio.play(a.idleSfx,.7*nt.falloff(s,24))),this.threat=this.state==="chase"?Math.max(.35,1-s/30):this.state==="alert"?.5:this.state==="search"?.2:0,this.state==="chase"&&s<a.killRange&&i.zone.map.lineOfSight(this.x,this.z,r.x,r.z)&&i.kill(a.deathTitle,a.deathText,{face:a.face,entity:this}),this.sync(i)}}});function cy(n,e,t,i){if(!n.isWalkable(e,t))return!1;let a=Re[i]!==0?1:0,r=Ue[i]!==0?1:0;for(let s=1;s<=5;s++){let o=e+Ue[i]*s,l=t+Re[i]*s;if(s<=4&&!n.inb(o,l)||!n.isSolid(o,l)||!n.isSolid(o+a,l+r)||!n.isSolid(o-a,l-r))return!1}return!0}function st(n,e,t,i,a,r=2.2){if(!cy(n,e,t,i))throw new Error(`portal "${a.id}" cannot be cut at ${e},${t} dir ${i}`);let s=e+Ue[i],o=t+Re[i],l=n.idx(e,t),u=n.idx(s,o);return n.floorY[u]=n.floorY[l],n.floorMat[u]=n.floorMat[l],n.ceilMat[u]=n.ceilMat[l],n.addPortal({...a,cx:s,cz:o,dir:i},r)}function pi(n,e){let t=[];for(let i=0;i<n.h;i++)for(let a=0;a<n.w;a++){let r=e[n.idx(a,i)];if(!(r<0))for(let s=0;s<4;s=s+1)cy(n,a,i,s)&&t.push({cx:a,cz:i,dir:s,dist:r})}return t}function mi(n,e,t){if(n.length===0)throw new Error("zone has no place for an exit portal");let i=[...n].sort((s,o)=>o.dist-s.dist),a=i.filter(s=>s.dist>=t),r=a.length>0?a.slice(0,Math.max(1,Math.ceil(a.length*.35))):i.slice(0,3);return e.pick(r)}function zi(n,e,t,i,a){let r=[];for(let s=0;s<n.h;s++)for(let o=0;o<n.w;o++){let l=n.idx(o,s);e[l]<i||n.ceilY[l]-n.floorY[l]<2.4||a&&!a(o,s)||r.push({cx:o,cz:s})}return t.shuffle(r)}function gi(n,e,t,i,a=6,r=5){let s=zi(n,e,t,a),o=[],l=()=>{for(;s.length>0;){let c=s.pop();if(!c)break;if(o.every(f=>Math.abs(f.cx-c.cx)+Math.abs(f.cz-c.cz)>=r))return o.push(c),c}return null},u=0;for(let c of Object.keys(i))for(let f=0;f<(i[c]??0);f++){let d=l();if(!d)return;let h=n.cellCenter(d.cx,d.cz);n.objects.push({type:"item",id:`${c}_${u++}`,item:c,x:h.x+t.range(-.5,.5),z:h.z+t.range(-.5,.5)})}}function Zs(n){let e=n.length;return{w:Math.max(...n.map(i=>i.length)),h:e,get:(i,a)=>n[a]?.[i]??"#",at:i=>{let a=[];for(let r=0;r<e;r++)for(let s=0;s<n[r].length;s++)n[r][s]===i&&a.push({cx:s,cz:r});return a}}}function bc(n,e,t,i){let a=0,r=-1;for(let s=0;s<4;s=s+1){if(s===i)continue;let o=0;for(;o<12&&n.isWalkable(e+Ue[s]*(o+1),t+Re[s]*(o+1));)o++;o>r&&(r=o,a=s)}return Bo[a]}var xe,gt,Vt,xi=Ve(()=>{bt();xe=5,gt="entry",Vt="exit"});function hy(n,e,t){for(let i=0;i<4;i=i+1)if(n.isSolid(e+Ue[i],t+Re[i]))return i;throw new Error(`poster at ${e},${t} has no wall to hang on`)}function py(n){let e=Ke.fun,t=Zs(dy);if(dy.some(v=>v.length!==t.w))throw new Error("Level FUN plan rows must all have the same length");let i=new Et(t.w+xe*2,t.h+xe*2,e.wallH),a=v=>t.at(v).map(S=>({cx:S.cx+xe,cz:S.cz+xe})),r=v=>{let S=a(v)[0];if(!S)throw new Error(`Level FUN plan is missing "${v}"`);return S},s=(v,S)=>i.cellCenter(v+xe,S+xe);for(let v=0;v<t.h;v++)for(let S=0;S<t.w;S++)t.get(S,v)!=="#"&&i.carve(S+xe,v+xe);for(let v of[...a("d"),...a("D")])i.ceilY[i.idx(v.cx,v.cz)]=rl;let o=r("S"),l=i.cellCenter(o.cx,o.cz);i.spawn={x:l.x,z:l.z,yaw:Math.PI},a("o").forEach((v,S)=>i.addLight(v.cx,v.cz,{radius:8,power:.85,on:S%2===0,chan:S%4===0?1:0})),i.addLight(o.cx,o.cz,{radius:6,power:.7,fixture:"none"}),i.addLight(r("K").cx,r("K").cz,{radius:11,power:.95}),i.addLight(r("M").cx+1,r("M").cz,{radius:6,power:.8,chan:2,fixture:"bulb"});let u=r("H");st(i,u.cx,u.cz,3,{id:gt,target:{zone:"hub",portal:"to_fun"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"},rl);let c=r("E");st(i,c.cx,c.cz,1,{id:Vt,target:{zone:"run",portal:gt},label:"EXIT",labelColor:"#5dff9a",locked:!0,doorTex:"prop_door"},rl),i.points.exit=[i.cellCenter(c.cx,c.cz)];let f=r("R");st(i,f.cx,f.cz,2,{id:Lc,target:{zone:"l5",portal:Vt},doorTex:"prop_door"},rl),i.points.back=[i.cellCenter(f.cx,f.cz)];let d=i.cellCenter(r("I").cx,r("I").cz);i.objects.push({type:"note",id:"invitation",x:d.x,z:d.z,title:"Invitation",body:`Welcome aboard the SS Fun =)

Take the key from the stern ballroom. Unlock the backstage door at the bow.

Touch the poster with backwards writing to open the stern exit.

Do not touch the wrong one =)

P.S. If one of us catches you, you are coming to the other party. The rule there is the same as here: backwards is the way out =)`});let h=i.cellCenter(r("K").cx,r("K").cz);i.objects.push({type:"box",id:"table",x:h.x,z:h.z,w:1.2,d:.7,h:.8,tex:"tex_crate",sideTex:"tex_crate",face:0,solid:!0}),i.objects.push({type:"item",id:"key",item:"key",x:h.x,z:h.z,y:.8});let g=r("D"),y=i.cellCenter(g.cx,g.cz);i.objects.push({type:"box",id:"stage_door",x:y.x,z:y.z,w:.25,d:2,h:rl,tex:"prop_door",face:1,prompt:"Unlock door"}),a("P").forEach((v,S)=>{i.objects.push({type:"quad",id:`poster_${S}`,cx:v.cx,cz:v.cz,dir:hy(i,v.cx,v.cz),w:1,h:1.35,y:1.35,tex:"prop_poster_fun",emissive:.25,prompt:"Touch poster"})});let m=r("M");i.objects.push({type:"quad",id:"poster_mirror",cx:m.cx,cz:m.cz,dir:hy(i,m.cx,m.cz),w:1,h:1.35,y:1.35,tex:"prop_poster_fun",flipU:!0,emissive:.3,prompt:"Touch poster"}),i.points.party=a("p").map(v=>i.cellCenter(v.cx,v.cz));let p=s(10,9),x=s(24,12);return i.objects.push({type:"item",id:"bat_0",item:"battery",x:x.x,z:x.z},{type:"item",id:"bat_1",item:"battery",x:p.x,z:p.z}),i}function my(){let n=[],e=0,t=0,i=!1,a=s=>{let o=s.zone,l=o.save.flags,u=c=>{let f=o.object(c);return f?{x:f.x,z:f.z}:null};l.invited?!s.player.keyItems.has("key")&&!l.stage?s.setObjective("Find the stern ballroom key",u("key")):l.stage?l.mirror?s.setObjective("Run to the stern exit!",o.map.points.exit?.[0]??null):s.setObjective("Touch the mirrored poster",u("poster_mirror")):s.setObjective("Unlock the bow backstage door",u("stage_door")):s.setObjective("Read the invitation",u("invitation"))},r=s=>{if(!(n.length>0)){for(let o of s.zone.map.points.party??[]){let l=new Nn(s.render,ry,o.x,o.z);n.push(l),s.spawn(l)}s.audio.play("sfx_partygoer",.9),s.message("Laughter in the corridors. The party has started =)","warn"),s.haptic("warning")}};return{start(s){let o=s.zone.save.flags;if(o.stage){let c=s.zone.object("stage_door");c&&s.zone.removeObject(c)}if(o.mirror){s.zone.setPortalLocked("exit",!1);let c=s.zone.object("poster_mirror");c&&(c.prompt=null)}let l=s.zone.portalDoor("exit");l&&(l.prompt="Open door"),(s.player.keyItems.has("key")||o.stage)&&r(s);let u=s.zone.map.points.back?.[0];u&&Math.hypot(u.x-s.player.x,u.z-s.player.z)>9?(s.zone.setPortalLocked(Lc,!0),i=!0):s.message(o.mirror?"Back at the party. The exit is close. Run.":"Back at the party. The errand is not done yet.","warn"),a(s)},caught(s,o){return t>0||(t=fy,o.scare("partygoer"),o.hold(fy),o.message("=)  You are coming with us.","warn")),!0},update(s,o){if(t>0){t-=s,t<=0&&o.warp("l5");return}if(!i){let l=o.zone.map.points.back?.[0];l&&o.player.z<l.z+.35&&(o.zone.setPortalLocked(Lc,!0),o.audio.play("sfx_locked",.7),i=!0)}if(!o.zone.save.flags.invited&&o.time>.5){let l=o.zone.object("invitation");l&&Math.hypot(l.x-o.player.x,l.z-o.player.z)>7&&(o.zone.save.flags.invited=1,a(o))}if(e>0){e-=s;for(let l of n)l.speedMul=e>0?1.6:1}},pickup(s,o,l){s==="key"&&(l.scare("partygoer"),r(l),a(l))},interact(s,o){let l=o.zone.save.flags;return s.id==="invitation"?(l.invited=1,a(o),!0):s.id==="stage_door"?o.player.keyItems.has("key")?(l.stage=1,o.zone.removeObject(s),o.audio.play("sfx_door_open",.8),a(o),!0):(o.message("Locked. The key is on the ballroom table at the stern.","warn"),!1):s.id==="poster_mirror"?(l.mirror||(l.mirror=1,s.prompt=null,o.zone.setPortalLocked("exit",!1),o.audio.play("sfx_noclip",.6),o.audio.play("sfx_door_open",.7),o.message("The writing on this one is backwards. A door opens at the stern.","good"),o.haptic("success"),a(o)),!0):s.id.startsWith("poster_")?(r(o),e=FA,o.audio.play("sfx_partygoer",1),o.message("=)  They know where you are.","warn"),o.haptic("error"),o.jolt(.6),!0):(s.kind==="door"&&o.message(s.id===`door_${Lc}`?"It will not open from this side.":"Locked from the other side. Find the mirrored poster first.","warn"),!1)}}}var dy,rl,FA,Lc,fy,gy=Ve(()=>{un();Gr();Wr();bt();xi();dy=["#####################################","#...#..P..#.....#..P..#.............#","#.S.#.....#..p..#.....#.............#","#.I.#.....#..o..#.....#......K......#","#H..#..o..#.....#..o..#.............#","##d####d#####d#####d###...o.....o...#","#..o.......o.......o................#","#...................................#","#.#####.#####.#####.###.............#","#.#...#.#...#.#...#.###...o.....o...#","#.#M..D.#P..d.#.p.d.###.............#","#.#...#.#...#.#...#.#################","#.#####.#####.#####.#............p..#","#..o.......o.....R.o....o.....o....E#","#####################################"],rl=2.15,FA=9,Lc="from_l5",fy=.7});function yy(n){let e=Ke.hub,i=Math.ceil(Pn.length/2)*vy+4,a=new Et(xe*2+xy,xe*2+i,e.wallH),r=xe,s=xe+xy-1,o=xe,l=xe+i-1;a.carveRect(r,o,s,l),Pn.forEach((f,d)=>{let h=Ke[f],g=d%2===0,y=l-2-Math.floor(d/2)*vy-(g?0:1);st(a,g?r:s,y,g?3:1,{id:`to_${f}`,target:{zone:f,portal:gt},label:h.name,labelSub:h.title,labelColor:h.accent,doorTex:Je("prop_door_sealed","prop_door")})});let u=xe+1;for(let f=o+1;f<=l;f+=3)a.addLight(u,f,{fixture:"bulb",radius:8.5,power:.9,chan:f%2===0?1:0});let c=a.cellCenter(u,l-1);return a.spawn={x:c.x,z:c.z+.4,yaw:0},a.objects.push({type:"quad",id:"hub_sign",cx:u,cz:o,dir:0,w:3.6,h:1.1,y:1.9,tex:"label:THE HUB|Doors open as you go deeper",emissive:.5}),a.points.far=[a.cellCenter(u,o+1)],a}function _y(){return{start(n){let e=0;for(let i of Pn){let a=n.reached(i);a&&e++,n.zone.setPortalLocked(`to_${i}`,!a);let r=n.zone.portalDoor(`to_${i}`);r&&(r.prompt=a?null:"Sealed")}n.setObjective(e>1?"Walk through an open door":"Walk through the open door");let t=n.zone.map.points.far?.[0];t&&e>=3&&n.apparition("stalker",t.x,t.z,{ttl:600,seen:1.6,near:9,glow:.12})},interact(n,e){return n.kind!=="door"||e.message("Sealed. Reach that level from the one before it.","warn"),!1}}}var xy,vy,Sy=Ve(()=>{Mn();un();bt();xi();xy=3,vy=3});var wy,Cc,My=Ve(()=>{fi();Ta();$a();wy=.3,Cc=class extends hi{constructor(t,i){super(t,"ent_smiler",.95,.95,0,0);E(this,"state","hidden");E(this,"timer");E(this,"unseen",0);E(this,"noticed",!1);E(this,"burn",0);E(this,"fade",0);this.timer=i,this.emissive=1.6,this.opacity=0}get present(){return this.state!=="hidden"}release(t){return this.hide(t.rng.range(20,35)),this.fade=0,this.opacity=0,!0}hide(t){this.state="hidden",this.timer=t,this.noticed=!1,this.unseen=0,this.burn=0,this.threat=0}tryAppear(t){let i=t.zone.map.points.dark??[],a=t.player;for(let r=0;r<12;r++){let s=t.rng.pick(i);if(!s)return;let o=Math.hypot(s.x-a.x,s.z-a.z);if(!(o<9||o>26)&&!(t.lightAt(s.x,s.z)>ce.darkLevel)&&!t.playerSees(s.x,s.z,1)){this.x=s.x,this.z=s.z,this.state="lurking",this.timer=28;return}}this.timer=4}update(t,i){let a=i.player,r=Math.hypot(a.x-this.x,a.z-this.z);if(this.state==="hidden"){this.fade=Math.max(0,this.fade-t*2),this.opacity=this.fade,this.timer-=t,this.timer<=0&&this.tryAppear(i);return}this.fade=Math.min(1,this.fade+t*1.5);let s=r<30&&i.playerSees(this.x,this.z,.62),o=a.flashlight&&r<13&&i.playerSees(this.x,this.z,.3);if(s&&!this.noticed&&(this.noticed=!0,i.audio.play("sfx_smiler",.4+.6*nt.falloff(r,28)),i.message("A smiling face in the dark. Do not look away.","warn"),i.haptic("warning")),s&&(a.sanity=Math.max(0,a.sanity-1.6*t)),this.burn=o?this.burn+t:Math.max(0,this.burn-t*.5),this.burn>1.4){i.message("It slips back into the dark.","good"),this.hide(i.rng.range(25,45));return}if(this.state==="lurking"){if(this.timer-=t,this.noticed){if(this.unseen=s?0:this.unseen+t,this.unseen>.9&&r<24)this.state="rushing",i.audio.play("sfx_smiler",.9);else if(s&&r>20&&i.lightAt(a.x,a.z)>wy){this.hide(i.rng.range(30,50));return}}else if(this.timer<=0||r>40){this.hide(i.rng.range(6,14));return}}else{if(!s){let l=this.x,u=this.z;if(this.travel(t,i,a.x,a.z,7.5,i.playerFlow()),i.lightAt(this.x,this.z)>wy&&(this.x=l,this.z=u,this.unseen+=t,this.unseen>6)){this.hide(i.rng.range(20,40));return}}if(r<1){i.kill("It never stopped smiling",`You looked away.
That is what it was waiting for.`,{face:"smiler",entity:this});return}if(r>45){this.hide(i.rng.range(15,30));return}}this.threat=this.state==="rushing"?1:this.noticed?.45:0,this.opacity=this.fade*(o?Math.max(.15,1-this.burn/1.4):1),this.sync(i,1.05+Math.sin(i.time*1.7)*.05)}}});var by,Ly,zA,Cy,UA,NA,Ic,Iy=Ve(()=>{Mn();fs();fi();bt();$a();by=2.2,Ly=6.5,zA=3.3,Cy=1.1,UA=1.6,NA=1.5,Ic=class extends hi{constructor(t,i,a){let r=oi.smiler;super(t,"ent_smiler",r.width*1.25,r.height*1.25,i,a);E(this,"unseen",-NA);E(this,"warned",!1);E(this,"laugh",0);this.emissive=r.emissive}release(t){return this.faceOff(t),!0}faceOff(t){let i=t.player,a=t.spotAhead(3,5),r=t.zone.map,s=a?a.x:i.x+i.forwardX()*3,o=a?a.z:i.z+i.forwardZ()*3;r.isWalkable(Math.floor(s/2),Math.floor(o/2))&&(this.x=s,this.z=o),this.unseen=0,this.warned=!1}update(t,i){let a=i.player,r=Math.hypot(a.x-this.x,a.z-this.z),s=r<40&&i.playerSees(this.x,this.z,.6);s?(this.unseen=0,this.warned=!1,r>Ly&&this.travel(t,i,a.x,a.z,Math.min(zA,(r-Ly)*2.5),i.playerFlow())):(this.unseen+=t,!this.warned&&this.unseen>.6&&(this.warned=!0,i.audio.play(Je("sfx_smiler_laugh","sfx_smiler"),.9),i.haptic("warning"),i.message("Turn around. Look at it.","warn")),r>Cy+.6&&this.travel(t,i,a.x,a.z,UA,i.playerFlow())),this.laugh-=t,this.laugh<=0&&(this.laugh=i.rng.range(3.5,6),i.audio.play(Je("sfx_smiler_laugh","sfx_smiler"),.35+.4*nt.falloff(r,20))),this.threat=s?.35:Math.min(1,.45+this.unseen/by),(this.unseen>by||r<Cy)&&(i.kill("It never stopped smiling",`You took your eyes off it.
On the last stretch, walk backwards and keep it in view.`,{face:"smiler",entity:this}),this.unseen=0),this.sync(i,1.05+Math.sin(i.time*1.7)*.05)}}});function Ay(n){let e=Ke.l0,t=new Et(Sp,Sp,e.wallH),i=xe,a=Sp-xe-1;t.carveRect(i,i,a,a);for(let p=i+2;p<=a-2;p+=4)for(let x=i+2;x<=a-2;x+=4){if(n.chance(.2))continue;let v=n.chance(.4)?2:1,S=n.int(0,3);for(let C=0;C<v;C++){let I=n.int(2,5),L=I>=4&&n.chance(.6)?n.int(1,I-2):-1;for(let A=0;A<I;A++){let F=x+Ue[S]*A,_=p+Re[S]*A;if(F<=i||_<=i||F>=a||_>=a)break;if(A===L){t.ceilY[t.idx(F,_)]=wp;continue}t.fill(F,_)}S=(S+(n.chance(.5)?1:3))%4}}for(let p=0;p<26;p++)t.fill(n.int(i+1,a-1),n.int(i+1,a-1));let r=i+4,s=a-1;t.carveRect(r-1,s-2,r+1,a),t.eachRect(r-1,s-2,r+1,a,p=>{t.ceilY[p]=e.wallH});let o=t.sealUnreachable(r,s);st(t,r,a,2,{id:gt,target:{zone:"hub",portal:"to_l0"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"},wp);let l=t.cellCenter(r,s);t.spawn={x:l.x,z:l.z,yaw:0};let u=pi(t,o).filter(p=>!(p.cx===r&&p.cz===a)),c=mi(u,n,66);st(t,c.cx,c.cz,c.dir,{id:Vt,target:{zone:"l1",portal:gt},label:"EXIT",labelColor:"#5dff9a"},wp);let f=t.cellCenter(c.cx,c.cz),d=(p,x)=>(p-c.cx)**2+(x-c.cz)**2<=Ey*Ey;for(let p=i;p<=a;p++)for(let x=i;x<=a;x++)d(x,p)&&(t.carve(x,p),t.ceilY[t.idx(x,p)]=e.wallH);for(let p=i;p<=a;p++)for(let x=i;x<=a;x++){let v=t.idx(x,p);if(t.solid[v]||t.isFullHeight(x,p))continue;let S=t.isSolid(x-1,p)&&t.isSolid(x+1,p),C=t.isSolid(x,p-1)&&t.isSolid(x,p+1);!S&&!C&&(t.ceilY[v]=e.wallH)}t.objects.push({type:"radio",id:"radio",x:f.x-Re[c.dir]*.6,z:f.z+Ue[c.dir]*.6}),t.points.exit=[f];let h=[];for(let p=0;p<15;p++){let x=n.int(i+3,a-3),v=n.int(i+3,a-3);Math.abs(x-r)+Math.abs(v-s)<12||d(x,v)||h.push({cx:x,cz:v,r:n.range(3.5,6.5)})}let g=(p,x)=>h.some(v=>(p-v.cx)**2+(x-v.cz)**2<v.r*v.r);t.points.dark=[];for(let p=i;p<=a;p++)for(let x=i;x<=a;x++){let v=t.idx(x,p);if(t.solid[v]||!t.isFullHeight(x,p))continue;let S=d(x,p),C=g(x,p);if(C&&!S&&o[v]>=0&&t.points.dark.push(t.cellCenter(x,p)),x%2!==0||p%2!==0)continue;let I=S||C||n.chance(.1);t.addLight(x,p,{radius:9,power:.42,on:!I,chan:!I&&n.chance(.1)?1:0})}t.addLight(c.cx,c.cz,{radius:7,power:.6,fixture:"none"}),t.addLight(r,s-1,{radius:7,power:.4,fixture:"none"}),gi(t,o,n,{battery:3},8,8);let m=zi(t,o,n,5).filter(p=>o[t.idx(p.cx,p.cz)]<16)[0];if(m){let p=t.cellCenter(m.cx,m.cz);t.objects.push({type:"note",id:"note_intro",x:p.x,z:p.z,title:"Torn notebook page",body:`Day three. The radio is by the exit. Follow the sound.

A smile waits in the dark. Keep your light on it and back away.

Near the exit the lights are all dead, and it follows. When you hear it laughing, turn around. Light will not stop that one. It only comes when you are not looking: walk out backwards.

Take spare batteries. The flashlight loads them automatically.`})}return t}function Ry(){let n=0,e="waiting",t=0,i=null,a=!1,r=3;return{start(s){s.setObjective("Follow the radio to the exit",s.zone.map.points.exit?.[0]??null),i=new Cc(s.render,40),s.spawn(i),s.zone.save.flags.fright&&(e="done")},update(s,o){let l=o.player,u=o.zone.map.points.exit?.[0];if(e==="waiting"&&o.time>OA&&!a){let c=o.spotAhead(6,11);c&&(e="dark",t=bp,o.zone.save.flags.fright=1,o.power=.02,o.audio.play("sfx_blackout",.9),o.haptic("heavy"),o.glitch(.7),o.apparition("smiler",c.x,c.z,{ttl:bp,seen:bp,near:2.5}))}else e==="dark"&&(t-=s,t<=0&&(e="done",o.power=1,o.audio.play("sfx_power_on",.8),o.message("It lives in the dark. Your flashlight drives it off.","warn")));if(u&&!a){let c=Math.hypot(u.x-l.x,u.z-l.z);if(c<Ty&&(r-=s,r<=0&&(r=o.rng.range(4,7),o.audio.play(Je("sfx_smiler_laugh","sfx_smiler"),.25+.6*nt.falloff(c-Mp,Ty-Mp)))),c<Mp&&e!=="dark"){a=!0,i&&(i.alive=!1);let f=o.zone.map,d=(l.x-u.x)/Math.max(c,.1),h=(l.z-u.z)/Math.max(c,.1),g={x:l.x+d*3,z:l.z+h*3};for(let y of[8,7,6,5,4]){let m=l.x+d*y,p=l.z+h*y,x=f.cellOf(m,p);if(f.isWalkable(x.cx,x.cz)&&f.lineOfSight(l.x,l.z,m,p)){g={x:m,z:p};break}}o.spawn(new Ic(o.render,g.x,g.z)),o.audio.play(Je("sfx_smiler_laugh","sfx_smiler"),1),o.haptic("heavy"),o.jolt(.5),o.glitch(.8),o.message("It is behind you. Light will not stop it. Turn around and keep looking.","warn"),o.setObjective("Walk backwards to the exit. Keep it in view.",u)}}n===0&&o.time>2?(n=1,o.message("Light burns battery. Running burns stamina.")):n===1&&o.time>9&&(n=2,o.message("The louder the radio, the closer the exit."))}}}var Sp,wp,Ey,Mp,Ty,OA,bp,Py=Ve(()=>{un();Mn();fi();My();Iy();bt();xi();Sp=72,wp=2.15,Ey=13,Mp=26,Ty=58;OA=16,bp=2.2});function Fy(n){let e=Ke.l1,t=new Et(Lp,Lp,e.wallH),i=xe,a=Lp-xe-1;t.carveRect(i,i,a,a);for(let h=i+3;h<=a-2;h+=4)for(let g=i+3;g<=a-2;g+=4)t.fill(g,h);for(let h=0;h<11;h++){let g=n.chance(.5),y=n.int(5,11),m=n.int(i+2,a-y-2),p=n.int(i+4,a-4),x=n.int(1,y-2);for(let v=0;v<y;v++)v===x||v===x+1||(g?t.fill(m+v,p):t.fill(p,m+v))}let r=i+2,s=a-1;t.carveRect(r-1,s-2,r+2,a);for(let h=0;h<74;h++){let g=n.int(1,3),y=n.int(1,2),m=n.int(i+1,a-g-1),p=n.int(i+1,a-y-1);if(Math.abs(m-r)<4&&Math.abs(p-s)<5)continue;let x=n.chance(.4)?2.4:1.2;t.eachRect(m,p,m+g-1,p+y-1,v=>{t.solid[v]||(t.floorY[v]=x,t.floorMat[v]=ky,t.wallMat[v]=ky)})}let o=t.sealUnreachable(r,s);st(t,r,a,2,{id:gt,target:{zone:"hub",portal:"to_l1"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"});let l=t.cellCenter(r,s);t.spawn={x:l.x,z:l.z,yaw:0};let u=pi(t,o).filter(h=>t.floorY[t.idx(h.cx,h.cz)]===0),c=mi(u,n,64);st(t,c.cx,c.cz,c.dir,{id:Vt,target:{zone:"l2",portal:gt},label:"EXIT",labelColor:"#5dff9a"}),t.points.exit=[t.cellCenter(c.cx,c.cz)];for(let h=i+1;h<=a;h+=4)for(let g=i+1;g<=a;g+=4){if(t.solid[t.idx(g,h)])continue;let y=n.chance(.8)&&!(Math.abs(g-r)<=2&&Math.abs(h-s)<=3);t.addLight(g,h,{radius:8,power:1.3,on:!y,chan:!y&&n.chance(.25)?1:0})}t.addLight(c.cx,c.cz,{radius:9,power:.9,chan:2,fixture:"bulb"}),t.lights[t.lights.length-1].y=2.6;let f=(h,g)=>t.floorY[t.idx(h,g)]===0;gi(t,o,n,{battery:4},8,8);for(let h of t.objects){if(h.type!=="item")continue;let g=t.cellOf(h.x,h.z);if(t.floorY[t.idx(g.cx,g.cz)]>0){let y=zi(t,o,n,6,f)[0];if(y){let m=t.cellCenter(y.cx,y.cz);h.x=m.x,h.z=m.z}}}let d=zi(t,o,n,4,f).find(h=>o[t.idx(h.cx,h.cz)]<12);if(d){let h=t.cellCenter(d.cx,d.cz);t.objects.push({type:"note",id:"note_l1",x:h.x,z:h.z,title:"M.E.G. supply notice",body:`They come through the ceiling. You hear the tiles go first, then they land.

They are slow. Slower than a walk. And they do not see far: stay about eight metres off and they stay where they fell.

People die trying to squeeze past one. Go round. It gets worse the nearer you are to the red lamp.`})}return t}function zy(){let n=HA,e=0,t=null,i=1,a=[],r=l=>{let u=l.zone.map,c=u.cellOf(l.player.x,l.player.z),f=t&&u.isWalkable(c.cx,c.cz)?t[u.idx(c.cx,c.cz)]:-1;return f<0?1:Math.min(1,f/i)},s=(l,u)=>{let c=l.zone.map,f=l.player,d=[];if(!t)return d;let h=c.cellOf(f.x,f.z);if(!c.isWalkable(h.cx,h.cz))return d;let g=l.rng.int(4,6);for(let x=0;x<g;x++){let v=null;for(let S=0;S<4;S++){let C=h.cx+Ue[S],I=h.cz+Re[S];c.isWalkable(C,I)&&t[c.idx(C,I)]>=0&&t[c.idx(C,I)]<t[c.idx(h.cx,h.cz)]&&(v={cx:C,cz:I})}if(!v)break;h=v}let y=(x,v)=>d.some(S=>Math.hypot(S.x-x,S.z-v)<2*1.5),m=c.cellCenter(h.cx,h.cz);Math.hypot(m.x-f.x,m.z-f.z)>7&&d.push(m);let p=l.playerFlow();for(let x=0;x<60&&d.length<u;x++){let v=h.cx+l.rng.int(-4,4),S=h.cz+l.rng.int(-4,4);if(!c.isWalkable(v,S)||c.floorY[c.idx(v,S)]!==0)continue;let C=p[c.idx(v,S)];if(C<4||C>11)continue;let I=c.cellCenter(v,S);y(I.x,I.z)||d.push(I)}return d},o=l=>{let u=1-r(l),c=u>.75?l.rng.int(2,3):u>.4?l.rng.int(1,2):1,f=s(l,c);if(f.length===0)return;for(let g of f){let y=new Nn(l.render,ty,g.x,g.z);y.dropFrom(l.zone.def.wallH),a.push(y),l.spawn(y)}l.audio.play(Je("sfx_hound_drop","sfx_breaker"),1),l.haptic("warning"),l.glitch(.4),e=.7,a.length===f.length&&l.message("They come through the ceiling. Keep your distance and go round.","warn");let d=l.player,h=a.filter(g=>g.alive);h.sort((g,y)=>Math.hypot(y.x-d.x,y.z-d.z)-Math.hypot(g.x-d.x,g.z-d.z));for(let g=0;g<h.length-VA;g++)h[g].retire()};return{start(l){let u=l.zone.map,c=u.points.exit?.[0];if(l.setObjective("Find the red exit lamp",c??null),c){let f=u.cellOf(c.x,c.z);t=u.distanceField(f.cx,f.cz);let d=u.cellOf(u.spawn.x,u.spawn.z);i=Math.max(1,t[u.idx(d.cx,d.cz)])}},update(l,u){if(u.time>n){let c=r(u);n=u.time+(Dy+(BA-Dy)*c)*u.rng.range(.8,1.2),o(u)}e>0&&(e-=l,u.power=e>0&&Math.sin(u.time*46)>0?.25:1)}}}var Lp,ky,BA,Dy,HA,VA,Uy=Ve(()=>{un();Gr();Wr();Mn();bt();xi();Lp=66,ky=3;BA=20,Dy=8,HA=11,VA=6});function Ec(n,e,t){let i=u=>t.x0+u*t.step,a=u=>t.z0+u*t.step,r=new Uint8Array(t.cols*t.rows),s=(u,c,f)=>{for(let d=0;d<=t.step;d++)n.carve(i(u)+Ue[f]*d,a(c)+Re[f]*d)},o=[[0,t.rows-1]];for(r[(t.rows-1)*t.cols]=1,n.carve(i(0),a(t.rows-1));o.length>0;){let[u,c]=o[o.length-1],f=e.shuffle([0,1,2,3]),d=!1;for(let h of f){let g=u+Ue[h],y=c+Re[h];if(!(g<0||y<0||g>=t.cols||y>=t.rows||r[y*t.cols+g])){r[y*t.cols+g]=1,s(u,c,h),o.push([g,y]),d=!0;break}}d||o.pop()}for(let u=0;u<t.rows;u++)for(let c=0;c<t.cols;c++)c+1<t.cols&&e.chance(t.loops)&&s(c,u,1),u+1<t.rows&&e.chance(t.loops)&&s(c,u,2),e.chance(t.rooms)&&n.carveRect(i(c)-1,a(u)-1,i(c),a(u));let l=[];for(let u=0;u<t.rows;u++)for(let c=0;c<t.cols;c++)l.push({cx:i(c),cz:a(u)});return l}var Cp=Ve(()=>{bt()});function XA(n,e,t){if(!n.isWalkable(e,t)||!n.isFullHeight(e,t))return null;let i=n.isWalkable(e-1,t)&&n.isWalkable(e+1,t)&&n.isSolid(e,t-1)&&n.isSolid(e,t+1),a=n.isWalkable(e,t-1)&&n.isWalkable(e,t+1)&&n.isSolid(e-1,t)&&n.isSolid(e+1,t);return i?!0:a?!1:null}function By(n){let e=Ke.l2,t=xe*2+(Ny-1)*Ip+1,i=new Et(t,t,e.wallH),a=Ec(i,n,{cols:Ny,rows:Oy,step:Ip,x0:xe,z0:xe,loops:n.range(.3,.42),rooms:n.range(.1,.22)}),r=xe,s=xe+(Oy-1)*Ip,o=i.sealUnreachable(r,s);st(i,r,s,2,{id:gt,target:{zone:"hub",portal:"to_l2"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"},2.1);let l=i.cellCenter(r,s);i.spawn={x:l.x,z:l.z,yaw:bc(i,r,s,2)};let u=mi(pi(i,o),n,46);st(i,u.cx,u.cz,u.dir,{id:Vt,target:{zone:"l3",portal:gt},label:"EXIT",labelColor:"#5dff9a"},2.1),i.points.exit=[i.cellCenter(u.cx,u.cz)];for(let m of a)!i.isWalkable(m.cx,m.cz)||!(Math.abs(m.cx-r)+Math.abs(m.cz-s)<4)&&!n.chance(.14)||i.addLight(m.cx,m.cz,{fixture:"bulb",radius:7,power:1.2,chan:n.chance(.4)?1:0});i.addLight(u.cx,u.cz,{fixture:"bulb",radius:7,power:1.1});let c=[],f=(m,p)=>{let x=XA(i,m,p);return x===null||o[i.idx(m,p)]<5||Math.abs(m-u.cx)+Math.abs(p-u.cz)<3||c.some(v=>Math.abs(v.cx-m)+Math.abs(v.cz-p)<5)?!1:(i.objects.push({type:"steam",id:`steam_${c.length}`,cx:m,cz:p,alongX:x}),c.push({cx:m,cz:p}),!0)},d=i.distanceField(u.cx,u.cz),h=[],g={cx:r,cz:s};for(;d[i.idx(g.cx,g.cz)]>0;){let m=null;for(let p=0;p<4;p++){let x=g.cx+Ue[p],v=g.cz+Re[p];i.isWalkable(x,v)&&d[i.idx(x,v)]===d[i.idx(g.cx,g.cz)]-1&&(m={cx:x,cz:v})}if(!m)break;h.push(m),g=m}for(let m=1;m<=Ep;m++)for(let p=Math.floor(h.length*m/(Ep+1));p<h.length&&!f(h[p].cx,h[p].cz);p++);for(let m of zi(i,o,n,6)){if(c.length>=Ep+GA)break;f(m.cx,m.cz)}gi(i,o,n,{battery:3},6,6);let y=zi(i,o,n,3).find(m=>o[i.idx(m.cx,m.cz)]<9);if(y){let m=i.cellCenter(y.cx,y.cz);i.objects.push({type:"note",id:"note_l2",x:m.x,z:m.z,title:"Marker writing on a pipe",body:`The pipes vent steam across the tunnels. Wait for it to stop. Do not walk into it.

It throws you back, and then something comes out of it. There is only one of them, and it is in whichever steam you touched last.

It walks. Turn around and take another tunnel.`})}return i}function Hy(){let n=null,e=!1,t=0,i=[],a=Tp+WA,r=(s,o)=>{n?.alive?n.moveTo(s.obj.x,s.obj.z):(n=new Nn(o.render,ny,s.obj.x,s.obj.z),o.spawn(n)),n.emerge(Ap),n.hunt(o,Ap+7),o.hold(Ap,{x:s.obj.x,z:s.obj.z}),o.audio.play(Je("sfx_steam_figure","sfx_stalker"),1),o.glitch(.9),o.message("Something is in the steam. Go back. Find another way.","warn")};return{start(s){s.setObjective("Find the tunnel exit",s.zone.map.points.exit?.[0]??null),s.zone.objects.forEach(o=>{o.kind==="steam"&&o.def?.type==="steam"&&i.push({obj:o,alongX:o.def.alongX,offset:i.length*2.3%a,blowing:!1})})},update(s,o){let l=o.player;t=Math.max(0,t-s);let u=0;for(let c of i){let f=Math.hypot(c.obj.x-l.x,c.obj.z-l.z),d=(o.time+c.offset)%a,h=d<Tp,g=h?Math.min(1,d/.2):Math.max(0,1-(d-Tp)/.5);o.zone.setSteam(c.obj,g),h&&!c.blowing&&(u=Math.max(u,nt.falloff(f,18))),c.blowing=h;let y=c.alongX?l.x-c.obj.x:l.z-c.obj.z,m=c.alongX?l.z-c.obj.z:l.x-c.obj.x;if(h&&t<=0&&Math.abs(y)<.85&&Math.abs(m)<2/2){t=1.2;let p=y>=0?1:-1;l.push(c.alongX?p:0,c.alongX?0:p,qA),o.flashRed(),o.jolt(.8),o.haptic("heavy"),o.audio.play(Je("sfx_scald","sfx_steam"),1,.85),r(c,o)}}u>.02&&o.audio.play("sfx_steam",.85*u,o.rng.range(.85,1.15))},noteClosed(s){if(e)return;let o=s.spotAhead(5,10);o&&(e=!0,s.apparition("stalker",o.x,o.z,{ttl:3,seen:.55,near:3,glow:.16}))}}}var Ny,Oy,Ip,Ep,GA,Tp,WA,qA,Ap,Vy=Ve(()=>{un();fi();Mn();Gr();Wr();bt();xi();Cp();Ny=12,Oy=12,Ip=3,Ep=4,GA=6,Tp=3.8,WA=2.6,qA=3.5,Ap=1.3});function Zy(n){let e=Ke.l3,t=Zs(Gy);if(Gy.some(d=>d.length!==t.w))throw new Error("Level 3 plan rows must all have the same length");let i=new Et(t.w+xe*2,t.h+xe*2,e.wallH),a=d=>t.at(d).map(h=>({cx:h.cx+xe,cz:h.cz+xe})),r=d=>{let h=a(d)[0];if(!h)throw new Error(`Level 3 plan is missing "${d}"`);return h};for(let d=0;d<t.h;d++)for(let h=0;h<t.w;h++)t.get(h,d)!=="#"&&i.carve(h+xe,d+xe);let s=r("S"),o=i.cellCenter(s.cx,s.cz);i.spawn={x:o.x,z:o.z,yaw:0};for(let d of a("o"))i.addLight(d.cx,d.cz,{radius:11,power:1});for(let d of a("r"))i.addLight(d.cx,d.cz,{radius:7.5,power:.55,chan:2,fixture:"bulb"});for(let d of["a","b","c"])for(let h of a(d))i.addLight(h.cx,h.cz,{radius:12,power:1.15,on:!1,group:d,chan:0});let l=r("H");st(i,l.cx,l.cz,2,{id:gt,target:{zone:"hub",portal:"to_l3"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"});let u=r("E");st(i,u.cx,u.cz,2,{id:Vt,target:{zone:"l4",portal:gt},label:"ELEVATOR",labelColor:"#ffb648",locked:!0,doorTex:"prop_elevator"});for(let d of[14,15,16])i.ceilY[i.idx(xe+d,xe+13)]=ZA;let c=i.cellCenter(r("B").cx,r("B").cz);i.objects.push({type:"box",id:"breaker",x:c.x,z:c.z,w:.9,d:.45,h:1.9,tex:"prop_breaker",sideTex:"tex_metal",face:2,prompt:"Close main breaker"});for(let d of ja){let h=r(d),g=i.cellCenter(h.cx,h.cz);i.objects.push({type:"box",id:`gen${d}`,x:g.x,z:g.z,w:1.7,d:1.1,h:1.35,tex:"prop_generator",sideTex:"tex_metal",face:2,prompt:"Start generator"});let y=r(Rp[d]);i.ceilY[i.idx(y.cx,y.cz)]=Wy;let m=i.cellCenter(y.cx,y.cz);i.objects.push({type:"box",id:`door${d}`,x:m.x,z:m.z+2/2-.14,w:2,d:.24,h:Wy,tex:Je("prop_door_maint","prop_door"),sideTex:"tex_metal",face:2,prompt:"Open door"})}i.points.closet=ja.map(d=>i.cellCenter(r(Rp[d]).cx,r(Rp[d]).cz));let f=i.cellCenter(r("n").cx,r("n").cz);return i.objects.push({type:"note",id:"note_l3",x:f.x,z:f.z,title:"Handover sheet under a hard hat",body:`ELEVATOR: NO POWER.

Start all three generators, then close the breaker in here.

DO NOT OPEN THE MAINTENANCE DOORS. Not for any reason.

They open by themselves once the generator in that room is running. Do not wait around. What comes out only walks, but it does not stop.`}),i.objects.push({type:"item",id:"bat_a",item:"battery",x:o.x-6,z:o.z-24},{type:"item",id:"bat_b",item:"battery",x:o.x+18,z:o.z+1},{type:"item",id:"bat_c",item:"battery",x:o.x-22,z:o.z-4}),i}function Yy(){let n={},e=null,t=s=>ja.filter(o=>s.zone.save.flags[`g${o}`]).length,i=(s,o)=>o.zone.map.points.closet[ja.indexOf(s)],a=s=>{let o=s.zone,l=o.save.flags,u=c=>{let f=o.object(c);return f?{x:f.x,z:f.z}:null};if(t(s)<3){let c=s.player,f=null,d=1e9;for(let h of ja){if(l[`g${h}`])continue;let g=o.object(`gen${h}`);if(!g)continue;let y=Math.hypot(g.x-c.x,g.z-c.z);y<d&&(d=y,f={x:g.x,z:g.z})}s.setObjective(`Start the generators (${t(s)}/3)`,f)}else l.breaker?s.setObjective("Take the elevator",s.zone.portalDoor("exit")??u("breaker")):s.setObjective("Close the main breaker",u("breaker"))},r=(s,o,l)=>{let u=o.zone.object(`door${s}`);u&&o.zone.removeObject(u);let c=i(s,o),f=new Nn(o.render,iy,c.x,c.z);if(o.spawn(f),l){f.emerge(Xy),o.hold(Xy,c);let d=Math.hypot(c.x-o.player.x,c.z-o.player.z);o.audio.play(Je("sfx_door_burst","sfx_door_open"),1),o.audio.play("sfx_stalker",.5+.5*nt.falloff(d,30)),o.jolt(.7),o.haptic("heavy"),o.glitch(.9)}return f};return{start(s){let o=s.zone,l=o.save.flags;for(let f of ja){if(!l[`g${f}`])continue;o.setLightGroup(qy[f],!0);let d=o.object(`gen${f}`);d&&(d.prompt=null),r(f,s,!1)}let u=o.object("breaker");l.breaker&&u&&(u.prompt=null),l.breaker&&o.setPortalLocked("exit",!1);let c=o.portalDoor("exit");c&&(c.prompt="Elevator"),a(s)},update(s,o){for(let u of ja)if(n[u]>0&&(n[u]-=s,n[u]<=0)){r(u,o,!0);let c=t(o);o.message(c===1?"The door opened by itself. It walks. Keep moving.":`${c} of them now. Keep moving.`,"warn")}if(e&&(e.left-=s,e.left<=0)){let u=e.thing;e=null,o.kill("You opened the door",`The sheet said not to.
Start the generators instead, and keep moving when the doors open by themselves.`,{face:"stalker",entity:u,lethal:!0})}let l=0;for(let u of ja){if(!o.zone.save.flags[`g${u}`])continue;let c=o.zone.object(`gen${u}`);c&&(l=Math.max(l,nt.falloff(Math.hypot(c.x-o.player.x,c.z-o.player.z),30)))}l>0&&o.audio.loop("loop_generator","sound_effect",l*.8)},interact(s,o){let l=o.zone.save.flags;if(s.id.startsWith("door")&&s.kind==="box"){let u=s.id.slice(4);return e||l[`g${u}`]||(e={left:.55,thing:r(u,o,!0)}),!0}if(s.id.startsWith("gen")){let u=s.id.slice(3);return l[`g${u}`]?(o.message("This one is already running."),!0):(l[`g${u}`]=1,s.prompt=null,o.audio.play("sfx_generator_start",.9),o.zone.setLightGroup(qy[u],!0),o.haptic("medium"),n[u]=YA,a(o),!0)}return s.id==="breaker"?l.breaker?!0:t(o)<3?(o.message(`The breaker will not hold. Generators still off: ${3-t(o)}.`,"warn"),!1):(l.breaker=1,s.prompt=null,o.audio.play("sfx_breaker",.9),o.audio.play("sfx_elevator",.8),o.zone.setPortalLocked("exit",!1),o.message("Breaker closed. The elevator is open. Go.","good"),o.haptic("success"),o.jolt(.4),a(o),!0):(s.kind==="door"&&o.message("The elevator has no power.","warn"),!1)}}}var Gy,ZA,Wy,qy,Rp,ja,YA,Xy,$y=Ve(()=>{Mn();un();fi();Gr();Wr();bt();xi();Gy=["######x############y####z######","#.......#.............#.......#","#.1.a...#......b......#...c.3.#","#.......#.............#.......#","#...a...#......2......#...c...#","#.......#.............#.......#","###...###......b......###...###","#.......#.............#.......#","#.......###....#.....##.......#","#....r.........#..............#","#.......#......#......#...r...#","#.......#.............#.......#","#########.....r.......#########","#.......######...######.......#","#....r..#.....o.......#..r....#","#.......#........B....#.......#","#..............n..............#","#.......#......S......#.......#","#.......#.....o.......#.......#","#########..H.......E..#########","###############################"],ZA=2.3,Wy=2.2,qy={1:"a",2:"b",3:"c"},Rp={1:"x",2:"y",3:"z"},ja=["1","2","3"],YA=.9,Xy=1.3});function Jy(n){let e=Ke.l4,t=new Et(Pp,Pp,e.wallH),i=xe,a=Pp-xe-1;t.carveRect(i,i,a,a);for(let h=i+3;h<=a-3;h+=5)for(let g=i+3;g<=a-3;g+=5){if(n.chance(.35))continue;let y=n.int(0,3),m=n.int(3,5),p=n.int(1,m-2);for(let x=0;x<m;x++){let v=g+Ue[y]*x,S=h+Re[y]*x;if(v<=i||S<=i||v>=a||S>=a)break;x===p?t.ceilY[t.idx(v,S)]=kp:t.fill(v,S)}}let r=i+3,s=a-1;t.carveRect(r-1,s-2,r+1,a),t.eachRect(r-1,s-2,r+1,a,h=>{t.ceilY[h]=e.wallH});for(let h=0;h<20;h++){let g=n.int(i+2,a-6),y=n.int(i+2,a-5);if(Math.abs(g-r)<5&&Math.abs(y-s)<6)continue;let m=n.chance(.5);for(let p=0;p<5;p++){let x=t.idx(m?g+p:g,m?y:y+p);if(t.solid[x]||(t.floorY[x]=Ky),p%2===0){let v=t.idx(m?g+p:g+1,m?y+1:y+p);t.solid[v]||(t.floorY[v]=Ky)}}}let o=t.sealUnreachable(r,s);for(let h=i;h<=a;h++)for(let g=i;g<=a;g++){let y=t.idx(g,h);if(t.solid[y]||t.floorY[y]>0||t.isFullHeight(g,h))continue;let m=t.isSolid(g-1,h)&&t.isSolid(g+1,h),p=t.isSolid(g,h-1)&&t.isSolid(g,h+1);!m&&!p&&(t.ceilY[y]=e.wallH)}st(t,r,a,2,{id:gt,target:{zone:"hub",portal:"to_l4"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"},kp);let l=t.cellCenter(r,s);t.spawn={x:l.x,z:l.z,yaw:0};let u=pi(t,o).filter(h=>!(h.cx===r&&h.cz===a)),c=mi(u,n,50);st(t,c.cx,c.cz,c.dir,{id:Vt,target:{zone:"l6",portal:gt},label:"STAIRS \u25BC",labelColor:"#5dff9a"},kp),t.points.exit=[t.cellCenter(c.cx,c.cz)];for(let h=i+1;h<=a;h+=3)for(let g=i+1;g<=a;g+=3){if(t.solid[t.idx(g,h)]||!t.isFullHeight(g,h))continue;let y=n.chance(.9)&&!(Math.abs(g-r)<=2&&Math.abs(h-s)<=3);t.addLight(g,h,{radius:10,power:.62,on:!y,chan:!y&&n.chance(.5)?1:0})}t.addLight(c.cx,c.cz,{radius:7,power:.7,chan:2,fixture:"bulb"});let f=(h,g)=>t.floorY[t.idx(h,g)]===0;gi(t,o,n,{battery:jy},12,$A);for(let h of t.objects){if(h.type!=="item")continue;let g=t.cellOf(h.x,h.z);if(f(g.cx,g.cz))continue;let y=zi(t,o,n,10,f)[0];if(!y)continue;let m=t.cellCenter(y.cx,y.cz);h.x=m.x,h.z=m.z}let d=t.cellCenter(r,s-2);return t.objects.push({type:"note",id:"note_l4",x:d.x,z:d.z,title:"Sticky note on a partition",body:`Nothing comes in here. The power is nearly gone, that is all.

There are a few batteries left in the office. Your map marks every one of them. They are far apart: do not burn more light fetching one than it gives you.

If your flashlight dies further down, come back here through the Hub. Whatever you leave behind will still be here.

Below: no lights at all.`}),t}function Qy(){let n=!1,e=t=>t.zone.objects.filter(i=>i.active&&i.kind==="item").length;return{start(t){t.setObjective("Collect batteries, then take the stairs",t.zone.map.points.exit?.[0]??null),t.run.officeBatteries=e(t)},pickup(t,i,a){let r=e(a);if(a.run.officeBatteries=r,a.message(r>0?`${r} more on this floor. Check the map.`:"That was the last one on this floor.",r>0?"info":"warn"),!n&&r<=jy-2){let s=a.spotAhead(6,11);s&&(n=!0,a.apparition("stalker",s.x,s.z,{ttl:4,seen:.6,near:3.5,glow:.2}))}}}}var Pp,kp,Ky,jy,$A,e_=Ve(()=>{un();bt();xi();Pp=60,kp=2.2,Ky=1.3,jy=5,$A=15});function a_(n){let e=Ke.l5,t=Zs(t_);if(t_.some(h=>h.length!==t.w))throw new Error("Level 5 plan rows must all have the same length");let i=new Et(t.w+xe*2,t.h+xe*2,e.wallH),a=h=>t.at(h).map(g=>({cx:g.cx+xe,cz:g.cz+xe})),r=h=>{let g=a(h)[0];if(!g)throw new Error(`Level 5 plan is missing "${h}"`);return g};for(let h=0;h<t.h;h++)for(let g=0;g<t.w;g++)t.get(g,h)!=="#"&&i.carve(g+xe,h+xe);let s=r("S"),o=i.cellCenter(s.cx,s.cz);i.spawn={x:o.x,z:o.z,yaw:0},a("o").forEach((h,g)=>i.addLight(h.cx,h.cz,{radius:8,power:.8,chan:g%2===0?1:0}));let l=r("e");st(i,l.cx,l.cz,0,{id:Vt,target:{zone:"fun",portal:"from_l5"},label:"BACK TO THE PARTY",labelColor:"#5dff9a"},qr),i.points.exit=[i.cellCenter(l.cx,l.cz)];let u=Je("prop_door_weird","prop_door");i.points.right=[];for(let h of KA){let g=a(h),y=n.int(0,g.length-1);g.forEach((m,p)=>{i.ceilY[i.idx(m.cx,m.cz)]=qr;let x=i.cellCenter(m.cx,m.cz);i.objects.push({type:"box",id:`door_${h}_${p}`,x:x.x,z:x.z+2/2-.14,w:2,d:.24,h:qr,tex:u,sideTex:"tex_fun_wall",face:2}),i.objects.push({type:"quad",id:`sign_${h}_${p}`,cx:m.cx,cz:m.cz+1,dir:0,w:.5,h:.62,y:2.52,tex:"prop_poster_fun",flipU:p===y,emissive:.22}),p===y&&(i.points.right.push({x:x.x,z:x.z}),i.addLight(m.cx,m.cz+1,{radius:4.2,power:1.3,chan:2,fixture:"bulb",on:!1,group:i_}))})}let c=r("X"),f=i.cellCenter(c.cx,c.cz);i.points.last=[f],i.addLight(c.cx,c.cz,{radius:6,power:.7,chan:1});let d=2*1.5-.14;return i.objects.push({type:"box",id:"last_n",x:f.x,z:f.z-d,w:2,d:.24,h:qr,tex:u,sideTex:"tex_fun_wall",face:2},{type:"box",id:"last_s",x:f.x,z:f.z+d,w:2,d:.24,h:qr,tex:u,sideTex:"tex_fun_wall",face:0},{type:"box",id:"last_e",x:f.x+d,z:f.z,w:.24,d:2,h:qr,tex:u,sideTex:"tex_fun_wall",face:3},{type:"box",id:"last_w",x:f.x-d,z:f.z,w:.24,d:2,h:qr,tex:u,sideTex:"tex_fun_wall",face:1}),i}function r_(){let n=[],e=[],t=!1,i=(a,r)=>r.some(s=>Math.hypot(s.x-a.x,s.z-(a.z-.12))<1.2);return{start(a){let r=(a.run.l5Visits??0)+1;a.run.l5Visits=r;for(let s of a.zone.objects)s.kind==="box"&&(s.id.startsWith("door_")?n.push(s):s.id.startsWith("last_")&&e.push(s));a.setObjective("Pick a door"),r>=2?(a.zone.setLightGroup(i_,!0),a.message("You have been here before. This time one door in each wall is lit.","good")):a.message("=)  Three walls, three doors in each. One is right.","warn")},update(a,r){let s=r.player,o=r.zone.map.points.right??[];if(t){for(let l of e)if(!(Math.hypot(l.x-s.x,l.z-s.z)>n_)){r.kill("=)",`Every door in that room is the wrong one.
The right door is the one under the backwards writing.`,{face:"partygoer",lethal:!0});return}return}for(let l of n)if(l.active&&!(s.z<l.z||s.z-l.z>n_||Math.abs(s.x-l.x)>2/2)){if(i(l,o)){r.zone.removeObject(l),r.audio.play("sfx_door_open",.8),r.haptic("success"),r.message("It opens.","good");continue}if(s.hp>1)r.kill("=)","Wrong door.",{face:"partygoer"}),s.push(0,1,jA),r.audio.play(Je("sfx_wrong_door","sfx_partygoer"),1),r.message("=(  Wrong door. The next wrong one is the last.","warn");else{t=!0;let u=r.zone.map.points.last?.[0];if(!u)return;s.place(u.x,u.z,s.yaw,r.zone),r.blink(),r.hold(.9),r.glitch(1),r.audio.play("sfx_noclip",.8),r.audio.play(Je("sfx_wrong_door","sfx_partygoer"),1),r.setObjective("=)"),r.message("=)  Wrong again. Pick a door.","warn")}return}}}}var t_,qr,KA,n_,jA,i_,s_=Ve(()=>{Mn();un();bt();xi();t_=["#################","#....e....#######","#....o....#######","##3##3##3########","#.........#######","#....o....##...##","#.........##.X.##","##2##2##2###...##","#.........#######","#....o....#######","#.........#######","##1##1##1########","#.........#######","#....o....#######","#....S....#######","#################"],qr=2.15,KA=["1","2","3"],n_=1.15,jA=4,i_="hint"});var JA,Tc,o_=Ve(()=>{Mn();fs();fi();$a();JA=5.5,Tc=class extends hi{constructor(t,i,a,r){let s=oi.wretch;super(t,"ent_wretch",s.width,s.height,i,a);E(this,"mouth",r);E(this,"slam",0);E(this,"lunge",0);E(this,"homeX");E(this,"homeZ");this.homeX=i,this.homeZ=a}get present(){return!1}rattle(t,i=1){let a=Math.hypot(t.player.x-this.x,t.player.z-this.z);this.lunge=1,this.slam=t.rng.range(1,2.2),t.audio.play(Je("sfx_cage","sfx_locked"),i*(.45+.55*nt.falloff(a,14)),.6),t.audio.play("sfx_wretch",i*.7*nt.falloff(a,16)),t.jolt(.6*i*nt.falloff(a,9)),a<7&&t.haptic("heavy")}update(t,i){let a=i.player,r=Math.hypot(a.x-this.homeX,a.z-this.homeZ);this.slam-=t,r<JA&&this.slam<=0&&this.rattle(i),this.lunge=Math.max(0,this.lunge-t*3.2);let s=Math.sin(Math.min(1,this.lunge)*Math.PI)*.6,o=this.mouth.x-this.homeX,l=this.mouth.z-this.homeZ,u=Math.hypot(o,l)||1;this.x=this.homeX+o/u*s,this.z=this.homeZ+l/u*s,this.sync(i)}}});function a2(n,e){let t=[];for(let i=2;i<n.h-2;i++)for(let a=2;a<n.w-2;a++){let r=e[n.idx(a,i)];if(!(r<0||!n.isFullHeight(a,i)))for(let s=0;s<4;s=s+1){let o=a+Ue[s],l=i+Re[s];if(o<2||l<2||o>=n.w-2||l>=n.h-2||!n.isSolid(o,l))continue;let u=!0;for(let c=-1;c<=1&&u;c++)for(let f=-1;f<=1;f++){if(f===0&&c===0)continue;let d=o+f,h=l+c;if(!(Math.abs(d-a)+Math.abs(h-i)<=1)&&(!n.inb(d,h)||n.solid[n.idx(d,h)]===0)){u=!1;break}}u&&t.push({cx:a,cz:i,dir:s,dist:r})}}return t}function c_(n){let e=Ke.l6,t=xe*2+(l_-1)*Dp+1,i=new Et(t,t,e.wallH);Ec(i,n,{cols:l_,rows:u_,step:Dp,x0:xe,z0:xe,loops:.3,rooms:.12});let a=xe,r=xe+(u_-1)*Dp;i.carveRect(a,r-1,a+1,r);let s=i.sealUnreachable(a,r);st(i,a,r,2,{id:gt,target:{zone:"hub",portal:"to_l6"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"},2.1);let o=i.cellCenter(a,r);i.spawn={x:o.x,z:o.z,yaw:bc(i,a,r,2)};let l=mi(pi(i,s),n,50);st(i,l.cx,l.cz,l.dir,{id:Vt,target:{zone:"pool",portal:gt},label:"EXIT",labelColor:"#5dff9a"},2.1),i.points.exit=[i.cellCenter(l.cx,l.cz)],i.addLight(a,r,{fixture:"bulb",radius:7,power:1}),i.addLight(l.cx,l.cz,{fixture:"bulb",radius:9,power:1.4});let u=a2(i,s).filter(d=>d.dist>=8&&Math.abs(d.cx-l.cx)+Math.abs(d.cz-l.cz)>4),c=[];i.points.cage=[],i.points.cageMouth=[];for(let d of e2){let h=d*l.dist,g=null;for(let p of u)c.some(x=>Math.abs(x.cx-p.cx)+Math.abs(x.cz-p.cz)<7)||(!g||Math.abs(p.dist-h)<Math.abs(g.dist-h))&&(g=p);if(!g)break;c.push(g);let y=g.cx+Ue[g.dir],m=g.cz+Re[g.dir];i.carve(y,m),i.ceilY[i.idx(y,m)]=QA,i.objects.push({type:"cage",id:`cage_${c.length-1}`,cx:y,cz:m,dir:(g.dir+2)%4}),i.addLight(y,m,{fixture:"bulb",radius:4.5,power:.5,chan:2}),i.lights[i.lights.length-1].y=1.9,i.points.cage.push(i.cellCenter(y,m)),i.points.cageMouth.push(i.cellCenter(g.cx,g.cz))}gi(i,s,n,{battery:4},4,8);let f=i.cellCenter(a+1,r-1);return i.objects.push({type:"item",id:"start_battery",item:"battery",x:f.x,z:f.z},{type:"note",id:"note_l6",x:f.x-1.2,z:f.z,title:"M.E.G. warning scratched into the wall",body:`Power is restricted on this level. No flashlight holds a beam: it fires once and the light dies away. Each flash costs charge.

The things down here are kept in cages. Find the cages first; the way out is past them.

They are blind. They hear running, and footsteps up close. If they get out, do not run.

If one takes you it puts you in a cage. The cages open from the inside. It will not bother a third time.`}),i}function d_(){let n=[],e=[],t=0,i=0,a=!1,r=null,s=l=>{let u=l.zone.save.flags.seen??0,c=l.zone.map.points.exit?.[0]??null;u<2&&n[u]?l.setObjective(u===0?"Follow the signal":"Follow the signal to the next one",n[u].mouth):l.setObjective("Reach the lit exit",c)},o=(l,u)=>{l.zone.save.flags.burst=1;for(let c of n){l.zone.removeObject(c.bars),c.wretch&&(c.wretch.alive=!1),c.wretch=null;let f=new Nn(l.render,ay,c.at.x,c.at.z);u&&f.emerge(.9),e.push(f),l.spawn(f)}u&&(l.audio.play(Je("sfx_cage_break","sfx_breaker"),1),l.audio.play("sfx_wretch",1),l.jolt(.8),l.haptic("heavy"),l.glitch(1),l.message("The cages are open. They hear you run. Walk.","warn"))};return{start(l){let u=l.zone.map,c=l.zone.save.flags,f=u.points.cage??[],d=u.points.cageMouth??[];f.forEach((g,y)=>{let m=l.zone.object(`cage_${y}`);if(!m)return;let p={bars:m,at:g,mouth:d[y],wretch:null};c.burst||(p.wretch=new Tc(l.render,g.x,g.z,d[y]),l.spawn(p.wretch)),n.push(p)});let h=u.points.exit?.[0];if(h){let g=u.cellOf(h.x,h.z);r=u.distanceField(g.cx,g.cz)}c.burst&&o(l,!1),s(l)},update(l,u){let c=u.zone.save.flags,f=u.player;t===0&&u.time>1.2?(t=1,u.message("Power is restricted on this level.","warn")):t===1&&u.time>5.5&&(t=2,u.message("Your flashlight only flashes here. Tap it to see.","warn"));let d=c.seen??0,h=d<2?n[d]:void 0;if(h&&Math.hypot(h.at.x-f.x,h.at.z-f.z)<4.6&&u.zone.map.lineOfSight(f.x,f.z,h.mouth.x,h.mouth.z)&&(c.seen=d+1,h.wretch?.rattle(u,1),u.sting(.8),u.glitch(.6),u.message(d===0?"Something is kept in there. The signal moves on.":"Another. The way out is marked now.","warn"),s(u)),!c.burst&&r){let g=u.zone.map.cellOf(f.x,f.z),y=u.zone.map.isWalkable(g.cx,g.cz)?r[u.zone.map.idx(g.cx,g.cz)]:-1;y>=0&&y<=t2&&o(u,!0)}},flash(l){if(i++,a||i<i2)return;let u=l.spotAhead(2.4,2.4);u&&(a=!0,l.apparition("wretch",u.x,u.z,{ttl:1.6,seen:1.6,near:1,sting:!1}),l.audio.play("sfx_wretch",1),l.sting(.75),l.haptic("heavy"),l.jolt(.8))},caught(l,u){let c=u.zone.save.flags,f=c.caged??0;if(f>=n2)return u.kill("It did not bother with the cage",`Twice it put you away. The third time it kept you.
When they are loose, walk, and stand still when one is close.`,{...l,lethal:!0}),!0;let d=u.player,h=null,g=1e9;for(let y of n){let m=Math.hypot(y.at.x-d.x,y.at.z-d.z);m<g&&(g=m,h=y)}if(!h)return!1;c.caged=f+1,u.scare("wretch"),d.place(h.at.x,h.at.z,Math.atan2(-(h.mouth.x-h.at.x),-(h.mouth.z-h.at.z)),u.zone),u.blink(),u.zone.restoreObject(h.bars),h.bars.prompt="Open cage",u.hold(1.1),u.audio.play(Je("sfx_cage","sfx_locked"),1,.7);for(let y of e)y.release(u);return u.message(f===0?"It shut you in a cage. Open it. It will do this once more.":"Caged again. Open it. Next time it will not bother.","warn"),!0},interact(l,u){return l.kind!=="cage"||!l.prompt?!1:(l.prompt=null,u.zone.removeObject(l),u.audio.play(Je("sfx_cage_open","sfx_door_open"),.9),u.haptic("medium"),!0)}}}var l_,u_,Dp,QA,e2,t2,n2,i2,f_=Ve(()=>{Mn();un();o_();Gr();Wr();bt();xi();Cp();l_=12,u_=12,Dp=3,QA=2.2,e2=[.28,.55,.74,.9],t2=25,n2=2,i2=4});function sl(n,e,t){if(!n.inb(e,t))return!1;let i=t*n.w+e;return n.solid[i]===0&&(n.flags[i]&Ei)!==0}var r2,s2,o2,l2,u2,c2,d2,f2,h2,Ac,h_=Ve(()=>{Ya();fi();Gs();Mn();nl();bt();$a();r2=new ki(1.8,3.8).rotateX(-Math.PI/2),s2=1,o2=2.7,l2=3,u2=.6,c2=4,d2=6,f2=2.5,h2=.95;Ac=class extends il{constructor(t){super(0,0);E(this,"mesh");E(this,"mat");E(this,"state","deep");E(this,"wet",0);E(this,"dry",0);E(this,"cooldown",2);E(this,"fade",0);E(this,"field",null);E(this,"fieldTimer",0);E(this,"ripple",0);E(this,"held",0);E(this,"goal",{cx:0,cz:0});this.mat=Hv(t.shared),this.mesh=new At(r2,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}get present(){return this.state!=="deep"}release(t){return this.letGo(t),this.sink(6),!0}letGo(t){t.player.speedMul=1,t.setBlind(0),this.held=0}sink(t){this.state="deep",this.cooldown=t,this.wet=0,this.dry=0,this.threat=0}waterField(t){let i=new Int32Array(t.w*t.h).fill(-1),a=new Int32Array(t.w*t.h),r=0,s=0,o=this.goal.cz*t.w+this.goal.cx;for(i[o]=0,a[s++]=o;r<s;){let l=a[r++],u=l%t.w,c=l/t.w|0;for(let f=0;f<4;f++){let d=u+Ue[f],h=c+Re[f];if(!sl(t,d,h))continue;let g=h*t.w+d;i[g]===-1&&(i[g]=i[l]+1,a[s++]=g)}}return i}surface(t,i){let a=t.zone.map,r=t.player,s=-1,o=-1e9;for(let u=0;u<i.length;u++){let c=i[u];if(c<c2)continue;let f=(u%a.w+.5)*2,d=((u/a.w|0)+.5)*2,h=-Math.abs(c-d2)+(t.playerSees(f,d,1)?2:0)+t.rng.next();h>o&&(o=h,s=u)}if(s<0)return!1;this.x=(s%a.w+.5)*2,this.z=((s/a.w|0)+.5)*2,this.yaw=Math.atan2(-(r.x-this.x),-(r.z-this.z)),this.state="hunting",this.dry=0,this.ripple=0;let l=.35+.5*nt.falloff(Math.hypot(r.x-this.x,r.z-this.z),20);return Ti("sfx_lurker")?t.audio.play("sfx_lurker",l):t.audio.play("step_water",l,.55),t.haptic("warning"),!0}swimLine(t,i,a){let r=i-this.x,s=a-this.z,o=Math.ceil(Math.hypot(r,s)/.5);for(let l=1;l<=o;l++){let u=l/o;if(!sl(t,Math.floor((this.x+r*u)/2),Math.floor((this.z+s*u)/2)))return!1}return!0}swim(t,i,a){let r=i.zone.map,s=i.player,o=s.inWater?s.x:(this.goal.cx+.5)*2,l=s.inWater?s.z:(this.goal.cz+.5)*2;if(!this.swimLine(r,o,l)){let p=Math.floor(this.x/2),x=Math.floor(this.z/2),v=r.inb(p,x)&&a[x*r.w+p]>=0?a[x*r.w+p]:1e9;for(let S=0;S<4;S++){let C=p+Ue[S],I=x+Re[S];if(!sl(r,C,I))continue;let L=a[I*r.w+C];L>=0&&L<v&&(v=L,o=(C+.5)*2,l=(I+.5)*2)}}let u=o-this.x,c=l-this.z,f=Math.hypot(u,c);if(f<.05)return;let d=Math.min(f,o2*t),h=this.x+u/f*d,g=this.z+c/f*d;if(!sl(r,Math.floor(h/2),Math.floor(g/2)))return;this.x=h,this.z=g;let m=Math.atan2(-u,-c)-this.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),this.yaw+=m*Jt(6,t)}update(t,i){let a=i.zone.map,r=i.player,s=a.cellOf(r.x,r.z);if(r.inWater&&sl(a,s.cx,s.cz)?((s.cx!==this.goal.cx||s.cz!==this.goal.cz)&&(this.goal=s,this.field=null),this.wet+=t,this.dry=0):(this.wet=0,this.dry+=t),this.fieldTimer-=t,(!this.field||this.fieldTimer<=0)&&(this.field=this.waterField(a),this.fieldTimer=.3),this.state==="deep")this.cooldown-=t,this.fade=Math.max(0,this.fade-t*1.6),this.cooldown<=0&&this.wet>s2&&!this.surface(i,this.field)&&(this.cooldown=1);else{this.fade=Math.min(1,this.fade+t*1.4),this.state==="hunting"&&this.swim(t,i,this.field);let o=Math.hypot(r.x-this.x,r.z-this.z);this.threat=r.inWater?Math.max(.3,1-o/12):.2,this.ripple-=t,this.ripple<=0&&(this.ripple=1.1,i.audio.play("step_water",.5*nt.falloff(o,14),.6)),this.state==="holding"?(this.x+=(r.x-this.x)*Jt(10,t),this.z+=(r.z-this.z)*Jt(10,t),this.held-=t,this.threat=1,r.inWater?this.held<=0&&(this.letGo(i),i.kill("Pulled under",`Once it has hold of you there are three seconds to climb out.
Cross near an island, and run.`,{face:"lurker",entity:this}),this.state==="holding"&&this.sink(6)):(this.letGo(i),this.sink(5),i.message("You tore free.","good"))):r.inWater&&o<h2&&(this.state="holding",this.held=l2,r.speedMul=u2,i.setBlind(1),i.flashRed(),i.jolt(.9),i.haptic("heavy"),i.glitch(.8),i.audio.play(Je("sfx_drag","sfx_jumpscare"),.9,.8),i.message("It has you. Get out of the water!","warn")),this.state==="hunting"&&this.dry>f2&&this.sink(3)}this.mat.uniforms.uOpacity.value=this.fade*.88,this.mesh.visible=this.fade>.02,this.mesh.position.set(this.x,a.waterY+.015,this.z),this.mesh.rotation.y=this.yaw}dispose(){super.dispose(),this.mat.dispose()}}});function g_(n){let e=Ke.pool,t=new Et(Fp,Fp,e.wallH);t.waterY=-.28;let i=xe,a=Fp-xe-1;t.carveRect(i,i,a,a);let r=i+3,s=a-1;for(let y=0;y<10;y++){let m=y%2===0,p=n.int(i+5,a-5),x=n.int(i,i+8),v=n.int(a-8,a);for(let S=x;S<=v;S++){let C=m?S:p,I=m?p:S;Math.abs(C-r)<3&&Math.abs(I-s)<4||((S-x)%5<2?t.ceilY[t.idx(C,I)]=p2:t.fill(C,I))}}for(let y=i+1;y<=a-1;y+=3)for(let m=i+1;m<=a-1;m+=3)n.chance(.42)&&!(Math.abs(m-r)<2&&Math.abs(y-s)<3)&&t.fill(m,y);let o=[];for(let y=0;y<16;y++){let m=n.int(6,11),p=n.int(5,9),x=n.int(i+1,a-m-1),v=n.int(i+1,a-p-1);x<r+4&&v+p>s-5||(o.push({x0:x,z0:v,x1:x+m-1,z1:v+p-1}),t.eachRect(x,v,x+m-1,v+p-1,(S,C,I)=>{if(t.solid[S])return;let L=C===x||I===v||C===x+m-1||I===v+p-1;t.floorY[S]=Math.min(t.floorY[S],L?Rc:p_),t.flags[S]|=Ei,t.ceilY[S]=e.wallH}))}let l=[];for(let y of m2){let m=i+y,p=m+m_-1;t.eachRect(i,m,a,p,(v,S,C)=>{t.solid[v]||(t.floorY[v]=Math.min(t.floorY[v],C===m||C===p?Rc:p_),t.flags[v]|=Ei)});let x=m+(m_>>1);for(let v=i+n.int(2,5);v<=a-2;v+=n.int(7,10))t.solid[t.idx(v,x)]||t.eachRect(v-1,x-1,v+1,x+1,(S,C,I)=>{t.solid[S]||(C===v&&I===x?(t.floorY[S]=0,t.flags[S]&=~Ei):t.floorY[S]=Rc)});for(let v=i+3;v<=a;v+=8)l.push({cx:v,cz:x})}let u=t.sealUnreachable(r,s);st(t,r,a,2,{id:gt,target:{zone:"hub",portal:"to_pool"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"},2.4);let c=t.cellCenter(r,s);t.spawn={x:c.x,z:c.z,yaw:0};let f=pi(t,u).filter(y=>t.floorY[t.idx(y.cx,y.cz)]===0&&y.cz<i+g2),d=mi(f,n,48);st(t,d.cx,d.cz,d.dir,{id:Vt,target:{zone:"fun",portal:gt}},2.4);let h=t.cellCenter(d.cx,d.cz);t.points.exit=[h],t.eachRect(d.cx-2,d.cz-2,d.cx+2,d.cz+2,(y,m,p)=>{t.isWalkable(m,p)&&(t.floorY[y]=Math.min(t.floorY[y],Rc),t.flags[y]|=Ei)});for(let y=i+2;y<=a;y+=5)for(let m=i+2;m<=a;m+=5){let p=Math.min(a,m+n.int(-1,1)),x=Math.min(a,y+n.int(-1,1));if(t.solid[t.idx(p,x)])continue;let v=t.cellCenter(p,x),S=Math.hypot(v.x-h.x,v.z-h.z);S<18||t.addLight(p,x,{fixture:"none",radius:17,power:S<30?.75:1.75})}for(let y of o){let m=Math.floor((y.x0+y.x1)/2),p=Math.floor((y.z0+y.z1)/2);t.solid[t.idx(m,p)]||(t.addLight(m,p,{fixture:"none",radius:10,power:1.1,chan:2}),t.lights[t.lights.length-1].y=.4)}for(let y of l)t.solid[t.idx(y.cx,y.cz)]||Math.hypot((y.cx+.5)*2-h.x,(y.cz+.5)*2-h.z)<18||(t.addLight(y.cx,y.cz,{fixture:"none",radius:9,power:.9,chan:2}),t.lights[t.lights.length-1].y=.4);t.addLight(d.cx,d.cz,{fixture:"none",radius:5,power:.35,chan:2}),gi(t,u,n,{battery:2},8,10);let g=t.cellCenter(r,s-3);return t.objects.push({type:"note",id:"note_pool",x:g.x,z:g.z,title:"Laminated sign, half peeled",body:`NO SWIMMING.

It lives in the water and cannot leave it. It is faster than you can wade. Only running beats it.

If it takes hold you will barely see and you will be slow. You have three seconds to reach the tiles and climb out. After that it costs you.

Cross where there is an island to stop on.`}),t}function x_(){let n=!1;return{start(e){e.setObjective("Cross the water to the darkest pool",e.zone.map.points.exit?.[0]??null),e.spawn(new Ac(e.render))},update(e,t){!n&&t.player.inWater&&(n=!0,t.message("The water is warm. Something moves under it. Run.","warn"))}}}var Fp,p2,p_,Rc,m2,m_,g2,v_=Ve(()=>{un();h_();bt();xi();Fp=64,p2=3.2,p_=-1,Rc=-.5,m2=[10,24,38],m_=6,g2=8});function S_(n){let e=Ke.run,t=new Et(xe*2+Ja,xe*2+y_,e.wallH),i=xe,a=xe+Ja-1,r=xe+y_-1,s=xe;t.carveRect(i,s,a,r);let o=1,l=0,u=0,c=0;t.points.riser=[],t.points.rock=[];let f=(g,y)=>t.cellCenter(i+g,y);for(let g=r-7;g>s+5;g-=n.int(3,5)){if(l++,l>=2&&g<r-12){if(l=0,(u+c)%2===0){let p=Math.max(0,Math.min(Ja-1,o+n.int(-1,1)));for(let x=0;x<Ja;x++){if(x===p)continue;let v=f(x,g);t.objects.push({type:"box",id:`riser_${u}_${x}`,x:v.x,z:v.z,w:1.98,d:.8,h:zp,tex:"tex_run_wall",sideTex:"tex_run_wall",face:2})}t.points.riser.push(f(1,g)),o=p,u++}else{for(let p=0;p<Ja;p++){let x=f(p,g);t.objects.push({type:"box",id:`rock_${c}_${p}`,x:x.x,z:x.z,w:1.5,d:1.5,h:Up,tex:Je("prop_rock","tex_concrete_wall"),sideTex:Je("prop_rock","tex_concrete_wall"),face:2})}t.points.rock.push(f(1,g)),c++}continue}let y=Math.max(0,Math.min(Ja-1,o+n.int(-1,1))),m=n.chance(.4);for(let p=0;p<Ja;p++){if(p===y||!m&&p!==(y+1)%Ja)continue;let x=t.idx(i+p,g);t.floorY[x]=n.chance(.5)?1.2:2,t.floorMat[x]=__,t.wallMat[x]=__}o=y}let d=i+1;st(t,d,r,2,{id:gt,target:{zone:"hub",portal:"to_run"},label:"\u2190 THE HUB",labelColor:"#c9c2a8"}),st(t,d,s,0,{id:Vt,target:null,label:"EXIT",labelColor:"#ffffff"});let h=t.cellCenter(d,r-1);t.spawn={x:h.x,z:h.z,yaw:0},t.points.exit=[t.cellCenter(d,s)],t.points.chaser=[t.cellCenter(d,r+1)];for(let g=r-1;g>s+3;g-=3)t.addLight(d,g,{radius:8,power:1.2,chan:1});return t.addLight(d,s+1,{radius:10,power:1.6,chan:2}),t}function w_(){let n=null,e=!1,t=0,i=!1,a=[],r=[],s=(o,l,u,c)=>u.map((f,d)=>{let h=o.zone.objects.filter(g=>g.id.startsWith(`${l}_${d}_`));for(let g of h)o.zone.liftObject(g,c);return{z:f.z,parts:h,t:-1,falling:null,done:!1}});return{start(o){o.setObjective("RUN",o.zone.map.points.exit?.[0]??null),a.push(...s(o,"riser",o.zone.map.points.riser??[],-zp)),r.push(...s(o,"rock",o.zone.map.points.rock??[],o.zone.def.wallH+Up));for(let l of r)for(let u of l.parts)u.mesh.visible=!1},update(o,l){let u=l.zone.map,c=l.player,f=u.points.exit?.[0],d=u.points.chaser?.[0];if(!(!f||!d)){t>0&&(t-=o,t<=0&&(l.power=1)),!e&&l.time>1&&(e=!0,l.message("Something is behind you. Do not look back.","warn"),l.audio.play("sfx_chaser",.9),l.haptic("heavy")),!n&&l.time>x2&&(n=new Nn(l.render,sy,d.x,d.z),l.spawn(n));for(let h of a){if(h.done)continue;if(h.t<0){if(c.z-h.z>_2)continue;h.t=0,l.audio.play(Je("sfx_wall_rise","sfx_breaker"),.9,1.2),l.jolt(.45),l.haptic("medium")}h.t+=o;let g=Math.min(1,h.t/w2);for(let y of h.parts)l.zone.liftObject(y,-zp*(1-g));g>=1&&(h.done=!0)}for(let h of r){if(h.done)continue;if(h.t<0){if(c.z-h.z>S2)continue;h.t=0;let p=null;for(let x of h.parts)(!p||Math.abs(x.x-c.x)<Math.abs(p.x-c.x))&&(p=x);h.falling=p,l.audio.play("sfx_locked",.9,.6),l.haptic("warning")}let g=h.falling;if(!g){h.done=!0;continue}h.t+=o;let y=Math.min(1,h.t/M2);if(l.zone.liftObject(g,(l.zone.def.wallH-Up)*(1-y*y)),y<1)continue;h.done=!0;let m=Math.hypot(g.x-c.x,g.z-c.z);l.audio.play(Je("sfx_rock","sfx_breaker"),.5+.5*nt.falloff(m,20),.8),l.jolt(.8*nt.falloff(m,14)),m<b2&&(l.kill("Crushed",`The ceiling is coming down in there.
When you hear it let go, change lane.`),c.push(c.x-g.x||1,c.z-g.z,1.6))}if(n){let h=Math.abs(d.z-f.z),g=1-Math.abs(c.z-f.z)/h;!i&&g>v2&&(i=!0,t=y2,l.power=.04,l.audio.play("sfx_chaser",1),l.haptic("heavy"),l.jolt(.7),l.glitch(.9));let y=Math.hypot(n.x-c.x,n.z-c.z),m=1+.1*g;y<3.5?m*=.86:y>24&&(m*=1.3),n.speedMul=m,l.setStatus(`${Math.round(y)} m BEHIND YOU`)}}}}}var y_,Ja,__,x2,v2,y2,zp,Up,_2,S2,w2,M2,b2,M_=Ve(()=>{Mn();un();fi();Gr();Wr();bt();xi();y_=72,Ja=3,__=3,x2=4.5,v2=.5,y2=.9,zp=1.7,Up=1.2,_2=8.5,S2=6.2,w2=.35,M2=.8,b2=1.15});var Np,b_=Ve(()=>{gy();Sy();Py();Uy();Vy();$y();e_();s_();f_();v_();M_();Np={hub:{generate:yy,logic:_y},l0:{generate:Ay,logic:Ry},l1:{generate:Fy,logic:zy},l2:{generate:By,logic:Hy},l3:{generate:Zy,logic:Yy},l4:{generate:Jy,logic:Qy},l5:{generate:a_,logic:r_},l6:{generate:c_,logic:d_},pool:{generate:g_,logic:x_},fun:{generate:py,logic:my},run:{generate:S_,logic:w_}}});function Cn(n){let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)}var L2,C2,I2,L_,Pc,C_=Ve(()=>{Ya();Mn();fs();Ta();un();fi();Gs();Dv();Wv();$a();hu();qv();nl();Zv();ey();bt();b_();L2={carpet:"step_carpet",concrete:"step_concrete",tile:"step_tile"},C2={fun:[{item:"key",object:"key"}]},I2={battery:"Battery",keycard:"Keycard",key:"Key"},L_="Read again";Pc=class{constructor(e){E(this,"player",new vc);E(this,"audio");E(this,"render");E(this,"live",{yaw:0,markerBearing:null,markerDist:0,voidFade:0,danger:0,fear:0,hurt:0,blind:0,flash:0,glitch:0,stamina:100,clock:0,prompt:null});E(this,"frameListeners",new Set);E(this,"rng",new Ws(1));E(this,"time",0);E(this,"power",1);E(this,"run",{});E(this,"explore",!1);E(this,"renderer");E(this,"scene",new cc);E(this,"camera",new Ln(70,1,.08,80));E(this,"shared");E(this,"bank");E(this,"store");E(this,"input");E(this,"opts");E(this,"lastZone");E(this,"reachedIndex");E(this,"current",null);E(this,"logic",{});E(this,"entities",[]);E(this,"saves",{});E(this,"snapshot",null);E(this,"explored",new Uint8Array(0));E(this,"clearColor",new qe);E(this,"pixelHeight",800);E(this,"probe",new N);E(this,"fovNow",ce.fov);E(this,"powerNow",1);E(this,"hazeNow",1);E(this,"runSeed",0);E(this,"runSeconds",0);E(this,"deaths",0);E(this,"batteriesUsed",0);E(this,"torchDied",!1);E(this,"fullItem",null);E(this,"readNotes",new Set);E(this,"noteOpenedAt",0);E(this,"darkWarned",!1);E(this,"armedPortal",null);E(this,"flow",null);E(this,"lastCell",{cx:0,cz:0});E(this,"flowTimer",0);E(this,"exploreTimer",0);E(this,"hudTimer",0);E(this,"whisperTimer",12);E(this,"cardTimer",0);E(this,"messageId",0);E(this,"messages",[]);E(this,"objective",null);E(this,"marker",null);E(this,"status",null);E(this,"target",null);E(this,"dirty",!0);E(this,"aspect",1);E(this,"fadeIn",0);E(this,"dying",null);E(this,"invuln",0);E(this,"holdLeft",0);E(this,"holdAim",null);E(this,"blind",0);E(this,"pendingWarp",null);E(this,"glitchNext",6);E(this,"glitchLeft",0);E(this,"glitchSpan",1);E(this,"officeHinted",new Set);E(this,"prepared",null);E(this,"shake",0);E(this,"torchJam",0);E(this,"nearest",1e9);E(this,"scareId",0);E(this,"scareLeft",0);E(this,"strobeAge",99);E(this,"strobeCooldown",0);this.opts=e,this.store=e.store,this.input=e.input,this.renderer=new uc({canvas:e.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setClearColor(0,1),this.shared=Fv(),this.bank=new yc(t=>e.assets.image(t),this.renderer.capabilities.getMaxAnisotropy()),this.render={shared:this.shared,bank:this.bank},this.audio=new nt(e.assets),this.camera.rotation.order="YXZ",this.lastZone=e.progress.lastZone,this.reachedIndex=e.progress.reached}get halted(){return this.dying!==null||this.store.getState().phase!=="playing"}get zone(){if(!this.current)throw new Error("no zone is loaded");return this.current}setMuted(e){this.audio.master=e?0:ce.volume,e&&this.audio.silence()}resize(e,t,i){e<=0||t<=0||(this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.aspect=e/t,this.pixelHeight=t*i,this.resizeGlow(),this.updateProjection(),this.dirty=!0)}updateProjection(e=0){let t=(ce.fov+e)*Math.PI/180,i=2*Math.atan(Math.tan(t/2)/this.aspect)*180/Math.PI;this.camera.fov=Nt(i,ce.minVerticalFov,ce.maxVerticalFov),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix()}prepare(e){if(this.store.getState().phase!=="title"||this.current||this.prepared?.id===e)return;this.discardPrepared();let t=Math.floor(Math.random()*2147483647),i=Ke[e],a=new Ws(i.seed+t);this.bank.nextGeneration();let r=Np[e].generate(a),s=new al(i,r,this.shared,this.bank,{taken:[],flags:{}});this.scene.add(s.group),s.applyEnvironment(),this.renderer.setClearColor(s.hazeColor(this.clearColor),1),this.camera.far=s.viewDistance,this.camera.position.set(r.spawn.x,r.floorAt(r.spawn.x,r.spawn.z)+ce.eyeHeight,r.spawn.z),this.camera.rotation.set(0,r.spawn.yaw,0),this.updateProjection(),this.resizeGlow(s),this.renderer.render(this.scene,this.camera),this.scene.remove(s.group),this.prepared={id:e,seed:t,rng:a,zone:s}}discardPrepared(){this.prepared&&(this.prepared.zone.dispose(),this.prepared=null)}start(e,t=!1){t&&(this.reachedIndex=0,this.lastZone=null),this.runSeed=this.prepared?.id===e?this.prepared.seed:Math.floor(Math.random()*2147483647),this.saves={},this.runSeconds=0,this.deaths=0,this.batteriesUsed=0,this.run={},this.officeHinted.clear();let i=this.player;i.sanity=100,i.stamina=100,i.battery=100,i.flashlight=!1,i.batteries=1,i.hp=ce.maxHp,i.keyItems.clear(),this.torchDied=!1,this.readNotes.clear(),this.enterZone(e,null),this.setPhase("playing")}pause(){this.store.getState().phase==="playing"&&this.setPhase("paused")}resume(){this.store.getState().phase==="paused"&&this.setPhase("playing")}returnToHub(){let e=this.current?.def.id,t=this.store.getState().phase;if(!e||e==="hub"||t!=="playing"&&t!=="paused")return;let i=e==="l5"?"fun":e;for(let a of e==="l5"?["l5","fun"]:[e])this.abandon(a);this.player.flashlight=!1,this.audio.play("sfx_noclip",.8),this.enterZone("hub",{portal:`to_${i}`,lateral:0,relYaw:0}),this.fadeIn=1,this.setPhase("playing")}abandon(e){let t=this.saves[e];if(!t)return;let i=C2[e]??[];t.flags={},t.taken=t.taken.filter(a=>!i.some(r=>r.object===a));for(let a of i)this.player.keyItems.delete(a.item)}get abandonable(){let e=this.current?.def.id;return!e||e==="hub"?null:e==="l5"?"fun":e}quitToTitle(){this.unloadZone(),this.dying=null,this.clearScare(),this.setPhase("title")}retry(){let e=this.current?.def.id??this.store.getState().zoneId,t=this.snapshot;if(t){let i=this.player;i.batteries=t.batteries,i.battery=Math.max(t.battery,40),i.keyItems.clear();for(let a of t.keyItems)i.keyItems.add(a);this.saves[e]={taken:[...t.save.taken],flags:{...t.save.flags}}}this.player.sanity=100,this.player.stamina=100,this.player.flashlight=!1,this.player.hp=ce.maxHp,this.torchDied=!1,this.enterZone(e,null),this.setPhase("playing")}closeNote(e=!1){!e&&performance.now()-this.noteOpenedAt<ce.noteGuardMs||this.store.getState().note&&(this.store.set({note:null}),this.current&&this.store.getState().phase==="playing"&&this.logic.noteClosed?.(this))}async lockPointer(){let e=await hf(this.renderer.domElement);return e&&(this.store.getState().phase!=="playing"||this.store.getState().note!==null)?(document.exitPointerLock(),!1):e}setPhase(e){e!=="playing"&&(this.audio.silence(),this.input.reset(),document.pointerLockElement&&document.exitPointerLock()),this.dirty=!0,this.store.set({phase:e}),this.syncHud(!0)}unloadZone(){for(let e of this.entities)e.dispose();this.entities=[],this.current?.dispose(),this.current=null,this.logic={},this.target=null}enterZone(e,t){var f;this.unloadZone();let i=Ke[e],a=Np[e];this.bank.nextGeneration();let r,s=this.prepared;if(s&&s.id===e&&s.seed===this.runSeed&&!this.saves[e])this.prepared=null,this.rng=s.rng,r=s.zone,this.saves[e]=r.save;else{this.discardPrepared(),this.rng=new Ws(i.seed+this.runSeed);let d=a.generate(this.rng);r=new al(i,d,this.shared,this.bank,(f=this.saves)[e]??(f[e]={taken:[],flags:{}}))}let o=r.map,l=r.save;this.current=r,this.scene.add(r.group),r.applyEnvironment(),this.renderer.setClearColor(r.hazeColor(this.clearColor),1),this.camera.far=r.viewDistance,this.updateProjection(this.fovNow-ce.fov),this.resizeGlow(),this.explored=new Uint8Array(o.w*o.h);for(let d of r.objects)d.kind==="note"&&this.readNotes.has(`${e}:${d.id}`)&&(d.prompt=L_);this.fullItem=null,this.darkWarned=!1,this.live.prompt=null,this.dying=null,this.clearScare(),this.invuln=0,this.holdLeft=0,this.holdAim=null,this.blind=0,this.pendingWarp=null,this.live.flash=0,this.shake=0,this.torchJam=0,this.nearest=1e9,this.strobeAge=99,this.strobeCooldown=0;let u=this.player;if(u.speedMul=1,Pn.indexOf(e)>this.reachedIndex&&(u.hp=ce.maxHp),i.torch==="strobe"&&(u.flashlight=!1),t){let d=o.portal(t.portal),h=this.portalEdge(d),g=(d.dir+2)%4,y=-Re[g],m=Ue[g],p=ce.portalDepth-.05;u.place(h.x+Ue[d.dir]*p+y*t.lateral,h.z+Re[d.dir]*p+m*t.lateral,Bo[g]+t.relYaw,r),this.armedPortal=d.id}else u.place(o.spawn.x,o.spawn.z,o.spawn.yaw,r),this.armedPortal=null,this.fadeIn=1;let c=t?o.portal(t.portal):o.cellOf(u.x,u.z);this.lastCell={cx:c.cx,cz:c.cz},this.snapshot={batteries:u.batteries,battery:u.battery,keyItems:[...u.keyItems],save:{taken:[...l.taken],flags:{...l.flags}}},this.time=0,this.power=1,this.powerNow=1,this.hazeNow=1,this.setObjective(null),this.setStatus(null),this.messages=[],this.pushMessages(),this.flow=null,this.flowTimer=0,this.logic=a.logic(),this.logic.start?.(this),Pn.includes(e)&&this.rememberZone(e),this.cardTimer=4.2,this.store.set({zoneId:e,card:{name:i.name,title:i.title},note:null,death:null,mapOpen:!1,prompt:null,torchMode:i.torch}),this.syncHud(!0)}resizeGlow(e=this.current){e?.group.traverse(t=>{if(!(t instanceof Bs))return;let i=t.material;i instanceof Ht&&i.uniforms.uPixelScale&&(i.uniforms.uPixelScale.value=this.pixelHeight*.5)})}lightAt(e,t){return this.zone.bake.sample(e,t)*this.powerNow}playerSees(e,t,i=.6){let a=this.player,r=Math.atan2(-(e-a.x),-(t-a.z));return Math.abs(Fi(r-a.yaw))>i?!1:this.zone.map.lineOfSight(a.x,a.z,e,t)}reached(e){return Pn.indexOf(e)<=this.reachedIndex}playerFlow(){if(!this.flow){let e=this.zone.map,t=Math.floor(this.player.x/2),i=Math.floor(this.player.z/2);e.isWalkable(t,i)&&(this.lastCell={cx:t,cz:i}),this.flow=e.distanceField(this.lastCell.cx,this.lastCell.cz)}return this.flow}message(e,t="info"){this.messages.some(i=>i.text===e)||(this.messages.push({id:++this.messageId,text:e,tone:t,ttl:4.5}),this.messages.length>3&&this.messages.shift(),this.pushMessages())}pushMessages(){this.store.set({messages:this.messages.map(({id:e,text:t,tone:i})=>({id:e,text:t,tone:i}))})}setObjective(e,t=null){e&&e!==this.objective&&this.objective!==null&&this.audio.play("sfx_objective",.5),this.objective=e,this.marker=t,this.store.set({objective:e})}setStatus(e){this.status=e,this.store.set({status:e})}showNote(e,t){this.audio.play("sfx_paper",.7),this.noteOpenedAt=performance.now(),this.input.reset(),this.store.set({note:{title:e,body:t}}),document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock()}kill(e,t,i={}){if(this.halted||this.explore)return;let a=this.player;if(!i.lethal){if(this.invuln>0||this.logic.caught?.(i,this)||this.halted||this.invuln>0)return;if(a.hp>1){this.wound(i);return}}a.hp=0,this.deaths++;let r=i.entity;this.dying={left:ce.deathScareSeconds,title:e,text:t,aim:r?Math.atan2(-(r.x-a.x),-(r.z-a.z)):null},this.input.reset(),this.showScare(i.face??null,"grab",ce.deathScareSeconds*1e3),this.audio.play("sfx_jumpscare",1),i.face&&this.audio.play(oi[i.face].voice,1),this.haptic("error"),this.shake=1,this.syncHud(!0)}wound(e){let t=this.player;t.hp--,this.invuln=ce.hurtInvulnSeconds,e.entity?.release(this),t.stamina=Math.max(t.stamina,70),t.exhausted=!1,this.torchJam=1,this.showScare(e.face??null,"flash",520),this.sting(.95),e.face&&this.audio.play(oi[e.face].voice,1),this.haptic("heavy"),this.shake=1,this.glitch(.6),this.message("You are hurt. The next one ends the tape.","warn"),this.syncHud(!0)}scare(e){this.halted||(this.showScare(e,"flash",460),this.sting(.85),this.audio.play(oi[e].voice,.9),this.haptic("heavy"),this.shake=Math.max(this.shake,.8))}apparition(e,t,i,a){this.spawn(new xc(this.render,e,t,i,a))}spotAhead(e,t){let i=this.player,a=this.zone.map,r=a.floorAt(i.x,i.z);for(let s of[0,.2,-.2,.42,-.42]){let o=-Math.sin(i.yaw+s),l=-Math.cos(i.yaw+s);for(let u=t;u>=e;u-=1){let c=a.cellOf(i.x+o*u,i.z+l*u);if(!a.isWalkable(c.cx,c.cz))continue;let f=u>=3?a.cellCenter(c.cx,c.cz):{x:i.x+o*u,z:i.z+l*u};if(!(Math.abs(a.floorAt(f.x,f.z)-r)>.3)&&this.playerSees(f.x,f.z,.62)&&!(u<3&&!xp(a,i.x,i.z,f.x,f.z,.4)))return f}}return null}jolt(e){this.shake=Math.max(this.shake,Nt(e,0,1))}sting(e){Ti("sfx_scare")?this.audio.play("sfx_scare",e):this.audio.play("sfx_jumpscare",e,1.18)}hold(e,t){this.holdLeft=Math.max(this.holdLeft,e),this.holdAim=t??null,this.invuln=Math.max(this.invuln,e)}blink(){this.fadeIn=1,this.flow=null}warp(e){this.pendingWarp=e}setBlind(e){this.blind=Nt(e,0,1)}flashRed(){this.live.flash=1}glitch(e){this.glitchLeft=this.glitchSpan=Math.max(this.glitchLeft,e),this.glitchNext=ce.glitchEveryMin+Cn(this.runSeconds*3.7)*(ce.glitchEveryMax-ce.glitchEveryMin),Ti("sfx_static")&&this.audio.play("sfx_static",.4,.9+Cn(this.runSeconds)*.3)}showScare(e,t,i){this.store.set({scare:{id:++this.scareId,face:e,kind:t,ms:i}}),this.scareLeft=i/1e3+(t==="grab"?.3:.05)}clearScare(){this.scareLeft=0,this.store.set({scare:null})}spawn(e){this.entities.push(e),this.zone.group.add(e.mesh)}haptic(e){this.opts.haptic(e)}addBattery(){let e=this.player;return e.batteries>=ce.maxSpareBatteries?!1:(e.batteries++,e.battery<=0&&this.loadSpareBattery()&&this.torchDied&&(e.flashlight=!0,this.torchDied=!1),this.syncHud(!0),!0)}escape(){this.store.getState().phase==="playing"&&(this.rememberZone(null),this.clearScare(),this.store.set({stats:{seconds:Math.round(this.runSeconds),deaths:this.deaths,batteriesUsed:this.batteriesUsed}}),this.setPhase("ending"),this.audio.loop("mus_ending","music",.8),this.haptic("success"))}rememberZone(e){let t=e?Math.max(this.reachedIndex,Pn.indexOf(e)):0;this.lastZone===e&&this.reachedIndex===t||(this.lastZone=e,this.reachedIndex=t,this.opts.onProgress({lastZone:e,reached:t}))}getMapView(){if(!this.current)return null;let e=[];for(let i of this.entities)i.alive&&i.present&&e.push({x:i.x,z:i.z,hot:i.threat>.3});let t=[];if(this.current.def.mapPickups)for(let i of this.current.objects)i.active&&i.kind==="item"&&t.push({x:i.x,z:i.z});return{map:this.current.map,explored:this.explored,x:this.player.x,z:this.player.z,yaw:this.player.yaw,marker:this.marker,threats:e,clock:this.time,pickups:t}}frame(e){let t=Math.min(e,.05);this.bank.update(t);for(let a of this.input.consumeActions())this.handleAction(a,this.store.getState().phase);let i=this.store.getState().phase;i==="playing"&&this.current?(this.dying?this.stepDying(t):this.store.getState().note||this.step(t),this.dirty=!0):i==="ending"&&this.audio.loop("mus_ending","music",.8),this.audio.update(t),this.scareLeft>0&&(this.scareLeft-=t,this.scareLeft<=0&&this.store.set({scare:null})),this.dirty&&this.current&&(this.renderer.render(this.scene,this.camera),this.dirty=!1);for(let a of this.frameListeners)a()}handleAction(e,t){if(e==="pause"){t==="playing"?this.store.getState().note?this.closeNote(!0):this.pause():t==="paused"&&this.resume();return}if(t!=="playing"||this.dying)return;let i=this.player,a=this.store.getState();if(a.note){e==="interact"&&this.closeNote();return}switch(e){case"interact":this.interact();break;case"flashlight":if(this.zone.def.torch==="strobe"){this.fireStrobe();break}if(!i.flashlight&&i.battery<=0&&!this.loadSpareBattery()){this.message("Flashlight is dead. Find a battery.","warn"),this.audio.play("sfx_flashlight",.5,.8);break}i.flashlight=!i.flashlight,this.torchDied=!1,this.audio.play("sfx_flashlight",.7),this.haptic("light");break;case"sprint":i.exhausted&&this.message("Out of breath.","warn"),this.haptic("light");break;case"map":this.store.set({mapOpen:!a.mapOpen});break}this.syncHud(!0)}fireStrobe(){let e=this.player;if(this.strobeCooldown>0)return;if(e.battery<=0&&!this.loadSpareBattery()){this.message("Flashlight is dead. Find a battery.","warn"),this.audio.play("sfx_flashlight",.5,.8),this.hintOffice();return}let t=e.battery;e.battery=Math.max(0,e.battery-ce.strobeCost),t>20&&e.battery<=20&&(this.haptic("warning"),e.batteries===0&&this.message("Low battery. No spares.","warn")),this.strobeAge=0,this.strobeCooldown=ce.strobeCooldown,e.sanity=Math.min(100,e.sanity+ce.strobeNerve),Ti("sfx_strobe")?this.audio.play("sfx_strobe",.8):this.audio.play("sfx_flashlight",.8,1.25),this.haptic("light"),this.logic.flash?.(this)}stepDying(e){let t=this.dying;if(!t)return;let i=this.player;t.left-=e,this.time+=e,t.aim!==null&&(i.yaw=Fi(i.yaw+Fi(t.aim-i.yaw)*Jt(16,e))),i.pitch+=(.06-i.pitch)*Jt(10,e),this.shake=Math.max(this.shake,.55),this.live.danger=1,this.live.yaw=i.yaw,this.shared.uTime.value=this.time,this.updateCamera(e),!(t.left>0)&&(this.dying=null,this.store.set({death:{title:t.title,text:t.text}}),this.setPhase("dead"),this.audio.play("sfx_death",.8))}step(e){let t=this.zone,i=t.def,a=this.player;this.time+=e,this.runSeconds+=e,this.invuln=Math.max(0,this.invuln-e);let r=this.input.consumeLook();if(this.holdLeft>0){if(this.holdLeft-=e,this.holdAim){let u=Math.atan2(-(this.holdAim.x-a.x),-(this.holdAim.z-a.z));a.yaw=Fi(a.yaw+Fi(u-a.yaw)*Jt(9,e)),a.pitch+=(0-a.pitch)*Jt(6,e)}a.update(e,{x:0,y:0,sprint:!1},t,i.staminaRegenMul)}else a.yaw=Fi(a.yaw+r.dx),a.pitch=Nt(a.pitch+r.dy,-1.3,1.3),a.update(e,{x:this.input.moveX,y:this.input.moveY,sprint:this.input.sprint},t,i.staminaRegenMul);if(a.stepped){let u=a.inWater?"step_water":L2[i.surface],c=a.sprinting?.6:.34;this.audio.play(u,c,.96+Cn(a.stride)*.08)}if(this.glitchNext-=e,this.glitchNext<=0&&this.glitch(ce.glitchSecondsMin+Cn(this.runSeconds)*(ce.glitchSecondsMax-ce.glitchSecondsMin)),this.glitchLeft>0){this.glitchLeft-=e;let u=Nt(this.glitchLeft/this.glitchSpan,0,1);this.live.glitch=Math.sin(Math.PI*u)*(.55+.45*Cn(Math.floor(this.runSeconds*28)))}else this.live.glitch=0;if(this.live.flash*=Math.exp(-4*e),this.live.blind+=(this.blind-this.live.blind)*Jt(this.blind>this.live.blind?9:2.5,e),this.live.hurt=Nt((ce.maxHp-a.hp)/(ce.maxHp-1),0,1),this.flowTimer-=e,this.flowTimer<=0&&(this.flowTimer=.3,this.flow=null),this.powerNow+=(this.power-this.powerNow)*Jt(7,e),this.strobeAge+=e,this.strobeCooldown=Math.max(0,this.strobeCooldown-e),i.torch==="strobe"&&(a.flashlight=!1),this.torchJam=Math.max(0,this.torchJam-e),t.update(e),this.logic.update?.(e,this),this.halted)return;let s=0,o=1e9;for(let u=0;u<this.entities.length;u++){let c=this.entities[u];if(c.alive){if(c.update(e,this),this.halted)return;s=Math.max(s,c.threat),c.alive&&c.present&&(o=Math.min(o,Math.hypot(c.x-a.x,c.z-a.z)))}}if(this.nearest=o,this.pendingWarp){let u=this.pendingWarp;this.pendingWarp=null,this.audio.play("sfx_noclip",.8),this.haptic("medium"),this.enterZone(u,null);return}this.entities.some(u=>!u.alive)&&(this.entities=this.entities.filter(u=>(u.alive||u.dispose(),u.alive))),this.live.danger+=(s-this.live.danger)*Jt(s>this.live.danger?6:1.2,e),this.updateObjects();let l=this.updatePortals();if(!this.halted&&(this.updateVitals(e,l),!this.halted)){if(this.updateExplored(e),this.updateUniforms(e),this.updateAudio(l),this.updateCamera(e),this.fadeIn=Math.max(0,this.fadeIn-e*1.4),this.live.voidFade=Math.max(l,this.fadeIn),this.live.yaw=a.yaw,this.live.fear=1-a.sanity/100,this.live.stamina=a.stamina,this.live.clock=this.runSeconds,this.live.prompt=this.target?this.screenPoint(this.target):null,this.marker){let u=Math.atan2(-(this.marker.x-a.x),-(this.marker.z-a.z));this.live.markerBearing=Fi(u-a.yaw),this.live.markerDist=Math.hypot(this.marker.x-a.x,this.marker.z-a.z)}else this.live.markerBearing=null;if(this.cardTimer>0&&(this.cardTimer-=e,this.cardTimer<=0&&this.store.set({card:null})),this.messages.length>0){let u=!1;for(let c of this.messages)c.ttl-=e,c.ttl<=0&&(u=!0);u&&(this.messages=this.messages.filter(c=>c.ttl>0),this.pushMessages())}this.hudTimer-=e,this.hudTimer<=0&&this.syncHud(!1)}}updateObjects(){let e=this.zone,t=this.player,i=null,a=1e9,r=null,s=!1;for(let o of e.objects){if(!o.active)continue;let l=o.x-t.x,u=o.z-t.z,c=Math.hypot(l,u);if(o.kind==="item"&&c<ce.pickupRadius){this.collect(o)||(s=!0);continue}if(o.kind==="note"&&c<ce.noteRadius&&this.live.danger<.2&&!this.readNotes.has(`${e.def.id}:${o.id}`)&&(r=o),!o.prompt||c>o.reach)continue;let f=c<.6?1:(l*t.forwardX()+u*t.forwardZ())/c;if(f<.35)continue;let d=c-f;d<a&&(a=d,i=o)}s||(this.fullItem=null),i!==this.target?(this.target=i,this.store.set({prompt:i?.prompt??null})):i&&this.store.getState().prompt!==i.prompt&&this.store.set({prompt:i.prompt}),r&&this.openNote(r)}openNote(e){e.def?.type==="note"&&(this.readNotes.add(`${this.zone.def.id}:${e.id}`),e.prompt=L_,this.showNote(e.def.title,e.def.body),this.logic.interact?.(e,this))}screenPoint(e){this.camera.updateMatrixWorld();let t=this.probe.set(e.x,e.y,e.z).project(this.camera);return t.z>1||Math.abs(t.x)>.95||Math.abs(t.y)>.95?null:{x:(t.x+1)/2,y:(1-t.y)/2}}collect(e){if(e.def?.type!=="item")return!1;let t=e.def.item,i=this.player;return t==="battery"&&i.batteries>=ce.maxSpareBatteries?(this.fullItem!==e&&(this.fullItem=e,this.message("Spare batteries full.")),!1):(this.zone.save.taken.push(e.id),this.zone.removeObject(e),this.audio.play("sfx_pickup",.7),this.haptic("light"),this.message(`${I2[t]} picked up`,"good"),t==="battery"?this.addBattery():i.keyItems.add(t),this.logic.pickup?.(t,e,this),this.syncHud(!0),!0)}loadSpareBattery(){let e=this.player;return e.batteries<=0?!1:(e.batteries--,e.battery=100,this.batteriesUsed++,this.audio.play("sfx_battery",.8),this.message(e.batteries>0?`${e.batteries} spares left.`:"Last battery.",e.batteries>0?"good":"warn"),!0)}interact(){let e=this.target;if(!(!e||!e.active)){if(this.haptic("light"),e.def?.type==="note"){this.openNote(e);return}this.logic.interact?.(e,this)||this.audio.play("sfx_locked",.6)}}portalEdge(e){return{x:(e.cx+.5)*2+Ue[e.dir]*(2/2),z:(e.cz+.5)*2+Re[e.dir]*(2/2)}}updatePortals(){let e=this.player,t=0;for(let i of this.zone.map.portals){let a=this.portalEdge(i),r=e.x-a.x,s=e.z-a.z,o=r*Ue[i.dir]+s*Re[i.dir],l=(i.dir+2)%4,u=r*-Re[l]+s*Ue[l];if(!(Math.abs(u)>2/2+.05||o<-2*1.5||o>2*3.2)){if(t=Math.max(t,kv(-.4,ce.portalDepth-.5,o)),this.armedPortal===i.id){o<ce.portalDepth-1.2&&(this.armedPortal=null);continue}if(o>=ce.portalDepth){if(i.target){let c=Fi(e.yaw-Bo[i.dir]),f=r*-Re[i.dir]+s*Ue[i.dir];return this.audio.play("sfx_noclip",.8),this.haptic("medium"),this.enterZone(i.target.zone,{portal:i.target.portal,lateral:f,relYaw:c}),1}return this.escape(),1}}}return t}updateVitals(e,t){let i=this.player,a=this.zone.def;if(i.flashlight){let s=i.battery;i.battery=Math.max(0,i.battery-100/ce.batterySeconds*a.batteryDrainMul*e),s>20&&i.battery<=20&&(this.haptic("warning"),i.batteries===0&&this.message("Low battery. No spares.","warn")),i.battery<=0&&!this.loadSpareBattery()&&(i.flashlight=!1,this.torchDied=!0,this.audio.play("sfx_flashlight",.6,.7),this.message("Flashlight died. Find a battery.","warn"),this.hintOffice())}if(t>.5)return;let r=!a.calm&&!i.flashlight&&this.lightAt(i.x,i.z)<ce.darkLevel;if(i.sanity=Nt(i.sanity+(r?-ce.nerveDrain:ce.nerveRegen)*e,this.explore?1:0,100),i.sanity<=0){this.kill("Lost",`You stayed in the dark too long.
With no battery left, move from light to light.`,{face:"smiler",lethal:!0});return}if(i.sanity>95)this.darkWarned=!1;else if(r&&i.sanity<72&&!this.darkWarned){this.darkWarned=!0;let s=i.battery>0||i.batteries>0;a.torch==="strobe"?this.message(s?"The dark is getting to you. Flash your light.":"The dark is getting to you. Get to a light.","warn"):this.message(s?"Do not stay in the dark. Turn on your light.":"Do not stay in the dark. Get to a light.","warn"),this.haptic("warning")}i.sanity<45&&(this.whisperTimer-=e,this.whisperTimer<=0&&(this.whisperTimer=6+Cn(this.time)*9,this.audio.play("sfx_whisper",.35+(45-i.sanity)/80)))}hintOffice(){let e=this.zone.def.id;this.officeHinted.has(e)||Pn.indexOf(e)<=Pn.indexOf("l4")||this.run.officeBatteries!==0&&(this.officeHinted.add(e),this.message("No batteries left. The office on Level 4 has more: go back through the Hub.","warn"))}updateExplored(e){if(this.exploreTimer-=e,this.exploreTimer>0)return;this.exploreTimer=.25;let t=this.zone.map,i=this.player,a=Math.floor(i.x/2),r=Math.floor(i.z/2),s=this.zone.def.torch==="strobe"&&this.strobeAge>.45&&this.lightAt(i.x,i.z)<ce.darkLevel,o=5;for(let l=r-o;l<=r+o;l++)for(let u=a-o;u<=a+o;u++){if(!t.inb(u,l))continue;let c=t.idx(u,l);if(this.explored[c]||(u-a)**2+(l-r)**2>o*o)continue;(Math.abs(u-a)<=1&&Math.abs(l-r)<=1||!s&&t.lineOfSight(i.x,i.z,(u+.5)*2,(l+.5)*2))&&(this.explored[c]=1)}}updateUniforms(e){let t=this.shared,i=this.zone.def,a=this.player,r=this.time;t.uTime.value=r;let s=Cn(Math.floor(r*2.3)+17)>.62,o=Cn(Math.floor(r*17)),l=1;s?l=o>.45?1:.12:o>.95&&(l=.5),l=1-i.flicker*(1-l);let u=i.id==="run"?1:.72+.28*Math.sin(r*2.6);t.uFlick.value.set(l,u,this.powerNow*(.985+.015*Cn(Math.floor(r*30))));let c=.03+.97*this.powerNow;if(Math.abs(c-this.hazeNow)>.004&&(this.hazeNow=c,this.zone.setHaze(c),this.renderer.setClearColor(this.zone.hazeColor(this.clearColor,c),1)),i.torch==="strobe"){let d=this.strobeAge,h=d<.09?1:Math.exp(-(d-.09)*ce.strobeDecay);t.uFlash.value.set(h<.004?0:7*h,.4,.85,17)}else{let d=0;if(a.flashlight){d=2.4,a.battery<14&&(d*=Cn(Math.floor(r*21))>.3?.75:.25);let h=Nt(1-this.nearest/ce.flickerRange,0,1);h>0&&Cn(Math.floor(r*26)+3)<h*.6&&(d*=.12),this.torchJam>0&&(d*=Cn(Math.floor(r*30)+9)>.72?.5:0)}t.uFlash.value.set(t.uFlash.value.x+(d-t.uFlash.value.x)*Jt(22,e),.9,.97,22)}t.uFlashAim.value.set(Math.sin(r*1.1)*.012+Math.cos(a.stride)*.01*Math.min(1,a.speed/3),Math.sin(r*1.7)*.01-.02);let f=Nt((this.live.fear-.15)/.7,0,1);t.uFx.value.set(.04+f*.09,1-f*.6,this.live.danger*.1),t.uGlitch.value.set(this.live.glitch,Math.floor(this.runSeconds*24))}updateAudio(e){let t=this.zone,i=t.def,a=this.player,r=1-e*.75;this.audio.loop(i.ambience,"music",ce.ambienceVolume*r),i.humVolume>0&&this.audio.loop("loop_hum","sound_effect",i.humVolume*ce.humVolume*this.powerNow*r);let s=0;for(let l of t.objects)l.kind==="radio"&&l.active&&(s=Math.max(s,nt.falloff(Math.hypot(l.x-a.x,l.z-a.z),46)));s>0&&this.audio.loop("loop_radio","sound_effect",s*.9*r);let o=Math.max(this.live.danger,Nt((this.live.fear-.25)/.6,0,1)*.8,this.live.hurt*.55);o>.05&&this.audio.loop("loop_heartbeat","sound_effect",o*.8,1+this.live.danger*.45+this.live.hurt*.35),this.live.danger>.3&&this.audio.loop("loop_chase","sound_effect",(this.live.danger-.3)*1.1)}updateCamera(e){let t=this.player,i=Math.min(1,t.speed/3.2),a=Math.sin(t.stride*2)*.03*i,r=Math.cos(t.stride)*.022*i,s=Nt((this.live.fear-.4)/.6,0,1),o=Math.sin(this.time*.9)*.025*s,l=-t.forwardZ(),u=t.forwardX();this.camera.position.set(t.x+l*r,t.y+t.eye+a,t.z+u*r);let c=this.shake,f=Math.floor(this.time*45),d=c>.002?(Cn(f)-.5)*.11*c:0,h=c>.002?(Cn(f+71)-.5)*.11*c:0,g=c>.002?(Cn(f+139)-.5)*.16*c:0;this.shake=c>.002?c*Math.exp(-4.5*e):0,this.camera.rotation.set(t.pitch+Math.sin(this.time*1.3)*.012*s+d,t.yaw+h,-this.input.moveX*.012*i+o+g);let y=t.sprinting?5:0,m=ce.fov+y,p=this.fovNow;Math.abs(m-p)>.05&&(this.fovNow=p+(m-p)*Jt(8,e),this.updateProjection(this.fovNow-ce.fov))}syncHud(e){this.hudTimer=.12;let t=this.player,i=this.current?.def.torch==="strobe",a={stamina:Math.round(t.stamina),battery:Math.round(t.battery),flashlight:i?this.strobeAge<.3:t.flashlight,sprinting:t.sprinting,hp:t.hp,exhausted:t.exhausted,batteries:t.batteries,danger:Math.round(this.live.danger*10)/10},r=this.store.getState(),s=[...t.keyItems];e||s.length!==r.keyItems.length||s.some((o,l)=>r.keyItems[l]!==o)?this.store.set({...a,keyItems:s}):this.store.set(a)}dispose(){this.audio.silence(),this.unloadZone(),this.bank.dispose(),this.renderer.dispose()}}});var E_={};h1(E_,{default:()=>I_});function I_({assets:n,store:e,input:t,haptic:i,progress:a,onProgress:r,onEngine:s,onError:o}){let l=(0,Xr.useRef)(null),u=(0,Xr.useRef)(null),c=(0,Xr.useRef)(null),f=typeof window<"u"&&window.devicePixelRatio||1,d=Math.min(f,ce.maxPixelRatio),h=Cx({maxPixelRatio:d,minPixelRatio:Math.min(.85,d),targetFps:60}),g=h.pixelRatio;return(0,Xr.useEffect)(()=>{let y=u.current;if(!y)return;let m;try{m=new Pc({canvas:y,assets:n,store:e,input:t,haptic:i,progress:a,onProgress:r})}catch(C){o(C instanceof Error?C:new Error(String(C)));return}c.current=m;let p=a0(y,t,()=>e.getState().phase==="playing"&&e.getState().note===null),x=()=>m.pause();window.addEventListener("blur",x);let v=!1,S=()=>{let C=m.live.glitch;if(C>.05){let I=Math.sin(m.live.clock*91.7)*43758.5453,L=I-Math.floor(I);y.style.transform=`translate3d(${((L-.5)*22*C).toFixed(1)}px, 0, 0) skewX(${((L-.5)*5*C).toFixed(2)}deg)`,v=!0}else v&&(y.style.transform="",v=!1)};return m.frameListeners.add(S),s(m),()=>{m.frameListeners.delete(S),p(),window.removeEventListener("blur",x),s(null),c.current=null,m.dispose()}},[]),(0,Xr.useEffect)(()=>{let y=l.current;if(!y)return;let m=()=>c.current?.resize(y.clientWidth,y.clientHeight,g);m();let p=new ResizeObserver(m);return p.observe(y),()=>p.disconnect()},[g]),Ix({update:y=>{let m=c.current;m&&(m.frame(y),e.getState().phase==="playing"&&h.reportFrame(y))},options:{targetFps:60}}),bx({onHide:()=>c.current?.pause()}),(0,Op.jsx)("div",{ref:l,className:"absolute inset-0 bg-black",children:(0,Op.jsx)("canvas",{ref:u,className:"h-full w-full"})})}var Xr,Op,T_=Ve(()=>{Xr=Ye(tn());Sr();C_();hu();Ta();Op=Ye(Pt())});var B_=Qi(St=>{"use strict";function Gp(n,e){var t=n.length;n.push(e);e:for(;0<t;){var i=t-1>>>1,a=n[i];if(0<kc(a,e))n[i]=e,n[t]=a,t=i;else break e}}function Ui(n){return n.length===0?null:n[0]}function Fc(n){if(n.length===0)return null;var e=n[0],t=n.pop();if(t!==e){n[0]=t;e:for(var i=0,a=n.length,r=a>>>1;i<r;){var s=2*(i+1)-1,o=n[s],l=s+1,u=n[l];if(0>kc(o,t))l<a&&0>kc(u,o)?(n[i]=u,n[l]=t,i=l):(n[i]=o,n[s]=t,i=s);else if(l<a&&0>kc(u,t))n[i]=u,n[l]=t,i=l;else break e}}return e}function kc(n,e){var t=n.sortIndex-e.sortIndex;return t!==0?t:n.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(R_=performance,St.unstable_now=function(){return R_.now()}):(Bp=Date,P_=Bp.now(),St.unstable_now=function(){return Bp.now()-P_});var R_,Bp,P_,Xi=[],Qa=[],T2=1,vi=null,xn=3,zc=!1,Zr=!1,ll=!1,F_=typeof setTimeout=="function"?setTimeout:null,z_=typeof clearTimeout=="function"?clearTimeout:null,k_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Wp(n){for(var e=Ui(Qa);e!==null;){if(e.callback===null)Fc(Qa);else if(e.startTime<=n)Fc(Qa),e.sortIndex=e.expirationTime,Gp(Xi,e);else break;e=Ui(Qa)}}function qp(n){if(ll=!1,Wp(n),!Zr)if(Ui(Xi)!==null)Zr=!0,Zp(Xp);else{var e=Ui(Qa);e!==null&&Yp(qp,e.startTime-n)}}function Xp(n,e){Zr=!1,ll&&(ll=!1,z_(ul),ul=-1),zc=!0;var t=xn;try{for(Wp(e),vi=Ui(Xi);vi!==null&&(!(vi.expirationTime>e)||n&&!O_());){var i=vi.callback;if(typeof i=="function"){vi.callback=null,xn=vi.priorityLevel;var a=i(vi.expirationTime<=e);e=St.unstable_now(),typeof a=="function"?vi.callback=a:vi===Ui(Xi)&&Fc(Xi),Wp(e)}else Fc(Xi);vi=Ui(Xi)}if(vi!==null)var r=!0;else{var s=Ui(Qa);s!==null&&Yp(qp,s.startTime-e),r=!1}return r}finally{vi=null,xn=t,zc=!1}}var Uc=!1,Dc=null,ul=-1,U_=5,N_=-1;function O_(){return!(St.unstable_now()-N_<U_)}function Hp(){if(Dc!==null){var n=St.unstable_now();N_=n;var e=!0;try{e=Dc(!0,n)}finally{e?ol():(Uc=!1,Dc=null)}}else Uc=!1}var ol;typeof k_=="function"?ol=function(){k_(Hp)}:typeof MessageChannel<"u"?(Vp=new MessageChannel,D_=Vp.port2,Vp.port1.onmessage=Hp,ol=function(){D_.postMessage(null)}):ol=function(){F_(Hp,0)};var Vp,D_;function Zp(n){Dc=n,Uc||(Uc=!0,ol())}function Yp(n,e){ul=F_(function(){n(St.unstable_now())},e)}St.unstable_IdlePriority=5;St.unstable_ImmediatePriority=1;St.unstable_LowPriority=4;St.unstable_NormalPriority=3;St.unstable_Profiling=null;St.unstable_UserBlockingPriority=2;St.unstable_cancelCallback=function(n){n.callback=null};St.unstable_continueExecution=function(){Zr||zc||(Zr=!0,Zp(Xp))};St.unstable_forceFrameRate=function(n){0>n||125<n?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U_=0<n?Math.floor(1e3/n):5};St.unstable_getCurrentPriorityLevel=function(){return xn};St.unstable_getFirstCallbackNode=function(){return Ui(Xi)};St.unstable_next=function(n){switch(xn){case 1:case 2:case 3:var e=3;break;default:e=xn}var t=xn;xn=e;try{return n()}finally{xn=t}};St.unstable_pauseExecution=function(){};St.unstable_requestPaint=function(){};St.unstable_runWithPriority=function(n,e){switch(n){case 1:case 2:case 3:case 4:case 5:break;default:n=3}var t=xn;xn=n;try{return e()}finally{xn=t}};St.unstable_scheduleCallback=function(n,e,t){var i=St.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?i+t:i):t=i,n){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=t+a,n={id:T2++,callback:e,priorityLevel:n,startTime:t,expirationTime:a,sortIndex:-1},t>i?(n.sortIndex=t,Gp(Qa,n),Ui(Xi)===null&&n===Ui(Qa)&&(ll?(z_(ul),ul=-1):ll=!0,Yp(qp,t-i))):(n.sortIndex=a,Gp(Xi,n),Zr||zc||(Zr=!0,Zp(Xp))),n};St.unstable_shouldYield=O_;St.unstable_wrapCallback=function(n){var e=xn;return function(){var t=xn;xn=e;try{return n.apply(this,arguments)}finally{xn=t}}}});var V_=Qi((OU,H_)=>{"use strict";H_.exports=B_()});var YM=Qi(ii=>{"use strict";var $S=tn(),ti=V_();function ee(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var KS=new Set,Rl={};function ss(n,e){mo(n,e),mo(n+"Capture",e)}function mo(n,e){for(Rl[n]=e,n=0;n<e.length;n++)KS.add(e[n])}var wa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xm=Object.prototype.hasOwnProperty,A2=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,G_={},W_={};function R2(n){return xm.call(W_,n)?!0:xm.call(G_,n)?!1:A2.test(n)?W_[n]=!0:(G_[n]=!0,!1)}function P2(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function k2(n,e,t,i){if(e===null||typeof e>"u"||P2(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Tn(n,e,t,i,a,r,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=r,this.removeEmptyString=s}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){fn[n]=new Tn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];fn[e]=new Tn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){fn[n]=new Tn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){fn[n]=new Tn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){fn[n]=new Tn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){fn[n]=new Tn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){fn[n]=new Tn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){fn[n]=new Tn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){fn[n]=new Tn(n,5,!1,n.toLowerCase(),null,!1,!1)});var ug=/[\-:]([a-z])/g;function cg(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(ug,cg);fn[e]=new Tn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(ug,cg);fn[e]=new Tn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(ug,cg);fn[e]=new Tn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){fn[n]=new Tn(n,1,!1,n.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Tn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){fn[n]=new Tn(n,1,!1,n.toLowerCase(),null,!0,!0)});function dg(n,e,t,i){var a=fn.hasOwnProperty(e)?fn[e]:null;(a!==null?a.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(k2(e,t,a,i)&&(t=null),i||a===null?R2(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):a.mustUseProperty?n[a.propertyName]=t===null?a.type===3?!1:"":t:(e=a.attributeName,i=a.attributeNamespace,t===null?n.removeAttribute(e):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Ca=$S.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Nc=Symbol.for("react.element"),Ks=Symbol.for("react.portal"),js=Symbol.for("react.fragment"),fg=Symbol.for("react.strict_mode"),vm=Symbol.for("react.profiler"),jS=Symbol.for("react.provider"),JS=Symbol.for("react.context"),hg=Symbol.for("react.forward_ref"),ym=Symbol.for("react.suspense"),_m=Symbol.for("react.suspense_list"),pg=Symbol.for("react.memo"),tr=Symbol.for("react.lazy"),QS=Symbol.for("react.offscreen"),q_=Symbol.iterator;function cl(n){return n===null||typeof n!="object"?null:(n=q_&&n[q_]||n["@@iterator"],typeof n=="function"?n:null)}var zt=Object.assign,$p;function vl(n){if($p===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);$p=e&&e[1]||""}return`
`+$p+n}var Kp=!1;function jp(n,e){if(!n||Kp)return"";Kp=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),r=i.stack.split(`
`),s=a.length-1,o=r.length-1;1<=s&&0<=o&&a[s]!==r[o];)o--;for(;1<=s&&0<=o;s--,o--)if(a[s]!==r[o]){if(s!==1||o!==1)do if(s--,o--,0>o||a[s]!==r[o]){var l=`
`+a[s].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=s&&0<=o);break}}}finally{Kp=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?vl(n):""}function D2(n){switch(n.tag){case 5:return vl(n.type);case 16:return vl("Lazy");case 13:return vl("Suspense");case 19:return vl("SuspenseList");case 0:case 2:case 15:return n=jp(n.type,!1),n;case 11:return n=jp(n.type.render,!1),n;case 1:return n=jp(n.type,!0),n;default:return""}}function Sm(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case js:return"Fragment";case Ks:return"Portal";case vm:return"Profiler";case fg:return"StrictMode";case ym:return"Suspense";case _m:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case JS:return(n.displayName||"Context")+".Consumer";case jS:return(n._context.displayName||"Context")+".Provider";case hg:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case pg:return e=n.displayName||null,e!==null?e:Sm(n.type)||"Memo";case tr:e=n._payload,n=n._init;try{return Sm(n(e))}catch{}}return null}function F2(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Sm(e);case 8:return e===fg?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function mr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ew(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function z2(n){var e=ew(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,r=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return a.call(this)},set:function(s){i=""+s,r.call(this,s)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Oc(n){n._valueTracker||(n._valueTracker=z2(n))}function tw(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ew(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function hd(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function wm(n,e){var t=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function X_(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=mr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function nw(n,e){e=e.checked,e!=null&&dg(n,"checked",e,!1)}function Mm(n,e){nw(n,e);var t=mr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?bm(n,e.type,t):e.hasOwnProperty("defaultValue")&&bm(n,e.type,mr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Z_(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function bm(n,e,t){(e!=="number"||hd(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var yl=Array.isArray;function lo(n,e,t,i){if(n=n.options,e){e={};for(var a=0;a<t.length;a++)e["$"+t[a]]=!0;for(t=0;t<n.length;t++)a=e.hasOwnProperty("$"+n[t].value),n[t].selected!==a&&(n[t].selected=a),a&&i&&(n[t].defaultSelected=!0)}else{for(t=""+mr(t),e=null,a=0;a<n.length;a++){if(n[a].value===t){n[a].selected=!0,i&&(n[a].defaultSelected=!0);return}e!==null||n[a].disabled||(e=n[a])}e!==null&&(e.selected=!0)}}function Lm(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ee(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Y_(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ee(92));if(yl(t)){if(1<t.length)throw Error(ee(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:mr(t)}}function iw(n,e){var t=mr(e.value),i=mr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function $_(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function aw(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Cm(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?aw(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Bc,rw=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,a){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,a)})}:n})(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Bc=Bc||document.createElement("div"),Bc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Bc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Pl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var wl={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},U2=["Webkit","ms","Moz","O"];Object.keys(wl).forEach(function(n){U2.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),wl[e]=wl[n]})});function sw(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||wl.hasOwnProperty(n)&&wl[n]?(""+e).trim():e+"px"}function ow(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,a=sw(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,a):n[t]=a}}var N2=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Im(n,e){if(e){if(N2[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ee(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ee(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ee(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ee(62))}}function Em(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tm=null;function mg(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Am=null,uo=null,co=null;function K_(n){if(n=Kl(n)){if(typeof Am!="function")throw Error(ee(280));var e=n.stateNode;e&&(e=Hd(e),Am(n.stateNode,n.type,e))}}function lw(n){uo?co?co.push(n):co=[n]:uo=n}function uw(){if(uo){var n=uo,e=co;if(co=uo=null,K_(n),e)for(n=0;n<e.length;n++)K_(e[n])}}function cw(n,e){return n(e)}function dw(){}var Jp=!1;function fw(n,e,t){if(Jp)return n(e,t);Jp=!0;try{return cw(n,e,t)}finally{Jp=!1,(uo!==null||co!==null)&&(dw(),uw())}}function kl(n,e){var t=n.stateNode;if(t===null)return null;var i=Hd(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ee(231,e,typeof t));return t}var Rm=!1;if(wa)try{Ys={},Object.defineProperty(Ys,"passive",{get:function(){Rm=!0}}),window.addEventListener("test",Ys,Ys),window.removeEventListener("test",Ys,Ys)}catch{Rm=!1}var Ys;function O2(n,e,t,i,a,r,s,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Ml=!1,pd=null,md=!1,Pm=null,B2={onError:function(n){Ml=!0,pd=n}};function H2(n,e,t,i,a,r,s,o,l){Ml=!1,pd=null,O2.apply(B2,arguments)}function V2(n,e,t,i,a,r,s,o,l){if(H2.apply(this,arguments),Ml){if(Ml){var u=pd;Ml=!1,pd=null}else throw Error(ee(198));md||(md=!0,Pm=u)}}function os(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function hw(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function j_(n){if(os(n)!==n)throw Error(ee(188))}function G2(n){var e=n.alternate;if(!e){if(e=os(n),e===null)throw Error(ee(188));return e!==n?null:n}for(var t=n,i=e;;){var a=t.return;if(a===null)break;var r=a.alternate;if(r===null){if(i=a.return,i!==null){t=i;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===t)return j_(a),n;if(r===i)return j_(a),e;r=r.sibling}throw Error(ee(188))}if(t.return!==i.return)t=a,i=r;else{for(var s=!1,o=a.child;o;){if(o===t){s=!0,t=a,i=r;break}if(o===i){s=!0,i=a,t=r;break}o=o.sibling}if(!s){for(o=r.child;o;){if(o===t){s=!0,t=r,i=a;break}if(o===i){s=!0,i=r,t=a;break}o=o.sibling}if(!s)throw Error(ee(189))}}if(t.alternate!==i)throw Error(ee(190))}if(t.tag!==3)throw Error(ee(188));return t.stateNode.current===t?n:e}function pw(n){return n=G2(n),n!==null?mw(n):null}function mw(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=mw(n);if(e!==null)return e;n=n.sibling}return null}var gw=ti.unstable_scheduleCallback,J_=ti.unstable_cancelCallback,W2=ti.unstable_shouldYield,q2=ti.unstable_requestPaint,Gt=ti.unstable_now,X2=ti.unstable_getCurrentPriorityLevel,gg=ti.unstable_ImmediatePriority,xw=ti.unstable_UserBlockingPriority,gd=ti.unstable_NormalPriority,Z2=ti.unstable_LowPriority,vw=ti.unstable_IdlePriority,Ud=null,Ki=null;function Y2(n){if(Ki&&typeof Ki.onCommitFiberRoot=="function")try{Ki.onCommitFiberRoot(Ud,n,void 0,(n.current.flags&128)===128)}catch{}}var Vi=Math.clz32?Math.clz32:j2,$2=Math.log,K2=Math.LN2;function j2(n){return n>>>=0,n===0?32:31-($2(n)/K2|0)|0}var Hc=64,Vc=4194304;function _l(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function xd(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,a=n.suspendedLanes,r=n.pingedLanes,s=t&268435455;if(s!==0){var o=s&~a;o!==0?i=_l(o):(r&=s,r!==0&&(i=_l(r)))}else s=t&~a,s!==0?i=_l(s):r!==0&&(i=_l(r));if(i===0)return 0;if(e!==0&&e!==i&&(e&a)===0&&(a=i&-i,r=e&-e,a>=r||a===16&&(r&4194240)!==0))return e;if((i&4)!==0&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Vi(e),a=1<<t,i|=n[t],e&=~a;return i}function J2(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Q2(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,a=n.expirationTimes,r=n.pendingLanes;0<r;){var s=31-Vi(r),o=1<<s,l=a[s];l===-1?((o&t)===0||(o&i)!==0)&&(a[s]=J2(o,e)):l<=e&&(n.expiredLanes|=o),r&=~o}}function km(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function yw(){var n=Hc;return Hc<<=1,(Hc&4194240)===0&&(Hc=64),n}function Qp(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Yl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Vi(e),n[e]=t}function eR(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var a=31-Vi(t),r=1<<a;e[a]=0,i[a]=-1,n[a]=-1,t&=~r}}function xg(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Vi(t),a=1<<i;a&e|n[i]&e&&(n[i]|=e),t&=~a}}var ht=0;function _w(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Sw,vg,ww,Mw,bw,Dm=!1,Gc=[],or=null,lr=null,ur=null,Dl=new Map,Fl=new Map,ir=[],tR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Q_(n,e){switch(n){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":Dl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fl.delete(e.pointerId)}}function dl(n,e,t,i,a,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:r,targetContainers:[a]},e!==null&&(e=Kl(e),e!==null&&vg(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),n)}function nR(n,e,t,i,a){switch(e){case"focusin":return or=dl(or,n,e,t,i,a),!0;case"dragenter":return lr=dl(lr,n,e,t,i,a),!0;case"mouseover":return ur=dl(ur,n,e,t,i,a),!0;case"pointerover":var r=a.pointerId;return Dl.set(r,dl(Dl.get(r)||null,n,e,t,i,a)),!0;case"gotpointercapture":return r=a.pointerId,Fl.set(r,dl(Fl.get(r)||null,n,e,t,i,a)),!0}return!1}function Lw(n){var e=Kr(n.target);if(e!==null){var t=os(e);if(t!==null){if(e=t.tag,e===13){if(e=hw(t),e!==null){n.blockedOn=e,bw(n.priority,function(){ww(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function id(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Fm(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Tm=i,t.target.dispatchEvent(i),Tm=null}else return e=Kl(t),e!==null&&vg(e),n.blockedOn=t,!1;e.shift()}return!0}function eS(n,e,t){id(n)&&t.delete(e)}function iR(){Dm=!1,or!==null&&id(or)&&(or=null),lr!==null&&id(lr)&&(lr=null),ur!==null&&id(ur)&&(ur=null),Dl.forEach(eS),Fl.forEach(eS)}function fl(n,e){n.blockedOn===e&&(n.blockedOn=null,Dm||(Dm=!0,ti.unstable_scheduleCallback(ti.unstable_NormalPriority,iR)))}function zl(n){function e(a){return fl(a,n)}if(0<Gc.length){fl(Gc[0],n);for(var t=1;t<Gc.length;t++){var i=Gc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(or!==null&&fl(or,n),lr!==null&&fl(lr,n),ur!==null&&fl(ur,n),Dl.forEach(e),Fl.forEach(e),t=0;t<ir.length;t++)i=ir[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<ir.length&&(t=ir[0],t.blockedOn===null);)Lw(t),t.blockedOn===null&&ir.shift()}var fo=Ca.ReactCurrentBatchConfig,vd=!0;function aR(n,e,t,i){var a=ht,r=fo.transition;fo.transition=null;try{ht=1,yg(n,e,t,i)}finally{ht=a,fo.transition=r}}function rR(n,e,t,i){var a=ht,r=fo.transition;fo.transition=null;try{ht=4,yg(n,e,t,i)}finally{ht=a,fo.transition=r}}function yg(n,e,t,i){if(vd){var a=Fm(n,e,t,i);if(a===null)sm(n,e,i,yd,t),Q_(n,i);else if(nR(a,n,e,t,i))i.stopPropagation();else if(Q_(n,i),e&4&&-1<tR.indexOf(n)){for(;a!==null;){var r=Kl(a);if(r!==null&&Sw(r),r=Fm(n,e,t,i),r===null&&sm(n,e,i,yd,t),r===a)break;a=r}a!==null&&i.stopPropagation()}else sm(n,e,i,null,t)}}var yd=null;function Fm(n,e,t,i){if(yd=null,n=mg(i),n=Kr(n),n!==null)if(e=os(n),e===null)n=null;else if(t=e.tag,t===13){if(n=hw(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return yd=n,null}function Cw(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(X2()){case gg:return 1;case xw:return 4;case gd:case Z2:return 16;case vw:return 536870912;default:return 16}default:return 16}}var rr=null,_g=null,ad=null;function Iw(){if(ad)return ad;var n,e=_g,t=e.length,i,a="value"in rr?rr.value:rr.textContent,r=a.length;for(n=0;n<t&&e[n]===a[n];n++);var s=t-n;for(i=1;i<=s&&e[t-i]===a[r-i];i++);return ad=a.slice(n,1<i?1-i:void 0)}function rd(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Wc(){return!0}function tS(){return!1}function ni(n){function e(t,i,a,r,s){this._reactName=t,this._targetInst=a,this.type=i,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Wc:tS,this.isPropagationStopped=tS,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Wc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Wc)},persist:function(){},isPersistent:Wc}),e}var wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sg=ni(wo),$l=zt({},wo,{view:0,detail:0}),sR=ni($l),em,tm,hl,Nd=zt({},$l,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wg,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==hl&&(hl&&n.type==="mousemove"?(em=n.screenX-hl.screenX,tm=n.screenY-hl.screenY):tm=em=0,hl=n),em)},movementY:function(n){return"movementY"in n?n.movementY:tm}}),nS=ni(Nd),oR=zt({},Nd,{dataTransfer:0}),lR=ni(oR),uR=zt({},$l,{relatedTarget:0}),nm=ni(uR),cR=zt({},wo,{animationName:0,elapsedTime:0,pseudoElement:0}),dR=ni(cR),fR=zt({},wo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),hR=ni(fR),pR=zt({},wo,{data:0}),iS=ni(pR),mR={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gR={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xR={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vR(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=xR[n])?!!e[n]:!1}function wg(){return vR}var yR=zt({},$l,{key:function(n){if(n.key){var e=mR[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=rd(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?gR[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wg,charCode:function(n){return n.type==="keypress"?rd(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?rd(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),_R=ni(yR),SR=zt({},Nd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),aS=ni(SR),wR=zt({},$l,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wg}),MR=ni(wR),bR=zt({},wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),LR=ni(bR),CR=zt({},Nd,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),IR=ni(CR),ER=[9,13,27,32],Mg=wa&&"CompositionEvent"in window,bl=null;wa&&"documentMode"in document&&(bl=document.documentMode);var TR=wa&&"TextEvent"in window&&!bl,Ew=wa&&(!Mg||bl&&8<bl&&11>=bl),rS=" ",sS=!1;function Tw(n,e){switch(n){case"keyup":return ER.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Aw(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Js=!1;function AR(n,e){switch(n){case"compositionend":return Aw(e);case"keypress":return e.which!==32?null:(sS=!0,rS);case"textInput":return n=e.data,n===rS&&sS?null:n;default:return null}}function RR(n,e){if(Js)return n==="compositionend"||!Mg&&Tw(n,e)?(n=Iw(),ad=_g=rr=null,Js=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ew&&e.locale!=="ko"?null:e.data;default:return null}}var PR={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function oS(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!PR[n.type]:e==="textarea"}function Rw(n,e,t,i){lw(i),e=_d(e,"onChange"),0<e.length&&(t=new Sg("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ll=null,Ul=null;function kR(n){Vw(n,0)}function Od(n){var e=to(n);if(tw(e))return n}function DR(n,e){if(n==="change")return e}var Pw=!1;wa&&(wa?(Xc="oninput"in document,Xc||(im=document.createElement("div"),im.setAttribute("oninput","return;"),Xc=typeof im.oninput=="function"),qc=Xc):qc=!1,Pw=qc&&(!document.documentMode||9<document.documentMode));var qc,Xc,im;function lS(){Ll&&(Ll.detachEvent("onpropertychange",kw),Ul=Ll=null)}function kw(n){if(n.propertyName==="value"&&Od(Ul)){var e=[];Rw(e,Ul,n,mg(n)),fw(kR,e)}}function FR(n,e,t){n==="focusin"?(lS(),Ll=e,Ul=t,Ll.attachEvent("onpropertychange",kw)):n==="focusout"&&lS()}function zR(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Od(Ul)}function UR(n,e){if(n==="click")return Od(e)}function NR(n,e){if(n==="input"||n==="change")return Od(e)}function OR(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Wi=typeof Object.is=="function"?Object.is:OR;function Nl(n,e){if(Wi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var a=t[i];if(!xm.call(e,a)||!Wi(n[a],e[a]))return!1}return!0}function uS(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function cS(n,e){var t=uS(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=uS(t)}}function Dw(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Dw(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Fw(){for(var n=window,e=hd();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=hd(n.document)}return e}function bg(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function BR(n){var e=Fw(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Dw(t.ownerDocument.documentElement,t)){if(i!==null&&bg(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var a=t.textContent.length,r=Math.min(i.start,a);i=i.end===void 0?r:Math.min(i.end,a),!n.extend&&r>i&&(a=i,i=r,r=a),a=cS(t,r);var s=cS(t,i);a&&s&&(n.rangeCount!==1||n.anchorNode!==a.node||n.anchorOffset!==a.offset||n.focusNode!==s.node||n.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(a.node,a.offset),n.removeAllRanges(),r>i?(n.addRange(e),n.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var HR=wa&&"documentMode"in document&&11>=document.documentMode,Qs=null,zm=null,Cl=null,Um=!1;function dS(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Um||Qs==null||Qs!==hd(i)||(i=Qs,"selectionStart"in i&&bg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Cl&&Nl(Cl,i)||(Cl=i,i=_d(zm,"onSelect"),0<i.length&&(e=new Sg("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Qs)))}function Zc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var eo={animationend:Zc("Animation","AnimationEnd"),animationiteration:Zc("Animation","AnimationIteration"),animationstart:Zc("Animation","AnimationStart"),transitionend:Zc("Transition","TransitionEnd")},am={},zw={};wa&&(zw=document.createElement("div").style,"AnimationEvent"in window||(delete eo.animationend.animation,delete eo.animationiteration.animation,delete eo.animationstart.animation),"TransitionEvent"in window||delete eo.transitionend.transition);function Bd(n){if(am[n])return am[n];if(!eo[n])return n;var e=eo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in zw)return am[n]=e[t];return n}var Uw=Bd("animationend"),Nw=Bd("animationiteration"),Ow=Bd("animationstart"),Bw=Bd("transitionend"),Hw=new Map,fS="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xr(n,e){Hw.set(n,e),ss(e,[n])}for(Yc=0;Yc<fS.length;Yc++)$c=fS[Yc],hS=$c.toLowerCase(),pS=$c[0].toUpperCase()+$c.slice(1),xr(hS,"on"+pS);var $c,hS,pS,Yc;xr(Uw,"onAnimationEnd");xr(Nw,"onAnimationIteration");xr(Ow,"onAnimationStart");xr("dblclick","onDoubleClick");xr("focusin","onFocus");xr("focusout","onBlur");xr(Bw,"onTransitionEnd");mo("onMouseEnter",["mouseout","mouseover"]);mo("onMouseLeave",["mouseout","mouseover"]);mo("onPointerEnter",["pointerout","pointerover"]);mo("onPointerLeave",["pointerout","pointerover"]);ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VR=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sl));function mS(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,V2(i,e,void 0,n),n.currentTarget=null}function Vw(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],a=i.event;i=i.listeners;e:{var r=void 0;if(e)for(var s=i.length-1;0<=s;s--){var o=i[s],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==r&&a.isPropagationStopped())break e;mS(a,o,u),r=l}else for(s=0;s<i.length;s++){if(o=i[s],l=o.instance,u=o.currentTarget,o=o.listener,l!==r&&a.isPropagationStopped())break e;mS(a,o,u),r=l}}}if(md)throw n=Pm,md=!1,Pm=null,n}function Ct(n,e){var t=e[Vm];t===void 0&&(t=e[Vm]=new Set);var i=n+"__bubble";t.has(i)||(Gw(e,n,2,!1),t.add(i))}function rm(n,e,t){var i=0;e&&(i|=4),Gw(t,n,i,e)}var Kc="_reactListening"+Math.random().toString(36).slice(2);function Ol(n){if(!n[Kc]){n[Kc]=!0,KS.forEach(function(t){t!=="selectionchange"&&(VR.has(t)||rm(t,!1,n),rm(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Kc]||(e[Kc]=!0,rm("selectionchange",!1,e))}}function Gw(n,e,t,i){switch(Cw(e)){case 1:var a=aR;break;case 4:a=rR;break;default:a=yg}t=a.bind(null,e,t,n),a=void 0,!Rm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?n.addEventListener(e,t,{capture:!0,passive:a}):n.addEventListener(e,t,!0):a!==void 0?n.addEventListener(e,t,{passive:a}):n.addEventListener(e,t,!1)}function sm(n,e,t,i,a){var r=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var o=i.stateNode.containerInfo;if(o===a||o.nodeType===8&&o.parentNode===a)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===a||l.nodeType===8&&l.parentNode===a))return;s=s.return}for(;o!==null;){if(s=Kr(o),s===null)return;if(l=s.tag,l===5||l===6){i=r=s;continue e}o=o.parentNode}}i=i.return}fw(function(){var u=r,c=mg(t),f=[];e:{var d=Hw.get(n);if(d!==void 0){var h=Sg,g=n;switch(n){case"keypress":if(rd(t)===0)break e;case"keydown":case"keyup":h=_R;break;case"focusin":g="focus",h=nm;break;case"focusout":g="blur",h=nm;break;case"beforeblur":case"afterblur":h=nm;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=nS;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=lR;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=MR;break;case Uw:case Nw:case Ow:h=dR;break;case Bw:h=LR;break;case"scroll":h=sR;break;case"wheel":h=IR;break;case"copy":case"cut":case"paste":h=hR;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=aS}var y=(e&4)!==0,m=!y&&n==="scroll",p=y?d!==null?d+"Capture":null:d;y=[];for(var x=u,v;x!==null;){v=x;var S=v.stateNode;if(v.tag===5&&S!==null&&(v=S,p!==null&&(S=kl(x,p),S!=null&&y.push(Bl(x,S,v)))),m)break;x=x.return}0<y.length&&(d=new h(d,g,null,t,c),f.push({event:d,listeners:y}))}}if((e&7)===0){e:{if(d=n==="mouseover"||n==="pointerover",h=n==="mouseout"||n==="pointerout",d&&t!==Tm&&(g=t.relatedTarget||t.fromElement)&&(Kr(g)||g[Ma]))break e;if((h||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,h?(g=t.relatedTarget||t.toElement,h=u,g=g?Kr(g):null,g!==null&&(m=os(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(h=null,g=u),h!==g)){if(y=nS,S="onMouseLeave",p="onMouseEnter",x="mouse",(n==="pointerout"||n==="pointerover")&&(y=aS,S="onPointerLeave",p="onPointerEnter",x="pointer"),m=h==null?d:to(h),v=g==null?d:to(g),d=new y(S,x+"leave",h,t,c),d.target=m,d.relatedTarget=v,S=null,Kr(c)===u&&(y=new y(p,x+"enter",g,t,c),y.target=v,y.relatedTarget=m,S=y),m=S,h&&g)t:{for(y=h,p=g,x=0,v=y;v;v=$s(v))x++;for(v=0,S=p;S;S=$s(S))v++;for(;0<x-v;)y=$s(y),x--;for(;0<v-x;)p=$s(p),v--;for(;x--;){if(y===p||p!==null&&y===p.alternate)break t;y=$s(y),p=$s(p)}y=null}else y=null;h!==null&&gS(f,d,h,y,!1),g!==null&&m!==null&&gS(f,m,g,y,!0)}}e:{if(d=u?to(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var C=DR;else if(oS(d))if(Pw)C=NR;else{C=zR;var I=FR}else(h=d.nodeName)&&h.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(C=UR);if(C&&(C=C(n,u))){Rw(f,C,t,c);break e}I&&I(n,d,u),n==="focusout"&&(I=d._wrapperState)&&I.controlled&&d.type==="number"&&bm(d,"number",d.value)}switch(I=u?to(u):window,n){case"focusin":(oS(I)||I.contentEditable==="true")&&(Qs=I,zm=u,Cl=null);break;case"focusout":Cl=zm=Qs=null;break;case"mousedown":Um=!0;break;case"contextmenu":case"mouseup":case"dragend":Um=!1,dS(f,t,c);break;case"selectionchange":if(HR)break;case"keydown":case"keyup":dS(f,t,c)}var L;if(Mg)e:{switch(n){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else Js?Tw(n,t)&&(A="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(Ew&&t.locale!=="ko"&&(Js||A!=="onCompositionStart"?A==="onCompositionEnd"&&Js&&(L=Iw()):(rr=c,_g="value"in rr?rr.value:rr.textContent,Js=!0)),I=_d(u,A),0<I.length&&(A=new iS(A,n,null,t,c),f.push({event:A,listeners:I}),L?A.data=L:(L=Aw(t),L!==null&&(A.data=L)))),(L=TR?AR(n,t):RR(n,t))&&(u=_d(u,"onBeforeInput"),0<u.length&&(c=new iS("onBeforeInput","beforeinput",null,t,c),f.push({event:c,listeners:u}),c.data=L))}Vw(f,e)})}function Bl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function _d(n,e){for(var t=e+"Capture",i=[];n!==null;){var a=n,r=a.stateNode;a.tag===5&&r!==null&&(a=r,r=kl(n,t),r!=null&&i.unshift(Bl(n,r,a)),r=kl(n,e),r!=null&&i.push(Bl(n,r,a))),n=n.return}return i}function $s(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function gS(n,e,t,i,a){for(var r=e._reactName,s=[];t!==null&&t!==i;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,a?(l=kl(t,r),l!=null&&s.unshift(Bl(t,l,o))):a||(l=kl(t,r),l!=null&&s.push(Bl(t,l,o)))),t=t.return}s.length!==0&&n.push({event:e,listeners:s})}var GR=/\r\n?/g,WR=/\u0000|\uFFFD/g;function xS(n){return(typeof n=="string"?n:""+n).replace(GR,`
`).replace(WR,"")}function jc(n,e,t){if(e=xS(e),xS(n)!==e&&t)throw Error(ee(425))}function Sd(){}var Nm=null,Om=null;function Bm(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Hm=typeof setTimeout=="function"?setTimeout:void 0,qR=typeof clearTimeout=="function"?clearTimeout:void 0,vS=typeof Promise=="function"?Promise:void 0,XR=typeof queueMicrotask=="function"?queueMicrotask:typeof vS<"u"?function(n){return vS.resolve(null).then(n).catch(ZR)}:Hm;function ZR(n){setTimeout(function(){throw n})}function om(n,e){var t=e,i=0;do{var a=t.nextSibling;if(n.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(i===0){n.removeChild(a),zl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=a}while(t);zl(e)}function cr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function yS(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),$i="__reactFiber$"+Mo,Hl="__reactProps$"+Mo,Ma="__reactContainer$"+Mo,Vm="__reactEvents$"+Mo,YR="__reactListeners$"+Mo,$R="__reactHandles$"+Mo;function Kr(n){var e=n[$i];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Ma]||t[$i]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=yS(n);n!==null;){if(t=n[$i])return t;n=yS(n)}return e}n=t,t=n.parentNode}return null}function Kl(n){return n=n[$i]||n[Ma],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function to(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ee(33))}function Hd(n){return n[Hl]||null}var Gm=[],no=-1;function vr(n){return{current:n}}function It(n){0>no||(n.current=Gm[no],Gm[no]=null,no--)}function wt(n,e){no++,Gm[no]=n.current,n.current=e}var gr={},Sn=vr(gr),Hn=vr(!1),ts=gr;function go(n,e){var t=n.type.contextTypes;if(!t)return gr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var a={},r;for(r in t)a[r]=e[r];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=a),a}function Vn(n){return n=n.childContextTypes,n!=null}function wd(){It(Hn),It(Sn)}function _S(n,e,t){if(Sn.current!==gr)throw Error(ee(168));wt(Sn,e),wt(Hn,t)}function Ww(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var a in i)if(!(a in e))throw Error(ee(108,F2(n)||"Unknown",a));return zt({},t,i)}function Md(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,ts=Sn.current,wt(Sn,n),wt(Hn,Hn.current),!0}function SS(n,e,t){var i=n.stateNode;if(!i)throw Error(ee(169));t?(n=Ww(n,e,ts),i.__reactInternalMemoizedMergedChildContext=n,It(Hn),It(Sn),wt(Sn,n)):It(Hn),wt(Hn,t)}var va=null,Vd=!1,lm=!1;function qw(n){va===null?va=[n]:va.push(n)}function KR(n){Vd=!0,qw(n)}function yr(){if(!lm&&va!==null){lm=!0;var n=0,e=ht;try{var t=va;for(ht=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}va=null,Vd=!1}catch(a){throw va!==null&&(va=va.slice(n+1)),gw(gg,yr),a}finally{ht=e,lm=!1}}return null}var io=[],ao=0,bd=null,Ld=0,yi=[],_i=0,ns=null,ya=1,_a="";function Yr(n,e){io[ao++]=Ld,io[ao++]=bd,bd=n,Ld=e}function Xw(n,e,t){yi[_i++]=ya,yi[_i++]=_a,yi[_i++]=ns,ns=n;var i=ya;n=_a;var a=32-Vi(i)-1;i&=~(1<<a),t+=1;var r=32-Vi(e)+a;if(30<r){var s=a-a%5;r=(i&(1<<s)-1).toString(32),i>>=s,a-=s,ya=1<<32-Vi(e)+a|t<<a|i,_a=r+n}else ya=1<<r|t<<a|i,_a=n}function Lg(n){n.return!==null&&(Yr(n,1),Xw(n,1,0))}function Cg(n){for(;n===bd;)bd=io[--ao],io[ao]=null,Ld=io[--ao],io[ao]=null;for(;n===ns;)ns=yi[--_i],yi[_i]=null,_a=yi[--_i],yi[_i]=null,ya=yi[--_i],yi[_i]=null}var ei=null,Qn=null,Rt=!1,Hi=null;function Zw(n,e){var t=Si(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function wS(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ei=n,Qn=cr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ei=n,Qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ns!==null?{id:ya,overflow:_a}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Si(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ei=n,Qn=null,!0):!1;default:return!1}}function Wm(n){return(n.mode&1)!==0&&(n.flags&128)===0}function qm(n){if(Rt){var e=Qn;if(e){var t=e;if(!wS(n,e)){if(Wm(n))throw Error(ee(418));e=cr(t.nextSibling);var i=ei;e&&wS(n,e)?Zw(i,t):(n.flags=n.flags&-4097|2,Rt=!1,ei=n)}}else{if(Wm(n))throw Error(ee(418));n.flags=n.flags&-4097|2,Rt=!1,ei=n}}}function MS(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ei=n}function Jc(n){if(n!==ei)return!1;if(!Rt)return MS(n),Rt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Bm(n.type,n.memoizedProps)),e&&(e=Qn)){if(Wm(n))throw Yw(),Error(ee(418));for(;e;)Zw(n,e),e=cr(e.nextSibling)}if(MS(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ee(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Qn=cr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Qn=null}}else Qn=ei?cr(n.stateNode.nextSibling):null;return!0}function Yw(){for(var n=Qn;n;)n=cr(n.nextSibling)}function xo(){Qn=ei=null,Rt=!1}function Ig(n){Hi===null?Hi=[n]:Hi.push(n)}var jR=Ca.ReactCurrentBatchConfig;function Oi(n,e){if(n&&n.defaultProps){e=zt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}var Cd=vr(null),Id=null,ro=null,Eg=null;function Tg(){Eg=ro=Id=null}function Ag(n){var e=Cd.current;It(Cd),n._currentValue=e}function Xm(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ho(n,e){Id=n,Eg=ro=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&e)!==0&&(Bn=!0),n.firstContext=null)}function Mi(n){var e=n._currentValue;if(Eg!==n)if(n={context:n,memoizedValue:e,next:null},ro===null){if(Id===null)throw Error(ee(308));ro=n,Id.dependencies={lanes:0,firstContext:n}}else ro=ro.next=n;return e}var jr=null;function Rg(n){jr===null?jr=[n]:jr.push(n)}function $w(n,e,t,i){var a=e.interleaved;return a===null?(t.next=t,Rg(e)):(t.next=a.next,a.next=t),e.interleaved=t,ba(n,i)}function ba(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var nr=!1;function Pg(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kw(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Sa(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function dr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,(it&2)!==0){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,ba(n,t)}return a=i.interleaved,a===null?(e.next=e,Rg(i)):(e.next=a.next,a.next=e),i.interleaved=e,ba(n,t)}function sd(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,xg(n,t)}}function bS(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var a=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var s={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};r===null?a=r=s:r=r.next=s,t=t.next}while(t!==null);r===null?a=r=e:r=r.next=e}else a=r=e;t={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Ed(n,e,t,i){var a=n.updateQueue;nr=!1;var r=a.firstBaseUpdate,s=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,u=l.next;l.next=null,s===null?r=u:s.next=u,s=l;var c=n.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==s&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(r!==null){var f=a.baseState;s=0,c=u=l=null,o=r;do{var d=o.lane,h=o.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,y=o;switch(d=e,h=t,y.tag){case 1:if(g=y.payload,typeof g=="function"){f=g.call(h,f,d);break e}f=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,d=typeof g=="function"?g.call(h,f,d):g,d==null)break e;f=zt({},f,d);break e;case 2:nr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,d=a.effects,d===null?a.effects=[o]:d.push(o))}else h={eventTime:h,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=h,l=f):c=c.next=h,s|=d;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;d=o,o=d.next,d.next=null,a.lastBaseUpdate=d,a.shared.pending=null}}while(!0);if(c===null&&(l=f),a.baseState=l,a.firstBaseUpdate=u,a.lastBaseUpdate=c,e=a.shared.interleaved,e!==null){a=e;do s|=a.lane,a=a.next;while(a!==e)}else r===null&&(a.shared.lanes=0);as|=s,n.lanes=s,n.memoizedState=f}}function LS(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],a=i.callback;if(a!==null){if(i.callback=null,i=t,typeof a!="function")throw Error(ee(191,a));a.call(i)}}}var jw=new $S.Component().refs;function Zm(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:zt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Gd={isMounted:function(n){return(n=n._reactInternals)?os(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=En(),a=hr(n),r=Sa(i,a);r.payload=e,t!=null&&(r.callback=t),e=dr(n,r,a),e!==null&&(Gi(e,n,a,i),sd(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=En(),a=hr(n),r=Sa(i,a);r.tag=1,r.payload=e,t!=null&&(r.callback=t),e=dr(n,r,a),e!==null&&(Gi(e,n,a,i),sd(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=En(),i=hr(n),a=Sa(t,i);a.tag=2,e!=null&&(a.callback=e),e=dr(n,a,i),e!==null&&(Gi(e,n,i,t),sd(e,n,i))}};function CS(n,e,t,i,a,r,s){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,r,s):e.prototype&&e.prototype.isPureReactComponent?!Nl(t,i)||!Nl(a,r):!0}function Jw(n,e,t){var i=!1,a=gr,r=e.contextType;return typeof r=="object"&&r!==null?r=Mi(r):(a=Vn(e)?ts:Sn.current,i=e.contextTypes,r=(i=i!=null)?go(n,a):gr),e=new e(t,r),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Gd,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=a,n.__reactInternalMemoizedMaskedChildContext=r),e}function IS(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Gd.enqueueReplaceState(e,e.state,null)}function Ym(n,e,t,i){var a=n.stateNode;a.props=t,a.state=n.memoizedState,a.refs=jw,Pg(n);var r=e.contextType;typeof r=="object"&&r!==null?a.context=Mi(r):(r=Vn(e)?ts:Sn.current,a.context=go(n,r)),a.state=n.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(Zm(n,e,r,t),a.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(e=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),e!==a.state&&Gd.enqueueReplaceState(a,a.state,null),Ed(n,t,a,i),a.state=n.memoizedState),typeof a.componentDidMount=="function"&&(n.flags|=4194308)}function pl(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ee(309));var i=t.stateNode}if(!i)throw Error(ee(147,n));var a=i,r=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(s){var o=a.refs;o===jw&&(o=a.refs={}),s===null?delete o[r]:o[r]=s},e._stringRef=r,e)}if(typeof n!="string")throw Error(ee(284));if(!t._owner)throw Error(ee(290,n))}return n}function Qc(n,e){throw n=Object.prototype.toString.call(e),Error(ee(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function ES(n){var e=n._init;return e(n._payload)}function Qw(n){function e(p,x){if(n){var v=p.deletions;v===null?(p.deletions=[x],p.flags|=16):v.push(x)}}function t(p,x){if(!n)return null;for(;x!==null;)e(p,x),x=x.sibling;return null}function i(p,x){for(p=new Map;x!==null;)x.key!==null?p.set(x.key,x):p.set(x.index,x),x=x.sibling;return p}function a(p,x){return p=pr(p,x),p.index=0,p.sibling=null,p}function r(p,x,v){return p.index=v,n?(v=p.alternate,v!==null?(v=v.index,v<x?(p.flags|=2,x):v):(p.flags|=2,x)):(p.flags|=1048576,x)}function s(p){return n&&p.alternate===null&&(p.flags|=2),p}function o(p,x,v,S){return x===null||x.tag!==6?(x=mm(v,p.mode,S),x.return=p,x):(x=a(x,v),x.return=p,x)}function l(p,x,v,S){var C=v.type;return C===js?c(p,x,v.props.children,S,v.key):x!==null&&(x.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===tr&&ES(C)===x.type)?(S=a(x,v.props),S.ref=pl(p,x,v),S.return=p,S):(S=fd(v.type,v.key,v.props,null,p.mode,S),S.ref=pl(p,x,v),S.return=p,S)}function u(p,x,v,S){return x===null||x.tag!==4||x.stateNode.containerInfo!==v.containerInfo||x.stateNode.implementation!==v.implementation?(x=gm(v,p.mode,S),x.return=p,x):(x=a(x,v.children||[]),x.return=p,x)}function c(p,x,v,S,C){return x===null||x.tag!==7?(x=es(v,p.mode,S,C),x.return=p,x):(x=a(x,v),x.return=p,x)}function f(p,x,v){if(typeof x=="string"&&x!==""||typeof x=="number")return x=mm(""+x,p.mode,v),x.return=p,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Nc:return v=fd(x.type,x.key,x.props,null,p.mode,v),v.ref=pl(p,null,x),v.return=p,v;case Ks:return x=gm(x,p.mode,v),x.return=p,x;case tr:var S=x._init;return f(p,S(x._payload),v)}if(yl(x)||cl(x))return x=es(x,p.mode,v,null),x.return=p,x;Qc(p,x)}return null}function d(p,x,v,S){var C=x!==null?x.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return C!==null?null:o(p,x,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Nc:return v.key===C?l(p,x,v,S):null;case Ks:return v.key===C?u(p,x,v,S):null;case tr:return C=v._init,d(p,x,C(v._payload),S)}if(yl(v)||cl(v))return C!==null?null:c(p,x,v,S,null);Qc(p,v)}return null}function h(p,x,v,S,C){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(v)||null,o(x,p,""+S,C);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Nc:return p=p.get(S.key===null?v:S.key)||null,l(x,p,S,C);case Ks:return p=p.get(S.key===null?v:S.key)||null,u(x,p,S,C);case tr:var I=S._init;return h(p,x,v,I(S._payload),C)}if(yl(S)||cl(S))return p=p.get(v)||null,c(x,p,S,C,null);Qc(x,S)}return null}function g(p,x,v,S){for(var C=null,I=null,L=x,A=x=0,F=null;L!==null&&A<v.length;A++){L.index>A?(F=L,L=null):F=L.sibling;var _=d(p,L,v[A],S);if(_===null){L===null&&(L=F);break}n&&L&&_.alternate===null&&e(p,L),x=r(_,x,A),I===null?C=_:I.sibling=_,I=_,L=F}if(A===v.length)return t(p,L),Rt&&Yr(p,A),C;if(L===null){for(;A<v.length;A++)L=f(p,v[A],S),L!==null&&(x=r(L,x,A),I===null?C=L:I.sibling=L,I=L);return Rt&&Yr(p,A),C}for(L=i(p,L);A<v.length;A++)F=h(L,p,A,v[A],S),F!==null&&(n&&F.alternate!==null&&L.delete(F.key===null?A:F.key),x=r(F,x,A),I===null?C=F:I.sibling=F,I=F);return n&&L.forEach(function(M){return e(p,M)}),Rt&&Yr(p,A),C}function y(p,x,v,S){var C=cl(v);if(typeof C!="function")throw Error(ee(150));if(v=C.call(v),v==null)throw Error(ee(151));for(var I=C=null,L=x,A=x=0,F=null,_=v.next();L!==null&&!_.done;A++,_=v.next()){L.index>A?(F=L,L=null):F=L.sibling;var M=d(p,L,_.value,S);if(M===null){L===null&&(L=F);break}n&&L&&M.alternate===null&&e(p,L),x=r(M,x,A),I===null?C=M:I.sibling=M,I=M,L=F}if(_.done)return t(p,L),Rt&&Yr(p,A),C;if(L===null){for(;!_.done;A++,_=v.next())_=f(p,_.value,S),_!==null&&(x=r(_,x,A),I===null?C=_:I.sibling=_,I=_);return Rt&&Yr(p,A),C}for(L=i(p,L);!_.done;A++,_=v.next())_=h(L,p,A,_.value,S),_!==null&&(n&&_.alternate!==null&&L.delete(_.key===null?A:_.key),x=r(_,x,A),I===null?C=_:I.sibling=_,I=_);return n&&L.forEach(function(H){return e(p,H)}),Rt&&Yr(p,A),C}function m(p,x,v,S){if(typeof v=="object"&&v!==null&&v.type===js&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Nc:e:{for(var C=v.key,I=x;I!==null;){if(I.key===C){if(C=v.type,C===js){if(I.tag===7){t(p,I.sibling),x=a(I,v.props.children),x.return=p,p=x;break e}}else if(I.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===tr&&ES(C)===I.type){t(p,I.sibling),x=a(I,v.props),x.ref=pl(p,I,v),x.return=p,p=x;break e}t(p,I);break}else e(p,I);I=I.sibling}v.type===js?(x=es(v.props.children,p.mode,S,v.key),x.return=p,p=x):(S=fd(v.type,v.key,v.props,null,p.mode,S),S.ref=pl(p,x,v),S.return=p,p=S)}return s(p);case Ks:e:{for(I=v.key;x!==null;){if(x.key===I)if(x.tag===4&&x.stateNode.containerInfo===v.containerInfo&&x.stateNode.implementation===v.implementation){t(p,x.sibling),x=a(x,v.children||[]),x.return=p,p=x;break e}else{t(p,x);break}else e(p,x);x=x.sibling}x=gm(v,p.mode,S),x.return=p,p=x}return s(p);case tr:return I=v._init,m(p,x,I(v._payload),S)}if(yl(v))return g(p,x,v,S);if(cl(v))return y(p,x,v,S);Qc(p,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,x!==null&&x.tag===6?(t(p,x.sibling),x=a(x,v),x.return=p,p=x):(t(p,x),x=mm(v,p.mode,S),x.return=p,p=x),s(p)):t(p,x)}return m}var vo=Qw(!0),eM=Qw(!1),jl={},ji=vr(jl),Vl=vr(jl),Gl=vr(jl);function Jr(n){if(n===jl)throw Error(ee(174));return n}function kg(n,e){switch(wt(Gl,e),wt(Vl,n),wt(ji,jl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Cm(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Cm(e,n)}It(ji),wt(ji,e)}function yo(){It(ji),It(Vl),It(Gl)}function tM(n){Jr(Gl.current);var e=Jr(ji.current),t=Cm(e,n.type);e!==t&&(wt(Vl,n),wt(ji,t))}function Dg(n){Vl.current===n&&(It(ji),It(Vl))}var Dt=vr(0);function Td(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var um=[];function Fg(){for(var n=0;n<um.length;n++)um[n]._workInProgressVersionPrimary=null;um.length=0}var od=Ca.ReactCurrentDispatcher,cm=Ca.ReactCurrentBatchConfig,is=0,Ft=null,Qt=null,sn=null,Ad=!1,Il=!1,Wl=0,JR=0;function vn(){throw Error(ee(321))}function zg(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Wi(n[t],e[t]))return!1;return!0}function Ug(n,e,t,i,a,r){if(is=r,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,od.current=n===null||n.memoizedState===null?nP:iP,n=t(i,a),Il){r=0;do{if(Il=!1,Wl=0,25<=r)throw Error(ee(301));r+=1,sn=Qt=null,e.updateQueue=null,od.current=aP,n=t(i,a)}while(Il)}if(od.current=Rd,e=Qt!==null&&Qt.next!==null,is=0,sn=Qt=Ft=null,Ad=!1,e)throw Error(ee(300));return n}function Ng(){var n=Wl!==0;return Wl=0,n}function Yi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ft.memoizedState=sn=n:sn=sn.next=n,sn}function bi(){if(Qt===null){var n=Ft.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var e=sn===null?Ft.memoizedState:sn.next;if(e!==null)sn=e,Qt=n;else{if(n===null)throw Error(ee(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},sn===null?Ft.memoizedState=sn=n:sn=sn.next=n}return sn}function ql(n,e){return typeof e=="function"?e(n):e}function dm(n){var e=bi(),t=e.queue;if(t===null)throw Error(ee(311));t.lastRenderedReducer=n;var i=Qt,a=i.baseQueue,r=t.pending;if(r!==null){if(a!==null){var s=a.next;a.next=r.next,r.next=s}i.baseQueue=a=r,t.pending=null}if(a!==null){r=a.next,i=i.baseState;var o=s=null,l=null,u=r;do{var c=u.lane;if((is&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=f,s=i):l=l.next=f,Ft.lanes|=c,as|=c}u=u.next}while(u!==null&&u!==r);l===null?s=i:l.next=o,Wi(i,e.memoizedState)||(Bn=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){a=n;do r=a.lane,Ft.lanes|=r,as|=r,a=a.next;while(a!==n)}else a===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function fm(n){var e=bi(),t=e.queue;if(t===null)throw Error(ee(311));t.lastRenderedReducer=n;var i=t.dispatch,a=t.pending,r=e.memoizedState;if(a!==null){t.pending=null;var s=a=a.next;do r=n(r,s.action),s=s.next;while(s!==a);Wi(r,e.memoizedState)||(Bn=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,i]}function nM(){}function iM(n,e){var t=Ft,i=bi(),a=e(),r=!Wi(i.memoizedState,a);if(r&&(i.memoizedState=a,Bn=!0),i=i.queue,Og(sM.bind(null,t,i,n),[n]),i.getSnapshot!==e||r||sn!==null&&sn.memoizedState.tag&1){if(t.flags|=2048,Xl(9,rM.bind(null,t,i,a,e),void 0,null),on===null)throw Error(ee(349));(is&30)!==0||aM(t,e,a)}return a}function aM(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function rM(n,e,t,i){e.value=t,e.getSnapshot=i,oM(e)&&lM(n)}function sM(n,e,t){return t(function(){oM(e)&&lM(n)})}function oM(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Wi(n,t)}catch{return!0}}function lM(n){var e=ba(n,1);e!==null&&Gi(e,n,1,-1)}function TS(n){var e=Yi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ql,lastRenderedState:n},e.queue=n,n=n.dispatch=tP.bind(null,Ft,n),[e.memoizedState,n]}function Xl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function uM(){return bi().memoizedState}function ld(n,e,t,i){var a=Yi();Ft.flags|=n,a.memoizedState=Xl(1|e,t,void 0,i===void 0?null:i)}function Wd(n,e,t,i){var a=bi();i=i===void 0?null:i;var r=void 0;if(Qt!==null){var s=Qt.memoizedState;if(r=s.destroy,i!==null&&zg(i,s.deps)){a.memoizedState=Xl(e,t,r,i);return}}Ft.flags|=n,a.memoizedState=Xl(1|e,t,r,i)}function AS(n,e){return ld(8390656,8,n,e)}function Og(n,e){return Wd(2048,8,n,e)}function cM(n,e){return Wd(4,2,n,e)}function dM(n,e){return Wd(4,4,n,e)}function fM(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function hM(n,e,t){return t=t!=null?t.concat([n]):null,Wd(4,4,fM.bind(null,e,n),t)}function Bg(){}function pM(n,e){var t=bi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&zg(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function mM(n,e){var t=bi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&zg(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function gM(n,e,t){return(is&21)===0?(n.baseState&&(n.baseState=!1,Bn=!0),n.memoizedState=t):(Wi(t,e)||(t=yw(),Ft.lanes|=t,as|=t,n.baseState=!0),e)}function QR(n,e){var t=ht;ht=t!==0&&4>t?t:4,n(!0);var i=cm.transition;cm.transition={};try{n(!1),e()}finally{ht=t,cm.transition=i}}function xM(){return bi().memoizedState}function eP(n,e,t){var i=hr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},vM(n))yM(e,t);else if(t=$w(n,e,t,i),t!==null){var a=En();Gi(t,n,i,a),_M(t,e,i)}}function tP(n,e,t){var i=hr(n),a={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(vM(n))yM(e,a);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var s=e.lastRenderedState,o=r(s,t);if(a.hasEagerState=!0,a.eagerState=o,Wi(o,s)){var l=e.interleaved;l===null?(a.next=a,Rg(e)):(a.next=l.next,l.next=a),e.interleaved=a;return}}catch{}t=$w(n,e,a,i),t!==null&&(a=En(),Gi(t,n,i,a),_M(t,e,i))}}function vM(n){var e=n.alternate;return n===Ft||e!==null&&e===Ft}function yM(n,e){Il=Ad=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function _M(n,e,t){if((t&4194240)!==0){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,xg(n,t)}}var Rd={readContext:Mi,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},nP={readContext:Mi,useCallback:function(n,e){return Yi().memoizedState=[n,e===void 0?null:e],n},useContext:Mi,useEffect:AS,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,ld(4194308,4,fM.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ld(4194308,4,n,e)},useInsertionEffect:function(n,e){return ld(4,2,n,e)},useMemo:function(n,e){var t=Yi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Yi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=eP.bind(null,Ft,n),[i.memoizedState,n]},useRef:function(n){var e=Yi();return n={current:n},e.memoizedState=n},useState:TS,useDebugValue:Bg,useDeferredValue:function(n){return Yi().memoizedState=n},useTransition:function(){var n=TS(!1),e=n[0];return n=QR.bind(null,n[1]),Yi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ft,a=Yi();if(Rt){if(t===void 0)throw Error(ee(407));t=t()}else{if(t=e(),on===null)throw Error(ee(349));(is&30)!==0||aM(i,e,t)}a.memoizedState=t;var r={value:t,getSnapshot:e};return a.queue=r,AS(sM.bind(null,i,r,n),[n]),i.flags|=2048,Xl(9,rM.bind(null,i,r,t,e),void 0,null),t},useId:function(){var n=Yi(),e=on.identifierPrefix;if(Rt){var t=_a,i=ya;t=(i&~(1<<32-Vi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Wl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=JR++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},iP={readContext:Mi,useCallback:pM,useContext:Mi,useEffect:Og,useImperativeHandle:hM,useInsertionEffect:cM,useLayoutEffect:dM,useMemo:mM,useReducer:dm,useRef:uM,useState:function(){return dm(ql)},useDebugValue:Bg,useDeferredValue:function(n){var e=bi();return gM(e,Qt.memoizedState,n)},useTransition:function(){var n=dm(ql)[0],e=bi().memoizedState;return[n,e]},useMutableSource:nM,useSyncExternalStore:iM,useId:xM,unstable_isNewReconciler:!1},aP={readContext:Mi,useCallback:pM,useContext:Mi,useEffect:Og,useImperativeHandle:hM,useInsertionEffect:cM,useLayoutEffect:dM,useMemo:mM,useReducer:fm,useRef:uM,useState:function(){return fm(ql)},useDebugValue:Bg,useDeferredValue:function(n){var e=bi();return Qt===null?e.memoizedState=n:gM(e,Qt.memoizedState,n)},useTransition:function(){var n=fm(ql)[0],e=bi().memoizedState;return[n,e]},useMutableSource:nM,useSyncExternalStore:iM,useId:xM,unstable_isNewReconciler:!1};function _o(n,e){try{var t="",i=e;do t+=D2(i),i=i.return;while(i);var a=t}catch(r){a=`
Error generating stack: `+r.message+`
`+r.stack}return{value:n,source:e,stack:a,digest:null}}function hm(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function $m(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var rP=typeof WeakMap=="function"?WeakMap:Map;function SM(n,e,t){t=Sa(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){kd||(kd=!0,rg=i),$m(n,e)},t}function wM(n,e,t){t=Sa(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var a=e.value;t.payload=function(){return i(a)},t.callback=function(){$m(n,e)}}var r=n.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){$m(n,e),typeof i!="function"&&(fr===null?fr=new Set([this]):fr.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),t}function RS(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new rP;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(t)||(a.add(t),n=yP.bind(null,n,e,t),e.then(n,n))}function PS(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function kS(n,e,t,i,a){return(n.mode&1)===0?(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Sa(-1,1),e.tag=2,dr(t,e,1))),t.lanes|=1),n):(n.flags|=65536,n.lanes=a,n)}var sP=Ca.ReactCurrentOwner,Bn=!1;function In(n,e,t,i){e.child=n===null?eM(e,null,t,i):vo(e,n.child,t,i)}function DS(n,e,t,i,a){t=t.render;var r=e.ref;return ho(e,a),i=Ug(n,e,t,i,r,a),t=Ng(),n!==null&&!Bn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,La(n,e,a)):(Rt&&t&&Lg(e),e.flags|=1,In(n,e,i,a),e.child)}function FS(n,e,t,i,a){if(n===null){var r=t.type;return typeof r=="function"&&!Yg(r)&&r.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=r,MM(n,e,r,i,a)):(n=fd(t.type,null,i,e,e.mode,a),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,(n.lanes&a)===0){var s=r.memoizedProps;if(t=t.compare,t=t!==null?t:Nl,t(s,i)&&n.ref===e.ref)return La(n,e,a)}return e.flags|=1,n=pr(r,i),n.ref=e.ref,n.return=e,e.child=n}function MM(n,e,t,i,a){if(n!==null){var r=n.memoizedProps;if(Nl(r,i)&&n.ref===e.ref)if(Bn=!1,e.pendingProps=i=r,(n.lanes&a)!==0)(n.flags&131072)!==0&&(Bn=!0);else return e.lanes=n.lanes,La(n,e,a)}return Km(n,e,t,i,a)}function bM(n,e,t){var i=e.pendingProps,a=i.children,r=n!==null?n.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(oo,Jn),Jn|=t;else{if((t&1073741824)===0)return n=r!==null?r.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,wt(oo,Jn),Jn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:t,wt(oo,Jn),Jn|=i}else r!==null?(i=r.baseLanes|t,e.memoizedState=null):i=t,wt(oo,Jn),Jn|=i;return In(n,e,a,t),e.child}function LM(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Km(n,e,t,i,a){var r=Vn(t)?ts:Sn.current;return r=go(e,r),ho(e,a),t=Ug(n,e,t,i,r,a),i=Ng(),n!==null&&!Bn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,La(n,e,a)):(Rt&&i&&Lg(e),e.flags|=1,In(n,e,t,a),e.child)}function zS(n,e,t,i,a){if(Vn(t)){var r=!0;Md(e)}else r=!1;if(ho(e,a),e.stateNode===null)ud(n,e),Jw(e,t,i),Ym(e,t,i,a),i=!0;else if(n===null){var s=e.stateNode,o=e.memoizedProps;s.props=o;var l=s.context,u=t.contextType;typeof u=="object"&&u!==null?u=Mi(u):(u=Vn(t)?ts:Sn.current,u=go(e,u));var c=t.getDerivedStateFromProps,f=typeof c=="function"||typeof s.getSnapshotBeforeUpdate=="function";f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==i||l!==u)&&IS(e,s,i,u),nr=!1;var d=e.memoizedState;s.state=d,Ed(e,i,s,a),l=e.memoizedState,o!==i||d!==l||Hn.current||nr?(typeof c=="function"&&(Zm(e,t,c,i),l=e.memoizedState),(o=nr||CS(e,t,o,i,d,l,u))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=u,i=o):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,Kw(n,e),o=e.memoizedProps,u=e.type===e.elementType?o:Oi(e.type,o),s.props=u,f=e.pendingProps,d=s.context,l=t.contextType,typeof l=="object"&&l!==null?l=Mi(l):(l=Vn(t)?ts:Sn.current,l=go(e,l));var h=t.getDerivedStateFromProps;(c=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==f||d!==l)&&IS(e,s,i,l),nr=!1,d=e.memoizedState,s.state=d,Ed(e,i,s,a);var g=e.memoizedState;o!==f||d!==g||Hn.current||nr?(typeof h=="function"&&(Zm(e,t,h,i),g=e.memoizedState),(u=nr||CS(e,t,u,i,d,g,l)||!1)?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,g,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,g,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),s.props=i,s.state=g,s.context=l,i=u):(typeof s.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return jm(n,e,t,i,r,a)}function jm(n,e,t,i,a,r){LM(n,e);var s=(e.flags&128)!==0;if(!i&&!s)return a&&SS(e,t,!1),La(n,e,r);i=e.stateNode,sP.current=e;var o=s&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&s?(e.child=vo(e,n.child,null,r),e.child=vo(e,null,o,r)):In(n,e,o,r),e.memoizedState=i.state,a&&SS(e,t,!0),e.child}function CM(n){var e=n.stateNode;e.pendingContext?_S(n,e.pendingContext,e.pendingContext!==e.context):e.context&&_S(n,e.context,!1),kg(n,e.containerInfo)}function US(n,e,t,i,a){return xo(),Ig(a),e.flags|=256,In(n,e,t,i),e.child}var Jm={dehydrated:null,treeContext:null,retryLane:0};function Qm(n){return{baseLanes:n,cachePool:null,transitions:null}}function IM(n,e,t){var i=e.pendingProps,a=Dt.current,r=!1,s=(e.flags&128)!==0,o;if((o=s)||(o=n!==null&&n.memoizedState===null?!1:(a&2)!==0),o?(r=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(a|=1),wt(Dt,a&1),n===null)return qm(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((e.mode&1)===0?e.lanes=1:n.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(s=i.children,n=i.fallback,r?(i=e.mode,r=e.child,s={mode:"hidden",children:s},(i&1)===0&&r!==null?(r.childLanes=0,r.pendingProps=s):r=Zd(s,i,0,null),n=es(n,i,t,null),r.return=e,n.return=e,r.sibling=n,e.child=r,e.child.memoizedState=Qm(t),e.memoizedState=Jm,n):Hg(e,s));if(a=n.memoizedState,a!==null&&(o=a.dehydrated,o!==null))return oP(n,e,s,i,o,a,t);if(r){r=i.fallback,s=e.mode,a=n.child,o=a.sibling;var l={mode:"hidden",children:i.children};return(s&1)===0&&e.child!==a?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=pr(a,l),i.subtreeFlags=a.subtreeFlags&14680064),o!==null?r=pr(o,r):(r=es(r,s,t,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,s=n.child.memoizedState,s=s===null?Qm(t):{baseLanes:s.baseLanes|t,cachePool:null,transitions:s.transitions},r.memoizedState=s,r.childLanes=n.childLanes&~t,e.memoizedState=Jm,i}return r=n.child,n=r.sibling,i=pr(r,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Hg(n,e){return e=Zd({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ed(n,e,t,i){return i!==null&&Ig(i),vo(e,n.child,null,t),n=Hg(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function oP(n,e,t,i,a,r,s){if(t)return e.flags&256?(e.flags&=-257,i=hm(Error(ee(422))),ed(n,e,s,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(r=i.fallback,a=e.mode,i=Zd({mode:"visible",children:i.children},a,0,null),r=es(r,a,s,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,(e.mode&1)!==0&&vo(e,n.child,null,s),e.child.memoizedState=Qm(s),e.memoizedState=Jm,r);if((e.mode&1)===0)return ed(n,e,s,null);if(a.data==="$!"){if(i=a.nextSibling&&a.nextSibling.dataset,i)var o=i.dgst;return i=o,r=Error(ee(419)),i=hm(r,i,void 0),ed(n,e,s,i)}if(o=(s&n.childLanes)!==0,Bn||o){if(i=on,i!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(i.suspendedLanes|s))!==0?0:a,a!==0&&a!==r.retryLane&&(r.retryLane=a,ba(n,a),Gi(i,n,a,-1))}return Zg(),i=hm(Error(ee(421))),ed(n,e,s,i)}return a.data==="$?"?(e.flags|=128,e.child=n.child,e=_P.bind(null,n),a._reactRetry=e,null):(n=r.treeContext,Qn=cr(a.nextSibling),ei=e,Rt=!0,Hi=null,n!==null&&(yi[_i++]=ya,yi[_i++]=_a,yi[_i++]=ns,ya=n.id,_a=n.overflow,ns=e),e=Hg(e,i.children),e.flags|=4096,e)}function NS(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Xm(n.return,e,t)}function pm(n,e,t,i,a){var r=n.memoizedState;r===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=t,r.tailMode=a)}function EM(n,e,t){var i=e.pendingProps,a=i.revealOrder,r=i.tail;if(In(n,e,i.children,t),i=Dt.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&NS(n,t,e);else if(n.tag===19)NS(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(wt(Dt,i),(e.mode&1)===0)e.memoizedState=null;else switch(a){case"forwards":for(t=e.child,a=null;t!==null;)n=t.alternate,n!==null&&Td(n)===null&&(a=t),t=t.sibling;t=a,t===null?(a=e.child,e.child=null):(a=t.sibling,t.sibling=null),pm(e,!1,a,t,r);break;case"backwards":for(t=null,a=e.child,e.child=null;a!==null;){if(n=a.alternate,n!==null&&Td(n)===null){e.child=a;break}n=a.sibling,a.sibling=t,t=a,a=n}pm(e,!0,t,null,r);break;case"together":pm(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ud(n,e){(e.mode&1)===0&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function La(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),as|=e.lanes,(t&e.childLanes)===0)return null;if(n!==null&&e.child!==n.child)throw Error(ee(153));if(e.child!==null){for(n=e.child,t=pr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=pr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function lP(n,e,t){switch(e.tag){case 3:CM(e),xo();break;case 5:tM(e);break;case 1:Vn(e.type)&&Md(e);break;case 4:kg(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,a=e.memoizedProps.value;wt(Cd,i._currentValue),i._currentValue=a;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Dt,Dt.current&1),e.flags|=128,null):(t&e.child.childLanes)!==0?IM(n,e,t):(wt(Dt,Dt.current&1),n=La(n,e,t),n!==null?n.sibling:null);wt(Dt,Dt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,(n.flags&128)!==0){if(i)return EM(n,e,t);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),wt(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,bM(n,e,t)}return La(n,e,t)}var TM,eg,AM,RM;TM=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};eg=function(){};AM=function(n,e,t,i){var a=n.memoizedProps;if(a!==i){n=e.stateNode,Jr(ji.current);var r=null;switch(t){case"input":a=wm(n,a),i=wm(n,i),r=[];break;case"select":a=zt({},a,{value:void 0}),i=zt({},i,{value:void 0}),r=[];break;case"textarea":a=Lm(n,a),i=Lm(n,i),r=[];break;default:typeof a.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Sd)}Im(t,i);var s;t=null;for(u in a)if(!i.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var o=a[u];for(s in o)o.hasOwnProperty(s)&&(t||(t={}),t[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Rl.hasOwnProperty(u)?r||(r=[]):(r=r||[]).push(u,null));for(u in i){var l=i[u];if(o=a?.[u],i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(s in o)!o.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(t||(t={}),t[s]="");for(s in l)l.hasOwnProperty(s)&&o[s]!==l[s]&&(t||(t={}),t[s]=l[s])}else t||(r||(r=[]),r.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(r=r||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(r=r||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Rl.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Ct("scroll",n),r||o===l||(r=[])):(r=r||[]).push(u,l))}t&&(r=r||[]).push("style",t);var u=r;(e.updateQueue=u)&&(e.flags|=4)}};RM=function(n,e,t,i){t!==i&&(e.flags|=4)};function ml(n,e){if(!Rt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function yn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags&14680064,i|=a.flags&14680064,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function uP(n,e,t){var i=e.pendingProps;switch(Cg(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Vn(e.type)&&wd(),yn(e),null;case 3:return i=e.stateNode,yo(),It(Hn),It(Sn),Fg(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Jc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Hi!==null&&(lg(Hi),Hi=null))),eg(n,e),yn(e),null;case 5:Dg(e);var a=Jr(Gl.current);if(t=e.type,n!==null&&e.stateNode!=null)AM(n,e,t,i,a),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ee(166));return yn(e),null}if(n=Jr(ji.current),Jc(e)){i=e.stateNode,t=e.type;var r=e.memoizedProps;switch(i[$i]=e,i[Hl]=r,n=(e.mode&1)!==0,t){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(a=0;a<Sl.length;a++)Ct(Sl[a],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":X_(i,r),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},Ct("invalid",i);break;case"textarea":Y_(i,r),Ct("invalid",i)}Im(t,r),a=null;for(var s in r)if(r.hasOwnProperty(s)){var o=r[s];s==="children"?typeof o=="string"?i.textContent!==o&&(r.suppressHydrationWarning!==!0&&jc(i.textContent,o,n),a=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(r.suppressHydrationWarning!==!0&&jc(i.textContent,o,n),a=["children",""+o]):Rl.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&Ct("scroll",i)}switch(t){case"input":Oc(i),Z_(i,r,!0);break;case"textarea":Oc(i),$_(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=Sd)}i=a,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=a.nodeType===9?a:a.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=aw(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=s.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=s.createElement(t,{is:i.is}):(n=s.createElement(t),t==="select"&&(s=n,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):n=s.createElementNS(n,t),n[$i]=e,n[Hl]=i,TM(n,e,!1,!1),e.stateNode=n;e:{switch(s=Em(t,i),t){case"dialog":Ct("cancel",n),Ct("close",n),a=i;break;case"iframe":case"object":case"embed":Ct("load",n),a=i;break;case"video":case"audio":for(a=0;a<Sl.length;a++)Ct(Sl[a],n);a=i;break;case"source":Ct("error",n),a=i;break;case"img":case"image":case"link":Ct("error",n),Ct("load",n),a=i;break;case"details":Ct("toggle",n),a=i;break;case"input":X_(n,i),a=wm(n,i),Ct("invalid",n);break;case"option":a=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},a=zt({},i,{value:void 0}),Ct("invalid",n);break;case"textarea":Y_(n,i),a=Lm(n,i),Ct("invalid",n);break;default:a=i}Im(t,a),o=a;for(r in o)if(o.hasOwnProperty(r)){var l=o[r];r==="style"?ow(n,l):r==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&rw(n,l)):r==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Pl(n,l):typeof l=="number"&&Pl(n,""+l):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(Rl.hasOwnProperty(r)?l!=null&&r==="onScroll"&&Ct("scroll",n):l!=null&&dg(n,r,l,s))}switch(t){case"input":Oc(n),Z_(n,i,!1);break;case"textarea":Oc(n),$_(n);break;case"option":i.value!=null&&n.setAttribute("value",""+mr(i.value));break;case"select":n.multiple=!!i.multiple,r=i.value,r!=null?lo(n,!!i.multiple,r,!1):i.defaultValue!=null&&lo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof a.onClick=="function"&&(n.onclick=Sd)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(n&&e.stateNode!=null)RM(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ee(166));if(t=Jr(Gl.current),Jr(ji.current),Jc(e)){if(i=e.stateNode,t=e.memoizedProps,i[$i]=e,(r=i.nodeValue!==t)&&(n=ei,n!==null))switch(n.tag){case 3:jc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&jc(i.nodeValue,t,(n.mode&1)!==0)}r&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[$i]=e,e.stateNode=i}return yn(e),null;case 13:if(It(Dt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Rt&&Qn!==null&&(e.mode&1)!==0&&(e.flags&128)===0)Yw(),xo(),e.flags|=98560,r=!1;else if(r=Jc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!r)throw Error(ee(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(ee(317));r[$i]=e}else xo(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;yn(e),r=!1}else Hi!==null&&(lg(Hi),Hi=null),r=!0;if(!r)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(n===null||(Dt.current&1)!==0?en===0&&(en=3):Zg())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return yo(),eg(n,e),n===null&&Ol(e.stateNode.containerInfo),yn(e),null;case 10:return Ag(e.type._context),yn(e),null;case 17:return Vn(e.type)&&wd(),yn(e),null;case 19:if(It(Dt),r=e.memoizedState,r===null)return yn(e),null;if(i=(e.flags&128)!==0,s=r.rendering,s===null)if(i)ml(r,!1);else{if(en!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(s=Td(n),s!==null){for(e.flags|=128,ml(r,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)r=t,n=i,r.flags&=14680066,s=r.alternate,s===null?(r.childLanes=0,r.lanes=n,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=s.childLanes,r.lanes=s.lanes,r.child=s.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=s.memoizedProps,r.memoizedState=s.memoizedState,r.updateQueue=s.updateQueue,r.type=s.type,n=s.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return wt(Dt,Dt.current&1|2),e.child}n=n.sibling}r.tail!==null&&Gt()>So&&(e.flags|=128,i=!0,ml(r,!1),e.lanes=4194304)}else{if(!i)if(n=Td(s),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ml(r,!0),r.tail===null&&r.tailMode==="hidden"&&!s.alternate&&!Rt)return yn(e),null}else 2*Gt()-r.renderingStartTime>So&&t!==1073741824&&(e.flags|=128,i=!0,ml(r,!1),e.lanes=4194304);r.isBackwards?(s.sibling=e.child,e.child=s):(t=r.last,t!==null?t.sibling=s:e.child=s,r.last=s)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Gt(),e.sibling=null,t=Dt.current,wt(Dt,i?t&1|2:t&1),e):(yn(e),null);case 22:case 23:return Xg(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(Jn&1073741824)!==0&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(ee(156,e.tag))}function cP(n,e){switch(Cg(e),e.tag){case 1:return Vn(e.type)&&wd(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return yo(),It(Hn),It(Sn),Fg(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 5:return Dg(e),null;case 13:if(It(Dt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ee(340));xo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return It(Dt),null;case 4:return yo(),null;case 10:return Ag(e.type._context),null;case 22:case 23:return Xg(),null;case 24:return null;default:return null}}var td=!1,_n=!1,dP=typeof WeakSet=="function"?WeakSet:Set,me=null;function so(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ot(n,e,i)}else t.current=null}function tg(n,e,t){try{t()}catch(i){Ot(n,e,i)}}var OS=!1;function fP(n,e){if(Nm=vd,n=Fw(),bg(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var a=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{t.nodeType,r.nodeType}catch{t=null;break e}var s=0,o=-1,l=-1,u=0,c=0,f=n,d=null;t:for(;;){for(var h;f!==t||a!==0&&f.nodeType!==3||(o=s+a),f!==r||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(h=f.firstChild)!==null;)d=f,f=h;for(;;){if(f===n)break t;if(d===t&&++u===a&&(o=s),d===r&&++c===i&&(l=s),(h=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=h}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Om={focusedElem:n,selectionRange:t},vd=!1,me=e;me!==null;)if(e=me,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,me=n;else for(;me!==null;){e=me;try{var g=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,m=g.memoizedState,p=e.stateNode,x=p.getSnapshotBeforeUpdate(e.elementType===e.type?y:Oi(e.type,y),m);p.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ee(163))}}catch(S){Ot(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,me=n;break}me=e.return}return g=OS,OS=!1,g}function El(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var r=a.destroy;a.destroy=void 0,r!==void 0&&tg(e,t,r)}a=a.next}while(a!==i)}}function qd(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function ng(n){var e=n.ref;if(e!==null){var t=n.stateNode;n.tag,n=t,typeof e=="function"?e(n):e.current=n}}function PM(n){var e=n.alternate;e!==null&&(n.alternate=null,PM(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[$i],delete e[Hl],delete e[Vm],delete e[YR],delete e[$R])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function kM(n){return n.tag===5||n.tag===3||n.tag===4}function BS(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||kM(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ig(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Sd));else if(i!==4&&(n=n.child,n!==null))for(ig(n,e,t),n=n.sibling;n!==null;)ig(n,e,t),n=n.sibling}function ag(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(ag(n,e,t),n=n.sibling;n!==null;)ag(n,e,t),n=n.sibling}var cn=null,Bi=!1;function er(n,e,t){for(t=t.child;t!==null;)DM(n,e,t),t=t.sibling}function DM(n,e,t){if(Ki&&typeof Ki.onCommitFiberUnmount=="function")try{Ki.onCommitFiberUnmount(Ud,t)}catch{}switch(t.tag){case 5:_n||so(t,e);case 6:var i=cn,a=Bi;cn=null,er(n,e,t),cn=i,Bi=a,cn!==null&&(Bi?(n=cn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):cn.removeChild(t.stateNode));break;case 18:cn!==null&&(Bi?(n=cn,t=t.stateNode,n.nodeType===8?om(n.parentNode,t):n.nodeType===1&&om(n,t),zl(n)):om(cn,t.stateNode));break;case 4:i=cn,a=Bi,cn=t.stateNode.containerInfo,Bi=!0,er(n,e,t),cn=i,Bi=a;break;case 0:case 11:case 14:case 15:if(!_n&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){a=i=i.next;do{var r=a,s=r.destroy;r=r.tag,s!==void 0&&((r&2)!==0||(r&4)!==0)&&tg(t,e,s),a=a.next}while(a!==i)}er(n,e,t);break;case 1:if(!_n&&(so(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Ot(t,e,o)}er(n,e,t);break;case 21:er(n,e,t);break;case 22:t.mode&1?(_n=(i=_n)||t.memoizedState!==null,er(n,e,t),_n=i):er(n,e,t);break;default:er(n,e,t)}}function HS(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new dP),e.forEach(function(i){var a=SP.bind(null,n,i);t.has(i)||(t.add(i),i.then(a,a))})}}function Ni(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var a=t[i];try{var r=n,s=e,o=s;e:for(;o!==null;){switch(o.tag){case 5:cn=o.stateNode,Bi=!1;break e;case 3:cn=o.stateNode.containerInfo,Bi=!0;break e;case 4:cn=o.stateNode.containerInfo,Bi=!0;break e}o=o.return}if(cn===null)throw Error(ee(160));DM(r,s,a),cn=null,Bi=!1;var l=a.alternate;l!==null&&(l.return=null),a.return=null}catch(u){Ot(a,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)FM(e,n),e=e.sibling}function FM(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ni(e,n),Zi(n),i&4){try{El(3,n,n.return),qd(3,n)}catch(y){Ot(n,n.return,y)}try{El(5,n,n.return)}catch(y){Ot(n,n.return,y)}}break;case 1:Ni(e,n),Zi(n),i&512&&t!==null&&so(t,t.return);break;case 5:if(Ni(e,n),Zi(n),i&512&&t!==null&&so(t,t.return),n.flags&32){var a=n.stateNode;try{Pl(a,"")}catch(y){Ot(n,n.return,y)}}if(i&4&&(a=n.stateNode,a!=null)){var r=n.memoizedProps,s=t!==null?t.memoizedProps:r,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&r.type==="radio"&&r.name!=null&&nw(a,r),Em(o,s);var u=Em(o,r);for(s=0;s<l.length;s+=2){var c=l[s],f=l[s+1];c==="style"?ow(a,f):c==="dangerouslySetInnerHTML"?rw(a,f):c==="children"?Pl(a,f):dg(a,c,f,u)}switch(o){case"input":Mm(a,r);break;case"textarea":iw(a,r);break;case"select":var d=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!r.multiple;var h=r.value;h!=null?lo(a,!!r.multiple,h,!1):d!==!!r.multiple&&(r.defaultValue!=null?lo(a,!!r.multiple,r.defaultValue,!0):lo(a,!!r.multiple,r.multiple?[]:"",!1))}a[Hl]=r}catch(y){Ot(n,n.return,y)}}break;case 6:if(Ni(e,n),Zi(n),i&4){if(n.stateNode===null)throw Error(ee(162));a=n.stateNode,r=n.memoizedProps;try{a.nodeValue=r}catch(y){Ot(n,n.return,y)}}break;case 3:if(Ni(e,n),Zi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{zl(e.containerInfo)}catch(y){Ot(n,n.return,y)}break;case 4:Ni(e,n),Zi(n);break;case 13:Ni(e,n),Zi(n),a=n.child,a.flags&8192&&(r=a.memoizedState!==null,a.stateNode.isHidden=r,!r||a.alternate!==null&&a.alternate.memoizedState!==null||(Wg=Gt())),i&4&&HS(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(_n=(u=_n)||c,Ni(e,n),_n=u):Ni(e,n),Zi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&(n.mode&1)!==0)for(me=n,c=n.child;c!==null;){for(f=me=c;me!==null;){switch(d=me,h=d.child,d.tag){case 0:case 11:case 14:case 15:El(4,d,d.return);break;case 1:so(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){Ot(i,t,y)}}break;case 5:so(d,d.return);break;case 22:if(d.memoizedState!==null){GS(f);continue}}h!==null?(h.return=d,me=h):GS(f)}c=c.sibling}e:for(c=null,f=n;;){if(f.tag===5){if(c===null){c=f;try{a=f.stateNode,u?(r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(o=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=sw("display",s))}catch(y){Ot(n,n.return,y)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(y){Ot(n,n.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ni(e,n),Zi(n),i&4&&HS(n);break;case 21:break;default:Ni(e,n),Zi(n)}}function Zi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(kM(t)){var i=t;break e}t=t.return}throw Error(ee(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(Pl(a,""),i.flags&=-33);var r=BS(n);ag(n,r,a);break;case 3:case 4:var s=i.stateNode.containerInfo,o=BS(n);ig(n,o,s);break;default:throw Error(ee(161))}}catch(l){Ot(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function hP(n,e,t){me=n,zM(n,e,t)}function zM(n,e,t){for(var i=(n.mode&1)!==0;me!==null;){var a=me,r=a.child;if(a.tag===22&&i){var s=a.memoizedState!==null||td;if(!s){var o=a.alternate,l=o!==null&&o.memoizedState!==null||_n;o=td;var u=_n;if(td=s,(_n=l)&&!u)for(me=a;me!==null;)s=me,l=s.child,s.tag===22&&s.memoizedState!==null?WS(a):l!==null?(l.return=s,me=l):WS(a);for(;r!==null;)me=r,zM(r,e,t),r=r.sibling;me=a,td=o,_n=u}VS(n,e,t)}else(a.subtreeFlags&8772)!==0&&r!==null?(r.return=a,me=r):VS(n,e,t)}}function VS(n){for(;me!==null;){var e=me;if((e.flags&8772)!==0){var t=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:_n||qd(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!_n)if(t===null)i.componentDidMount();else{var a=e.elementType===e.type?t.memoizedProps:Oi(e.type,t.memoizedProps);i.componentDidUpdate(a,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&LS(e,r,i);break;case 3:var s=e.updateQueue;if(s!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}LS(e,s,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&zl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ee(163))}_n||e.flags&512&&ng(e)}catch(d){Ot(e,e.return,d)}}if(e===n){me=null;break}if(t=e.sibling,t!==null){t.return=e.return,me=t;break}me=e.return}}function GS(n){for(;me!==null;){var e=me;if(e===n){me=null;break}var t=e.sibling;if(t!==null){t.return=e.return,me=t;break}me=e.return}}function WS(n){for(;me!==null;){var e=me;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{qd(4,e)}catch(l){Ot(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var a=e.return;try{i.componentDidMount()}catch(l){Ot(e,a,l)}}var r=e.return;try{ng(e)}catch(l){Ot(e,r,l)}break;case 5:var s=e.return;try{ng(e)}catch(l){Ot(e,s,l)}}}catch(l){Ot(e,e.return,l)}if(e===n){me=null;break}var o=e.sibling;if(o!==null){o.return=e.return,me=o;break}me=e.return}}var pP=Math.ceil,Pd=Ca.ReactCurrentDispatcher,Vg=Ca.ReactCurrentOwner,wi=Ca.ReactCurrentBatchConfig,it=0,on=null,Yt=null,dn=0,Jn=0,oo=vr(0),en=0,Zl=null,as=0,Xd=0,Gg=0,Tl=null,On=null,Wg=0,So=1/0,xa=null,kd=!1,rg=null,fr=null,nd=!1,sr=null,Dd=0,Al=0,sg=null,cd=-1,dd=0;function En(){return(it&6)!==0?Gt():cd!==-1?cd:cd=Gt()}function hr(n){return(n.mode&1)===0?1:(it&2)!==0&&dn!==0?dn&-dn:jR.transition!==null?(dd===0&&(dd=yw()),dd):(n=ht,n!==0||(n=window.event,n=n===void 0?16:Cw(n.type)),n)}function Gi(n,e,t,i){if(50<Al)throw Al=0,sg=null,Error(ee(185));Yl(n,t,i),((it&2)===0||n!==on)&&(n===on&&((it&2)===0&&(Xd|=t),en===4&&ar(n,dn)),Gn(n,i),t===1&&it===0&&(e.mode&1)===0&&(So=Gt()+500,Vd&&yr()))}function Gn(n,e){var t=n.callbackNode;Q2(n,e);var i=xd(n,n===on?dn:0);if(i===0)t!==null&&J_(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&J_(t),e===1)n.tag===0?KR(qS.bind(null,n)):qw(qS.bind(null,n)),XR(function(){(it&6)===0&&yr()}),t=null;else{switch(_w(i)){case 1:t=gg;break;case 4:t=xw;break;case 16:t=gd;break;case 536870912:t=vw;break;default:t=gd}t=WM(t,UM.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function UM(n,e){if(cd=-1,dd=0,(it&6)!==0)throw Error(ee(327));var t=n.callbackNode;if(po()&&n.callbackNode!==t)return null;var i=xd(n,n===on?dn:0);if(i===0)return null;if((i&30)!==0||(i&n.expiredLanes)!==0||e)e=Fd(n,i);else{e=i;var a=it;it|=2;var r=OM();(on!==n||dn!==e)&&(xa=null,So=Gt()+500,Qr(n,e));do try{xP();break}catch(o){NM(n,o)}while(!0);Tg(),Pd.current=r,it=a,Yt!==null?e=0:(on=null,dn=0,e=en)}if(e!==0){if(e===2&&(a=km(n),a!==0&&(i=a,e=og(n,a))),e===1)throw t=Zl,Qr(n,0),ar(n,i),Gn(n,Gt()),t;if(e===6)ar(n,i);else{if(a=n.current.alternate,(i&30)===0&&!mP(a)&&(e=Fd(n,i),e===2&&(r=km(n),r!==0&&(i=r,e=og(n,r))),e===1))throw t=Zl,Qr(n,0),ar(n,i),Gn(n,Gt()),t;switch(n.finishedWork=a,n.finishedLanes=i,e){case 0:case 1:throw Error(ee(345));case 2:$r(n,On,xa);break;case 3:if(ar(n,i),(i&130023424)===i&&(e=Wg+500-Gt(),10<e)){if(xd(n,0)!==0)break;if(a=n.suspendedLanes,(a&i)!==i){En(),n.pingedLanes|=n.suspendedLanes&a;break}n.timeoutHandle=Hm($r.bind(null,n,On,xa),e);break}$r(n,On,xa);break;case 4:if(ar(n,i),(i&4194240)===i)break;for(e=n.eventTimes,a=-1;0<i;){var s=31-Vi(i);r=1<<s,s=e[s],s>a&&(a=s),i&=~r}if(i=a,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*pP(i/1960))-i,10<i){n.timeoutHandle=Hm($r.bind(null,n,On,xa),i);break}$r(n,On,xa);break;case 5:$r(n,On,xa);break;default:throw Error(ee(329))}}}return Gn(n,Gt()),n.callbackNode===t?UM.bind(null,n):null}function og(n,e){var t=Tl;return n.current.memoizedState.isDehydrated&&(Qr(n,e).flags|=256),n=Fd(n,e),n!==2&&(e=On,On=t,e!==null&&lg(e)),n}function lg(n){On===null?On=n:On.push.apply(On,n)}function mP(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var a=t[i],r=a.getSnapshot;a=a.value;try{if(!Wi(r(),a))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ar(n,e){for(e&=~Gg,e&=~Xd,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Vi(e),i=1<<t;n[t]=-1,e&=~i}}function qS(n){if((it&6)!==0)throw Error(ee(327));po();var e=xd(n,0);if((e&1)===0)return Gn(n,Gt()),null;var t=Fd(n,e);if(n.tag!==0&&t===2){var i=km(n);i!==0&&(e=i,t=og(n,i))}if(t===1)throw t=Zl,Qr(n,0),ar(n,e),Gn(n,Gt()),t;if(t===6)throw Error(ee(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,$r(n,On,xa),Gn(n,Gt()),null}function qg(n,e){var t=it;it|=1;try{return n(e)}finally{it=t,it===0&&(So=Gt()+500,Vd&&yr())}}function rs(n){sr!==null&&sr.tag===0&&(it&6)===0&&po();var e=it;it|=1;var t=wi.transition,i=ht;try{if(wi.transition=null,ht=1,n)return n()}finally{ht=i,wi.transition=t,it=e,(it&6)===0&&yr()}}function Xg(){Jn=oo.current,It(oo)}function Qr(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,qR(t)),Yt!==null)for(t=Yt.return;t!==null;){var i=t;switch(Cg(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&wd();break;case 3:yo(),It(Hn),It(Sn),Fg();break;case 5:Dg(i);break;case 4:yo();break;case 13:It(Dt);break;case 19:It(Dt);break;case 10:Ag(i.type._context);break;case 22:case 23:Xg()}t=t.return}if(on=n,Yt=n=pr(n.current,null),dn=Jn=e,en=0,Zl=null,Gg=Xd=as=0,On=Tl=null,jr!==null){for(e=0;e<jr.length;e++)if(t=jr[e],i=t.interleaved,i!==null){t.interleaved=null;var a=i.next,r=t.pending;if(r!==null){var s=r.next;r.next=a,i.next=s}t.pending=i}jr=null}return n}function NM(n,e){do{var t=Yt;try{if(Tg(),od.current=Rd,Ad){for(var i=Ft.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}Ad=!1}if(is=0,sn=Qt=Ft=null,Il=!1,Wl=0,Vg.current=null,t===null||t.return===null){en=1,Zl=e,Yt=null;break}e:{var r=n,s=t.return,o=t,l=e;if(e=dn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,f=c.tag;if((c.mode&1)===0&&(f===0||f===11||f===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var h=PS(s);if(h!==null){h.flags&=-257,kS(h,s,o,r,e),h.mode&1&&RS(r,u,e),e=h,l=u;var g=e.updateQueue;if(g===null){var y=new Set;y.add(l),e.updateQueue=y}else g.add(l);break e}else{if((e&1)===0){RS(r,u,e),Zg();break e}l=Error(ee(426))}}else if(Rt&&o.mode&1){var m=PS(s);if(m!==null){(m.flags&65536)===0&&(m.flags|=256),kS(m,s,o,r,e),Ig(_o(l,o));break e}}r=l=_o(l,o),en!==4&&(en=2),Tl===null?Tl=[r]:Tl.push(r),r=s;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var p=SM(r,l,e);bS(r,p);break e;case 1:o=l;var x=r.type,v=r.stateNode;if((r.flags&128)===0&&(typeof x.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(fr===null||!fr.has(v)))){r.flags|=65536,e&=-e,r.lanes|=e;var S=wM(r,o,e);bS(r,S);break e}}r=r.return}while(r!==null)}HM(t)}catch(C){e=C,Yt===t&&t!==null&&(Yt=t=t.return);continue}break}while(!0)}function OM(){var n=Pd.current;return Pd.current=Rd,n===null?Rd:n}function Zg(){(en===0||en===3||en===2)&&(en=4),on===null||(as&268435455)===0&&(Xd&268435455)===0||ar(on,dn)}function Fd(n,e){var t=it;it|=2;var i=OM();(on!==n||dn!==e)&&(xa=null,Qr(n,e));do try{gP();break}catch(a){NM(n,a)}while(!0);if(Tg(),it=t,Pd.current=i,Yt!==null)throw Error(ee(261));return on=null,dn=0,en}function gP(){for(;Yt!==null;)BM(Yt)}function xP(){for(;Yt!==null&&!W2();)BM(Yt)}function BM(n){var e=GM(n.alternate,n,Jn);n.memoizedProps=n.pendingProps,e===null?HM(n):Yt=e,Vg.current=null}function HM(n){var e=n;do{var t=e.alternate;if(n=e.return,(e.flags&32768)===0){if(t=uP(t,e,Jn),t!==null){Yt=t;return}}else{if(t=cP(t,e),t!==null){t.flags&=32767,Yt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,Yt=null;return}}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=n}while(e!==null);en===0&&(en=5)}function $r(n,e,t){var i=ht,a=wi.transition;try{wi.transition=null,ht=1,vP(n,e,t,i)}finally{wi.transition=a,ht=i}return null}function vP(n,e,t,i){do po();while(sr!==null);if((it&6)!==0)throw Error(ee(327));t=n.finishedWork;var a=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ee(177));n.callbackNode=null,n.callbackPriority=0;var r=t.lanes|t.childLanes;if(eR(n,r),n===on&&(Yt=on=null,dn=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||nd||(nd=!0,WM(gd,function(){return po(),null})),r=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||r){r=wi.transition,wi.transition=null;var s=ht;ht=1;var o=it;it|=4,Vg.current=null,fP(n,t),FM(t,n),BR(Om),vd=!!Nm,Om=Nm=null,n.current=t,hP(t,n,a),q2(),it=o,ht=s,wi.transition=r}else n.current=t;if(nd&&(nd=!1,sr=n,Dd=a),r=n.pendingLanes,r===0&&(fr=null),Y2(t.stateNode,i),Gn(n,Gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)a=e[t],i(a.value,{componentStack:a.stack,digest:a.digest});if(kd)throw kd=!1,n=rg,rg=null,n;return(Dd&1)!==0&&n.tag!==0&&po(),r=n.pendingLanes,(r&1)!==0?n===sg?Al++:(Al=0,sg=n):Al=0,yr(),null}function po(){if(sr!==null){var n=_w(Dd),e=wi.transition,t=ht;try{if(wi.transition=null,ht=16>n?16:n,sr===null)var i=!1;else{if(n=sr,sr=null,Dd=0,(it&6)!==0)throw Error(ee(331));var a=it;for(it|=4,me=n.current;me!==null;){var r=me,s=r.child;if((me.flags&16)!==0){var o=r.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(me=u;me!==null;){var c=me;switch(c.tag){case 0:case 11:case 15:El(8,c,r)}var f=c.child;if(f!==null)f.return=c,me=f;else for(;me!==null;){c=me;var d=c.sibling,h=c.return;if(PM(c),c===u){me=null;break}if(d!==null){d.return=h,me=d;break}me=h}}}var g=r.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var m=y.sibling;y.sibling=null,y=m}while(y!==null)}}me=r}}if((r.subtreeFlags&2064)!==0&&s!==null)s.return=r,me=s;else e:for(;me!==null;){if(r=me,(r.flags&2048)!==0)switch(r.tag){case 0:case 11:case 15:El(9,r,r.return)}var p=r.sibling;if(p!==null){p.return=r.return,me=p;break e}me=r.return}}var x=n.current;for(me=x;me!==null;){s=me;var v=s.child;if((s.subtreeFlags&2064)!==0&&v!==null)v.return=s,me=v;else e:for(s=x;me!==null;){if(o=me,(o.flags&2048)!==0)try{switch(o.tag){case 0:case 11:case 15:qd(9,o)}}catch(C){Ot(o,o.return,C)}if(o===s){me=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,me=S;break e}me=o.return}}if(it=a,yr(),Ki&&typeof Ki.onPostCommitFiberRoot=="function")try{Ki.onPostCommitFiberRoot(Ud,n)}catch{}i=!0}return i}finally{ht=t,wi.transition=e}}return!1}function XS(n,e,t){e=_o(t,e),e=SM(n,e,1),n=dr(n,e,1),e=En(),n!==null&&(Yl(n,1,e),Gn(n,e))}function Ot(n,e,t){if(n.tag===3)XS(n,n,t);else for(;e!==null;){if(e.tag===3){XS(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(fr===null||!fr.has(i))){n=_o(t,n),n=wM(e,n,1),e=dr(e,n,1),n=En(),e!==null&&(Yl(e,1,n),Gn(e,n));break}}e=e.return}}function yP(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=En(),n.pingedLanes|=n.suspendedLanes&t,on===n&&(dn&t)===t&&(en===4||en===3&&(dn&130023424)===dn&&500>Gt()-Wg?Qr(n,0):Gg|=t),Gn(n,e)}function VM(n,e){e===0&&((n.mode&1)===0?e=1:(e=Vc,Vc<<=1,(Vc&130023424)===0&&(Vc=4194304)));var t=En();n=ba(n,e),n!==null&&(Yl(n,e,t),Gn(n,t))}function _P(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),VM(n,t)}function SP(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,a=n.memoizedState;a!==null&&(t=a.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ee(314))}i!==null&&i.delete(e),VM(n,t)}var GM;GM=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Hn.current)Bn=!0;else{if((n.lanes&t)===0&&(e.flags&128)===0)return Bn=!1,lP(n,e,t);Bn=(n.flags&131072)!==0}else Bn=!1,Rt&&(e.flags&1048576)!==0&&Xw(e,Ld,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ud(n,e),n=e.pendingProps;var a=go(e,Sn.current);ho(e,t),a=Ug(null,e,i,n,a,t);var r=Ng();return e.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Vn(i)?(r=!0,Md(e)):r=!1,e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Pg(e),a.updater=Gd,e.stateNode=a,a._reactInternals=e,Ym(e,i,n,t),e=jm(null,e,i,!0,r,t)):(e.tag=0,Rt&&r&&Lg(e),In(null,e,a,t),e=e.child),e;case 16:i=e.elementType;e:{switch(ud(n,e),n=e.pendingProps,a=i._init,i=a(i._payload),e.type=i,a=e.tag=MP(i),n=Oi(i,n),a){case 0:e=Km(null,e,i,n,t);break e;case 1:e=zS(null,e,i,n,t);break e;case 11:e=DS(null,e,i,n,t);break e;case 14:e=FS(null,e,i,Oi(i.type,n),t);break e}throw Error(ee(306,i,""))}return e;case 0:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Oi(i,a),Km(n,e,i,a,t);case 1:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Oi(i,a),zS(n,e,i,a,t);case 3:e:{if(CM(e),n===null)throw Error(ee(387));i=e.pendingProps,r=e.memoizedState,a=r.element,Kw(n,e),Ed(e,i,null,t);var s=e.memoizedState;if(i=s.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){a=_o(Error(ee(423)),e),e=US(n,e,i,t,a);break e}else if(i!==a){a=_o(Error(ee(424)),e),e=US(n,e,i,t,a);break e}else for(Qn=cr(e.stateNode.containerInfo.firstChild),ei=e,Rt=!0,Hi=null,t=eM(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(xo(),i===a){e=La(n,e,t);break e}In(n,e,i,t)}e=e.child}return e;case 5:return tM(e),n===null&&qm(e),i=e.type,a=e.pendingProps,r=n!==null?n.memoizedProps:null,s=a.children,Bm(i,a)?s=null:r!==null&&Bm(i,r)&&(e.flags|=32),LM(n,e),In(n,e,s,t),e.child;case 6:return n===null&&qm(e),null;case 13:return IM(n,e,t);case 4:return kg(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=vo(e,null,i,t):In(n,e,i,t),e.child;case 11:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Oi(i,a),DS(n,e,i,a,t);case 7:return In(n,e,e.pendingProps,t),e.child;case 8:return In(n,e,e.pendingProps.children,t),e.child;case 12:return In(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,a=e.pendingProps,r=e.memoizedProps,s=a.value,wt(Cd,i._currentValue),i._currentValue=s,r!==null)if(Wi(r.value,s)){if(r.children===a.children&&!Hn.current){e=La(n,e,t);break e}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){s=r.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(r.tag===1){l=Sa(-1,t&-t),l.tag=2;var u=r.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}r.lanes|=t,l=r.alternate,l!==null&&(l.lanes|=t),Xm(r.return,t,e),o.lanes|=t;break}l=l.next}}else if(r.tag===10)s=r.type===e.type?null:r.child;else if(r.tag===18){if(s=r.return,s===null)throw Error(ee(341));s.lanes|=t,o=s.alternate,o!==null&&(o.lanes|=t),Xm(s,t,e),s=r.sibling}else s=r.child;if(s!==null)s.return=r;else for(s=r;s!==null;){if(s===e){s=null;break}if(r=s.sibling,r!==null){r.return=s.return,s=r;break}s=s.return}r=s}In(n,e,a.children,t),e=e.child}return e;case 9:return a=e.type,i=e.pendingProps.children,ho(e,t),a=Mi(a),i=i(a),e.flags|=1,In(n,e,i,t),e.child;case 14:return i=e.type,a=Oi(i,e.pendingProps),a=Oi(i.type,a),FS(n,e,i,a,t);case 15:return MM(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Oi(i,a),ud(n,e),e.tag=1,Vn(i)?(n=!0,Md(e)):n=!1,ho(e,t),Jw(e,i,a),Ym(e,i,a,t),jm(null,e,i,!0,n,t);case 19:return EM(n,e,t);case 22:return bM(n,e,t)}throw Error(ee(156,e.tag))};function WM(n,e){return gw(n,e)}function wP(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Si(n,e,t,i){return new wP(n,e,t,i)}function Yg(n){return n=n.prototype,!(!n||!n.isReactComponent)}function MP(n){if(typeof n=="function")return Yg(n)?1:0;if(n!=null){if(n=n.$$typeof,n===hg)return 11;if(n===pg)return 14}return 2}function pr(n,e){var t=n.alternate;return t===null?(t=Si(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function fd(n,e,t,i,a,r){var s=2;if(i=n,typeof n=="function")Yg(n)&&(s=1);else if(typeof n=="string")s=5;else e:switch(n){case js:return es(t.children,a,r,e);case fg:s=8,a|=8;break;case vm:return n=Si(12,t,e,a|2),n.elementType=vm,n.lanes=r,n;case ym:return n=Si(13,t,e,a),n.elementType=ym,n.lanes=r,n;case _m:return n=Si(19,t,e,a),n.elementType=_m,n.lanes=r,n;case QS:return Zd(t,a,r,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case jS:s=10;break e;case JS:s=9;break e;case hg:s=11;break e;case pg:s=14;break e;case tr:s=16,i=null;break e}throw Error(ee(130,n==null?n:typeof n,""))}return e=Si(s,t,e,a),e.elementType=n,e.type=i,e.lanes=r,e}function es(n,e,t,i){return n=Si(7,n,i,e),n.lanes=t,n}function Zd(n,e,t,i){return n=Si(22,n,i,e),n.elementType=QS,n.lanes=t,n.stateNode={isHidden:!1},n}function mm(n,e,t){return n=Si(6,n,null,e),n.lanes=t,n}function gm(n,e,t){return e=Si(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function bP(n,e,t,i,a){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qp(0),this.expirationTimes=Qp(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qp(0),this.identifierPrefix=i,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function $g(n,e,t,i,a,r,s,o,l){return n=new bP(n,e,t,o,l),e===1?(e=1,r===!0&&(e|=8)):e=0,r=Si(3,null,null,e),n.current=r,r.stateNode=n,r.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Pg(r),n}function LP(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ks,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function qM(n){if(!n)return gr;n=n._reactInternals;e:{if(os(n)!==n||n.tag!==1)throw Error(ee(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Vn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ee(171))}if(n.tag===1){var t=n.type;if(Vn(t))return Ww(n,t,e)}return e}function XM(n,e,t,i,a,r,s,o,l){return n=$g(t,i,!0,n,a,r,s,o,l),n.context=qM(null),t=n.current,i=En(),a=hr(t),r=Sa(i,a),r.callback=e??null,dr(t,r,a),n.current.lanes=a,Yl(n,a,i),Gn(n,i),n}function Yd(n,e,t,i){var a=e.current,r=En(),s=hr(a);return t=qM(t),e.context===null?e.context=t:e.pendingContext=t,e=Sa(r,s),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=dr(a,e,s),n!==null&&(Gi(n,a,s,r),sd(n,a,s)),s}function zd(n){return n=n.current,n.child?(n.child.tag===5,n.child.stateNode):null}function ZS(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Kg(n,e){ZS(n,e),(n=n.alternate)&&ZS(n,e)}function CP(){return null}var ZM=typeof reportError=="function"?reportError:function(n){console.error(n)};function jg(n){this._internalRoot=n}$d.prototype.render=jg.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ee(409));Yd(n,e,null,null)};$d.prototype.unmount=jg.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;rs(function(){Yd(null,n,null,null)}),e[Ma]=null}};function $d(n){this._internalRoot=n}$d.prototype.unstable_scheduleHydration=function(n){if(n){var e=Mw();n={blockedOn:null,target:n,priority:e};for(var t=0;t<ir.length&&e!==0&&e<ir[t].priority;t++);ir.splice(t,0,n),t===0&&Lw(n)}};function Jg(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Kd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function YS(){}function IP(n,e,t,i,a){if(a){if(typeof i=="function"){var r=i;i=function(){var u=zd(s);r.call(u)}}var s=XM(e,i,n,0,null,!1,!1,"",YS);return n._reactRootContainer=s,n[Ma]=s.current,Ol(n.nodeType===8?n.parentNode:n),rs(),s}for(;a=n.lastChild;)n.removeChild(a);if(typeof i=="function"){var o=i;i=function(){var u=zd(l);o.call(u)}}var l=$g(n,0,!1,null,null,!1,!1,"",YS);return n._reactRootContainer=l,n[Ma]=l.current,Ol(n.nodeType===8?n.parentNode:n),rs(function(){Yd(e,l,t,i)}),l}function jd(n,e,t,i,a){var r=t._reactRootContainer;if(r){var s=r;if(typeof a=="function"){var o=a;a=function(){var l=zd(s);o.call(l)}}Yd(e,s,n,a)}else s=IP(t,e,n,a,i);return zd(s)}Sw=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=_l(e.pendingLanes);t!==0&&(xg(e,t|1),Gn(e,Gt()),(it&6)===0&&(So=Gt()+500,yr()))}break;case 13:rs(function(){var i=ba(n,1);if(i!==null){var a=En();Gi(i,n,1,a)}}),Kg(n,1)}};vg=function(n){if(n.tag===13){var e=ba(n,134217728);if(e!==null){var t=En();Gi(e,n,134217728,t)}Kg(n,134217728)}};ww=function(n){if(n.tag===13){var e=hr(n),t=ba(n,e);if(t!==null){var i=En();Gi(t,n,e,i)}Kg(n,e)}};Mw=function(){return ht};bw=function(n,e){var t=ht;try{return ht=n,e()}finally{ht=t}};Am=function(n,e,t){switch(e){case"input":if(Mm(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var a=Hd(i);if(!a)throw Error(ee(90));tw(i),Mm(i,a)}}}break;case"textarea":iw(n,t);break;case"select":e=t.value,e!=null&&lo(n,!!t.multiple,e,!1)}};cw=qg;dw=rs;var EP={usingClientEntryPoint:!1,Events:[Kl,to,Hd,lw,uw,qg]},gl={findFiberByHostInstance:Kr,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},TP={bundleType:gl.bundleType,version:gl.version,rendererPackageName:gl.rendererPackageName,rendererConfig:gl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ca.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=pw(n),n===null?null:n.stateNode},findFiberByHostInstance:gl.findFiberByHostInstance||CP,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(xl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!xl.isDisabled&&xl.supportsFiber))try{Ud=xl.inject(TP),Ki=xl}catch{}var xl;ii.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=EP;ii.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Jg(e))throw Error(ee(200));return LP(n,e,null,t)};ii.createRoot=function(n,e){if(!Jg(n))throw Error(ee(299));var t=!1,i="",a=ZM;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(a=e.onRecoverableError)),e=$g(n,1,!1,null,null,t,!1,i,a),n[Ma]=e.current,Ol(n.nodeType===8?n.parentNode:n),new jg(e)};ii.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ee(188)):(n=Object.keys(n).join(","),Error(ee(268,n)));return n=pw(e),n=n===null?null:n.stateNode,n};ii.flushSync=function(n){return rs(n)};ii.hydrate=function(n,e,t){if(!Kd(e))throw Error(ee(200));return jd(null,n,e,!0,t)};ii.hydrateRoot=function(n,e,t){if(!Jg(n))throw Error(ee(405));var i=t!=null&&t.hydratedSources||null,a=!1,r="",s=ZM;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),e=XM(e,null,n,1,t??null,a,!1,r,s),n[Ma]=e.current,Ol(n),i)for(n=0;n<i.length;n++)t=i[n],a=t._getVersion,a=a(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,a]:e.mutableSourceEagerHydrationData.push(t,a);return new $d(e)};ii.render=function(n,e,t){if(!Kd(e))throw Error(ee(200));return jd(null,n,e,!1,t)};ii.unmountComponentAtNode=function(n){if(!Kd(n))throw Error(ee(40));return n._reactRootContainer?(rs(function(){jd(null,null,n,!1,function(){n._reactRootContainer=null,n[Ma]=null})}),!0):!1};ii.unstable_batchedUpdates=qg;ii.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Kd(t))throw Error(ee(200));if(n==null||n._reactInternals===void 0)throw Error(ee(38));return jd(n,e,t,!1,i)};ii.version="18.2.0-next-9e3b772b8-20220608"});var jM=Qi((HU,KM)=>{"use strict";function $M(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($M)}catch(n){console.error(n)}}$M(),KM.exports=YM()});var QM=Qi(Qg=>{"use strict";var JM=jM();Qg.createRoot=JM.createRoot,Qg.hydrateRoot=JM.hydrateRoot;var VU});var vt=Ye(tn());Sr();var Ex=Ye(tn());var au=class extends Ex.Component{constructor(){super(...arguments);E(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t){this.props.onError(t)}render(){return this.state.failed?null:this.props.children}};var si=Ye(tn());var ou=Ye(tn());var ru=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();var Tx=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();var Ax=n=>n.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,i)=>i?i.toUpperCase():t.toLowerCase());var uf=n=>{let e=Ax(n);return e.charAt(0).toUpperCase()+e.slice(1)};var Lo=Ye(tn());var su={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Rx=n=>{for(let e in n)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var cs=Ye(tn());var k1=(0,cs.createContext)({});var Px=()=>(0,cs.useContext)(k1);var kx=(0,Lo.forwardRef)(({color:n,size:e,strokeWidth:t,absoluteStrokeWidth:i,className:a="",children:r,iconNode:s,...o},l)=>{let{size:u=24,strokeWidth:c=2,absoluteStrokeWidth:f=!1,color:d="currentColor",className:h=""}=Px()??{},g=i??f?Number(t??c)*24/Number(e??u):t??c;return(0,Lo.createElement)("svg",{ref:l,...su,width:e??u??su.width,height:e??u??su.height,stroke:n??d,strokeWidth:g,className:ru("lucide",h,a),...!r&&!Rx(o)&&{"aria-hidden":"true"},...o},[...s.map(([y,m])=>(0,Lo.createElement)(y,m)),...Array.isArray(r)?r:[r]])});var et=(n,e)=>{let t=(0,ou.forwardRef)(({className:i,...a},r)=>(0,ou.createElement)(kx,{ref:r,iconNode:e,className:ru(`lucide-${Tx(uf(n))}`,`lucide-${n}`,i),...a}));return t.displayName=uf(n),t};var D1=[["path",{d:"M11 20H2",key:"nlcfvz"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z",key:"au4z13"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14",key:"74r1mk"}],["path",{d:"M14 12h.01",key:"1jfl7z"}],["path",{d:"M22 20h-3",key:"vhrsz"}]],wr=et("door-open",D1);var F1=[["path",{d:"M11.652 6H18",key:"voqkpr"}],["path",{d:"M12 13v1",key:"176q98"}],["path",{d:"M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V6",key:"dzyf92"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8a4 4 0 0 0-.55 1.007",key:"1hvcfn"}]],Co=et("flashlight-off",F1);var z1=[["path",{d:"M12 13v1",key:"176q98"}],["path",{d:"M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z",key:"17vh7j"}],["path",{d:"M6 6h12",key:"n6hhss"}]],Io=et("flashlight",z1);var U1=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]],Eo=et("hand",U1);var N1=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],ea=et("house",N1);var O1=[["path",{d:"M16 10h2",key:"8sgtl7"}],["path",{d:"M16 14h2",key:"epxaof"}],["path",{d:"M6.17 15a3 3 0 0 1 5.66 0",key:"n6f512"}],["circle",{cx:"9",cy:"11",r:"2",key:"yxgjnd"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2",key:"qneu4z"}]],To=et("id-card",O1);var B1=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],Ao=et("key-round",B1);var H1=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Ro=et("maximize-2",H1);var V1=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Po=et("pause",V1);var G1=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],ds=et("play",G1);var W1=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],ko=et("refresh-cw",W1);var q1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Do=et("rotate-ccw",q1);var X1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Fo=et("volume-2",X1);var Z1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],zo=et("volume-x",Z1);var Y1=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],Uo=et("wind",Y1);var $1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],No=et("x",$1);var K1=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Oo=et("zap",K1);Ta();un();var Aa=Ye(tn()),cf=(0,Aa.createContext)(null);function nn(){let n=(0,Aa.useContext)(cf);if(!n)throw new Error("useGame must be used inside <Game>");return n}function xt(n){let{store:e}=nn();return(0,Aa.useSyncExternalStore)(e.subscribe,()=>n(e.getState()))}function Ra(n){let{engine:e}=nn();(0,Aa.useEffect)(()=>{if(e)return e.frameListeners.add(n),()=>{e.frameListeners.delete(n)}},[e,n])}var Mr=Ye(tn());var ta=Ye(Pt()),uu=220,Ux=uu/(Math.PI*2/3),Nx=[{label:"N",yaw:0},{label:"E",yaw:-Math.PI/2},{label:"S",yaw:Math.PI},{label:"W",yaw:Math.PI/2}];function ib(n){let e=(n+Math.PI)%(Math.PI*2);return e<0&&(e+=Math.PI*2),e-Math.PI}function Ox(){let{engine:n}=nn(),e=(0,Mr.useRef)([]),t=(0,Mr.useRef)(null),i=(0,Mr.useRef)(null),a=(0,Mr.useRef)(-1);return Ra((0,Mr.useCallback)(()=>{if(!n)return;let r=n.live;Nx.forEach((u,c)=>{let f=e.current[c];if(!f)return;let d=ib(u.yaw-r.yaw),h=Math.abs(d)<Math.PI/3;f.style.opacity=h?String(1-Math.abs(d)/(Math.PI/3)):"0",h&&(f.style.transform=`translateX(${uu/2-d*Ux}px) translateX(-50%)`)});let s=t.current;if(!s)return;if(r.markerBearing===null){s.style.opacity="0";return}let o=Math.max(-Math.PI/3,Math.min(Math.PI/3,r.markerBearing));s.style.opacity="1",s.style.transform=`translateX(${uu/2-o*Ux}px) translateX(-50%)`;let l=Math.round(r.markerDist);if(l!==a.current&&i.current){a.current=l;let u=Math.abs(r.markerBearing)>Math.PI/3?r.markerBearing>0?"\u25C0 ":" \u25B6":"";i.current.textContent=u.startsWith("\u25C0")?`${u}${l}m`:`${l}m${u}`}},[n])),(0,ta.jsxs)("div",{"data-hud":"compass",className:"font-tape hud-text relative h-[46px] overflow-hidden text-[16px] tracking-normal text-white/80",style:{width:uu},children:[(0,ta.jsx)("div",{className:"absolute inset-x-0 top-[20px] h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"}),(0,ta.jsx)("div",{className:"absolute left-1/2 top-[13px] h-[13px] w-px bg-white/70"}),Nx.map((r,s)=>(0,ta.jsx)("span",{ref:o=>{e.current[s]=o},className:"absolute left-0 top-0 font-bold text-white",style:{opacity:0},children:r.label},r.label)),(0,ta.jsxs)("div",{ref:t,className:"absolute left-0 top-[25px] flex flex-col items-center text-[#ffd76a]",style:{opacity:0},children:[(0,ta.jsx)("span",{className:"h-0 w-0 border-x-[5px] border-b-[7px] border-x-transparent border-b-[#ffd76a]"}),(0,ta.jsx)("span",{ref:i,className:"text-[14px] leading-tight"})]})]})}var cu=Ye(tn());function du(){return typeof window>"u"?!1:navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches}function ab(n,e,t){let i=n<360||e<620,a=n>=900&&e>=620,r=t+(i?28:34),s=i?80:a?104:92,o=i?38:40,l=i?12:20,u=i?176:a?216:196,c=i?68:76,f=r+s*2+o+14;return{width:n,height:e,compact:i,bottom:r,button:s,gap:o,side:l,stickSize:u,stickX:l+u/2,stickY:r+u/2,stickActivation:{right:Math.min(n*.5,l+u+24),top:Math.max(e*.65,e-r-u-24)},promptHeight:c,promptBottom:f,messagesBottom:f+c+10,maxMessages:i?1:e<800?2:3,miniMap:i?76:88,bigMap:Math.max(160,Math.min(n-32,e-200,420)),cardTop:e*.38,showCard:e-t>=680}}function Bx(n,e){let[t,i]=(0,cu.useState)(()=>({width:typeof window<"u"?window.innerWidth:360,height:typeof window<"u"?window.innerHeight:640}));return(0,cu.useLayoutEffect)(()=>{let a=n.current;if(!a)return;let r=()=>{let o=a.clientWidth,l=a.clientHeight;o<=0||l<=0||i(u=>u.width===o&&u.height===l?u:{width:o,height:l})};r();let s=new ResizeObserver(r);return s.observe(a),()=>s.disconnect()},[n]),ab(t.width,t.height,e)}var ka=Ye(tn());bt();function Vx(n){let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Gx(n,e,t,i){let{map:a,explored:r}=t;n.clearRect(0,0,e,e),n.fillStyle="rgba(8, 8, 6, 0.72)",n.fillRect(0,0,e,e);let s=t.x/2,o=t.z/2,l=i?i*2:Math.max(a.w,a.h),u=e/l,c=i?e/2-s*u:(e-a.w*u)/2,f=i?e/2-o*u:(e-a.h*u)/2,d=i?Math.max(0,Math.floor(s-i)):0,h=i?Math.min(a.w-1,Math.ceil(s+i)):a.w-1,g=i?Math.max(0,Math.floor(o-i)):0,y=i?Math.min(a.h-1,Math.ceil(o+i)):a.h-1;n.fillStyle="rgba(232, 212, 138, 0.55)";for(let x=g;x<=y;x++)for(let v=d;v<=h;v++){let S=x*a.w+v;!r[S]||a.solid[S]||(a.flags[S]&ri)!==0||n.fillRect(c+v*u,f+x*u,u+.5,u+.5)}n.fillStyle="#5dff9a";for(let x of a.portals)r[x.cz*a.w+x.cx]&&n.fillRect(c+x.cx*u,f+x.cz*u,u+.5,u+.5);n.fillStyle="#ffd23a";for(let x of t.pickups){let v=c+x.x/2*u,S=f+x.z/2*u,C=Math.max(5,u*.9);v<-C||S<-C||v>e+C||S>e+C||(n.fillRect(v-C/2,S-C*.32,C,C*.64),n.fillRect(v+C/2,S-C*.16,C*.16,C*.32))}if(t.marker){let x=c+t.marker.x/2*u,v=f+t.marker.z/2*u;x>=0&&v>=0&&x<=e&&v<=e&&(n.strokeStyle="#ffd76a",n.lineWidth=2,n.beginPath(),n.arc(x,v,Math.max(4,u*.9),0,Math.PI*2),n.stroke())}t.threats.forEach((x,v)=>{let S=Math.floor(t.clock/1.3),C=x.hot?.5:2.2,I=c+(x.x/2+(Vx(S*12.9+v*7.1)-.5)*C)*u,L=f+(x.z/2+(Vx(S*4.7+v*3.3)-.5)*C)*u,A=Math.max(11,u*(x.hot?2.2:3.1));if(I<-A||L<-A||I>e+A||L>e+A)return;let F=Math.sin(t.clock*(x.hot?9:2.3)+v*1.7),_=x.hot?.62+.3*F:.55*Math.max(0,F);if(_<.02)return;let M=n.createRadialGradient(I,L,0,I,L,A);M.addColorStop(0,`rgba(255, 46, 32, ${_.toFixed(3)})`),M.addColorStop(.55,`rgba(255, 46, 32, ${(_*.35).toFixed(3)})`),M.addColorStop(1,"rgba(255, 46, 32, 0)"),n.fillStyle=M,n.fillRect(I-A,L-A,A*2,A*2)});let m=c+s*u,p=f+o*u;n.save(),n.translate(m,p),n.rotate(-t.yaw),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(0,-7),n.lineTo(5,6),n.lineTo(0,3),n.lineTo(-5,6),n.closePath(),n.fill(),n.restore()}var Wx=Ye(Pt());function df({size:n,radius:e}){let{engine:t}=nn(),i=(0,ka.useRef)(null),a=(0,ka.useRef)(0),r=Math.min(2,typeof window<"u"&&window.devicePixelRatio||1),s=(0,ka.useCallback)(()=>{let o=i.current,l=t?.getMapView(),u=o?.getContext("2d");!o||!u||!l||(u.setTransform(r,0,0,r,0,0),Gx(u,n,l,e))},[t,n,e,r]);return(0,ka.useEffect)(s,[s]),Ra((0,ka.useCallback)(()=>{a.current=(a.current+1)%10,a.current===0&&s()},[s])),(0,Wx.jsx)("canvas",{ref:i,width:n*r,height:n*r,style:{width:n,height:n}})}var an=Ye(tn());Ta();var mt=Ye(Pt()),rb=10,sb=320,qx="touch-btn pointer-events-auto relative flex flex-col items-center justify-center rounded-full border backdrop-blur-[2px] transition-transform active:scale-90",Xx="border-white/35 bg-black/40 text-white/90",Zx="border-[#e8d48a] bg-[#e8d48a]/25 text-[#fff3c4]";function Yx({layout:n,touchUi:e}){let{input:t,engine:i}=nn(),a=(0,an.useRef)(null),r=(0,an.useRef)(null),s=(0,an.useRef)(null),o=(0,an.useRef)(null),l=(0,an.useRef)(null),u=(0,an.useRef)(null),c=(0,an.useRef)(null),f=xt(Z=>Z.prompt),d=xt(Z=>Z.flashlight),h=xt(Z=>Z.torchMode==="strobe"),g=xt(Z=>Z.battery),y=xt(Z=>Z.batteries),m=xt(Z=>Z.sprinting),p=xt(Z=>Z.exhausted),[x,v]=(0,an.useState)(!1),S=x||m,C=xt(Z=>Z.note!==null),I=f!==null&&!C,L=(0,an.useRef)(I);L.current=I;let{bottom:A,stickX:F,stickY:_,stickSize:M,button:H}=n,B=Math.round(M*.4),G=(M-B)/2-8,J=G*.13,V=H/2-2,ne=2*Math.PI*V;Ra((0,an.useCallback)(()=>{if(!i)return;if(!u.current){let Ae=Math.hypot(t.moveX,t.moveY),Ee=G/Math.max(1,Ae);s.current&&(s.current.style.transform=`translate(${t.moveX*Ee}px, ${-t.moveY*Ee}px)`),r.current&&(r.current.style.opacity=Ae>0?"1":"0.4")}o.current&&(o.current.style.strokeDashoffset=String(ne*(1-i.live.stamina/100)));let Z=l.current,Ie=a.current;if(Z&&Ie){let Ae=i.live.prompt;Z.style.opacity=Ae?"1":"0",Ae&&(Z.style.transform=`translate(${Ae.x*Ie.clientWidth}px, ${Ae.y*Ie.clientHeight}px)`)}},[i,t,ne,G]));let W=(0,an.useCallback)((Z,Ie,Ae)=>{let Ee=r.current;Ee&&(Ee.style.transform=`translate(${Z-M/2}px, ${Ie-M/2}px)`,Ee.style.opacity=Ae?"1":"0.4")},[M]),oe=(0,an.useCallback)(()=>{let Z=a.current;!Z||u.current||Z.clientWidth<=0||Z.clientHeight<=0||W(F,Z.clientHeight-_,!1)},[F,_,W]);(0,an.useEffect)(()=>{let Z=a.current;if(!Z)return;oe();let Ie=new ResizeObserver(oe);return Ie.observe(Z),()=>Ie.disconnect()},[oe]),(0,an.useEffect)(()=>{C&&(u.current=null,c.current=null,v(!1),t.reset(),s.current&&(s.current.style.transform="translate(0px, 0px)"),oe())},[C,t,oe]);let pe=Z=>{if(C)return;let Ie=a.current;if(!Ie)return;let Ae=Z.pointerType==="mouse";if(Ae&&Z.button!==0)return;let Ee=Ie.getBoundingClientRect(),R=Z.clientX-Ee.left,yt=Z.clientY-Ee.top,He=Ae?Math.hypot(R-F,yt-(Ee.height-_))<=M/2:R>=0&&R<n.stickActivation.right&&yt>n.stickActivation.top&&yt<=Ee.height;if(!u.current&&He)u.current={id:Z.pointerId,ox:R,oy:yt},W(R,yt,!0);else if(!c.current)c.current={id:Z.pointerId,x:Z.clientX,y:Z.clientY,travel:0,at:performance.now(),mouse:Ae},Ae&&!e&&i?.lockPointer();else return;try{Ie.setPointerCapture(Z.pointerId)}catch{}},we=Z=>{if(C)return;let Ie=a.current;if(!Ie)return;if(Z.pointerType==="mouse"&&Z.buttons===0){je(Z.pointerId,!1);return}let Ae=u.current;if(Ae&&Ae.id===Z.pointerId){let R=Ie.getBoundingClientRect(),yt=Z.clientX-R.left-Ae.ox,He=Z.clientY-R.top-Ae.oy,Ge=Math.hypot(yt,He),ke=Ge<=J?0:Math.min(1,(Ge-J)/(G-J)),pt=Ge>0?ke/Ge:0;if(t.moveX=yt*pt,t.moveY=-He*pt,s.current){let De=Ge>G?G/Ge:1;s.current.style.transform=`translate(${yt*De}px, ${He*De}px)`}return}let Ee=c.current;if(Ee&&Ee.id===Z.pointerId){if(Ee.mouse&&document.pointerLockElement)return;let R=Ie.getBoundingClientRect(),yt=Ee.mouse?.0022:3.5/Math.min(480,Math.max(280,R.width)),He=Z.clientX-Ee.x,Ge=Z.clientY-Ee.y;t.addLook(-He*yt,-Ge*yt*.85),Ee.travel+=Math.abs(He)+Math.abs(Ge),Ee.x=Z.clientX,Ee.y=Z.clientY}},je=(Z,Ie)=>{u.current?.id===Z&&(u.current=null,t.moveX=0,t.moveY=0,s.current&&(s.current.style.transform="translate(0px, 0px)"),oe());let Ae=c.current;Ae?.id===Z&&(c.current=null,Ie&&L.current&&Ae.travel<rb&&performance.now()-Ae.at<sb&&t.press("interact"))},ot=Z=>je(Z.pointerId,!0),Y=Z=>je(Z.pointerId,!1),te=Z=>{Z.stopPropagation(),Z.preventDefault(),t.press("flashlight")},_e=Z=>{Z.stopPropagation(),Z.preventDefault();try{Z.currentTarget.setPointerCapture(Z.pointerId)}catch{}t.sprintHeld=!0,t.press("sprint"),v(!0)},de=Z=>{Z.stopPropagation(),t.sprintHeld=!1,v(!1)},Be=g===0&&y===0;return(0,mt.jsxs)("div",{className:"absolute inset-0 select-none",children:[(0,mt.jsx)("div",{ref:a,"data-hud":"input-layer",className:"absolute inset-0 cursor-grab active:cursor-grabbing",style:{touchAction:"none"},onPointerDown:pe,onPointerMove:we,onPointerUp:ot,onPointerCancel:Y,onLostPointerCapture:Y}),I&&(0,mt.jsxs)("div",{ref:l,className:"pointer-events-none absolute left-0 top-0 opacity-0",children:[(0,mt.jsx)("div",{className:"reticle-pulse absolute -left-[19px] -top-[19px] h-[38px] w-[38px] rounded-full border-2 border-[#ffe27a]"}),(0,mt.jsx)("div",{className:"absolute -left-[5px] -top-[5px] h-[10px] w-[10px] rounded-full bg-[#ffe27a] shadow-[0_0_10px_rgba(255,226,122,0.9)]"})]}),(0,mt.jsxs)("div",{ref:r,"data-hud":"joystick",role:"img","aria-label":"Movement joystick",className:"pointer-events-none absolute left-0 top-0 opacity-40 transition-opacity",style:{width:M,height:M},children:[(0,mt.jsx)("div",{className:"absolute inset-2 rounded-full border-2 border-white/35 bg-black/30"}),(0,mt.jsx)("div",{ref:s,"data-hud":"joystick-knob",className:"absolute rounded-full border-2 border-white/50 bg-white/20",style:{left:(M-B)/2,top:(M-B)/2,width:B,height:B}})]}),(0,mt.jsxs)("div",{className:"pointer-events-none absolute flex flex-col items-end",style:{bottom:A,right:n.side,gap:n.gap},children:[(0,mt.jsxs)("button",{type:"button","aria-label":"Run","aria-pressed":S,onPointerDown:_e,onPointerUp:de,onPointerCancel:de,onLostPointerCapture:de,className:`${qx} ${S?Zx:Xx} ${p?"opacity-55":""}`,style:{width:H,height:H},children:[(0,mt.jsx)("svg",{viewBox:`0 0 ${H} ${H}`,className:"pointer-events-none absolute inset-0 h-full w-full -rotate-90",children:(0,mt.jsx)("circle",{ref:o,cx:H/2,cy:H/2,r:V,fill:"none",stroke:p?"#ff6b5e":m?"#ffd76a":"rgba(232,212,138,0.8)",strokeWidth:"4.5",strokeLinecap:"round",strokeDasharray:ne,strokeDashoffset:"0"})}),(0,mt.jsx)(Uo,{size:n.compact?32:38}),(0,mt.jsx)("span",{"data-hud":"run-caption",className:"hud-text absolute top-full mt-1 text-[18px] leading-5 text-[#fff3c4]",children:p?"REST":"HOLD"})]}),(0,mt.jsxs)("button",{type:"button","aria-label":"Flashlight","aria-pressed":d,onPointerDown:te,className:`${qx} ${d?Zx:Xx} ${Be?"opacity-45":""}`,style:{width:H,height:H},children:[(0,mt.jsx)("span",{className:"absolute -top-2.5 flex gap-1",children:Array.from({length:ce.maxSpareBatteries},(Z,Ie)=>(0,mt.jsx)("span",{className:`h-[9px] w-[16px] rounded-[2px] border ${Ie<y?"border-[#ffe27a] bg-[#ffe27a]":"border-white/35"}`},Ie))}),h?(0,mt.jsx)(Oo,{size:n.compact?32:38}):d?(0,mt.jsx)(Io,{size:n.compact?32:38}):(0,mt.jsx)(Co,{size:n.compact?32:38}),(0,mt.jsxs)("span",{"data-hud":"battery-caption",className:`hud-text absolute top-full mt-1 text-[18px] leading-5 ${g<20?"text-[#ff6b5e]":"text-[#fff3c4]"}`,children:[g,"%"]})]})]}),I&&(0,mt.jsx)("div",{className:"pointer-events-none absolute inset-x-0 flex justify-center px-4",style:{bottom:n.promptBottom},children:(0,mt.jsxs)("button",{type:"button",onPointerDown:Z=>{Z.stopPropagation(),Z.preventDefault(),t.press("interact")},className:"touch-btn prompt-pop hud-text pointer-events-auto flex max-w-full items-center justify-center gap-2 border-0 bg-transparent px-2 text-center text-[#ffe9a8] active:scale-95",style:{minHeight:n.promptHeight},children:[(0,mt.jsx)("span",{className:"flex shrink-0 items-center justify-center text-[#ffe27a]",children:(0,mt.jsx)(Eo,{size:28})}),(0,mt.jsx)("span",{className:"min-w-0 break-words text-[22px] leading-tight",children:f})]},f)})]})}var be=Ye(Pt()),ob={info:"text-white/90",warn:"text-[#ffb4a8]",good:"text-[#c8f5b0]"};function $x({safeTop:n,safeBottom:e}){let{engine:t,input:i,click:a}=nn(),r=xt(_=>_.zoneId),s=xt(_=>_.objective),o=xt(_=>_.prompt),l=xt(_=>_.status),u=xt(_=>_.messages),c=xt(_=>_.card),f=xt(_=>_.note),d=xt(_=>_.keyItems),h=xt(_=>_.mapOpen),g=xt(_=>_.hp),y=Ke[r],m=(0,si.useRef)(null),p=(0,si.useMemo)(du,[]),x=Bx(m,e),{compact:v}=x,S=(0,si.useRef)(null),C=(0,si.useRef)(null),I=(0,si.useRef)(null),L=(0,si.useRef)(null),A=(0,si.useRef)(null),F=(0,si.useRef)(null);return Ra((0,si.useCallback)(()=>{if(!t)return;let _=t.live;S.current&&(S.current.style.opacity=_.voidFade.toFixed(3)),C.current&&(C.current.style.opacity=Math.max(_.danger*.75,_.hurt*.42).toFixed(3)),L.current&&(L.current.style.opacity=_.blind.toFixed(3)),A.current&&(A.current.style.opacity=(_.flash*.6).toFixed(3));let M=F.current;M&&(M.style.opacity=_.glitch>.02?Math.min(1,_.glitch*1.4).toFixed(3):"0",_.glitch>.02&&(M.style.transform=`translateY(${Math.floor(_.clock*9%1*5)*19}%)`)),I.current&&(I.current.style.opacity=Math.max(0,Math.min(1,(_.fear-.2)/.7)).toFixed(3))},[t])),(0,be.jsxs)("div",{ref:m,className:"absolute inset-0 overflow-hidden",children:[(0,be.jsx)("div",{ref:I,className:"pointer-events-none absolute inset-0 opacity-0",style:{background:"radial-gradient(ellipse at center, transparent 12%, rgba(0,0,0,0.94) 78%)"}}),(0,be.jsx)("div",{ref:C,className:"pointer-events-none absolute inset-0 opacity-0",style:{background:"radial-gradient(ellipse at center, transparent 35%, rgba(150,0,0,0.75) 100%)"}}),(0,be.jsx)("div",{ref:L,className:"pointer-events-none absolute inset-0 opacity-0",style:{background:"radial-gradient(circle at center, transparent 3%, rgba(0,8,8,0.97) 17%)"}}),(0,be.jsx)("div",{ref:A,className:"pointer-events-none absolute inset-0 bg-[#c81410] opacity-0"}),(0,be.jsx)("div",{ref:F,className:"vhs-tear pointer-events-none absolute inset-x-0 top-0 h-[14%] opacity-0"}),(0,be.jsx)("div",{className:"vhs-vignette pointer-events-none absolute inset-0"}),(0,be.jsx)("div",{className:"vhs-scanlines pointer-events-none absolute inset-0 opacity-50"}),(0,be.jsx)("div",{className:"pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/60 via-black/25 to-transparent"}),(0,be.jsx)("div",{ref:S,className:"pointer-events-none absolute inset-0 bg-black opacity-0"}),(0,be.jsxs)("div",{className:"absolute inset-0",hidden:f!==null,children:[(0,be.jsx)("div",{className:"pointer-events-none absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40"}),(0,be.jsx)(Yx,{layout:x,touchUi:p}),(0,be.jsxs)("div",{className:"pointer-events-none absolute inset-x-0 flex flex-col px-3",style:{top:n+8},children:[(0,be.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,be.jsxs)("div",{className:"flex min-w-0 flex-col gap-1.5 pt-0.5",children:[(0,be.jsxs)("div",{className:"font-tape hud-text flex items-center gap-2 text-[18px] text-white",children:[(0,be.jsx)("span",{className:"rec-dot h-2.5 w-2.5 rounded-full bg-[#ff3b30]"}),y.name]}),(0,be.jsx)("div",{"data-hud":"lives",role:"img","aria-label":`${g} of ${ce.maxHp} lives`,className:"flex gap-1.5",children:Array.from({length:ce.maxHp},(_,M)=>(0,be.jsx)("span",{className:`h-[10px] w-[22px] rounded-[2px] border ${M<g?"border-[#ff5a4e] bg-[#ff5a4e]":"border-white/35"} ${g===1&&M===0?"rec-dot":""}`},M))}),d.length>0&&(0,be.jsxs)("div",{className:"flex gap-1.5 text-[#ffd76a]",children:[d.includes("keycard")&&(0,be.jsx)(To,{size:18}),d.includes("key")&&(0,be.jsx)(Ao,{size:18})]}),l&&(0,be.jsx)("div",{className:"font-tape hud-text max-w-[160px] text-[16px] tracking-normal text-[#ffb4a8]",children:l})]}),(0,be.jsxs)("div",{className:"pointer-events-auto flex shrink-0 items-start gap-2",children:[(0,be.jsx)("div",{className:"flex flex-col gap-1.5",children:(0,be.jsx)("button",{type:"button","aria-label":"Pause",onPointerDown:_=>{_.stopPropagation(),a(),i.press("pause")},className:"touch-btn flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-black/45 text-white/85 active:scale-90",children:(0,be.jsx)(Po,{size:18})})}),(0,be.jsxs)("button",{type:"button","aria-label":"Map",onPointerDown:_=>{_.stopPropagation(),i.press("map")},className:"touch-btn relative overflow-hidden rounded-sm border border-white/25 opacity-85 active:scale-95",children:[(0,be.jsx)(df,{size:x.miniMap,radius:9}),(0,be.jsx)(Ro,{size:11,className:"absolute bottom-1 right-1 text-white/60"})]})]})]}),(0,be.jsxs)("div",{className:"mt-1 flex flex-col items-center",children:[(0,be.jsx)(Ox,{}),s&&(0,be.jsx)("div",{"data-hud":"objective",className:`hud-text mt-1 max-w-[96%] text-center leading-snug text-[#ffe9a8] ${v?"text-[20px]":"text-[22px]"}`,children:s})]})]}),(0,be.jsx)("div",{className:"pointer-events-none absolute inset-x-0 flex flex-col items-center gap-1.5 px-5",style:{bottom:x.messagesBottom},children:u.slice(-x.maxMessages).map(_=>(0,be.jsx)("div",{className:`hud-msg hud-text text-center leading-snug ${v?"text-[18px]":"text-[20px]"} ${ob[_.tone]}`,children:_.text},_.id))}),c&&x.showCard&&!o&&u.length===0&&(0,be.jsxs)("div",{className:"zone-card pointer-events-none absolute inset-x-0 flex flex-col items-center text-center text-[#f3e6b0] [text-shadow:0_2px_12px_rgba(0,0,0,0.95),0_0_3px_rgba(0,0,0,0.9)]",style:{top:Math.max(x.cardTop,n+210)},children:[(0,be.jsx)("div",{className:"font-tape text-[18px] opacity-80",children:c.name}),(0,be.jsx)("div",{className:`tape-title mt-1 px-4 leading-tight tracking-[0.06em] ${v?"text-[28px]":"text-[34px]"}`,children:c.title})]},`${c.name}-${r}`),h&&(0,be.jsxs)("div",{className:"absolute inset-0 flex flex-col items-center justify-center bg-black/70",onPointerDown:_=>{_.stopPropagation(),i.press("map")},children:[(0,be.jsx)("div",{className:"font-tape hud-text mb-3 text-xl text-white/80",children:y.name}),(0,be.jsx)("div",{className:"overflow-hidden rounded border border-[#e8d48a]/40",children:(0,be.jsx)(df,{size:x.bigMap})}),(0,be.jsxs)("div",{className:"hud-text mt-3 flex items-center gap-5 text-lg text-white/80",children:[(0,be.jsxs)("span",{className:"flex items-center gap-2",children:[(0,be.jsx)("span",{className:"h-2 w-2 bg-[#5dff9a]"}),"Exits"]}),y.mapPickups&&(0,be.jsxs)("span",{className:"flex items-center gap-2",children:[(0,be.jsx)("span",{className:"h-2 w-3 bg-[#ffd23a]"}),"Batteries"]})]})]})]}),f&&(0,be.jsx)("div",{role:"dialog","aria-label":f.title,"aria-modal":"true",className:"absolute inset-0 flex items-center justify-center bg-black/85 px-6",onPointerDown:_=>{_.stopPropagation(),_.target===_.currentTarget&&t?.closeNote()},children:(0,be.jsxs)("div",{className:"hud-text flex max-h-[88%] w-full max-w-2xl flex-col text-[#eee1b4] sm:px-6",children:[(0,be.jsx)("div",{className:"flex shrink-0 justify-end pb-4",children:(0,be.jsx)("button",{type:"button","aria-label":"Close note",onPointerDown:_=>{_.stopPropagation(),t?.closeNote()},className:"flex h-12 w-12 items-center justify-center text-[#eee1b4]/80",children:(0,be.jsx)(No,{size:30})})}),(0,be.jsxs)("div",{"data-hud":"note-body",className:"min-h-0 overflow-y-auto pb-6",children:[(0,be.jsx)("h2",{className:"tape-title text-[26px] leading-snug sm:text-[30px]",children:f.title}),(0,be.jsx)("div",{className:"mt-6 whitespace-pre-line text-[20px] leading-[1.7] sm:text-[24px]",children:f.body})]})]})})]})}Sr();fs();var na=Ye(Pt());function jx(){let n=xt(s=>s.scare),{assets:e}=Ea();if(!n)return null;let t=n.face?Kx(n.face):null,i=n.face!==null&&t===null,a=t?e?.image?.[t.image]?.src:void 0,r={animationDuration:`${n.ms}ms`};return(0,na.jsxs)("div",{"data-hud":"scare",className:`scare scare-kind-${n.kind} pointer-events-none absolute inset-0 z-50 overflow-hidden`,style:r,"aria-hidden":"true",children:[(0,na.jsx)("div",{className:"scare-veil absolute inset-0",style:r}),i?(0,na.jsx)("div",{className:"scare-drown absolute inset-0",style:r}):t&&a?(0,na.jsx)("div",{className:"scare-shake absolute inset-0",style:r,children:(0,na.jsx)("div",{className:"absolute left-1/2 top-1/2",style:{[t.across?"width":"height"]:`${t.zoom*100}%`,transform:`translate(${-t.fx*100}%, ${-t.fy*100}%)`},children:(0,na.jsx)("img",{src:a,alt:"",draggable:!1,className:`scare-face block max-w-none ${t.across?"h-auto w-full":"h-full w-auto"}`,style:{...r,transformOrigin:`${t.fx*100}% ${t.fy*100}%`}})})}):null,(0,na.jsx)("div",{className:"vhs-scanlines absolute inset-0 opacity-70"})]},n.id)}var Jx=Ye(tn());Sr();un();var Da=Ye(Pt());function Xn({children:n,onClick:e,primary:t,disabled:i,className:a=""}){let{click:r}=nn();return(0,Da.jsx)("button",{type:"button",disabled:i,onClick:()=>{r(),e()},className:`font-tape hud-text flex min-h-[60px] w-full items-center justify-center gap-3 whitespace-nowrap border-0 bg-transparent px-2 text-[22px] tracking-[0.1em] transition-transform hover:text-white focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-8 active:scale-[0.97] disabled:opacity-40 max-[359px]:text-[18px] max-[359px]:tracking-[0.08em] ${t?"text-[#f6e7a8]":"text-white/80"} ${a}`,children:n})}function Ho({children:n,className:e="",image:t,onTap:i,tapLabel:a}){return(0,Da.jsxs)("div",{className:`absolute inset-0 flex flex-col items-center overflow-y-auto bg-[#0b0b08] ${i?"cursor-pointer":""} ${e}`,role:i?"button":void 0,tabIndex:i?0:void 0,"aria-label":i?a:void 0,onClick:i,onKeyDown:i?r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),i())}:void 0,children:[t&&(0,Da.jsx)("img",{src:t,alt:"",className:"pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"}),t&&(0,Da.jsx)("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/85"}),(0,Da.jsx)("div",{className:"vhs-scanlines pointer-events-none absolute inset-0 opacity-40"}),(0,Da.jsx)("div",{className:"relative flex w-full max-w-md flex-1 flex-col px-6",children:n})]})}var Pe=Ye(Pt());function ff({children:n}){return(0,Pe.jsxs)("div",{className:"absolute inset-0 bg-black/80",children:[(0,Pe.jsx)("div",{className:"vhs-scanlines pointer-events-none absolute inset-0 opacity-40"}),(0,Pe.jsx)("div",{className:"absolute inset-0 overflow-y-auto",children:(0,Pe.jsx)("div",{className:"flex min-h-full items-center justify-center px-6 py-6",children:(0,Pe.jsx)("div",{className:"flex w-full max-w-sm flex-col gap-3 max-[359px]:gap-2.5",children:n})})})]})}function Qx(){let{engine:n,muted:e,toggleMute:t}=nn(),i=xt(l=>l.zoneId),a=Ke[i],[r,s]=(0,Jx.useState)(!1),o=n?.abandonable?Ke[n.abandonable]:null;return r&&o?(0,Pe.jsxs)(ff,{children:[(0,Pe.jsx)("div",{className:"tape-title text-center text-[30px] tracking-[0.12em] text-[#f1de8e]",children:"BACK TO THE HUB?"}),(0,Pe.jsxs)("p",{className:"hud-text mb-2 text-center text-[20px] leading-relaxed text-white/85",children:[o.name," starts over from the beginning when you come back."]}),(0,Pe.jsxs)(Xn,{primary:!0,onClick:()=>n?.returnToHub(),children:[(0,Pe.jsx)(wr,{size:17}),"GO TO THE HUB"]}),(0,Pe.jsxs)(Xn,{onClick:()=>s(!1),children:[(0,Pe.jsx)(ds,{size:17}),"STAY HERE"]})]}):(0,Pe.jsxs)(ff,{children:[(0,Pe.jsx)("div",{className:"tape-title text-center text-[34px] tracking-[0.2em] text-[#f1de8e]",children:"PAUSED"}),(0,Pe.jsx)("div",{className:"hud-text mb-2 text-center text-xl",style:{color:a.accent},children:a.name}),(0,Pe.jsxs)(Xn,{primary:!0,onClick:()=>n?.resume(),children:[(0,Pe.jsx)(ds,{size:17}),"RESUME"]}),(0,Pe.jsxs)(Xn,{onClick:t,children:[e?(0,Pe.jsx)(zo,{size:17}):(0,Pe.jsx)(Fo,{size:17}),e?"SOUND OFF":"SOUND ON"]}),o&&(0,Pe.jsxs)(Xn,{onClick:()=>s(!0),children:[(0,Pe.jsx)(wr,{size:17}),"BACK TO THE HUB"]}),du()&&(0,Pe.jsx)("p",{className:"hud-text mt-2 text-center text-[18px] leading-relaxed text-white/70",children:"Left thumb moves. Drag right to look. Keep a thumb on the run button to run."})]})}function e0(){let{engine:n}=nn(),e=xt(i=>i.death),t=xt(i=>i.zoneId);return(0,Pe.jsxs)(ff,{children:[(0,Pe.jsx)("div",{className:"tape-title text-center text-3xl tracking-[0.08em] text-[#ff8a7e]",children:e?.title??"SIGNAL LOST"}),(0,Pe.jsx)("p",{className:"hud-text mb-2 whitespace-pre-line text-center text-[20px] leading-relaxed text-white/80",children:e?.text}),(0,Pe.jsxs)(Xn,{primary:!0,onClick:()=>n?.retry(),children:[(0,Pe.jsx)(ko,{size:17}),"RETRY ",Ke[t].name]}),(0,Pe.jsxs)(Xn,{onClick:()=>n?.quitToTitle(),children:[(0,Pe.jsx)(ea,{size:17}),"MAIN MENU"]})]})}function cb(n){let e=Math.floor(n/60),t=n%60;return`${e}:${String(t).padStart(2,"0")}`}function t0({safeTop:n,safeBottom:e}){let{engine:t}=nn(),{assets:i}=Ea(),a=xt(r=>r.stats);return(0,Pe.jsxs)(Ho,{image:i?.image?.ui_ending_bg?.src,children:[(0,Pe.jsxs)("div",{className:"flex flex-1 flex-col items-center justify-center text-center",style:{paddingTop:n+20},children:[(0,Pe.jsx)("div",{className:"font-tape mt-3 text-3xl font-black text-white [text-shadow:0_0_24px_rgba(255,255,255,0.6)]",children:"THE FRONTROOMS"}),(0,Pe.jsx)("p",{className:"hud-text mt-5 text-[22px] text-white/85",children:"You made it out."}),a&&(0,Pe.jsxs)("div",{className:"font-tape hud-text mt-7 grid w-full max-w-[20rem] grid-cols-2 gap-y-3 text-left text-lg tracking-normal text-white/85",children:[(0,Pe.jsx)("span",{className:"opacity-60",children:"Time"}),(0,Pe.jsx)("span",{className:"text-right",children:cb(a.seconds)}),(0,Pe.jsx)("span",{className:"opacity-60",children:"Deaths"}),(0,Pe.jsx)("span",{className:"text-right",children:a.deaths}),(0,Pe.jsx)("span",{className:"opacity-60",children:"Batteries used"}),(0,Pe.jsx)("span",{className:"text-right",children:a.batteriesUsed})]})]}),(0,Pe.jsxs)("div",{className:"flex flex-col gap-3",style:{paddingBottom:e+28},children:[(0,Pe.jsxs)(Xn,{primary:!0,onClick:()=>t?.start("l0",!0),children:[(0,Pe.jsx)(wr,{size:17}),"PLAY AGAIN"]}),(0,Pe.jsxs)(Xn,{onClick:()=>t?.quitToTitle(),children:[(0,Pe.jsx)(ea,{size:17}),"MAIN MENU"]})]})]})}var Vo=Ye(tn());Sr();un();var $t=Ye(Pt());function n0({safeTop:n,safeBottom:e,error:t}){let{engine:i,progress:a,click:r}=nn(),{assets:s}=Ea(),o=a.lastZone&&a.lastZone!=="hub"?Ke[a.lastZone]:null,l=o?o.id:"l0",[u,c]=(0,Vo.useState)(null);(0,Vo.useEffect)(()=>{if(!i||t)return;let d=window.setTimeout(()=>i.prepare(l),350);return()=>window.clearTimeout(d)},[i,l,t]),(0,Vo.useEffect)(()=>{i&&u&&i.start(u.zone,u.fresh)},[i,u]);let f=(d,h,g=!0)=>{u||(g&&r(),c({zone:d,fresh:h}))};return t?(0,$t.jsxs)(Ho,{image:s?.image?.ui_title_bg?.src,children:[(0,$t.jsx)("div",{className:"flex flex-1 flex-col items-center justify-center text-center",style:{paddingTop:n+16},children:(0,$t.jsxs)("div",{className:"hud-text py-4 text-center text-lg leading-relaxed text-[#ffb4a8]",children:["Unable to start the game. Check your connection and WebGL2 support.",(0,$t.jsx)("br",{}),(0,$t.jsx)("span",{className:"break-all text-base opacity-70",children:t})]})}),(0,$t.jsx)("div",{className:"flex flex-col gap-3",style:{paddingBottom:e+24},children:(0,$t.jsx)(Xn,{primary:!0,onClick:()=>window.location.reload(),children:"RELOAD"})})]}):(0,$t.jsxs)(Ho,{image:s?.image?.ui_title_bg?.src,onTap:()=>f(l,!1),tapLabel:o?`Enter ${o.name}`:"Enter",children:[(0,$t.jsxs)("div",{className:"flex flex-1 flex-col items-center justify-center text-center tape-flicker",style:{paddingTop:n+16},children:[(0,$t.jsxs)("h1",{className:"tape-title text-[clamp(36px,10vw,62px)] leading-[1.05] tracking-[0.06em] text-[#f1de8e]",children:[(0,$t.jsx)("span",{className:"mb-2 block text-[0.46em] tracking-[0.3em]",children:"THE"}),"BACKROOMS"]}),(0,$t.jsx)("p",{className:"hud-text mt-6 text-[20px] leading-relaxed text-white/80",children:"Find the exit. Stay in the light."})]}),(0,$t.jsxs)("div",{className:"flex flex-col items-center gap-3 max-[359px]:gap-2.5",style:{paddingBottom:e+24},children:[(0,$t.jsx)("div",{className:"font-tape hud-text tap-pulse py-3 text-center text-[22px] tracking-[0.1em] text-[#f6e7a8] max-[359px]:text-[18px]",children:u&&!i?"LOADING\u2026":o?`TAP TO ENTER ${o.name}`:"TAP ANYWHERE TO ENTER"}),o&&o.id!=="l0"&&(0,$t.jsx)("div",{className:"w-full",onClick:d=>d.stopPropagation(),children:(0,$t.jsxs)(Xn,{onClick:()=>f("l0",!0,!1),children:[(0,$t.jsx)(Do,{size:17}),"START OVER"]})})]})]})}hu();Ta();un();var fb={muted:!1},hb={lastZone:null,reached:0},r0="backrooms.settings.v2",s0="backrooms.progress.v2";function o0(n,e){try{let t=window.localStorage.getItem(n);if(!t)return{...e};let i=JSON.parse(t);return typeof i!="object"||i===null?{...e}:{...e,...i}}catch(t){return console.warn("[backrooms] could not read",n,t),{...e}}}function l0(n,e){try{window.localStorage.setItem(n,JSON.stringify(e))}catch(t){console.warn("[backrooms] could not persist",n,t)}}var u0=()=>({muted:o0(r0,fb).muted===!0}),c0=n=>l0(r0,n);function d0(){let{lastZone:n,reached:e}=o0(s0,hb),t=typeof n=="string"&&n in Ke?n:null,i=typeof e=="number"&&Number.isInteger(e)?Math.min(Math.max(e,0),Pn.length-1):0;return{lastZone:t,reached:Math.max(i,t?Pn.indexOf(t):0)}}var f0=n=>l0(s0,n);var pb={phase:"title",zoneId:"l0",stamina:100,battery:100,flashlight:!1,torchMode:"beam",sprinting:!1,exhausted:!1,batteries:0,hp:2,keyItems:[],prompt:null,objective:null,messages:[],note:null,card:null,death:null,stats:null,danger:0,status:null,mapOpen:!1,scare:null},pu=class{constructor(){E(this,"state",pb);E(this,"listeners",new Set);E(this,"getState",()=>this.state);E(this,"subscribe",e=>(this.listeners.add(e),()=>{this.listeners.delete(e)}))}set(e){let t=!1;for(let i of Object.keys(e))if(this.state[i]!==e[i]){t=!0;break}if(t){this.state={...this.state,...e};for(let i of this.listeners)i()}}};var jn=Ye(Pt()),E2=(0,vt.lazy)(()=>Promise.resolve().then(()=>(T_(),E_)));function A_(){let{assets:n}=Ea(),e=Mx(),{vibrate:t}=Lx(),i=(0,vt.useMemo)(()=>new pu,[]),a=(0,vt.useMemo)(()=>new fu,[]),[r,s]=(0,vt.useState)(()=>u0().muted),[o,l]=(0,vt.useState)(d0),[u,c]=(0,vt.useState)(null),[f,d]=(0,vt.useState)(null),h=(0,vt.useSyncExternalStore)(i.subscribe,()=>i.getState().phase),g=(0,vt.useRef)(n);g.current=n;let y=(0,vt.useRef)(r);y.current=r;let m=(0,vt.useMemo)(()=>({image:F=>g.current?.image?.[F],audio:(F,_)=>g.current?.[F]?.[_]}),[]),p=(0,vt.useCallback)(F=>{t(F).catch(()=>{})},[t]),x=(0,vt.useCallback)(()=>{let F=y.current?void 0:m.audio("sound_effect","sfx_ui_click");F&&(F.loop=!1,F.playbackRate=1,F.setVolume(ce.volume*.6),F.start()),p("light")},[m,p]),v=(0,vt.useCallback)(()=>{s(F=>(c0({muted:!F}),!F)),p("light")},[p]);(0,vt.useEffect)(()=>{u?.setMuted(r)},[u,r]);let S=(0,vt.useCallback)(F=>{l(F),f0(F)},[]),C=(0,vt.useCallback)(F=>{console.error("[backrooms] engine failed to start",F),d(F.message)},[]),I=(0,vt.useMemo)(()=>({engine:u,store:i,input:a,muted:r,toggleMute:v,progress:o,click:x}),[u,i,a,r,v,o,x]),L=e.safeArea?.top??0,A=e.safeArea?.bottom??0;return(0,jn.jsx)(cf.Provider,{value:I,children:(0,jn.jsxs)("div",{className:"relative h-full w-full overflow-hidden bg-black text-left",children:[(0,jn.jsx)(au,{onError:C,children:(0,jn.jsx)(vt.Suspense,{fallback:null,children:(0,jn.jsx)(E2,{assets:m,store:i,input:a,haptic:p,progress:o,onProgress:S,onEngine:c,onError:C})})}),h==="playing"&&(0,jn.jsx)($x,{safeTop:L,safeBottom:A}),h==="paused"&&(0,jn.jsx)(Qx,{}),h==="dead"&&(0,jn.jsx)(e0,{}),h==="ending"&&(0,jn.jsx)(t0,{safeTop:L,safeBottom:A}),h==="title"&&(0,jn.jsx)(n0,{safeTop:L,safeBottom:A,error:f}),(0,jn.jsx)(jx,{})]})})}var t1=Ye(QM());Sr();var n1=Ye(Pt()),e1=document.getElementById("root");wx().then(()=>(0,t1.createRoot)(e1).render((0,n1.jsx)(A_,{}))).catch(n=>{console.error(n);let e=document.createElement("button");e.textContent="Could not load game assets \xB7 Retry",e.onclick=()=>location.reload(),e1.replaceChildren(e)});
