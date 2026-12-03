import{e as B,n as h,p as A,a as L,d as C,m as f,b as H,s as U,c as w,f as Vt,t as gt,g as O,r as N,j as m,T as kt}from"./index-CJ8uuw7y.js";import{C as Xt,V as g,M as $,T as q,Q as Et,S as Dt,a as M,R as Qt,P as It,b as Bt,c as Jt,d as at,U as Ft,e as rt,f as te,G as lt,g as ee,W as ie,O as Pt,h as Mt,A as se,D as Tt,I as ne,F as ht,i as _t,j as Z,k as oe,B as bt,l as Ht,m as Y,n as X,L as ae,o as re,p as Wt,q as le,r as Q,s as he,t as ce,u as J,v as F,w as ct,x as de,y as ue,z as pe,E as fe,H as me,J as ye}from"./three-CVLeNiz5.js";const c=(i,t)=>i.type==="num"&&(t===void 0||i.value===t);function _e(i){let t=i;for(let e=0;e<12;e++){const s=T(t);if(B(s,t))return s;t=s}return t}function T(i){switch(i.type){case"num":case"const":case"var":return i;case"neg":{const t=T(i.arg);return c(t)?h(-t.value):t.type==="neg"?t.arg:t.type==="mul"&&c(t.left)?f(h(-t.left.value),t.right):L(t)}case"call":{const t=T(i.arg);if(c(t,0)){if(["sin","tan","asin","atan","sinh","tanh","sqrt","abs"].includes(i.fn))return h(0);if(["cos","exp","cosh","sec"].includes(i.fn))return h(1)}return i.fn==="ln"&&c(t,1)?h(0):i.fn==="ln"&&t.type==="const"&&t.name==="e"?h(1):i.fn==="ln"&&t.type==="call"&&t.fn==="exp"?t.arg:w(i.fn,t)}case"add":{const t=T(i.left),e=T(i.right);return c(t)&&c(e)?h(t.value+e.value):c(t,0)?e:c(e,0)?t:e.type==="neg"?U(t,e.arg):c(e)&&e.value<0?U(t,h(-e.value)):e.type==="mul"&&c(e.left)&&e.left.value<0?U(t,f(h(-e.left.value),e.right)):B(t,e)?f(h(2),t):H(t,e)}case"sub":{const t=T(i.left),e=T(i.right);return c(t)&&c(e)?h(t.value-e.value):c(e,0)?t:c(t,0)?L(e):B(t,e)?h(0):e.type==="neg"?H(t,e.arg):c(e)&&e.value<0?H(t,h(-e.value)):U(t,e)}case"mul":{const t=T(i.left),e=T(i.right);return c(t)&&c(e)?h(t.value*e.value):c(t,0)||c(e,0)?h(0):c(t,1)?e:c(e,1)?t:c(t,-1)?L(e):c(e,-1)?L(t):c(e)&&!c(t)?f(e,t):t.type==="neg"?L(f(t.arg,e)):e.type==="neg"?L(f(t,e.arg)):c(t)&&e.type==="mul"&&c(e.left)?f(h(t.value*e.left.value),e.right):t.type==="mul"&&c(t.left)&&!c(e)?f(t.left,f(t.right,e)):e.type==="mul"&&c(e.left)&&!c(t)?f(e.left,f(t,e.right)):B(t,e)?A(t,h(2)):t.type==="pow"&&B(t.base,e)&&c(t.exponent)?A(e,h(t.exponent.value+1)):e.type==="pow"&&B(e.base,t)&&c(e.exponent)?A(t,h(e.exponent.value+1)):f(t,e)}case"div":{const t=T(i.left),e=T(i.right);return c(t,0)&&!c(e,0)?h(0):c(e,1)?t:c(t)&&c(e)&&e.value!==0&&Number.isInteger(t.value/e.value)?h(t.value/e.value):B(t,e)?h(1):t.type==="neg"?L(C(t.arg,e)):C(t,e)}case"pow":{const t=T(i.base),e=T(i.exponent);return c(e,0)?h(1):c(e,1)?t:c(t,1)?h(1):c(t)&&c(e)&&Number.isInteger(e.value)&&e.value>0&&e.value<16?h(Math.pow(t.value,e.value)):t.type==="pow"&&c(t.exponent)&&c(e)?A(t.base,h(t.exponent.value*e.value)):A(t,e)}}}function k(i,t){return _e(D(i,t))}function ge(i,t){return t.reduce((e,s)=>k(e,s),i)}const dt=(i,t)=>Vt(i).has(t);function D(i,t){if(!dt(i,t))return h(0);switch(i.type){case"num":case"const":return h(0);case"var":return h(i.name===t?1:0);case"neg":return L(D(i.arg,t));case"add":return H(D(i.left,t),D(i.right,t));case"sub":return U(D(i.left,t),D(i.right,t));case"mul":return H(f(D(i.left,t),i.right),f(i.left,D(i.right,t)));case"div":return C(U(f(D(i.left,t),i.right),f(i.left,D(i.right,t))),A(i.right,h(2)));case"pow":{const e=dt(i.base,t),s=dt(i.exponent,t);return e&&!s?f(f(i.exponent,A(i.base,U(i.exponent,h(1)))),D(i.base,t)):!e&&s?f(f(i,w("ln",i.base)),D(i.exponent,t)):f(i,H(f(D(i.exponent,t),w("ln",i.base)),C(f(i.exponent,D(i.base,t)),i.base)))}case"call":{const e=i.arg,s=D(e,t);return f(be(i.fn,e),s)}}}function be(i,t){switch(i){case"sin":return w("cos",t);case"cos":return L(w("sin",t));case"tan":return A(w("sec",t),h(2));case"sec":return f(w("sec",t),w("tan",t));case"csc":return L(f(w("csc",t),w("cot",t)));case"cot":return L(A(w("csc",t),h(2)));case"asin":return C(h(1),w("sqrt",U(h(1),A(t,h(2)))));case"acos":return L(C(h(1),w("sqrt",U(h(1),A(t,h(2))))));case"atan":return C(h(1),H(h(1),A(t,h(2))));case"sinh":return w("cosh",t);case"cosh":return w("sinh",t);case"tanh":return U(h(1),A(w("tanh",t),h(2)));case"exp":return w("exp",t);case"ln":return C(h(1),t);case"sqrt":return C(h(1),f(h(2),w("sqrt",t)));case"abs":return C(t,w("abs",t))}}const we={add:1,sub:1,mul:2,div:3,neg:2,pow:4,call:5,num:6,const:6,var:6},At={sin:"\\sin",cos:"\\cos",tan:"\\tan",sec:"\\sec",csc:"\\csc",cot:"\\cot",asin:"\\sin^{-1}",acos:"\\cos^{-1}",atan:"\\tan^{-1}",sinh:"\\sinh",cosh:"\\cosh",tanh:"\\tanh",ln:"\\ln"},xe={theta:"\\theta",phi:"\\phi",rho:"\\rho",lambda:"\\lambda",alpha:"\\alpha",beta:"\\beta",gamma:"\\gamma",mu:"\\mu",omega:"\\omega",tau:"\\tau",sigma:"\\sigma"};function Se(i){if(Number.isInteger(i))return String(i);const t=Math.round(i*1e6)/1e6;return String(t)}function K(i,t){const e=_(i);return we[i.type]<t||i.type==="num"&&i.value<0?`\\left(${e}\\right)`:e}function _(i){switch(i.type){case"num":return Se(i.value);case"const":return i.name==="pi"?"\\pi":"e";case"var":return xe[i.name]??i.name;case"neg":return`-${K(i.arg,2.5)}`;case"add":return`${_(i.left)} + ${_(i.right)}`;case"sub":return`${_(i.left)} - ${K(i.right,2)}`;case"mul":{const t=K(i.left,2),e=K(i.right,2.5);return/[0-9]$/.test(t)&&/^[0-9-]/.test(e)?`${t} \\cdot ${e}`:`${t}\\,${e}`}case"div":return`\\frac{${_(i.left)}}{${_(i.right)}}`;case"pow":return i.base.type==="const"&&i.base.name==="e"?`e^{${_(i.exponent)}}`:i.base.type==="call"&&i.base.fn!=="sqrt"&&i.base.fn!=="abs"&&i.base.fn!=="exp"&&!i.base.fn.startsWith("a")?`${At[i.base.fn]}^{${_(i.exponent)}}\\left(${_(i.base.arg)}\\right)`:`${K(i.base,5)}^{${_(i.exponent)}}`;case"call":return i.fn==="sqrt"?`\\sqrt{${_(i.arg)}}`:i.fn==="abs"?`\\left|${_(i.arg)}\\right|`:i.fn==="exp"?`e^{${_(i.arg)}}`:`${At[i.fn]}\\left(${_(i.arg)}\\right)`}}function et(i){const t=gt(i,{variables:["x","y"]});if(!t.ok)return{ok:!1,error:`${t.error} (at character ${t.position+1})`};const e=t.expr,s=k(e,"x"),n=k(e,"y"),a=k(s,"x"),o=ge(e,["x","y"]),r=k(n,"y"),l=["x","y"];return{ok:!0,model:{source:i,expr:e,tex:_(e),f:O(e,l),fx:O(s,l),fy:O(n,l),fxx:O(a,l),fxy:O(o,l),fyy:O(r,l),derivTex:{fx:_(s),fy:_(n),fxx:_(a),fxy:_(o),fyy:_(r)}}}}function Ze(i){const t=gt(i,{variables:["x","y","z"]});if(!t.ok)return{ok:!1,error:`${t.error} (at character ${t.position+1})`};const e=t.expr,s=["x","y","z"];return{ok:!0,model:{source:i,tex:_(e),F:O(e,s),Fx:O(k(e,"x"),s),Fy:O(k(e,"y"),s),Fz:O(k(e,"z"),s)}}}function $e(i,t="t"){const e=gt(i,{variables:[t]});if(!e.ok)return{ok:!1,error:`${e.error} (at character ${e.position+1})`};const s=k(e.expr,t);return{ok:!0,model:{source:i,tex:_(e.expr),derivTex:_(s),g:O(e.expr,[t]),dg:O(s,[t])}}}const Lt={type:"change"},wt={type:"start"},Yt={type:"end"},it=new Qt,Ot=new It,ve=Math.cos(70*Bt.DEG2RAD),b=new g,P=2*Math.PI,p={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ut=1e-6;class Ee extends Xt{constructor(t,e=null){super(t,e),this.state=p.NONE,this.target=new g,this.cursor=new g,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$.ROTATE,MIDDLE:$.DOLLY,RIGHT:$.PAN},this.touches={ONE:q.ROTATE,TWO:q.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new g,this._lastQuaternion=new Et,this._lastTargetPosition=new g,this._quat=new Et().setFromUnitVectors(t.up,new g(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dt,this._sphericalDelta=new Dt,this._scale=1,this._panOffset=new g,this._rotateStart=new M,this._rotateEnd=new M,this._rotateDelta=new M,this._panStart=new M,this._panEnd=new M,this._panDelta=new M,this._dollyStart=new M,this._dollyEnd=new M,this._dollyDelta=new M,this._dollyDirection=new g,this._mouse=new M,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pe.bind(this),this._onPointerDown=De.bind(this),this._onPointerUp=Me.bind(this),this._onContextMenu=Ce.bind(this),this._onMouseWheel=Le.bind(this),this._onKeyDown=Oe.bind(this),this._onTouchStart=ze.bind(this),this._onTouchMove=je.bind(this),this._onMouseDown=Te.bind(this),this._onMouseMove=Ae.bind(this),this._interceptControlDown=Re.bind(this),this._interceptControlUp=Ue.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=p.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lt),this.update(),this.state=p.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;b.copy(e).sub(this.target),b.applyQuaternion(this._quat),this._spherical.setFromVector3(b),this.autoRotate&&this.state===p.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(s)&&isFinite(n)&&(s<-Math.PI?s+=P:s>Math.PI&&(s-=P),n<-Math.PI?n+=P:n>Math.PI&&(n-=P),s<=n?this._spherical.theta=Math.max(s,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+n)/2?Math.max(s,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(b.setFromSpherical(this._spherical),b.applyQuaternion(this._quatInverse),e.copy(this.target).add(b),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=b.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new g(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const d=new g(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(r),this.object.updateMatrixWorld(),o=b.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(it.origin.copy(this.object.position),it.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(it.direction))<ve?this.object.lookAt(this.target):(Ot.setFromNormalAndCoplanarPoint(this.object.up,this.target),it.intersectPlane(Ot,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ut||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ut||this._lastTargetPosition.distanceToSquared(this.target)>ut?(this.dispatchEvent(Lt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?P/60*this.autoRotateSpeed*t:P/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){b.setFromMatrixColumn(e,0),b.multiplyScalar(-t),this._panOffset.add(b)}_panUp(t,e){this.screenSpacePanning===!0?b.setFromMatrixColumn(e,1):(b.setFromMatrixColumn(e,0),b.crossVectors(this.object.up,b)),b.multiplyScalar(t),this._panOffset.add(b)}_pan(t,e){const s=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;b.copy(n).sub(this.target);let a=b.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/s.clientHeight,this.object.matrix),this._panUp(2*e*a/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),n=t-s.left,a=e-s.top,o=s.width,r=s.height;this._mouse.x=n/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(P*this._rotateDelta.x/e.clientHeight),this._rotateUp(P*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(s,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(s,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(s*s+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),n=.5*(t.pageX+s.x),a=.5*(t.pageY+s.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(P*this._rotateDelta.x/e.clientHeight),this._rotateUp(P*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(s,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(s*s+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new M,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function De(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Pe(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Me(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yt),this.state=p.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Te(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=p.DOLLY;break;case $.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=p.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=p.ROTATE}break;case $.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=p.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=p.PAN}break;default:this.state=p.NONE}this.state!==p.NONE&&this.dispatchEvent(wt)}function Ae(i){switch(this.state){case p.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case p.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case p.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Le(i){this.enabled===!1||this.enableZoom===!1||this.state!==p.NONE||(i.preventDefault(),this.dispatchEvent(wt),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yt))}function Oe(i){this.enabled!==!1&&this._handleKeyDown(i)}function ze(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case q.ROTATE:if(this.enableRotate===!1){this.state=p.NONE;break}this._handleTouchStartRotate(i),this.state=p.TOUCH_ROTATE;break;case q.PAN:if(this.enablePan===!1){this.state=p.NONE;break}this._handleTouchStartPan(i),this.state=p.TOUCH_PAN;break;default:this.state=p.NONE}break;case 2:switch(this.touches.TWO){case q.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=p.TOUCH_DOLLY_PAN;break;case q.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=p.TOUCH_DOLLY_ROTATE;break;default:this.state=p.NONE}break;default:this.state=p.NONE}this.state!==p.NONE&&this.dispatchEvent(wt)}function je(i){switch(this._trackPointer(i),this.state){case p.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case p.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case p.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case p.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=p.NONE}}function Ce(i){this.enabled!==!1&&i.preventDefault()}function Re(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ue(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}rt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new M},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};at.line={uniforms:Ft.merge([rt.common,rt.fog,rt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class tt extends Jt{constructor(t){super({type:"LineMaterial",uniforms:Ft.clone(at.line.uniforms),vertexShader:at.line.vertexShader,fragmentShader:at.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}class Ne{constructor(t,e={}){this.scene=new te,this.mathGroup=new lt,this.helperGroup=new lt,this.frameRequested=!1,this.disposed=!1,this.lineMaterials=new Set,this.raycaster=new ee,this.fitRange=0,this.container=t,this.renderer=new ie({antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??16513783),t.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block",this.renderer.domElement.style.touchAction="none";const s=Math.max(t.clientWidth,1),n=Math.max(t.clientHeight,1);if(e.orthographic2D)this.camera=new Pt(-1,1,1,-1,-100,100),this.camera.position.set(0,0,10);else{this.camera=new Mt(40,s/n,.05,500),this.camera.up.set(0,0,1);const[r,l,d]=e.cameraPosition??[7,-9,6];this.camera.position.set(r,l,d)}this.controls=new Ee(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,e.orthographic2D&&(this.controls.enableRotate=!1,this.controls.enablePan=!1),this.controls.addEventListener("change",()=>this.requestRender()),this.scene.add(new se(16777215,.55));const a=new Tt(16777215,.9);a.position.set(5,-6,10),this.scene.add(a);const o=new Tt(16777215,.35);o.position.set(-6,5,-4),this.scene.add(o),this.scene.add(this.mathGroup),this.scene.add(this.helperGroup),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),this.resize()}fit2D(t){if(!(this.camera instanceof Pt))return;const e=Math.max(this.container.clientWidth,1),s=Math.max(this.container.clientHeight,1),n=e/s,a=t*1.08;n>=1?(this.camera.left=-a*n,this.camera.right=a*n,this.camera.top=a,this.camera.bottom=-a):(this.camera.left=-a,this.camera.right=a,this.camera.top=a/n,this.camera.bottom=-a/n),this.camera.updateProjectionMatrix(),this.requestRender()}resize(){const t=Math.max(this.container.clientWidth,1),e=Math.max(this.container.clientHeight,1);this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera instanceof Mt?(this.camera.aspect=t/e,this.camera.updateProjectionMatrix()):this.fitRange>0&&this.fit2D(this.fitRange);for(const s of this.lineMaterials)s.resolution.set(t,e);this.requestRender()}set2DRange(t){this.fitRange=t,this.fit2D(t)}registerLineMaterial(t){t.resolution.set(Math.max(this.container.clientWidth,1),Math.max(this.container.clientHeight,1)),this.lineMaterials.add(t)}requestRender(){this.frameRequested||this.disposed||(this.frameRequested=!0,requestAnimationFrame(()=>{if(this.frameRequested=!1,this.disposed)return;const t=this.controls.update();this.renderer.render(this.scene,this.camera),t&&this.requestRender()}))}clearGroup(t){for(const e of[...t.children])t.remove(e),ke(e,this.lineMaterials)}pick(t,e){const s=this.renderer.domElement.getBoundingClientRect(),n=new M((t.clientX-s.left)/s.width*2-1,-((t.clientY-s.top)/s.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const a=this.raycaster.intersectObjects(e,!1)[0];return a?this.mathGroup.worldToLocal(a.point.clone()):null}pickPlane(t){const e=this.renderer.domElement.getBoundingClientRect(),s=new M((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const n=new g;return this.raycaster.ray.intersectPlane(new It(new g(0,0,1),0),n)?this.mathGroup.worldToLocal(n):null}dispose(){this.disposed=!0,this.resizeObserver.disconnect(),this.controls.dispose(),this.clearGroup(this.mathGroup),this.clearGroup(this.helperGroup),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}}function ke(i,t){i.traverse(e=>{const s=e;s.geometry&&s.geometry.dispose();const n=s.material,a=Array.isArray(n)?n:n?[n]:[];for(const o of a){o instanceof tt&&t&&t.delete(o);const r=o.map;r&&r.dispose(),o.dispose()}})}function Ke(i={}){const t=N.useRef(null),[e,s]=N.useState(null),[n,a]=N.useState(null);return N.useEffect(()=>{if(!t.current)return;let o=null;try{o=new Ne(t.current,i),s(o)}catch(r){a("WebGL is not available in this browser, so the 3D view cannot be shown. "+String(r.message??""))}return()=>{o==null||o.dispose(),s(null)}},[]),{ref:t,sm:e,webglError:n}}function Ve({title:i,canvasRef:t,webglError:e,controls:s,readout:n,note:a,height:o=380}){return m.jsxs("div",{className:"viz-frame",children:[m.jsx("div",{className:"viz-title",children:i}),m.jsxs("div",{className:"viz-body",children:[m.jsx("div",{className:"viz-canvas",ref:t,style:{height:o},"aria-label":`${i} (interactive 3D view; drag to rotate, scroll or pinch to zoom)`,children:e&&m.jsx("div",{className:"error",children:e})}),m.jsxs("div",{className:"viz-side",children:[s&&m.jsx("div",{className:"viz-controls",children:s}),n&&m.jsx("div",{className:"viz-readout","aria-live":"polite",children:n}),a&&m.jsx("div",{className:"viz-note",children:a})]})]})]})}const zt=new bt,st=new g;class xt extends ne{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new ht(t,3)),this.setAttribute("uv",new ht(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,s=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),s.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const s=new _t(e,6,1);return this.setAttribute("instanceStart",new Z(s,3,0)),this.setAttribute("instanceEnd",new Z(s,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const s=new _t(e,6,1);return this.setAttribute("instanceColorStart",new Z(s,3,0)),this.setAttribute("instanceColorEnd",new Z(s,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new oe(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bt);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),zt.setFromBufferAttribute(e),this.boundingBox.union(zt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let n=0;for(let a=0,o=t.count;a<o;a++)st.fromBufferAttribute(t,a),n=Math.max(n,s.distanceToSquared(st)),st.fromBufferAttribute(e,a),n=Math.max(n,s.distanceToSquared(st));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}const pt=new X,jt=new g,Ct=new g,S=new X,v=new X,z=new X,ft=new g,mt=new re,E=new ae,Rt=new g,nt=new bt,ot=new Ht,j=new X;let R,W;function Ut(i,t,e){return j.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),j.multiplyScalar(1/j.w),j.x=W/e.width,j.y=W/e.height,j.applyMatrix4(i.projectionMatrixInverse),j.multiplyScalar(1/j.w),Math.abs(Math.max(j.x,j.y))}function Ie(i,t){const e=i.matrixWorld,s=i.geometry,n=s.attributes.instanceStart,a=s.attributes.instanceEnd,o=Math.min(s.instanceCount,n.count);for(let r=0,l=o;r<l;r++){E.start.fromBufferAttribute(n,r),E.end.fromBufferAttribute(a,r),E.applyMatrix4(e);const d=new g,u=new g;R.distanceSqToSegment(E.start,E.end,u,d),u.distanceTo(d)<W*.5&&t.push({point:u,pointOnLine:d,distance:R.origin.distanceTo(u),object:i,face:null,faceIndex:r,uv:null,uv1:null})}}function Be(i,t,e){const s=t.projectionMatrix,a=i.material.resolution,o=i.matrixWorld,r=i.geometry,l=r.attributes.instanceStart,d=r.attributes.instanceEnd,u=Math.min(r.instanceCount,l.count),y=-t.near;R.at(1,z),z.w=1,z.applyMatrix4(t.matrixWorldInverse),z.applyMatrix4(s),z.multiplyScalar(1/z.w),z.x*=a.x/2,z.y*=a.y/2,z.z=0,ft.copy(z),mt.multiplyMatrices(t.matrixWorldInverse,o);for(let x=0,Zt=u;x<Zt;x++){if(S.fromBufferAttribute(l,x),v.fromBufferAttribute(d,x),S.w=1,v.w=1,S.applyMatrix4(mt),v.applyMatrix4(mt),S.z>y&&v.z>y)continue;if(S.z>y){const G=S.z-v.z,I=(S.z-y)/G;S.lerp(v,I)}else if(v.z>y){const G=v.z-S.z,I=(v.z-y)/G;v.lerp(S,I)}S.applyMatrix4(s),v.applyMatrix4(s),S.multiplyScalar(1/S.w),v.multiplyScalar(1/v.w),S.x*=a.x/2,S.y*=a.y/2,v.x*=a.x/2,v.y*=a.y/2,E.start.copy(S),E.start.z=0,E.end.copy(v),E.end.z=0;const St=E.closestPointToPointParameter(ft,!0);E.at(St,Rt);const vt=Bt.lerp(S.z,v.z,St),$t=vt>=-1&&vt<=1,Kt=ft.distanceTo(Rt)<W*.5;if($t&&Kt){E.start.fromBufferAttribute(l,x),E.end.fromBufferAttribute(d,x),E.start.applyMatrix4(o),E.end.applyMatrix4(o);const G=new g,I=new g;R.distanceSqToSegment(E.start,E.end,I,G),e.push({point:I,pointOnLine:G,distance:R.origin.distanceTo(I),object:i,face:null,faceIndex:x,uv:null,uv1:null})}}}class Gt extends Y{constructor(t=new xt,e=new tt({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,s=t.attributes.instanceEnd,n=new Float32Array(2*e.count);for(let o=0,r=0,l=e.count;o<l;o++,r+=2)jt.fromBufferAttribute(e,o),Ct.fromBufferAttribute(s,o),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+jt.distanceTo(Ct);const a=new _t(n,2,1);return t.setAttribute("instanceDistanceStart",new Z(a,1,0)),t.setAttribute("instanceDistanceEnd",new Z(a,1,1)),this}raycast(t,e){const s=this.material.worldUnits,n=t.camera;if(n===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),s===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const a=t.params.Line2!==void 0&&t.params.Line2.threshold||0;R=t.ray;const o=this.matrixWorld,r=this.geometry,l=this.material;W=l.linewidth+a,r.boundingSphere===null&&r.computeBoundingSphere(),ot.copy(r.boundingSphere).applyMatrix4(o);let d;if(s)d=W*.5;else{const y=Math.max(n.near,ot.distanceToPoint(R.origin));d=Ut(n,y,l.resolution)}if(ot.radius+=d,R.intersectsSphere(ot)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),nt.copy(r.boundingBox).applyMatrix4(o);let u;if(s)u=W*.5;else{const y=Math.max(n.near,nt.distanceToPoint(R.origin));u=Ut(n,y,l.resolution)}nt.expandByScalar(u),R.intersectsBox(nt)!==!1&&(s?Ie(this,e):Be(this,n,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(pt),this.material.uniforms.resolution.value.set(pt.z,pt.w))}}class qt extends xt{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,s=new Float32Array(2*e);for(let n=0;n<e;n+=3)s[2*n]=t[n],s[2*n+1]=t[n+1],s[2*n+2]=t[n+2],s[2*n+3]=t[n+3],s[2*n+4]=t[n+4],s[2*n+5]=t[n+5];return super.setPositions(s),this}setColors(t){const e=t.length-3,s=new Float32Array(2*e);for(let n=0;n<e;n+=3)s[2*n]=t[n],s[2*n+1]=t[n+1],s[2*n+2]=t[n+2],s[2*n+3]=t[n+3],s[2*n+4]=t[n+4],s[2*n+5]=t[n+5];return super.setColors(s),this}setFromPoints(t){const e=t.length-1,s=new Float32Array(6*e);for(let n=0;n<e;n++)s[6*n]=t[n].x,s[6*n+1]=t[n].y,s[6*n+2]=t[n].z||0,s[6*n+3]=t[n+1].x,s[6*n+4]=t[n+1].y,s[6*n+5]=t[n+1].z||0;return super.setPositions(s),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class Fe extends Gt{constructor(t=new qt,e=new tt({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}const V={surface:3894949,plane:14721072,xTrace:12597547,yTrace:1999945,gradient:9323693,direction:13849600,constraint:1482885,point:1118481,axis:4473924,grid:14078664,contour:2899536};function He(i,t=new Wt){const e=Math.min(1,Math.max(0,i));return t.setHSL(.62-.54*e,.55,.42+.18*e)}function Xe(i,t={}){const e=new J;if(e.setAttribute("position",new F(i.positions,3)),e.setAttribute("normal",new F(i.normals,3)),t.colorByHeight!==!1){const n=new Float32Array(i.positions.length),a=new Wt,o=i.zmax-i.zmin||1;for(let r=0;r<i.positions.length/3;r++)He((i.positions[3*r+2]-i.zmin)/o,a),n[3*r]=a.r,n[3*r+1]=a.g,n[3*r+2]=a.b;e.setAttribute("color",new F(n,3))}e.setIndex(new F(i.indices,1));const s=new Q({color:t.colorByHeight===!1?V.surface:16777215,vertexColors:t.colorByHeight!==!1,side:ct,shininess:30,transparent:(t.opacity??1)<1,opacity:t.opacity??1,depthWrite:(t.opacity??1)>=1,wireframe:t.wireframe??!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});return new Y(e,s)}function Qe(i,t,e=1845299,s=.25){const n=i.n+1,a=[],o=i.positions,r=i.valid;for(let d=0;d<n;d+=t)for(let u=0;u+1<n;u++){const y=d*n+u,x=y+1;r[y]&&r[x]&&a.push(o[3*y],o[3*y+1],o[3*y+2],o[3*x],o[3*x+1],o[3*x+2])}for(let d=0;d<n;d+=t)for(let u=0;u+1<n;u++){const y=u*n+d,x=y+n;r[y]&&r[x]&&a.push(o[3*y],o[3*y+1],o[3*y+2],o[3*x],o[3*x+1],o[3*x+2])}const l=new J;return l.setAttribute("position",new ht(a,3)),new me(l,new ye({color:e,transparent:!0,opacity:s}))}function Je(i,t,e=.85){const s=new J;return s.setAttribute("position",new F(i.positions,3)),s.setAttribute("normal",new F(i.normals,3)),new Y(s,new Q({color:t,side:ct,transparent:e<1,opacity:e,shininess:40,depthWrite:e>=1}))}function ti(i,t,e,s=3,n=!1){const a=new qt;a.setPositions(t.flatMap(l=>[l[0],l[1],l[2]]));const o=new tt({color:e,linewidth:s,dashed:n,dashSize:.15,gapSize:.1,worldUnits:!1});i.registerLineMaterial(o);const r=new Fe(a,o);return n&&r.computeLineDistances(),r}function Nt(i,t,e,s=1.5,n=1){const a=new xt;a.setPositions(t);const o=new tt({color:e,linewidth:s,transparent:n<1,opacity:n,worldUnits:!1});return i.registerLineMaterial(o),new Gt(a,o)}function ei(i,t=V.point,e=.07){const s=new Y(new le(e,20,14),new Q({color:t}));return s.position.set(i[0],i[1],i[2]),s}function ii(i,t,e,s=1){const n=Math.hypot(t[0],t[1],t[2]);if(!(n>1e-9)||!Number.isFinite(n))return new lt;const a=new g(t[0]/n,t[1]/n,t[2]/n),o=Math.min(.28*s,n*.4),r=new he(a,new g(i[0],i[1],i[2]),n,e,o,o*.55),l=Math.max(n-o,1e-4),d=new Y(new ce(.025*s,.025*s,l,10),new Q({color:e}));return d.position.set(0,l/2,0),r.add(d),r}function si(i,t,e,s,n=V.plane,a=.55){const o=new J,r=[t-s,t+s,t+s,t-s],l=[e-s,e-s,e+s,e+s],d=new Float32Array(12);for(let u=0;u<4;u++)d[3*u]=r[u],d[3*u+1]=l[u],d[3*u+2]=i(r[u],l[u]);return o.setAttribute("position",new F(d,3)),o.setIndex([0,1,2,0,2,3]),o.computeVertexNormals(),new Y(o,new Q({color:n,side:ct,transparent:!0,opacity:a,depthWrite:!1}))}function ni(i,t,e,s,n,a){const o=new J,r=i==="y"?[[-e,t,s],[e,t,s],[e,t,n],[-e,t,n]]:[[t,-e,s],[t,e,s],[t,e,n],[t,-e,n]];return o.setAttribute("position",new ht(r.flat(),3)),o.setIndex([0,1,2,0,2,3]),o.computeVertexNormals(),new Y(o,new de({color:a,side:ct,transparent:!0,opacity:.12,depthWrite:!1}))}function yt(i,t,e="#333",s=.35){const n=document.createElement("canvas"),a=n.getContext("2d"),o=64;n.width=128,n.height=128,a&&(a.font=`italic ${o}px "Times New Roman", serif`,a.fillStyle=e,a.textAlign="center",a.textBaseline="middle",a.fillText(i,64,64));const r=new ue(n),l=new pe(new fe({map:r,depthTest:!1,transparent:!0}));return l.position.set(t[0],t[1],t[2]),l.scale.set(s,s,s),l}function oi(i,t,e,s,n,a="z"){const o=new lt,r=t*1.15;if(o.add(Nt(i,[-r,0,0,r,0,0,0,-r,0,0,r,0,0,0,e,0,0,s],V.axis,1.6)),o.add(yt("x",[r+.25,0,0])),o.add(yt("y",[0,r+.25,0])),o.add(yt(a,[0,0,s+.25])),n){const l=[],d=We(t);for(let u=-Math.floor(t/d)*d;u<=t+1e-9;u+=d)l.push(u,-t,0,u,t,0,-t,u,0,t,u,0);o.add(Nt(i,l,V.grid,1,.9))}return o}function We(i){const t=i/5,e=Math.pow(10,Math.floor(Math.log10(t))),s=t/e;return(s<1.5?1:s<3.5?2:5)*e}function ai({label:i,value:t,min:e,max:s,step:n=.01,onChange:a,format:o}){const r=N.useId();return m.jsxs("div",{className:"slider",children:[m.jsxs("label",{htmlFor:r,children:[m.jsx(kt,{tex:i})," = ",m.jsx("span",{className:"num",children:o?o(t):t.toFixed(2)})]}),m.jsx("input",{id:r,type:"range",min:e,max:s,step:n,value:t,onChange:l=>a(Number(l.target.value))})]})}function ri({label:i,checked:t,onChange:e}){return m.jsxs("label",{className:"toggle",children:[m.jsx("input",{type:"checkbox",checked:t,onChange:s=>e(s.target.checked)})," ",i]})}function li(i){const[t,e]=N.useState(i),[s,n]=N.useState(()=>{const r=et(i);if(r.ok)return r.model;const l=et("x^2 + y^2");if(!l.ok)throw new Error("internal: fallback function failed to parse");return l.model}),[a,o]=N.useState(()=>et(i).ok?null:"Initial function did not parse");return N.useEffect(()=>{const r=et(t);r.ok?(n(r.model),o(null)):o(r.error)},[t]),{text:t,setText:e,model:s,error:a}}function hi({label:i="f(x,y)",text:t,setText:e,error:s,presets:n}){const a=N.useId();return m.jsxs("div",{className:"fn-editor",children:[m.jsx("label",{htmlFor:a,children:m.jsx(kt,{tex:`${i} =`})}),m.jsx("input",{id:a,className:s?"invalid":"",value:t,spellCheck:!1,autoCapitalize:"off",autoCorrect:"off",onChange:o=>e(o.target.value),"aria-invalid":!!s}),n&&n.length>0&&m.jsxs("select",{"aria-label":"Preset functions",value:"",onChange:o=>o.target.value&&e(o.target.value),children:[m.jsx("option",{value:"",children:"Presets…"}),n.map(o=>m.jsx("option",{value:o,children:o},o))]}),s&&m.jsx("div",{className:"error",role:"alert",children:s})]})}const ci=(i,t=4)=>Number.isFinite(i)?Math.abs(i)<1e-12?"0":Number(i.toPrecision(t)).toString():"undefined",di=["x^2 + y^2","x^2 - y^2","sin(x) cos(y)","exp(-(x^2 + y^2))","x y","sqrt(x^2 + y^2)","x^3 - 3x y^2","x y/(x^2 + y^2)"];function ui(i,t,e){var n;const s=(n=i.config)==null?void 0:n[t];return typeof s=="number"&&Number.isFinite(s)?s:e}function pi(i,t,e){var n;const s=(n=i.config)==null?void 0:n[t];return typeof s=="string"&&s.trim()?s:e}function fi(i,t){var o,r;const e=(o=i.config)==null?void 0:o.presets,s=Array.isArray(e)?e:[],n=(r=i.config)==null?void 0:r.f,a=[...typeof n=="string"?[n]:[],...s,...t];return[...new Set(a)]}export{di as D,hi as F,V as P,ai as S,ri as T,Ve as V,li as a,ui as b,pi as c,ei as d,ci as e,fi as f,Ze as g,oi as h,Je as i,ii as j,si as k,$e as l,He as m,yt as n,Xe as o,ti as p,Qe as q,We as r,Nt as s,Ke as u,ni as v};
