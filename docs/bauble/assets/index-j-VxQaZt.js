(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Pd={exports:{}},_l={};var ix;function SE(){if(ix)return _l;ix=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return _l.Fragment=e,_l.jsx=i,_l.jsxs=i,_l}var ax;function yE(){return ax||(ax=1,Pd.exports=SE()),Pd.exports}var w=yE(),zd={exports:{}},vl={},Id={exports:{}},Bd={};var sx;function ME(){return sx||(sx=1,(function(o){function e(q,ut){var K=q.length;q.push(ut);t:for(;0<K;){var vt=K-1>>>1,St=q[vt];if(0<l(St,ut))q[vt]=ut,q[K]=St,K=vt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var ut=q[0],K=q.pop();if(K!==ut){q[0]=K;t:for(var vt=0,St=q.length,Gt=St>>>1;vt<Gt;){var oe=2*(vt+1)-1,Ae=q[oe],H=oe+1,ct=q[H];if(0>l(Ae,K))H<St&&0>l(ct,Ae)?(q[vt]=ct,q[H]=K,vt=H):(q[vt]=Ae,q[oe]=K,vt=oe);else if(H<St&&0>l(ct,K))q[vt]=ct,q[H]=K,vt=H;else break t}}return ut}function l(q,ut){var K=q.sortIndex-ut.sortIndex;return K!==0?K:q.id-ut.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],_=1,g=null,x=3,M=!1,b=!1,R=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function N(q){for(var ut=i(p);ut!==null;){if(ut.callback===null)s(p);else if(ut.startTime<=q)s(p),ut.sortIndex=ut.expirationTime,e(m,ut);else break;ut=i(p)}}function V(q){if(R=!1,N(q),!b)if(i(m)!==null)b=!0,G||(G=!0,Q());else{var ut=i(p);ut!==null&&ft(V,ut.startTime-q)}}var G=!1,I=-1,z=5,A=-1;function C(){return y?!0:!(o.unstable_now()-A<z)}function B(){if(y=!1,G){var q=o.unstable_now();A=q;var ut=!0;try{t:{b=!1,R&&(R=!1,L(I),I=-1),M=!0;var K=x;try{e:{for(N(q),g=i(m);g!==null&&!(g.expirationTime>q&&C());){var vt=g.callback;if(typeof vt=="function"){g.callback=null,x=g.priorityLevel;var St=vt(g.expirationTime<=q);if(q=o.unstable_now(),typeof St=="function"){g.callback=St,N(q),ut=!0;break e}g===i(m)&&s(m),N(q)}else s(m);g=i(m)}if(g!==null)ut=!0;else{var Gt=i(p);Gt!==null&&ft(V,Gt.startTime-q),ut=!1}}break t}finally{g=null,x=K,M=!1}ut=void 0}}finally{ut?Q():G=!1}}}var Q;if(typeof O=="function")Q=function(){O(B)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,dt=rt.port2;rt.port1.onmessage=B,Q=function(){dt.postMessage(null)}}else Q=function(){S(B,0)};function ft(q,ut){I=S(function(){q(o.unstable_now())},ut)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var ut=3;break;default:ut=x}var K=x;x=ut;try{return q()}finally{x=K}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,ut){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var K=x;x=q;try{return ut()}finally{x=K}},o.unstable_scheduleCallback=function(q,ut,K){var vt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?vt+K:vt):K=vt,q){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=K+St,q={id:_++,callback:ut,priorityLevel:q,startTime:K,expirationTime:St,sortIndex:-1},K>vt?(q.sortIndex=K,e(p,q),i(m)===null&&q===i(p)&&(R?(L(I),I=-1):R=!0,ft(V,K-vt))):(q.sortIndex=St,e(m,q),b||M||(b=!0,G||(G=!0,Q()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var ut=x;return function(){var K=x;x=ut;try{return q.apply(this,arguments)}finally{x=K}}}})(Bd)),Bd}var rx;function EE(){return rx||(rx=1,Id.exports=ME()),Id.exports}var Fd={exports:{}},ue={};var ox;function bE(){if(ox)return ue;ox=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(H){return H===null||typeof H!="object"?null:(H=M&&H[M]||H["@@iterator"],typeof H=="function"?H:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function L(H,ct,tt){this.props=H,this.context=ct,this.refs=S,this.updater=tt||R}L.prototype.isReactComponent={},L.prototype.setState=function(H,ct){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,ct,"setState")},L.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function O(){}O.prototype=L.prototype;function N(H,ct,tt){this.props=H,this.context=ct,this.refs=S,this.updater=tt||R}var V=N.prototype=new O;V.constructor=N,y(V,L.prototype),V.isPureReactComponent=!0;var G=Array.isArray;function I(){}var z={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function C(H,ct,tt){var st=tt.ref;return{$$typeof:o,type:H,key:ct,ref:st!==void 0?st:null,props:tt}}function B(H,ct){return C(H.type,ct,H.props)}function Q(H){return typeof H=="object"&&H!==null&&H.$$typeof===o}function rt(H){var ct={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(tt){return ct[tt]})}var dt=/\/+/g;function ft(H,ct){return typeof H=="object"&&H!==null&&H.key!=null?rt(""+H.key):ct.toString(36)}function q(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(I,I):(H.status="pending",H.then(function(ct){H.status==="pending"&&(H.status="fulfilled",H.value=ct)},function(ct){H.status==="pending"&&(H.status="rejected",H.reason=ct)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function ut(H,ct,tt,st,Mt){var Ut=typeof H;(Ut==="undefined"||Ut==="boolean")&&(H=null);var Rt=!1;if(H===null)Rt=!0;else switch(Ut){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(H.$$typeof){case o:case e:Rt=!0;break;case _:return Rt=H._init,ut(Rt(H._payload),ct,tt,st,Mt)}}if(Rt)return Mt=Mt(H),Rt=st===""?"."+ft(H,0):st,G(Mt)?(tt="",Rt!=null&&(tt=Rt.replace(dt,"$&/")+"/"),ut(Mt,ct,tt,"",function(F){return F})):Mt!=null&&(Q(Mt)&&(Mt=B(Mt,tt+(Mt.key==null||H&&H.key===Mt.key?"":(""+Mt.key).replace(dt,"$&/")+"/")+Rt)),ct.push(Mt)),1;Rt=0;var Et=st===""?".":st+":";if(G(H))for(var qt=0;qt<H.length;qt++)st=H[qt],Ut=Et+ft(st,qt),Rt+=ut(st,ct,tt,Ut,Mt);else if(qt=b(H),typeof qt=="function")for(H=qt.call(H),qt=0;!(st=H.next()).done;)st=st.value,Ut=Et+ft(st,qt++),Rt+=ut(st,ct,tt,Ut,Mt);else if(Ut==="object"){if(typeof H.then=="function")return ut(q(H),ct,tt,st,Mt);throw ct=String(H),Error("Objects are not valid as a React child (found: "+(ct==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":ct)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function K(H,ct,tt){if(H==null)return H;var st=[],Mt=0;return ut(H,st,"","",function(Ut){return ct.call(tt,Ut,Mt++)}),st}function vt(H){if(H._status===-1){var ct=H._result,tt=ct();tt.then(function(st){(H._status===0||H._status===-1)&&(H._status=1,H._result=st,tt.status===void 0&&(tt.status="fulfilled",tt.value=st))},function(st){(H._status===0||H._status===-1)&&(H._status=2,H._result=st,tt.status===void 0&&(tt.status="rejected",tt.reason=st))}),H._status===-1&&(H._status=0,H._result=tt)}if(H._status===1)return H._result.default;throw H._result}var St=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ct=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(ct))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Gt(H){var ct=z.T,tt={};tt.types=ct!==null?ct.types:null,z.T=tt;try{var st=H(),Mt=z.S;Mt!==null&&Mt(tt,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(I,St)}catch(Ut){St(Ut)}finally{ct!==null&&tt.types!==null&&(ct.types=tt.types),z.T=ct}}function oe(H){var ct=z.T;if(ct!==null){var tt=ct.types;tt===null?ct.types=[H]:tt.indexOf(H)===-1&&tt.push(H)}else Gt(oe.bind(null,H))}var Ae={map:K,forEach:function(H,ct,tt){K(H,function(){ct.apply(this,arguments)},tt)},count:function(H){var ct=0;return K(H,function(){ct++}),ct},toArray:function(H){return K(H,function(ct){return ct})||[]},only:function(H){if(!Q(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return ue.Activity=g,ue.Children=Ae,ue.Component=L,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=N,ue.StrictMode=s,ue.Suspense=m,ue.ViewTransition=x,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ue.__COMPILER_RUNTIME={__proto__:null,c:function(H){return z.H.useMemoCache(H)}},ue.addTransitionType=oe,ue.cache=function(H){return function(){return H.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(H,ct,tt){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var st=y({},H.props),Mt=H.key;if(ct!=null)for(Ut in ct.key!==void 0&&(Mt=""+ct.key),ct)!A.call(ct,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&ct.ref===void 0||(st[Ut]=ct[Ut]);var Ut=arguments.length-2;if(Ut===1)st.children=tt;else if(1<Ut){for(var Rt=Array(Ut),Et=0;Et<Ut;Et++)Rt[Et]=arguments[Et+2];st.children=Rt}return C(H.type,Mt,st)},ue.createContext=function(H){return H={$$typeof:h,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:c,_context:H},H},ue.createElement=function(H,ct,tt){var st,Mt={},Ut=null;if(ct!=null)for(st in ct.key!==void 0&&(Ut=""+ct.key),ct)A.call(ct,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(Mt[st]=ct[st]);var Rt=arguments.length-2;if(Rt===1)Mt.children=tt;else if(1<Rt){for(var Et=Array(Rt),qt=0;qt<Rt;qt++)Et[qt]=arguments[qt+2];Mt.children=Et}if(H&&H.defaultProps)for(st in Rt=H.defaultProps,Rt)Mt[st]===void 0&&(Mt[st]=Rt[st]);return C(H,Ut,Mt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(H){return{$$typeof:d,render:H}},ue.isValidElement=Q,ue.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:vt}},ue.memo=function(H,ct){return{$$typeof:p,type:H,compare:ct===void 0?null:ct}},ue.startTransition=Gt,ue.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ue.use=function(H){return z.H.use(H)},ue.useActionState=function(H,ct,tt){return z.H.useActionState(H,ct,tt)},ue.useCallback=function(H,ct){return z.H.useCallback(H,ct)},ue.useContext=function(H){return z.H.useContext(H)},ue.useDebugValue=function(){},ue.useDeferredValue=function(H,ct){return z.H.useDeferredValue(H,ct)},ue.useEffect=function(H,ct){return z.H.useEffect(H,ct)},ue.useEffectEvent=function(H){return z.H.useEffectEvent(H)},ue.useId=function(){return z.H.useId()},ue.useImperativeHandle=function(H,ct,tt){return z.H.useImperativeHandle(H,ct,tt)},ue.useInsertionEffect=function(H,ct){return z.H.useInsertionEffect(H,ct)},ue.useLayoutEffect=function(H,ct){return z.H.useLayoutEffect(H,ct)},ue.useMemo=function(H,ct){return z.H.useMemo(H,ct)},ue.useOptimistic=function(H,ct){return z.H.useOptimistic(H,ct)},ue.useReducer=function(H,ct,tt){return z.H.useReducer(H,ct,tt)},ue.useRef=function(H){return z.H.useRef(H)},ue.useState=function(H){return z.H.useState(H)},ue.useSyncExternalStore=function(H,ct,tt){return z.H.useSyncExternalStore(H,ct,tt)},ue.useTransition=function(){return z.H.useTransition()},ue.version="19.3.1",ue}var lx;function Rm(){return lx||(lx=1,Fd.exports=bE()),Fd.exports}var Hd={exports:{}},Ln={};var ux;function TE(){if(ux)return Ln;ux=1;var o=Rm();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:_,containerInfo:g,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ln.browser=function(_){return{$$typeof:c,_reason:_}},Ln.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,x)},Ln.flushSync=function(_){var g=m.T,x=s.p;try{if(m.T=null,s.p=2,_)return _()}finally{m.T=g,s.p=x,s.d.f()}},Ln.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Ln.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Ln.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,M=p(x,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):x==="script"&&s.d.X(_,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ln.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=p(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Ln.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,M=p(x,g.crossOrigin);s.d.L(_,x,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ln.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=p(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Ln.requestFormReset=function(_){s.d.r(_)},Ln.unstable_batchedUpdates=function(_,g){return _(g)},Ln.useFormState=function(_,g,x){return m.H.useFormState(_,g,x)},Ln.useFormStatus=function(){return m.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var cx;function AE(){if(cx)return Hd.exports;cx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Hd.exports=TE(),Hd.exports}var fx;function RE(){if(fx)return vl;fx=1;var o=EE(),e=Rm(),i=AE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var v=!1,E=u.child;E;){if(E===a){v=!0,a=u,r=f;break}if(E===r){v=!0,r=u,a=f;break}E=E.sibling}if(!v){for(E=f.child;E;){if(E===a){v=!0,a=f,r=u;break}if(E===r){v=!0,r=f,a=u;break}E=E.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,L=null;function O(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function N(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(S=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var I=Object.assign,z=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),ut=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),oe=Symbol.for("react.legacy_hidden"),Ae=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),ct=Symbol.for("react.recoverable"),tt=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=tt&&t[tt]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case rt:return"Profiler";case Q:return"StrictMode";case ut:return"Suspense";case K:return"SuspenseList";case Gt:return"Activity";case H:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ft:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Ut(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Ut(t(n))}catch{}}return null}var Rt=Array.isArray,Et=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F={pending:!1,data:null,method:null,action:null},Ve=[],re=-1;function Jt(t){return{current:t}}function Lt(t){0>re||(t.current=Ve[re],Ve[re]=null,re--)}function ae(t,n){re++,Ve[re]=t.current,t.current=n}var Ft=Jt(null),le=Jt(null),Ye=Jt(null),Ze=Jt(null);function U(t,n){switch(ae(Ye,n),ae(le,t),ae(Ft,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?hv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=hv(n),t=dv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(Ft),ae(Ft,t)}function T(){Lt(Ft),Lt(le),Lt(Ye)}function nt(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,ae(Ze,t)),n=Ft.current;var a=dv(n,t.type);n!==a&&(ae(le,t),ae(Ft,a))}function mt(t){le.current===t&&(Lt(Ft),Lt(le)),Ze.current===t&&(Lt(Ze),Hr._currentValue=F)}var xt,ht;function kt(t){if(xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);xt=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xt+t+ht}var wt=!1;function Wt(t,n){if(!t||wt)return"";wt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Nt){var j=Nt}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Nt){j=Nt}gt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){j=Nt}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Nt){if(Nt&&j&&typeof Nt.stack=="string")return[Nt.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],E=f[1];if(v&&E){var P=v.split(`
`),W=E.split(`
`);for(u=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;u<W.length&&!W[u].includes("DetermineComponentFrameRoot");)u++;if(r===P.length||u===W.length)for(r=P.length-1,u=W.length-1;1<=r&&0<=u&&P[r]!==W[u];)u--;for(;1<=r&&0<=u;r--,u--)if(P[r]!==W[u]){if(r!==1||u!==1)do if(r--,u--,0>u||P[r]!==W[u]){var at=`
`+P[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=u);break}}}finally{wt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?kt(a):""}function Kt(t,n){switch(t.tag){case 26:case 27:case 5:return kt(t.type);case 16:return kt("Lazy");case 13:return t.child!==n&&n!==null?kt("Suspense Fallback"):kt("Suspense");case 19:return kt("SuspenseList");case 0:case 15:return Wt(t.type,!1);case 11:return Wt(t.type.render,!1);case 1:return Wt(t.type,!0);case 31:return kt("Activity");case 30:return kt("ViewTransition");default:return""}}function Tt(t){try{var n="",a=null;do n+=Kt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ot=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,fe=o.unstable_requestPaint,X=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,Vt=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Yt=o.unstable_IdlePriority,ce=o.log,ke=o.unstable_setDisableYieldValue,Me=null,nn=null;function gn(t){if(typeof ce=="function"&&ke(t),nn&&typeof nn.setStrictMode=="function")try{nn.setStrictMode(Me,t)}catch{}}var On=Math.clz32?Math.clz32:ql,ea=Math.log,Ro=Math.LN2;function ql(t){return t>>>=0,t===0?32:31-(ea(t)/Ro|0)|0}var gs=256,na=262144,_s=4194304;function pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function vs(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~f,r!==0?u=pi(r):(v&=E,v!==0?u=pi(v):a||(a=E&~t,a!==0&&(u=pi(a))))):(E=r&~f,E!==0?u=pi(E):v!==0?u=pi(v):a||(a=r&~t,a!==0&&(u=pi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Yl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-On(a),u=1<<r;n|=t[r],a&=~u}return n}function uf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wl(){var t=_s;return _s<<=1,(_s&62914560)===0&&(_s=4194304),t}function wo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function xs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function cf(t,n,a,r,u,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,P=t.expirationTimes,W=t.hiddenUpdates;for(a=v&~a;0<a;){var at=31-On(a),gt=1<<at;E[at]=0,P[at]=-1;var j=W[at];if(j!==null)for(W[at]=null,at=0;at<j.length;at++){var et=j[at];et!==null&&(et.lane&=-536870913)}a&=~gt}r!==0&&D(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function D(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-On(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Z(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-On(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function ot(t,n){var a=n&-n;return a=(a&42)!==0?1:lt(a),(a&(t.suspendedLanes|n))!==0?0:a}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function J(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:Kv(t.type))}function zt(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Bt=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Bt,Xt="__reactProps$"+Bt,ne="__reactContainer$"+Bt,te="__reactEvents$"+Bt,xe="__reactListeners$"+Bt,Ie="__reactHandles$"+Bt,$e="__reactResources$"+Bt,Oe="__reactMarker$"+Bt,Ce="__reactLoad$"+Bt;function ee(t){delete t[Ct],delete t[Xt],delete t[xe],delete t[Ie]}function Pe(t){var n;if(n=t[Ct])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Ct]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Dv(t);t!==null;){if(a=t[Ct])return a;t=Dv(t)}return n}t=a,a=t.parentNode}return null}function ge(t){if(t=t[Ct]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function _n(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function $n(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function De(t){t[Oe]=!0}function Ca(t){t[Ce]=void 0}var Ke=new Set,Fn={};function cn(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Fn[t]=n,t=0;t<n.length;t++)Ke.add(n[t])}var Pn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ir={},Bi={};function FS(t){return Ot.call(Bi,t)?!0:Ot.call(ir,t)?!1:Pn.test(t)?Bi[t]=!0:(ir[t]=!0,!1)}var Ne=!1;function Jm(){var t=Ne;return Ne=!1,t}function Zl(t,n,a){if(FS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Kl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $m(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function HS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ff(t){if(!t._valueTracker){var n=$m(t)?"checked":"value";t._valueTracker=HS(t,n,""+t[n])}}function tg(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=$m(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var GS=/[\n"\\]/g;function mi(t){return t.replace(GS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function hf(t,n,a,r,u,f,v,E){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?df(t,ti(t.value)):df(t,ti(n)):a!=null?df(t,ti(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ti(E):t.removeAttribute("name")}function eg(t,n,a,r,u,f,v,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ff(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),ff(t)}function df(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function ng(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function ig(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Rt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),ff(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var VS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ag(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||VS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function sg(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(ag(t,u,r),Ne=!0)}else for(var f in n)n.hasOwnProperty(f)&&ag(t,f,n[f])}function pf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),XS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ql(t){return XS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var mf=null;function gf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function rg(t){var n=ge(t);if(n&&(t=n.stateNode)){var a=t[Xt]||null;t:switch(t=n.stateNode,n.type){case"input":if(hf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Xt]||null;if(!u)throw Error(s(90));hf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&tg(r)}break t;case"textarea":ng(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var _f=!1;function og(t,n,a){if(_f)return t(n,a);_f=!0;try{var r=t(n);return r}finally{if(_f=!1,(rr!==null||or!==null)&&(Qu(),rr&&(n=rr,t=or,or=rr=null,rg(n),t)))for(n=0;n<t.length;n++)rg(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Xt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vf=!1;if(aa)try{var Do={};Object.defineProperty(Do,"passive",{get:function(){vf=!0}}),window.addEventListener("test",Do,Do),window.removeEventListener("test",Do,Do)}catch{vf=!1}var Da=null,xf=null,Jl=null;function lg(){if(Jl)return Jl;var t,n=xf,a=n.length,r,u="value"in Da?Da.value:Da.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===u[f-r];r++);return Jl=u.slice(t,1<r?1-r:void 0)}function $l(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function tu(){return!0}function ug(){return!1}function Hn(t){function n(a,r,u,f,v){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?tu:ug,this.isPropagationStopped=ug,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=tu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=tu)},persist:function(){},isPersistent:tu}),n}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},eu=Hn(Na),No=I({},Na,{view:0,detail:0}),jS=Hn(No),Sf,yf,Uo,nu=I({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Uo&&(Uo&&t.type==="mousemove"?(Sf=t.screenX-Uo.screenX,yf=t.screenY-Uo.screenY):yf=Sf=0,Uo=t),Sf)},movementY:function(t){return"movementY"in t?t.movementY:yf}}),cg=Hn(nu),qS=I({},nu,{dataTransfer:0}),YS=Hn(qS),WS=I({},No,{relatedTarget:0}),Mf=Hn(WS),ZS=I({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),KS=Hn(ZS),QS=I({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),JS=Hn(QS),$S=I({},Na,{data:0}),fg=Hn($S),ty={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ey={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ny[t])?!!n[t]:!1}function Ef(){return iy}var ay=I({},No,{key:function(t){if(t.key){var n=ty[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=$l(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ey[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ef,charCode:function(t){return t.type==="keypress"?$l(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?$l(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),sy=Hn(ay),ry=I({},nu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hg=Hn(ry),oy=I({},Na,{submitter:0}),ly=Hn(oy),uy=I({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ef}),cy=Hn(uy),fy=I({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),hy=Hn(fy),dy=I({},nu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),py=Hn(dy),my=I({},Na,{newState:0,oldState:0,source:0}),gy=Hn(my),_y=[9,13,27,32],bf=aa&&"CompositionEvent"in window,Lo=null;aa&&"documentMode"in document&&(Lo=document.documentMode);var vy=aa&&"TextEvent"in window&&!Lo,dg=aa&&(!bf||Lo&&8<Lo&&11>=Lo),pg=" ",mg=!1;function gg(t,n){switch(t){case"keyup":return _y.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _g(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function xy(t,n){switch(t){case"compositionend":return _g(n);case"keypress":return n.which!==32?null:(mg=!0,pg);case"textInput":return t=n.data,t===pg&&mg?null:t;default:return null}}function Sy(t,n){if(lr)return t==="compositionend"||!bf&&gg(t,n)?(t=lg(),Jl=xf=Da=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return dg&&n.locale!=="ko"?null:n.data;default:return null}}var yy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vg(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!yy[t.type]:n==="textarea"}function xg(t,n,a,r){rr?or?or.push(r):or=[r]:rr=r,n=ic(n,"onChange"),0<n.length&&(a=new eu("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Oo=null,Po=null;function My(t){rv(t,0)}function iu(t){var n=_n(t);if(tg(n))return t}function Sg(t,n){if(t==="change")return n}var yg=!1;if(aa){var Tf;if(aa){var Af="oninput"in document;if(!Af){var Mg=document.createElement("div");Mg.setAttribute("oninput","return;"),Af=typeof Mg.oninput=="function"}Tf=Af}else Tf=!1;yg=Tf&&(!document.documentMode||9<document.documentMode)}function Eg(){Oo&&(Oo.detachEvent("onpropertychange",bg),Po=Oo=null)}function bg(t){if(t.propertyName==="value"&&iu(Po)){var n=[];xg(n,Po,t,gf(t)),og(My,n)}}function Ey(t,n,a){t==="focusin"?(Eg(),Oo=n,Po=a,Oo.attachEvent("onpropertychange",bg)):t==="focusout"&&Eg()}function by(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return iu(Po)}function Ty(t,n){if(t==="click")return iu(n)}function Ay(t,n){if(t==="input"||t==="change")return iu(n)}function Ry(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:Ry;function zo(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Ot.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function Rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Tg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ag(t,n){var a=Tg(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Tg(a)}}function Rg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Rg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function wg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Rf(t.document)}return n}function wf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var wy=aa&&"documentMode"in document&&11>=document.documentMode,ur=null,Cf=null,Io=null,Df=!1;function Cg(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Df||ur==null||ur!==Rf(r)||(r=ur,"selectionStart"in r&&wf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Io&&zo(Io,r)||(Io=r,r=ic(Cf,"onSelect"),0<r.length&&(n=new eu("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ur)))}function Ss(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cr={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},Nf={},Dg={};aa&&(Dg=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function ys(t){if(Nf[t])return Nf[t];if(!cr[t])return t;var n=cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Dg)return Nf[t]=n[a];return t}var Ng=ys("animationend"),Ug=ys("animationiteration"),Lg=ys("animationstart"),Cy=ys("transitionrun"),Dy=ys("transitionstart"),Ny=ys("transitioncancel"),Og=ys("transitionend"),Pg=new Map,Uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Uf.push("scrollEnd");function Ti(t,n){Pg.set(t,n),cn(n,[t])}var Uy=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ci.identifierPrefix;var a=Uy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function zg(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ra(t,n){return t=zg(t),n=zg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var au=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],fr=0,Lf=0;function su(){for(var t=fr,n=Lf=fr=0;n<t;){var a=gi[n];gi[n++]=null;var r=gi[n];gi[n++]=null;var u=gi[n];gi[n++]=null;var f=gi[n];if(gi[n++]=null,r!==null&&u!==null){var v=r.pending;v===null?u.next=u:(u.next=v.next,v.next=u),r.pending=u}f!==0&&Ig(a,u,f)}}function ru(t,n,a,r){gi[fr++]=t,gi[fr++]=n,gi[fr++]=a,gi[fr++]=r,Lf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Of(t,n,a,r){return ru(t,n,a,r),ou(t)}function Ms(t,n){return ru(t,null,null,n),ou(t)}function Ig(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-On(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function ou(t){if(50<sl)throw sl=0,Ku=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function Ly(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,r){return new Ly(t,n,a,r)}function Pf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Bg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function lu(t,n,a,r,u,f){var v=0;if(r=t,typeof r=="function")Pf(r)&&(v=1);else if(typeof r=="string")v=oE(t,a,Ft.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Gt:return t=Yn(31,a,n,u),t.elementType=Gt,t.lanes=f,t;case B:return Es(a.children,u,f,n);case Q:v=8,u|=24;break;case rt:return t=Yn(12,a,n,u|2),t.elementType=rt,t.lanes=f,t;case ut:return t=Yn(13,a,n,u),t.elementType=ut,t.lanes=f,t;case K:return t=Yn(19,a,n,u),t.elementType=K,t.lanes=f,t;case oe:case H:return t=u|32,t=Yn(30,a,n,t),t.elementType=H,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:v=10;break t;case dt:v=9;break t;case q:v=11;break t;case vt:v=14;break t;case St:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Yn(v,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Es(t,n,a,r){return t=Yn(7,t,r,n),t.lanes=a,t}function zf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function Fg(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function If(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Hg=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=Hg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Tt(n)},Hg.set(t,n),n)}return{value:t,source:n,stack:Tt(n)}}var dr=[],pr=0,uu=null,Bo=0,vi=[],xi=0,Ua=null,Hi=1,Gi="";function la(t,n){dr[pr++]=Bo,dr[pr++]=uu,uu=t,Bo=n}function Gg(t,n,a){vi[xi++]=Hi,vi[xi++]=Gi,vi[xi++]=Ua,Ua=t;var r=Hi;t=Gi;var u=32-On(r)-1;r&=~(1<<u),a+=1;var f=32-On(n)+u;if(30<f){var v=u-u%5;f=(r&(1<<v)-1).toString(32),r>>=v,u-=v,Hi=1<<32-On(n)+u|a<<u|r,Gi=f+t}else Hi=1<<f|a<<u|r,Gi=t}function cu(t){t.return!==null&&(la(t,1),Gg(t,1,0))}function Bf(t){for(;t===uu;)uu=dr[--pr],dr[pr]=null,Bo=dr[--pr],dr[pr]=null;for(;t===Ua;)Ua=vi[--xi],vi[xi]=null,Gi=vi[--xi],vi[xi]=null,Hi=vi[--xi],vi[xi]=null}function Vg(t,n){vi[xi++]=Hi,vi[xi++]=Gi,vi[xi++]=Ua,Hi=n.id,Gi=n.overflow,Ua=t}var Mn=null,Qe=null,_e=!1,La=null,Si=!1,Ff=Error(s(519));function Oa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fo(_i(n,t)),Ff}function kg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ct]=t,n[Xt]=r,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<ol.length;a++)ye(ol[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),eg(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),ig(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||cv(n.textContent,a)?(r.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),r.onScroll!=null&&ye("scroll",n),r.onScrollEnd!=null&&ye("scrollend",n),r.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Oa(t,!0)}function fu(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:Mn=Mn.return}}function mr(t){if(t!==Mn)return!1;if(!_e)return fu(t),_e=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||md(t.type,t.memoizedProps)),a=!a),a&&Qe&&Oa(t),fu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=Cv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=Cv(t)}else n===27?(n=Qe,Ka(t.type)?(t=bd,bd=null,Qe=t):Qe=n):Qe=Mn?Mi(t.stateNode.nextSibling):null;return!0}function bs(){Qe=Mn=null,_e=!1}function Hf(){var t=La;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),La=null),t}function Fo(t){La===null?La=[t]:La.push(t)}var Gf=Jt(null),Ts=null,ua=null;function Pa(t,n,a){ae(Gf,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=Gf.current,Lt(Gf)}function hu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Vf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=u;for(var P=0;P<n.length;P++)if(E.context===n[P]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),hu(f.return,a,t),r||(v=null);break t}f=E.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),hu(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),hu(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function As(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var E=u.type;ei(u.pendingProps.value,v.value)||(t!==null?t.push(E):t=[E])}}else if(u===Ze.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}u=u.return}return t!==null&&Vf(n,t,a,r),n.flags|=262144,t!==null}function du(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rs(t){Ts=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Xg(Ts,t)}function pu(t,n){return Ts===null&&Rs(t),Xg(t,n)}function Xg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var Oy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Py=o.unstable_scheduleCallback,zy=o.unstable_NormalPriority,fn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function kf(){return{controller:new Oy,data:new Map,refCount:0}}function Ho(t){t.refCount--,t.refCount===0&&Py(zy,function(){t.controller.abort()})}function jg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Go=null;function Iy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Vo=null,Xf=0,ws=0,gr=null;function By(t,n){if(Vo===null){var a=Vo=[];Xf=0,ws=rd(),gr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Xf++,n.then(qg,qg),n}function qg(){if(--Xf===0&&(Go=null,Vo!==null)){gr!==null&&(gr.status="fulfilled");var t=Vo;Vo=null,ws=0,gr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Fy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Yg=Et.S;Et.S=function(t,n){if(F_=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&By(t,n),Go!==null)for(var a=Or;a!==null;)jg(a,Go),a=a.next;if(a=t.types,a!==null){for(var r=Or;r!==null;)jg(r,a),r=r.next;if(ws!==0){r=Go,r===null&&(r=Go=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}Yg!==null&&Yg(t,n)};var Cs=Jt(null);function jf(){var t=Cs.current;return t!==null?t:We.pooledCache}function mu(t,n){n===null?ae(Cs,Cs.current):ae(Cs,n.pool)}function Wg(){var t=jf();return t===null?null:{parent:fn._currentValue,pool:t}}var _r=Error(s(460)),qf=Error(s(474)),gu=Error(s(542)),_u={then:function(){}};function Zg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Kg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jg(t),t}throw Ns=n,_r}}function Ds(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ns=a,_r):a}}var Ns=null;function Qg(){if(Ns===null)throw Error(s(459));var t=Ns;return Ns=null,t}function Jg(t){if(t===_r||t===gu)throw Error(s(483))}var vr=null,ko=0;function vu(t){var n=ko;return ko+=1,vr===null&&(vr=[]),Kg(vr,t,n)}function za(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function xu(t,n){throw n.$$typeof===z?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function $g(t){function n(Y,k){if(t){var $=Y.deletions;$===null?(Y.deletions=[k],Y.flags|=16):$.push(k)}}function a(Y,k){if(!t)return null;for(;k!==null;)n(Y,k),k=k.sibling;return null}function r(Y){for(var k=new Map;Y!==null;)Y.key===null?k.set(Y.index,Y):k.set(Y.key,Y),Y=Y.sibling;return k}function u(Y,k){return Y=oa(Y,k),Y.index=0,Y.sibling=null,Y}function f(Y,k,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<k?(Y.flags|=2,k):$):(Y.flags|=134217730,k)):(Y.flags|=1048576,k)}function v(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function E(Y,k,$,pt){return k===null||k.tag!==6?(k=zf($,Y.mode,pt),k.return=Y,k):(k=u(k,$),k.return=Y,k)}function P(Y,k,$,pt){var Ht=$.type;return Ht===B?(Y=at(Y,k,$.props.children,pt,$.key),za(Y,$),Y):k!==null&&(k.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Ds(Ht)===k.type)?(k=u(k,$.props),za(k,$),k.return=Y,k):(k=lu($.type,$.key,$.props,null,Y.mode,pt),za(k,$),k.return=Y,k)}function W(Y,k,$,pt){return k===null||k.tag!==4||k.stateNode.containerInfo!==$.containerInfo||k.stateNode.implementation!==$.implementation?(k=If($,Y.mode,pt),k.return=Y,k):(k=u(k,$.children||[]),k.return=Y,k)}function at(Y,k,$,pt,Ht){return k===null||k.tag!==7?(k=Es($,Y.mode,pt,Ht),k.return=Y,k):(k=u(k,$),k.return=Y,k)}function gt(Y,k,$){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=zf(""+k,Y.mode,$),k.return=Y,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case A:return $=lu(k.type,k.key,k.props,null,Y.mode,$),za($,k),$.return=Y,$;case C:return k=If(k,Y.mode,$),k.return=Y,k;case St:return k=Ds(k),gt(Y,k,$)}if(Rt(k)||st(k))return k=Es(k,Y.mode,$,null),k.return=Y,k;if(typeof k.then=="function")return gt(Y,vu(k),$);if(k.$$typeof===ft)return gt(Y,pu(Y,k),$);xu(Y,k)}return null}function j(Y,k,$,pt){var Ht=k!==null?k.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Ht!==null?null:E(Y,k,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case A:return $.key===Ht?P(Y,k,$,pt):null;case C:return $.key===Ht?W(Y,k,$,pt):null;case St:return $=Ds($),j(Y,k,$,pt)}if(Rt($)||st($))return Ht!==null?null:at(Y,k,$,pt,null);if(typeof $.then=="function")return j(Y,k,vu($),pt);if($.$$typeof===ft)return j(Y,k,pu(Y,$),pt);xu(Y,$)}return null}function et(Y,k,$,pt,Ht){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Y=Y.get($)||null,E(k,Y,""+pt,Ht);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case A:return Y=Y.get(pt.key===null?$:pt.key)||null,P(k,Y,pt,Ht);case C:return Y=Y.get(pt.key===null?$:pt.key)||null,W(k,Y,pt,Ht);case St:return pt=Ds(pt),et(Y,k,$,pt,Ht)}if(Rt(pt)||st(pt))return Y=Y.get($)||null,at(k,Y,pt,Ht,null);if(typeof pt.then=="function")return et(Y,k,$,vu(pt),Ht);if(pt.$$typeof===ft)return et(Y,k,$,pu(k,pt),Ht);xu(k,pt)}return null}function Nt(Y,k,$,pt){for(var Ht=null,be=null,$t=k,se=k=0,pn=null;$t!==null&&se<$.length;se++){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var Re=j(Y,$t,$[se],pt);if(Re===null){$t===null&&($t=pn);break}t&&$t&&Re.alternate===null&&n(Y,$t),k=f(Re,k,se),be===null?Ht=Re:be.sibling=Re,be=Re,$t=pn}if(se===$.length)return a(Y,$t),_e&&la(Y,se),Ht;if($t===null){for(;se<$.length;se++)$t=gt(Y,$[se],pt),$t!==null&&(k=f($t,k,se),be===null?Ht=$t:be.sibling=$t,be=$t);return _e&&la(Y,se),Ht}for($t=r($t);se<$.length;se++)pn=et($t,Y,se,$[se],pt),pn!==null&&(t&&(Re=pn.alternate,Re!==null&&$t.delete(Re.key===null?se:Re.key)),k=f(pn,k,se),be===null?Ht=pn:be.sibling=pn,be=pn);return t&&$t.forEach(function(es){return n(Y,es)}),_e&&la(Y,se),Ht}function jt(Y,k,$,pt){if($==null)throw Error(s(151));for(var Ht=null,be=null,$t=k,se=k=0,pn=null,Re=$.next();$t!==null&&!Re.done;se++,Re=$.next()){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var es=j(Y,$t,Re.value,pt);if(es===null){$t===null&&($t=pn);break}t&&$t&&es.alternate===null&&n(Y,$t),k=f(es,k,se),be===null?Ht=es:be.sibling=es,be=es,$t=pn}if(Re.done)return a(Y,$t),_e&&la(Y,se),Ht;if($t===null){for(;!Re.done;se++,Re=$.next())Re=gt(Y,Re.value,pt),Re!==null&&(k=f(Re,k,se),be===null?Ht=Re:be.sibling=Re,be=Re);return _e&&la(Y,se),Ht}for($t=r($t);!Re.done;se++,Re=$.next())Re=et($t,Y,se,Re.value,pt),Re!==null&&(t&&(pn=Re.alternate,pn!==null&&$t.delete(pn.key===null?se:pn.key)),k=f(Re,k,se),be===null?Ht=Re:be.sibling=Re,be=Re);return t&&$t.forEach(function(xE){return n(Y,xE)}),_e&&la(Y,se),Ht}function de(Y,k,$,pt){if(typeof $=="object"&&$!==null&&$.type===B&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case A:t:{for(var Ht=$.key;k!==null;){if(k.key===Ht){if(Ht=$.type,Ht===B){if(k.tag===7){a(Y,k.sibling),pt=u(k,$.props.children),za(pt,$),pt.return=Y,Y=pt;break t}}else if(k.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Ds(Ht)===k.type){a(Y,k.sibling),pt=u(k,$.props),za(pt,$),pt.return=Y,Y=pt;break t}a(Y,k);break}else n(Y,k);k=k.sibling}$.type===B?(pt=Es($.props.children,Y.mode,pt,$.key),za(pt,$),pt.return=Y,Y=pt):(pt=lu($.type,$.key,$.props,null,Y.mode,pt),za(pt,$),pt.return=Y,Y=pt)}return v(Y);case C:t:{for(Ht=$.key;k!==null;){if(k.key===Ht)if(k.tag===4&&k.stateNode.containerInfo===$.containerInfo&&k.stateNode.implementation===$.implementation){a(Y,k.sibling),pt=u(k,$.children||[]),pt.return=Y,Y=pt;break t}else{a(Y,k);break}else n(Y,k);k=k.sibling}pt=If($,Y.mode,pt),pt.return=Y,Y=pt}return v(Y);case St:return $=Ds($),de(Y,k,$,pt)}if(Rt($))return Nt(Y,k,$,pt);if(st($)){if(Ht=st($),typeof Ht!="function")throw Error(s(150));return $=Ht.call($),jt(Y,k,$,pt)}if(typeof $.then=="function")return de(Y,k,vu($),pt);if($.$$typeof===ft)return de(Y,k,pu(Y,$),pt);xu(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,k!==null&&k.tag===6?(a(Y,k.sibling),pt=u(k,$),pt.return=Y,Y=pt):(a(Y,k),pt=zf($,Y.mode,pt),pt.return=Y,Y=pt),v(Y)):a(Y,k)}return function(Y,k,$,pt){try{ko=0;var Ht=de(Y,k,$,pt);return vr=null,Ht}catch($t){if($t===_r||$t===gu)throw $t;var be=Yn(29,$t,null,Y.mode);return be.lanes=pt,be.return=Y,be}}}var Us=$g(!0),t0=$g(!1),Ia=!1;function Yf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ze&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=ou(t),Ig(t,null,a),n}return ru(t,r,n,a),ou(t)}function Xo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Z(t,a)}}function Zf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Kf=!1;function jo(){if(Kf){var t=gr;if(t!==null)throw t}}function qo(t,n,a,r){Kf=!1;var u=t.updateQueue;Ia=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var P=E,W=P.next;P.next=null,v===null?f=W:v.next=W,v=P;var at=t.alternate;at!==null&&(at=at.updateQueue,E=at.lastBaseUpdate,E!==v&&(E===null?at.firstBaseUpdate=W:E.next=W,at.lastBaseUpdate=P))}if(f!==null){var gt=u.baseState;v=0,at=W=P=null,E=f;do{var j=E.lane&-536870913,et=j!==E.lane;if(et?(Ee&j)===j:(r&j)===j){j!==0&&j===ws&&(Kf=!0),at!==null&&(at=at.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Nt=t,jt=E;j=n;var de=a;switch(jt.tag){case 1:if(Nt=jt.payload,typeof Nt=="function"){gt=Nt.call(de,gt,j);break t}gt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=jt.payload,j=typeof Nt=="function"?Nt.call(de,gt,j):Nt,j==null)break t;gt=I({},gt,j);break t;case 2:Ia=!0}}j=E.callback,j!==null&&(t.flags|=64,et&&(t.flags|=8192),et=u.callbacks,et===null?u.callbacks=[j]:et.push(j))}else et={lane:j,tag:E.tag,payload:E.payload,callback:E.callback,next:null},at===null?(W=at=et,P=gt):at=at.next=et,v|=j;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;et=E,E=et.next,et.next=null,u.lastBaseUpdate=et,u.shared.pending=null}}while(!0);at===null&&(P=gt),u.baseState=P,u.firstBaseUpdate=W,u.lastBaseUpdate=at,f===null&&(u.shared.lanes=0),qa|=v,t.lanes=v,t.memoizedState=gt}}function e0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function n0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)e0(a[t],n)}var Ha=Jt(null),Su=Jt(0);function i0(t,n){t=ma,ae(Su,t),ae(Ha,n),ma=t|n.baseLanes}function Qf(){ae(Su,ma),ae(Ha,Ha.current)}function Jf(){ma=Su.current,Lt(Ha),Lt(Su)}var Cn=Jt(null),zn=null;function Ga(t){var n=t.alternate;ae(Dn,Dn.current&1),ae(Cn,t),zn===null&&(n===null||Ha.current!==null||n.memoizedState!==null)&&(zn=t)}function $f(t){ae(Dn,Dn.current),ae(Cn,t),zn===null&&(zn=t)}function a0(t){t.tag===22?(ae(Dn,Dn.current),ae(Cn,t),zn===null&&(zn=t)):Va()}function Va(){ae(Dn,Dn.current),ae(Cn,Cn.current)}function ni(t){Lt(Cn),zn===t&&(zn=null),Lt(Dn)}var Dn=Jt(0);function Yo(t,n){ae(Cn,Cn.current),ae(Dn,n)}function th(t){Lt(Dn),Lt(Cn),zn===t&&(zn=null)}function yu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Md(a)||Ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,he=null,Xe=null,hn=null,Mu=!1,xr=!1,Ls=!1,Eu=0,Wo=0,Sr=null,Hy=0;function rn(){throw Error(s(321))}function eh(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function nh(t,n,a,r,u,f){return fa=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=t===null||t.memoizedState===null?G0:V0,Ls=!1,f=a(r,u),Ls=!1,xr&&(f=r0(n,a,r,u)),s0(t),f}function s0(t){Et.H=Du;var n=Xe!==null&&Xe.next!==null;if(fa=0,hn=Xe=he=null,Mu=!1,Wo=0,Sr=null,n)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&du(t)&&(dn=!0))}function r0(t,n,a,r){he=t;var u=0;do{if(xr&&(Sr=null),Wo=0,xr=!1,25<=u)throw Error(s(301));if(u+=1,hn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Et.H=Wy,f=n(a,r)}while(xr);return f}function Gy(){var t=Et.H,n=t.useState()[0];return n=typeof n.then=="function"?Zo(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(he.flags|=1024),n}function ih(){var t=Eu!==0;return Eu=0,t}function ah(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function sh(t){if(Mu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Mu=!1}fa=0,hn=Xe=he=null,xr=!1,Wo=Eu=0,Sr=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?he.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(Xe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=hn===null?he.memoizedState:hn.next;if(n!==null)hn=n,Xe=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},hn===null?he.memoizedState=hn=t:hn=hn.next=t}return hn}function bu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(t){var n=Wo;return Wo+=1,Sr===null&&(Sr=[]),t=Kg(Sr,t,n),n=he,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?G0:V0),t}function Tu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Zo(t);if(t.$$typeof===ct)return;if(t.$$typeof===ft)return wn(t)}throw Error(s(438,String(t)))}function rh(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=bu(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Ae;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function Au(t){var n=ln();return oh(n,Xe,t)}function oh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var E=v=null,P=null,W=n,at=!1;do{var gt=W.lane&-536870913;if(gt!==W.lane?(Ee&gt)===gt:(fa&gt)===gt){var j=W.revertLane;if(j===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),gt===ws&&(at=!0);else if((fa&j)===j){W=W.next,j===ws&&(at=!0);continue}else gt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},P===null?(E=P=gt,v=f):P=P.next=gt,he.lanes|=j,qa|=j;gt=W.action,Ls&&a(f,gt),f=W.hasEagerState?W.eagerState:a(f,gt)}else j={lane:gt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},P===null?(E=P=j,v=f):P=P.next=j,he.lanes|=gt,qa|=gt;W=W.next}while(W!==null&&W!==n);if(P===null?v=f:P.next=E,!ei(f,t.memoizedState)&&(dn=!0,at&&(a=gr,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=P,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function lh(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ei(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function o0(t,n,a){var r=he,u=ln(),f=_e;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!ei((Xe||u).memoizedState,a);if(v&&(u.memoizedState=a,dn=!0),u=u.queue,fh(c0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||v||hn!==null&&(hn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},u0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));f||(fa&127)!==0||l0(r,n,a)}return a}function l0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=bu(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function u0(t,n,a,r){n.value=a,n.getSnapshot=r,f0(n)&&h0(t)}function c0(t,n,a){return a(function(){f0(n)&&h0(t)})}function f0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function h0(t){var n=Ms(t,2);n!==null&&Qn(n,t,2)}function uh(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Ls){gn(!0);try{a()}finally{gn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function d0(t,n,a,r){return t.baseState=a,oh(t,Xe,typeof r=="function"?r:ha)}function Vy(t,n,a,r,u){if(Cu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Et.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,p0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function p0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=Et.T,v={};v.types=f!==null?f.types:null,Et.T=v;try{var E=a(u,r),P=Et.S;P!==null&&P(v,E),m0(t,n,E)}catch(W){ch(t,n,W)}finally{f!==null&&v.types!==null&&(f.types=v.types),Et.T=f}}else try{f=a(u,r),m0(t,n,f)}catch(W){ch(t,n,W)}}function m0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){g0(t,n,r)},function(r){return ch(t,n,r)}):g0(t,n,a)}function g0(t,n,a){n.status="fulfilled",n.value=a,_0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,p0(t,a)))}function ch(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,_0(n),n=n.next;while(n!==r)}t.action=null}function _0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function v0(t,n){return n}function x0(t,n){if(_e){var a=We.formState;if(a!==null){t:{var r=he;if(_e){if(Qe){e:{for(var u=Qe,f=Si;u.nodeType!==8;){if(!f){u=null;break e}if(u=Mi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=Mi(u.nextSibling),r=u.data==="F!";break t}}Oa(r)}r=!1}r&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:v0,lastRenderedState:n},a.queue=r,a=B0.bind(null,he,r),r.dispatch=a,r=uh(!1),f=gh.bind(null,he,!1,r.queue),r=Gn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=Vy.bind(null,he,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function S0(t){var n=ln();return y0(n,Xe,t)}function y0(t,n,a){if(n=oh(t,n,v0)[0],t=Au(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Zo(n)}catch(v){throw v===_r?gu:v}else r=n;n=ln();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(he.flags|=2048,yr(9,{destroy:void 0},ky.bind(null,u,a),null)),[r,f,t]}function ky(t,n){t.action=n}function M0(t){var n=ln(),a=Xe;if(a!==null)return y0(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function yr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=bu(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function E0(){return ln().memoizedState}function Ru(t,n,a,r){var u=Gn();he.flags|=t,u.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function wu(t,n,a,r){var u=ln();r=r===void 0?null:r;var f=u.memoizedState.inst;Xe!==null&&r!==null&&eh(r,Xe.memoizedState.deps)?u.memoizedState=yr(n,f,a,r):(he.flags|=t,u.memoizedState=yr(1|n,f,a,r))}function b0(t,n){Ru(8390656,8,t,n)}function fh(t,n){wu(2048,8,t,n)}function Xy(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=bu(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function T0(t){var n=ln().memoizedState;return Xy({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function A0(t,n){return wu(4,2,t,n)}function R0(t,n){return wu(4,4,t,n)}function w0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function C0(t,n,a){a=a!=null?a.concat([t]):null,wu(4,4,w0.bind(null,n,t),a)}function hh(){}function D0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&eh(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function N0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&eh(n,r[1]))return r[0];if(r=t(),Ls){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r}function dh(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=G_(),he.lanes|=t,qa|=t,a)}function U0(t,n,a,r){return ei(a,n)?a:Ha.current!==null?(t=dh(t,a,r),ei(t,n)||(dn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ee&261930)===0?(dn=!0,t.memoizedState=a):(t=G_(),he.lanes|=t,qa|=t,n)}function L0(t,n,a,r,u){var f=qt.p;qt.p=f!==0&&8>f?f:8;var v=Et.T,E={};E.types=v!==null?v.types:null,Et.T=E,gh(t,!1,n,a);try{var P=u(),W=Et.S;if(W!==null&&W(E,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var at=Fy(P,r);Ko(t,n,at,ri(t))}else Ko(t,n,r,ri(t))}catch(gt){Ko(t,n,{then:function(){},status:"rejected",reason:gt},ri())}finally{qt.p=f,v!==null&&E.types!==null&&(v.types=E.types),Et.T=v}}function jy(){}function ph(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=O0(t).queue;L0(t,u,n,F,a===null?jy:function(){return P0(t),a(r)})}function O0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:F,baseState:F,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:F},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function P0(t){var n=O0(t);n.next===null&&(n=t.alternate.memoizedState),Ko(t,n.next.queue,{},ri())}function mh(){return wn(Hr)}function z0(){return ln().memoizedState}function I0(){return ln().memoizedState}function qy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ri();t=Ba(a);var r=Fa(n,t,a);r!==null&&(Qn(r,n,a),Xo(r,n,a)),n={cache:kf()},t.payload=n;return}n=n.return}}function Yy(t,n,a){var r=ri();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Cu(t)?F0(n,a):(a=Of(t,n,a,r),a!==null&&(Qn(a,t,r),H0(a,n,r)))}function B0(t,n,a){var r=ri();Ko(t,n,a,r)}function Ko(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Cu(t))F0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,E=f(v,a);if(u.hasEagerState=!0,u.eagerState=E,ei(E,v))return ru(t,n,u,0),We===null&&su(),!1}catch{}if(a=Of(t,n,u,r),a!==null)return Qn(a,t,r),H0(a,n,r),!0}return!1}function gh(t,n,a,r){if(r={lane:2,revertLane:rd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Cu(t)){if(n)throw Error(s(479))}else n=Of(t,a,r,2),n!==null&&Qn(n,t,2)}function Cu(t){var n=t.alternate;return t===he||n!==null&&n===he}function F0(t,n){xr=Mu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function H0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Z(t,a)}}var Du={readContext:wn,use:Tu,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},G0={readContext:wn,use:Tu,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:b0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Ru(4194308,4,w0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Ru(4194308,4,t,n)},useInsertionEffect:function(t,n){Ru(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var r=t();if(Ls){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Gn();if(a!==void 0){var u=a(n);if(Ls){gn(!0);try{a(n)}finally{gn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=Yy.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=uh(t);var n=t.queue,a=B0.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:hh,useDeferredValue:function(t,n){var a=Gn();return dh(a,t,n)},useTransition:function(){var t=uh(!1);return t=L0.bind(null,he,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=he,u=Gn();if(_e){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(Ee&127)!==0||l0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,b0(c0.bind(null,r,f,t),[t]),r.flags|=2048,yr(9,{destroy:void 0},u0.bind(null,r,f,a,n),null),a},useId:function(){var t=Gn(),n=We.identifierPrefix;if(_e){var a=Gi,r=Hi;a=(r&~(1<<32-On(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Eu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Hy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:mh,useFormState:x0,useActionState:x0,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=gh.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:rh,useCacheRefresh:function(){return Gn().memoizedState=qy.bind(null,he)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},V0={readContext:wn,use:Tu,useCallback:D0,useContext:wn,useEffect:fh,useImperativeHandle:C0,useInsertionEffect:A0,useLayoutEffect:R0,useMemo:N0,useReducer:Au,useRef:E0,useState:function(){return Au(ha)},useDebugValue:hh,useDeferredValue:function(t,n){var a=ln();return U0(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Au(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:o0,useId:z0,useHostTransitionStatus:mh,useFormState:S0,useActionState:S0,useOptimistic:function(t,n){var a=ln();return d0(a,Xe,t,n)},useMemoCache:rh,useCacheRefresh:I0,useEffectEvent:T0},Wy={readContext:wn,use:Tu,useCallback:D0,useContext:wn,useEffect:fh,useImperativeHandle:C0,useInsertionEffect:A0,useLayoutEffect:R0,useMemo:N0,useReducer:lh,useRef:E0,useState:function(){return lh(ha)},useDebugValue:hh,useDeferredValue:function(t,n){var a=ln();return Xe===null?dh(a,t,n):U0(a,Xe.memoizedState,t,n)},useTransition:function(){var t=lh(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:o0,useId:z0,useHostTransitionStatus:mh,useFormState:M0,useActionState:M0,useOptimistic:function(t,n){var a=ln();return Xe!==null?d0(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:rh,useCacheRefresh:I0,useEffectEvent:T0};function _h(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:I({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var vh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ri(),u=Ba(r);u.payload=n,a!=null&&(u.callback=a),n=Fa(t,u,r),n!==null&&(Qn(n,t,r),Xo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ri(),u=Ba(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Fa(t,u,r),n!==null&&(Qn(n,t,r),Xo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ri(),r=Ba(a);r.tag=2,n!=null&&(r.callback=n),n=Fa(t,r,a),n!==null&&(Qn(n,t,a),Xo(n,t,a))}};function k0(t,n,a,r,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!zo(a,r)||!zo(u,f):!0}function X0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&vh.enqueueReplaceState(n,n.state,null)}function Os(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=I({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function j0(t){au(t)}function q0(t){console.error(t)}function Y0(t){au(t)}function Nu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function W0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function xh(t,n,a){return a=Ba(a),a.tag=3,a.payload={element:null},a.callback=function(){Nu(t,n)},a}function Z0(t){return t=Ba(t),t.tag=3,t}function K0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){W0(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){W0(n,a,r),typeof u!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Zy(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&As(n,a,u,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Ju():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===_u?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),id(t,r,u)),!1;case 22:return a.flags|=65536,r===_u?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),id(t,r,u)),!1}throw Error(s(435,a.tag))}return id(t,r,u),Ju(),!1}if(_e)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Ff&&(t=Error(s(422),{cause:r}),Fo(_i(t,a)))):(r!==Ff&&(n=Error(s(423),{cause:r}),Fo(_i(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=_i(r,a),u=xh(t.stateNode,r,u),Zf(t,u),on!==4&&(on=2)),!1;var f=Error(s(520),{cause:r});if(f=_i(f,a),al===null?al=[f]:al.push(f),on!==4&&(on=2),n===null)return!0;r=_i(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=xh(a.stateNode,r,t),Zf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ya===null||!Ya.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Z0(u),K0(u,t,a,r),Zf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Sh=Error(s(461)),dn=!1;function vn(t,n,a,r){n.child=t===null?t0(n,null,a,r):Us(n,t.child,a,r)}function Q0(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var E in r)E!=="ref"&&(v[E]=r[E])}else v=r;return Rs(n),r=nh(t,n,a,v,f,u),E=ih(),t!==null&&!dn?(ah(t,n,u),da(t,n,u)):(_e&&E&&cu(n),n.flags|=1,vn(t,n,r,u),n.child)}function J0(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!Pf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,$0(t,n,f,r,u)):(t=lu(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!wh(t,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:zo,a(v,r)&&t.ref===n.ref)return da(t,n,u)}return n.flags|=1,t=oa(f,r),t.ref=n.ref,t.return=n,n.child=t}function $0(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(zo(f,r)&&t.ref===n.ref)if(dn=!1,n.pendingProps=r=f,wh(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,da(t,n,u)}return yh(t,n,a,r,u)}function t_(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return e_(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&mu(n,f!==null?f.cachePool:null),f!==null?i0(n,f):Qf(),a0(n);else return r=n.lanes=536870912,e_(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(mu(n,f.cachePool),i0(n,f),Va(),n.memoizedState=null):(t!==null&&mu(n,null),Qf(),Va());return vn(t,n,u,a),n.child}function Qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function e_(t,n,a,r,u){var f=jf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&mu(n,null),Qf(),a0(n),t!==null&&As(t,n,r,!0),n.childLanes=u,null}function Uu(t,n){return n=Lu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function n_(t,n,a){return Us(n,t.child,null,a),t=Uu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function Ky(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(_e){if(r.mode==="hidden")return t=Uu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Qo(null,t);if($f(n),(t=Qe)?(t=wv(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Fg(t),a.return=n,n.child=a,Mn=n,Qe=null)):t=null,t===null)throw Oa(n);return n.lanes=536870912,null}return Uu(n,r)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if($f(n),u)if(n.flags&256)n.flags&=-257,n=n_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(dn||As(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(Ha.current===null){if(r=We,r!==null&&(v=ot(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Ms(t,v),Qn(r,t,v),Sh;Ju()}n=n_(t,n,a)}else t=f.treeContext,Qe=Mi(v.nextSibling),Mn=n,_e=!0,La=null,Si=!1,t!==null&&Vg(n,t),n=Uu(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function yh(t,n,a,r,u){return Rs(n),a=nh(t,n,a,r,void 0,u),r=ih(),t!==null&&!dn?(ah(t,n,u),da(t,n,u)):(_e&&r&&cu(n),n.flags|=1,vn(t,n,a,u),n.child)}function i_(t,n,a,r,u,f){return Rs(n),n.updateQueue=null,a=r0(n,r,a,u),s0(t),r=ih(),t!==null&&!dn?(ah(t,n,f),da(t,n,f)):(_e&&r&&cu(n),n.flags|=1,vn(t,n,a,f),n.child)}function a_(t,n,a,r,u){if(Rs(n),n.stateNode===null){var f=hr,v=a.contextType;typeof v=="object"&&v!==null&&(f=wn(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=vh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Yf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?wn(v):hr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(_h(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&vh.enqueueReplaceState(f,f.state,null),qo(n,r,f,u),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,P=Os(a,E);f.props=P;var W=f.context,at=a.contextType;v=hr,typeof at=="object"&&at!==null&&(v=wn(at));var gt=a.getDerivedStateFromProps;at=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,at||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||W!==v)&&X0(n,f,r,v),Ia=!1;var j=n.memoizedState;f.state=j,qo(n,r,f,u),jo(),W=n.memoizedState,E||j!==W||Ia?(typeof gt=="function"&&(_h(n,a,gt,r),W=n.memoizedState),(P=Ia||k0(n,a,P,r,j,W,v))?(at||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=W),f.props=r,f.state=W,f.context=v,r=P):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Wf(t,n),v=n.memoizedProps,at=Os(a,v),f.props=at,gt=n.pendingProps,j=f.context,W=a.contextType,P=hr,typeof W=="object"&&W!==null&&(P=wn(W)),E=a.getDerivedStateFromProps,(W=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==gt||j!==P)&&X0(n,f,r,P),Ia=!1,j=n.memoizedState,f.state=j,qo(n,r,f,u),jo();var et=n.memoizedState;v!==gt||j!==et||Ia||t!==null&&t.dependencies!==null&&du(t.dependencies)?(typeof E=="function"&&(_h(n,a,E,r),et=n.memoizedState),(at=Ia||k0(n,a,at,r,j,et,P)||t!==null&&t.dependencies!==null&&du(t.dependencies))?(W||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,et,P),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,et,P)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=et),f.props=r,f.state=et,f.context=P,r=at):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Mr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Us(n,t.child,null,u),n.child=Us(n,null,a,u)):vn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=da(t,n,u),t}function s_(t,n,a,r){return bs(),n.flags|=256,vn(t,n,a,r),n.child}var Mh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Eh(t){return{baseLanes:t,cachePool:Wg()}}function bh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function r_(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(_e){if(u?Ga(n):Va(),(t=Qe)?(t=wv(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Fg(t),a.return=n,n.child=a,Mn=n,Qe=null)):t=null,t===null)throw Oa(n);return Ed(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Va(),u=n.mode,f=Lu({mode:"hidden",children:f},u),r=Es(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Eh(a),r.childLanes=bh(t,v,a),n.memoizedState=Mh,Qo(null,r)):(Ga(n),Th(n,f))}var E=t.memoizedState;if(E!==null){var P=E.dehydrated;if(P!==null)return Qy(t,n,f,v,r,P,E,a)}return u?(Va(),u=r.fallback,f=n.mode,E=t.child,P=E.sibling,r=oa(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,P!==null?u=oa(P,u):(u=Es(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Qo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=Eh(a):(f=u.cachePool,f!==null?(E=fn._currentValue,f=f.parent!==E?{parent:E,pool:E}:f):f=Wg(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=bh(t,v,a),n.memoizedState=Mh,Qo(t.child,r)):(Ga(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function Th(t,n){return n=Lu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Lu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function Ou(t,n,a){return Us(n,t.child,null,a),t=Th(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Qy(t,n,a,r,u,f,v,E){if(a)return n.flags&256?(Ga(n),n.flags&=-257,Ou(t,n,E)):n.memoizedState!==null?(Va(),n.child=t.child,n.flags|=128,null):(Va(),f=u.fallback,v=n.mode,u=Lu({mode:"visible",children:u.children},v),f=Es(f,v,E,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Us(n,t.child,null,E),u=n.child,u.memoizedState=Eh(E),u.childLanes=bh(t,r,E),n.memoizedState=Mh,Qo(null,u));if(Ga(n),Ed(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Fo({value:u,source:null,stack:null})),Ou(t,n,E)}if(dn||As(t,n,E,!1),r=(E&t.childLanes)!==0,dn||r){if(Ha.current!==null)return Ou(t,n,E);if(r=We,r!==null&&(u=ot(r,E),u!==0&&u!==v.retryLane))throw v.retryLane=u,Ms(t,u),Qn(r,t,u),Sh;return Md(f)||Ju(),Ou(t,n,E)}return Md(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Qe=Mi(f.nextSibling),Mn=n,_e=!0,La=null,Si=!1,t!==null&&Vg(n,t),n=Th(n,u.children),n.flags|=134221824,n)}function o_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),hu(t.return,n,a)}function l_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&yu(a)===null&&(n=t),t=t.sibling}return n}function Pu(t,n,a,r,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function Ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Rh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var v=Dn.current;if(n.flags&128)return Yo(n,v),null;var E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,Yo(n,v),u==="backwards"&&t!==null?(Ah(t),vn(t,n,r,a),Ah(t)):vn(t,n,r,a),r=_e?Bo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&o_(t,a,n);else if(t.tag===19)o_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=l_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Ah(n)),Pu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&yu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Pu(n,!0,a,null,f,r);break;case"together":Pu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=l_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Pu(n,!1,u,a,f,r)}return n.child}function u_(t,n,a){var r=n.pendingProps;return Pa(n,n.type,r.value),vn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(As(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function wh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&du(t)))}function Jy(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Pa(n,fn,t.memoizedState.cache),bs();break;case 27:case 5:nt(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,$f(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(n),n.flags|=128,null;r=As(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?r_(t,n,a):(Ga(n),t=da(t,n,a),t!==null?t.sibling:null)}Ga(n);break;case 19:if(n.flags&128)return Rh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(As(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Rh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Yo(n,Dn.current),r)break;return null;case 22:return n.lanes=0,t_(t,n,a,n.pendingProps);case 24:Pa(n,fn,t.memoizedState.cache)}return da(t,n,a)}function c_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!wh(t,a)&&(n.flags&128)===0)return dn=!1,Jy(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,_e&&(n.flags&1048576)!==0&&Gg(n,Bo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ds(n.elementType),n.type=t,typeof t=="function")Pf(t)?(r=Os(t,r),n.tag=1,n=a_(null,n,t,r,a)):(n.tag=0,n=yh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=Q0(null,n,t,r,a);break t}else if(u===vt){n.tag=14,n=J0(null,n,t,r,a);break t}else if(u===ft){n.tag=10,n.type=t,n=u_(null,n,a);break t}}throw n=Ut(t)||t,Error(s(306,n,""))}}return n;case 0:return yh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Os(r,n.pendingProps),a_(t,n,r,u,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Wf(t,n),qo(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Pa(n,fn,r),r!==f.cache&&Vf(n,[fn],a,!0),jo(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=s_(t,n,r,a);break t}else if(r!==u){u=_i(Error(s(424)),n),Fo(u),n=s_(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=Mi(t.firstChild),Mn=n,_e=!0,La=null,Si=!0,a=t0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(bs(),r===u){n=da(t,n,a);break t}vn(t,n,r,a)}n=n.child}return n;case 26:return Mr(t,n),t===null?(a=Pv(n.type,null,n.pendingProps,null))?n.memoizedState=a:_e||(n.stateNode=pv(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=Pv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return nt(n),t===null&&_e&&(r=n.stateNode=Nv(n.type,n.pendingProps,Ye.current),Mn=n,Si=!0,u=Qe,Ka(n.type)?(bd=u,Qe=Mi(r.firstChild)):Qe=u),vn(t,n,n.pendingProps.children,a),Mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&_e&&((u=r=Qe)&&(r=qM(r,n.type,n.pendingProps,Si),r!==null?(n.stateNode=r,Mn=n,Qe=Mi(r.firstChild),Si=!1,u=!0):u=!1),u||Oa(n)),nt(n),u=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,r=f.children,md(u,f)?r=null:v!==null&&md(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=nh(t,n,Gy,null,null,a),Hr._currentValue=u),Mr(t,n),vn(t,n,r,a),n.child;case 6:return t===null&&_e&&((t=a=Qe)&&(a=YM(a,n.pendingProps,Si),a!==null?(n.stateNode=a,Mn=n,Qe=null,t=!0):t=!1),t||Oa(n)),null;case 13:return r_(t,n,a);case 4:return U(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Us(n,null,r,a):vn(t,n,r,a),n.child;case 11:return Q0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Mr(t,n),vn(t,n,r,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return u_(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Rs(n),u=wn(u),r=r(u),n.flags|=1,vn(t,n,r,a),n.child;case 14:return J0(t,n,n.type,n.pendingProps,a);case 15:return $0(t,n,n.type,n.pendingProps,a);case 19:return Rh(t,n,a);case 31:return Ky(t,n,a);case 22:return t_(t,n,a,n.pendingProps);case 24:return Rs(n),r=wn(fn),t===null?(u=jf(),u===null&&(u=We,f=kf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Yf(n),Pa(n,fn,u)):((t.lanes&a)!==0&&(Wf(t,n),qo(n,null,null,a),jo()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Pa(n,fn,r)):(r=f.cache,Pa(n,fn,r),r!==u.cache&&Vf(n,[fn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:_e&&cu(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Mr(t,n),vn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function Ch(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Fv(n,r):Fv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(j_())t.flags|=8192;else throw Ns=_u,qf}else t.flags&=-16777217}function f_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Hv(n))if(j_())t.flags|=8192;else throw Ns=_u,qf}function zu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Wl():536870912,t.lanes|=n,Rr|=n)}function Jo(t,n){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function $y(t,n,a){var r=n.pendingProps;switch(Bf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(fn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Hf())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(pa(n),f!==null?(Je(n),f_(n,f)):(Je(n),Ch(n,u,null,r,a))):f?f!==t.memoizedState?(pa(n),Je(n),f_(n,f)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),Je(n),Ch(n,u,t,r,a)),null;case 27:if(mt(n),a=Ye.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Ft.current,mr(n)?kg(n):(t=Nv(u,r,a),n.stateNode=t,pa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=Ft.current,mr(n))kg(n);else{var v=ul(Ye.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(u,{is:r.is}):v.createElement(u)}}f[Ct]=n,f[Xt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Un(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return Je(n),n.subtreeFlags&=-33554433,Ch(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ye.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ct]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||cv(t.nodeValue,a)),t||Oa(n,!0)}else t=ul(t).createTextNode(r),t[Ct]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=mr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ct]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=mr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ct]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),zu(n,n.updateQueue),Je(n),null);case 4:return T(),t===null&&cd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ca(n.type),Je(n),null;case 19:if(th(n),r=n.memoizedState,r===null)return Je(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Jo(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=yu(t),f!==null){for(n.flags|=128,Jo(r,!1),t=f.updateQueue,n.updateQueue=t,zu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Bg(a,t),a=a.sibling;return Yo(n,Dn.current&1|2),_e&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&X()>Wu&&(n.flags|=128,u=!0,Jo(r,!1),n.lanes=4194304)}else{if(!u)if(t=yu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,zu(n,t),Jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!_e)return Je(n),null}else 2*X()-r.renderingStartTime>Wu&&a!==536870912&&(n.flags|=128,u=!0,Jo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,f=Dn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||_e?Yo(n,f):(a=f,ae(Cn,n),ae(Dn,a),zn===null&&(zn=n)),_e&&la(n,r.treeForkCount),t}return Je(n),null;case 22:case 23:return ni(n),Jf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&zu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Lt(Cs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(fn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function tM(t,n){switch(Bf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(fn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return th(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return ca(n.type),null;case 22:case 23:return ni(n),Jf(),t!==null&&Lt(Cs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(fn),null;case 25:return null;default:return null}}function h_(t,n){switch(Bf(n),n.tag){case 3:ca(fn),T();break;case 26:case 27:case 5:mt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:th(n);break;case 10:ca(n.type);break;case 22:case 23:ni(n),Jf(),t!==null&&Lt(Cs);break;case 24:ca(fn)}}function $o(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==u)}}catch(E){He(n,n.return,E)}}function ka(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var v=r.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,u=n;var P=a,W=E;try{W()}catch(at){He(u,P,at)}}}r=r.next}while(r!==f)}}catch(at){He(n,n.return,at)}}function d_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{n0(n,a)}catch(r){He(t,t.return,r)}}}function p_(t,n,a){a.props=Os(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){He(t,n,r)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=yv(f)),r=u.ref;break;case 7:if(t.stateNode===null){var v=new oi(t);g(t.child,!1,XM,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){He(t,n,E)}}function Nn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){He(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){He(t,n,u)}else a.current=null}function Iu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Rv(t.stateNode,n[a])}function m_(t){for(var n=t.return;n!==null&&(Nh(n)&&Rv(t.stateNode,n.stateNode),!Dh(n));)n=n.return}function tl(t){for(var n=t.return;n!==null&&(Nh(n)&&jM(t.stateNode,n.stateNode),!Dh(n));)n=n.return}function Dh(t){return t.tag===5||t.tag===3||t.tag===27}function Nh(t){return t&&t.tag===7&&t.stateNode!==null}function Uh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){He(t,t.return,u)}}function Lh(t,n,a){try{var r=t.stateNode;AM(r,t.type,a,n),r[Xt]=n}catch(u){He(t,t.return,u)}}function g_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ka(t.type)||t.tag===4}function Oh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||g_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ka(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ph(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),Iu(t,r),Ne=!0;else if(u!==4&&(u===27&&(Iu(t,r),r=null,Ka(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Ph(t,n,a,r),t=t.sibling;t!==null;)Ph(t,n,a,r),t=t.sibling}function Bu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Iu(t,r),Ne=!0;else if(u!==4&&(u===27&&(Iu(t,r),r=null,Ka(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Bu(t,n,a,r),t=t.sibling;t!==null;)Bu(t,n,a,r),t=t.sibling}function __(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Un(n,r,a),n[Ct]=t,n[Xt]=a}catch(f){He(t,t.return,f)}}var Fu=!1,ii=null;function v_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Fu=!0)}var ki=null;function x_(){var t=ki;return ki=null,t}var Wn=0;function Er(t,n,a,r,u){return Wn=0,S_(t.child,n,a,r,u)}function S_(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var E=vd(v);r.push(E),E.view&&(f=!0)}else f||vd(v).view&&(f=!0);Fu=!0,xv(v,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||S_(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Xi(t,n){for(;t!==null;)t.tag===5?Sv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Xi(t.child,n)),t=t.sibling}function Hu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Hu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||Xi(t.child,!1))}t=t.sibling}}function zh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=sa(r,a),f=ra(r.default,a.paired?r.share:r.enter);f!=="none"?Er(t,u,f,null,!1)?(Hu(t),a.paired||n||Nr(t,r.onEnter)):Xi(t.child,!1):Hu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zh(t,n),t=t.sibling;else Hu(t)}function Ih(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ra(a.default,a.share);if(f!=="none"&&(Er(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Nr(t,a.onShare)):Xi(t.child,!1)),n.delete(r),n.size===0)break}}}Ih(t)}t=t.sibling}}}function Bh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=ii!==null?ii.get(a):void 0,u=ra(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Er(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,ii.delete(a),Nr(t,n.onShare)):Nr(t,n.onExit):Xi(t.child,!1)),ii!==null&&Ih(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bh(t),t=t.sibling;else ii!==null&&Ih(t)}function y_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&y_(t);t=t.sibling}}function Fh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Xi(t.child,!1))}Fh(t)}t=t.sibling}}function Gu(t){if(t.tag===30)t.stateNode.paired=null,Xi(t.child,!1),Fh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Gu(t),t=t.sibling;else Fh(t)}function M_(t){for(t=t.child;t!==null;)t.tag===30?Xi(t.child,!1):(t.subtreeFlags&33554432)!==0&&M_(t),t=t.sibling}function Hh(t,n,a,r,u,f,v){for(var E=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(f!==null&&Wn<f.length){var W=f[Wn],at=vd(P);(W.view||at.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(at.clip)gt=!0;else{gt=W.rect;var j=at.rect;gt=gt.y!==j.y||gt.x!==j.x||gt.height!==j.height||gt.width!==j.width}gt&&(t.flags|=4),at.abs?at=!W.abs:(W=W.rect,at=at.rect,at=W.height!==at.height||W.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&xv(P,Wn===0?a:a+"_"+Wn,u),E&&(t.flags&4)!==0||(ki===null&&(ki=[]),ki.push(P,Wn===0?r:r+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:Hh(t,n.child,a,r,u,f,v)&&(E=!0));n=n.sibling}return E}function E_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=sa(a,r),f=ra(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Wn=0,u=Hh(r,E,u,u,f,v,!1),(t.flags&4)!==0&&u&&Nr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&E_(t);t=t.sibling}}var En=!1,Be=!1,ji=!1,Gh=!1,b_=typeof WeakSet=="function"?WeakSet:Set,bn=null,qi=!1,el=!1,Vu=!1,Vh=!1;function eM(t,n,a){if(t=t.containerInfo,dd=Gr,t=wg(t),wf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var E=0,P=-1,W=-1,at=0,gt=0,j=t,et=null;e:for(;;){for(var Nt;j!==r||f!==0&&j.nodeType!==3||(P=E+f),j!==v||u!==0&&j.nodeType!==3||(W=E+u),j.nodeType===3&&(E+=j.nodeValue.length),(Nt=j.firstChild)!==null;)et=j,j=Nt;for(;;){if(j===t)break e;if(et===r&&++at===f&&(P=E),et===v&&++gt===u&&(W=E),(Nt=j.nextSibling)!==null)break;j=et,et=j.parentNode}j=Nt}r=P===-1||W===-1?null:{start:P,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(pd={focusedElem:t,selectionRange:r},Gr=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Bh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&v_(t),ku(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Bh(r),ku(a);continue}else if(r!==null&&r.memoizedState!==null){a&&v_(t),ku(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&y_(t),ku(a))}}ii=null}function ku(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=Os(n.type,u);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(E){He(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)yd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":yd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ra(u.default,u.update),u!=="none"&&Er(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function T_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(t,a),r&4&&$o(5,a);break;case 1:if(Yi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){He(a,a.return,v)}else{var u=Os(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){He(a,a.return,v)}}r&64&&d_(a),r&512&&Vi(a,a.return);break;case 3:if(Yi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{n0(t,n)}catch(v){He(a,a.return,v)}}break;case 27:n===null&&r&4&&__(a);case 26:case 5:Yi(t,a),n===null&&r&4&&Uh(a),r&512&&Vi(a,a.return);break;case 12:Yi(t,a);break;case 31:Yi(t,a),r&4&&C_(t,a);break;case 13:Yi(t,a),r&4&&D_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=dM.bind(null,a),WM(t,a))));break;case 22:if(r=a.memoizedState!==null||En,!r){var f=n!==null&&n.memoizedState!==null||Be;n=En,u=Be,En=r,(Be=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),wi(t,a,r)):Yi(t,a),En=n,Be=u}break;case 30:Yi(t,a),r&512&&Vi(a,a.return);break;case 7:r&512&&Vi(a,a.return);default:Yi(t,a)}}function kh(t,n){for(t=t.child;t!==null;)A_(t,n),t=t.sibling}function A_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(P){He(t,t.return,P)}Xh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(P){He(t,t.return,P)}break;case 18:try{var E=t.stateNode;n?vv(E,!0):vv(t.stateNode,!1)}catch(P){He(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&kh(t,n);break;default:kh(t,n)}}function Xh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:A_(a,r);break t;case 22:a.memoizedState===null&&Xh(a,r);break t;default:Xh(a,r)}}t=t.sibling}}function R_(t){var n=t.alternate;n!==null&&(t.alternate=null,R_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Zn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)w_(t,n,a),a=a.sibling}function w_(t,n,a){if(nn&&typeof nn.onCommitFiberUnmount=="function")try{nn.onCommitFiberUnmount(Me,a)}catch{}switch(a.tag){case 26:Be||Nn(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||Nn(a,n),tl(a);var r=en,u=Zn;Ka(a.type)&&(en=a.stateNode,Zn=!1),Ai(t,n,a),Uv(a.stateNode,a.type,a.memoizedProps),en=r,Zn=u;break;case 5:Be||Nn(a,n),tl(a);case 6:if(a.tag===6&&tl(a),r=en,u=Zn,en=null,Ai(t,n,a),en=r,Zn=u,en!==null)if(Zn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),Ne=!0}catch(f){He(a,n,f)}else try{en.removeChild(a.stateNode),Ne=!0}catch(f){He(a,n,f)}break;case 18:en!==null&&(Zn?(t=en,_v(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):_v(en,a.stateNode));break;case 4:r=en,u=Zn,en=a.stateNode.containerInfo,Zn=!0,Ai(t,n,a),en=r,Zn=u;break;case 0:case 11:case 14:case 15:ka(2,a,n),Be||ka(4,a,n),Ai(t,n,a);break;case 1:Be||(Nn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&p_(a,n,r)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Be=(r=Be)||a.memoizedState!==null,Ai(t,n,a),Be=r;break;case 30:Nn(a,n),Ai(t,n,a);break;case 7:Be||Nn(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function C_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){He(n,n.return,a)}}}function D_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){He(n,n.return,a)}}function nM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new b_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new b_),n;default:throw Error(s(435,t.tag))}}function Xu(t,n){var a=nM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=pM.bind(null,t,r);r.then(u,u)}})}function Vn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],v=t,E=n,P=E;t:for(;P!==null;){switch(P.tag){case 27:if(Ka(P.type)){en=P.stateNode,Zn=!1;break t}break;case 5:en=P.stateNode,Zn=!1;break t;case 3:case 4:en=P.stateNode.containerInfo,Zn=!0;break t}P=P.return}if(en===null)throw Error(s(160));w_(v,E,f),en=null,Zn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)N_(n,t,a),n=n.sibling}var Ri=null;function N_(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}Vn(n,t,a),kn(t),u&4&&(ka(3,t,t.return),$o(3,t),ka(5,t,t.return));break;case 1:Vn(n,t,a),kn(t),u&512&&(Be||r===null||Nn(r,r.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ri,Vn(n,t,a),kn(t),u&512&&(Be||r===null||Nn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=pv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Oe]||r[Ct]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Un(r,n,a),r[Ct]=t,De(r),n=r;break t;case"link":if(f=Bv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=u.createElement(n),Un(r,n,a),u.head.appendChild(r);break;case"meta":if(f=Bv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=u.createElement(n),Un(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ct]=t,De(r),n=r}t.stateNode=n}else En||wd(f,t.type,t.stateNode);else t.stateNode=Iv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Be||n.parentNode.removeChild(n)):u.count--,a===null?En||wd(f,t.type,t.stateNode):Iv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Lh(t,t.memoizedProps,r.memoizedProps);break;case 27:Vn(n,t,a),kn(t),u&512&&(Be||r===null||Nn(r,r.return)),r!==null&&u&4&&Lh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ji,ji=!1,Vn(n,t,a),ji=f,kn(t),u&512&&(Be||r===null||Nn(r,r.return)),t.flags&32){n=t.stateNode;try{sr(n,""),Ne=!0}catch(at){He(t,t.return,at)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Lh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Gh=!0);break;case 6:if(Vn(n,t,a),kn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(at){He(t,t.return,at)}}break;case 3:if(Ne=!1,sc=null,f=Ri,Ri=cl(n.containerInfo),Vn(n,t,a),Ri=f,kn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(at){He(t,t.return,at)}Gh&&(Gh=!1,U_(t)),Ne=!1;break;case 4:u=ji,ji=En,r=Jm(),f=Ri,Ri=cl(t.stateNode.containerInfo),Vn(n,t,a),kn(t),Ri=f,Ne&&el&&(Vu=!0),Ne=r,ji=u;break;case 12:Vn(n,t,a),kn(t);break;case 31:Vn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xu(t,n)));break;case 13:Vn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Yu=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xu(t,n)));break;case 22:f=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var E=En,P=Be,W=ji;En=E||f,ji=W||f,Be=P||v,Vn(n,t,a),Be=P,ji=W,En=E,kn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||En||Be||(n=v||Be,a=En,r=Be,En=f||En,Be=n,Xa(t,2),En=a,Be=r),!f&&ji||kh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Xu(t,a))));break;case 19:Vn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xu(t,n)));break;case 30:u&512&&(Be||r===null||Nn(r,r.return)),u=Jm(),f=el,v=(a&335544064)===a,E=t.memoizedProps,el=v&&ra(E.default,E.update)!=="none",Vn(n,t,a),kn(t),v&&r!==null&&Ne&&(t.flags|=4),el=f,Ne=u;break;case 21:break;case 7:u&512&&(Be||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Vn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(g_(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(Nh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Dh(u))break;u=u.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,P=Oh(t);Bu(t,P,E,v);break;case 5:var W=a.stateNode;a.flags&32&&(sr(W,""),a.flags&=-33);var at=Oh(t);Bu(t,at,W,v);break;case 3:case 4:var gt=a.stateNode.containerInfo,j=Oh(t);Ph(t,j,gt,v);break;default:throw Error(s(161))}}catch(et){He(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function U_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;U_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function br(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)L_(n,t),n=n.sibling;else E_(n)}function L_(t,n){var a=t.alternate;if(a===null)zh(t,!1);else switch(t.tag){case 3:if(Vh=qi=!1,x_(),br(n,t),!qi&&!Vu){if(t=ki,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Sv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Vh=!0}ki=null;break;case 5:br(n,t);break;case 4:r=qi,qi=!1,br(n,t),qi&&(Vu=!0),qi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?zh(t,!1):br(n,t));break;case 30:r=qi,u=x_(),qi=!1,br(n,t),qi&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=sa(f,v),v=sa(a.memoizedProps,v);var E=ra(f.default,f.update);E==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=Hh(t,a,n,v,E,f,!0),Wn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Nr(t,t.memoizedProps.onUpdate),ki=u):u!==null&&(u.push.apply(u,ki),ki=u),qi=(t.flags&32)!==0?!0:r;break;default:br(n,t)}}function Yi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)T_(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ka(4,a,a.return),Xa(a,r);break;case 1:Nn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&p_(a,a.return,u),Xa(a,r);break;case 27:(r&2)!==0&&Uv(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||tl(a),Xa(a,r);break;case 6:tl(a);break;case 26:Nn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Be||u.parentNode.removeChild(u),Xa(a,r);break;case 22:a.memoizedState===null&&Xa(a,r);break;case 30:Nn(a,a.return),Xa(a,r);break;case 7:Nn(a,a.return);default:Xa(a,r)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,v=f.flags,E=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:wi(u,f,a),$o(4,f);break;case 1:if(wi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(at){He(r,r.return,at)}if(r=f,u=r.updateQueue,u!==null){var P=r.stateNode;try{var W=u.shared.hiddenCallbacks;if(W!==null)for(u.shared.hiddenCallbacks=null,u=0;u<W.length;u++)e0(W[u],P)}catch(at){He(r,r.return,at)}}E&&v&64&&d_(f),Vi(f,f.return);break;case 27:(a&2)!==0&&__(f);case 5:f.tag!==5&&f.tag!==27||m_(f),wi(u,f,a),E&&r===null&&v&4&&Uh(f),Vi(f,f.return);break;case 6:m_(f);break;case 26:P=f.stateNode,f.memoizedState!==null||P===null||En||wd(cl(P.ownerDocument),f.type,P),wi(u,f,a),E&&r===null&&v&4&&Uh(f),Vi(f,f.return);break;case 12:wi(u,f,a);break;case 31:wi(u,f,a),E&&v&4&&C_(u,f);break;case 13:wi(u,f,a),E&&v&4&&D_(u,f);break;case 22:f.memoizedState===null&&wi(u,f,a),Vi(f,f.return);break;case 30:wi(u,f,a),Vi(f,f.return);break;case 7:Vi(f,f.return);default:wi(u,f,a)}n=n.sibling}}function jh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ho(a))}function qh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ho(t))}function yi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)O_(t,n,a,r),n=n.sibling;else u&&M_(n)}function O_(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Gu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,r),f&2048&&$o(9,n);break;case 1:yi(t,n,a,r);break;case 3:yi(t,n,a,r),u&&Vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Ho(f)));break;case 12:if(f&2048){yi(t,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,E=v.id,P=v.onPostCommit;typeof P=="function"&&P(E,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(W){He(n,n.return,W)}}else yi(t,n,a,r);break;case 31:yi(t,n,a,r);break;case 13:yi(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Gu(E),v._visibility&2?yi(t,n,a,r):nl(t,n)):(u&&E!==null&&E.memoizedState!==null&&Gu(n),v._visibility&2?yi(t,n,a,r):(v._visibility|=2,Tr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&jh(E,n);break;case 24:yi(t,n,a,r),f&2048&&qh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Xi(f.child,!0),Xi(n.child,!0))),yi(t,n,a,r);break;default:yi(t,n,a,r)}}function Tr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,E=a,P=r,W=v.flags;switch(v.tag){case 0:case 11:case 15:Tr(f,v,E,P,u),$o(8,v);break;case 23:break;case 22:var at=v.stateNode;v.memoizedState!==null?at._visibility&2?Tr(f,v,E,P,u):nl(f,v):(at._visibility|=2,Tr(f,v,E,P,u)),u&&W&2048&&jh(v.alternate,v);break;case 24:Tr(f,v,E,P,u),u&&W&2048&&qh(v.alternate,v);break;default:Tr(f,v,E,P,u)}n=n.sibling}}function nl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:nl(a,r),u&2048&&jh(r.alternate,r);break;case 24:nl(a,r),u&2048&&qh(r.alternate,r);break;default:nl(a,r)}n=n.sibling}}var Ps=8192;function zs(t,n,a){if(t.subtreeFlags&Ps)for(t=t.child;t!==null;)P_(t,n,a),t=t.sibling}function P_(t,n,a){switch(t.tag){case 26:zs(t,n,a),t.flags&Ps&&(t.memoizedState!==null?lE(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Vv(a,t)));break;case 5:zs(t,n,a),t.flags&Ps&&(t=t.stateNode,(n&335544128)===n&&Vv(a,t));break;case 3:case 4:var r=Ri;Ri=cl(t.stateNode.containerInfo),zs(t,n,a),Ri=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ps,Ps=16777216,zs(t,n,a),Ps=r):zs(t,n,a));break;case 30:if((t.flags&Ps)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(r,u)}zs(t,n,a);break;default:zs(t,n,a)}}function z_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function il(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,B_(r,t)}z_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)I_(t),t=t.sibling}function I_(t){switch(t.tag){case 0:case 11:case 15:il(t),t.flags&2048&&ka(9,t,t.return);break;case 3:il(t);break;case 12:il(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,ju(t)):il(t);break;default:il(t)}}function ju(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,B_(r,t)}z_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ka(8,n,n.return),ju(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ju(n));break;default:ju(n)}t=t.sibling}}function B_(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ho(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var u=r.sibling,f=r.return;if(R_(r),r===a){bn=null;break t}if(u!==null){u.return=f,bn=u;break t}bn=f}}}var iM={getCacheForType:function(t){var n=wn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(fn).controller.signal}},aM=typeof WeakMap=="function"?WeakMap:Map,ze=0,We=null,Se=null,Ee=0,Fe=0,ai=null,ja=!1,Ar=!1,Yh=!1,ma=0,on=0,qa=0,Is=0,qu=0,si=0,Rr=0,al=null,Kn=null,Wh=!1,Yu=0,F_=0,Wu=1/0,Zu=null,Ya=null,an=0,Ci=null,Bs=null,Wi=0,Zh=0,Kh=null,H_=null,wr=null,Cr=null,Dr=null,sl=0,Ku=null;function ri(){return(ze&2)!==0&&Ee!==0?Ee&-Ee:Et.T!==null?rd():bt()}function G_(){if(si===0)if((Ee&536870912)===0||_e){var t=na;na<<=1,(na&3932160)===0&&(na=262144),si=t}else si=536870912;return t=Cn.current,t!==null&&(t.flags|=32),si}function Nr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=yv(sa(t.memoizedProps,a))),Cr===null&&(Cr=[]),Cr.push(n.bind(null,r))}}function Qn(t,n,a){(t===We&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(Ur(t,0),Wa(t,Ee,si,!1)),xs(t,a),((ze&2)===0||t!==We)&&(t===We&&((ze&2)===0&&(Is|=a),on===4&&Wa(t,Ee,si,!1)),Zi(t))}function V_(t,n,a){if((ze&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wa(t,n),u=r?oM(t,n):Jh(t,n,!0),f=r;do{if(u===0){Ar&&!r&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!sM(a)){u=Jh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var E=t;u=al;var P=E.current.memoizedState.isDehydrated;if(P&&(Ur(E,v).flags|=256),v=Jh(E,v,!1),v!==2&&v!==6){if(Yh&&!P){E.errorRecoveryDisabledLanes|=f,Is|=f,u=4;break t}f=Kn,Kn=u,f!==null&&(Kn===null?Kn=f:Kn.push.apply(Kn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Ur(t,0),Wa(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(r,n,si,!ja);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Yu+300-X(),10<u)){if(Wa(r,n,si,!ja),vs(r,0,!0)!==0)break t;Wi=n,r.timeoutHandle=_d(k_.bind(null,r,a,Kn,Zu,Wh,n,si,Is,Rr,ja,f,"Throttled",-0,0),u);break t}k_(r,a,Kn,Zu,Wh,n,si,Is,Rr,ja,f,null,-0,0)}}break}while(!0);Zi(t)}function k_(t,n,a,r,u,f,v,E,P,W,at,gt,j,et){t.timeoutHandle=-1;var Nt=n.subtreeFlags,jt=(f&335544064)===f;if(gt=null,(jt||Nt&8192||(Nt&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ii=null,P_(n,f,gt),jt&&(Nt=gt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=dl.bind(Nt),jt.finished.then(Nt,Nt))),Nt=(f&62914560)===f?Yu-X():(f&4194048)===f?F_-X():0,Nt=uE(gt,Nt),Nt!==null)){Wi=f,t.cancelPendingCommit=Nt(Q_.bind(null,t,n,f,a,r,u,v,E,P,W,at,gt,null,j,et)),Wa(t,f,v,!W);return}Q_(t,n,f,a,r,u,v,E,P,W,at,gt)}function sM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ei(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,r){n=Yl(t,n),n&=~qu,n&=~Is,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-On(u),v=1<<f;r[f]=-1,u&=~v}a!==0&&D(t,a,n)}function Qu(){return(ze&6)===0?(rl(0),!1):!0}function Qh(){if(Se!==null){if(Fe===0)var t=Se.return;else t=Se,ua=Ts=null,sh(t),vr=null,ko=0,t=Se;for(;t!==null;)h_(t.alternate,t),t=t.return;Se=null}}function Ur(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,CM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Qh(),We=t,Se=a=oa(t.current,null),Ee=n,Fe=0,ai=null,ja=!1,Ar=wa(t,n),Yh=!1,Rr=si=qu=Is=qa=on=0,Kn=al=null,Wh=!1,ma=Yl(t,n),su(),a}function X_(t,n){he=null,Et.H=Du,n===_r||n===gu?(n=Qg(),Fe=3):n===qf?(n=Qg(),Fe=4):Fe=n===Sh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Se===null&&(on=1,Nu(t,_i(n,t.current)))}function j_(){var t=Cn.current;return t===null?!0:(Ee&4194048)===Ee?zn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===zn:!1}function q_(){var t=Et.H;return Et.H=Du,t===null?Du:t}function Y_(){var t=Et.A;return Et.A=iM,t}function Ju(){on=4,ja||(Ee&4194048)!==Ee&&Cn.current!==null||(Ar=!0),(qa&134217727)===0&&(Is&134217727)===0||We===null||Wa(We,Ee,si,!1)}function Jh(t,n,a){var r=ze;ze|=2;var u=q_(),f=Y_();(We!==t||Ee!==n)&&(Zu=null,Ur(t,n)),n=!1;var v=on;t:do try{if(Fe!==0&&Se!==null){var E=Se,P=ai;switch(Fe){case 8:Qh(),v=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var W=Fe;if(Fe=0,ai=null,Lr(t,E,P,W),a&&Ar){v=0;break t}break;default:W=Fe,Fe=0,ai=null,Lr(t,E,P,W)}}rM(),v=on;break}catch(at){X_(t,at)}while(!0);return n&&t.shellSuspendCounter++,ua=Ts=null,ze=r,Et.H=u,Et.A=f,Se===null&&(We=null,Ee=0,su()),v}function rM(){for(;Se!==null;)W_(Se)}function oM(t,n){var a=ze;ze|=2;var r=q_(),u=Y_();We!==t||Ee!==n?(Zu=null,Wu=X()+500,Ur(t,n)):Ar=wa(t,n);t:do try{if(Fe!==0&&Se!==null){n=Se;var f=ai;e:switch(Fe){case 1:Fe=0,ai=null,Lr(t,n,f,1);break;case 2:case 9:if(Zg(f)){Fe=0,ai=null,Z_(n);break}n=function(){Fe!==2&&Fe!==9||We!==t||(Fe=7),Zi(t)},f.then(n,n);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:Zg(f)?(Fe=0,ai=null,Z_(n)):(Fe=0,ai=null,Lr(t,n,f,7));break;case 5:var v=null;switch(Se.tag){case 26:v=Se.memoizedState;case 5:case 27:var E=Se;if(v?Hv(v):E.stateNode.complete){Fe=0,ai=null;var P=E.sibling;if(P!==null)Se=P;else{var W=E.return;W!==null?(Se=W,$u(W)):Se=null}break e}}Fe=0,ai=null,Lr(t,n,f,5);break;case 6:Fe=0,ai=null,Lr(t,n,f,6);break;case 8:Qh(),on=6;break t;default:throw Error(s(462))}}lM();break}catch(at){X_(t,at)}while(!0);return ua=Ts=null,Et.H=r,Et.A=u,ze=a,Se!==null?0:(We=null,Ee=0,su(),on)}function lM(){for(;Se!==null&&!Pt();)W_(Se)}function W_(t){var n=c_(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?$u(t):Se=n}function Z_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=i_(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=i_(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:sh(n);var r=n;r===Mn&&(_e?(fu(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(fu(r),_e=!0));default:h_(a,n),n=Se=Bg(n,ma),n=c_(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?$u(t):Se=n}function Lr(t,n,a,r){ua=Ts=null,sh(n),vr=null,ko=0;var u=n.return;try{if(Zy(t,u,n,a,Ee)){on=1,Nu(t,_i(a,t.current)),Se=null;return}}catch(f){if(u!==null)throw Se=u,f;on=1,Nu(t,_i(a,t.current)),Se=null;return}n.flags&32768?(_e||r===1?t=!0:Ar||(Ee&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),K_(n,t)):$u(n)}function $u(t){var n=t;do{if((n.flags&32768)!==0){K_(n,ja);return}t=n.return;var a=$y(n.alternate,n,ma);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);on===0&&(on=5)}function K_(t,n){do{var a=tM(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);on=6,Se=null}function Q_(t,n,a,r,u,f,v,E,P,W,at,gt){t.cancelPendingCommit=null;do tc();while(an!==0);if((ze&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Se=We=null,Ee=0),Bs=n,Ci=t,Wi=a,Kh=u,H_=r,uM(t,n,a,v,E,P,gt)}}function uM(t,n,a,r,u,f,v){var E=n.lanes|n.childLanes;if(Zh=E,E|=Lf,cf(t,a,E,r,u,f),Cr=null,(a&335544064)===a?(Dr=Iy(t),r=10262):(Dr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,mM(yt,function(){return nd(),null})):(t.callbackNode=null,t.callbackPriority=0),Fu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,u=qt.p,qt.p=2,f=ze,ze|=4;try{eM(t,n,a)}finally{ze=f,qt.p=u,Et.T=r}}an=1,Fu?wr=PM(v,t.containerInfo,Dr,$h,td,fM,ed,nd,cM):($h(),td(),ed())}function cM(t){if(an!==0){var n=Ci.onRecoverableError;n(t,{componentStack:null})}}function fM(){an===3&&(an=0,L_(Bs,Ci),an=4)}function $h(){if(an===1){an=0;var t=Ci,n=Bs,a=Wi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var u=qt.p;qt.p=2;var f=ze;ze|=4;try{el=Vu=!1,N_(n,t,a),a=pd;var v=wg(t.containerInfo),E=a.focusedElem,P=a.selectionRange;if(v!==E&&E&&E.ownerDocument&&Rg(E.ownerDocument.documentElement,E)){if(P!==null&&wf(E)){var W=P.start,at=P.end;if(at===void 0&&(at=W),"selectionStart"in E)E.selectionStart=W,E.selectionEnd=Math.min(at,E.value.length);else{var gt=E.ownerDocument||document,j=gt&&gt.defaultView||window;if(j.getSelection){var et=j.getSelection(),Nt=E.textContent.length,jt=Math.min(P.start,Nt),de=P.end===void 0?jt:Math.min(P.end,Nt);!et.extend&&jt>de&&(v=de,de=jt,jt=v);var Y=Ag(E,jt),k=Ag(E,de);if(Y&&k&&(et.rangeCount!==1||et.anchorNode!==Y.node||et.anchorOffset!==Y.offset||et.focusNode!==k.node||et.focusOffset!==k.offset)){var $=gt.createRange();$.setStart(Y.node,Y.offset),et.removeAllRanges(),jt>de?(et.addRange($),et.extend(k.node,k.offset)):($.setEnd(k.node,k.offset),et.addRange($))}}}}for(gt=[],et=E;et=et.parentNode;)et.nodeType===1&&gt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var pt=gt[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Gr=!!dd,pd=dd=null}finally{ze=f,qt.p=u,Et.T=r}}t.current=n,an=2}}function td(){if(an===2){an=0;var t=Ci,n=Bs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var r=qt.p;qt.p=2;var u=ze;ze|=4;try{T_(t,n.alternate,n)}finally{ze=u,qt.p=r,Et.T=a}}an=3}}function ed(){if(an===4||an===3){an=0;var t=wr;wr=null,fe();var n=Ci,a=Bs,r=Wi,u=H_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?an=5:(an=0,Bs=Ci=null,J_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ya=null),J(r),a=a.stateNode,nn&&typeof nn.onCommitFiberRoot=="function")try{nn.onCommitFiberRoot(Me,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Et.T,f=qt.p,qt.p=2,Et.T=null;try{for(var v=n.onRecoverableError,E=0;E<u.length;E++){var P=u[E];v(P.value,{componentStack:P.stack})}}finally{Et.T=a,qt.p=f}}if(u=Cr,v=Dr,Dr=null,u!==null&&(Cr=null,v===null&&(v=[]),t!==null))for(P=0;P<u.length;P++)a=(0,u[P])(v),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&tc(),Zi(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Ku?sl++:(sl=0,Ku=n):(sl=0,Ku=null),rl(0)}}function J_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ho(n)))}function tc(){return wr!==null&&(wr.skipTransition(),wr=null),$h(),td(),ed(),nd()}function nd(){if(an!==5)return!1;var t=Ci,n=Zh;Zh=0;var a=J(Wi),r=Et.T,u=qt.p;try{qt.p=32>a?32:a,Et.T=null,a=Kh,Kh=null;var f=Ci,v=Wi;if(an=0,Bs=Ci=null,Wi=0,(ze&6)!==0)throw Error(s(331));var E=ze;if(ze|=4,I_(f.current),O_(f,f.current,v,a),ze=E,rl(0,!1),nn&&typeof nn.onPostCommitFiberRoot=="function")try{nn.onPostCommitFiberRoot(Me,f)}catch{}return!0}finally{qt.p=u,Et.T=r,J_(t,n)}}function $_(t,n,a){n=_i(a,n),n=xh(t.stateNode,n,2),t=Fa(t,n,2),t!==null&&(xs(t,2),Zi(t))}function He(t,n,a){if(t.tag===3)$_(t,t,a);else for(;n!==null;){if(n.tag===3){$_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ya===null||!Ya.has(r))){t=_i(a,t),a=Z0(2),r=Fa(n,a,2),r!==null&&(K0(a,r,n,t),xs(r,2),Zi(r));break}}n=n.return}}function id(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new aM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Yh=!0,u.add(a),t=hM.bind(null,t,n,a),n.then(t,t))}function hM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Ee&a)===a&&((on===4||on===3&&(Ee&62914560)===Ee&&300>X()-Yu)&&(ze&2)===0?Ur(t,0):qu|=a,Rr===Ee&&(Rr=0)),Zi(t)}function tv(t,n){n===0&&(n=Wl()),t=Ms(t,n),t!==null&&(xs(t,n),Zi(t))}function dM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),tv(t,a)}function pM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),tv(t,a)}function mM(t,n){return ie(t,n)}var Or=null,Pr=null,ad=!1,ec=!1,sd=!1,Za=0;function Zi(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),ec=!0,ad||(ad=!0,_M())}function rl(t,n){if(!sd&&ec){sd=!0;do for(var a=!1,r=Or;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var v=r.suspendedLanes,E=r.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=u&~(v&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,av(r,f))}else f=Ee,f=vs(r,r===We?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||wa(r,f)||(a=!0,av(r,f));r=r.next}while(a);sd=!1}}function gM(){ev()}function ev(){ec=ad=!1;var t=0;Za!==0&&wM()&&(t=Za);for(var n=X(),a=null,r=Or;r!==null;){var u=r.next,f=nv(r,n);f===0?(r.next=null,a===null?Or=u:a.next=u,u===null&&(Pr=a)):(a=r,(t!==0||(f&3)!==0)&&(ec=!0)),r=u}an!==0&&an!==5||rl(t),Za!==0&&(Za=0)}function nv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-On(f),E=1<<v,P=u[v];P===-1?((E&a)===0||(E&r)!==0)&&(u[v]=uf(E,n)):P<=n&&(t.expiredLanes|=E),f&=~E}if(n=We,a=Ee,a=vs(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Zt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Zt(r),J(a)){case 2:case 8:a=Vt;break;case 32:a=yt;break;case 268435456:a=Yt;break;default:a=yt}return r=iv.bind(null,t),a=ie(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Zt(r),t.callbackPriority=2,t.callbackNode=null,2}function iv(t,n){if(an!==0&&an!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(tc()&&t.callbackNode!==a)return null;var r=Ee;return r=vs(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(V_(t,r,n),nv(t,X()),t.callbackNode!=null&&t.callbackNode===a?iv.bind(null,t):null)}function av(t,n){if(tc())return null;V_(t,n,!0)}function _M(){DM(function(){(ze&6)!==0?ie(Dt,gM):ev()})}function rd(){if(Za===0){var t=ws;t===0&&(t=gs,gs<<=1,(gs&261888)===0&&(gs=256)),Za=t}return Za}function sv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ql(t)}function vM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=sv((u[Xt]||null).action),v=r.submitter;v&&(n=(n=v[Xt]||null)?sv(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var E=new eu("action","action",null,r,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Za!==0){var P=new FormData(u,v);ph(a,{pending:!0,data:P,method:u.method,action:f},null,P)}}else typeof f=="function"&&(E.preventDefault(),P=new FormData(u,v),ph(a,{pending:!0,data:P,method:u.method,action:f},f,P))},currentTarget:u}]})}}for(var od=0;od<Uf.length;od++){var ld=Uf[od],xM=ld.toLowerCase(),SM=ld[0].toUpperCase()+ld.slice(1);Ti(xM,"on"+SM)}Ti(Ng,"onAnimationEnd"),Ti(Ug,"onAnimationIteration"),Ti(Lg,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(Cy,"onTransitionRun"),Ti(Dy,"onTransitionStart"),Ti(Ny,"onTransitionCancel"),Ti(Og,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ol));function rv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var E=r[v],P=E.instance,W=E.currentTarget;if(E=E.listener,P!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=W;try{f(u)}catch(at){au(at)}u.currentTarget=null,f=P}else for(v=0;v<r.length;v++){if(E=r[v],P=E.instance,W=E.currentTarget,E=E.listener,P!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=W;try{f(u)}catch(at){au(at)}u.currentTarget=null,f=P}}}}function ye(t,n){var a=n[te];a===void 0&&(a=n[te]=new Set);var r=t+"__bubble";a.has(r)||(ov(n,t,2,!1),a.add(r))}function ud(t,n,a){var r=0;n&&(r|=4),ov(a,t,r,n)}var nc="_reactListening"+Math.random().toString(36).slice(2);function cd(t){if(!t[nc]){t[nc]=!0,Ke.forEach(function(a){a!=="selectionchange"&&(yM.has(a)||ud(a,!1,t),ud(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[nc]||(n[nc]=!0,ud("selectionchange",!1,n))}}function ov(t,n,a,r){switch(Kv(n)){case 2:var u=dE;break;case 8:u=pE;break;default:u=Dd}a=u.bind(null,n,a,t),u=void 0,!vf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function fd(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var E=r.stateNode.containerInfo;if(E===u)break;if(v===4)for(v=r.return;v!==null;){var P=v.tag;if((P===3||P===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;E!==null;){if(v=Pe(E),v===null)return;if(P=v.tag,P===5||P===6||P===26||P===27){r=f=v;continue t}E=E.parentNode}}r=r.return}og(function(){var W=f,at=gf(a),gt=[];t:{var j=Pg.get(t);if(j!==void 0){var et=eu,Nt=t;switch(t){case"keypress":if($l(a)===0)break t;case"keydown":case"keyup":et=sy;break;case"focusin":Nt="focus",et=Mf;break;case"focusout":Nt="blur",et=Mf;break;case"beforeblur":case"afterblur":et=Mf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=cg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=YS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=cy;break;case Ng:case Ug:case Lg:et=KS;break;case Og:et=hy;break;case"scroll":case"scrollend":et=jS;break;case"wheel":et=py;break;case"copy":case"cut":case"paste":et=JS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=hg;break;case"submit":et=ly;break;case"toggle":case"beforetoggle":et=gy}var jt=(n&4)!==0,de=!jt&&(t==="scroll"||t==="scrollend"),Y=jt?j!==null?j+"Capture":null:j;jt=[];for(var k=W,$;k!==null;){var pt=k;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||Y===null||(pt=Co(k,Y),pt!=null&&jt.push(ll(k,pt,$))),de)break;k=k.return}0<jt.length&&(j=new et(j,Nt,null,a,at),gt.push({event:j,listeners:jt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",et&&a!==mf&&(Nt=a.relatedTarget||a.fromElement)&&(Pe(Nt)||Nt[ne]))break t;(j||et)&&(Nt=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,j?(et=a.relatedTarget||a.toElement,j=W,et=et?Pe(et):null,et!==null&&(de=c(et),jt=et.tag,et!==de||jt!==5&&jt!==27&&jt!==6)&&(et=null)):(j=null,et=W),j!==et&&(jt=cg,pt="onMouseLeave",Y="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(jt=hg,pt="onPointerLeave",Y="onPointerEnter",k="pointer"),de=j==null?Nt:_n(j),$=et==null?Nt:_n(et),Nt=new jt(pt,k+"leave",j,a,at),Nt.target=de,Nt.relatedTarget=$,pt=null,Pe(at)===W&&(jt=new jt(Y,k+"enter",et,a,at),jt.target=$,jt.relatedTarget=de,pt=jt),de=pt,jt=j&&et?G(j,et,MM):null,j!==null&&lv(gt,Nt,j,jt,!1),et!==null&&de!==null&&lv(gt,de,et,jt,!0)))}t:{if(j=W?_n(W):window,et=j.nodeName&&j.nodeName.toLowerCase(),et==="select"||et==="input"&&j.type==="file")var Ht=Sg;else if(vg(j))if(yg)Ht=Ay;else{Ht=by;var be=Ey}else et=j.nodeName,!et||et.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?W&&pf(W.elementType)&&(Ht=Sg):Ht=Ty;if(Ht&&(Ht=Ht(t,W))){xg(gt,Ht,a,at);break t}be&&be(t,j,W)}switch(be=W?_n(W):window,t){case"focusin":(vg(be)||be.contentEditable==="true")&&(ur=be,Cf=W,Io=null);break;case"focusout":Io=Cf=ur=null;break;case"mousedown":Df=!0;break;case"contextmenu":case"mouseup":case"dragend":Df=!1,Cg(gt,a,at);break;case"selectionchange":if(wy)break;case"keydown":case"keyup":Cg(gt,a,at)}var $t;if(bf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else lr?gg(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(dg&&a.locale!=="ko"&&(lr||se!=="onCompositionStart"?se==="onCompositionEnd"&&lr&&($t=lg()):(Da=at,xf="value"in Da?Da.value:Da.textContent,lr=!0)),be=ic(W,se),0<be.length&&(se=new fg(se,t,null,a,at),gt.push({event:se,listeners:be}),$t?se.data=$t:($t=_g(a),$t!==null&&(se.data=$t)))),($t=vy?xy(t,a):Sy(t,a))&&(se=ic(W,"onBeforeInput"),0<se.length&&(be=new fg("onBeforeInput","beforeinput",null,a,at),gt.push({event:be,listeners:se}),be.data=$t)),vM(gt,t,W,a,at)}rv(gt,n)})}function ll(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ic(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Co(t,a),u!=null&&r.unshift(ll(t,u,f)),u=Co(t,n),u!=null&&r.push(ll(t,u,f))),t.tag===3)return r;t=t.return}return[]}function MM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function lv(t,n,a,r,u){for(var f=n._reactName,v=[];a!==null&&a!==r;){var E=a,P=E.alternate,W=E.stateNode;if(E=E.tag,P!==null&&P===r)break;E!==5&&E!==26&&E!==27||W===null||(P=W,u?(W=Co(a,f),W!=null&&v.unshift(ll(a,W,P))):u||(W=Co(a,f),W!=null&&v.push(ll(a,W,P)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var EM=/\r\n?/g,bM=/\u0000|\uFFFD/g;function uv(t){return(typeof t=="string"?t:""+t).replace(EM,`
`).replace(bM,"")}function cv(t,n){return n=uv(n),uv(t)===n}function Ge(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||sr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&sr(t,""+r);else return;break;case"className":Kl(t,"class",r);break;case"tabIndex":Kl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Kl(t,a,r);break;case"style":sg(t,r,f);return;case"data":if(n!=="object"){Kl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ql(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",u.name,u,null),Ge(t,n,"formEncType",u.formEncType,u,null),Ge(t,n,"formMethod",u.formMethod,u,null),Ge(t,n,"formTarget",u.formTarget,u,null)):(Ge(t,n,"encType",u.encType,u,null),Ge(t,n,"method",u.method,u,null),Ge(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ql(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Fi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ql(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Zl(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Zl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=kS.get(a)||a,Zl(t,a,r);else return}Ne=!0}function hd(t,n,a,r,u,f){switch(a){case"style":sg(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")sr(t,r);else if(typeof r=="number"||typeof r=="bigint")sr(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Xt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Ne=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Zl(t,a,r)}return}Ne=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,f,v,a,null)}}u&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var E=f=v=u=null,P=null,W=null;for(r in a)if(a.hasOwnProperty(r)){var at=a[r];if(at!=null)switch(r){case"name":u=at;break;case"type":v=at;break;case"checked":P=at;break;case"defaultChecked":W=at;break;case"value":f=at;break;case"defaultValue":E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:Ge(t,n,r,at,a,null)}}eg(t,f,E,P,W,v,u,!1);return;case"select":ye("invalid",t),r=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":v=E;break;case"multiple":r=E;default:Ge(t,n,u,E,a,null)}n=f,a=v,t.multiple=!!r,n!=null?ar(t,!!r,n,!1):a!=null&&ar(t,!!r,a,!0);return;case"textarea":ye("invalid",t),f=u=r=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":r=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ge(t,n,v,E,a,null)}ig(t,r,u,f);return;case"option":for(P in a)a.hasOwnProperty(P)&&(r=a[P],r!=null)&&(P==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ge(t,n,P,r,a,null));return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<ol.length;r++)ye(ol[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(r=a[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,W,r,a,null)}return;default:if(pf(n)){for(at in a)a.hasOwnProperty(at)&&(r=a[at],r!==void 0&&hd(t,n,at,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Ge(t,n,E,r,a,null))}var TM={};function AM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,E=null,P=null,W=null,at=null;for(et in a){var gt=a[et];if(a.hasOwnProperty(et)&&gt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":P=gt;default:r.hasOwnProperty(et)||Ge(t,n,et,null,r,gt)}}for(var j in r){var et=r[j];if(gt=a[j],r.hasOwnProperty(j)&&(et!=null||gt!=null))switch(j){case"type":et!==gt&&(Ne=!0),f=et;break;case"name":et!==gt&&(Ne=!0),u=et;break;case"checked":et!==gt&&(Ne=!0),W=et;break;case"defaultChecked":et!==gt&&(Ne=!0),at=et;break;case"value":et!==gt&&(Ne=!0),v=et;break;case"defaultValue":et!==gt&&(Ne=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:et!==gt&&Ge(t,n,j,et,r,gt)}}hf(t,v,E,P,W,at,f,u);return;case"select":et=v=E=j=null;for(f in a)if(P=a[f],a.hasOwnProperty(f)&&P!=null)switch(f){case"value":break;case"multiple":et=P;default:r.hasOwnProperty(f)||Ge(t,n,f,null,r,P)}for(u in r)if(f=r[u],P=a[u],r.hasOwnProperty(u)&&(f!=null||P!=null))switch(u){case"value":f!==P&&(Ne=!0),j=f;break;case"defaultValue":f!==P&&(Ne=!0),E=f;break;case"multiple":f!==P&&(Ne=!0),v=f;default:f!==P&&Ge(t,n,u,f,r,P)}n=E,a=v,r=et,j!=null?ar(t,!!a,j,!1):!!r!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":et=j=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ge(t,n,E,null,r,u)}for(v in r)if(u=r[v],f=a[v],r.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Ne=!0),j=u;break;case"defaultValue":u!==f&&(Ne=!0),et=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ge(t,n,v,u,r,f)}ng(t,j,et);return;case"option":for(var Nt in a)j=a[Nt],a.hasOwnProperty(Nt)&&j!=null&&!r.hasOwnProperty(Nt)&&(Nt==="selected"?t.selected=!1:Ge(t,n,Nt,null,r,j));for(P in r)j=r[P],et=a[P],r.hasOwnProperty(P)&&j!==et&&(j!=null||et!=null)&&(P==="selected"?(j!==et&&(Ne=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol"):Ge(t,n,P,j,r,et));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)j=a[jt],a.hasOwnProperty(jt)&&j!=null&&!r.hasOwnProperty(jt)&&Ge(t,n,jt,null,r,j);for(W in r)if(j=r[W],et=a[W],r.hasOwnProperty(W)&&j!==et&&(j!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Ge(t,n,W,j,r,et)}return;default:if(pf(n)){for(var de in a)j=a[de],a.hasOwnProperty(de)&&j!==void 0&&!r.hasOwnProperty(de)&&hd(t,n,de,void 0,r,j);for(at in r)j=r[at],et=a[at],!r.hasOwnProperty(at)||j===et||j===void 0&&et===void 0||hd(t,n,at,j,r,et);return}}for(var Y in a)j=a[Y],a.hasOwnProperty(Y)&&j!=null&&!r.hasOwnProperty(Y)&&Ge(t,n,Y,null,r,j);for(gt in r)j=r[gt],et=a[gt],!r.hasOwnProperty(gt)||j===et||j==null&&et==null||Ge(t,n,gt,j,r,et)}function fv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function RM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,v=u.initiatorType,E=u.duration;if(f&&E&&fv(v)){for(v=0,E=u.responseEnd,r+=1;r<a.length;r++){var P=a[r],W=P.startTime;if(W>E)break;var at=P.transferSize,gt=P.initiatorType;at&&fv(gt)&&(P=P.responseEnd,v+=at*(P<E?1:(E-W)/(P-W)))}if(--r,n+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var dd=null,pd=null;function ul(t){return t.nodeType===9?t:t.ownerDocument}function hv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function dv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function pv(t,n,a,r){return a=ul(a).createElement(t),a[Ct]=r,a[Xt]=n,Un(a,t,n),De(a),a}function md(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var gd=null;function wM(){var t=window.event;return t&&t.type==="popstate"?t===gd?!1:(gd=t,!0):(gd=null,!1)}var _d=typeof setTimeout=="function"?setTimeout:void 0,CM=typeof clearTimeout=="function"?clearTimeout:void 0,mv=typeof Promise=="function"?Promise:void 0,gv=typeof requestAnimationFrame=="function"?requestAnimationFrame:_d,DM=typeof queueMicrotask=="function"?queueMicrotask:typeof mv<"u"?function(t){return mv.resolve(null).then(t).catch(NM)}:_d;function NM(t){setTimeout(function(){throw t})}function Ka(t){return t==="head"}function _v(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Vr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Td(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Td(a);for(var f=a.firstChild;f;){var v=f.nextSibling,E=f.nodeName;f[Oe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&Td(t.ownerDocument.body);a=u}while(a);Vr(n)}function vv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function xv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Sv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function UM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function vd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return UM(n,a,t)}function LM(t){return t.documentElement.clientHeight}function OM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function PM(t,n,a,r,u,f,v,E,P){var W=n.nodeType===9?n:n.ownerDocument;try{var at=W.startViewTransition({update:function(){var j=W.defaultView,et=j.navigation&&j.navigation.transition,Nt=W.fonts.status;r();var jt=[];if(Nt==="loaded"&&(LM(W),W.fonts.status==="loading"&&jt.push(W.fonts.ready)),Nt=jt.length,t!==null)for(var de=t.suspenseyImages,Y=0,k=0;k<de.length;k++){var $=de[k];if(!$.complete){var pt=$.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<j.innerHeight&&pt.left<j.innerWidth){if(Y+=Gv($),Y>rc){jt.length=Nt;break}$=new Promise(OM.bind($)),jt.push($)}}}if(0<jt.length)return j=Promise.race([Promise.all(jt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(u,u),(et?Promise.allSettled([et.finished,j]):j).then(f,f);if(u(),et)return et.finished.then(f,f);f()},types:a});W.__reactViewTransition=at;var gt=[];return at.ready.then(function(){for(var j=W.documentElement.getAnimations({subtree:!0}),et=0;et<j.length;et++){var Nt=j[et],jt=Nt.effect,de=jt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){gt.push(Nt),Nt=jt.getKeyframes();for(var Y=de=void 0,k=!0,$=0;$<Nt.length;$++){var pt=Nt[$],Ht=pt.width;if(de===void 0)de=Ht;else if(de!==Ht){k=!1;break}if(Ht=pt.height,Y===void 0)Y=Ht;else if(Y!==Ht){k=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}k&&de!==void 0&&Y!==void 0&&(jt.setKeyframes(Nt),k=getComputedStyle(jt.target,jt.pseudoElement),k.width!==de||k.height!==Y)&&(k=Nt[0],k.width=de,k.height=Y,k=Nt[Nt.length-1],k.width=de,k.height=Y,jt.setKeyframes(Nt))}}v()},function(j){W.__reactViewTransition===at&&(W.__reactViewTransition=null);try{typeof j=="object"&&j!==null&&j.name==="InvalidStateError"&&(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null),j!==null&&P(j)}finally{r(),u(),v()}}),at.finished.finally(function(){for(var j=0;j<gt.length;j++)gt[j].cancel();W.__reactViewTransition===at&&(W.__reactViewTransition=null),E()}),at}catch{return r(),u(),v(),null}}function Fs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Fs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function yv(t){return{name:t,group:new Fs("group",t),imagePair:new Fs("image-pair",t),old:new Fs("old",t),new:new Fs("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Ev(f,t,n,a)===-1){var v=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(P){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(u=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=zr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),g(this._fragmentFiber.child,!1,zM,t,E,r)}this._eventListeners=f}};function zM(t,n,a,r){return y(t).addEventListener(n,a,r),!1}oi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Ev(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=zr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,IM,t,a,u),r.splice(n,1),f!==null&&f()}};function IM(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Mv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ev(t,n,a,r){if(t.length===0)return-1;r=Mv(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Mv(f.optionsOrUseCapture)===r)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,zr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,zr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,bv,t,void 0,void 0)};function bv(t,n){return t.tag===6?!1:(t=y(t),ZM(t,n))}oi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,xd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!bv(n[a],t);a--);};function xd(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=ul(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,BM,t,void 0,void 0))};function BM(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,FM,t,void 0,void 0)};function FM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,HM,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var r=Di[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Di[n++]=r}Di.length=n}};function HM(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Di=[],Sd=!1;function GM(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),Sd||(Sd=!0,KM(function(){Sd=!1;var r=Di;Di=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,VM,t,void 0,void 0),t};function VM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,xd,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),P=v&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||P||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||kM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function kM(t,n,a,r,u){var f=Pe(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=G(a,f,V),n===null?n=!1:(g(n,!0,O,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=G(r,f,V),n===null?n=!1:(g(n,!0,N,f,r),f=S,L=S=null,n=f!==null)),n):!1}function Tv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,xd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),Tv(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=y(u),Tv(u,a)):y(u).scrollIntoView(t),r+=a?-1:1}};function XM(t,n){return t=y(t),Av(t,n),!1}function Av(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Rv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,E=0;E<Di.length;E++){var P=Di[E];(P.fragmentInstance!==n||P.observer!==f||P.instance!==t)&&(Di[v++]=P)}Di.length=v,f.observe(t)}),Av(t,n))}function jM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?GM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function yd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":yd(a),ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function qM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Oe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function YM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function wv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function Md(t){return t.data==="$?"||t.data==="$~"}function Ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function WM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var bd=null;function Cv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Dv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function ZM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function KM(t){gv(function(){gv(function(n){return t(n)})})}function Nv(t,n,a){switch(n=ul(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Uv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ge(t,n,r,null,TM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ee(t)}function Td(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ee(t)}var Ei=new Map,Lv=new Set;function cl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=qt.d;qt.d={f:QM,r:JM,D:$M,C:tE,L:eE,m:nE,X:aE,S:iE,M:sE};function QM(){var t=ga.f(),n=Qu();return t||n}function JM(t){var n=ge(t);n!==null&&n.tag===5&&n.type==="form"?P0(n):ga.r(t)}var Ir=typeof document>"u"?null:document;function Ov(t,n,a){var r=Ir;if(r&&typeof n=="string"&&n){var u=mi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Lv.has(u)||(Lv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Un(n,"link",t),De(n),r.head.appendChild(n)))}}function $M(t){ga.D(t),Ov("dns-prefetch",t,null)}function tE(t,n){ga.C(t,n),Ov("preconnect",t,n)}function eE(t,n,a){ga.L(t,n,a);var r=Ir;if(r&&t&&n){var u='link[rel="preload"][as="'+mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+mi(a.imageSizes)+'"]')):u+='[href="'+mi(t)+'"]';var f=u;switch(n){case"style":f=Br(t);break;case"script":f=Fr(t)}if(!(Ei.has(f)||(t=I({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ei.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(fl(f))||n==="script"&&r.querySelector(hl(f))))){var v=r.createElement("link");Un(v,"link",t),n==="style"&&(v[Ce]=!0,v.onload=v.onerror=function(){Ca(v)}),De(v),r.head.appendChild(v)}}}function nE(t,n){ga.m(t,n);var a=Ir;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+mi(r)+'"][href="'+mi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Fr(t)}if(!Ei.has(f)&&(t=I({rel:"modulepreload",href:t},n),Ei.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(hl(f)))return}r=a.createElement("link"),Un(r,"link",t),De(r),a.head.appendChild(r)}}}function iE(t,n,a){ga.S(t,n,a);var r=Ir;if(r&&t){var u=$n(r).hoistableStyles,f=Br(t);n=n||"default";var v=u.get(f);if(!v){var E={loading:0,preload:null};if(v=r.querySelector(fl(f)))E.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ei.get(f))&&Ad(t,a);var P=v=r.createElement("link");De(P),Un(P,"link",t),P._p=new Promise(function(W,at){P.onload=W,P.onerror=at}),P.addEventListener("load",function(){E.loading|=1}),P.addEventListener("error",function(){E.loading|=2}),E.loading|=4,ac(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:E},u.set(f,v)}}}function aE(t,n){ga.X(t,n);var a=Ir;if(a&&t){var r=$n(a).hoistableScripts,u=Fr(t),f=r.get(u);f||(f=a.querySelector(hl(u)),f||(t=I({src:t,async:!0},n),(n=Ei.get(u))&&Rd(t,n),f=a.createElement("script"),De(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function sE(t,n){ga.M(t,n);var a=Ir;if(a&&t){var r=$n(a).hoistableScripts,u=Fr(t),f=r.get(u);f||(f=a.querySelector(hl(u)),f||(t=I({src:t,async:!0,type:"module"},n),(n=Ei.get(u))&&Rd(t,n),f=a.createElement("script"),De(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Pv(t,n,a,r){var u=(u=Ye.current)?cl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=$n(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var f=$n(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(fl(t)))?f._p||(v.instance=f,v.state.loading=5):(f=Ei.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ei.set(t,f)),rE(u,t,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=$n(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Br(t){return'href="'+mi(t)+'"'}function fl(t){return'link[rel="stylesheet"]['+t+"]"}function zv(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function rE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ce]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ce]=!0,n.onload=n.onerror=Ca.bind(null,n),Un(n,"link",a),De(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Fr(t){return'[src="'+mi(t)+'"]'}function hl(t){return"script[async]"+t}function Iv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+mi(a.href)+'"]');if(r)return n.instance=r,De(r),r;var u=I({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),De(r),Un(r,"style",u),ac(r,a.precedence,t),n.instance=r;case"stylesheet":u=Br(a.href);var f=t.querySelector(fl(u));if(f)return n.state.loading|=4,n.instance=f,De(f),f;r=zv(a),(u=Ei.get(u))&&Ad(r,u),f=(t.ownerDocument||t).createElement("link"),De(f);var v=f;return v._p=new Promise(function(E,P){v.onload=E,v.onerror=P}),Un(f,"link",r),n.state.loading|=4,ac(f,a.precedence,t),n.instance=f;case"script":return f=Fr(a.src),(u=t.querySelector(hl(f)))?(n.instance=u,De(u),u):(r=a,(u=Ei.get(f))&&(r=I({},a),Rd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),De(u),Un(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,ac(r,a.precedence,t));return n.instance}function ac(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,v=0;v<r.length;v++){var E=r[v];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Rd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var sc=null;function Bv(t,n,a){if(sc===null){var r=new Map,u=sc=new Map;u.set(a,r)}else u=sc,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Oe]||f[Ct]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var E=r.get(v);E?E.push(f):r.set(v,[f])}}return r}function wd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function oE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Fv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Hv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Gv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Vv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Gv(n),t.suspenseyImages.push(n)),t=cE.bind(t),n.decode().then(t,t))}function lE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Br(r.href),f=n.querySelector(fl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=dl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,De(f);return}f=n.ownerDocument||n,r=zv(r),(u=Ei.get(u))&&Ad(r,u),f=f.createElement("link"),De(f);var v=f;v._p=new Promise(function(E,P){v.onload=E,v.onerror=P}),Un(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=dl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var rc=0;function uE(t,n){return t.stylesheets&&t.count===0&&lc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&lc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&rc===0&&(rc=62500*RM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&lc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>rc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function kv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)lc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function dl(){this.count--,kv(this)}function cE(){this.imgCount--,kv(this)}var oc=null;function lc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,oc=new Map,n.forEach(fE,t),oc=null,dl.call(t))}function fE(t,n){if(!(n.state.loading&4)){var a=oc.get(t);if(a)var r=a.get(null);else{a=new Map,oc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,u),a.set(v,u),this.count++,r=dl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:ft,Provider:null,Consumer:null,_currentValue:F,_currentValue2:F,_threadCount:0};function hE(t,n,a,r,u,f,v,E,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=wo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wo(0),this.hiddenUpdates=wo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function Xv(t,n,a,r,u,f,v,E,P,W,at,gt){return t=new hE(t,n,a,v,P,W,at,gt,E),n=1,f===!0&&(n|=24),f=Yn(3,null,null,n),t.current=f,f.stateNode=t,n=kf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Yf(f),t}function jv(t){return t?(t=hr,t):hr}function qv(t,n,a,r,u,f){u=jv(u),r.context===null?r.context=u:r.pendingContext=u,r=Ba(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Fa(t,r,n),a!==null&&(Qn(a,t,n),Xo(a,t,n))}function Yv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Cd(t,n){Yv(t,n),(t=t.alternate)&&Yv(t,n)}function Wv(t){if(t.tag===13||t.tag===31){var n=Ms(t,67108864);n!==null&&Qn(n,t,67108864),Cd(t,67108864)}}function Zv(t){if(t.tag===13||t.tag===31){var n=ri();n=lt(n);var a=Ms(t,n);a!==null&&Qn(a,t,n),Cd(t,n)}}var Gr=!0;function dE(t,n,a,r){var u=Et.T;Et.T=null;var f=qt.p;try{qt.p=2,Dd(t,n,a,r)}finally{qt.p=f,Et.T=u}}function pE(t,n,a,r){var u=Et.T;Et.T=null;var f=qt.p;try{qt.p=8,Dd(t,n,a,r)}finally{qt.p=f,Et.T=u}}function Dd(t,n,a,r){if(Gr){var u=Nd(r);if(u===null)fd(t,n,r,uc,a),Qv(t,r);else if(gE(u,t,n,a,r))r.stopPropagation();else if(Qv(t,r),n&4&&-1<mE.indexOf(t)){for(;u!==null;){var f=ge(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=pi(f.pendingLanes);if(v!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var P=1<<31-On(v);E.entanglements[1]|=P,v&=~P}Zi(f),(ze&6)===0&&(Wu=X()+500,rl(0))}}break;case 31:case 13:E=Ms(f,2),E!==null&&Qn(E,f,2),Qu(),Cd(f,2)}if(f=Nd(r),f===null&&fd(t,n,r,uc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else fd(t,n,r,null,a)}}function Nd(t){return t=gf(t),Ud(t)}var uc=null;function Ud(t){if(uc=null,t=Pe(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return uc=t,null}function Kv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case Dt:return 2;case Vt:return 8;case yt:case _t:return 32;case Yt:return 268435456;default:return 32}default:return 32}}var Ld=!1,Qa=null,Ja=null,$a=null,pl=new Map,ml=new Map,ts=[],mE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qv(t,n){switch(t){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":pl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ml.delete(n.pointerId)}}function gl(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ge(n),n!==null&&Wv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function gE(t,n,a,r,u){switch(n){case"focusin":return Qa=gl(Qa,t,n,a,r,u),!0;case"dragenter":return Ja=gl(Ja,t,n,a,r,u),!0;case"mouseover":return $a=gl($a,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return pl.set(f,gl(pl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,ml.set(f,gl(ml.get(f)||null,t,n,a,r,u)),!0}return!1}function Jv(t){var n=Pe(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,zt(t.priority,function(){Zv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,zt(t.priority,function(){Zv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function cc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Nd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);mf=r,a.target.dispatchEvent(r),mf=null}else return n=ge(a),n!==null&&Wv(n),t.blockedOn=a,!1;n.shift()}return!0}function $v(t,n,a){cc(t)&&a.delete(n)}function _E(){Ld=!1,Qa!==null&&cc(Qa)&&(Qa=null),Ja!==null&&cc(Ja)&&(Ja=null),$a!==null&&cc($a)&&($a=null),pl.forEach($v),ml.forEach($v)}function fc(t,n){t.blockedOn===n&&(t.blockedOn=null,Ld||(Ld=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,_E)))}var hc=null;function tx(t){hc!==t&&(hc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){hc===t&&(hc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Ud(r||a)===null)continue;break}var f=ge(a);f!==null&&(t.splice(n,3),n-=3,ph(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Vr(t){function n(P){return fc(P,t)}Qa!==null&&fc(Qa,t),Ja!==null&&fc(Ja,t),$a!==null&&fc($a,t),pl.forEach(n),ml.forEach(n);for(var a=0;a<ts.length;a++){var r=ts[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ts.length&&(a=ts[0],a.blockedOn===null);)Jv(a),a.blockedOn===null&&ts.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],v=u[Xt]||null;if(typeof f=="function")v||tx(a);else if(v){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Xt]||null)E=v.formAction;else if(Ud(u)!==null)continue}else E=v.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),tx(a)}}}function ex(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Od(t){this._internalRoot=t}dc.prototype.render=Od.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ri();qv(a,r,t,n,null,null)},dc.prototype.unmount=Od.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;qv(t.current,2,null,t,null,null),Qu(),n[ne]=null}};function dc(t){this._internalRoot=t}dc.prototype.unstable_scheduleHydration=function(t){if(t){var n=bt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ts.length&&n!==0&&n<ts[a].priority;a++);ts.splice(a,0,t),a===0&&Jv(t)}};var nx=e.version;if(nx!=="19.3.1")throw Error(s(527,nx,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var vE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pc.isDisabled&&pc.supportsFiber)try{Me=pc.inject(vE),nn=pc}catch{}}return vl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=j0,f=q0,v=Y0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Xv(t,1,!1,null,null,a,r,null,u,f,v,ex),t[ne]=n.current,cd(t),new Od(n)},vl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=j0,v=q0,E=Y0,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=Xv(t,1,!0,n,a??null,r,u,P,f,v,E,ex),n.context=jv(null),a=n.current,r=ri(),r=lt(r),u=Ba(r),u.callback=null,Fa(a,u,r),a=r,n.current.lanes=a,xs(n,a),Zi(n),t[ne]=n.current,cd(t),new dc(n)},vl.version="19.3.1",vl}var hx;function wE(){if(hx)return zd.exports;hx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),zd.exports=RE(),zd.exports}var CE=wE(),Qt=Rm();const Rn=`// Bauble Playground: parametric Christmas baubles and their spinning hanger caps.
//
// One OpenSCAD file for MakerWorld's customizer, made from the Onshape document
// "Bauble Playground": each preset is one of its tabs, read from that tab's variables,
// cross-section sketch and graph sketches.
//
// How it is built: the bauble's star-shaped cross-section is computed at stations
// along its length from graphs (Bezier control points) of its outer and inner radii,
// its twist and, for some presets, its lobe width, and the stations' rings are joined
// into one polyhedron with the neck and its bead and the ball tip. The mirror twin, which
// gives the criss-cross lattice, is that polyhedron mirrored, unioned with it as one part.
//
// Printing:
//  - Bauble (plate 1): spiral vase mode. Tip down, neck up; the neck's top stays open
//    as vase mode prints no top, and the cap fits over it. Expected slicer settings:
//    spiral vase on, 1 wall, 3 bottom layers, 0 top layers, 0% infill, 0.2 mm layers,
//    a 5 mm brim (the ball tip is all that touches the bed).
//  - Cap and hanger (plate 2): printed normally, 0.2 mm layers, 3 walls, 20% infill,
//    no supports. Drop the hanger into the cap, its post out through the hole in the
//    floor, then snap the cap over the bauble's neck (the two slots let its wall flex
//    over the neck's bead): the bauble and cap turn on the hanger's disc.

/* [Bauble] */
// Which design to start from (his Onshape tabs)
preset = "Bulb 1"; // [Bulb 1, Bulb 2, Bulb 3, Bullet 1, Bullet 2, Bullet 3, Drop 1, Drop 2, Drop 3, Potion 1, Potion 2, Potion 3, Inside Out 1, Inside Out 2, Inside Out 2 Copy 1, Inside Out 3, Outside In 1, Outside In 2, Outside In 3, Orbital 1, Orbital 1 Copy 1, Orbital 2, Orbital 3]
// Number of lobes around the bauble; 0 keeps the preset's
lobes = 0; // [0:1:16]
// Twist along the length, in percent of the preset's
twist = 100; // [-200:5:200]
// Girth: the radius graphs' inner control points scaled, in percent (the neck and tip stay)
girth = 100; // [60:1:120]
// Body length from the neck to the ball tip (mm)
body_length = 75; // [50:1:100]
// The mirror twin that makes the criss-cross lattice
mirror_twin = "preset"; // [preset, on, off]

/* [Cap] */
// Gap between the cap's wall and the bauble's neck (mm)
fit_clearance = 0.1; // [0:0.05:0.4]

/* [Quality] */
// Rings along the body
rings = 120; // [40:10:300]

/* [Hidden] */
// Graphs replacing the preset's, as [name, segments] pairs: the twist graph ["o", ...] or any other it has
curves = [];
// The silhouette from neck to tip, as Bezier segments of [x, radius] points over the radius graphs' x (0 to 75),
// every radius graph scaled to it; [] keeps the preset's
profile = [];
// Neck: a 5 mm radius cylinder 3 mm long with a 0.875 mm radius bead the cap snaps over
neck_radius = 5;
neck_length = 3;
bead_radius = 0.875;
bead_inset = 0.5; // the bead's centre below the neck's surface
// Ball tip radius, the radius graphs' value at the tip
tip_radius = 2.5;
// Samples along each graph segment, and per flank arc, notch and plateau of a section
graph_samples = 24;
flank_samples = 6;
notch_samples = 6;
plateau_step = 2.5; // degrees
neck_rings = 12;
tip_rings = 8;
// Cap, printed open end up: a floor with the hanger's post hole, a pocket the hanger's disc
// turns in, and a wall over the neck with a groove the bead snaps into and two slots that
// let it flex
cap_radius = 6.6;
cap_floor = 1;
post_hole_radius = 2;
pocket_radius = 3.5;
pocket_top = 2.5;
groove_radius = 1;
groove_at = 1.75; // the groove's centre above the pocket's top
slot_width = 3;
// Hanger: a disc, a post through the cap's floor and a ball with a cross hole for the string
disc_radius = 3;
disc_thickness = 1;
post_radius = 1;
ball_radius = 1.75;
ball_at = 5;
string_hole = 1.5;
hanger_offset = 15; // the hanger's place on plate 2, beside the cap
// Facets of the cap's and hanger's circles, set in their modules: a $fn at the top of the file
// does not reach a module called from a file that uses this one, as MakerWorld's plates are
round_facets = 96;

presets = [
  ["Bulb 1", 8, true, -1.5,
    [["plateau", "rO", 0, 2.5], ["plateau", "rI", 17.5, 22.5]],
    [["o", [[[0, 0], [20, 0], [55, 360], [75, 360]]]],
     ["rO", [[[0, 5], [11.4869, 5], [11.4869, 25], [37.5, 25]], [[37.5, 25], [63.5131, 25], [63.5131, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [13.6408, 5], [13.6408, 22.5], [37.5, 22.5]], [[37.5, 22.5], [61.3813, 22.5], [61.3813, 2.5], [75, 2.5]]]]]],
  ["Bulb 2", 12, false, -1.5,
    [["plateau", "rO", 0, 7.5], ["plateau", "rI", 15, 15]],
    [["o", [[[0, 0], [10.0774, 0], [10.0774, 45], [18.1127, 45]], [[18.1127, 45], [26.1481, 45], [37.5, 0]], [[37.5, 0], [48.8519, -45], [56.8873, -45]], [[56.8873, -45], [64.9226, -45], [64.9226, 0], [75, 0]]]],
     ["rO", [[[0, 5], [11.4869, 5], [11.4869, 25], [37.5, 25]], [[37.5, 25], [63.5131, 25], [63.5131, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [13.6408, 5], [13.6408, 21.5], [37.5, 21.5]], [[37.5, 21.5], [61.3813, 21.5], [61.3813, 2.5], [75, 2.5]]]]]],
  ["Bulb 3", 8, false, -1.5,
    [["notch", "rO", 7.5], ["plateau", "rI", 15, 22.5]],
    [["o", [[[0, 0], [75, 180]]]],
     ["rO", [[[0, 5], [11.4869, 5], [11.4869, 25], [37.5, 25]], [[37.5, 25], [63.5131, 25], [63.5131, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [13.6408, 5], [13.6408, 24], [37.5, 24]], [[37.5, 24], [61.3813, 24], [61.3813, 2.5], [75, 2.5]]]]]],
  ["Bullet 1", 6, true, -1.5,
    [["plateau", "rO", 0, "aO"], ["plateau", "rI", 22.5, 30]],
    [["o", [[[0, 0], [7.25, -15], [12.5, -15]], [[12.5, -15], [22.5, -15], [22.5, 60], [37.5, 60]], [[37.5, 60], [52.5, 60], [52.5, -15], [62.5, -15]], [[62.5, -15], [67.75, -15], [75, 0]]]],
     ["rO", [[[0, 5], [12.5, 5], [12.5, 20], [37.5, 20]], [[37.5, 20], [62.5, 20], [62.5, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [16.25, 5], [16.25, 15], [32.5, 15]], [[32.5, 15], [37.5, 15]], [[37.5, 15], [42.5, 15]], [[42.5, 15], [58.75, 15], [58.75, 2.5], [75, 2.5]]]],
     ["aO", [[[0, 0], [12.7885, 15], [32.5, 15]], [[32.5, 15], [37.5, 15]], [[37.5, 15], [42.5, 15]], [[42.5, 15], [62.2115, 15], [75, 0]]]]]],
  ["Bullet 2", 8, true, -1.5,
    [["plateau", "rO", 0, "aO"], ["plateau", "rI", 22.5, 22.5]],
    [["o", [[[0, 0], [9.375, 0], [9.375, 22.5], [18.75, 22.5]], [[18.75, 22.5], [28.125, 22.5], [28.125, -22.5], [37.5, -22.5]], [[37.5, -22.5], [46.875, -22.5], [46.875, 22.5], [56.25, 22.5]], [[56.25, 22.5], [65.625, 22.5], [65.625, 0], [75, 0]]]],
     ["rO", [[[0, 5], [12.5, 5], [12.5, 20], [37.5, 20]], [[37.5, 20], [62.5, 20], [62.5, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [16.25, 5], [16.25, 15], [32.5, 15]], [[32.5, 15], [37.5, 15]], [[37.5, 15], [42.5, 15]], [[42.5, 15], [58.75, 15], [58.75, 2.5], [75, 2.5]]]],
     ["aO", [[[0, 44.95], [6.6614, 0], [37.5, 0]], [[37.5, 0], [68.3386, 0], [75, 44.95]]]]]],
  ["Bullet 3", 6, true, -1.5,
    [["plateau", "rO", 0, "aO"], ["plateau", "rI", 22.5, 30]],
    [["o", [[[0, 0], [9.375, 0], [9.375, -30], [18.75, -30]], [[18.75, -30], [27.8925, -30], [37.5, 0]], [[37.5, 0], [47.1075, 30], [56.25, 30]], [[56.25, 30], [65.625, 30], [65.625, 0], [75, 0]]]],
     ["rO", [[[0, 5], [12.5, 5], [12.5, 20], [37.5, 20]], [[37.5, 20], [62.5, 20], [62.5, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [16.25, 5], [16.25, 15], [32.5, 15]], [[32.5, 15], [37.5, 15]], [[37.5, 15], [42.5, 15]], [[42.5, 15], [58.75, 15], [58.75, 2.5], [75, 2.5]]]],
     ["aO", [[[0, 0], [12.5, 15], [32.5, 15]], [[32.5, 15], [37.5, 15]], [[37.5, 15], [42.5, 15]], [[42.5, 15], [62.5, 15], [75, 0]]]]]],
  ["Drop 1", 4, true, -1.5,
    [["plateau", "rO", 0, "aO"], ["plateau", "rI", 22.5, 45]],
    [["o", [[[0, 0], [13.8422, 0], [61.1578, 180], [75, 180]]]],
     ["rO", [[[0, 5], [35, 5], [35, 25], [48.75, 25]], [[48.75, 25], [62.5, 25], [62.5, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [37.2154, 5], [37.2154, 10], [48.75, 10]], [[48.75, 10], [61.3813, 10], [61.3813, 2.5], [75, 2.5]]]],
     ["aO", [[[0, 5], [75, 5]]]]]],
  ["Drop 2", 12, false, -1.5,
    [["plateau", "rO", 0, 0], ["plateau", "rI", 15, 15]],
    [["o", [[[0, 0], [75, 180]]]],
     ["rO", [[[0, 5], [35, 5], [35, 25], [48.75, 25]], [[48.75, 25], [62.5, 25], [62.5, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [36.803, 5], [36.803, 23], [48.75, 23]], [[48.75, 23], [60.697, 23], [60.697, 2.5], [75, 2.5]]]]]],
  ["Drop 3", 12, false, -1.5,
    [["plateau", "rO", 0, 7.5], ["plateau", "rI", 15, 15]],
    [["o", [[[0, 0], [75, 360]]]],
     ["rO", [[[0, 5], [35, 5], [35, 25], [48.75, 25]], [[48.75, 25], [62.5, 25], [62.5, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [37.2154, 5], [37.2154, 15], [48.75, 15]], [[48.75, 15], [61.3813, 15], [61.3813, 2.5], [75, 2.5]]]]]],
  ["Potion 1", 8, false, -1.5,
    [["plateau", "rO", 0, 0], ["plateau", "rI", 15, 22.5]],
    [["o", [[[0, 0], [75, 360]]]],
     ["rO", [[[0, 5], [11.4317, 5], [11.4317, 25], [26.25, 25]], [[26.25, 25], [45.2982, 25], [45.2982, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [12.7328, 5], [12.7328, 20], [26.25, 20]], [[26.25, 20], [43.8587, 20], [43.8587, 2.5], [75, 2.5]]]]]],
  ["Potion 2", 6, true, -1.5,
    [["plateau", "rO", 0, 3.75], ["plateau", "rI", 15, 30]],
    [["o", [[[0, 0], [4.1728, 0], [6.3105, 90], [26.25, 90]], [[26.25, 90], [46.1895, 90], [60.6289, -90], [75, -90]]]],
     ["rO", [[[0, 5], [11.4317, 5], [11.4317, 25], [26.25, 25]], [[26.25, 25], [45.2982, 25], [45.2982, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [12.7328, 5], [12.7328, 22], [26.25, 22]], [[26.25, 22], [43.8587, 22], [43.8587, 2.5], [75, 2.5]]]]]],
  ["Potion 3", 8, false, -1.5,
    [["plateau", "rO", 0, 7.5], ["plateau", "rI", 22.5, 22.5]],
    [["o", [[[0, 0], [37.5, 0], [37.5, 180], [75, 180]]]],
     ["rO", [[[0, 5], [11.4317, 5], [11.4317, 25], [26.25, 25]], [[26.25, 25], [45.2982, 25], [45.2982, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [12.7328, 5], [12.7328, 24], [26.25, 24]], [[26.25, 24], [43.8587, 24], [43.8587, 2.5], [75, 2.5]]]]]],
  ["Inside Out 1", 12, false, -1,
    [["plateau", "rI", 0, 0], ["plateau", "rO", 15, 15]],
    [["o", [[[0, 0], [12.3196, 0], [25.1804, 90], [37.5, 90]], [[37.5, 90], [49.8196, 90], [62.6804, 180], [75, 180]]]],
     ["rO", [[[0, 5], [8.6019, 5], [12.1803, 25], [22.5, 25]], [[22.5, 25], [35.1063, 25], [33.6772, 15], [37.5, 15]], [[37.5, 15], [41.3228, 15], [43.3236, 20], [52.5, 20]], [[52.5, 20], [62.0736, 20], [63.1375, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [11.8625, 5], [12.9264, 20], [22.5, 20]], [[22.5, 20], [31.6764, 20], [33.6772, 15], [37.5, 15]], [[37.5, 15], [41.3228, 15], [39.8937, 25], [52.5, 25]], [[52.5, 25], [62.8197, 25], [66.3981, 2.5], [75, 2.5]]]]]],
  ["Inside Out 2", 8, false, -1,
    [["plateau", "rO", 0, 7.5], ["plateau", "rI", 15, 22.5]],
    [["o", [[[0, 0], [8.7097, 0], [66.2903, 450], [75, 450]]]],
     ["rO", [[[0, 5], [12.0774, 5], [12.0774, 20], [18.75, 20]], [[18.75, 20], [23.3428, 20], [26.7807, 7.5097], [37.5, 7.5097]], [[37.5, 7.5097], [48.2193, 7.5097], [51.6572, 20], [56.25, 20]], [[56.25, 20], [62.9226, 20], [62.9226, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [29.2075, 5], [29.2075, 25], [37.5, 25]], [[37.5, 25], [45.7925, 25], [45.7925, 2.5], [75, 2.5]]]]]],
  ["Inside Out 2 Copy 1", 6, false, -1,
    [["plateau", "r0", 0, 5], ["plateau", "r1", 10, 20], ["plateau", "r2", 25, 30]],
    [["o", [[[0, 0], [8.7097, 0], [66.2903, 540], [75, 540]]]],
     ["r0", [[[0, 5], [4.5208, 5], [7.9768, 17.5], [18.75, 17.5]], [[18.75, 17.5], [27.1531, 17.5], [31.6427, 25], [37.5, 25]], [[37.5, 25], [43.3573, 25], [47.8469, 17.5], [56.25, 17.5]], [[56.25, 17.5], [67.0232, 17.5], [70.4792, 2.5], [75, 2.5]]]],
     ["r1", [[[0, 5], [12.5898, 5], [18.75, 12.5]], [[18.75, 12.5], [22.8568, 17.5], [37.5, 17.5]], [[37.5, 17.5], [52.1432, 17.5], [56.25, 11.5]], [[56.25, 11.5], [62.4102, 2.5], [75, 2.5]]]],
     ["r2", [[[0, 5], [14.4354, 5], [11.8874, 16.4716], [18.75, 20]], [[18.75, 20], [26.0405, 23.7484], [27.0531, 20], [37.5, 20]], [[37.5, 20], [47.9469, 20], [48.9595, 23.7484], [56.25, 20]], [[56.25, 20], [63.1126, 16.4716], [60.5646, 2.5], [75, 2.5]]]]]],
  ["Inside Out 3", 8, false, -1,
    [["plateau", "rO", 0, 7.5], ["plateau", "rI", 15, 22.5]],
    [["o", [[[0, 0], [0, 13.6401], [18.75, 46.3599], [18.75, 60]], [[18.75, 60], [18.75, 41.6455], [56.25, -41.6455], [56.25, -60]], [[56.25, -60], [56.25, -46.3599], [75, -13.6401], [75, 0]]]],
     ["rO", [[[0, 5], [12.7577, 5], [16.0515, 15], [18.75, 15]], [[18.75, 15], [26.0167, 15], [30.7037, 25], [37.5, 25]], [[37.5, 25], [44.2963, 25], [48.9833, 15], [56.25, 15]], [[56.25, 15], [58.9485, 15], [62.5263, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [6.4966, 5], [10.9029, 15], [18.75, 15]], [[18.75, 15], [29.5524, 15], [32.0078, 20], [37.5, 20]], [[37.5, 20], [42.9922, 20], [45.4476, 15], [56.25, 15]], [[56.25, 15], [64.0971, 15], [69.7627, 2.5], [75, 2.5]]]]]],
  ["Outside In 2", 6, true, -1,
    [["plateau", "rI", 0, 0], ["plateau", ["rI", "rO"], 15, 15], ["plateau", "rO", 30, 30]],
    [["o", [[[0, 0], [4.176, 0], [18.324, 90], [22.5, 90]], [[22.5, 90], [27.8454, 90], [32.1546, 26.3136], [37.5, 26.3136]], [[37.5, 26.3136], [42.8454, 26.3136], [47.1546, 90], [52.5, 90]], [[52.5, 90], [56.676, 90], [70.824, 0], [75, 0]]]],
     ["rO", [[[0, 5], [8.6019, 5], [12.1803, 25], [22.5, 25]], [[22.5, 25], [35.1063, 25], [33.6772, 15], [37.5, 15]], [[37.5, 15], [41.3228, 15], [43.3236, 20], [52.5, 20]], [[52.5, 20], [62.0736, 20], [63.1375, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [11.8625, 5], [12.9264, 20], [22.5, 20]], [[22.5, 20], [31.6764, 20], [33.6772, 15], [37.5, 15]], [[37.5, 15], [41.3228, 15], [39.8937, 25], [52.5, 25]], [[52.5, 25], [62.8197, 25], [66.3981, 2.5], [75, 2.5]]]]]],
  ["Outside In 3", 8, true, -1,
    [["plateau", "rO", 0, 7.5], ["plateau", "rI", 15, 22.5]],
    [["o", [[[0, 0], [0, 13.6401], [18.75, 46.3599], [18.75, 60]], [[18.75, 60], [18.75, 41.6455], [56.25, -41.6455], [56.25, -60]], [[56.25, -60], [56.25, -46.3599], [75, -13.6401], [75, 0]]]],
     ["rO", [[[0, 5], [12.7577, 5], [16.0515, 15], [18.75, 15]], [[18.75, 15], [26.0167, 15], [30.7037, 25], [37.5, 25]], [[37.5, 25], [44.2963, 25], [48.9833, 15], [56.25, 15]], [[56.25, 15], [58.9485, 15], [62.5263, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [6.4966, 5], [10.9029, 15], [18.75, 15]], [[18.75, 15], [29.5524, 15], [32.0078, 20], [37.5, 20]], [[37.5, 20], [42.9922, 20], [45.4476, 15], [56.25, 15]], [[56.25, 15], [64.0971, 15], [69.7627, 2.5], [75, 2.5]]]]]],
  ["Orbital 1", 4, true, -1,
    [["plateau", "r0", 0, 0], ["plateau", "r1", ["ap", 0.5, 0], ["ap", 0.5, 0]], ["plateau", "r2", ["ap", 0.5, 1], ["ap", 0.5, 1]], ["plateau", "r3", 45, 45]],
    [["o", [[[0, 0], [8.2677, 0], [66.7323, 90], [75, 90]], [[75, 90], [83.2677, 90], [141.7323, 0], [150, 0]]]],
     ["r0", [[[0, 5], [9.375, 5], [9.375, 17.5], [18.75, 17.5]], [[18.75, 17.5], [28.125, 17.5], [28.125, 10], [37.5, 10]], [[37.5, 10], [46.875, 10], [46.875, 17.5], [56.25, 17.5]], [[56.25, 17.5], [65.625, 17.5], [65.625, 2.5], [75, 2.5]]]],
     ["r1", [[[0, 5], [9.375, 5], [9.375, 11.25], [18.75, 11.25]], [[18.75, 11.25], [28.125, 11.25], [28.125, 17.5], [37.5, 17.5]], [[37.5, 17.5], [46.875, 17.5], [46.875, 10], [56.25, 10]], [[56.25, 10], [65.625, 10], [65.625, 2.5], [75, 2.5]]]],
     ["r2", [[[0, 5], [9.375, 5], [9.375, 11.25], [18.75, 11.25]], [[18.75, 11.25], [28.125, 11.25], [28.125, 17.5], [37.5, 17.5]], [[37.5, 17.5], [46.875, 17.5], [46.875, 10], [56.25, 10]], [[56.25, 10], [65.625, 10], [65.625, 2.5], [75, 2.5]]]],
     ["r3", [[[0, 5], [4.6875, 5]], [[4.6875, 5], [11.7188, 5], [11.7188, 17.5], [18.75, 17.5]], [[18.75, 17.5], [28.125, 17.5], [28.125, 25], [37.5, 25]], [[37.5, 25], [46.875, 25], [46.875, 17.5], [56.25, 17.5]], [[56.25, 17.5], [63.2812, 17.5], [63.2812, 2.5], [70.3125, 2.5]], [[70.3125, 2.5], [75, 2.5]]]],
     ["ap", [[[0, 0.01], [9.375, 0.01], [9.375, 15], [18.75, 15]], [[18.75, 15], [28.125, 15], [28.125, 0.01], [37.5, 0.01]], [[37.5, 0.01], [46.875, 0.01], [46.875, 15], [56.25, 15]], [[56.25, 15], [65.625, 15], [65.625, 0.01], [75, 0.01]]]]]],
  ["Orbital 2", 4, true, -1,
    [["plateau", "r0", 0, ["ap", 0.25, 0]], ["plateau", "r1", ["ap", 0.5, 0], ["ap", 0.5, 1]], ["plateau", "r2", ["ap", 0.75, 1], 45]],
    [["o", [[[0, 0], [8.2677, 0], [66.7323, 180], [75, 180]]]],
     ["r0", [[[0, 5], [4.6875, 5]], [[4.6875, 5], [11.7188, 5], [11.7188, 20], [18.75, 20]], [[18.75, 20], [28.125, 20], [28.125, 25], [37.5, 25]], [[37.5, 25], [46.875, 25], [46.875, 20], [56.25, 20]], [[56.25, 20], [63.2812, 20], [63.2812, 2.5], [70.3125, 2.5]], [[70.3125, 2.5], [75, 2.5]]]],
     ["r1", [[[0, 5], [9.375, 5], [9.375, 20], [18.75, 20]], [[18.75, 20], [28.125, 20], [28.125, 15], [37.5, 15]], [[37.5, 15], [46.875, 15], [46.875, 20], [56.25, 20]], [[56.25, 20], [65.625, 20], [65.625, 2.5], [75, 2.5]]]],
     ["r2", [[[0, 5], [9.375, 5], [9.375, 12.5], [18.75, 12.5]], [[18.75, 12.5], [28.125, 12.5], [28.125, 20], [37.5, 20]], [[37.5, 20], [46.875, 20], [46.875, 12.5], [56.25, 12.5]], [[56.25, 12.5], [65.625, 12.5], [65.625, 2.5], [75, 2.5]]]],
     ["ap", [[[0, 0.1], [8.0268, 0.1], [10.7232, 15], [18.75, 15]], [[18.75, 15], [26.7768, 15], [29.4732, 0.1], [37.5, 0.1]], [[37.5, 0.1], [45.5268, 0.1], [48.2232, 15], [56.25, 15]], [[56.25, 15], [64.2768, 15], [66.9732, 0.1], [75, 0.1]]]]]],
  ["Orbital 1 Copy 1", 6, false, -1,
    [["plateau", "r0", 0, 0], ["plateau", "r1", ["ap", 0.5, 0], ["ap", 0.5, 1]], ["plateau", "r2", 30, 30]],
    [["o", [[[0, 0], [8.2677, 0], [66.7323, 540], [75, 540]]]],
     ["r0", [[[0, 5], [8.425, 5], [8.3702, 17.5], [18.75, 17.5]], [[18.75, 17.5], [29.0373, 17.5], [31.9148, 25], [37.5, 25]], [[37.5, 25], [46.5931, 25], [51.1733, 23.5386], [56.25, 17.5]], [[56.25, 17.5], [68.8608, 2.5], [75, 2.5]]]],
     ["r2", [[[0, 5], [8.241, 5], [18.75, 17.5]], [[18.75, 17.5], [23.8267, 23.5386], [28.4069, 25], [37.5, 25]], [[37.5, 25], [43.0852, 25], [45.9627, 17.5], [56.25, 17.5]], [[56.25, 17.5], [66.6298, 17.5], [66.575, 2.5], [75, 2.5]]]],
     ["r1", [[[0, 5], [15.4228, 5], [18.6673, 20], [37.5, 20]], [[37.5, 20], [56.3327, 20], [59.5772, 2.5], [75, 2.5]]]],
     ["ap", [[[0, 5], [9.375, 5], [9.375, 5], [18.75, 5]], [[18.75, 5], [28.125, 5], [28.125, 5], [37.5, 5]], [[37.5, 5], [46.875, 5], [46.875, 5], [56.25, 5]], [[56.25, 5], [65.625, 5], [65.625, 5], [75, 5]]]]]],
  ["Orbital 3", 8, false, -1,
    [["plateau", "r0", 0, 7.5], ["plateau", "r1", 7.51, 14.99], ["plateau", "r2", 15, 22.5]],
    [["o", [[[0, 0], [8.2677, 0], [66.7323, 360], [75, 360]]]],
     ["r0", [[[0, 5], [10.8969, 5], [16.039, 16.2553], [18.75, 17.5]], [[18.75, 17.5], [23.324, 19.6], [27.5167, 20], [37.5, 20]], [[37.5, 20], [47.4833, 20], [51.676, 19.6], [56.25, 17.5]], [[56.25, 17.5], [58.961, 16.2553], [64.1031, 2.5], [75, 2.5]]]],
     ["r1", [[[0, 5], [13.4933, 5], [23.8888, 10], [37.5, 10]], [[37.5, 10], [51.1112, 10], [61.5067, 2.5], [75, 2.5]]]],
     ["r2", [[[0, 5], [20.533, 5], [30.9205, 25], [37.5, 25]], [[37.5, 25], [44.0795, 25], [54.467, 2.5], [75, 2.5]]]]]],
  ["Outside In 1", 6, true, -1,
    [["plateau", "rI", 0, "aI"], ["plateau", "rO", "-aO", 30]],
    [["o", [[[0, 0], [18.75, 0]], [[18.75, 0], [28.125, 0], [28.125, 60], [37.5, 60]], [[37.5, 60], [46.875, 60], [46.875, 0], [56.25, 0]], [[56.25, 0], [75, 0]]]],
     ["rO", [[[0, 5], [6.4966, 5], [10.9029, 15], [18.75, 15]], [[18.75, 15], [29.5524, 15], [32.0078, 20], [37.5, 20]], [[37.5, 20], [42.9922, 20], [45.4476, 15], [56.25, 15]], [[56.25, 15], [64.0971, 15], [69.7627, 2.5], [75, 2.5]]]],
     ["rI", [[[0, 5], [12.7577, 5], [16.0515, 15], [18.75, 15]], [[18.75, 15], [26.0167, 15], [30.7037, 25], [37.5, 25]], [[37.5, 25], [44.2963, 25], [48.9833, 15], [56.25, 15]], [[56.25, 15], [58.9485, 15], [62.5263, 2.5], [75, 2.5]]]],
     ["aO", [[[0, 0], [18.75, 30]], [[18.75, 30], [56.25, 30]], [[56.25, 30], [75, 0]]]],
     ["aI", [[[0, 15], [18.75, 15]], [[18.75, 15], [24.395, 15], [30.6668, 5], [37.5, 5]], [[37.5, 5], [44.3332, 5], [50.605, 15], [56.25, 15]], [[56.25, 15], [75, 15]]]]]]
];

function named(list, name) = [for (entry = list) if (entry[0] == name) entry][0];

preset_row = named(presets, preset);
preset_count = preset_row[1];
count = lobes == 0 ? preset_count : lobes;
mirrored = mirror_twin == "preset" ? preset_row[2] : mirror_twin == "on";
bead_at = preset_row[3];
half_lobe = preset_row[4];

// Graphs: Bezier segments of [x, value] control points in x order, as his graph sketches
// draw them; a graph's x spans the bauble's length.
function bezier_point(c, u) =
  len(c) == 2 ? (1 - u) * c[0] + u * c[1]
  : len(c) == 3 ? pow(1 - u, 2) * c[0] + 2 * (1 - u) * u * c[1] + pow(u, 2) * c[2]
  : pow(1 - u, 3) * c[0] + 3 * pow(1 - u, 2) * u * c[1] + 3 * (1 - u) * pow(u, 2) * c[2] + pow(u, 3) * c[3];

// The control points scaled in value by factor, all but the graph's two ends
function scaled_graph(segments, factor) = let(last = len(segments) - 1) [
  for (i = [0:last]) let(s = segments[i]) [
    for (j = [0:len(s) - 1])
      (i == 0 && j == 0) || (i == last && j == len(s) - 1) ? s[j] : [s[j][0], s[j][1] * factor]
  ]
];

function graph_table(segments) = [for (s = segments) for (k = [0:graph_samples]) bezier_point(s, k / graph_samples)];

// A graph's value at fraction t of the length
function graph_value(table, t) = lookup(table[0][0] + t * (table[len(table) - 1][0] - table[0][0]), table);

// The preset's graphs as tables, each its curves entry where one names it: the twist graph scaled by
// twist, all of it; the radius graphs' inner control points scaled by girth, without a profile
preset_graphs = [
  for (g = preset_row[5]) let(c = [for (e = curves) if (e[0] == g[0]) e[1]], segments = len(c) > 0 ? c[0] : g[1])
    [g[0], graph_table(
      g[0] == "o" ? [for (segment = segments) [for (p = segment) [p[0], p[1] * twist / 100]]]
      : g[0][0] == "r" && len(profile) == 0 ? scaled_graph(segments, girth / 100)
      : segments)]
];

// The largest of the radius graphs at x
function envelope(x) = max([for (g = preset_graphs) if (g[0][0] == "r") lookup(x, g[1])]);

// With a profile, each radius graph scaled at each point by the profile there, its inner control points
// scaled by girth, over the largest radius graph there: the fins keep their depth inside the profile
graphs = let(
  unknown = [for (e = curves) if (len([for (g = preset_row[5]) if (g[0] == e[0]) g]) == 0) e[0]],
  ends = len(profile) == 0 ? [] : [profile[0][0], profile[len(profile) - 1][len(profile[len(profile) - 1]) - 1]]
)
  assert(unknown == [], str("curves names graphs ", preset, " lacks: ", unknown))
  assert(len(profile) == 0 || ends == [[0, neck_radius], [75, tip_radius]],
    str("profile runs from ", ends[0], " to ", ends[1], ", not from the neck's [0, ", neck_radius, "] to the tip's [75, ", tip_radius, "]"))
  len(profile) == 0 ? preset_graphs : let(p = graph_table(scaled_graph(profile, girth / 100))) [
    for (g = preset_graphs) g[0][0] == "r" ? [g[0], [for (q = g[1]) [q[0], q[1] * lookup(q[0], p) / envelope(q[0])]]] : g
  ];

function value_at(name, t) = graph_value(named(graphs, name)[1], t);

// Cross-section. Angles in a half-lobe are his at the preset's lobe count, scaled to the
// lobe count in use.
sector = 180 / count;
angle_scale = preset_count / count;

// Half the angle a graph gives, at least 0.01 degrees as his profile sketches clamp it, and inside the sector
function half_angle(name, t) = min(max(value_at(name, t) / 2, 0.01), 180 / preset_count - 0.05);

// A half-lobe angle: a number, "aO" or "aI" (half the aO or aI graph's angle, from the lobe's axis),
// "-aO" (half the aO graph's angle, from the sector's edge), or ["ap", k, m], an Orbital's
// k * (s - ap) + m * ap, s the sector's half angle and ap the ap graph's angle: his ap wide middle
// plateau and the equal parts he splits the rest of the sector into
function piece_angle(a, t) =
  let(s = 180 / preset_count)
  (a == "aO" || a == "aI" ? half_angle(a, t)
    : a == "-aO" ? s - half_angle("aO", t)
    : is_list(a) ? let(ap = min(max(value_at("ap", t), 0.01), s - 0.05)) a[1] * (s - ap) + a[2] * ap
    : a) * angle_scale;

function polar(r, a) = [r * cos(a), r * sin(a)];

// Points of an arc of radius r from p to q, centre on the left of p -> q: his flanks bulge outward.
// Above the preset's lobe count fewer of them, at least 5, which keeps the surface within 0.1 mm of 6's
function flank_points(p, q, r) =
  let(
    c = q - p,
    l = norm(c),
    h = sqrt(max(r * r - l * l / 4, 0)),
    centre = (p + q) / 2 + h * [-c[1], c[0]] / l,
    a0 = atan2(p[1] - centre[1], p[0] - centre[0]),
    a1 = atan2(q[1] - centre[1], q[0] - centre[0]),
    sweep = (a1 - a0 + 360) % 360,
    n = max(5, ceil(flank_samples * min(angle_scale, 1)))
  ) [for (k = [0:n - 1]) centre + polar(r, a0 + sweep * k / n)];

// A piece's radius: its graph's value, or the least of its graphs' where it names several (Outside In 2's
// middle point sits at the smaller of rI and rO where his two graphs cross)
function piece_radius(piece, t) = is_list(piece[1]) ? min([for (name = piece[1]) value_at(name, t)]) : value_at(piece[1], t);

// A plateau ending at a graph's angle has 4 samples, fewer above the preset's lobe count, as the others do
function plateau_samples(piece) =
  piece[0] == "notch" ? notch_samples : is_num(piece[2]) && is_num(piece[3]) ? ceil((piece[3] - piece[2]) * angle_scale / plateau_step) : piece[2] == piece[3] ? 0 : ceil(4 * min(angle_scale, 1));

// One piece's points from its start to its end, its end excluded
function piece_points(piece, t) =
  let(r = piece_radius(piece, t))
  piece[0] == "notch"
    ? let(a = piece_angle(piece[2], t), d = 2 * r * cos(a))
      [for (k = [0:notch_samples - 1]) [d, 0] + polar(r, 180 - a * k / notch_samples)]
    : let(a0 = piece_angle(piece[2], t), a1 = piece_angle(piece[3], t), n = plateau_samples(piece))
      [for (k = [0:1:n - 1]) polar(r, a0 + (a1 - a0) * k / n)];

function piece_end(piece, t) =
  let(r = piece_radius(piece, t)) polar(r, piece_angle(piece[0] == "notch" ? piece[2] : piece[3], t));

// A half-lobe from the lobe's axis to the sector's edge, both ends included
function half_lobe_points(t) =
  let(last = len(half_lobe) - 1) [
    for (i = [0:last]) each concat(
      piece_points(half_lobe[i], t),
      i < last
        ? flank_points(piece_end(half_lobe[i], t), polar(piece_radius(half_lobe[i + 1], t), piece_angle(half_lobe[i + 1][2], t)),
            max(piece_radius(half_lobe[i], t), piece_radius(half_lobe[i + 1], t)))
        : [piece_end(half_lobe[i], t)])
  ];

function rotated(p, a) = [p[0] * cos(a) - p[1] * sin(a), p[0] * sin(a) + p[1] * cos(a)];

// The whole section at fraction t, counter-clockwise
function section(t) =
  let(
    h = half_lobe_points(t),
    m = len(h) - 1,
    lobe = concat([for (i = [m:-1:1]) [h[i][0], -h[i][1]]], [for (i = [0:m - 1]) h[i]]),
    o = value_at("o", t)
  ) [for (j = [0:count - 1]) for (p = lobe) rotated(p, o + 2 * sector * j)];

// The neck's radius at x (his neck runs from x = -3 to 0)
function neck_profile(x) =
  let(d = x - bead_at)
  abs(d) < bead_radius ? max(neck_radius, neck_radius - bead_inset + sqrt(bead_radius * bead_radius - d * d)) : neck_radius;

// Rings as [x, section points]: the neck, the body and the ball tip, then the tip's apex
function bauble_rings() =
  let(
    body = [for (i = [0:rings - 1]) let(t = i / (rings - 1)) [body_length * t, section(t)]],
    first = body[0][1],
    last = body[rings - 1][1],
    neck = [for (i = [0:neck_rings - 1]) let(x = -neck_length + neck_length * i / neck_rings)
      [x, first * neck_profile(x) / neck_radius]],
    tip = [for (i = [1:tip_rings - 1]) let(a = 90 * i / tip_rings)
      [body_length + tip_radius * sin(a), last * cos(a)]]
  ) concat(neck, body, tip);

// One polyhedron through the rings: the neck's end face, quads between rings, the tip's apex
module ring_body(r) {
  n = len(r[0][1]);
  m = len(r);
  points = concat(
    [for (ring = r) for (p = ring[1]) [ring[0], p[0], p[1]]],
    [[body_length + tip_radius, 0, 0]]);
  apex = m * n;
  faces = concat(
    [[for (j = [0:n - 1]) j]],
    [for (k = [0:m - 2], j = [0:n - 1]) let(a = k * n + j, b = k * n + (j + 1) % n) [a, a + n, b + n, b]],
    [for (j = [0:n - 1]) [(m - 1) * n + j, apex, (m - 1) * n + (j + 1) % n]]);
  polyhedron(points, faces);
}

// The bauble; with the mirror twin, his Mirror 1 about the plane z = 0, unioned with it as one
// part. The twin is 0.3% thinner, so that where the section is round (the neck, the tip, where rO
// meets rI) it lies just inside the body instead of on it, where the union would leave slivers.
module bauble() {
  r = bauble_rings();
  ring_body(r);
  if (mirrored) mirror([0, 0, 1]) scale([1, 0.997, 0.997]) ring_body(r);
}

// The bauble tip down on the bed, its neck's end at z = neck_top
neck_top = body_length + tip_radius + neck_length;
module standing_bauble() {
  translate([0, 0, body_length + tip_radius]) rotate([0, 90, 0]) bauble();
}

module cap() {
  $fn = round_facets;
  wall = neck_radius + fit_clearance;
  difference() {
    // its section, revolved: the floor with the post hole, the pocket, the wall and its groove
    rotate_extrude() difference() {
      square([cap_radius, pocket_top + neck_length]);
      translate([-1, -1]) square([post_hole_radius + 1, cap_floor + 2]);
      translate([-1, cap_floor]) square([pocket_radius + 1, pocket_top]);
      translate([-1, pocket_top]) square([wall + 1, neck_length + 1]);
      translate([neck_radius - bead_inset + fit_clearance, pocket_top + groove_at]) circle(r = groove_radius);
    }
    translate([-cap_radius - 1, -slot_width / 2, pocket_top]) cube([2 * cap_radius + 2, slot_width, neck_length + 1]);
  }
}

module hanger() {
  $fn = round_facets;
  cylinder(r = disc_radius, h = disc_thickness);
  difference() {
    union() {
      cylinder(r = post_radius, h = ball_at);
      translate([0, 0, ball_at]) sphere(r = ball_radius);
    }
    translate([0, 0, ball_at]) rotate([90, 0, 0]) cylinder(d = string_hole, h = 2 * ball_radius + 1, center = true);
  }
}

module mw_plate_1() {
  standing_bauble();
}

module mw_plate_2() {
  cap();
  translate([hanger_offset, 0, 0]) hanger();
}

// The ornament put together: the cap upside down over the neck, the hanger's disc in its
// pocket against the floor and its post out through the floor
module mw_assembly_view() {
  color("firebrick") standing_bauble();
  color("gold") translate([0, 0, neck_top + pocket_top]) mirror([0, 0, 1]) cap();
  color("silver") translate([0, 0, neck_top + pocket_top - cap_floor - disc_thickness]) hanger();
}

// A plain OpenSCAD render: both plates side by side
standing_bauble();
translate([40, 0, 0]) { // beside the bauble, which is at most 25 mm in radius
  cap();
  translate([hanger_offset, 0, 0]) hanger();
}
`,DE={Outline:"profile",Twist:"curves"},NE=[2.5,30];function Nl(o,e){const i=[o[0]],s=[o[o.length-1]];let l=o;for(;l.length>1;)l=l.slice(1).map((c,h)=>[l[h][0]+(c[0]-l[h][0])*e,l[h][1]+(c[1]-l[h][1])*e]),i.push(l[0]),s.unshift(l[l.length-1]);return{at:l[0],left:i,right:s}}function Cp(o,e){let[i,s]=[0,1];for(let l=0;l<40;l++){const c=(i+s)/2;Nl(o,c).at[0]<e?i=c:s=c}return(i+s)/2}function Gd(o,e){const i=o.find(s=>e<=s[s.length-1][0]);if(!i)throw new Error(`x ${e} is past the graph's end`);return Nl(i,Cp(i,e)).at[1]}const Ul=o=>o.flatMap(e=>Array.from({length:25},(i,s)=>Nl(e,s/24).at)),UE=(o,e)=>o.map((i,s)=>i.map((l,c)=>s===0&&c===0||s===o.length-1&&c===i.length-1?l:[l[0],l[1]*e]));function LE(o){const e=Object.entries(o.graphs).filter(([c])=>c.startsWith("r")).map(([,c])=>c),i=c=>{const h=e.map(d=>Gd(d,c));return h.findIndex(d=>d>=Math.max(...h)-1e-6)},s=[{from:0,to:75,graph:i(0)}];for(let c=1;c<=300;c++){const h=75*c/300,d=s[s.length-1],m=i(h);if(m===d.graph)continue;let[p,_]=[75*(c-1)/300,h];for(;_-p>1e-9;){const x=(p+_)/2;Gd(e[m],x)>Gd(e[d.graph],x)?_=x:p=x}d.to=_;let g=_;_-d.from<.05&&(s.pop(),g=d.from),s.push({from:g,to:75,graph:m})}const l=s.flatMap(({from:c,to:h,graph:d})=>e[d].filter(m=>m[m.length-1][0]>c&&m[0][0]<h).map(m=>{const[p,_]=[m[0][0],m[m.length-1][0]];if(c<=p&&h>=_)return m;const g=c>p?Nl(m,Cp(m,c)).right:m;return(h<_?Nl(g,Cp(g,h)).left:g).map(([x,M])=>[Wc(x,3),Wc(M,3)])}));return l.map((c,h)=>c.map((d,m)=>h>0&&m===0?l[h-1][l[h-1].length-1]:d))}const Wc=(o,e)=>Math.round(o*10**e)/10**e;function Dp(o,e){const i=o.find(s=>s.name===e.preset);if(!i)throw new Error(`no preset ${String(e.preset)}`);return i}const z1=o=>o.curves,I1=o=>z1(o).filter(([e])=>e!=="o");function _o(o,e,i){if(i==="Outline"){const s=e.profile;return s.length>0?s:LE(Dp(o,e))}return z1(e).find(([s])=>s==="o")?.[1]??Dp(o,e).graphs.o}function wm(o,e,i){return e==="Outline"?i:[...I1(o),["o",i]]}function OE(o,e,i,s){if(!s)return e==="Outline"?[]:I1(o);const l=e==="Outline"?i.outlines:i.twists,c=e==="Outline"?s.outline:s.twist,h=l.find(d=>d.name===c);if(!h)throw new Error(`no ${e.toLowerCase()} ${c}`);return wm(o,e,h.segments)}function PE(o,e,i){if(i==="Outline")return NE;const s=[...Dp(o,e).graphs.o,..._o(o,e,i)].flat().map(([,c])=>Math.abs(c)),l=Math.max(360,Math.ceil(Math.max(...s)/180)*180);return[-l,l]}const zE=o=>o.flatMap((e,i)=>e.slice(1).flatMap((s,l)=>i===o.length-1&&l===e.length-2?[]:[{s:i,j:l+1}]));function IE(o,{s:e,j:i},[s,l],[c,h]){const d=o[e],m=i===d.length-1;if(i===0||!d[i]||m&&e===o.length-1)throw new Error(`no handle ${e}:${i}: the neck and the tip are held`);const p=d[i-1][0],_=m?o[e+1][1][0]:d[i+1][0],g=[Wc(Math.min(Math.max(s,p),_),2),Wc(Math.min(Math.max(l,c),h),2)];return o.map((x,M)=>M===e?x.map((b,R)=>R===i?g:b):m&&M===e+1?x.map((b,R)=>R===0?g:b):x)}function nr(o){const e=o.match(/^presets = (\[\n[^;]*\n\]);$/m);if(!e)throw new Error("no presets table in the model");return JSON.parse(e[1]).map(([i,s,l,,,c])=>{const h=Object.fromEntries(c);return{name:i,lobes:s,twin:l,twist:h.o.flat(),graphs:h}})}function BE(o){const e=o.split(`
`).find(i=>i.startsWith("ECHO: "));if(!e)throw new Error(`no ECHO line in ${o.slice(0,200)}`);return JSON.parse(e.slice(6))}function lo(o,e,i){if(e[i]!==void 0)return e[i];const s=o.match(new RegExp(`^${i} = ([^;]*);`,"m"));if(!s)throw new Error(`no ${i} in the model`);return JSON.parse(s[1])}function B1(o,e,i){const s=nr(o).find(x=>x.name===lo(o,e,"preset"));if(!s)throw new Error(`no preset ${lo(o,e,"preset")}`);const l=lo(o,e,"mirror_twin"),c=l==="preset"?s.twin:l==="on",h=Number(lo(o,e,"body_length"))+Number(lo(o,e,"tip_radius")),d=i[0][1].length,m=i.length,p=new Float32Array((c?2:1)*9*2*d*m);let _=0;const g=x=>{const M=[],b=(S,L,O)=>M.push(O*x,L*Math.abs(x),h-S);for(const[S,L]of i)for(const[O,N]of L)b(S,O,N);const R=m*d;b(i[0][0],0,0),b(h,0,0);const y=(S,L,O)=>{for(const N of x>0?[S,L,O]:[S,O,L])p.set(M.slice(N*3,N*3+3),_++*3)};for(let S=0;S<d;S++){const L=(S+1)%d;y(R,L,S);for(let O=0;O<m-1;O++){const N=O*d+S,V=O*d+L;y(N,V,V+d),y(N,V+d,N+d)}y((m-1)*d+S,(m-1)*d+L,R+1)}};return g(1),c&&g(-.997),p}const FE=[.4,.6],HE=[.12,.16,.2,.28],GE={nozzle:.4,layer:.2},F1=10,tf=({nozzle:o,layer:e})=>Math.round(Math.atan(.95*1.125*o/e)*180/Math.PI);function H1(o,e,i,s){const l=B1(o,{...e,mirror_twin:"off"},i),c=Math.sin(s*Math.PI/180);let h=0;for(let p=2;p<l.length;p+=3)h=Math.max(h,l[p]);let[d,m]=[0,0];for(let p=0;p<l.length;p+=9){const[_,g,x,M,b,R]=[l[p+3]-l[p],l[p+4]-l[p+1],l[p+5]-l[p+2],l[p+6]-l[p],l[p+7]-l[p+1],l[p+8]-l[p+2]],[y,S,L]=[g*R-x*b,x*M-_*R,_*b-g*M],O=Math.hypot(y,S,L),N=(l[p+2]+l[p+5]+l[p+8])/3;O===0||N<2||N>h-12||(d+=O,-L/O>c&&(m+=O))}return 100*m/d}function dx(o,e){const i=o[0][0]+e*(o[o.length-1][0]-o[0][0]),s=o.findIndex(([m])=>m>i);if(s===0)return o[0][1];if(s<0)return o[o.length-1][1];const[[l,c],[h,d]]=[o[s-1],o[s]];return c+(i-l)/(h-l)*(d-c)}function VE(o,e,i,s){const l=Number(e.body_length),[c,h]=[Ul(i),Ul(s)];return o.map(([d,m])=>{const p=Math.min(Math.max(d/l,0),1),_=(dx(h,p)-dx(c,p))*Number(e.twist)/100*(Math.PI/180),[g,x]=[Math.cos(_),Math.sin(_)];return[d,m.map(([M,b])=>[M*g-b*x,M*x+b*g])]})}function Np(o){const e=new DataView(o),i=e.getUint32(80,!0);if(o.byteLength!==84+i*50)throw new Error(`an STL of ${o.byteLength} bytes, not ${i} triangles' binary STL`);const s=new Float32Array(i*9);for(let l=0;l<i;l++)for(let c=0;c<9;c++)s[l*9+c]=e.getFloat32(84+l*50+12+c*4,!0);return s}function kE(o){const e=new Map,i=Array.from({length:o.length/3},(c,h)=>{const d=`${o[h*3]},${o[h*3+1]},${o[h*3+2]}`,m=e.get(d)??e.size;return e.set(d,m),m}),s=new Map;for(let c=0;c<i.length;c+=3)for(let h=0;h<3;h++){const[d,m]=[i[c+h],i[c+(h+1)%3]],p=Math.min(d,m)*e.size+Math.max(d,m);s.set(p,(s.get(p)??0)+1)}let l=0;for(const c of s.values())c!==2&&l++;return l}const Cm=o=>Math.round(o/10)*5,un=(o,e,i)=>w.jsx("svg",{viewBox:o,"aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",...i,children:e}),xl={strokeLinecap:"round",strokeLinejoin:"round"},Vd=w.jsx("path",{d:"M16 3c-8 5-8 21 0 26c8-5 8-21 0-26z"}),Le={star:un("0 0 32 32",w.jsx("path",{d:"M16 3l3.5 8.5L28 12l-6.5 6 2 9-7.5-4.5L8.5 27l2-9L4 12l8.5-.5z"}),{strokeLinejoin:"round"}),twist:un("0 0 32 32",w.jsx("path",{d:"M9 4c10 4 10 8 0 12s-10 8 0 12M23 4c-10 4-10 8 0 12s10 8 0 12"}),{strokeLinecap:"round"}),girth:un("0 0 32 32",w.jsxs(w.Fragment,{children:[w.jsx("path",{d:"M16 3c-9 6-9 20 0 26c9-6 9-20 0-26z"}),w.jsx("path",{d:"M3 16h5M24 16h5M5 13l-2 3 2 3M27 13l2 3-2 3"})]}),{strokeLinecap:"round"}),length:un("0 0 32 32",w.jsx("path",{d:"M13 4c-5 6-5 18 0 24M20 4v24M17 7l3-3 3 3M17 25l3 3 3-3"}),{strokeLinecap:"round"}),lattice:un("0 0 32 32",w.jsxs(w.Fragment,{children:[Vd,w.jsx("path",{d:"M10 8l12 16M22 8L10 24"})]}),{strokeLinecap:"round"}),single:un("0 0 32 32",w.jsxs(w.Fragment,{children:[Vd,w.jsx("path",{d:"M10 8l12 16"})]}),{strokeLinecap:"round"}),asis:un("0 0 32 32",w.jsxs(w.Fragment,{children:[Vd,w.jsx("path",{d:"M12 16l3 3 6-7"})]}),{strokeLinecap:"round"}),cap:un("0 0 32 32",w.jsxs(w.Fragment,{children:[w.jsx("path",{d:"M8 12h16v8H8zM14 12V8h4v4M16 8V5"}),w.jsx("path",{d:"M11 20c-2 3-2 6 5 9 7-3 7-6 5-9",opacity:".5"})]}),{strokeLinejoin:"round"}),filament:un("0 0 32 32",w.jsxs(w.Fragment,{children:[w.jsx("circle",{cx:"14",cy:"15",r:"11"}),w.jsx("circle",{cx:"14",cy:"15",r:"3.5"}),w.jsx("path",{d:"M14 7.5a7.5 7.5 0 017.5 7.5M14 26h14"})]}),{strokeLinecap:"round"}),rings:un("0 0 32 32",w.jsxs(w.Fragment,{children:[w.jsx("ellipse",{cx:"16",cy:"8",rx:"9",ry:"3"}),w.jsx("ellipse",{cx:"16",cy:"16",rx:"11",ry:"3.5"}),w.jsx("ellipse",{cx:"16",cy:"24",rx:"8",ry:"3"})]}),{}),curve:un("0 0 32 32",w.jsxs(w.Fragment,{children:[w.jsx("path",{d:"M3 26C9 26 9 6 16 6s7 20 13 20"}),w.jsx("circle",{cx:"16",cy:"6",r:"2.5",fill:"currentColor"})]}),{strokeWidth:2.2,strokeLinecap:"round"}),undo:un("0 0 24 24",w.jsxs(w.Fragment,{children:[w.jsx("path",{d:"M9 14L4 9l5-5"}),w.jsx("path",{d:"M4 9h11a5 5 0 010 10h-3"})]}),xl),redo:un("0 0 24 24",w.jsxs(w.Fragment,{children:[w.jsx("path",{d:"M15 14l5-5-5-5"}),w.jsx("path",{d:"M20 9H9a5 5 0 000 10h3"})]}),xl),reset:un("0 0 24 24",w.jsxs(w.Fragment,{children:[w.jsx("path",{d:"M4 12a8 8 0 108-8H8"}),w.jsx("path",{d:"M10 1L7 4l3 3"})]}),{strokeLinecap:"round"}),pause:un("0 0 24 24",w.jsxs(w.Fragment,{children:[w.jsx("rect",{x:"6",y:"5",width:"4",height:"14",rx:"1"}),w.jsx("rect",{x:"14",y:"5",width:"4",height:"14",rx:"1"})]}),{fill:"currentColor",stroke:"none"}),play:un("0 0 24 24",w.jsx("path",{d:"M7 5l12 7-12 7z"}),{fill:"currentColor",stroke:"none"}),down:un("0 0 24 24",w.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"}),{strokeWidth:2.2,...xl}),check:un("0 0 24 24",w.jsx("path",{d:"M5 12l5 5 9-10"}),{strokeWidth:2.4,...xl}),menu:un("0 0 24 24",w.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"}),{strokeLinecap:"round"}),dice:un("0 0 24 24",w.jsxs(w.Fragment,{children:[w.jsx("rect",{x:"4",y:"4",width:"16",height:"16",rx:"3"}),[[9,9],[15,15],[15,9],[9,15]].map(([o,e])=>w.jsx("circle",{cx:o,cy:e,r:"1",fill:"currentColor"},`${o},${e}`))]}),{}),arrow:un("0 0 24 24",w.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"}),{strokeWidth:2.2,...xl}),brand:w.jsxs("svg",{viewBox:"0 0 26 30","aria-hidden":"true",children:[w.jsx("path",{d:"M13 1v4",stroke:"currentColor",strokeWidth:"1.6"}),w.jsx("rect",{x:"9",y:"5",width:"8",height:"4",rx:"1",fill:"#c9a24a"}),w.jsx("circle",{cx:"13",cy:"19",r:"10",fill:"#b3262e"}),w.jsx("path",{d:"M5 16c5 3 11 3 16 0M4 21c6 3 12 3 18 0",stroke:"#fff6",strokeWidth:"1.3",fill:"none"})]})};function Dm(o){const e=o.indexOf("/* [Hidden] */");if(e<0)throw new Error("the model has no [Hidden] tab");const i=o.slice(0,e).split(`
`),s=[];return i.forEach((l,c)=>{const h=l.match(/^\/\* \[(.+)\] \*\/$/);if(h&&s.push({name:h[1],knobs:[]}),h||s.length===0||l===""||l.startsWith("// ")&&/^\w+ = /.test(i[c+1]??""))return;const d=l.match(/^(\w+) = ([^;]+); \/\/ \[(.+)\]$/),m=i[c-1].match(/^\/\/ (.+)$/);if(!d||!m)throw new Error(`a malformed customizer line: ${l}`);const[,p,_,g]=d,x=JSON.parse(_),M=g.match(/^(-?[\d.]+):(-?[\d.]+):(-?[\d.]+)$/);if(M&&typeof x=="number"){const[b,R,y]=M.slice(1).map(Number);s[s.length-1].knobs.push({name:p,label:m[1],default:x,min:b,step:R,max:y})}else if(!M&&typeof x=="string"&&g.split(", ").includes(x))s[s.length-1].knobs.push({name:p,label:m[1],default:x,choices:g.split(", ")});else throw new Error(`a malformed customizer line: ${l}`)}),s}const G1=(o,e)=>Object.fromEntries(Object.entries(o).filter(([i,s])=>JSON.stringify(s)!==JSON.stringify(e[i])));function V1(o,e){for(const i of Object.keys(o))if(!(i in e))throw new Error(`a saved knob the model lacks: ${i}`);return{...e,...o}}const Nm="180",XE=0,px=1,jE=2,k1=1,qE=2,Ma=3,ps=0,jn=1,Ea=2,fs=0,fo=1,mx=2,gx=3,_x=4,YE=5,Zs=100,WE=101,ZE=102,KE=103,QE=104,JE=200,$E=201,t2=202,e2=203,Up=204,Lp=205,n2=206,i2=207,a2=208,s2=209,r2=210,o2=211,l2=212,u2=213,c2=214,Op=0,Pp=1,zp=2,vo=3,Ip=4,Bp=5,Fp=6,Hp=7,Um=0,f2=1,h2=2,hs=0,d2=1,p2=2,m2=3,g2=4,_2=5,v2=6,x2=7,X1=300,xo=301,So=302,Gp=303,Vp=304,ef=306,kp=1e3,Qs=1001,Xp=1002,hi=1003,S2=1004,mc=1005,Qi=1006,kd=1007,Js=1008,ta=1009,j1=1010,q1=1011,Ll=1012,Lm=1013,tr=1014,Ji=1015,Fl=1016,Om=1017,Pm=1018,Ol=1020,Y1=35902,W1=35899,Z1=1021,K1=1022,Pi=1023,Pl=1026,zl=1027,zm=1028,Im=1029,Q1=1030,Bm=1031,Fm=1033,kc=33776,Xc=33777,jc=33778,qc=33779,jp=35840,qp=35841,Yp=35842,Wp=35843,Zp=36196,Kp=37492,Qp=37496,Jp=37808,$p=37809,tm=37810,em=37811,nm=37812,im=37813,am=37814,sm=37815,rm=37816,om=37817,lm=37818,um=37819,cm=37820,fm=37821,hm=36492,dm=36494,pm=36495,mm=36283,gm=36284,_m=36285,vm=36286,y2=3200,M2=3201,Hm=0,E2=1,cs="",ci="srgb",yo="srgb-linear",Zc="linear",je="srgb",kr=7680,vx=519,b2=512,T2=513,A2=514,J1=515,R2=516,w2=517,C2=518,D2=519,xx=35044,Sx="300 es",$i=2e3,Kc=2001;class Eo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=Math.PI/180,xm=180/Math.PI;function Hl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function Te(o,e,i){return Math.max(e,Math.min(i,o))}function N2(o,e){return(o%e+e)%e}function jd(o,e,i){return(1-i)*o+i*e}function Sl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class we{constructor(e=0,i=0){we.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],_=s[l+2],g=s[l+3];const x=c[h+0],M=c[h+1],b=c[h+2],R=c[h+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=b,e[i+3]=R;return}if(g!==R||m!==x||p!==M||_!==b){let y=1-d;const S=m*x+p*M+_*b+g*R,L=S>=0?1:-1,O=1-S*S;if(O>Number.EPSILON){const V=Math.sqrt(O),G=Math.atan2(V,S*L);y=Math.sin(y*G)/V,d=Math.sin(d*G)/V}const N=d*L;if(m=m*y+x*N,p=p*y+M*N,_=_*y+b*N,g=g*y+R*N,y===1-d){const V=1/Math.sqrt(m*m+p*p+_*_+g*g);m*=V,p*=V,_*=V,g*=V}}e[i]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],_=s[l+3],g=c[h],x=c[h+1],M=c[h+2],b=c[h+3];return e[i]=d*b+_*g+m*M-p*x,e[i+1]=m*b+_*x+p*g-d*M,e[i+2]=p*b+_*M+d*x-m*g,e[i+3]=_*b-d*g-m*x-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),_=d(l/2),g=d(c/2),x=m(s/2),M=m(l/2),b=m(c/2);switch(h){case"XYZ":this._x=x*_*g+p*M*b,this._y=p*M*g-x*_*b,this._z=p*_*b+x*M*g,this._w=p*_*g-x*M*b;break;case"YXZ":this._x=x*_*g+p*M*b,this._y=p*M*g-x*_*b,this._z=p*_*b-x*M*g,this._w=p*_*g+x*M*b;break;case"ZXY":this._x=x*_*g-p*M*b,this._y=p*M*g+x*_*b,this._z=p*_*b+x*M*g,this._w=p*_*g-x*M*b;break;case"ZYX":this._x=x*_*g-p*M*b,this._y=p*M*g+x*_*b,this._z=p*_*b-x*M*g,this._w=p*_*g+x*M*b;break;case"YZX":this._x=x*_*g+p*M*b,this._y=p*M*g+x*_*b,this._z=p*_*b-x*M*g,this._w=p*_*g-x*M*b;break;case"XZY":this._x=x*_*g-p*M*b,this._y=p*M*g-x*_*b,this._z=p*_*b+x*M*g,this._w=p*_*g+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],_=i[6],g=i[10],x=s+d+g;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(_-m)*M,this._y=(c-p)*M,this._z=(h-l)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(_-m)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(c+p)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(c-p)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(m+_)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(h-l)/M,this._x=(c+p)/M,this._y=(m+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,m=i._y,p=i._z,_=i._w;return this._x=s*_+h*d+l*p-c*m,this._y=l*_+h*m+c*d-s*p,this._z=c*_+h*p+s*m-l*d,this._w=h*_-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),_=Math.atan2(p,d),g=Math.sin((1-i)*_)/p,x=Math.sin(i*_)/p;return this._w=h*g+this._w*x,this._x=s*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class it{constructor(e=0,i=0,s=0){it.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(yx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(yx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),_=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+m*p+h*g-d*_,this.y=s+m*_+d*p-c*g,this.z=l+m*g+c*_-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return qd.copy(this).projectOnVector(e),this.sub(qd)}reflect(e){return this.sub(qd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qd=new it,yx=new Gl;class pe{constructor(e,i,s,l,c,h,d,m,p){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p)}set(e,i,s,l,c,h,d,m,p){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=m,_[6]=s,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],_=s[4],g=s[7],x=s[2],M=s[5],b=s[8],R=l[0],y=l[3],S=l[6],L=l[1],O=l[4],N=l[7],V=l[2],G=l[5],I=l[8];return c[0]=h*R+d*L+m*V,c[3]=h*y+d*O+m*G,c[6]=h*S+d*N+m*I,c[1]=p*R+_*L+g*V,c[4]=p*y+_*O+g*G,c[7]=p*S+_*N+g*I,c[2]=x*R+M*L+b*V,c[5]=x*y+M*O+b*G,c[8]=x*S+M*N+b*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8];return i*h*_-i*d*p-s*c*_+s*d*m+l*c*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=_*h-d*p,x=d*m-_*c,M=p*c-h*m,b=i*g+s*x+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=g*R,e[1]=(l*p-_*s)*R,e[2]=(d*s-l*h)*R,e[3]=x*R,e[4]=(_*i-l*m)*R,e[5]=(l*c-d*i)*R,e[6]=M*R,e[7]=(s*m-p*i)*R,e[8]=(h*i-s*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Yd.makeScale(e,i)),this}rotate(e){return this.premultiply(Yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yd=new pe;function $1(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Qc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function U2(){const o=Qc("canvas");return o.style.display="block",o}const Mx={};function Il(o){o in Mx||(Mx[o]=!0,console.warn(o))}function L2(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const Ex=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bx=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O2(){const o={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===je&&(l.r=ba(l.r),l.g=ba(l.g),l.b=ba(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===je&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===cs?Zc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Il("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Il("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[yo]:{primaries:e,whitePoint:s,transfer:Zc,toXYZ:Ex,fromXYZ:bx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:s,transfer:je,toXYZ:Ex,fromXYZ:bx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),o}const Ue=O2();function ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Xr;class P2{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Xr===void 0&&(Xr=Qc("canvas")),Xr.width=e.width,Xr.height=e.height;const l=Xr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Xr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Qc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=ba(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ba(i[s]/255)*255):i[s]=ba(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let z2=0;class Gm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z2++}),this.uuid=Hl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Wd(l[h].image)):c.push(Wd(l[h]))}else c=Wd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Wd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?P2.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let I2=0;const Zd=new it;class qn extends Eo{constructor(e=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,s=Qs,l=Qs,c=Qi,h=Js,d=Pi,m=ta,p=qn.DEFAULT_ANISOTROPY,_=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=Hl(),this.name="",this.source=new Gm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zd).x}get height(){return this.source.getSize(Zd).y}get depth(){return this.source.getSize(Zd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==X1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kp:e.x=e.x-Math.floor(e.x);break;case Qs:e.x=e.x<0?0:1;break;case Xp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kp:e.y=e.y-Math.floor(e.y);break;case Qs:e.y=e.y<0?0:1;break;case Xp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=X1;qn.DEFAULT_ANISOTROPY=1;class qe{constructor(e=0,i=0,s=0,l=1){qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],_=m[4],g=m[8],x=m[1],M=m[5],b=m[9],R=m[2],y=m[6],S=m[10];if(Math.abs(_-x)<.01&&Math.abs(g-R)<.01&&Math.abs(b-y)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+R)<.1&&Math.abs(b+y)<.1&&Math.abs(p+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(p+1)/2,N=(M+1)/2,V=(S+1)/2,G=(_+x)/4,I=(g+R)/4,z=(b+y)/4;return O>N&&O>V?O<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(O),l=G/s,c=I/s):N>V?N<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),s=G/l,c=z/l):V<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),s=I/c,l=z/c),this.set(s,l,c,i),this}let L=Math.sqrt((y-b)*(y-b)+(g-R)*(g-R)+(x-_)*(x-_));return Math.abs(L)<.001&&(L=1),this.x=(y-b)/L,this.y=(g-R)/L,this.z=(x-_)/L,this.w=Math.acos((p+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class B2 extends Eo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new qe(0,0,e,i),this.scissorTest=!1,this.viewport=new qe(0,0,e,i);const l={width:e,height:i,depth:s.depth},c=new qn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Qi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Gm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends B2{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class tS extends qn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=hi,this.minFilter=hi,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class F2 extends qn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=hi,this.minFilter=hi,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Aa{constructor(e=new it(1/0,1/0,1/0),i=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ni.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ni.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ni.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ni):Ni.fromBufferAttribute(c,h),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),gc.copy(s.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),_c.subVectors(this.max,yl),jr.subVectors(e.a,yl),qr.subVectors(e.b,yl),Yr.subVectors(e.c,yl),ns.subVectors(qr,jr),is.subVectors(Yr,qr),Hs.subVectors(jr,Yr);let i=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Hs.z,Hs.y,ns.z,0,-ns.x,is.z,0,-is.x,Hs.z,0,-Hs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Hs.y,Hs.x,0];return!Kd(i,jr,qr,Yr,_c)||(i=[1,0,0,0,1,0,0,0,1],!Kd(i,jr,qr,Yr,_c))?!1:(vc.crossVectors(ns,is),i=[vc.x,vc.y,vc.z],Kd(i,jr,qr,Yr,_c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _a=[new it,new it,new it,new it,new it,new it,new it,new it],Ni=new it,gc=new Aa,jr=new it,qr=new it,Yr=new it,ns=new it,is=new it,Hs=new it,yl=new it,_c=new it,vc=new it,Gs=new it;function Kd(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Gs.fromArray(o,c);const d=l.x*Math.abs(Gs.x)+l.y*Math.abs(Gs.y)+l.z*Math.abs(Gs.z),m=e.dot(Gs),p=i.dot(Gs),_=s.dot(Gs);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const H2=new Aa,Ml=new it,Qd=new it;class Vl{constructor(e=new it,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):H2.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ml.subVectors(e,this.center);const i=Ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ml.copy(e.center).add(Qd)),this.expandByPoint(Ml.copy(e.center).sub(Qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const va=new it,Jd=new it,xc=new it,as=new it,$d=new it,Sc=new it,tp=new it;class G2{constructor(e=new it,i=new it(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Jd.copy(e).add(i).multiplyScalar(.5),xc.copy(i).sub(e).normalize(),as.copy(this.origin).sub(Jd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(xc),d=as.dot(this.direction),m=-as.dot(xc),p=as.lengthSq(),_=Math.abs(1-h*h);let g,x,M,b;if(_>0)if(g=h*m-d,x=h*d-m,b=c*_,g>=0)if(x>=-b)if(x<=b){const R=1/_;g*=R,x*=R,M=g*(g+h*x+2*d)+x*(h*g+x+2*m)+p}else x=c,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*m)+p;else x=-c,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*m)+p;else x<=-b?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-m),c),M=-g*g+x*(x+2*m)+p):x<=b?(g=0,x=Math.min(Math.max(-c,-m),c),M=x*(x+2*m)+p):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-m),c),M=-g*g+x*(x+2*m)+p);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Jd).addScaledVector(xc,x),M}intersectSphere(e,i){va.subVectors(e.center,this.origin);const s=va.dot(this.direction),l=va.dot(va)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,m;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return p>=0?(s=(e.min.x-x.x)*p,l=(e.max.x-x.x)*p):(s=(e.max.x-x.x)*p,l=(e.min.x-x.x)*p),_>=0?(c=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(c=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-x.z)*g,m=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,m=(e.min.z-x.z)*g),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,s,l,c){$d.subVectors(i,e),Sc.subVectors(s,e),tp.crossVectors($d,Sc);let h=this.direction.dot(tp),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;as.subVectors(this.origin,e);const m=d*this.direction.dot(Sc.crossVectors(as,Sc));if(m<0)return null;const p=d*this.direction.dot($d.cross(as));if(p<0||m+p>h)return null;const _=-d*as.dot(tp);return _<0?null:this.at(_/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,s,l,c,h,d,m,p,_,g,x,M,b,R,y){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p,_,g,x,M,b,R,y)}set(e,i,s,l,c,h,d,m,p,_,g,x,M,b,R,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=h,S[9]=d,S[13]=m,S[2]=p,S[6]=_,S[10]=g,S[14]=x,S[3]=M,S[7]=b,S[11]=R,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Wr.setFromMatrixColumn(e,0).length(),c=1/Wr.setFromMatrixColumn(e,1).length(),h=1/Wr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const x=h*_,M=h*g,b=d*_,R=d*g;i[0]=m*_,i[4]=-m*g,i[8]=p,i[1]=M+b*p,i[5]=x-R*p,i[9]=-d*m,i[2]=R-x*p,i[6]=b+M*p,i[10]=h*m}else if(e.order==="YXZ"){const x=m*_,M=m*g,b=p*_,R=p*g;i[0]=x+R*d,i[4]=b*d-M,i[8]=h*p,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=M*d-b,i[6]=R+x*d,i[10]=h*m}else if(e.order==="ZXY"){const x=m*_,M=m*g,b=p*_,R=p*g;i[0]=x-R*d,i[4]=-h*g,i[8]=b+M*d,i[1]=M+b*d,i[5]=h*_,i[9]=R-x*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const x=h*_,M=h*g,b=d*_,R=d*g;i[0]=m*_,i[4]=b*p-M,i[8]=x*p+R,i[1]=m*g,i[5]=R*p+x,i[9]=M*p-b,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const x=h*m,M=h*p,b=d*m,R=d*p;i[0]=m*_,i[4]=R-x*g,i[8]=b*g+M,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=M*g+b,i[10]=x-R*g}else if(e.order==="XZY"){const x=h*m,M=h*p,b=d*m,R=d*p;i[0]=m*_,i[4]=-g,i[8]=p*_,i[1]=x*g+R,i[5]=h*_,i[9]=M*g-b,i[2]=b*g-M,i[6]=d*_,i[10]=R*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V2,e,k2)}lookAt(e,i,s){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),ss.crossVectors(s,li),ss.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),ss.crossVectors(s,li)),ss.normalize(),yc.crossVectors(li,ss),l[0]=ss.x,l[4]=yc.x,l[8]=li.x,l[1]=ss.y,l[5]=yc.y,l[9]=li.y,l[2]=ss.z,l[6]=yc.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],_=s[1],g=s[5],x=s[9],M=s[13],b=s[2],R=s[6],y=s[10],S=s[14],L=s[3],O=s[7],N=s[11],V=s[15],G=l[0],I=l[4],z=l[8],A=l[12],C=l[1],B=l[5],Q=l[9],rt=l[13],dt=l[2],ft=l[6],q=l[10],ut=l[14],K=l[3],vt=l[7],St=l[11],Gt=l[15];return c[0]=h*G+d*C+m*dt+p*K,c[4]=h*I+d*B+m*ft+p*vt,c[8]=h*z+d*Q+m*q+p*St,c[12]=h*A+d*rt+m*ut+p*Gt,c[1]=_*G+g*C+x*dt+M*K,c[5]=_*I+g*B+x*ft+M*vt,c[9]=_*z+g*Q+x*q+M*St,c[13]=_*A+g*rt+x*ut+M*Gt,c[2]=b*G+R*C+y*dt+S*K,c[6]=b*I+R*B+y*ft+S*vt,c[10]=b*z+R*Q+y*q+S*St,c[14]=b*A+R*rt+y*ut+S*Gt,c[3]=L*G+O*C+N*dt+V*K,c[7]=L*I+O*B+N*ft+V*vt,c[11]=L*z+O*Q+N*q+V*St,c[15]=L*A+O*rt+N*ut+V*Gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],m=e[9],p=e[13],_=e[2],g=e[6],x=e[10],M=e[14],b=e[3],R=e[7],y=e[11],S=e[15];return b*(+c*m*g-l*p*g-c*d*x+s*p*x+l*d*M-s*m*M)+R*(+i*m*M-i*p*x+c*h*x-l*h*M+l*p*_-c*m*_)+y*(+i*p*g-i*d*M-c*h*g+s*h*M+c*d*_-s*p*_)+S*(-l*d*_-i*m*g+i*d*x+l*h*g-s*h*x+s*m*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=e[9],x=e[10],M=e[11],b=e[12],R=e[13],y=e[14],S=e[15],L=g*y*p-R*x*p+R*m*M-d*y*M-g*m*S+d*x*S,O=b*x*p-_*y*p-b*m*M+h*y*M+_*m*S-h*x*S,N=_*R*p-b*g*p+b*d*M-h*R*M-_*d*S+h*g*S,V=b*g*m-_*R*m-b*d*x+h*R*x+_*d*y-h*g*y,G=i*L+s*O+l*N+c*V;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/G;return e[0]=L*I,e[1]=(R*x*c-g*y*c-R*l*M+s*y*M+g*l*S-s*x*S)*I,e[2]=(d*y*c-R*m*c+R*l*p-s*y*p-d*l*S+s*m*S)*I,e[3]=(g*m*c-d*x*c-g*l*p+s*x*p+d*l*M-s*m*M)*I,e[4]=O*I,e[5]=(_*y*c-b*x*c+b*l*M-i*y*M-_*l*S+i*x*S)*I,e[6]=(b*m*c-h*y*c-b*l*p+i*y*p+h*l*S-i*m*S)*I,e[7]=(h*x*c-_*m*c+_*l*p-i*x*p-h*l*M+i*m*M)*I,e[8]=N*I,e[9]=(b*g*c-_*R*c-b*s*M+i*R*M+_*s*S-i*g*S)*I,e[10]=(h*R*c-b*d*c+b*s*p-i*R*p-h*s*S+i*d*S)*I,e[11]=(_*d*c-h*g*c-_*s*p+i*g*p+h*s*M-i*d*M)*I,e[12]=V*I,e[13]=(_*R*l-b*g*l+b*s*x-i*R*x-_*s*y+i*g*y)*I,e[14]=(b*d*l-h*R*l-b*s*m+i*R*m+h*s*y-i*d*y)*I,e[15]=(h*g*l-_*d*l+_*s*m-i*g*m-h*s*x+i*d*x)*I,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,m=e.z,p=c*h,_=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,_*d+s,_*m-l*h,0,p*m-l*d,_*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,_=h+h,g=d+d,x=c*p,M=c*_,b=c*g,R=h*_,y=h*g,S=d*g,L=m*p,O=m*_,N=m*g,V=s.x,G=s.y,I=s.z;return l[0]=(1-(R+S))*V,l[1]=(M+N)*V,l[2]=(b-O)*V,l[3]=0,l[4]=(M-N)*G,l[5]=(1-(x+S))*G,l[6]=(y+L)*G,l[7]=0,l[8]=(b+O)*I,l[9]=(y-L)*I,l[10]=(1-(x+R))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=Wr.set(l[0],l[1],l[2]).length();const h=Wr.set(l[4],l[5],l[6]).length(),d=Wr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const p=1/c,_=1/h,g=1/d;return Ui.elements[0]*=p,Ui.elements[1]*=p,Ui.elements[2]*=p,Ui.elements[4]*=_,Ui.elements[5]*=_,Ui.elements[6]*=_,Ui.elements[8]*=g,Ui.elements[9]*=g,Ui.elements[10]*=g,i.setFromRotationMatrix(Ui),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=$i,m=!1){const p=this.elements,_=2*c/(i-e),g=2*c/(s-l),x=(i+e)/(i-e),M=(s+l)/(s-l);let b,R;if(m)b=c/(h-c),R=h*c/(h-c);else if(d===$i)b=-(h+c)/(h-c),R=-2*h*c/(h-c);else if(d===Kc)b=-h/(h-c),R=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=g,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=$i,m=!1){const p=this.elements,_=2/(i-e),g=2/(s-l),x=-(i+e)/(i-e),M=-(s+l)/(s-l);let b,R;if(m)b=1/(h-c),R=h/(h-c);else if(d===$i)b=-2/(h-c),R=-(h+c)/(h-c);else if(d===Kc)b=-1/(h-c),R=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=g,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=b,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Wr=new it,Ui=new tn,V2=new it(0,0,0),k2=new it(1,1,1),ss=new it,yc=new it,li=new it,Tx=new tn,Ax=new Gl;class Ii{constructor(e=0,i=0,s=0,l=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],_=l[9],g=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Te(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Te(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Tx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Ax.setFromEuler(this),this.setFromQuaternion(Ax,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class eS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let X2=0;const Rx=new it,Zr=new Gl,xa=new tn,Mc=new it,El=new it,j2=new it,q2=new Gl,wx=new it(1,0,0),Cx=new it(0,1,0),Dx=new it(0,0,1),Nx={type:"added"},Y2={type:"removed"},Kr={type:"childadded",child:null},ep={type:"childremoved",child:null};class An extends Eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=Hl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new it,i=new Ii,s=new Gl,l=new it(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new tn},normalMatrix:{value:new pe}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(wx,e)}rotateY(e){return this.rotateOnAxis(Cx,e)}rotateZ(e){return this.rotateOnAxis(Dx,e)}translateOnAxis(e,i){return Rx.copy(e).applyQuaternion(this.quaternion),this.position.add(Rx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(wx,e)}translateY(e){return this.translateOnAxis(Cx,e)}translateZ(e){return this.translateOnAxis(Dx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Mc.copy(e):Mc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(El,Mc,this.up):xa.lookAt(Mc,El,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),Zr.setFromRotationMatrix(xa),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nx),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Y2),ep.child=e,this.dispatchEvent(ep),ep.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nx),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,j2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,q2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const g=m[p];c(e.shapes,g)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),_=h(e.images),g=h(e.shapes),x=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}An.DEFAULT_UP=new it(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new it,Sa=new it,np=new it,ya=new it,Qr=new it,Jr=new it,Ux=new it,ip=new it,ap=new it,sp=new it,rp=new qe,op=new qe,lp=new qe;class Oi{constructor(e=new it,i=new it,s=new it){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Li.subVectors(e,i),l.cross(Li);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Li.subVectors(l,i),Sa.subVectors(s,i),np.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(Sa),m=Li.dot(np),p=Sa.dot(Sa),_=Sa.dot(np),g=h*p-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,M=(p*m-d*_)*x,b=(h*_-d*m)*x;return c.set(1-M-b,b,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,s,l,c,h,d,m){return this.getBarycoord(e,i,s,l,ya)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,ya.x),m.addScaledVector(h,ya.y),m.addScaledVector(d,ya.z),m)}static getInterpolatedAttribute(e,i,s,l,c,h){return rp.setScalar(0),op.setScalar(0),lp.setScalar(0),rp.fromBufferAttribute(e,i),op.fromBufferAttribute(e,s),lp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(rp,c.x),h.addScaledVector(op,c.y),h.addScaledVector(lp,c.z),h}static isFrontFacing(e,i,s,l){return Li.subVectors(s,i),Sa.subVectors(e,i),Li.cross(Sa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Oi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Oi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;Qr.subVectors(l,s),Jr.subVectors(c,s),ip.subVectors(e,s);const m=Qr.dot(ip),p=Jr.dot(ip);if(m<=0&&p<=0)return i.copy(s);ap.subVectors(e,l);const _=Qr.dot(ap),g=Jr.dot(ap);if(_>=0&&g<=_)return i.copy(l);const x=m*g-_*p;if(x<=0&&m>=0&&_<=0)return h=m/(m-_),i.copy(s).addScaledVector(Qr,h);sp.subVectors(e,c);const M=Qr.dot(sp),b=Jr.dot(sp);if(b>=0&&M<=b)return i.copy(c);const R=M*p-m*b;if(R<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(Jr,d);const y=_*b-M*g;if(y<=0&&g-_>=0&&M-b>=0)return Ux.subVectors(c,l),d=(g-_)/(g-_+(M-b)),i.copy(l).addScaledVector(Ux,d);const S=1/(y+R+x);return h=R*S,d=x*S,i.copy(s).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const nS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function up(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ve{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=N2(e,1),i=Te(i,0,1),s=Te(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=up(h,c,e+1/3),this.g=up(h,c,e),this.b=up(h,c,e-1/3)}return Ue.colorSpaceToWorking(this,l),this}setStyle(e,i=ci){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ci){const s=nS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Ue.workingToColorSpace(Bn.copy(this),e),Math.round(Te(Bn.r*255,0,255))*65536+Math.round(Te(Bn.g*255,0,255))*256+Math.round(Te(Bn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.workingToColorSpace(Bn.copy(this),i);const s=Bn.r,l=Bn.g,c=Bn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const _=(d+h)/2;if(d===h)m=0,p=0;else{const g=h-d;switch(p=_<=.5?g/(h+d):g/(2-h-d),h){case s:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-s)/g+2;break;case c:m=(s-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=_,e}getRGB(e,i=Ue.workingColorSpace){return Ue.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ci){Ue.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,s=Bn.g,l=Bn.b;return e!==ci?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+i,rs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(rs),e.getHSL(Ec);const s=jd(rs.h,Ec.h,i),l=jd(rs.s,Ec.s,i),c=jd(rs.l,Ec.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new ve;ve.NAMES=nS;let W2=0;class bo extends Eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W2++}),this.uuid=Hl(),this.name="",this.type="Material",this.blending=fo,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Up,this.blendDst=Lp,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(s.blending=this.blending),this.side!==ps&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Up&&(s.blendSrc=this.blendSrc),this.blendDst!==Lp&&(s.blendDst=this.blendDst),this.blendEquation!==Zs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vx&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class iS extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Um,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new it,bc=new we;let Z2=0;class di{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z2++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=xx,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)bc.fromBufferAttribute(this,i),bc.applyMatrix3(e),this.setXY(i,bc.x,bc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Sl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Jn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Sl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Sl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Sl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Sl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array),l=Jn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array),l=Jn(l,this.array),c=Jn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xx&&(e.usage=this.usage),e}}class aS extends di{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class sS extends di{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class $s extends di{constructor(e,i,s){super(new Float32Array(e),i,s)}}let K2=0;const bi=new tn,cp=new An,$r=new it,ui=new Aa,bl=new Aa,Tn=new it;class Ra extends Eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=Hl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($1(e)?sS:aS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new pe().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,s){return bi.makeTranslation(e,i,s),this.applyMatrix4(bi),this}scale(e,i,s){return bi.makeScale(e,i,s),this.applyMatrix4(bi),this}lookAt(e){return cp.lookAt(e),cp.updateMatrix(),this.applyMatrix4(cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $s(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Aa);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(e){const s=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];bl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ui.min,bl.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,bl.max),ui.expandByPoint(Tn)):(ui.expandByPoint(bl.min),ui.expandByPoint(bl.max))}ui.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Tn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)Tn.fromBufferAttribute(d,p),m&&($r.fromBufferAttribute(e,p),Tn.add($r)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let z=0;z<s.count;z++)d[z]=new it,m[z]=new it;const p=new it,_=new it,g=new it,x=new we,M=new we,b=new we,R=new it,y=new it;function S(z,A,C){p.fromBufferAttribute(s,z),_.fromBufferAttribute(s,A),g.fromBufferAttribute(s,C),x.fromBufferAttribute(c,z),M.fromBufferAttribute(c,A),b.fromBufferAttribute(c,C),_.sub(p),g.sub(p),M.sub(x),b.sub(x);const B=1/(M.x*b.y-b.x*M.y);isFinite(B)&&(R.copy(_).multiplyScalar(b.y).addScaledVector(g,-M.y).multiplyScalar(B),y.copy(g).multiplyScalar(M.x).addScaledVector(_,-b.x).multiplyScalar(B),d[z].add(R),d[A].add(R),d[C].add(R),m[z].add(y),m[A].add(y),m[C].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let z=0,A=L.length;z<A;++z){const C=L[z],B=C.start,Q=C.count;for(let rt=B,dt=B+Q;rt<dt;rt+=3)S(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const O=new it,N=new it,V=new it,G=new it;function I(z){V.fromBufferAttribute(l,z),G.copy(V);const A=d[z];O.copy(A),O.sub(V.multiplyScalar(V.dot(A))).normalize(),N.crossVectors(G,A);const B=N.dot(m[z])<0?-1:1;h.setXYZW(z,O.x,O.y,O.z,B)}for(let z=0,A=L.length;z<A;++z){const C=L[z],B=C.start,Q=C.count;for(let rt=B,dt=B+Q;rt<dt;rt+=3)I(e.getX(rt+0)),I(e.getX(rt+1)),I(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new di(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new it,c=new it,h=new it,d=new it,m=new it,p=new it,_=new it,g=new it;if(e)for(let x=0,M=e.count;x<M;x+=3){const b=e.getX(x+0),R=e.getX(x+1),y=e.getX(x+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,R),p.fromBufferAttribute(s,y),d.add(_),m.add(_),p.add(_),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(R,m.x,m.y,m.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,m){const p=d.array,_=d.itemSize,g=d.normalized,x=new p.constructor(m.length*_);let M=0,b=0;for(let R=0,y=m.length;R<y;R++){d.isInterleavedBufferAttribute?M=m[R]*d.data.stride+d.offset:M=m[R]*_;for(let S=0;S<_;S++)x[b++]=p[M++]}return new di(x,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ra,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,g=p.length;_<g;_++){const x=p[_],M=e(x,s);m.push(M)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let g=0,x=p.length;g<x;g++){const M=p[g];_.push(M.toJSON(e.data))}_.length>0&&(l[m]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=e.morphAttributes;for(const p in c){const _=[],g=c[p];for(let x=0,M=g.length;x<M;x++)_.push(g[x].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,_=h.length;p<_;p++){const g=h[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lx=new tn,Vs=new G2,Tc=new Vl,Ox=new it,Ac=new it,Rc=new it,wc=new it,fp=new it,Cc=new it,Px=new it,Dc=new it;class xn extends An{constructor(e=new Ra,i=new iS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Cc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],g=c[m];_!==0&&(fp.fromBufferAttribute(g,e),h?Cc.addScaledVector(fp,_):Cc.addScaledVector(fp.sub(i),_))}i.add(Cc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Tc.copy(s.boundingSphere),Tc.applyMatrix4(c),Vs.copy(e.ray).recast(e.near),!(Tc.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Tc,Ox)===null||Vs.origin.distanceToSquared(Ox)>(e.far-e.near)**2))&&(Lx.copy(c).invert(),Vs.copy(e.ray).applyMatrix4(Lx),!(s.boundingBox!==null&&Vs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Vs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,x=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,R=x.length;b<R;b++){const y=x[b],S=h[y.materialIndex],L=Math.max(y.start,M.start),O=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let N=L,V=O;N<V;N+=3){const G=d.getX(N),I=d.getX(N+1),z=d.getX(N+2);l=Nc(this,S,e,s,p,_,g,G,I,z),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let y=b,S=R;y<S;y+=3){const L=d.getX(y),O=d.getX(y+1),N=d.getX(y+2);l=Nc(this,h,e,s,p,_,g,L,O,N),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,R=x.length;b<R;b++){const y=x[b],S=h[y.materialIndex],L=Math.max(y.start,M.start),O=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let N=L,V=O;N<V;N+=3){const G=N,I=N+1,z=N+2;l=Nc(this,S,e,s,p,_,g,G,I,z),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),R=Math.min(m.count,M.start+M.count);for(let y=b,S=R;y<S;y+=3){const L=y,O=y+1,N=y+2;l=Nc(this,h,e,s,p,_,g,L,O,N),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function Q2(o,e,i,s,l,c,h,d){let m;if(e.side===jn?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,e.side===ps,d),m===null)return null;Dc.copy(d),Dc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Dc);return p<i.near||p>i.far?null:{distance:p,point:Dc.clone(),object:o}}function Nc(o,e,i,s,l,c,h,d,m,p){o.getVertexPosition(d,Ac),o.getVertexPosition(m,Rc),o.getVertexPosition(p,wc);const _=Q2(o,e,i,s,Ac,Rc,wc,Px);if(_){const g=new it;Oi.getBarycoord(Px,Ac,Rc,wc,g),l&&(_.uv=Oi.getInterpolatedAttribute(l,d,m,p,g,new we)),c&&(_.uv1=Oi.getInterpolatedAttribute(c,d,m,p,g,new we)),h&&(_.normal=Oi.getInterpolatedAttribute(h,d,m,p,g,new it),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new it,materialIndex:0};Oi.getNormal(Ac,Rc,wc,x.normal),_.face=x,_.barycoord=g}return _}class To extends Ra{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],_=[],g=[];let x=0,M=0;b("z","y","x",-1,-1,s,i,e,h,c,0),b("z","y","x",1,-1,s,i,-e,h,c,1),b("x","z","y",1,1,e,s,i,l,h,2),b("x","z","y",1,-1,e,s,-i,l,h,3),b("x","y","z",1,-1,e,i,s,l,c,4),b("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new $s(p,3)),this.setAttribute("normal",new $s(_,3)),this.setAttribute("uv",new $s(g,2));function b(R,y,S,L,O,N,V,G,I,z,A){const C=N/I,B=V/z,Q=N/2,rt=V/2,dt=G/2,ft=I+1,q=z+1;let ut=0,K=0;const vt=new it;for(let St=0;St<q;St++){const Gt=St*B-rt;for(let oe=0;oe<ft;oe++){const Ae=oe*C-Q;vt[R]=Ae*L,vt[y]=Gt*O,vt[S]=dt,p.push(vt.x,vt.y,vt.z),vt[R]=0,vt[y]=0,vt[S]=G>0?1:-1,_.push(vt.x,vt.y,vt.z),g.push(oe/I),g.push(1-St/z),ut+=1}}for(let St=0;St<z;St++)for(let Gt=0;Gt<I;Gt++){const oe=x+Gt+ft*St,Ae=x+Gt+ft*(St+1),H=x+(Gt+1)+ft*(St+1),ct=x+(Gt+1)+ft*St;m.push(oe,Ae,ct),m.push(Ae,H,ct),K+=6}d.addGroup(M,K,A),M+=K,x+=ut}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const s=Mo(o[i]);for(const l in s)e[l]=s[l]}return e}function J2(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function rS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const $2={clone:Mo,merge:Xn};var tb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tb,this.fragmentShader=eb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=J2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class oS extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const os=new it,zx=new we,Ix=new we;class fi extends oS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=xm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xm*2*Math.atan(Math.tan(Xd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,i){return this.getViewBounds(e,zx,Ix),i.subVectors(Ix,zx)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Xd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class nb extends An{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new fi(to,eo,e,i);l.layers=this.layers,this.add(l);const c=new fi(to,eo,e,i);c.layers=this.layers,this.add(c);const h=new fi(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new fi(to,eo,e,i);d.layers=this.layers,this.add(d);const m=new fi(to,eo,e,i);m.layers=this.layers,this.add(m);const p=new fi(to,eo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(e===$i)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Kc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,_]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(g,x,M),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class lS extends qn{constructor(e=[],i=xo,s,l,c,h,d,m,p,_){super(e,i,s,l,c,h,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ib extends er{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new lS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new To(5,5,5),c=new ms({name:"CubemapFromEquirect",uniforms:Mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:jn,blending:fs});c.uniforms.tEquirect.value=i;const h=new xn(l,c),d=i.minFilter;return i.minFilter===Js&&(i.minFilter=Qi),new nb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class uo extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ab={type:"move"};class hp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const R of e.hand.values()){const y=i.getJointPose(R,s),S=this._getHandJoint(p,R);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],x=_.position.distanceTo(g.position),M=.02,b=.005;p.inputState.pinching&&x>M+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=M-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ab)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new uo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class uS extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class sb extends qn{constructor(e=null,i=1,s=1,l,c,h,d,m,p=hi,_=hi,g,x){super(null,h,d,m,p,_,l,c,g,x),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bx extends di{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const no=new tn,Fx=new tn,Uc=[],Hx=new Aa,rb=new tn,Tl=new xn,Al=new Vl;class ob extends xn{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Bx(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,rb)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,no),Hx.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(Hx)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,no),Al.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Al)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,h=e*c+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Tl.geometry=this.geometry,Tl.material=this.material,Tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(s),e.ray.intersectsSphere(Al)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,no),Fx.multiplyMatrices(s,no),Tl.matrixWorld=Fx,Tl.raycast(e,Uc);for(let h=0,d=Uc.length;h<d;h++){const m=Uc[h];m.instanceId=c,m.object=this,i.push(m)}Uc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new Bx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new sb(new Float32Array(l*this.count),l,this.count,zm,Ji));const c=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=l*e;c[m]=d,c.set(s,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dp=new it,lb=new it,ub=new pe;class Ys{constructor(e=new it(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=dp.subVectors(s,i).cross(lb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(dp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||ub.getNormalMatrix(e),l=this.coplanarPoint(dp).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new Vl,cb=new we(.5,.5),Lc=new it;class Vm{constructor(e=new Ys,i=new Ys,s=new Ys,l=new Ys,c=new Ys,h=new Ys){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=$i,s=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],m=c[2],p=c[3],_=c[4],g=c[5],x=c[6],M=c[7],b=c[8],R=c[9],y=c[10],S=c[11],L=c[12],O=c[13],N=c[14],V=c[15];if(l[0].setComponents(p-h,M-_,S-b,V-L).normalize(),l[1].setComponents(p+h,M+_,S+b,V+L).normalize(),l[2].setComponents(p+d,M+g,S+R,V+O).normalize(),l[3].setComponents(p-d,M-g,S-R,V-O).normalize(),s)l[4].setComponents(m,x,y,N).normalize(),l[5].setComponents(p-m,M-x,S-y,V-N).normalize();else if(l[4].setComponents(p-m,M-x,S-y,V-N).normalize(),i===$i)l[5].setComponents(p+m,M+x,S+y,V+N).normalize();else if(i===Kc)l[5].setComponents(m,x,y,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);const i=cb.distanceTo(e.center);return ks.radius=.7071067811865476+i,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Lc.x=l.normal.x>0?e.max.x:e.min.x,Lc.y=l.normal.y>0?e.max.y:e.min.y,Lc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cS extends qn{constructor(e,i,s=tr,l,c,h,d=hi,m=hi,p,_=Pl,g=1){if(_!==Pl&&_!==zl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,l,c,h,d,m,_,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class fS extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nf extends Ra{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,_=m+1,g=e/d,x=i/m,M=[],b=[],R=[],y=[];for(let S=0;S<_;S++){const L=S*x-h;for(let O=0;O<p;O++){const N=O*g-c;b.push(N,-L,0),R.push(0,0,1),y.push(O/d),y.push(1-S/m)}}for(let S=0;S<m;S++)for(let L=0;L<d;L++){const O=L+p*S,N=L+p*(S+1),V=L+1+p*(S+1),G=L+1+p*S;M.push(O,N,G),M.push(N,V,G)}this.setIndex(M),this.setAttribute("position",new $s(b,3)),this.setAttribute("normal",new $s(R,3)),this.setAttribute("uv",new $s(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nf(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bl extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hm,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fb extends Bl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hb extends bo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hm,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Um,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class db extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pb extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class km extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class mb extends km{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const pp=new tn,Gx=new it,Vx=new it;class hS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=ta,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vm,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Gx.setFromMatrixPosition(e.matrixWorld),i.position.copy(Gx),Vx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Vx),i.updateMatrixWorld(),pp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(pp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kx=new tn,Rl=new it,mp=new it;class gb extends hS{constructor(){super(new fi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new it(1,0,0),new it(-1,0,0),new it(0,0,1),new it(0,0,-1),new it(0,1,0),new it(0,-1,0)],this._cubeUps=[new it(0,1,0),new it(0,1,0),new it(0,1,0),new it(0,1,0),new it(0,0,1),new it(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),Rl.setFromMatrixPosition(e.matrixWorld),s.position.copy(Rl),mp.copy(s.position),mp.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(mp),s.updateMatrixWorld(),l.makeTranslation(-Rl.x,-Rl.y,-Rl.z),kx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kx,s.coordinateSystem,s.reversedDepth)}}class _b extends km{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new gb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class dS extends oS{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class vb extends hS{constructor(){super(new dS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xb extends km{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new vb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Sb extends fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class yb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function Xx(o,e,i,s){const l=Mb(s);switch(i){case Z1:return o*e;case zm:return o*e/l.components*l.byteLength;case Im:return o*e/l.components*l.byteLength;case Q1:return o*e*2/l.components*l.byteLength;case Bm:return o*e*2/l.components*l.byteLength;case K1:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case Fm:return o*e*4/l.components*l.byteLength;case kc:case Xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case jc:case qc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case qp:case Wp:return Math.max(o,16)*Math.max(e,8)/4;case jp:case Yp:return Math.max(o,8)*Math.max(e,8)/2;case Zp:case Kp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Qp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Jp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case tm:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case em:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case nm:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case im:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case am:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case sm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case rm:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case om:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case lm:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case um:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case cm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case fm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case hm:case dm:case pm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case mm:case gm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case _m:case vm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Mb(o){switch(o){case ta:case j1:return{byteLength:1,components:1};case Ll:case q1:case Fl:return{byteLength:2,components:1};case Om:case Pm:return{byteLength:2,components:4};case tr:case Lm:case Ji:return{byteLength:4,components:1};case Y1:case W1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nm);function pS(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Eb(o){const e=new WeakMap;function i(d,m){const p=d.array,_=d.usage,g=p.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,p,_),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,m,p){const _=m.array,g=m.updateRanges;if(o.bindBuffer(p,d),g.length===0)o.bufferSubData(p,0,_);else{g.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<g.length;M++){const b=g[x],R=g[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++x,g[x]=R)}g.length=x+1;for(let M=0,b=g.length;M<b;M++){const R=g[M];o.bufferSubData(p,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tb=`#ifdef USE_ALPHAHASH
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
#endif`,Ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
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
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ub=`#ifdef USE_BATCHING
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
#endif`,Lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,Bb=`#ifdef USE_BUMPMAP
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yb=`#define PI 3.141592653589793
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
} // validated`,Wb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tT="gl_FragColor = linearToOutputTexel( gl_FragColor );",eT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nT=`#ifdef USE_ENVMAP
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
#endif`,iT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,aT=`#ifdef USE_ENVMAP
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
#endif`,sT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rT=`#ifdef USE_ENVMAP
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
#endif`,oT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fT=`#ifdef USE_GRADIENTMAP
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
}`,hT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mT=`uniform bool receiveShadow;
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
#endif`,gT=`#ifdef USE_ENVMAP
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
#endif`,_T=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ST=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yT=`PhysicalMaterial material;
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
#endif`,MT=`struct PhysicalMaterial {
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
}`,ET=`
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
#endif`,bT=`#if defined( RE_IndirectDiffuse )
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
#endif`,TT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LT=`#if defined( USE_POINTS_UV )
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
#endif`,OT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FT=`#ifdef USE_MORPHTARGETS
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
#endif`,HT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qT=`#ifdef USE_NORMALMAP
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
#endif`,YT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$T=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,rA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lA=`float getShadowMask() {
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
}`,uA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cA=`#ifdef USE_SKINNING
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
#endif`,fA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hA=`#ifdef USE_SKINNING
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
#endif`,dA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_A=`#ifdef USE_TRANSMISSION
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
#endif`,vA=`#ifdef USE_TRANSMISSION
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
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const EA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bA=`uniform sampler2D t2D;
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
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`#include <common>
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
}`,DA=`#if DEPTH_PACKING == 3200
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
}`,NA=`#define DISTANCE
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
}`,UA=`#define DISTANCE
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
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PA=`uniform float scale;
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
}`,zA=`uniform vec3 diffuse;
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
}`,IA=`#include <common>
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
}`,BA=`uniform vec3 diffuse;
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
}`,FA=`#define LAMBERT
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
}`,HA=`#define LAMBERT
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
}`,GA=`#define MATCAP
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
}`,VA=`#define MATCAP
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
}`,kA=`#define NORMAL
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
}`,XA=`#define NORMAL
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
}`,jA=`#define PHONG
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
}`,qA=`#define PHONG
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
}`,YA=`#define STANDARD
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
}`,WA=`#define STANDARD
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
}`,ZA=`#define TOON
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
}`,KA=`#define TOON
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
}`,QA=`uniform float size;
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
}`,JA=`uniform vec3 diffuse;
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
}`,$A=`#include <common>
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
}`,t3=`uniform vec3 color;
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
}`,e3=`uniform float rotation;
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
}`,n3=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:bb,alphahash_pars_fragment:Tb,alphamap_fragment:Ab,alphamap_pars_fragment:Rb,alphatest_fragment:wb,alphatest_pars_fragment:Cb,aomap_fragment:Db,aomap_pars_fragment:Nb,batching_pars_vertex:Ub,batching_vertex:Lb,begin_vertex:Ob,beginnormal_vertex:Pb,bsdfs:zb,iridescence_fragment:Ib,bumpmap_pars_fragment:Bb,clipping_planes_fragment:Fb,clipping_planes_pars_fragment:Hb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:Vb,color_fragment:kb,color_pars_fragment:Xb,color_pars_vertex:jb,color_vertex:qb,common:Yb,cube_uv_reflection_fragment:Wb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:Kb,displacementmap_vertex:Qb,emissivemap_fragment:Jb,emissivemap_pars_fragment:$b,colorspace_fragment:tT,colorspace_pars_fragment:eT,envmap_fragment:nT,envmap_common_pars_fragment:iT,envmap_pars_fragment:aT,envmap_pars_vertex:sT,envmap_physical_pars_fragment:gT,envmap_vertex:rT,fog_vertex:oT,fog_pars_vertex:lT,fog_fragment:uT,fog_pars_fragment:cT,gradientmap_pars_fragment:fT,lightmap_pars_fragment:hT,lights_lambert_fragment:dT,lights_lambert_pars_fragment:pT,lights_pars_begin:mT,lights_toon_fragment:_T,lights_toon_pars_fragment:vT,lights_phong_fragment:xT,lights_phong_pars_fragment:ST,lights_physical_fragment:yT,lights_physical_pars_fragment:MT,lights_fragment_begin:ET,lights_fragment_maps:bT,lights_fragment_end:TT,logdepthbuf_fragment:AT,logdepthbuf_pars_fragment:RT,logdepthbuf_pars_vertex:wT,logdepthbuf_vertex:CT,map_fragment:DT,map_pars_fragment:NT,map_particle_fragment:UT,map_particle_pars_fragment:LT,metalnessmap_fragment:OT,metalnessmap_pars_fragment:PT,morphinstance_vertex:zT,morphcolor_vertex:IT,morphnormal_vertex:BT,morphtarget_pars_vertex:FT,morphtarget_vertex:HT,normal_fragment_begin:GT,normal_fragment_maps:VT,normal_pars_fragment:kT,normal_pars_vertex:XT,normal_vertex:jT,normalmap_pars_fragment:qT,clearcoat_normal_fragment_begin:YT,clearcoat_normal_fragment_maps:WT,clearcoat_pars_fragment:ZT,iridescence_pars_fragment:KT,opaque_fragment:QT,packing:JT,premultiplied_alpha_fragment:$T,project_vertex:tA,dithering_fragment:eA,dithering_pars_fragment:nA,roughnessmap_fragment:iA,roughnessmap_pars_fragment:aA,shadowmap_pars_fragment:sA,shadowmap_pars_vertex:rA,shadowmap_vertex:oA,shadowmask_pars_fragment:lA,skinbase_vertex:uA,skinning_pars_vertex:cA,skinning_vertex:fA,skinnormal_vertex:hA,specularmap_fragment:dA,specularmap_pars_fragment:pA,tonemapping_fragment:mA,tonemapping_pars_fragment:gA,transmission_fragment:_A,transmission_pars_fragment:vA,uv_pars_fragment:xA,uv_pars_vertex:SA,uv_vertex:yA,worldpos_vertex:MA,background_vert:EA,background_frag:bA,backgroundCube_vert:TA,backgroundCube_frag:AA,cube_vert:RA,cube_frag:wA,depth_vert:CA,depth_frag:DA,distanceRGBA_vert:NA,distanceRGBA_frag:UA,equirect_vert:LA,equirect_frag:OA,linedashed_vert:PA,linedashed_frag:zA,meshbasic_vert:IA,meshbasic_frag:BA,meshlambert_vert:FA,meshlambert_frag:HA,meshmatcap_vert:GA,meshmatcap_frag:VA,meshnormal_vert:kA,meshnormal_frag:XA,meshphong_vert:jA,meshphong_frag:qA,meshphysical_vert:YA,meshphysical_frag:WA,meshtoon_vert:ZA,meshtoon_frag:KA,points_vert:QA,points_frag:JA,shadow_vert:$A,shadow_frag:t3,sprite_vert:e3,sprite_frag:n3},It={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Ki={basic:{uniforms:Xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ve(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Xn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Xn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Xn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ve(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Xn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Xn([It.points,It.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Xn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Xn([It.common,It.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Xn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Xn([It.sprite,It.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Xn([It.common,It.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Xn([It.lights,It.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ki.physical={uniforms:Xn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Oc={r:0,b:0,g:0},Xs=new Ii,i3=new tn;function a3(o,e,i,s,l,c,h){const d=new ve(0);let m=c===!0?0:1,p,_,g=null,x=0,M=null;function b(O){let N=O.isScene===!0?O.background:null;return N&&N.isTexture&&(N=(O.backgroundBlurriness>0?i:e).get(N)),N}function R(O){let N=!1;const V=b(O);V===null?S(d,m):V&&V.isColor&&(S(V,1),N=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,h):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(O,N){const V=b(N);V&&(V.isCubeTexture||V.mapping===ef)?(_===void 0&&(_=new xn(new To(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:Mo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(G,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Xs.copy(N.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),_.material.uniforms.envMap.value=V,_.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(i3.makeRotationFromEuler(Xs)),_.material.toneMapped=Ue.getTransfer(V.colorSpace)!==je,(g!==V||x!==V.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=V,x=V.version,M=o.toneMapping),_.layers.enableAll(),O.unshift(_,_.geometry,_.material,0,0,null)):V&&V.isTexture&&(p===void 0&&(p=new xn(new nf(2,2),new ms({name:"BackgroundMaterial",uniforms:Mo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=V,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Ue.getTransfer(V.colorSpace)!==je,V.matrixAutoUpdate===!0&&V.updateMatrix(),p.material.uniforms.uvTransform.value.copy(V.matrix),(g!==V||x!==V.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,g=V,x=V.version,M=o.toneMapping),p.layers.enableAll(),O.unshift(p,p.geometry,p.material,0,0,null))}function S(O,N){O.getRGB(Oc,rS(o)),s.buffers.color.setClear(Oc.r,Oc.g,Oc.b,N,h)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,N=1){d.set(O),m=N,S(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(O){m=O,S(d,m)},render:R,addToRenderList:y,dispose:L}}function s3(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,h=!1;function d(C,B,Q,rt,dt){let ft=!1;const q=g(rt,Q,B);c!==q&&(c=q,p(c.object)),ft=M(C,rt,Q,dt),ft&&b(C,rt,Q,dt),dt!==null&&e.update(dt,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,N(C,B,Q,rt),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function m(){return o.createVertexArray()}function p(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function g(C,B,Q){const rt=Q.wireframe===!0;let dt=s[C.id];dt===void 0&&(dt={},s[C.id]=dt);let ft=dt[B.id];ft===void 0&&(ft={},dt[B.id]=ft);let q=ft[rt];return q===void 0&&(q=x(m()),ft[rt]=q),q}function x(C){const B=[],Q=[],rt=[];for(let dt=0;dt<i;dt++)B[dt]=0,Q[dt]=0,rt[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Q,attributeDivisors:rt,object:C,attributes:{},index:null}}function M(C,B,Q,rt){const dt=c.attributes,ft=B.attributes;let q=0;const ut=Q.getAttributes();for(const K in ut)if(ut[K].location>=0){const St=dt[K];let Gt=ft[K];if(Gt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Gt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Gt=C.instanceColor)),St===void 0||St.attribute!==Gt||Gt&&St.data!==Gt.data)return!0;q++}return c.attributesNum!==q||c.index!==rt}function b(C,B,Q,rt){const dt={},ft=B.attributes;let q=0;const ut=Q.getAttributes();for(const K in ut)if(ut[K].location>=0){let St=ft[K];St===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Gt={};Gt.attribute=St,St&&St.data&&(Gt.data=St.data),dt[K]=Gt,q++}c.attributes=dt,c.attributesNum=q,c.index=rt}function R(){const C=c.newAttributes;for(let B=0,Q=C.length;B<Q;B++)C[B]=0}function y(C){S(C,0)}function S(C,B){const Q=c.newAttributes,rt=c.enabledAttributes,dt=c.attributeDivisors;Q[C]=1,rt[C]===0&&(o.enableVertexAttribArray(C),rt[C]=1),dt[C]!==B&&(o.vertexAttribDivisor(C,B),dt[C]=B)}function L(){const C=c.newAttributes,B=c.enabledAttributes;for(let Q=0,rt=B.length;Q<rt;Q++)B[Q]!==C[Q]&&(o.disableVertexAttribArray(Q),B[Q]=0)}function O(C,B,Q,rt,dt,ft,q){q===!0?o.vertexAttribIPointer(C,B,Q,dt,ft):o.vertexAttribPointer(C,B,Q,rt,dt,ft)}function N(C,B,Q,rt){R();const dt=rt.attributes,ft=Q.getAttributes(),q=B.defaultAttributeValues;for(const ut in ft){const K=ft[ut];if(K.location>=0){let vt=dt[ut];if(vt===void 0&&(ut==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),ut==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){const St=vt.normalized,Gt=vt.itemSize,oe=e.get(vt);if(oe===void 0)continue;const Ae=oe.buffer,H=oe.type,ct=oe.bytesPerElement,tt=H===o.INT||H===o.UNSIGNED_INT||vt.gpuType===Lm;if(vt.isInterleavedBufferAttribute){const st=vt.data,Mt=st.stride,Ut=vt.offset;if(st.isInstancedInterleavedBuffer){for(let Rt=0;Rt<K.locationSize;Rt++)S(K.location+Rt,st.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<K.locationSize;Rt++)y(K.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,Ae);for(let Rt=0;Rt<K.locationSize;Rt++)O(K.location+Rt,Gt/K.locationSize,H,St,Mt*ct,(Ut+Gt/K.locationSize*Rt)*ct,tt)}else{if(vt.isInstancedBufferAttribute){for(let st=0;st<K.locationSize;st++)S(K.location+st,vt.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let st=0;st<K.locationSize;st++)y(K.location+st);o.bindBuffer(o.ARRAY_BUFFER,Ae);for(let st=0;st<K.locationSize;st++)O(K.location+st,Gt/K.locationSize,H,St,Gt*ct,Gt/K.locationSize*st*ct,tt)}}else if(q!==void 0){const St=q[ut];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(K.location,St);break;case 3:o.vertexAttrib3fv(K.location,St);break;case 4:o.vertexAttrib4fv(K.location,St);break;default:o.vertexAttrib1fv(K.location,St)}}}}L()}function V(){z();for(const C in s){const B=s[C];for(const Q in B){const rt=B[Q];for(const dt in rt)_(rt[dt].object),delete rt[dt];delete B[Q]}delete s[C]}}function G(C){if(s[C.id]===void 0)return;const B=s[C.id];for(const Q in B){const rt=B[Q];for(const dt in rt)_(rt[dt].object),delete rt[dt];delete B[Q]}delete s[C.id]}function I(C){for(const B in s){const Q=s[B];if(Q[C.id]===void 0)continue;const rt=Q[C.id];for(const dt in rt)_(rt[dt].object),delete rt[dt];delete Q[C.id]}}function z(){A(),h=!0,c!==l&&(c=l,p(c.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:z,resetDefaultState:A,dispose:V,releaseStatesOfGeometry:G,releaseStatesOfProgram:I,initAttributes:R,enableAttribute:y,disableUnusedAttributes:L}}function r3(o,e,i){let s;function l(p){s=p}function c(p,_){o.drawArrays(s,p,_),i.update(_,s,1)}function h(p,_,g){g!==0&&(o.drawArraysInstanced(s,p,_,g),i.update(_,s,g))}function d(p,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,_,0,g);let M=0;for(let b=0;b<g;b++)M+=_[b];i.update(M,s,1)}function m(p,_,g,x){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<p.length;b++)h(p[b],_[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(s,p,0,_,0,x,0,g);let b=0;for(let R=0;R<g;R++)b+=_[R]*x[R];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function o3(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(I){return!(I!==Pi&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const z=I===Fl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ta&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ji&&!z)}function m(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:L,maxVaryings:O,maxFragmentUniforms:N,vertexTextures:V,maxSamples:G}}function l3(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new Ys,d=new pe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const M=g.length!==0||x||s!==0||l;return l=x,s=g.length,M},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,M){const b=g.clippingPlanes,R=g.clipIntersection,y=g.clipShadows,S=o.get(g);if(!l||b===null||b.length===0||c&&!y)c?_(null):p();else{const L=c?0:s,O=L*4;let N=S.clippingState||null;m.value=N,N=_(b,x,O,M);for(let V=0;V!==O;++V)N[V]=i[V];S.clippingState=N,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(g,x,M,b){const R=g!==null?g.length:0;let y=null;if(R!==0){if(y=m.value,b!==!0||y===null){const S=M+R*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<S)&&(y=new Float32Array(S));for(let O=0,N=M;O!==R;++O,N+=4)h.copy(g[O]).applyMatrix4(L,d),h.normal.toArray(y,N),y[N+3]=h.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,y}}function u3(o){let e=new WeakMap;function i(h,d){return d===Gp?h.mapping=xo:d===Vp&&(h.mapping=So),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Gp||d===Vp)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new ib(m.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const co=4,jx=[.125,.215,.35,.446,.526,.582],Ks=20,gp=new dS,qx=new ve;let _p=null,vp=0,xp=0,Sp=!1;const Ws=(1+Math.sqrt(5))/2,io=1/Ws,Yx=[new it(-Ws,io,0),new it(Ws,io,0),new it(-io,0,Ws),new it(io,0,Ws),new it(0,Ws,-io),new it(0,Ws,io),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],c3=new it;class Sm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=c3}=c;_p=this._renderer.getRenderTarget(),vp=this._renderer.getActiveCubeFace(),xp=this._renderer.getActiveMipmapLevel(),Sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_p,vp,xp),this._renderer.xr.enabled=Sp,e.scissorTest=!1,Pc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===xo||e.mapping===So?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_p=this._renderer.getRenderTarget(),vp=this._renderer.getActiveCubeFace(),xp=this._renderer.getActiveMipmapLevel(),Sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Fl,format:Pi,colorSpace:yo,depthBuffer:!1},l=Wx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wx(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f3(c)),this._blurMaterial=h3(c,e,i)}return l}_compileMaterial(e){const i=new xn(this._lodPlanes[0],e);this._renderer.compile(i,gp)}_sceneToCubeUV(e,i,s,l,c){const m=new fi(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,M=g.toneMapping;g.getClearColor(qx),g.toneMapping=hs,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const R=new iS({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),y=new xn(new To,R);let S=!1;const L=e.background;L?L.isColor&&(R.color.copy(L),e.background=null,S=!0):(R.color.copy(qx),S=!0);for(let O=0;O<6;O++){const N=O%3;N===0?(m.up.set(0,p[O],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+_[O],c.y,c.z)):N===1?(m.up.set(0,0,p[O]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+_[O],c.z)):(m.up.set(0,p[O],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+_[O]));const V=this._cubeSize;Pc(l,N*V,O>2?V:0,V,V),g.setRenderTarget(l),S&&g.render(y,m),g.render(e,m)}y.geometry.dispose(),y.material.dispose(),g.toneMapping=M,g.autoClear=x,e.background=L}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===xo||e.mapping===So;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new xn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const m=this._cubeSize;Pc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,gp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Yx[(l-c-1)%Yx.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new xn(this._lodPlanes[l],p),x=p.uniforms,M=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Ks-1),R=c/b,y=isFinite(c)?1+Math.floor(_*R):Ks;y>Ks&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ks}`);const S=[];let L=0;for(let I=0;I<Ks;++I){const z=I/R,A=Math.exp(-z*z/2);S.push(A),I===0?L+=A:I<y&&(L+=2*A)}for(let I=0;I<S.length;I++)S[I]=S[I]/L;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:O}=this;x.dTheta.value=b,x.mipInt.value=O-s;const N=this._sizeLods[l],V=3*N*(l>O-co?l-O+co:0),G=4*(this._cubeSize-N);Pc(i,V,G,3*N,2*N),m.setRenderTarget(i),m.render(g,gp)}}function f3(o){const e=[],i=[],s=[];let l=o;const c=o-co+1+jx.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-co?m=jx[h-o+co-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),_=-p,g=1+p,x=[_,_,g,_,g,g,_,_,g,g,_,g],M=6,b=6,R=3,y=2,S=1,L=new Float32Array(R*b*M),O=new Float32Array(y*b*M),N=new Float32Array(S*b*M);for(let G=0;G<M;G++){const I=G%3*2/3-1,z=G>2?0:-1,A=[I,z,0,I+2/3,z,0,I+2/3,z+1,0,I,z,0,I+2/3,z+1,0,I,z+1,0];L.set(A,R*b*G),O.set(x,y*b*G);const C=[G,G,G,G,G,G];N.set(C,S*b*G)}const V=new Ra;V.setAttribute("position",new di(L,R)),V.setAttribute("uv",new di(O,y)),V.setAttribute("faceIndex",new di(N,S)),e.push(V),l>co&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Wx(o,e,i){const s=new er(o,e,i);return s.texture.mapping=ef,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Pc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function h3(o,e,i){const s=new Float32Array(Ks),l=new it(0,1,0);return new ms({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Xm(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Zx(){return new ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xm(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Kx(){return new ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Xm(){return`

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
	`}function d3(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===Gp||m===Vp,_=m===xo||m===So;if(p||_){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Sm(o)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Sm(o)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let m=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function p3(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Il("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function m3(o,e,i,s){const l={},c=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);x.removeEventListener("dispose",h),delete l[x.id];const M=c.get(x);M&&(e.remove(M),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function m(g){const x=g.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function p(g){const x=[],M=g.index,b=g.attributes.position;let R=0;if(M!==null){const L=M.array;R=M.version;for(let O=0,N=L.length;O<N;O+=3){const V=L[O+0],G=L[O+1],I=L[O+2];x.push(V,G,G,I,I,V)}}else if(b!==void 0){const L=b.array;R=b.version;for(let O=0,N=L.length/3-1;O<N;O+=3){const V=O+0,G=O+1,I=O+2;x.push(V,G,G,I,I,V)}}else return;const y=new($1(x)?sS:aS)(x,1);y.version=R;const S=c.get(g);S&&e.remove(S),c.set(g,y)}function _(g){const x=c.get(g);if(x){const M=g.index;M!==null&&x.version<M.version&&p(g)}else p(g);return c.get(g)}return{get:d,update:m,getWireframeAttribute:_}}function g3(o,e,i){let s;function l(x){s=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function m(x,M){o.drawElements(s,M,c,x*h),i.update(M,s,1)}function p(x,M,b){b!==0&&(o.drawElementsInstanced(s,M,c,x*h,b),i.update(M,s,b))}function _(x,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,c,x,0,b);let y=0;for(let S=0;S<b;S++)y+=M[S];i.update(y,s,1)}function g(x,M,b,R){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)p(x[S]/h,M[S],R[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,c,x,0,R,0,b);let S=0;for(let L=0;L<b;L++)S+=M[L]*R[L];i.update(S,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function _3(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function v3(o,e,i){const s=new WeakMap,l=new qe;function c(h,d,m){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let A=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",A)};x!==void 0&&x.texture.dispose();const M=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,R=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],S=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let O=0;M===!0&&(O=1),b===!0&&(O=2),R===!0&&(O=3);let N=d.attributes.position.count*O,V=1;N>e.maxTextureSize&&(V=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const G=new Float32Array(N*V*4*g),I=new tS(G,N,V,g);I.type=Ji,I.needsUpdate=!0;const z=O*4;for(let C=0;C<g;C++){const B=y[C],Q=S[C],rt=L[C],dt=N*V*4*C;for(let ft=0;ft<B.count;ft++){const q=ft*z;M===!0&&(l.fromBufferAttribute(B,ft),G[dt+q+0]=l.x,G[dt+q+1]=l.y,G[dt+q+2]=l.z,G[dt+q+3]=0),b===!0&&(l.fromBufferAttribute(Q,ft),G[dt+q+4]=l.x,G[dt+q+5]=l.y,G[dt+q+6]=l.z,G[dt+q+7]=0),R===!0&&(l.fromBufferAttribute(rt,ft),G[dt+q+8]=l.x,G[dt+q+9]=l.y,G[dt+q+10]=l.z,G[dt+q+11]=rt.itemSize===4?l.w:1)}}x={count:g,texture:I,size:new we(N,V)},s.set(d,x),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let M=0;for(let R=0;R<p.length;R++)M+=p[R];const b=d.morphTargetsRelative?1:1-M;m.getUniforms().setValue(o,"morphTargetBaseInfluence",b),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function x3(o,e,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,_=m.geometry,g=e.get(m,_);if(l.get(g)!==p&&(e.update(g),l.set(g,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==p&&(x.update(),l.set(x,p))}return g}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const mS=new qn,Qx=new cS(1,1),gS=new tS,_S=new F2,vS=new lS,Jx=[],$x=[],t1=new Float32Array(16),e1=new Float32Array(9),n1=new Float32Array(4);function Ao(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=Jx[l];if(c===void 0&&(c=new Float32Array(l),Jx[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function Sn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function af(o,e){let i=$x[e];i===void 0&&(i=new Int32Array(e),$x[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function S3(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function y3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function M3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function E3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function b3(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Sn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,s))return;n1.set(s),o.uniformMatrix2fv(this.addr,!1,n1),yn(i,s)}}function T3(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Sn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,s))return;e1.set(s),o.uniformMatrix3fv(this.addr,!1,e1),yn(i,s)}}function A3(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Sn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,s))return;t1.set(s),o.uniformMatrix4fv(this.addr,!1,t1),yn(i,s)}}function R3(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function w3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function C3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function D3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function N3(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function U3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function L3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function O3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function P3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Qx.compareFunction=J1,c=Qx):c=mS,i.setTexture2D(e||c,l)}function z3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||_S,l)}function I3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||vS,l)}function B3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||gS,l)}function F3(o){switch(o){case 5126:return S3;case 35664:return y3;case 35665:return M3;case 35666:return E3;case 35674:return b3;case 35675:return T3;case 35676:return A3;case 5124:case 35670:return R3;case 35667:case 35671:return w3;case 35668:case 35672:return C3;case 35669:case 35673:return D3;case 5125:return N3;case 36294:return U3;case 36295:return L3;case 36296:return O3;case 35678:case 36198:case 36298:case 36306:case 35682:return P3;case 35679:case 36299:case 36307:return z3;case 35680:case 36300:case 36308:case 36293:return I3;case 36289:case 36303:case 36311:case 36292:return B3}}function H3(o,e){o.uniform1fv(this.addr,e)}function G3(o,e){const i=Ao(e,this.size,2);o.uniform2fv(this.addr,i)}function V3(o,e){const i=Ao(e,this.size,3);o.uniform3fv(this.addr,i)}function k3(o,e){const i=Ao(e,this.size,4);o.uniform4fv(this.addr,i)}function X3(o,e){const i=Ao(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function j3(o,e){const i=Ao(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function q3(o,e){const i=Ao(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Y3(o,e){o.uniform1iv(this.addr,e)}function W3(o,e){o.uniform2iv(this.addr,e)}function Z3(o,e){o.uniform3iv(this.addr,e)}function K3(o,e){o.uniform4iv(this.addr,e)}function Q3(o,e){o.uniform1uiv(this.addr,e)}function J3(o,e){o.uniform2uiv(this.addr,e)}function $3(o,e){o.uniform3uiv(this.addr,e)}function tR(o,e){o.uniform4uiv(this.addr,e)}function eR(o,e,i){const s=this.cache,l=e.length,c=af(i,l);Sn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||mS,c[h])}function nR(o,e,i){const s=this.cache,l=e.length,c=af(i,l);Sn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||_S,c[h])}function iR(o,e,i){const s=this.cache,l=e.length,c=af(i,l);Sn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||vS,c[h])}function aR(o,e,i){const s=this.cache,l=e.length,c=af(i,l);Sn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||gS,c[h])}function sR(o){switch(o){case 5126:return H3;case 35664:return G3;case 35665:return V3;case 35666:return k3;case 35674:return X3;case 35675:return j3;case 35676:return q3;case 5124:case 35670:return Y3;case 35667:case 35671:return W3;case 35668:case 35672:return Z3;case 35669:case 35673:return K3;case 5125:return Q3;case 36294:return J3;case 36295:return $3;case 36296:return tR;case 35678:case 36198:case 36298:case 36306:case 35682:return eR;case 35679:case 36299:case 36307:return nR;case 35680:case 36300:case 36308:case 36293:return iR;case 36289:case 36303:case 36311:case 36292:return aR}}class rR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=F3(i.type)}}class oR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=sR(i.type)}}class lR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const yp=/(\w+)(\])?(\[|\.)?/g;function i1(o,e){o.seq.push(e),o.map[e.id]=e}function uR(o,e,i){const s=o.name,l=s.length;for(yp.lastIndex=0;;){const c=yp.exec(s),h=yp.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){i1(i,p===void 0?new rR(d,o,e):new oR(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new lR(d),i1(i,g)),i=g}}}class Yc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);uR(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function a1(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const cR=37297;let fR=0;function hR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const s1=new pe;function dR(o){Ue._getMatrix(s1,Ue.workingColorSpace,o);const e=`mat3( ${s1.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Zc:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function r1(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+hR(o.getShaderSource(e),d)}else return c}function pR(o,e){const i=dR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function mR(o,e){let i;switch(e){case d2:i="Linear";break;case p2:i="Reinhard";break;case m2:i="Cineon";break;case g2:i="ACESFilmic";break;case v2:i="AgX";break;case x2:i="Neutral";break;case _2:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const zc=new it;function gR(){Ue.getLuminanceCoefficients(zc);const o=zc.x.toFixed(4),e=zc.y.toFixed(4),i=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _R(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function vR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function xR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function wl(o){return o!==""}function o1(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function l1(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const SR=/^[ \t]*#include +<([\w\d./]+)>/gm;function ym(o){return o.replace(SR,MR)}const yR=new Map;function MR(o,e){let i=me[e];if(i===void 0){const s=yR.get(e);if(s!==void 0)i=me[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return ym(i)}const ER=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u1(o){return o.replace(ER,bR)}function bR(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function c1(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function TR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===k1?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===qE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function AR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case xo:case So:e="ENVMAP_TYPE_CUBE";break;case ef:e="ENVMAP_TYPE_CUBE_UV";break}return e}function RR(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===So&&(e="ENVMAP_MODE_REFRACTION"),e}function wR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Um:e="ENVMAP_BLENDING_MULTIPLY";break;case f2:e="ENVMAP_BLENDING_MIX";break;case h2:e="ENVMAP_BLENDING_ADD";break}return e}function CR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function DR(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=TR(i),p=AR(i),_=RR(i),g=wR(i),x=CR(i),M=_R(i),b=vR(c),R=l.createProgram();let y,S,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(wl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(wl).join(`
`),S.length>0&&(S+=`
`)):(y=[c1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),S=[c1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hs?"#define TONE_MAPPING":"",i.toneMapping!==hs?me.tonemapping_pars_fragment:"",i.toneMapping!==hs?mR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,pR("linearToOutputTexel",i.outputColorSpace),gR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(wl).join(`
`)),h=ym(h),h=o1(h,i),h=l1(h,i),d=ym(d),d=o1(d,i),d=l1(d,i),h=u1(h),d=u1(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===Sx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Sx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const O=L+y+h,N=L+S+d,V=a1(l,l.VERTEX_SHADER,O),G=a1(l,l.FRAGMENT_SHADER,N);l.attachShader(R,V),l.attachShader(R,G),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function I(B){if(o.debug.checkShaderErrors){const Q=l.getProgramInfoLog(R)||"",rt=l.getShaderInfoLog(V)||"",dt=l.getShaderInfoLog(G)||"",ft=Q.trim(),q=rt.trim(),ut=dt.trim();let K=!0,vt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,V,G);else{const St=r1(l,V,"vertex"),Gt=r1(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ft+`
`+St+`
`+Gt)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(q===""||ut==="")&&(vt=!1);vt&&(B.diagnostics={runnable:K,programLog:ft,vertexShader:{log:q,prefix:y},fragmentShader:{log:ut,prefix:S}})}l.deleteShader(V),l.deleteShader(G),z=new Yc(l,R),A=xR(l,R)}let z;this.getUniforms=function(){return z===void 0&&I(this),z};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,cR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=fR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=V,this.fragmentShader=G,this}let NR=0;class UR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new LR(e),i.set(e,s)),s}}class LR{constructor(e){this.id=NR++,this.code=e,this.usedTimes=0}}function OR(o,e,i,s,l,c,h){const d=new eS,m=new UR,p=new Set,_=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(A){return p.add(A),A===0?"uv":`uv${A}`}function y(A,C,B,Q,rt){const dt=Q.fog,ft=rt.geometry,q=A.isMeshStandardMaterial?Q.environment:null,ut=(A.isMeshStandardMaterial?i:e).get(A.envMap||q),K=ut&&ut.mapping===ef?ut.image.height:null,vt=b[A.type];A.precision!==null&&(M=l.getMaxPrecision(A.precision),M!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",M,"instead."));const St=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Gt=St!==void 0?St.length:0;let oe=0;ft.morphAttributes.position!==void 0&&(oe=1),ft.morphAttributes.normal!==void 0&&(oe=2),ft.morphAttributes.color!==void 0&&(oe=3);let Ae,H,ct,tt;if(vt){const Me=Ki[vt];Ae=Me.vertexShader,H=Me.fragmentShader}else Ae=A.vertexShader,H=A.fragmentShader,m.update(A),ct=m.getVertexShaderID(A),tt=m.getFragmentShaderID(A);const st=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Ut=rt.isInstancedMesh===!0,Rt=rt.isBatchedMesh===!0,Et=!!A.map,qt=!!A.matcap,F=!!ut,Ve=!!A.aoMap,re=!!A.lightMap,Jt=!!A.bumpMap,Lt=!!A.normalMap,ae=!!A.displacementMap,Ft=!!A.emissiveMap,le=!!A.metalnessMap,Ye=!!A.roughnessMap,Ze=A.anisotropy>0,U=A.clearcoat>0,T=A.dispersion>0,nt=A.iridescence>0,mt=A.sheen>0,xt=A.transmission>0,ht=Ze&&!!A.anisotropyMap,kt=U&&!!A.clearcoatMap,wt=U&&!!A.clearcoatNormalMap,Wt=U&&!!A.clearcoatRoughnessMap,Kt=nt&&!!A.iridescenceMap,Tt=nt&&!!A.iridescenceThicknessMap,Ot=mt&&!!A.sheenColorMap,ie=mt&&!!A.sheenRoughnessMap,Zt=!!A.specularMap,Pt=!!A.specularColorMap,fe=!!A.specularIntensityMap,X=xt&&!!A.transmissionMap,At=xt&&!!A.thicknessMap,Dt=!!A.gradientMap,Vt=!!A.alphaMap,yt=A.alphaTest>0,_t=!!A.alphaHash,Yt=!!A.extensions;let ce=hs;A.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ce=o.toneMapping);const ke={shaderID:vt,shaderType:A.type,shaderName:A.name,vertexShader:Ae,fragmentShader:H,defines:A.defines,customVertexShaderID:ct,customFragmentShaderID:tt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&rt._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&rt.instanceColor!==null,instancingMorph:Ut&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:yo,alphaToCoverage:!!A.alphaToCoverage,map:Et,matcap:qt,envMap:F,envMapMode:F&&ut.mapping,envMapCubeUVHeight:K,aoMap:Ve,lightMap:re,bumpMap:Jt,normalMap:Lt,displacementMap:x&&ae,emissiveMap:Ft,normalMapObjectSpace:Lt&&A.normalMapType===E2,normalMapTangentSpace:Lt&&A.normalMapType===Hm,metalnessMap:le,roughnessMap:Ye,anisotropy:Ze,anisotropyMap:ht,clearcoat:U,clearcoatMap:kt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Wt,dispersion:T,iridescence:nt,iridescenceMap:Kt,iridescenceThicknessMap:Tt,sheen:mt,sheenColorMap:Ot,sheenRoughnessMap:ie,specularMap:Zt,specularColorMap:Pt,specularIntensityMap:fe,transmission:xt,transmissionMap:X,thicknessMap:At,gradientMap:Dt,opaque:A.transparent===!1&&A.blending===fo&&A.alphaToCoverage===!1,alphaMap:Vt,alphaTest:yt,alphaHash:_t,combine:A.combine,mapUv:Et&&R(A.map.channel),aoMapUv:Ve&&R(A.aoMap.channel),lightMapUv:re&&R(A.lightMap.channel),bumpMapUv:Jt&&R(A.bumpMap.channel),normalMapUv:Lt&&R(A.normalMap.channel),displacementMapUv:ae&&R(A.displacementMap.channel),emissiveMapUv:Ft&&R(A.emissiveMap.channel),metalnessMapUv:le&&R(A.metalnessMap.channel),roughnessMapUv:Ye&&R(A.roughnessMap.channel),anisotropyMapUv:ht&&R(A.anisotropyMap.channel),clearcoatMapUv:kt&&R(A.clearcoatMap.channel),clearcoatNormalMapUv:wt&&R(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&R(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&R(A.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&R(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&R(A.sheenColorMap.channel),sheenRoughnessMapUv:ie&&R(A.sheenRoughnessMap.channel),specularMapUv:Zt&&R(A.specularMap.channel),specularColorMapUv:Pt&&R(A.specularColorMap.channel),specularIntensityMapUv:fe&&R(A.specularIntensityMap.channel),transmissionMapUv:X&&R(A.transmissionMap.channel),thicknessMapUv:At&&R(A.thicknessMap.channel),alphaMapUv:Vt&&R(A.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Lt||Ze),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!ft.attributes.uv&&(Et||Vt),fog:!!dt,useFog:A.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Mt,skinning:rt.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:oe,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:ce,decodeVideoTexture:Et&&A.map.isVideoTexture===!0&&Ue.getTransfer(A.map.colorSpace)===je,decodeVideoTextureEmissive:Ft&&A.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(A.emissiveMap.colorSpace)===je,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ea,flipSided:A.side===jn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Yt&&A.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&A.extensions.multiDraw===!0||Rt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ke.vertexUv1s=p.has(1),ke.vertexUv2s=p.has(2),ke.vertexUv3s=p.has(3),p.clear(),ke}function S(A){const C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(const B in A.defines)C.push(B),C.push(A.defines[B]);return A.isRawShaderMaterial===!1&&(L(C,A),O(C,A),C.push(o.outputColorSpace)),C.push(A.customProgramCacheKey),C.join()}function L(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function O(A,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),A.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),A.push(d.mask)}function N(A){const C=b[A.type];let B;if(C){const Q=Ki[C];B=$2.clone(Q.uniforms)}else B=A.uniforms;return B}function V(A,C){let B;for(let Q=0,rt=_.length;Q<rt;Q++){const dt=_[Q];if(dt.cacheKey===C){B=dt,++B.usedTimes;break}}return B===void 0&&(B=new DR(o,C,A,c),_.push(B)),B}function G(A){if(--A.usedTimes===0){const C=_.indexOf(A);_[C]=_[_.length-1],_.pop(),A.destroy()}}function I(A){m.remove(A)}function z(){m.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:N,acquireProgram:V,releaseProgram:G,releaseShaderCache:I,programs:_,dispose:z}}function PR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function zR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function f1(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function h1(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(g,x,M,b,R,y){let S=o[e];return S===void 0?(S={id:g.id,object:g,geometry:x,material:M,groupOrder:b,renderOrder:g.renderOrder,z:R,group:y},o[e]=S):(S.id=g.id,S.object=g,S.geometry=x,S.material=M,S.groupOrder=b,S.renderOrder=g.renderOrder,S.z=R,S.group=y),e++,S}function d(g,x,M,b,R,y){const S=h(g,x,M,b,R,y);M.transmission>0?s.push(S):M.transparent===!0?l.push(S):i.push(S)}function m(g,x,M,b,R,y){const S=h(g,x,M,b,R,y);M.transmission>0?s.unshift(S):M.transparent===!0?l.unshift(S):i.unshift(S)}function p(g,x){i.length>1&&i.sort(g||zR),s.length>1&&s.sort(x||f1),l.length>1&&l.sort(x||f1)}function _(){for(let g=e,x=o.length;g<x;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:m,finish:_,sort:p}}function IR(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new h1,o.set(s,[h])):l>=c.length?(h=new h1,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function BR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new it,color:new ve};break;case"SpotLight":i={position:new it,direction:new it,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new it,color:new ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new it,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":i={color:new ve,position:new it,halfWidth:new it,halfHeight:new it};break}return o[e.id]=i,i}}}function FR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let HR=0;function GR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function VR(o){const e=new BR,i=FR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new it);const l=new it,c=new tn,h=new tn;function d(p){let _=0,g=0,x=0;for(let A=0;A<9;A++)s.probe[A].set(0,0,0);let M=0,b=0,R=0,y=0,S=0,L=0,O=0,N=0,V=0,G=0,I=0;p.sort(GR);for(let A=0,C=p.length;A<C;A++){const B=p[A],Q=B.color,rt=B.intensity,dt=B.distance,ft=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)_+=Q.r*rt,g+=Q.g*rt,x+=Q.b*rt;else if(B.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(B.sh.coefficients[q],rt);I++}else if(B.isDirectionalLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ut=B.shadow,K=i.get(B);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=ft,s.directionalShadowMatrix[M]=B.shadow.matrix,L++}s.directional[M]=q,M++}else if(B.isSpotLight){const q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(Q).multiplyScalar(rt),q.distance=dt,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,s.spot[R]=q;const ut=B.shadow;if(B.map&&(s.spotLightMap[V]=B.map,V++,ut.updateMatrices(B),B.castShadow&&G++),s.spotLightMatrix[R]=ut.matrix,B.castShadow){const K=i.get(B);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,s.spotShadow[R]=K,s.spotShadowMap[R]=ft,N++}R++}else if(B.isRectAreaLight){const q=e.get(B);q.color.copy(Q).multiplyScalar(rt),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),s.rectArea[y]=q,y++}else if(B.isPointLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){const ut=B.shadow,K=i.get(B);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,K.shadowCameraNear=ut.camera.near,K.shadowCameraFar=ut.camera.far,s.pointShadow[b]=K,s.pointShadowMap[b]=ft,s.pointShadowMatrix[b]=B.shadow.matrix,O++}s.point[b]=q,b++}else if(B.isHemisphereLight){const q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(rt),q.groundColor.copy(B.groundColor).multiplyScalar(rt),s.hemi[S]=q,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=x;const z=s.hash;(z.directionalLength!==M||z.pointLength!==b||z.spotLength!==R||z.rectAreaLength!==y||z.hemiLength!==S||z.numDirectionalShadows!==L||z.numPointShadows!==O||z.numSpotShadows!==N||z.numSpotMaps!==V||z.numLightProbes!==I)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=y,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=N+V-G,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=I,z.directionalLength=M,z.pointLength=b,z.spotLength=R,z.rectAreaLength=y,z.hemiLength=S,z.numDirectionalShadows=L,z.numPointShadows=O,z.numSpotShadows=N,z.numSpotMaps=V,z.numLightProbes=I,s.version=HR++)}function m(p,_){let g=0,x=0,M=0,b=0,R=0;const y=_.matrixWorldInverse;for(let S=0,L=p.length;S<L;S++){const O=p[S];if(O.isDirectionalLight){const N=s.directional[g];N.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),g++}else if(O.isSpotLight){const N=s.spot[M];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),M++}else if(O.isRectAreaLight){const N=s.rectArea[b];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(y),h.identity(),c.copy(O.matrixWorld),c.premultiply(y),h.extractRotation(c),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),b++}else if(O.isPointLight){const N=s.point[x];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(y),x++}else if(O.isHemisphereLight){const N=s.hemi[R];N.direction.setFromMatrixPosition(O.matrixWorld),N.direction.transformDirection(y),R++}}}return{setup:d,setupView:m,state:s}}function d1(o){const e=new VR(o),i=[],s=[];function l(_){p.camera=_,i.length=0,s.length=0}function c(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function m(_){e.setupView(i,_)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:h}}function kR(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new d1(o),e.set(l,[d])):c>=h.length?(d=new d1(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const XR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jR=`uniform sampler2D shadow_pass;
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
}`;function qR(o,e,i){let s=new Vm;const l=new we,c=new we,h=new qe,d=new db({depthPacking:M2}),m=new pb,p={},_=i.maxTextureSize,g={[ps]:jn,[jn]:ps,[Ea]:Ea},x=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:XR,fragmentShader:jR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new Ra;b.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new xn(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k1;let S=this.type;this.render=function(G,I,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||G.length===0)return;const A=o.getRenderTarget(),C=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(fs),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const rt=S!==Ma&&this.type===Ma,dt=S===Ma&&this.type!==Ma;for(let ft=0,q=G.length;ft<q;ft++){const ut=G[ft],K=ut.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const vt=K.getFrameExtents();if(l.multiply(vt),c.copy(K.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/vt.x),l.x=c.x*vt.x,K.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/vt.y),l.y=c.y*vt.y,K.mapSize.y=c.y)),K.map===null||rt===!0||dt===!0){const Gt=this.type!==Ma?{minFilter:hi,magFilter:hi}:{};K.map!==null&&K.map.dispose(),K.map=new er(l.x,l.y,Gt),K.map.texture.name=ut.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const St=K.getViewportCount();for(let Gt=0;Gt<St;Gt++){const oe=K.getViewport(Gt);h.set(c.x*oe.x,c.y*oe.y,c.x*oe.z,c.y*oe.w),Q.viewport(h),K.updateMatrices(ut,Gt),s=K.getFrustum(),N(I,z,K.camera,ut,this.type)}K.isPointLightShadow!==!0&&this.type===Ma&&L(K,z),K.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(A,C,B)};function L(G,I){const z=e.update(R);x.defines.VSM_SAMPLES!==G.blurSamples&&(x.defines.VSM_SAMPLES=G.blurSamples,M.defines.VSM_SAMPLES=G.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new er(l.x,l.y)),x.uniforms.shadow_pass.value=G.map.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(I,null,z,x,R,null),M.uniforms.shadow_pass.value=G.mapPass.texture,M.uniforms.resolution.value=G.mapSize,M.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(I,null,z,M,R,null)}function O(G,I,z,A){let C=null;const B=z.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(B!==void 0)C=B;else if(C=z.isPointLight===!0?m:d,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const Q=C.uuid,rt=I.uuid;let dt=p[Q];dt===void 0&&(dt={},p[Q]=dt);let ft=dt[rt];ft===void 0&&(ft=C.clone(),dt[rt]=ft,I.addEventListener("dispose",V)),C=ft}if(C.visible=I.visible,C.wireframe=I.wireframe,A===Ma?C.side=I.shadowSide!==null?I.shadowSide:I.side:C.side=I.shadowSide!==null?I.shadowSide:g[I.side],C.alphaMap=I.alphaMap,C.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,C.map=I.map,C.clipShadows=I.clipShadows,C.clippingPlanes=I.clippingPlanes,C.clipIntersection=I.clipIntersection,C.displacementMap=I.displacementMap,C.displacementScale=I.displacementScale,C.displacementBias=I.displacementBias,C.wireframeLinewidth=I.wireframeLinewidth,C.linewidth=I.linewidth,z.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Q=o.properties.get(C);Q.light=z}return C}function N(G,I,z,A,C){if(G.visible===!1)return;if(G.layers.test(I.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&C===Ma)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,G.matrixWorld);const rt=e.update(G),dt=G.material;if(Array.isArray(dt)){const ft=rt.groups;for(let q=0,ut=ft.length;q<ut;q++){const K=ft[q],vt=dt[K.materialIndex];if(vt&&vt.visible){const St=O(G,vt,A,C);G.onBeforeShadow(o,G,I,z,rt,St,K),o.renderBufferDirect(z,null,rt,St,G,K),G.onAfterShadow(o,G,I,z,rt,St,K)}}}else if(dt.visible){const ft=O(G,dt,A,C);G.onBeforeShadow(o,G,I,z,rt,ft,null),o.renderBufferDirect(z,null,rt,ft,G,null),G.onAfterShadow(o,G,I,z,rt,ft,null)}}const Q=G.children;for(let rt=0,dt=Q.length;rt<dt;rt++)N(Q[rt],I,z,A,C)}function V(G){G.target.removeEventListener("dispose",V);for(const z in p){const A=p[z],C=G.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}const YR={[Op]:Pp,[zp]:Fp,[Ip]:Hp,[vo]:Bp,[Pp]:Op,[Fp]:zp,[Hp]:Ip,[Bp]:vo};function WR(o,e){function i(){let X=!1;const At=new qe;let Dt=null;const Vt=new qe(0,0,0,0);return{setMask:function(yt){Dt!==yt&&!X&&(o.colorMask(yt,yt,yt,yt),Dt=yt)},setLocked:function(yt){X=yt},setClear:function(yt,_t,Yt,ce,ke){ke===!0&&(yt*=ce,_t*=ce,Yt*=ce),At.set(yt,_t,Yt,ce),Vt.equals(At)===!1&&(o.clearColor(yt,_t,Yt,ce),Vt.copy(At))},reset:function(){X=!1,Dt=null,Vt.set(-1,0,0,0)}}}function s(){let X=!1,At=!1,Dt=null,Vt=null,yt=null;return{setReversed:function(_t){if(At!==_t){const Yt=e.get("EXT_clip_control");_t?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),At=_t;const ce=yt;yt=null,this.setClear(ce)}},getReversed:function(){return At},setTest:function(_t){_t?st(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(_t){Dt!==_t&&!X&&(o.depthMask(_t),Dt=_t)},setFunc:function(_t){if(At&&(_t=YR[_t]),Vt!==_t){switch(_t){case Op:o.depthFunc(o.NEVER);break;case Pp:o.depthFunc(o.ALWAYS);break;case zp:o.depthFunc(o.LESS);break;case vo:o.depthFunc(o.LEQUAL);break;case Ip:o.depthFunc(o.EQUAL);break;case Bp:o.depthFunc(o.GEQUAL);break;case Fp:o.depthFunc(o.GREATER);break;case Hp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Vt=_t}},setLocked:function(_t){X=_t},setClear:function(_t){yt!==_t&&(At&&(_t=1-_t),o.clearDepth(_t),yt=_t)},reset:function(){X=!1,Dt=null,Vt=null,yt=null,At=!1}}}function l(){let X=!1,At=null,Dt=null,Vt=null,yt=null,_t=null,Yt=null,ce=null,ke=null;return{setTest:function(Me){X||(Me?st(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Me){At!==Me&&!X&&(o.stencilMask(Me),At=Me)},setFunc:function(Me,nn,gn){(Dt!==Me||Vt!==nn||yt!==gn)&&(o.stencilFunc(Me,nn,gn),Dt=Me,Vt=nn,yt=gn)},setOp:function(Me,nn,gn){(_t!==Me||Yt!==nn||ce!==gn)&&(o.stencilOp(Me,nn,gn),_t=Me,Yt=nn,ce=gn)},setLocked:function(Me){X=Me},setClear:function(Me){ke!==Me&&(o.clearStencil(Me),ke=Me)},reset:function(){X=!1,At=null,Dt=null,Vt=null,yt=null,_t=null,Yt=null,ce=null,ke=null}}}const c=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let _={},g={},x=new WeakMap,M=[],b=null,R=!1,y=null,S=null,L=null,O=null,N=null,V=null,G=null,I=new ve(0,0,0),z=0,A=!1,C=null,B=null,Q=null,rt=null,dt=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ut=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=ut>=1):K.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=ut>=2);let vt=null,St={};const Gt=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),Ae=new qe().fromArray(Gt),H=new qe().fromArray(oe);function ct(X,At,Dt,Vt){const yt=new Uint8Array(4),_t=o.createTexture();o.bindTexture(X,_t),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Yt=0;Yt<Dt;Yt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,Vt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(At+Yt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return _t}const tt={};tt[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),tt[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),tt[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),st(o.DEPTH_TEST),h.setFunc(vo),Jt(!1),Lt(px),st(o.CULL_FACE),Ve(fs);function st(X){_[X]!==!0&&(o.enable(X),_[X]=!0)}function Mt(X){_[X]!==!1&&(o.disable(X),_[X]=!1)}function Ut(X,At){return g[X]!==At?(o.bindFramebuffer(X,At),g[X]=At,X===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=At),X===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=At),!0):!1}function Rt(X,At){let Dt=M,Vt=!1;if(X){Dt=x.get(At),Dt===void 0&&(Dt=[],x.set(At,Dt));const yt=X.textures;if(Dt.length!==yt.length||Dt[0]!==o.COLOR_ATTACHMENT0){for(let _t=0,Yt=yt.length;_t<Yt;_t++)Dt[_t]=o.COLOR_ATTACHMENT0+_t;Dt.length=yt.length,Vt=!0}}else Dt[0]!==o.BACK&&(Dt[0]=o.BACK,Vt=!0);Vt&&o.drawBuffers(Dt)}function Et(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const qt={[Zs]:o.FUNC_ADD,[WE]:o.FUNC_SUBTRACT,[ZE]:o.FUNC_REVERSE_SUBTRACT};qt[KE]=o.MIN,qt[QE]=o.MAX;const F={[JE]:o.ZERO,[$E]:o.ONE,[t2]:o.SRC_COLOR,[Up]:o.SRC_ALPHA,[r2]:o.SRC_ALPHA_SATURATE,[a2]:o.DST_COLOR,[n2]:o.DST_ALPHA,[e2]:o.ONE_MINUS_SRC_COLOR,[Lp]:o.ONE_MINUS_SRC_ALPHA,[s2]:o.ONE_MINUS_DST_COLOR,[i2]:o.ONE_MINUS_DST_ALPHA,[o2]:o.CONSTANT_COLOR,[l2]:o.ONE_MINUS_CONSTANT_COLOR,[u2]:o.CONSTANT_ALPHA,[c2]:o.ONE_MINUS_CONSTANT_ALPHA};function Ve(X,At,Dt,Vt,yt,_t,Yt,ce,ke,Me){if(X===fs){R===!0&&(Mt(o.BLEND),R=!1);return}if(R===!1&&(st(o.BLEND),R=!0),X!==YE){if(X!==y||Me!==A){if((S!==Zs||N!==Zs)&&(o.blendEquation(o.FUNC_ADD),S=Zs,N=Zs),Me)switch(X){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case mx:o.blendFunc(o.ONE,o.ONE);break;case gx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case _x:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case mx:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case gx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _x:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,O=null,V=null,G=null,I.set(0,0,0),z=0,y=X,A=Me}return}yt=yt||At,_t=_t||Dt,Yt=Yt||Vt,(At!==S||yt!==N)&&(o.blendEquationSeparate(qt[At],qt[yt]),S=At,N=yt),(Dt!==L||Vt!==O||_t!==V||Yt!==G)&&(o.blendFuncSeparate(F[Dt],F[Vt],F[_t],F[Yt]),L=Dt,O=Vt,V=_t,G=Yt),(ce.equals(I)===!1||ke!==z)&&(o.blendColor(ce.r,ce.g,ce.b,ke),I.copy(ce),z=ke),y=X,A=!1}function re(X,At){X.side===Ea?Mt(o.CULL_FACE):st(o.CULL_FACE);let Dt=X.side===jn;At&&(Dt=!Dt),Jt(Dt),X.blending===fo&&X.transparent===!1?Ve(fs):Ve(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const Vt=X.stencilWrite;d.setTest(Vt),Vt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ft(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function Lt(X){X!==XE?(st(o.CULL_FACE),X!==B&&(X===px?o.cullFace(o.BACK):X===jE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),B=X}function ae(X){X!==Q&&(q&&o.lineWidth(X),Q=X)}function Ft(X,At,Dt){X?(st(o.POLYGON_OFFSET_FILL),(rt!==At||dt!==Dt)&&(o.polygonOffset(At,Dt),rt=At,dt=Dt)):Mt(o.POLYGON_OFFSET_FILL)}function le(X){X?st(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function Ye(X){X===void 0&&(X=o.TEXTURE0+ft-1),vt!==X&&(o.activeTexture(X),vt=X)}function Ze(X,At,Dt){Dt===void 0&&(vt===null?Dt=o.TEXTURE0+ft-1:Dt=vt);let Vt=St[Dt];Vt===void 0&&(Vt={type:void 0,texture:void 0},St[Dt]=Vt),(Vt.type!==X||Vt.texture!==At)&&(vt!==Dt&&(o.activeTexture(Dt),vt=Dt),o.bindTexture(X,At||tt[X]),Vt.type=X,Vt.texture=At)}function U(){const X=St[vt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(X){Ae.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Ae.copy(X))}function ie(X){H.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),H.copy(X))}function Zt(X,At){let Dt=p.get(At);Dt===void 0&&(Dt=new WeakMap,p.set(At,Dt));let Vt=Dt.get(X);Vt===void 0&&(Vt=o.getUniformBlockIndex(At,X.name),Dt.set(X,Vt))}function Pt(X,At){const Vt=p.get(At).get(X);m.get(At)!==Vt&&(o.uniformBlockBinding(At,Vt,X.__bindingPointIndex),m.set(At,Vt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},vt=null,St={},g={},x=new WeakMap,M=[],b=null,R=!1,y=null,S=null,L=null,O=null,N=null,V=null,G=null,I=new ve(0,0,0),z=0,A=!1,C=null,B=null,Q=null,rt=null,dt=null,Ae.set(0,0,o.canvas.width,o.canvas.height),H.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:st,disable:Mt,bindFramebuffer:Ut,drawBuffers:Rt,useProgram:Et,setBlending:Ve,setMaterial:re,setFlipSided:Jt,setCullFace:Lt,setLineWidth:ae,setPolygonOffset:Ft,setScissorTest:le,activeTexture:Ye,bindTexture:Ze,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:nt,texImage2D:Kt,texImage3D:Tt,updateUBOMapping:Zt,uniformBlockBinding:Pt,texStorage2D:wt,texStorage3D:Wt,texSubImage2D:mt,texSubImage3D:xt,compressedTexSubImage2D:ht,compressedTexSubImage3D:kt,scissor:Ot,viewport:ie,reset:fe}}function ZR(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new we,_=new WeakMap;let g;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,T){return M?new OffscreenCanvas(U,T):Qc("canvas")}function R(U,T,nt){let mt=1;const xt=Ze(U);if((xt.width>nt||xt.height>nt)&&(mt=nt/Math.max(xt.width,xt.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ht=Math.floor(mt*xt.width),kt=Math.floor(mt*xt.height);g===void 0&&(g=b(ht,kt));const wt=T?b(ht,kt):g;return wt.width=ht,wt.height=kt,wt.getContext("2d").drawImage(U,0,0,ht,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ht+"x"+kt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),U;return U}function y(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(U,T,nt,mt,xt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ht=T;if(T===o.RED&&(nt===o.FLOAT&&(ht=o.R32F),nt===o.HALF_FLOAT&&(ht=o.R16F),nt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.R8UI),nt===o.UNSIGNED_SHORT&&(ht=o.R16UI),nt===o.UNSIGNED_INT&&(ht=o.R32UI),nt===o.BYTE&&(ht=o.R8I),nt===o.SHORT&&(ht=o.R16I),nt===o.INT&&(ht=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(ht=o.RG32F),nt===o.HALF_FLOAT&&(ht=o.RG16F),nt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),nt===o.UNSIGNED_INT&&(ht=o.RG32UI),nt===o.BYTE&&(ht=o.RG8I),nt===o.SHORT&&(ht=o.RG16I),nt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),nt===o.UNSIGNED_INT&&(ht=o.RGB32UI),nt===o.BYTE&&(ht=o.RGB8I),nt===o.SHORT&&(ht=o.RGB16I),nt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),nt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),nt===o.BYTE&&(ht=o.RGBA8I),nt===o.SHORT&&(ht=o.RGBA16I),nt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),T===o.RGBA){const kt=xt?Zc:Ue.getTransfer(mt);nt===o.FLOAT&&(ht=o.RGBA32F),nt===o.HALF_FLOAT&&(ht=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(ht=kt===je?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function N(U,T){let nt;return U?T===null||T===tr||T===Ol?nt=o.DEPTH24_STENCIL8:T===Ji?nt=o.DEPTH32F_STENCIL8:T===Ll&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===tr||T===Ol?nt=o.DEPTH_COMPONENT24:T===Ji?nt=o.DEPTH_COMPONENT32F:T===Ll&&(nt=o.DEPTH_COMPONENT16),nt}function V(U,T){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==hi&&U.minFilter!==Qi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function G(U){const T=U.target;T.removeEventListener("dispose",G),z(T),T.isVideoTexture&&_.delete(T)}function I(U){const T=U.target;T.removeEventListener("dispose",I),C(T)}function z(U){const T=s.get(U);if(T.__webglInit===void 0)return;const nt=U.source,mt=x.get(nt);if(mt){const xt=mt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&A(U),Object.keys(mt).length===0&&x.delete(nt)}s.remove(U)}function A(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const nt=U.source,mt=x.get(nt);delete mt[T.__cacheKey],h.memory.textures--}function C(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let xt=0;xt<T.__webglFramebuffer[mt].length;xt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][xt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=U.textures;for(let mt=0,xt=nt.length;mt<xt;mt++){const ht=s.get(nt[mt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),s.remove(nt[mt])}s.remove(U)}let B=0;function Q(){B=0}function rt(){const U=B;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),B+=1,U}function dt(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ft(U,T){const nt=s.get(U);if(U.isVideoTexture&&le(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(nt,U,T);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function q(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){tt(nt,U,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function ut(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){tt(nt,U,T);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function K(U,T){const nt=s.get(U);if(U.version>0&&nt.__version!==U.version){st(nt,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const vt={[kp]:o.REPEAT,[Qs]:o.CLAMP_TO_EDGE,[Xp]:o.MIRRORED_REPEAT},St={[hi]:o.NEAREST,[S2]:o.NEAREST_MIPMAP_NEAREST,[mc]:o.NEAREST_MIPMAP_LINEAR,[Qi]:o.LINEAR,[kd]:o.LINEAR_MIPMAP_NEAREST,[Js]:o.LINEAR_MIPMAP_LINEAR},Gt={[b2]:o.NEVER,[D2]:o.ALWAYS,[T2]:o.LESS,[J1]:o.LEQUAL,[A2]:o.EQUAL,[C2]:o.GEQUAL,[R2]:o.GREATER,[w2]:o.NOTEQUAL};function oe(U,T){if(T.type===Ji&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qi||T.magFilter===kd||T.magFilter===mc||T.magFilter===Js||T.minFilter===Qi||T.minFilter===kd||T.minFilter===mc||T.minFilter===Js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,vt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,vt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,vt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hi||T.minFilter!==mc&&T.minFilter!==Js||T.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(U,T){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",G));const mt=T.source;let xt=x.get(mt);xt===void 0&&(xt={},x.set(mt,xt));const ht=dt(T);if(ht!==U.__cacheKey){xt[ht]===void 0&&(xt[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),xt[ht].usedTimes++;const kt=xt[U.__cacheKey];kt!==void 0&&(xt[U.__cacheKey].usedTimes--,kt.usedTimes===0&&A(T)),U.__cacheKey=ht,U.__webglTexture=xt[ht].texture}return nt}function H(U,T,nt){return Math.floor(Math.floor(U/nt)/T)}function ct(U,T,nt,mt){const ht=U.updateRanges;if(ht.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,mt,T.data);else{ht.sort((Tt,Ot)=>Tt.start-Ot.start);let kt=0;for(let Tt=1;Tt<ht.length;Tt++){const Ot=ht[kt],ie=ht[Tt],Zt=Ot.start+Ot.count,Pt=H(ie.start,T.width,4),fe=H(Ot.start,T.width,4);ie.start<=Zt+1&&Pt===fe&&H(ie.start+ie.count-1,T.width,4)===Pt?Ot.count=Math.max(Ot.count,ie.start+ie.count-Ot.start):(++kt,ht[kt]=ie)}ht.length=kt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),Wt=o.getParameter(o.UNPACK_SKIP_PIXELS),Kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,Ot=ht.length;Tt<Ot;Tt++){const ie=ht[Tt],Zt=Math.floor(ie.start/4),Pt=Math.ceil(ie.count/4),fe=Zt%T.width,X=Math.floor(Zt/T.width),At=Pt,Dt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,fe),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,fe,X,At,Dt,nt,mt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Wt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Kt)}}function tt(U,T,nt){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const xt=Ae(U,T),ht=T.source;i.bindTexture(mt,U.__webglTexture,o.TEXTURE0+nt);const kt=s.get(ht);if(ht.version!==kt.__version||xt===!0){i.activeTexture(o.TEXTURE0+nt);const wt=Ue.getPrimaries(Ue.workingColorSpace),Wt=T.colorSpace===cs?null:Ue.getPrimaries(T.colorSpace),Kt=T.colorSpace===cs||wt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Tt=R(T.image,!1,l.maxTextureSize);Tt=Ye(T,Tt);const Ot=c.convert(T.format,T.colorSpace),ie=c.convert(T.type);let Zt=O(T.internalFormat,Ot,ie,T.colorSpace,T.isVideoTexture);oe(mt,T);let Pt;const fe=T.mipmaps,X=T.isVideoTexture!==!0,At=kt.__version===void 0||xt===!0,Dt=ht.dataReady,Vt=V(T,Tt);if(T.isDepthTexture)Zt=N(T.format===zl,T.type),At&&(X?i.texStorage2D(o.TEXTURE_2D,1,Zt,Tt.width,Tt.height):i.texImage2D(o.TEXTURE_2D,0,Zt,Tt.width,Tt.height,0,Ot,ie,null));else if(T.isDataTexture)if(fe.length>0){X&&At&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,fe[0].width,fe[0].height);for(let yt=0,_t=fe.length;yt<_t;yt++)Pt=fe[yt],X?Dt&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Ot,ie,Pt.data):i.texImage2D(o.TEXTURE_2D,yt,Zt,Pt.width,Pt.height,0,Ot,ie,Pt.data);T.generateMipmaps=!1}else X?(At&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,Tt.width,Tt.height),Dt&&ct(T,Tt,Ot,ie)):i.texImage2D(o.TEXTURE_2D,0,Zt,Tt.width,Tt.height,0,Ot,ie,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&At&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,fe[0].width,fe[0].height,Tt.depth);for(let yt=0,_t=fe.length;yt<_t;yt++)if(Pt=fe[yt],T.format!==Pi)if(Ot!==null)if(X){if(Dt)if(T.layerUpdates.size>0){const Yt=Xx(Pt.width,Pt.height,T.format,T.type);for(const ce of T.layerUpdates){const ke=Pt.data.subarray(ce*Yt/Pt.data.BYTES_PER_ELEMENT,(ce+1)*Yt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,ce,Pt.width,Pt.height,1,Ot,ke)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Tt.depth,Ot,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,Pt.width,Pt.height,Tt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Dt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Tt.depth,Ot,ie,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,Pt.width,Pt.height,Tt.depth,0,Ot,ie,Pt.data)}else{X&&At&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,fe[0].width,fe[0].height);for(let yt=0,_t=fe.length;yt<_t;yt++)Pt=fe[yt],T.format!==Pi?Ot!==null?X?Dt&&i.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Ot,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,yt,Zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Dt&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Ot,ie,Pt.data):i.texImage2D(o.TEXTURE_2D,yt,Zt,Pt.width,Pt.height,0,Ot,ie,Pt.data)}else if(T.isDataArrayTexture)if(X){if(At&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,Tt.width,Tt.height,Tt.depth),Dt)if(T.layerUpdates.size>0){const yt=Xx(Tt.width,Tt.height,T.format,T.type);for(const _t of T.layerUpdates){const Yt=Tt.data.subarray(_t*yt/Tt.data.BYTES_PER_ELEMENT,(_t+1)*yt/Tt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,Tt.width,Tt.height,1,Ot,ie,Yt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,ie,Tt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,Tt.width,Tt.height,Tt.depth,0,Ot,ie,Tt.data);else if(T.isData3DTexture)X?(At&&i.texStorage3D(o.TEXTURE_3D,Vt,Zt,Tt.width,Tt.height,Tt.depth),Dt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,ie,Tt.data)):i.texImage3D(o.TEXTURE_3D,0,Zt,Tt.width,Tt.height,Tt.depth,0,Ot,ie,Tt.data);else if(T.isFramebufferTexture){if(At)if(X)i.texStorage2D(o.TEXTURE_2D,Vt,Zt,Tt.width,Tt.height);else{let yt=Tt.width,_t=Tt.height;for(let Yt=0;Yt<Vt;Yt++)i.texImage2D(o.TEXTURE_2D,Yt,Zt,yt,_t,0,Ot,ie,null),yt>>=1,_t>>=1}}else if(fe.length>0){if(X&&At){const yt=Ze(fe[0]);i.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}for(let yt=0,_t=fe.length;yt<_t;yt++)Pt=fe[yt],X?Dt&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Ot,ie,Pt):i.texImage2D(o.TEXTURE_2D,yt,Zt,Ot,ie,Pt);T.generateMipmaps=!1}else if(X){if(At){const yt=Ze(Tt);i.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}Dt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,ie,Tt)}else i.texImage2D(o.TEXTURE_2D,0,Zt,Ot,ie,Tt);y(T)&&S(mt),kt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function st(U,T,nt){if(T.image.length!==6)return;const mt=Ae(U,T),xt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+nt);const ht=s.get(xt);if(xt.version!==ht.__version||mt===!0){i.activeTexture(o.TEXTURE0+nt);const kt=Ue.getPrimaries(Ue.workingColorSpace),wt=T.colorSpace===cs?null:Ue.getPrimaries(T.colorSpace),Wt=T.colorSpace===cs||kt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const Kt=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,Ot=[];for(let _t=0;_t<6;_t++)!Kt&&!Tt?Ot[_t]=R(T.image[_t],!0,l.maxCubemapSize):Ot[_t]=Tt?T.image[_t].image:T.image[_t],Ot[_t]=Ye(T,Ot[_t]);const ie=Ot[0],Zt=c.convert(T.format,T.colorSpace),Pt=c.convert(T.type),fe=O(T.internalFormat,Zt,Pt,T.colorSpace),X=T.isVideoTexture!==!0,At=ht.__version===void 0||mt===!0,Dt=xt.dataReady;let Vt=V(T,ie);oe(o.TEXTURE_CUBE_MAP,T);let yt;if(Kt){X&&At&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,fe,ie.width,ie.height);for(let _t=0;_t<6;_t++){yt=Ot[_t].mipmaps;for(let Yt=0;Yt<yt.length;Yt++){const ce=yt[Yt];T.format!==Pi?Zt!==null?X?Dt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,0,0,ce.width,ce.height,Zt,ce.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,fe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,0,0,ce.width,ce.height,Zt,Pt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,fe,ce.width,ce.height,0,Zt,Pt,ce.data)}}}else{if(yt=T.mipmaps,X&&At){yt.length>0&&Vt++;const _t=Ze(Ot[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,fe,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Tt){X?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Ot[_t].width,Ot[_t].height,Zt,Pt,Ot[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,fe,Ot[_t].width,Ot[_t].height,0,Zt,Pt,Ot[_t].data);for(let Yt=0;Yt<yt.length;Yt++){const ke=yt[Yt].image[_t].image;X?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,0,0,ke.width,ke.height,Zt,Pt,ke.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,fe,ke.width,ke.height,0,Zt,Pt,ke.data)}}else{X?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Zt,Pt,Ot[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,fe,Zt,Pt,Ot[_t]);for(let Yt=0;Yt<yt.length;Yt++){const ce=yt[Yt];X?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,0,0,Zt,Pt,ce.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,fe,Zt,Pt,ce.image[_t])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ht.__version=xt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Mt(U,T,nt,mt,xt,ht){const kt=c.convert(nt.format,nt.colorSpace),wt=c.convert(nt.type),Wt=O(nt.internalFormat,kt,wt,nt.colorSpace),Kt=s.get(T),Tt=s.get(nt);if(Tt.__renderTarget=T,!Kt.__hasExternalTextures){const Ot=Math.max(1,T.width>>ht),ie=Math.max(1,T.height>>ht);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,ht,Wt,Ot,ie,T.depth,0,kt,wt,null):i.texImage2D(xt,ht,Wt,Ot,ie,0,kt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,xt,Tt.__webglTexture,0,ae(T)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,xt,Tt.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(U,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const mt=T.depthTexture,xt=mt&&mt.isDepthTexture?mt.type:null,ht=N(T.stencilBuffer,xt),kt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=ae(T);Ft(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,ht,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,U)}else{const mt=T.textures;for(let xt=0;xt<mt.length;xt++){const ht=mt[xt],kt=c.convert(ht.format,ht.colorSpace),wt=c.convert(ht.type),Wt=O(ht.internalFormat,kt,wt,ht.colorSpace),Kt=ae(T);nt&&Ft(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,Wt,T.width,T.height):Ft(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Kt,Wt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ft(T.depthTexture,0);const xt=mt.__webglTexture,ht=ae(T);if(T.depthTexture.format===Pl)Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(T.depthTexture.format===zl)Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Et(U){const T=s.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",xt)};mt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=mt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const mt=U.texture.mipmaps;mt&&mt.length>0?Rt(T.__webglFramebuffer[0],U):Rt(T.__webglFramebuffer,U)}else if(nt){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),Ut(T.__webglDepthbuffer[mt],U,!1);else{const xt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,ht)}}else{const mt=U.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ut(T.__webglDepthbuffer,U,!1);else{const xt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,ht)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(U,T,nt){const mt=s.get(U);T!==void 0&&Mt(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Et(U)}function F(U){const T=U.texture,nt=s.get(U),mt=s.get(T);U.addEventListener("dispose",I);const xt=U.textures,ht=U.isWebGLCubeRenderTarget===!0,kt=xt.length>1;if(kt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,h.memory.textures++),ht){nt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[wt]=[];for(let Wt=0;Wt<T.mipmaps.length;Wt++)nt.__webglFramebuffer[wt][Wt]=o.createFramebuffer()}else nt.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let wt=0;wt<T.mipmaps.length;wt++)nt.__webglFramebuffer[wt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(kt)for(let wt=0,Wt=xt.length;wt<Wt;wt++){const Kt=s.get(xt[wt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Ft(U)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let wt=0;wt<xt.length;wt++){const Wt=xt[wt];nt.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[wt]);const Kt=c.convert(Wt.format,Wt.colorSpace),Tt=c.convert(Wt.type),Ot=O(Wt.internalFormat,Kt,Tt,Wt.colorSpace,U.isXRRenderTarget===!0),ie=ae(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Ot,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(nt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),oe(o.TEXTURE_CUBE_MAP,T);for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)Mt(nt.__webglFramebuffer[wt][Wt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Wt);else Mt(nt.__webglFramebuffer[wt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let wt=0,Wt=xt.length;wt<Wt;wt++){const Kt=xt[wt],Tt=s.get(Kt);let Ot=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ot=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,Tt.__webglTexture),oe(Ot,Kt),Mt(nt.__webglFramebuffer,U,Kt,o.COLOR_ATTACHMENT0+wt,Ot,0),y(Kt)&&S(Ot)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,mt.__webglTexture),oe(wt,T),T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)Mt(nt.__webglFramebuffer[Wt],U,T,o.COLOR_ATTACHMENT0,wt,Wt);else Mt(nt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,wt,0);y(T)&&S(wt),i.unbindTexture()}U.depthBuffer&&Et(U)}function Ve(U){const T=U.textures;for(let nt=0,mt=T.length;nt<mt;nt++){const xt=T[nt];if(y(xt)){const ht=L(U),kt=s.get(xt).__webglTexture;i.bindTexture(ht,kt),S(ht),i.unbindTexture()}}}const re=[],Jt=[];function Lt(U){if(U.samples>0){if(Ft(U)===!1){const T=U.textures,nt=U.width,mt=U.height;let xt=o.COLOR_BUFFER_BIT;const ht=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=s.get(U),wt=T.length>1;if(wt)for(let Kt=0;Kt<T.length;Kt++)i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Wt=U.texture.mipmaps;Wt&&Wt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Kt=0;Kt<T.length;Kt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Kt]);const Tt=s.get(T[Kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Tt,0)}o.blitFramebuffer(0,0,nt,mt,0,0,nt,mt,xt,o.NEAREST),m===!0&&(re.length=0,Jt.length=0,re.push(o.COLOR_ATTACHMENT0+Kt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(ht),Jt.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Jt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Kt=0;Kt<T.length;Kt++){i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Kt]);const Tt=s.get(T[Kt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,Tt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&m){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ae(U){return Math.min(l.maxSamples,U.samples)}function Ft(U){const T=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(U){const T=h.render.frame;_.get(U)!==T&&(_.set(U,T),U.update())}function Ye(U,T){const nt=U.colorSpace,mt=U.format,xt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==yo&&nt!==cs&&(Ue.getTransfer(nt)===je?(mt!==Pi||xt!==ta)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=rt,this.resetTextureUnits=Q,this.setTexture2D=ft,this.setTexture2DArray=q,this.setTexture3D=ut,this.setTextureCube=K,this.rebindTextures=qt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ft}function KR(o,e){function i(s,l=cs){let c;const h=Ue.getTransfer(l);if(s===ta)return o.UNSIGNED_BYTE;if(s===Om)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Pm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Y1)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===W1)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===j1)return o.BYTE;if(s===q1)return o.SHORT;if(s===Ll)return o.UNSIGNED_SHORT;if(s===Lm)return o.INT;if(s===tr)return o.UNSIGNED_INT;if(s===Ji)return o.FLOAT;if(s===Fl)return o.HALF_FLOAT;if(s===Z1)return o.ALPHA;if(s===K1)return o.RGB;if(s===Pi)return o.RGBA;if(s===Pl)return o.DEPTH_COMPONENT;if(s===zl)return o.DEPTH_STENCIL;if(s===zm)return o.RED;if(s===Im)return o.RED_INTEGER;if(s===Q1)return o.RG;if(s===Bm)return o.RG_INTEGER;if(s===Fm)return o.RGBA_INTEGER;if(s===kc||s===Xc||s===jc||s===qc)if(h===je)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===kc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===kc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===jc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===qc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jp||s===qp||s===Yp||s===Wp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===jp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===qp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Wp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Zp||s===Kp||s===Qp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Zp||s===Kp)return h===je?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Qp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Jp||s===$p||s===tm||s===em||s===nm||s===im||s===am||s===sm||s===rm||s===om||s===lm||s===um||s===cm||s===fm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Jp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===$p)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===tm)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===em)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===nm)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===im)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===am)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sm)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===rm)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===om)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===lm)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===um)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===cm)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===fm)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===hm||s===dm||s===pm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===hm)return h===je?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===dm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===mm||s===gm||s===_m||s===vm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===mm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===gm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===_m)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===vm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ol?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const QR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JR=`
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

}`;class $R{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new fS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ms({vertexShader:QR,fragmentShader:JR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new xn(new nf(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tw extends Eo{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,_=null,g=null,x=null,M=null,b=null;const R=typeof XRWebGLBinding<"u",y=new $R,S={},L=i.getContextAttributes();let O=null,N=null;const V=[],G=[],I=new we;let z=null;const A=new fi;A.viewport=new qe;const C=new fi;C.viewport=new qe;const B=[A,C],Q=new Sb;let rt=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let st=V[tt];return st===void 0&&(st=new hp,V[tt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(tt){let st=V[tt];return st===void 0&&(st=new hp,V[tt]=st),st.getGripSpace()},this.getHand=function(tt){let st=V[tt];return st===void 0&&(st=new hp,V[tt]=st),st.getHandSpace()};function ft(tt){const st=G.indexOf(tt.inputSource);if(st===-1)return;const Mt=V[st];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,p||h),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){l.removeEventListener("select",ft),l.removeEventListener("selectstart",ft),l.removeEventListener("selectend",ft),l.removeEventListener("squeeze",ft),l.removeEventListener("squeezestart",ft),l.removeEventListener("squeezeend",ft),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",ut);for(let tt=0;tt<V.length;tt++){const st=G[tt];st!==null&&(G[tt]=null,V[tt].disconnect(st))}rt=null,dt=null,y.reset();for(const tt in S)delete S[tt];e.setRenderTarget(O),M=null,x=null,g=null,l=null,N=null,ct.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){c=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){d=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(tt){p=tt},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return g===null&&R&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(tt){if(l=tt,l!==null){if(O=e.getRenderTarget(),l.addEventListener("select",ft),l.addEventListener("selectstart",ft),l.addEventListener("selectend",ft),l.addEventListener("squeeze",ft),l.addEventListener("squeezestart",ft),l.addEventListener("squeezeend",ft),l.addEventListener("end",q),l.addEventListener("inputsourceschange",ut),L.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(I),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ut=null,Rt=null;L.depth&&(Rt=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=L.stencil?zl:Pl,Ut=L.stencil?Ol:tr);const Et={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:c};g=this.getBinding(),x=g.createProjectionLayer(Et),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),N=new er(x.textureWidth,x.textureHeight,{format:Pi,type:ta,depthTexture:new cS(x.textureWidth,x.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Mt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Mt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),N=new er(M.framebufferWidth,M.framebufferHeight,{format:Pi,type:ta,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),ct.setContext(l),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ut(tt){for(let st=0;st<tt.removed.length;st++){const Mt=tt.removed[st],Ut=G.indexOf(Mt);Ut>=0&&(G[Ut]=null,V[Ut].disconnect(Mt))}for(let st=0;st<tt.added.length;st++){const Mt=tt.added[st];let Ut=G.indexOf(Mt);if(Ut===-1){for(let Et=0;Et<V.length;Et++)if(Et>=G.length){G.push(Mt),Ut=Et;break}else if(G[Et]===null){G[Et]=Mt,Ut=Et;break}if(Ut===-1)break}const Rt=V[Ut];Rt&&Rt.connect(Mt)}}const K=new it,vt=new it;function St(tt,st,Mt){K.setFromMatrixPosition(st.matrixWorld),vt.setFromMatrixPosition(Mt.matrixWorld);const Ut=K.distanceTo(vt),Rt=st.projectionMatrix.elements,Et=Mt.projectionMatrix.elements,qt=Rt[14]/(Rt[10]-1),F=Rt[14]/(Rt[10]+1),Ve=(Rt[9]+1)/Rt[5],re=(Rt[9]-1)/Rt[5],Jt=(Rt[8]-1)/Rt[0],Lt=(Et[8]+1)/Et[0],ae=qt*Jt,Ft=qt*Lt,le=Ut/(-Jt+Lt),Ye=le*-Jt;if(st.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ye),tt.translateZ(le),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Rt[10]===-1)tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ze=qt+le,U=F+le,T=ae-Ye,nt=Ft+(Ut-Ye),mt=Ve*F/U*Ze,xt=re*F/U*Ze;tt.projectionMatrix.makePerspective(T,nt,mt,xt,Ze,U),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Gt(tt,st){st===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(st.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(l===null)return;let st=tt.near,Mt=tt.far;y.texture!==null&&(y.depthNear>0&&(st=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),Q.near=C.near=A.near=st,Q.far=C.far=A.far=Mt,(rt!==Q.near||dt!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),rt=Q.near,dt=Q.far),Q.layers.mask=tt.layers.mask|6,A.layers.mask=Q.layers.mask&3,C.layers.mask=Q.layers.mask&5;const Ut=tt.parent,Rt=Q.cameras;Gt(Q,Ut);for(let Et=0;Et<Rt.length;Et++)Gt(Rt[Et],Ut);Rt.length===2?St(Q,A,C):Q.projectionMatrix.copy(A.projectionMatrix),oe(tt,Q,Ut)};function oe(tt,st,Mt){Mt===null?tt.matrix.copy(st.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(st.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=xm*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(x===null&&M===null))return m},this.setFoveation=function(tt){m=tt,x!==null&&(x.fixedFoveation=tt),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=tt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Q)},this.getCameraTexture=function(tt){return S[tt]};let Ae=null;function H(tt,st){if(_=st.getViewerPose(p||h),b=st,_!==null){const Mt=_.views;M!==null&&(e.setRenderTargetFramebuffer(N,M.framebuffer),e.setRenderTarget(N));let Ut=!1;Mt.length!==Q.cameras.length&&(Q.cameras.length=0,Ut=!0);for(let F=0;F<Mt.length;F++){const Ve=Mt[F];let re=null;if(M!==null)re=M.getViewport(Ve);else{const Lt=g.getViewSubImage(x,Ve);re=Lt.viewport,F===0&&(e.setRenderTargetTextures(N,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(N))}let Jt=B[F];Jt===void 0&&(Jt=new fi,Jt.layers.enable(F),Jt.viewport=new qe,B[F]=Jt),Jt.matrix.fromArray(Ve.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Ve.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(re.x,re.y,re.width,re.height),F===0&&(Q.matrix.copy(Jt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ut===!0&&Q.cameras.push(Jt)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){g=s.getBinding();const F=g.getDepthInformation(Mt[0]);F&&F.isValid&&F.texture&&y.init(F,l.renderState)}if(Rt&&Rt.includes("camera-access")&&R){e.state.unbindTexture(),g=s.getBinding();for(let F=0;F<Mt.length;F++){const Ve=Mt[F].camera;if(Ve){let re=S[Ve];re||(re=new fS,S[Ve]=re);const Jt=g.getCameraImage(Ve);re.sourceTexture=Jt}}}}for(let Mt=0;Mt<V.length;Mt++){const Ut=G[Mt],Rt=V[Mt];Ut!==null&&Rt!==void 0&&Rt.update(Ut,st,p||h)}Ae&&Ae(tt,st),st.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:st}),b=null}const ct=new pS;ct.setAnimationLoop(H),this.setAnimationLoop=function(tt){Ae=tt},this.dispose=function(){}}}const js=new Ii,ew=new tn;function nw(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,rS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function l(y,S,L,O,N){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(y,S):S.isMeshToonMaterial?(c(y,S),g(y,S)):S.isMeshPhongMaterial?(c(y,S),_(y,S)):S.isMeshStandardMaterial?(c(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,N)):S.isMeshMatcapMaterial?(c(y,S),b(y,S)):S.isMeshDepthMaterial?c(y,S):S.isMeshDistanceMaterial?(c(y,S),R(y,S)):S.isMeshNormalMaterial?c(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?m(y,S,L,O):S.isSpriteMaterial?p(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===jn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===jn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const L=e.get(S),O=L.envMap,N=L.envMapRotation;O&&(y.envMap.value=O,js.copy(N),js.x*=-1,js.y*=-1,js.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),y.envMapRotation.value.setFromMatrix4(ew.makeRotationFromEuler(js)),y.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function m(y,S,L,O){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*L,y.scale.value=O*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function p(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function g(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,L){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===jn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function R(y,S){const L=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function iw(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,O){const N=O.program;s.uniformBlockBinding(L,N)}function p(L,O){let N=l[L.id];N===void 0&&(b(L),N=_(L),l[L.id]=N,L.addEventListener("dispose",y));const V=O.program;s.updateUBOMapping(L,V);const G=e.render.frame;c[L.id]!==G&&(x(L),c[L.id]=G)}function _(L){const O=g();L.__bindingPointIndex=O;const N=o.createBuffer(),V=L.__size,G=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,V,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,N),N}function g(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const O=l[L.id],N=L.uniforms,V=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let G=0,I=N.length;G<I;G++){const z=Array.isArray(N[G])?N[G]:[N[G]];for(let A=0,C=z.length;A<C;A++){const B=z[A];if(M(B,G,A,V)===!0){const Q=B.__offset,rt=Array.isArray(B.value)?B.value:[B.value];let dt=0;for(let ft=0;ft<rt.length;ft++){const q=rt[ft],ut=R(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Q+dt,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,dt),dt+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Q,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,O,N,V){const G=L.value,I=O+"_"+N;if(V[I]===void 0)return typeof G=="number"||typeof G=="boolean"?V[I]=G:V[I]=G.clone(),!0;{const z=V[I];if(typeof G=="number"||typeof G=="boolean"){if(z!==G)return V[I]=G,!0}else if(z.equals(G)===!1)return z.copy(G),!0}return!1}function b(L){const O=L.uniforms;let N=0;const V=16;for(let I=0,z=O.length;I<z;I++){const A=Array.isArray(O[I])?O[I]:[O[I]];for(let C=0,B=A.length;C<B;C++){const Q=A[C],rt=Array.isArray(Q.value)?Q.value:[Q.value];for(let dt=0,ft=rt.length;dt<ft;dt++){const q=rt[dt],ut=R(q),K=N%V,vt=K%ut.boundary,St=K+vt;N+=vt,St!==0&&V-St<ut.storage&&(N+=V-St),Q.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=N,N+=ut.storage}}}const G=N%V;return G>0&&(N+=V-G),L.__size=N,L.__cache={},this}function R(L){const O={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(O.boundary=4,O.storage=4):L.isVector2?(O.boundary=8,O.storage=8):L.isVector3||L.isColor?(O.boundary=16,O.storage=12):L.isVector4?(O.boundary=16,O.storage=16):L.isMatrix3?(O.boundary=48,O.storage=48):L.isMatrix4?(O.boundary=64,O.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),O}function y(L){const O=L.target;O.removeEventListener("dispose",y);const N=h.indexOf(O.__bindingPointIndex);h.splice(N,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function S(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},c={}}return{bind:m,update:p,dispose:S}}class aw{constructor(e={}){const{canvas:i=U2(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),R=new Int32Array(4);let y=null,S=null;const L=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let V=!1;this._outputColorSpace=ci;let G=0,I=0,z=null,A=-1,C=null;const B=new qe,Q=new qe;let rt=null;const dt=new ve(0);let ft=0,q=i.width,ut=i.height,K=1,vt=null,St=null;const Gt=new qe(0,0,q,ut),oe=new qe(0,0,q,ut);let Ae=!1;const H=new Vm;let ct=!1,tt=!1;const st=new tn,Mt=new it,Ut=new qe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function qt(){return z===null?K:1}let F=s;function Ve(D,Z){return i.getContext(D,Z)}try{const D={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Nm}`),i.addEventListener("webglcontextlost",Dt,!1),i.addEventListener("webglcontextrestored",Vt,!1),i.addEventListener("webglcontextcreationerror",yt,!1),F===null){const Z="webgl2";if(F=Ve(Z,D),F===null)throw Ve(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let re,Jt,Lt,ae,Ft,le,Ye,Ze,U,T,nt,mt,xt,ht,kt,wt,Wt,Kt,Tt,Ot,ie,Zt,Pt,fe;function X(){re=new p3(F),re.init(),Zt=new KR(F,re),Jt=new o3(F,re,e,Zt),Lt=new WR(F,re),Jt.reversedDepthBuffer&&x&&Lt.buffers.depth.setReversed(!0),ae=new _3(F),Ft=new PR,le=new ZR(F,re,Lt,Ft,Jt,Zt,ae),Ye=new u3(N),Ze=new d3(N),U=new Eb(F),Pt=new s3(F,U),T=new m3(F,U,ae,Pt),nt=new x3(F,T,U,ae),Tt=new v3(F,Jt,le),wt=new l3(Ft),mt=new OR(N,Ye,Ze,re,Jt,Pt,wt),xt=new nw(N,Ft),ht=new IR,kt=new kR(re),Kt=new a3(N,Ye,Ze,Lt,nt,M,m),Wt=new qR(N,nt,Jt),fe=new iw(F,ae,Jt,Lt),Ot=new r3(F,re,ae),ie=new g3(F,re,ae),ae.programs=mt.programs,N.capabilities=Jt,N.extensions=re,N.properties=Ft,N.renderLists=ht,N.shadowMap=Wt,N.state=Lt,N.info=ae}X();const At=new tw(N,F);this.xr=At,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const D=re.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=re.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(D){D!==void 0&&(K=D,this.setSize(q,ut,!1))},this.getSize=function(D){return D.set(q,ut)},this.setSize=function(D,Z,ot=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=D,ut=Z,i.width=Math.floor(D*K),i.height=Math.floor(Z*K),ot===!0&&(i.style.width=D+"px",i.style.height=Z+"px"),this.setViewport(0,0,D,Z)},this.getDrawingBufferSize=function(D){return D.set(q*K,ut*K).floor()},this.setDrawingBufferSize=function(D,Z,ot){q=D,ut=Z,K=ot,i.width=Math.floor(D*ot),i.height=Math.floor(Z*ot),this.setViewport(0,0,D,Z)},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(Gt)},this.setViewport=function(D,Z,ot,lt){D.isVector4?Gt.set(D.x,D.y,D.z,D.w):Gt.set(D,Z,ot,lt),Lt.viewport(B.copy(Gt).multiplyScalar(K).round())},this.getScissor=function(D){return D.copy(oe)},this.setScissor=function(D,Z,ot,lt){D.isVector4?oe.set(D.x,D.y,D.z,D.w):oe.set(D,Z,ot,lt),Lt.scissor(Q.copy(oe).multiplyScalar(K).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(D){Lt.setScissorTest(Ae=D)},this.setOpaqueSort=function(D){vt=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(D=!0,Z=!0,ot=!0){let lt=0;if(D){let J=!1;if(z!==null){const bt=z.texture.format;J=bt===Fm||bt===Bm||bt===Im}if(J){const bt=z.texture.type,zt=bt===ta||bt===tr||bt===Ll||bt===Ol||bt===Om||bt===Pm,Bt=Kt.getClearColor(),Ct=Kt.getClearAlpha(),Xt=Bt.r,ne=Bt.g,te=Bt.b;zt?(b[0]=Xt,b[1]=ne,b[2]=te,b[3]=Ct,F.clearBufferuiv(F.COLOR,0,b)):(R[0]=Xt,R[1]=ne,R[2]=te,R[3]=Ct,F.clearBufferiv(F.COLOR,0,R))}else lt|=F.COLOR_BUFFER_BIT}Z&&(lt|=F.DEPTH_BUFFER_BIT),ot&&(lt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Dt,!1),i.removeEventListener("webglcontextrestored",Vt,!1),i.removeEventListener("webglcontextcreationerror",yt,!1),Kt.dispose(),ht.dispose(),kt.dispose(),Ft.dispose(),Ye.dispose(),Ze.dispose(),nt.dispose(),Pt.dispose(),fe.dispose(),mt.dispose(),At.dispose(),At.removeEventListener("sessionstart",gn),At.removeEventListener("sessionend",On),ea.stop()};function Dt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const D=ae.autoReset,Z=Wt.enabled,ot=Wt.autoUpdate,lt=Wt.needsUpdate,J=Wt.type;X(),ae.autoReset=D,Wt.enabled=Z,Wt.autoUpdate=ot,Wt.needsUpdate=lt,Wt.type=J}function yt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function _t(D){const Z=D.target;Z.removeEventListener("dispose",_t),Yt(Z)}function Yt(D){ce(D),Ft.remove(D)}function ce(D){const Z=Ft.get(D).programs;Z!==void 0&&(Z.forEach(function(ot){mt.releaseProgram(ot)}),D.isShaderMaterial&&mt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Z,ot,lt,J,bt){Z===null&&(Z=Rt);const zt=J.isMesh&&J.matrixWorld.determinant()<0,Bt=Yl(D,Z,ot,lt,J);Lt.setMaterial(lt,zt);let Ct=ot.index,Xt=1;if(lt.wireframe===!0){if(Ct=T.getWireframeAttribute(ot),Ct===void 0)return;Xt=2}const ne=ot.drawRange,te=ot.attributes.position;let xe=ne.start*Xt,Ie=(ne.start+ne.count)*Xt;bt!==null&&(xe=Math.max(xe,bt.start*Xt),Ie=Math.min(Ie,(bt.start+bt.count)*Xt)),Ct!==null?(xe=Math.max(xe,0),Ie=Math.min(Ie,Ct.count)):te!=null&&(xe=Math.max(xe,0),Ie=Math.min(Ie,te.count));const $e=Ie-xe;if($e<0||$e===1/0)return;Pt.setup(J,lt,Bt,ot,Ct);let Oe,Ce=Ot;if(Ct!==null&&(Oe=U.get(Ct),Ce=ie,Ce.setIndex(Oe)),J.isMesh)lt.wireframe===!0?(Lt.setLineWidth(lt.wireframeLinewidth*qt()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(J.isLine){let ee=lt.linewidth;ee===void 0&&(ee=1),Lt.setLineWidth(ee*qt()),J.isLineSegments?Ce.setMode(F.LINES):J.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else J.isPoints?Ce.setMode(F.POINTS):J.isSprite&&Ce.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Il("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ee=J._multiDrawStarts,Pe=J._multiDrawCounts,ge=J._multiDrawCount,_n=Ct?U.get(Ct).bytesPerElement:1,$n=Ft.get(lt).currentProgram.getUniforms();for(let De=0;De<ge;De++)$n.setValue(F,"_gl_DrawID",De),Ce.render(ee[De]/_n,Pe[De])}else if(J.isInstancedMesh)Ce.renderInstances(xe,$e,J.count);else if(ot.isInstancedBufferGeometry){const ee=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Pe=Math.min(ot.instanceCount,ee);Ce.renderInstances(xe,$e,Pe)}else Ce.render(xe,$e)};function ke(D,Z,ot){D.transparent===!0&&D.side===Ea&&D.forceSinglePass===!1?(D.side=jn,D.needsUpdate=!0,pi(D,Z,ot),D.side=ps,D.needsUpdate=!0,pi(D,Z,ot),D.side=Ea):pi(D,Z,ot)}this.compile=function(D,Z,ot=null){ot===null&&(ot=D),S=kt.get(ot),S.init(Z),O.push(S),ot.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),D!==ot&&D.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights();const lt=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const bt=J.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){const Bt=bt[zt];ke(Bt,ot,J),lt.add(Bt)}else ke(bt,ot,J),lt.add(bt)}),S=O.pop(),lt},this.compileAsync=function(D,Z,ot=null){const lt=this.compile(D,Z,ot);return new Promise(J=>{function bt(){if(lt.forEach(function(zt){Ft.get(zt).currentProgram.isReady()&&lt.delete(zt)}),lt.size===0){J(D);return}setTimeout(bt,10)}re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Me=null;function nn(D){Me&&Me(D)}function gn(){ea.stop()}function On(){ea.start()}const ea=new pS;ea.setAnimationLoop(nn),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(D){Me=D,At.setAnimationLoop(D),D===null?ea.stop():ea.start()},At.addEventListener("sessionstart",gn),At.addEventListener("sessionend",On),this.render=function(D,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(Z),Z=At.getCamera()),D.isScene===!0&&D.onBeforeRender(N,D,Z,z),S=kt.get(D,O.length),S.init(Z),O.push(S),st.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H.setFromProjectionMatrix(st,$i,Z.reversedDepth),tt=this.localClippingEnabled,ct=wt.init(this.clippingPlanes,tt),y=ht.get(D,L.length),y.init(),L.push(y),At.enabled===!0&&At.isPresenting===!0){const bt=N.xr.getDepthSensingMesh();bt!==null&&Ro(bt,Z,-1/0,N.sortObjects)}Ro(D,Z,0,N.sortObjects),y.finish(),N.sortObjects===!0&&y.sort(vt,St),Et=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Et&&Kt.addToRenderList(y,D),this.info.render.frame++,ct===!0&&wt.beginShadows();const ot=S.state.shadowsArray;Wt.render(ot,D,Z),ct===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=y.opaque,J=y.transmissive;if(S.setupLights(),Z.isArrayCamera){const bt=Z.cameras;if(J.length>0)for(let zt=0,Bt=bt.length;zt<Bt;zt++){const Ct=bt[zt];gs(lt,J,D,Ct)}Et&&Kt.render(D);for(let zt=0,Bt=bt.length;zt<Bt;zt++){const Ct=bt[zt];ql(y,D,Ct,Ct.viewport)}}else J.length>0&&gs(lt,J,D,Z),Et&&Kt.render(D),ql(y,D,Z);z!==null&&I===0&&(le.updateMultisampleRenderTarget(z),le.updateRenderTargetMipmap(z)),D.isScene===!0&&D.onAfterRender(N,D,Z),Pt.resetDefaultState(),A=-1,C=null,O.pop(),O.length>0?(S=O[O.length-1],ct===!0&&wt.setGlobalState(N.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?y=L[L.length-1]:y=null};function Ro(D,Z,ot,lt){if(D.visible===!1)return;if(D.layers.test(Z.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Z);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||H.intersectsSprite(D)){lt&&Ut.setFromMatrixPosition(D.matrixWorld).applyMatrix4(st);const zt=nt.update(D),Bt=D.material;Bt.visible&&y.push(D,zt,Bt,ot,Ut.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||H.intersectsObject(D))){const zt=nt.update(D),Bt=D.material;if(lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ut.copy(D.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ut.copy(zt.boundingSphere.center)),Ut.applyMatrix4(D.matrixWorld).applyMatrix4(st)),Array.isArray(Bt)){const Ct=zt.groups;for(let Xt=0,ne=Ct.length;Xt<ne;Xt++){const te=Ct[Xt],xe=Bt[te.materialIndex];xe&&xe.visible&&y.push(D,zt,xe,ot,Ut.z,te)}}else Bt.visible&&y.push(D,zt,Bt,ot,Ut.z,null)}}const bt=D.children;for(let zt=0,Bt=bt.length;zt<Bt;zt++)Ro(bt[zt],Z,ot,lt)}function ql(D,Z,ot,lt){const J=D.opaque,bt=D.transmissive,zt=D.transparent;S.setupLightsView(ot),ct===!0&&wt.setGlobalState(N.clippingPlanes,ot),lt&&Lt.viewport(B.copy(lt)),J.length>0&&na(J,Z,ot),bt.length>0&&na(bt,Z,ot),zt.length>0&&na(zt,Z,ot),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function gs(D,Z,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[lt.id]===void 0&&(S.state.transmissionRenderTarget[lt.id]=new er(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Fl:ta,minFilter:Js,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const bt=S.state.transmissionRenderTarget[lt.id],zt=lt.viewport||B;bt.setSize(zt.z*N.transmissionResolutionScale,zt.w*N.transmissionResolutionScale);const Bt=N.getRenderTarget(),Ct=N.getActiveCubeFace(),Xt=N.getActiveMipmapLevel();N.setRenderTarget(bt),N.getClearColor(dt),ft=N.getClearAlpha(),ft<1&&N.setClearColor(16777215,.5),N.clear(),Et&&Kt.render(ot);const ne=N.toneMapping;N.toneMapping=hs;const te=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),S.setupLightsView(lt),ct===!0&&wt.setGlobalState(N.clippingPlanes,lt),na(D,ot,lt),le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt),re.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ie=0,$e=Z.length;Ie<$e;Ie++){const Oe=Z[Ie],Ce=Oe.object,ee=Oe.geometry,Pe=Oe.material,ge=Oe.group;if(Pe.side===Ea&&Ce.layers.test(lt.layers)){const _n=Pe.side;Pe.side=jn,Pe.needsUpdate=!0,_s(Ce,ot,lt,ee,Pe,ge),Pe.side=_n,Pe.needsUpdate=!0,xe=!0}}xe===!0&&(le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt))}N.setRenderTarget(Bt,Ct,Xt),N.setClearColor(dt,ft),te!==void 0&&(lt.viewport=te),N.toneMapping=ne}function na(D,Z,ot){const lt=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,bt=D.length;J<bt;J++){const zt=D[J],Bt=zt.object,Ct=zt.geometry,Xt=zt.group;let ne=zt.material;ne.allowOverride===!0&&lt!==null&&(ne=lt),Bt.layers.test(ot.layers)&&_s(Bt,Z,ot,Ct,ne,Xt)}}function _s(D,Z,ot,lt,J,bt){D.onBeforeRender(N,Z,ot,lt,J,bt),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(N,Z,ot,lt,D,bt),J.transparent===!0&&J.side===Ea&&J.forceSinglePass===!1?(J.side=jn,J.needsUpdate=!0,N.renderBufferDirect(ot,Z,lt,J,D,bt),J.side=ps,J.needsUpdate=!0,N.renderBufferDirect(ot,Z,lt,J,D,bt),J.side=Ea):N.renderBufferDirect(ot,Z,lt,J,D,bt),D.onAfterRender(N,Z,ot,lt,J,bt)}function pi(D,Z,ot){Z.isScene!==!0&&(Z=Rt);const lt=Ft.get(D),J=S.state.lights,bt=S.state.shadowsArray,zt=J.state.version,Bt=mt.getParameters(D,J.state,bt,Z,ot),Ct=mt.getProgramCacheKey(Bt);let Xt=lt.programs;lt.environment=D.isMeshStandardMaterial?Z.environment:null,lt.fog=Z.fog,lt.envMap=(D.isMeshStandardMaterial?Ze:Ye).get(D.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&D.envMap===null?Z.environmentRotation:D.envMapRotation,Xt===void 0&&(D.addEventListener("dispose",_t),Xt=new Map,lt.programs=Xt);let ne=Xt.get(Ct);if(ne!==void 0){if(lt.currentProgram===ne&&lt.lightsStateVersion===zt)return wa(D,Bt),ne}else Bt.uniforms=mt.getUniforms(D),D.onBeforeCompile(Bt,N),ne=mt.acquireProgram(Bt,Ct),Xt.set(Ct,ne),lt.uniforms=Bt.uniforms;const te=lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(te.clippingPlanes=wt.uniform),wa(D,Bt),lt.needsLights=Wl(D),lt.lightsStateVersion=zt,lt.needsLights&&(te.ambientLightColor.value=J.state.ambient,te.lightProbe.value=J.state.probe,te.directionalLights.value=J.state.directional,te.directionalLightShadows.value=J.state.directionalShadow,te.spotLights.value=J.state.spot,te.spotLightShadows.value=J.state.spotShadow,te.rectAreaLights.value=J.state.rectArea,te.ltc_1.value=J.state.rectAreaLTC1,te.ltc_2.value=J.state.rectAreaLTC2,te.pointLights.value=J.state.point,te.pointLightShadows.value=J.state.pointShadow,te.hemisphereLights.value=J.state.hemi,te.directionalShadowMap.value=J.state.directionalShadowMap,te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,te.spotShadowMap.value=J.state.spotShadowMap,te.spotLightMatrix.value=J.state.spotLightMatrix,te.spotLightMap.value=J.state.spotLightMap,te.pointShadowMap.value=J.state.pointShadowMap,te.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=ne,lt.uniformsList=null,ne}function vs(D){if(D.uniformsList===null){const Z=D.currentProgram.getUniforms();D.uniformsList=Yc.seqWithValue(Z.seq,D.uniforms)}return D.uniformsList}function wa(D,Z){const ot=Ft.get(D);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function Yl(D,Z,ot,lt,J){Z.isScene!==!0&&(Z=Rt),le.resetTextureUnits();const bt=Z.fog,zt=lt.isMeshStandardMaterial?Z.environment:null,Bt=z===null?N.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:yo,Ct=(lt.isMeshStandardMaterial?Ze:Ye).get(lt.envMap||zt),Xt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ne=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),te=!!ot.morphAttributes.position,xe=!!ot.morphAttributes.normal,Ie=!!ot.morphAttributes.color;let $e=hs;lt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&($e=N.toneMapping);const Oe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ce=Oe!==void 0?Oe.length:0,ee=Ft.get(lt),Pe=S.state.lights;if(ct===!0&&(tt===!0||D!==C)){const sn=D===C&&lt.id===A;wt.setState(lt,D,sn)}let ge=!1;lt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Pe.state.version||ee.outputColorSpace!==Bt||J.isBatchedMesh&&ee.batching===!1||!J.isBatchedMesh&&ee.batching===!0||J.isBatchedMesh&&ee.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ee.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ee.instancing===!1||!J.isInstancedMesh&&ee.instancing===!0||J.isSkinnedMesh&&ee.skinning===!1||!J.isSkinnedMesh&&ee.skinning===!0||J.isInstancedMesh&&ee.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ee.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ee.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ee.instancingMorph===!1&&J.morphTexture!==null||ee.envMap!==Ct||lt.fog===!0&&ee.fog!==bt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==wt.numPlanes||ee.numIntersection!==wt.numIntersection)||ee.vertexAlphas!==Xt||ee.vertexTangents!==ne||ee.morphTargets!==te||ee.morphNormals!==xe||ee.morphColors!==Ie||ee.toneMapping!==$e||ee.morphTargetsCount!==Ce)&&(ge=!0):(ge=!0,ee.__version=lt.version);let _n=ee.currentProgram;ge===!0&&(_n=pi(lt,Z,J));let $n=!1,De=!1,Ca=!1;const Ke=_n.getUniforms(),Fn=ee.uniforms;if(Lt.useProgram(_n.program)&&($n=!0,De=!0,Ca=!0),lt.id!==A&&(A=lt.id,De=!0),$n||C!==D){Lt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ke.setValue(F,"projectionMatrix",D.projectionMatrix),Ke.setValue(F,"viewMatrix",D.matrixWorldInverse);const Pn=Ke.map.cameraPosition;Pn!==void 0&&Pn.setValue(F,Mt.setFromMatrixPosition(D.matrixWorld)),Jt.logarithmicDepthBuffer&&Ke.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ke.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,De=!0,Ca=!0)}if(J.isSkinnedMesh){Ke.setOptional(F,J,"bindMatrix"),Ke.setOptional(F,J,"bindMatrixInverse");const sn=J.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ke.setValue(F,"boneTexture",sn.boneTexture,le))}J.isBatchedMesh&&(Ke.setOptional(F,J,"batchingTexture"),Ke.setValue(F,"batchingTexture",J._matricesTexture,le),Ke.setOptional(F,J,"batchingIdTexture"),Ke.setValue(F,"batchingIdTexture",J._indirectTexture,le),Ke.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&Ke.setValue(F,"batchingColorTexture",J._colorsTexture,le));const cn=ot.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Tt.update(J,ot,_n),(De||ee.receiveShadow!==J.receiveShadow)&&(ee.receiveShadow=J.receiveShadow,Ke.setValue(F,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Fn.envMap.value=Ct,Fn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Z.environment!==null&&(Fn.envMapIntensity.value=Z.environmentIntensity),De&&(Ke.setValue(F,"toneMappingExposure",N.toneMappingExposure),ee.needsLights&&uf(Fn,Ca),bt&&lt.fog===!0&&xt.refreshFogUniforms(Fn,bt),xt.refreshMaterialUniforms(Fn,lt,K,ut,S.state.transmissionRenderTarget[D.id]),Yc.upload(F,vs(ee),Fn,le)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Yc.upload(F,vs(ee),Fn,le),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ke.setValue(F,"center",J.center),Ke.setValue(F,"modelViewMatrix",J.modelViewMatrix),Ke.setValue(F,"normalMatrix",J.normalMatrix),Ke.setValue(F,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const sn=lt.uniformsGroups;for(let Pn=0,ir=sn.length;Pn<ir;Pn++){const Bi=sn[Pn];fe.update(Bi,_n),fe.bind(Bi,_n)}}return _n}function uf(D,Z){D.ambientLightColor.needsUpdate=Z,D.lightProbe.needsUpdate=Z,D.directionalLights.needsUpdate=Z,D.directionalLightShadows.needsUpdate=Z,D.pointLights.needsUpdate=Z,D.pointLightShadows.needsUpdate=Z,D.spotLights.needsUpdate=Z,D.spotLightShadows.needsUpdate=Z,D.rectAreaLights.needsUpdate=Z,D.hemisphereLights.needsUpdate=Z}function Wl(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(D,Z,ot){const lt=Ft.get(D);lt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Ft.get(D.texture).__webglTexture=Z,Ft.get(D.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Z){const ot=Ft.get(D);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0};const wo=F.createFramebuffer();this.setRenderTarget=function(D,Z=0,ot=0){z=D,G=Z,I=ot;let lt=!0,J=null,bt=!1,zt=!1;if(D){const Ct=Ft.get(D);if(Ct.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(F.FRAMEBUFFER,null),lt=!1;else if(Ct.__webglFramebuffer===void 0)le.setupRenderTarget(D);else if(Ct.__hasExternalTextures)le.rebindTextures(D,Ft.get(D.texture).__webglTexture,Ft.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const te=D.depthTexture;if(Ct.__boundDepthTexture!==te){if(te!==null&&Ft.has(te)&&(D.width!==te.image.width||D.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(D)}}const Xt=D.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(zt=!0);const ne=Ft.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ne[Z])?J=ne[Z][ot]:J=ne[Z],bt=!0):D.samples>0&&le.useMultisampledRTT(D)===!1?J=Ft.get(D).__webglMultisampledFramebuffer:Array.isArray(ne)?J=ne[ot]:J=ne,B.copy(D.viewport),Q.copy(D.scissor),rt=D.scissorTest}else B.copy(Gt).multiplyScalar(K).floor(),Q.copy(oe).multiplyScalar(K).floor(),rt=Ae;if(ot!==0&&(J=wo),Lt.bindFramebuffer(F.FRAMEBUFFER,J)&&lt&&Lt.drawBuffers(D,J),Lt.viewport(B),Lt.scissor(Q),Lt.setScissorTest(rt),bt){const Ct=Ft.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ct.__webglTexture,ot)}else if(zt){const Ct=Z;for(let Xt=0;Xt<D.textures.length;Xt++){const ne=Ft.get(D.textures[Xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Xt,ne.__webglTexture,ot,Ct)}}else if(D!==null&&ot!==0){const Ct=Ft.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ct.__webglTexture,ot)}A=-1},this.readRenderTargetPixels=function(D,Z,ot,lt,J,bt,zt,Bt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ft.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Ct){Lt.bindFramebuffer(F.FRAMEBUFFER,Ct);try{const Xt=D.textures[Bt],ne=Xt.format,te=Xt.type;if(!Jt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=D.width-lt&&ot>=0&&ot<=D.height-J&&(D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Bt),F.readPixels(Z,ot,lt,J,Zt.convert(ne),Zt.convert(te),bt))}finally{const Xt=z!==null?Ft.get(z).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(D,Z,ot,lt,J,bt,zt,Bt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ft.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Ct)if(Z>=0&&Z<=D.width-lt&&ot>=0&&ot<=D.height-J){Lt.bindFramebuffer(F.FRAMEBUFFER,Ct);const Xt=D.textures[Bt],ne=Xt.format,te=Xt.type;if(!Jt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Bt),F.readPixels(Z,ot,lt,J,Zt.convert(ne),Zt.convert(te),0);const Ie=z!==null?Ft.get(z).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,Ie);const $e=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await L2(F,$e,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.deleteBuffer(xe),F.deleteSync($e),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Z=null,ot=0){const lt=Math.pow(2,-ot),J=Math.floor(D.image.width*lt),bt=Math.floor(D.image.height*lt),zt=Z!==null?Z.x:0,Bt=Z!==null?Z.y:0;le.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,ot,0,0,zt,Bt,J,bt),Lt.unbindTexture()};const xs=F.createFramebuffer(),cf=F.createFramebuffer();this.copyTextureToTexture=function(D,Z,ot=null,lt=null,J=0,bt=null){bt===null&&(J!==0?(Il("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=J,J=0):bt=0);let zt,Bt,Ct,Xt,ne,te,xe,Ie,$e;const Oe=D.isCompressedTexture?D.mipmaps[bt]:D.image;if(ot!==null)zt=ot.max.x-ot.min.x,Bt=ot.max.y-ot.min.y,Ct=ot.isBox3?ot.max.z-ot.min.z:1,Xt=ot.min.x,ne=ot.min.y,te=ot.isBox3?ot.min.z:0;else{const cn=Math.pow(2,-J);zt=Math.floor(Oe.width*cn),Bt=Math.floor(Oe.height*cn),D.isDataArrayTexture?Ct=Oe.depth:D.isData3DTexture?Ct=Math.floor(Oe.depth*cn):Ct=1,Xt=0,ne=0,te=0}lt!==null?(xe=lt.x,Ie=lt.y,$e=lt.z):(xe=0,Ie=0,$e=0);const Ce=Zt.convert(Z.format),ee=Zt.convert(Z.type);let Pe;Z.isData3DTexture?(le.setTexture3D(Z,0),Pe=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(le.setTexture2DArray(Z,0),Pe=F.TEXTURE_2D_ARRAY):(le.setTexture2D(Z,0),Pe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const ge=F.getParameter(F.UNPACK_ROW_LENGTH),_n=F.getParameter(F.UNPACK_IMAGE_HEIGHT),$n=F.getParameter(F.UNPACK_SKIP_PIXELS),De=F.getParameter(F.UNPACK_SKIP_ROWS),Ca=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Oe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Xt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ne),F.pixelStorei(F.UNPACK_SKIP_IMAGES,te);const Ke=D.isDataArrayTexture||D.isData3DTexture,Fn=Z.isDataArrayTexture||Z.isData3DTexture;if(D.isDepthTexture){const cn=Ft.get(D),sn=Ft.get(Z),Pn=Ft.get(cn.__renderTarget),ir=Ft.get(sn.__renderTarget);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let Bi=0;Bi<Ct;Bi++)Ke&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(D).__webglTexture,J,te+Bi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(Z).__webglTexture,bt,$e+Bi)),F.blitFramebuffer(Xt,ne,zt,Bt,xe,Ie,zt,Bt,F.DEPTH_BUFFER_BIT,F.NEAREST);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||Ft.has(D)){const cn=Ft.get(D),sn=Ft.get(Z);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,xs),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,cf);for(let Pn=0;Pn<Ct;Pn++)Ke?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,cn.__webglTexture,J,te+Pn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,cn.__webglTexture,J),Fn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,bt,$e+Pn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,bt),J!==0?F.blitFramebuffer(Xt,ne,zt,Bt,xe,Ie,zt,Bt,F.COLOR_BUFFER_BIT,F.NEAREST):Fn?F.copyTexSubImage3D(Pe,bt,xe,Ie,$e+Pn,Xt,ne,zt,Bt):F.copyTexSubImage2D(Pe,bt,xe,Ie,Xt,ne,zt,Bt);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Fn?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Pe,bt,xe,Ie,$e,zt,Bt,Ct,Ce,ee,Oe.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,bt,xe,Ie,$e,zt,Bt,Ct,Ce,Oe.data):F.texSubImage3D(Pe,bt,xe,Ie,$e,zt,Bt,Ct,Ce,ee,Oe):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,bt,xe,Ie,zt,Bt,Ce,ee,Oe.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,bt,xe,Ie,Oe.width,Oe.height,Ce,Oe.data):F.texSubImage2D(F.TEXTURE_2D,bt,xe,Ie,zt,Bt,Ce,ee,Oe);F.pixelStorei(F.UNPACK_ROW_LENGTH,ge),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_n),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$n),F.pixelStorei(F.UNPACK_SKIP_ROWS,De),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ca),bt===0&&Z.generateMipmaps&&F.generateMipmap(Pe),Lt.unbindTexture()},this.initRenderTarget=function(D){Ft.get(D).__webglFramebuffer===void 0&&le.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?le.setTextureCube(D,0):D.isData3DTexture?le.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?le.setTexture2DArray(D,0):le.setTexture2D(D,0),Lt.unbindTexture()},this.resetState=function(){G=0,I=0,z=null,Lt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}class sw extends uS{constructor(){super();const e=new To;e.deleteAttribute("uv");const i=new Bl({side:jn}),s=new Bl,l=new _b(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const c=new xn(e,i);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const h=new ob(e,s,6),d=new An;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const m=new xn(e,ao(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new xn(e,ao(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const _=new xn(e,ao(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const g=new xn(e,ao(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const x=new xn(e,ao(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const M=new xn(e,ao(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(const i of e)i.dispose()}}function ao(o){return new hb({color:0,emissive:16777215,emissiveIntensity:o})}const rw=["Matte","Silk","Dual silk","Tri silk","Rainbow"],sf=[["red","#b3262e"],["gold","#c9a24a"],["silver","#c0c0c8"],["green","#2e7d4f"],["white","#f2efe8"],["black","#222226"],["blue","#2a5db0"],["purple","#6a3d9a"],["pink","#e58fb1"],["orange","#e8752a"]];function so(o){const e=sf.find(([i])=>i===o);if(!e)throw new Error(`no swatch ${o}`);return e[1]}const ow={Matte:1,Silk:1,"Dual silk":2,"Tri silk":3,Rainbow:3},xS={bauble:{finish:"Matte",colors:[so("red"),so("gold"),so("green")]},cap:{finish:"Matte",colors:[so("gold"),so("silver"),so("red")]}},rf=({finish:o,colors:e})=>e.slice(0,ow[o]),SS=o=>sf.find(([,e])=>e===o)?.[0]??o;function lw(o){const e=rf(o).map(SS),i=e.length===1?e[0]:`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`;return`${{Matte:"Matte",Silk:"Silk","Dual silk":"Silk, dual","Tri silk":"Silk, tri",Rainbow:"Rainbow, neck to tip"}[o.finish]}: ${i}`}const uw=o=>[1,3,5].map(e=>parseInt(o.slice(e,e+2),16)/255),p1=(o,e,i)=>[0,1,2].map(s=>o[s]+(e[s]-o[s])*i),cw=o=>o*o*(3-2*o);function fw(o,e,i){const s=rf(o).map(uw);if(o.finish==="Rainbow"){const m=Math.min(Math.max(i,0),1)*2,p=Math.min(Math.floor(m),1);return p1(s[p],s[p+1],m-p)}if(s.length===1)return s[0];const l=s.length,c=(e/(2*Math.PI)*l%l+l)%l,h=Math.floor(c),d=c-h;return p1(s[h],s[(h+1)%l],cw(Math.min(Math.max((d-.25)*2,0),1)))}const hw=15721938,dw=.1,pw=4,m1=.01,mw=new it(.75,-1.6,0).normalize(),gw=Math.atan2(.6,Math.hypot(.75,-1.6)),g1=80*Math.PI/180;function Mp(o,e){const i=new Ra;i.setAttribute("position",new di(e,3)),i.computeVertexNormals(),o.geometry.dispose(),o.geometry=i}function Ic(o,e,i){o.material.dispose(),o.material=e.finish==="Matte"?new Bl({vertexColors:!0,roughness:.5,metalness:0}):new fb({vertexColors:!0,roughness:.25,metalness:.3,clearcoat:1,clearcoatRoughness:.08,envMap:i,envMapIntensity:.5});const s=o.geometry.getAttribute("position"),l=p=>s.getZ(p)*o.scale.z;let[c,h]=[-1/0,1/0];for(let p=0;p<s.count;p++)[c,h]=[Math.max(c,l(p)),Math.min(h,l(p))];const d=new Float32Array(s.count*3),m=new ve;for(let p=0;p<s.count;p++){const[_,g,x]=fw(e,Math.atan2(s.getY(p),s.getX(p)),(c-l(p))/(c-h));m.setRGB(_,g,x,ci).toArray(d,p*3)}o.geometry.setAttribute("color",new di(d,3))}function of({mesh:o,filament:e,playing:i,onPlaying:s,ornament:l,pose:c="hanging"}){const h=Qt.useRef(null),d=Qt.useRef(null),m=Qt.useRef({playing:i,onPlaying:s,filament:e});return Qt.useEffect(()=>{m.current={playing:i,onPlaying:s,filament:e},d.current&&(d.current.due=!0)},[i,s,e]),Qt.useEffect(()=>{const p=h.current;if(!p)return;const _=new aw({canvas:p,antialias:!0});_.setPixelRatio(devicePixelRatio);const g=new uS;g.background=new ve(hw);const[x,M,b]=[0,1,2].map(()=>new xn(new Ra,new Bl));M.scale.z=-1;const R=new uo;R.add(x,M);const y=new uo;y.add(R,b),g.add(y),g.add(new mb(16777215,9075302,1.6));const S=new xb(16777215,2.2);S.position.set(1,-1.5,2),g.add(S);const L=new fi(30,1,1,2e3);L.up.set(0,0,1);const O=new Sm(_),N=O.fromScene(new sw,.04).texture;O.dispose();const V={camera:L,bauble:x,cap:M,hanger:b,posed:y,room:N,centre:new it,distance:1,rise:gw,due:!0};d.current=V;const G=new ResizeObserver(()=>{_.setSize(p.clientWidth,p.clientHeight,!1),L.aspect=p.clientWidth/p.clientHeight,L.updateProjectionMatrix(),V.due=!0});G.observe(p);let I=null;const z=rt=>{rt.button===0&&(p.setPointerCapture(rt.pointerId),I={x:rt.clientX,y:rt.clientY,dragged:!1})},A=rt=>{if(!I)return;const[dt,ft]=[rt.clientX-I.x,rt.clientY-I.y];!I.dragged&&Math.hypot(dt,ft)<pw||(!I.dragged&&m.current.playing&&m.current.onPlaying(!1),I={x:rt.clientX,y:rt.clientY,dragged:!0},R.rotation.z+=dt*m1,V.rise=Math.min(Math.max(V.rise+ft*m1,-g1),g1),V.due=!0)},C=()=>{I&&!I.dragged&&m.current.onPlaying(!m.current.playing),I=null},B=()=>I=null;p.addEventListener("pointerdown",z),p.addEventListener("pointermove",A),p.addEventListener("pointerup",C),p.addEventListener("pointercancel",B);const Q=new yb;return _.setAnimationLoop(()=>{const rt=Q.getDelta();if(m.current.playing)R.rotation.z+=dw*rt;else if(!V.due)return;const dt=mw.clone().multiplyScalar(Math.cos(V.rise)).setZ(Math.sin(V.rise));L.position.copy(V.centre).addScaledVector(dt,V.distance),L.lookAt(V.centre),_.render(g,L),V.due=!1}),()=>{_.setAnimationLoop(null),G.disconnect(),p.removeEventListener("pointerdown",z),p.removeEventListener("pointermove",A),p.removeEventListener("pointerup",C),p.removeEventListener("pointercancel",B),N.dispose(),_.dispose(),_.forceContextLoss()}},[]),Qt.useEffect(()=>{if(!o||!d.current)return;const p=d.current,{bauble:_,cap:g,hanger:x,posed:M,room:b}=p;if(Mp(_,o),l&&(Mp(g,l.cap),Mp(x,l.hanger),g.position.z=l.capAt,x.position.z=l.hangerAt),Ic(_,m.current.filament.bauble,b),l)for(const L of[g,x])Ic(L,m.current.filament.cap,b);const R=L=>(L.updateMatrix(),new Aa().setFromBufferAttribute(L.geometry.getAttribute("position")).applyMatrix4(L.matrix));_.visible=!l||c!=="apart",M.rotation.x=l&&c==="apart"?Math.PI:0,l&&c==="apart"&&(x.position.z-=R(x).max.z-R(g).min.z+2),M.updateMatrix();const y=new Aa;for(const L of l?c==="hanging"?[_,g,x]:[g,x]:[_])y.union(R(L));y.applyMatrix4(M.matrix),c==="on"&&(y.min.z-=y.max.z-y.min.z);const S=y.getSize(new it);p.centre.set(0,0,(y.min.z+y.max.z)/2),p.distance=Math.max(S.x,S.y,S.z)/2/Math.tan(15*Math.PI/180)*(c==="hanging"?1.25:1.5),p.due=!0},[o,l,c]),Qt.useEffect(()=>{if(!o||!d.current)return;const{bauble:p,cap:_,hanger:g,room:x}=d.current;if(Ic(p,e.bauble,x),l)for(const M of[_,g])Ic(M,e.cap,x)},[e]),w.jsx("canvas",{className:"viewer",ref:h})}const jm=Dm(Rn).find(o=>o.name==="Cap");if(!jm)throw new Error("the model has no Cap tab");const _1=jm.knobs.map(o=>o.name),Jc=jm.knobs.find(o=>o.name==="fit_clearance");if(!Jc||!("step"in Jc))throw new Error("the model has no fit_clearance slider");const _w=Jc.label.replace(/ \(mm\)$/,""),vw=Jc.step,ro=(o,e)=>Number(lo(Rn,o,e)),yS=["Print normally","0.2 mm layers","3 walls","20% infill","no supports","open end up"];function MS(o,e){Qt.useEffect(()=>{o.ask("cap()",_1,e),o.ask("hanger()",_1,e)});const[i,s]=[o.rendered["cap()"],o.rendered["hanger()"]];return Qt.useMemo(()=>{if(!i||!s)return;const l=ro(e,"body_length")+ro(e,"tip_radius")+ro(e,"neck_length")+ro(e,"pocket_top"),c=l-ro(e,"cap_floor")-ro(e,"disc_thickness");return{cap:Np(i.stl),hanger:Np(s.stl),capAt:l,hangerAt:c}},[i,s,e])}const v1=[["apart","1. Hanger in","Drop the hanger into the cap, its post out through the hole in the floor."],["on","2. Snap the cap on","Push the cap over the bauble's neck; its two slots flex over the bead and click into the groove."],["hanging","3. Hang it","Tie a string through the ball's hole. The bauble and cap spin on the hanger's disc."]];function ES({knobs:o,mesh:e,filament:i,stls:s}){const l=MS(s,o),[c,h]=Qt.useState(v1.map(()=>!1));return w.jsxs("section",{className:"capguide",children:[w.jsxs("h3",{children:[Le.cap,"The end cap"]}),w.jsx("h4",{children:"Print it"}),w.jsxs("p",{children:["Plate 2 is a print of its own, apart from the bauble's vase-mode plate 1: ",yS.join(", ").toLowerCase(),". It can take another filament from the bauble's: pick it on the editor's Filament tab, under Cap and hanger."]}),w.jsx("h4",{children:"Fix the fit"}),w.jsxs("ul",{className:"fit",children:[w.jsxs("li",{children:[w.jsx("b",{children:"Too tight to snap over the neck's bead?"})," Widen the gap: on the Cap tab, turn ",w.jsx("i",{children:_w})," up a step (",vw," mm), then print plate 2 again."]}),w.jsxs("li",{children:[w.jsx("b",{children:"Too loose to stay on?"})," Narrow it: turn the same knob down a step, then print plate 2 again."]})]}),w.jsx("h4",{children:"Put it together"}),w.jsx("ol",{className:"assemble",children:v1.map(([d,m,p],_)=>w.jsxs("li",{children:[w.jsx("div",{className:"shot",children:l&&w.jsx(of,{mesh:e,filament:i,playing:c[_],onPlaying:g=>h(x=>x.with(_,g)),ornament:l,pose:d})}),w.jsx("b",{children:m}),w.jsx("span",{children:p})]},d))})]})}const xw=""+new URL("openscad-y9E6DoMW.wasm",import.meta.url).href,Sw=WebAssembly.compileStreaming(fetch(xw)),qm=()=>new Worker(new URL(""+new URL("worker-jYTDmoEM.js",import.meta.url).href,import.meta.url),{type:"module"});let Bc=qm();const yw=qm();let Mw=0,Ep=!1;function bS(o,e,i,s){const l=Object.entries(i).flatMap(([h,d])=>["-D",`${h}=${typeof d=="number"?d:JSON.stringify(d)}`]),c=Mw++;return Sw.then(h=>new Promise((d,m)=>{const p=({data:_})=>{_.id===c&&(o.removeEventListener("message",p),"error"in _?m(new Error(_.error)):d(_))};o.addEventListener("message",p),o.postMessage({id:c,wasm:h,call:e,defines:l,format:s})}))}async function Ew(o){Ep&&(Bc.terminate(),Bc=qm()),Ep=!0;const e=Bc,i=await bS(e,"echo(bauble_rings())",o,"echo").finally(()=>{e===Bc&&(Ep=!1)});return BE(new TextDecoder().decode(i.output))}async function bw(o,e){const{output:i,stderr:s}=await bS(yw,o,e,"binstl");return{stl:i.buffer,stderr:s}}const Mm=[0,4,6,8,12],po="Your own",Fc={outline:"Round",fin:"Ridge",twist:"Ease"},Tw=[["Double","Inside Out 1","two swells, the walls crossing",[[[0,5],[8.438,5],[12.375,25],[22.5,25]],[[22.5,25],[35.25,25],[31.875,17.546],[37.5,15]],[[37.5,15],[43.125,17.546],[39.75,25],[52.5,25]],[[52.5,25],[62.625,25],[66.563,2.5],[75,2.5]]]],["Waist","Inside Out 2","pinched in the middle",[[[0,5],[12.188,5],[12.188,20],[18.75,20]],[[18.75,20],[20.775,20],[22.462,17.712],[25.5,14.128]],[[25.5,14.128],[32.1,19.927],[32.7,25],[37.5,25]],[[37.5,25],[41.438,25],[42.563,21.002],[48.75,13.35]],[[48.75,13.35],[52.875,17.901],[54,20],[56.25,20]],[[56.25,20],[62.813,20],[62.812,2.5],[75,2.5]]]],["Belly","Inside Out 3","a belly between two shoulders",[[[0,5],[6.563,5],[9.844,14.246],[18.75,15]],[[18.75,15],[27.188,15.816],[30.469,25],[37.5,25]],[[37.5,25],[44.531,25],[47.813,15.816],[56.25,15]],[[56.25,15],[65.625,14.025],[69.375,2.5],[75,2.5]]]]],x1=[{name:"Point",design:"Drop 2",line:"sharp points, round valleys"},{name:"Ridge",design:"Bulb 1",line:"a narrow ridge, wide valleys"},{name:"Flat top",design:"Bulb 2",line:"ridges with flat tops"},{name:"Blade",design:"Bullet 1",line:"curved blades that widen and narrow"},{name:"Petal",design:"Drop 1",line:"four petals, flat between"},{name:"Paddle",design:"Potion 3",line:"broad round paddles"},{name:"Orbit",design:"Orbital 1",line:"a ring of beads between the fins"},{name:"Orbit 2",design:"Orbital 2",line:"fins on two tracks"},{name:"Rings",design:"Orbital 3",line:"three rings of ridges"}];function kl(o){const e=nr(o),i=c=>{const h=e.find(d=>d.name===c);if(!h)throw new Error(`a part's design the model lacks: ${c}`);return h},s=(c,h,d)=>({name:c,design:h,line:d,segments:i(h).graphs.rO}),l=(c,h,d)=>({name:c,design:h,line:d,segments:i(h).graphs.o});for(const c of x1)i(c.design);return{outlines:[s("Round","Bulb 1","full in the middle"),s("Slim","Bullet 1","narrow and even"),s("Teardrop","Drop 2","full low down"),s("Shoulder","Potion 1","full high up, a long tail"),...Tw.map(([c,h,d,m])=>({name:c,design:i(h).name,line:d,segments:m}))],fins:x1,twists:[{name:"None",design:null,line:"straight",segments:[[[0,0],[75,0]]]},l("Spiral","Drop 3","one even turn"),l("Ease","Bulb 1","a turn, still at the ends"),l("Wave","Bulb 2","out and back, twice"),l("Swing","Bullet 1","a swing and back"),l("S-turn","Inside Out 3","one way, then the other"),l("Snap","Potion 3","a half turn in the middle")]}}function mo(o,e,i){const s=o.find(l=>l.name===i);if(!s)throw new Error(`no ${e} ${i}`);return s}function Aw(o,e,i,s){return{preset:mo(o.fins,"fin",i).design,profile:mo(o.outlines,"outline",e).segments,curves:[["o",mo(o.twists,"twist",s).segments]]}}const Rw=(o,e)=>({knobs:{...e,...Aw(o,Fc.outline,Fc.fin,Fc.twist)},built:Fc});function TS(o,e,i,s){const{knobs:l,built:c}=e;if(!c)throw new Error("a part picked on a design not built from parts");const h=i==="outline"?{...l,profile:mo(o.outlines,i,s).segments}:i==="fin"?{...l,preset:mo(o.fins,i,s).design,lobes:0}:{...l,curves:wm(l,"Twist",mo(o.twists,i,s).segments)};return{...e,knobs:h,built:{...c,[i]:s}}}function Ym(o,e,{knobs:i,built:s}){if(!s)return null;const l=(h,d)=>JSON.stringify(h)===JSON.stringify(d),c=_o(e,i,"Twist");return{outline:o.outlines.find(h=>l(h.segments,i.profile))?.name??po,fin:o.fins.find(h=>h.design===i.preset)?.name??po,twist:o.twists.find(h=>l(h.segments,c))?.name??po}}const Em=nr(Rn),ww=kl(Rn),ls=220,[us,Hc,S1,Gc]=[48,10,12,22];function Cw({knobs:o,built:e,tab:i,onDrag:s,onRelease:l}){const[c,h]=Qt.useState(!1),[d,m]=Qt.useState("Outline"),p=Qt.useMemo(()=>_o(Em,o,"Outline"),[o.preset,o.profile]),_=Ul(UE(p,Number(o.girth)/100)),g=R=>22+R*Number(o.body_length)/75*1.6,x=R=>60+R*1.6,M=[..._.map(([R,y])=>`${x(y)},${g(R)}`),..._.toReversed().map(([R,y])=>`${120-x(y)},${g(R)}`)].join(" "),b=w.jsx(AS,{knobs:o,built:e,curve:d,segments:d==="Outline"?p:_o(Em,o,d),onDrag:s,onRelease:l});return i?w.jsxs("section",{className:"curves tab",children:[w.jsx("div",{className:"curvepick",children:["Outline","Twist"].map(R=>w.jsx("button",{"aria-pressed":R===d,onClick:()=>m(R),children:R},R))}),w.jsx("div",{className:"drawer",children:b})]}):w.jsxs("section",{className:c?"curves open":"curves",children:[w.jsxs("div",{className:"curvesbar",children:[w.jsxs("span",{className:"title",children:[Le.curve,"Curves"]}),["Outline","Twist"].map(R=>w.jsx("button",{"aria-pressed":c&&R===d,onClick:()=>{m(R),h(!0)},children:R},R)),w.jsx("span",{className:"tag",children:c?"Bend a curve; the outline follows at once, the bauble when you let go":"Shape the bauble along its length"}),w.jsx("button",{className:"toggle","aria-expanded":c,"aria-label":c?"Close the curves":"Open the curves",onClick:()=>h(!c),children:c?"▾":"▴"})]}),c&&w.jsxs("div",{className:"drawer",children:[w.jsxs("svg",{className:"silhouette",viewBox:"0 0 120 230","aria-label":"The outline",children:[w.jsx("rect",{x:"54",y:"10",width:"12",height:"9",rx:"1",fill:"#c9a24a"}),w.jsx("polygon",{points:M}),w.jsx("circle",{cx:"60",cy:g(75)+3,r:"3"}),w.jsx("text",{x:"60",y:"228",children:"outline, instant"})]}),b]})]})}function AS({knobs:o,built:e,curve:i,segments:s,onDrag:l,onRelease:c}){const[h,d]=Qt.useState(520),m=Qt.useRef(null),p=Qt.useRef(null);Qt.useLayoutEffect(()=>{const z=m.current;if(!z)return;d(z.clientWidth);const A=new ResizeObserver(()=>d(z.clientWidth));return A.observe(z),()=>A.disconnect()},[]);const _=DE[i],g=PE(Em,o,i),[x,M]=[Math.min(0,g[0]),g[1]],[b,R]=[s[0][0][0],s[s.length-1][s[s.length-1].length-1][0]],y=z=>us+(z-b)/(R-b)*(h-us-Hc),S=z=>ls-Gc-(z-x)/(M-x)*(ls-S1-Gc),L=i==="Outline"?"mm":"°",O=s.map((z,A)=>{const C=z.slice(1).map(([B,Q])=>`${y(B)},${S(Q)}`);return`${A===0?`M${y(z[0][0])},${S(z[0][1])}`:""}${["","","L","Q","C"][z.length]}${C.join(" ")}`}).join("");function N(z,A){p.current={handle:A},m.current?.setPointerCapture(z.pointerId)}function V(z){if(!p.current)return;const A=z.currentTarget.getBoundingClientRect(),C=b+(z.clientX-A.left-us)/(h-us-Hc)*(R-b),B=x+(ls-Gc-(z.clientY-A.top))/(ls-S1-Gc)*(M-x),Q=wm(o,i,IE(s,p.current.handle,[C,B],g));p.current.value=Q,l(_,Q)}function G(){const z=p.current?.value;p.current=null,z&&c(_,z)}const I=OE(o,i,ww,e);return w.jsxs(w.Fragment,{children:[w.jsxs("svg",{className:"chart",ref:m,viewBox:`0 0 ${h} ${ls}`,"aria-label":`The ${i.toLowerCase()} curve`,onPointerMove:V,onPointerUp:G,onPointerCancel:G,children:[w.jsxs("g",{className:"grid",children:[[x,(x+M)/2,M].map(z=>w.jsxs("g",{children:[w.jsx("line",{x1:us,x2:h-Hc,y1:S(z),y2:S(z)}),w.jsxs("text",{x:us-6,y:S(z)+4,textAnchor:"end",children:[Math.round(z),L]})]},z)),w.jsx("text",{x:us,y:ls-6,children:"neck"}),w.jsxs("text",{x:(h+us)/2,y:ls-6,textAnchor:"middle",children:["along the bauble · 0 to ",o.body_length," mm"]}),w.jsx("text",{x:h-Hc,y:ls-6,textAnchor:"end",children:"tip"})]}),w.jsx("path",{className:"curve",d:O}),s.flatMap((z,A)=>z.slice(1,-1).map(([C,B],Q)=>{const rt=Q===0?z[0]:z[z.length-1];return w.jsx("line",{className:"ctrl",x1:y(rt[0]),y1:S(rt[1]),x2:y(C),y2:S(B)},`${A}:${Q+1}`)})),w.jsx("circle",{className:"held",cx:y(s[0][0][0]),cy:S(s[0][0][1]),r:"5"}),w.jsx("circle",{className:"held",cx:y(R),cy:S(s[s.length-1][s[s.length-1].length-1][1]),r:"5"}),zE(s).map(({s:z,j:A})=>{const[C,B]=s[z][A],Q={className:"handle",onPointerDown:rt=>N(rt,{s:z,j:A})};return A===s[z].length-1?w.jsx("circle",{...Q,cx:y(C),cy:S(B),r:"6.5"},`${z}:${A}`):w.jsx("rect",{...Q,x:y(C)-4.5,y:S(B)-4.5,width:"9",height:"9"},`${z}:${A}`)})]}),w.jsxs("div",{className:"legend",children:[w.jsxs("span",{className:"key",children:[w.jsx("i",{}),i]}),w.jsxs("p",{children:["Squares bend a curve, circles move a point; the neck and tip ends stay put.",i==="Twist"&&" The twist knob scales this whole curve."]}),w.jsxs("button",{disabled:JSON.stringify(o[_])===JSON.stringify(I),onClick:()=>c(_,I),children:[Le.reset,"Reset ",i.toLowerCase()]})]})]})}const y1=["Orbital 1 Copy 1","Inside Out 2 Copy 1"],Dw=[["Bulb","Round and full, the classic"],["Bullet","Slim, with pointed lobes"],["Drop","A teardrop, full at the bottom"],["Potion","Full at the shoulder, a long tail"],["Inside Out","Two swells, the walls trading places"],["Outside In","A waist between two swells"],["Orbital","Lobes on several tracks"]];function Nw(o){const e=Math.abs(o[o.length-1][1]);if(e<1)return`a ${Math.round(Math.max(...o.map(([,s])=>Math.abs(s))))}° wave`;const i=+(e/360).toFixed(2);return`${i} ${i>1?"turns":"turn"}`}const RS=o=>`${o.lobes} lobes · ${o.twin?"lattice":"single"} · ${Nw(o.twist)}`;function wS(o){const e=Dm(o).flatMap(h=>h.knobs).find(h=>h.name==="preset");if(!e||!("choices"in e))throw new Error("the model has no preset choices");for(const h of y1)if(!e.choices.includes(h))throw new Error(`an off design the model lacks: ${h}`);const i=nr(o),s=e.choices.filter(h=>!y1.includes(h)).map(h=>{const d=i.find(m=>m.name===h);if(!d)throw new Error(`no presets row for ${h}`);return{name:h,line:RS(d),file:`${h.replaceAll(" ","_")}.png`}}),l=new Intl.Collator("en",{numeric:!0}).compare,c=Dw.map(([h,d])=>({name:h,line:d,designs:s.filter(m=>m.name.startsWith(`${h} `)).sort((m,p)=>l(m.name,p.name))}));for(const h of s)if(!c.some(d=>d.designs.includes(h)))throw new Error(`a design on no shelf: ${h.name}`);return{designs:s,shelves:c}}const M1={Matte:["Colour"],Silk:["Colour"],"Dual silk":["First side","Second side"],"Tri silk":["First side","Second side","Third side"],Rainbow:["Neck","Middle","Tip"]},Uw=[["bauble","The bauble","plate 1"],["cap","Cap and hanger","plate 2, its own print, so it can be another filament"]];function Lw({filament:o,onDrag:e,onRelease:i}){return Uw.map(([s,l,c])=>{const h=o[s],d=(m,p)=>({...o,[s]:{...h,colors:h.colors.with(m,p)}});return w.jsxs("div",{className:"knob filament",children:[w.jsx("i",{children:Le.filament}),w.jsx("span",{children:l}),w.jsx("small",{children:c}),w.jsx("span",{className:"finish",role:"group","aria-label":`${l}'s finish`,children:rw.map(m=>w.jsx("button",{"aria-pressed":h.finish===m,onClick:()=>i({...o,[s]:{...h,finish:m}}),children:m},m))}),rf(h).map((m,p)=>w.jsxs("div",{className:"color",children:[w.jsx("small",{children:M1[h.finish][p]}),w.jsx("output",{children:SS(m)}),w.jsxs("span",{className:"swatches",children:[sf.map(([_,g])=>w.jsx("button",{className:"swatch",title:_,"aria-label":_,"aria-pressed":g===m,style:{"--swatch":g},onClick:()=>i(d(p,g))},_)),w.jsx(Ow,{label:`${l}: ${M1[h.finish][p].toLowerCase()}, any colour`,color:m,onDrag:_=>e(d(p,_)),onRelease:_=>i(d(p,_))})]})]},p))]},s)})}function Ow({label:o,color:e,onDrag:i,onRelease:s}){const l=Qt.useRef(null);return Qt.useEffect(()=>{const c=l.current;if(!c)return;const h=()=>s(c.value);return c.addEventListener("change",h),()=>c.removeEventListener("change",h)}),w.jsx("input",{ref:l,type:"color",className:sf.some(([,c])=>c===e)?void 0:"picked","aria-label":o,title:"Any colour",value:e,onChange:c=>i(c.target.value)})}const Pw=o=>({past:[],present:o,future:[]}),Xl=({past:o,present:e},i)=>({past:[...o,e],present:i,future:[]});function E1({past:o,present:e,future:i}){if(o.length===0)throw new Error("nothing to undo");return{past:o.slice(0,-1),present:o[o.length-1],future:[e,...i]}}function b1({past:o,present:e,future:i}){if(i.length===0)throw new Error("nothing to redo");return{past:[...o,e],present:i[0],future:i.slice(1)}}const zw={lobes:Le.star,twist:Le.twist,girth:Le.girth,body_length:Le.length,mirror_twin:Le.lattice,fit_clearance:Le.cap,rings:Le.rings};function Iw({tabs:o,knobs:e,card:i,heads:s,notes:l,more:c,...h}){const[d,m]=Qt.useState(o[0].name),p=[...o.map(g=>g.name),...Object.keys(c)],_=p.includes(d)?d:o[0].name;return w.jsxs("section",{className:"panel",children:[i,w.jsxs("div",{className:"knobs",children:[w.jsx("div",{role:"tablist",children:p.map(g=>w.jsx("button",{role:"tab","aria-selected":g===_,onClick:()=>m(g),children:g},g))}),_ in c?c[_]:s[_],o.filter(g=>g.name===_).flatMap(g=>g.knobs).map(g=>{const x=e[g.name];if(typeof x=="object")throw new Error(`a list value for the knob ${g.name}`);return w.jsxs(Qt.Fragment,{children:[w.jsx(Bw,{knob:g,value:x,...h}),l[g.name]]},g.name)})]})]})}function Bw({knob:o,value:e,onDrag:i,onRelease:s}){const l=Qt.useRef(null);Qt.useEffect(()=>{const h=l.current;if(!h)return;const d=()=>s(o.name,Number(h.value));return h.addEventListener("change",d),()=>h.removeEventListener("change",d)});const c=zw[o.name];if(!c)throw new Error(`no icon for the knob ${o.name}`);return w.jsxs("label",{className:"knob",children:[w.jsx("i",{children:c}),w.jsx("span",{children:o.label}),"choices"in o?w.jsx("select",{name:o.name,value:e,onChange:h=>s(o.name,h.target.value),children:o.choices.map(h=>w.jsx("option",{children:h},h))}):w.jsxs(w.Fragment,{children:[w.jsx("input",{ref:l,type:"range",name:o.name,min:o.min,step:o.step,max:o.max,value:e,style:{"--fill":`${(Number(e)-o.min)/(o.max-o.min)*100}%`},onChange:h=>i(o.name,Number(h.target.value)),onPointerUp:h=>s(o.name,Number(h.currentTarget.value))}),w.jsx("output",{children:e})]})]})}const jl=Dm(Rn),Ta={...Object.fromEntries(jl.flatMap(o=>o.knobs.map(e=>[e.name,e.default]))),profile:[],curves:[]},$c=40;if(Ta.rings===void 0)throw new Error("the model has no rings knob");const Cl=kl(Rn),CS=nr(Rn),DS=wS(Rn),bm=jl.flatMap(o=>o.knobs).find(o=>o.name==="preset");if(!bm||!("choices"in bm))throw new Error("the model has no preset choices");const{label:Fw,choices:NS}=bm,US=DS.shelves.map(o=>({name:o.name,choices:NS.filter(e=>e.startsWith(`${o.name} `))}));if(US.flatMap(o=>o.choices).length!==NS.length)throw new Error("a preset on no shelf");const Hw=jl.map(o=>({...o,knobs:o.knobs.filter(e=>e.name!=="preset")})),Tm=matchMedia("(max-width: 600px)");function Gw(o){return Tm.addEventListener("change",o),()=>Tm.removeEventListener("change",o)}const Vw=()=>Qt.useSyncExternalStore(Gw,()=>Tm.matches);function LS(...o){return o.flatMap(e=>{const i=jl.find(s=>s.name===e);if(!i)throw new Error(`the model has no ${e} tab`);return i.knobs.map(s=>s.name)})}const ds=[...LS("Bauble","Quality"),"profile","curves"],go={"mw_plate_1()":ds,"mw_plate_2()":LS("Cap")},Dl=Object.keys(go),zi=(o,e)=>JSON.stringify(e.map(i=>o[i])),kw=["Preview","Full render","Ready"],lf=(o,e)=>zi(o.knobs,Object.keys(Ta))!==zi(e.knobs,Object.keys(Ta))||JSON.stringify(o.built)!==JSON.stringify(e.built)||JSON.stringify(o.filament)!==JSON.stringify(e.filament);function Wm(){const[o,e]=Qt.useState(),[i,s]=Qt.useState(!0),l=Qt.useRef("");function c(d,m){return l.current=zi(d,ds),s(m),Ew(d).then(p=>{e({mesh:B1(Rn,d,p),key:zi(d,ds),knobs:d,rings:p}),s(!1)})}function h(d){zi(d,ds)!==l.current&&c(d,!1)}return{drawn:o,previewOut:i,postPoints:c,renderPoints:h}}const Zm=(o,e)=>Qt.useMemo(()=>o&&H1(Rn,o.knobs,o.rings,tf(e)),[o,e]);function Km({share:o,printer:e,onHalve:i}){return o===void 0||o<=F1?null:w.jsxs("div",{className:"steep",children:[w.jsxs("p",{children:[w.jsx("b",{children:"Steep for your printer."})," About ",Math.round(o),"% of the wall leans past ",tf(e),"°, the most a"," ",e.nozzle," mm nozzle holds at ",e.layer," mm layers; Orbital 1 Copy 1 failed this way."]}),w.jsxs("div",{className:"fix",children:[w.jsx("button",{onClick:i,children:"Halve the twist"}),w.jsx("span",{children:"or pick thinner layers under Quality"})]})]})}function OS(o){const e=([i,s])=>{const l=Math.hypot(i,s),c=Math.max(4,25-2*(25-l))/l;return`${i*c},${s*c}`};return w.jsx("svg",{viewBox:"-27 -27 54 54","aria-hidden":"true",children:o&&w.jsx("polygon",{points:o.map(e).join(" ")})})}function PS(){const[o,e]=Qt.useState(),[i,s]=Qt.useState(!1);if(Qt.useEffect(()=>{fetch("./fins.json").then(l=>l.json()).then(e,()=>s(!0))},[]),i)throw new Error("no fins.json: run pnpm fins");return o}function Qm({status:o}){return w.jsxs("div",{className:o===2?"status ready":"status",role:"status",children:[w.jsx("span",{children:kw[o]}),w.jsx("span",{className:"bar",children:w.jsx("span",{style:{width:`${(o+1)/3*100}%`}})})]})}function Xw({history:o,setHistory:e,stls:i,printer:s,setPrinter:l}){const[c,h]=Qt.useState(o.present.knobs),[d,m]=Qt.useState(o.present.filament),{drawn:p,previewOut:_,postPoints:g,renderPoints:x}=Wm(),M=Zm(p,s),[b,R]=Qt.useState(!0);function y(A){x(A);for(const C of Dl)i.ask(C,go[C],A)}Qt.useEffect(()=>{const A=o.present.knobs;for(const C of Dl)i.ask(C,go[C],A);g({...A,rings:$c},!0).then(()=>y(A))},[]);function S(A,C){const B={...o.present.knobs,[A]:C};h(B),ds.includes(A)&&A!=="rings"&&g({...B,rings:$c},!0)}function L(A){lf(A,o.present)&&e(Xl(o,A)),h(A.knobs),m(A.filament),y(A.knobs)}const O=(A,C)=>L({...o.present,knobs:{...o.present.knobs,[A]:C}});function N(A){e(A),h(A.present.knobs),m(A.present.filament),y(A.present.knobs)}Qt.useEffect(()=>{const A=C=>{!(C.ctrlKey||C.metaKey)||C.key.toLowerCase()!=="z"||(C.preventDefault(),C.shiftKey&&o.future.length>0&&N(b1(o)),!C.shiftKey&&o.past.length>0&&N(E1(o)))};return addEventListener("keydown",A),()=>removeEventListener("keydown",A)});const V=_?0:p?.key!==zi(c,ds)||Dl.some(A=>i.rendered[A]?.key!==zi(c,go[A]))?1:2,G=Vw(),I=Ym(Cl,CS,{...o.present,knobs:c}),z=A=>w.jsx(Cw,{knobs:c,built:o.present.built,tab:A,onDrag:S,onRelease:O});return w.jsxs("div",{className:"editor",children:[w.jsx(Iw,{tabs:Hw,knobs:c,card:w.jsx(jw,{knobs:c,shown:I,onPick:A=>O("preset",A)}),heads:{Bauble:I&&w.jsx(Ww,{shown:I,onSwap:(A,C)=>L(TS(Cl,o.present,A,C))}),Quality:w.jsx(qw,{printer:s,onPick:l})},notes:{twist:w.jsx(Km,{share:M,printer:s,onHalve:()=>O("twist",Cm(Number(c.twist)))}),fit_clearance:w.jsx(ES,{knobs:o.present.knobs,mesh:p?.mesh,filament:d,stls:i})},more:{Filament:w.jsx(Lw,{filament:d,onDrag:m,onRelease:A=>L({...o.present,filament:A})}),...G&&{Curves:z(!0)}},onDrag:S,onRelease:O}),w.jsxs("section",{className:"stage",children:[w.jsxs("div",{className:"view",children:[w.jsx(of,{mesh:p?.mesh,filament:d,playing:b,onPlaying:R}),w.jsx(Qm,{status:V}),w.jsxs("div",{className:"buttons",children:[w.jsxs("button",{className:"icon",title:"Undo",disabled:o.past.length===0,onClick:()=>N(E1(o)),children:[Le.undo,w.jsx("span",{children:"Undo"})]}),w.jsxs("button",{className:"icon",title:"Redo",disabled:o.future.length===0,onClick:()=>N(b1(o)),children:[Le.redo,w.jsx("span",{children:"Redo"})]}),w.jsxs("button",{className:"icon turn",title:b?"Pause":"Play",onClick:()=>R(!b),children:[b?Le.pause:Le.play,w.jsx("span",{children:b?"Pause":"Play"})]}),w.jsxs("a",{href:"#/export",children:[Le.down,"Export"]})]})]}),!G&&z(!1)]})]})}function jw({knobs:o,shown:e,onPick:i}){const s=PS(),l=String(o.preset),c=CS.find(m=>m.name===l);if(!c)throw new Error(`no presets row for ${l}`);const h=DS.designs.find(m=>m.name===l)?.file,d=Mm.includes(Number(o.lobes))?Number(o.lobes):0;return w.jsxs("div",{className:"design",children:[e?e.fin!==po&&OS(s?.[e.fin][d]):h&&w.jsx("img",{src:`./gallery/${h}`,alt:""}),w.jsxs("div",{children:[w.jsx("strong",{children:e?"Your bauble":l}),w.jsx("small",{children:e?`${e.outline} outline · ${e.fin} fins · ${e.twist} twist`:RS(c)})]}),w.jsx("select",{name:"preset","aria-label":Fw,value:l,onChange:m=>i(m.target.value),children:US.map(m=>w.jsx("optgroup",{label:m.name,children:m.choices.map(p=>w.jsx("option",{children:p},p))},m.name))})]})}function qw({printer:o,onPick:e}){const i=(s,l,c)=>w.jsxs(w.Fragment,{children:[w.jsx("small",{children:l}),w.jsx("span",{className:"opts",children:c.map(h=>w.jsxs("button",{"aria-pressed":o[s]===h,onClick:()=>e({...o,[s]:h}),children:[h," mm"]},h))})]});return w.jsxs("div",{className:"knob printer",children:[w.jsx("i",{children:Le.length}),w.jsx("span",{children:"Your printer"}),w.jsxs("small",{children:["how steep a wall it holds in vase mode: ",tf(o),"°"]}),i("nozzle","Nozzle",FE),i("layer","Layer height",HE)]})}const Yw=[["outline","Outline",Cl.outlines],["fin","Fins",Cl.fins],["twist","Twist",Cl.twists]];function Ww({shown:o,onSwap:e}){return w.jsxs("div",{className:"knob parts",children:[w.jsx("i",{children:Le.curve}),w.jsx("span",{children:"Parts"}),w.jsx("small",{children:"swap any of them; your curve edits stay with the outline"}),w.jsx("span",{className:"partsel",children:Yw.map(([i,s,l])=>w.jsxs("label",{children:[s,w.jsxs("select",{name:`${i}_part`,value:o[i],onChange:c=>e(i,c.target.value),children:[o[i]===po&&w.jsx("option",{children:po}),l.map(c=>w.jsx("option",{children:c.name},c.name))]})]},i))})]})}function Zw(o,e){let i=o;for(const[s,l]of Object.entries(e)){const c=new RegExp(`^${s} = [^;]*;`,"m");if(!c.test(i))throw new Error(`no ${s} in the model`);i=i.replace(c,()=>`${s} = ${typeof l=="number"?l:JSON.stringify(l)};`)}return i}const Kw=(o,e)=>(o?`${o.outline} ${o.fin} ${o.twist}`:e).toLowerCase().replaceAll(" ","-");function Qw({knobs:o,built:e,filament:i},s){const l=new TextEncoder().encode(JSON.stringify({knobs:G1(o,s),built:e,filament:i}));return btoa(String.fromCharCode(...l)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function Jw(o,e){const i=atob(o.replaceAll("-","+").replaceAll("_","/")),s=JSON.parse(new TextDecoder().decode(Uint8Array.from(i,l=>l.charCodeAt(0))));return{knobs:V1(s.knobs,e),built:s.built,filament:s.filament??xS}}const{designs:bp,shelves:T1}=wS(Rn),Tp="All",$w=[["Bulb 1",0,34,120],["Orbital 2",104,8,128],["Drop 3",214,54,104]];function zS({items:o}){return o.map((e,i)=>w.jsxs(Qt.Fragment,{children:[i>0&&" ",w.jsx("span",{className:"item",children:i<o.length-1?`${e} ·`:e})]},i))}function t5({onPick:o,onBuild:e}){const[i,s]=Qt.useState(Tp),[l,c]=Qt.useState();if(l)throw new Error(`no picture ${l}: run pnpm gallery`);return w.jsxs("main",{className:"gallery",children:[w.jsxs("section",{className:"head",children:[w.jsxs("div",{children:[w.jsx("h2",{children:"Baubles that spin"}),w.jsx("p",{children:"Build one from parts, or start from a finished design below. Print the bauble in vase mode and the cap as usual; snap them together and it turns on its hanger."}),w.jsxs("button",{className:"primary",onClick:e,children:["Build one from parts",Le.arrow]}),w.jsxs("button",{className:"ghost",onClick:()=>o(bp[Math.floor(Math.random()*bp.length)].name),children:[Le.dice,"Surprise me"]})]}),w.jsx("div",{className:"art",children:$w.map(([h,d,m,p])=>{const _=bp.find(g=>g.name===h);if(!_)throw new Error(`no gallery design ${h}`);return w.jsxs("span",{children:[w.jsx("i",{style:{left:d+p/2,height:m+p*.08}}),w.jsx("img",{src:`./gallery/${_.file}`,alt:"",style:{left:d,top:m,width:p},onError:()=>c(_.file)})]},h)})})]}),w.jsx("div",{className:"chips",children:[Tp,...T1.map(h=>h.name)].map(h=>w.jsx("button",{"aria-pressed":h===i,onClick:()=>s(h),children:h},h))}),w.jsx("div",{className:"shelves",children:T1.filter(h=>i===Tp||h.name===i).map(h=>w.jsxs("section",{className:"shelf",children:[w.jsx("h3",{children:h.name}),w.jsxs("p",{children:[h.line,w.jsxs("span",{children:[" · ",h.designs.length," designs"]})]}),w.jsx("div",{className:"cards",children:h.designs.map(d=>w.jsxs("button",{className:"card",onClick:()=>o(d.name),children:[w.jsx("img",{src:`./gallery/${d.file}`,alt:"",width:320,height:320,onError:()=>c(d.file)}),w.jsx("strong",{children:d.name}),w.jsx("span",{children:w.jsx(zS,{items:d.line.split(" · ")})})]},d.name))})]},h.name))})]})}const e5=kl(Rn),A1=nr(Rn),Am=jl.flatMap(o=>o.knobs).find(o=>o.name==="rings");if(!Am||!("max"in Am))throw new Error("the model has no rings slider");const n5=Am.max;function IS(o,e,i){const s=document.createElement("a");s.href=URL.createObjectURL(new Blob([e],{type:i})),s.download=o,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href))}function R1({title:o,plate:e,file:i,button:s,tags:l,filament:c,rendered:h,onMoreRings:d}){return w.jsxs("section",{className:"plate",children:[w.jsxs("div",{className:"platehead",children:[w.jsxs("div",{children:[w.jsx("h3",{children:o}),w.jsxs("small",{children:[e," · ",i,h&&` · ${(h.stl.byteLength/1e6).toFixed(1)} MB`]})]}),w.jsxs("button",{disabled:!h,onClick:()=>h&&IS(i,h.stl,"model/stl"),children:[Le.down,s]})]}),w.jsxs("p",{className:"spool",children:[rf(c).map((m,p)=>w.jsx("span",{style:{background:m}},p)),lw(c)]}),h&&h.open>0&&w.jsxs("div",{className:"opennote",children:[w.jsxs("p",{children:[h.open," open edges: a slicer may leave holes there."]}),d&&w.jsx("button",{onClick:d,children:"More rings"})]}),w.jsx("ul",{className:"how",children:l.map((m,p)=>w.jsx("li",{children:p===0?w.jsx("b",{children:m}):m},m))})]})}function i5({history:o,setHistory:e,stls:i,printer:s}){const{knobs:l,filament:c}=o.present,{drawn:h,renderPoints:d}=Wm(),m=Zm(h,s),[p,_]=Qt.useState(!1),[g,x]=Qt.useState(!0),M=MS(i,l);function b(z){d(z);for(const A of Dl)i.ask(A,go[A],z)}Qt.useEffect(()=>b(l),[]);function R(z){const A={...o.present,knobs:z};lf(A,o.present)&&e(Xl(o,A)),_(!1),b(z)}const y=z=>i.rendered[z]?.key===zi(l,go[z])?i.rendered[z]:void 0,S=h?.key===zi(l,ds)&&Dl.every(z=>y(z))?2:1,L=Ym(e5,A1,o.present),O=Kw(L,String(l.preset)),N=Number(l.lobes)||A1.find(z=>z.name===l.preset)?.lobes,V=[...L?[`${L.outline} outline`,`${L.fin} fins`,`${L.twist} twist`]:[String(l.preset)],`${N} lobes`,`twist ${l.twist}%`,`${l.body_length} mm`,`fit ${Number(l.fit_clearance).toFixed(2)} mm`];async function G(){await navigator.clipboard.writeText(`${location.href.split("#")[0]}#/share/${Qw(o.present,Ta)}`),_(!0)}const I=()=>R({...l,rings:Number(l.rings)+10});return w.jsxs("main",{className:"export",children:[w.jsxs("div",{className:"preview",children:[w.jsx(of,{mesh:h?.mesh,filament:c,playing:g,onPlaying:x,ornament:M}),w.jsx(Qm,{status:S}),w.jsx("p",{className:"hint",children:"It turns on the hanger's disc"})]}),w.jsxs("div",{children:[w.jsx("a",{className:"back",href:"#/edit",children:"Back to the editor"}),w.jsx("h2",{children:"Ready to print"}),w.jsx("p",{className:"line",children:w.jsx(zS,{items:V})}),w.jsx(Km,{share:m,printer:s,onHalve:()=>R({...l,twist:Cm(Number(l.twist))})}),w.jsx(R1,{title:"The bauble",plate:"plate 1",file:`bauble-${O}.stl`,button:"Bauble STL",tags:["Spiral vase mode","1 wall","3 bottom layers, 0 top","0% infill",`${s.layer} mm layers`,"5 mm brim","tip down, neck up"],filament:c.bauble,rendered:y("mw_plate_1()"),onMoreRings:Number(l.rings)+10<=n5?I:void 0}),w.jsx(R1,{title:"Cap and hanger",plate:"plate 2",file:"cap-and-hanger.stl",button:"Cap STL",tags:yS,filament:c.cap,rendered:y("mw_plate_2()")}),w.jsx(ES,{knobs:l,mesh:h?.mesh,filament:c,stls:i}),w.jsxs("p",{className:"also",children:["Also:"," ",w.jsx("button",{className:"link",onClick:()=>IS(`bauble-${O}.scad`,Zw(Rn,l),"text/plain"),children:"bauble.scad with these settings"})," ","(for OpenSCAD or MakerWorld's customizer) ·"," ",w.jsx("button",{className:"link",onClick:()=>{G()},children:p?"Link copied":"copy a link to this bauble"})]})]})]})}const oo=kl(Rn),Vc=nr(Rn),w1=[{name:"Outline",title:"Draw its outline",lead:"One curve from neck to tip, the bauble's outline; the fins keep their own depth inside it. Pick one, then drag its points.",next:"Next: the fins"},{name:"Fins",title:"Pick the fins",lead:"The shape of each lobe in cross-section, the same along the whole bauble. Each comes from one of the Onshape designs.",next:"Next: the twist"},{name:"Twist",title:"Give it a twist",lead:"How the fins turn from neck to tip. The amount scales the whole curve.",next:"Open in the editor"}];function a5(o){const e=Ul(o),i=s=>e.map(([l,c])=>`${50+s*c*1.55},${8+l*1.12}`);return w.jsxs("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[w.jsx("polygon",{className:"fill",points:[...i(1),...i(-1).toReversed()].join(" ")}),w.jsx("polyline",{points:i(1).join(" ")}),w.jsx("polyline",{points:i(-1).join(" ")}),w.jsx("rect",{x:"45",y:"2",width:"10",height:"5",rx:"1",fill:"#c9a24a"})]})}function s5(o){const e=Ul(o),i=e.map(([,h])=>h),[s,l]=[Math.min(0,...i),Math.max(0,...i)],c=h=>l===s?30:54-(h-s)/(l-s)*48;return w.jsxs("svg",{className:"twist",viewBox:"0 0 100 60","aria-hidden":"true",children:[w.jsx("line",{x1:"4",x2:"96",y1:c(0),y2:c(0)}),w.jsx("polyline",{points:e.map(([h,d])=>`${4+h/75*92},${c(d)}`).join(" ")})]})}function Ap({list:o,on:e,drawing:i,steep:s=[],onPick:l}){return w.jsx("div",{className:"tiles",children:o.map(c=>w.jsxs("button",{className:"card","aria-pressed":c.name===e,onClick:()=>l(c.name),children:[s.includes(c.name)&&w.jsx("em",{className:"steeptag",children:"steep"}),i(c),w.jsx("strong",{children:c.name}),w.jsx("span",{children:c.line})]},c.name))})}function Rp({title:o,icon:e,name:i,options:s,knobs:l,onPick:c}){return w.jsxs("section",{className:"choice",children:[w.jsxs("h3",{children:[e,o]}),w.jsx("div",{className:"opts",children:s.map(([h,d,m])=>w.jsxs("button",{"aria-pressed":l[i]===h,onClick:()=>c(i,h),children:[m,d]},h))})]})}function r5({step:o,history:e,setHistory:i,printer:s}){const[l,c]=Qt.useState(e.present.knobs),{drawn:h,previewOut:d,postPoints:m,renderPoints:p}=Wm(),_=Zm(h,s),[g,x]=Qt.useState(!0),M=Qt.useMemo(()=>{if(o!==3||!h)return[];const B=_o(Vc,h.knobs,"Twist");return oo.twists.filter(Q=>H1(Rn,h.knobs,VE(h.rings,h.knobs,B,Q.segments),tf(s))>F1).map(Q=>Q.name)},[o,h,s]),b=PS(),R=Qt.useMemo(()=>_o(Vc,l,"Outline"),[l.preset,l.profile]);Qt.useEffect(()=>{m({...l,rings:$c},!0).then(()=>p(l))},[]);const y=Ym(oo,Vc,{...e.present,knobs:l});if(!y)throw new Error("the start on a design not built from parts");function S(B){lf(B,e.present)&&i(Xl(e,B)),c(B.knobs),p(B.knobs)}const L=B=>Q=>S(TS(oo,e.present,B,Q)),O=(B,Q)=>S({...e.present,knobs:{...e.present.knobs,[B]:Q}});function N(B,Q){const rt={...e.present.knobs,[B]:Q};c(rt),m({...rt,rings:$c},!0)}const V=Vc.find(B=>B.name===l.preset)?.lobes,G=Mm.includes(Number(l.lobes))?Number(l.lobes):0,I=d?0:h?.key!==zi(l,ds)?1:2,{title:z,lead:A,next:C}=w1[o-1];return w.jsxs("main",{className:"start",children:[w.jsx("ol",{className:"steps",children:w1.map(({name:B},Q)=>w.jsx("li",{children:w.jsxs("a",{href:`#/start/${Q+1}`,"aria-current":Q+1===o?"step":void 0,children:[w.jsx("b",{children:Q+1}),B]})},B))}),w.jsx("h2",{children:z}),w.jsx("p",{className:"lead",children:A}),w.jsxs("div",{className:"sides",children:[w.jsxs("div",{children:[o===1&&w.jsxs(w.Fragment,{children:[w.jsx(Ap,{list:oo.outlines,on:y.outline,drawing:B=>a5(B.segments),onPick:L("outline")}),w.jsxs("section",{className:"shapeit",children:[w.jsxs("h3",{children:[Le.curve,"Shape it"]}),w.jsx("div",{className:"drawer",children:w.jsx(AS,{knobs:l,built:e.present.built,curve:"Outline",segments:R,onDrag:N,onRelease:O})})]})]}),o===2&&w.jsxs(w.Fragment,{children:[w.jsx(Ap,{list:oo.fins,on:y.fin,drawing:B=>OS(b?.[B.name][G]),onPick:L("fin")}),w.jsx(Rp,{title:"How many",icon:Le.star,name:"lobes",options:Mm.map(B=>[B,B===0?`As drawn (${V})`:String(B)]),knobs:l,onPick:O})]}),o===3&&w.jsxs(w.Fragment,{children:[w.jsx(Ap,{list:oo.twists,on:y.twist,drawing:B=>s5(B.segments),steep:M,onPick:L("twist")}),w.jsx(Rp,{title:"How much",icon:Le.twist,name:"twist",options:[[50,"Half"],[100,"As drawn"],[200,"Double"],[-100,"Reversed"]],knobs:l,onPick:O}),w.jsx(Km,{share:_,printer:s,onHalve:()=>O("twist",Cm(Number(l.twist)))}),w.jsx(Rp,{title:"The lattice",icon:Le.lattice,name:"mirror_twin",options:[["preset","As the fins",Le.asis],["on","Criss-cross",Le.lattice],["off","Single",Le.single]],knobs:l,onPick:O})]})]}),w.jsxs("div",{className:"preview",children:[w.jsx(of,{mesh:h?.mesh,filament:e.present.filament,playing:g,onPlaying:x}),w.jsx(Qm,{status:I})]})]}),w.jsxs("div",{className:"foot",children:[w.jsx("a",{className:"back",href:o===1?"#/":`#/start/${o-1}`,children:"Back"}),w.jsxs("a",{className:"next",href:o<3?`#/start/${o+1}`:"#/edit",children:[C,Le.arrow]})]})]})}const C1="bauble-playground:knobs",D1="bauble-playground:built",N1="bauble-playground:filament",U1="bauble-playground:printer",L1="#/share/",o5=["#/","#/edit","#/export"],l5={"#/":"Gallery","#/start/1":"Build one","#/edit":"Editor"},qs=["#/start/1","#/start/2","#/start/3"],BS=Rw(kl(Rn),Ta),O1=o=>o.present.built?o:Xl(o,{...BS,filament:o.present.filament}),wp=(o,e)=>lf(e,o.present)?Xl(o,e):o;function P1(){if(!location.hash.startsWith(L1))return null;const o=Jw(location.hash.slice(L1.length),Ta);return window.history.replaceState(null,"","#/edit"),o}function u5(){const[o,e]=Qt.useState({}),i=Qt.useRef({}),s=Qt.useRef(new Map),l=Qt.useRef(!1);function c(){const[d]=s.current;if(l.current=d!==void 0,!d)return;const[m,p]=d;s.current.delete(m),bw(m,p.job).then(_=>{e(g=>({...g,[m]:{key:p.key,stl:_.stl,open:kE(Np(_.stl))}})),c()})}function h(d,m,p){const _=zi(p,m);i.current[d]!==_&&(i.current[d]=_,s.current.set(d,{job:p,key:_}),l.current||c())}return{rendered:o,ask:h}}function c5(){const[o,e]=Qt.useState(()=>{const M=Pw({knobs:V1(JSON.parse(localStorage.getItem(C1)??"{}"),Ta),built:JSON.parse(localStorage.getItem(D1)??"null"),filament:JSON.parse(localStorage.getItem(N1)??"null")??xS}),b=P1();return b?wp(M,b):qs.includes(location.hash)?O1(M):M}),[i,s]=Qt.useState(location.hash||"#/"),[l,c]=Qt.useState(0),h=u5(),[d,m]=Qt.useState(()=>JSON.parse(localStorage.getItem(U1)??"null")??GE),[p,_]=Qt.useState(!1);if(Qt.useEffect(()=>{const M=()=>{const b=P1();b&&(e(R=>wp(R,b)),c(R=>R+1)),s(location.hash||"#/"),_(!1),qs.includes(location.hash)&&e(O1)};return addEventListener("hashchange",M),()=>removeEventListener("hashchange",M)},[]),Qt.useEffect(()=>{localStorage.setItem(C1,JSON.stringify(G1(o.present.knobs,Ta))),localStorage.setItem(D1,JSON.stringify(o.present.built)),localStorage.setItem(N1,JSON.stringify(o.present.filament))},[o.present]),Qt.useEffect(()=>localStorage.setItem(U1,JSON.stringify(d)),[d]),!o5.includes(i)&&!qs.includes(i))throw new Error(`no page at ${i}`);function g(M,b){e(wp(o,M)),location.hash=b}const x=qs.includes(i)?qs[0]:i==="#/export"?"#/edit":i;return w.jsxs(w.Fragment,{children:[w.jsxs("header",{className:"top",children:[w.jsxs("h1",{children:[Le.brand,"Bauble Playground"]}),w.jsx("nav",{className:p?"open":void 0,children:Object.entries(l5).map(([M,b])=>w.jsx("a",{href:M,"aria-current":M===x?"page":void 0,onClick:()=>_(!1),children:b},M))}),w.jsxs("span",{className:"saved",children:[Le.check,"Saved on this device"]}),w.jsx("button",{className:"menu","aria-label":"Menu","aria-expanded":p,onClick:()=>_(!p),children:Le.menu})]}),i==="#/"?w.jsx(t5,{onPick:M=>g({knobs:{...Ta,preset:M},built:null,filament:o.present.filament},"#/edit"),onBuild:()=>g({...BS,filament:o.present.filament},qs[0])}):i==="#/edit"?w.jsx(Xw,{history:o,setHistory:e,stls:h,printer:d,setPrinter:m},l):i==="#/export"?w.jsx(i5,{history:o,setHistory:e,stls:h,printer:d}):w.jsx(r5,{step:qs.indexOf(i)+1,history:o,setHistory:e,printer:d})]})}CE.createRoot(document.getElementById("root")).render(w.jsx(c5,{}));
