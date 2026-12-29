import{c as Gr,N as Nt,S as Xt,C as Oe,F as er,V as Me,R as Hr,a as mt,w as fi,M as un,W as Hi,b as en,d as it,L as ln,H as Hn,U as Wt,D as st,B as xt,e as pn,f as Vn,p as Vr,E as kr,g as ct,P as dn,A as zr,h as Kn,i as Ut,j as In,k as bi,l as hn,m as mn,n as tr,o as Wr,q as $t,r as Nn,s as Xr,t as Yr,u as rn,O as qr,v as Kr,x as $r,y as Zr,z as Qr,G as Jr,I as jr,J as eo,K as to,Q as no,T as io,X as ao,Y as ro,Z as oo,_ as so,$ as co,a0 as lo,a1 as fo,a2 as $n,a3 as Zt,a4 as xn,a5 as uo,a6 as Tt,a7 as po,a8 as ho,a9 as mo,aa as _o,ab as nr,ac as vo,ad as go,ae as So,af as ir,ag as Ge,ah as Eo,ai as Mo,aj as xo,ak as yt,al as gn,am as Ct,an as et,ao as ar,ap as zt,aq as Pt,ar as Fn,as as rr,at as or,au as sr,av as _n,aw as To,ax as Ao,ay as Ro,az as bo,aA as cr,aB as kt,aC as Co,aD as wo,aE as lr,aF as fr,aG as Po,aH as dr,aI as ur,aJ as Zn,aK as Qn,aL as Jn,aM as jn,aN as qe,aO as Vi,aP as ki,aQ as zi,aR as Wi,aS as Xi,aT as Yi,aU as qi,aV as Ki,aW as $i,aX as Zi,aY as Qi,aZ as Ji,a_ as ji,a$ as ea,b0 as ta,b1 as na,b2 as ia,b3 as aa,b4 as ra,b5 as oa,b6 as sa,b7 as ca,b8 as la,b9 as fa,ba as da,bb as ua,bc as pa,bd as ha,be as di,bf as ui,bg as pi,bh as hi,bi as mi,bj as _i,bk as vi,bl as Lo,bm as ma,bn as Uo,bo as Pn,bp as yo,bq as _a,br as va,bs as gi,bt as Si,bu as Ei,bv as Do,bw as pr,bx as Io,by as kn,bz as No,bA as Fo,bB as hr,bC as zn,bD as ga,bE as Ci,bF as Sa,bG as mr,bH as vn,bI as tn,bJ as Oo,bK as Rt,bL as Bo,bM as Go,bN as Ho,bO as Ea,bP as ht,bQ as Vo,bR as _r,bS as ko,bT as zo,bU as Wo,bV as Xo,bW as Yo,bX as qo,bY as Ko,bZ as $o,b_ as Zo,b$ as Qo,c0 as Jo,c1 as jo,c2 as es,c3 as ts,c4 as ns,c5 as is,c6 as wi,c7 as Jt,c8 as jt,c9 as as,ca as rs,cb as Sn,cc as vr,cd as gr,ce as os,cf as ss,cg as cs,ch as Pi,ci as ls,cj as Mi,ck as xi,cl as fs,cm as ds,cn as us,co as ps,cp as hs,cq as ei,cr as ms,cs as _s,ct as vs,cu as gs,cv as Ma,cw as Ss}from"./tactical-debug-CnyR8VB4.js";import{w as Es,F as Sr}from"./index-5-JuZLYc.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Er(){let e=null,n=!1,t=null,i=null;function a(r,l){t(r,l),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Ms(e){const n=new WeakMap;function t(s,p){const u=s.array,T=s.usage,v=u.byteLength,S=e.createBuffer();e.bindBuffer(p,S),e.bufferData(p,u,T),s.onUploadCallback();let g;if(u instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=e.HALF_FLOAT;else if(u instanceof Uint16Array)s.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=e.SHORT;else if(u instanceof Uint32Array)g=e.UNSIGNED_INT;else if(u instanceof Int32Array)g=e.INT;else if(u instanceof Int8Array)g=e.BYTE;else if(u instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:S,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:s.version,size:v}}function i(s,p,u){const T=p.array,v=p.updateRanges;if(e.bindBuffer(u,s),v.length===0)e.bufferSubData(u,0,T);else{v.sort((g,y)=>g.start-y.start);let S=0;for(let g=1;g<v.length;g++){const y=v[S],R=v[g];R.start<=y.start+y.count+1?y.count=Math.max(y.count,R.start+R.count-y.start):(++S,v[S]=R)}v.length=S+1;for(let g=0,y=v.length;g<y;g++){const R=v[g];e.bufferSubData(u,R.start*T.BYTES_PER_ELEMENT,T,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const p=n.get(s);p&&(e.deleteBuffer(p.buffer),n.delete(s))}function l(s,p){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const T=n.get(s);(!T||T.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const u=n.get(s);if(u===void 0)n.set(s,t(s,p));else if(u.version<s.version){if(u.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,s,p),u.version=s.version}}return{get:a,remove:r,update:l}}var xs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ts=`#ifdef USE_ALPHAHASH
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
#endif`,As=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ws=`#ifdef USE_AOMAP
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
#endif`,Ps=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ls=`#ifdef USE_BATCHING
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
#endif`,Us=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ys=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ds=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Is=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ns=`#ifdef USE_IRIDESCENCE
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
#endif`,Fs=`#ifdef USE_BUMPMAP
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
#endif`,Os=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vs=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ks=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ws=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xs=`#define PI 3.141592653589793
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
} // validated`,Ys=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qs=`vec3 transformedNormal = objectNormal;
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
#endif`,Ks=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$s=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Js="gl_FragColor = linearToOutputTexel( gl_FragColor );",js=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ec=`#ifdef USE_ENVMAP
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
#endif`,tc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nc=`#ifdef USE_ENVMAP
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
#endif`,ic=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ac=`#ifdef USE_ENVMAP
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
#endif`,rc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lc=`#ifdef USE_GRADIENTMAP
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
}`,fc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pc=`uniform bool receiveShadow;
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
#endif`,hc=`#ifdef USE_ENVMAP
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
#endif`,mc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_c=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sc=`PhysicalMaterial material;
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
#endif`,Ec=`struct PhysicalMaterial {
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
}`,Mc=`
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
#endif`,xc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ac=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uc=`#if defined( USE_POINTS_UV )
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
#endif`,yc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ic=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oc=`#ifdef USE_MORPHTARGETS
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
#endif`,Bc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wc=`#ifdef USE_NORMALMAP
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
#endif`,Xc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$c=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,el=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,il=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,al=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ol=`float getShadowMask() {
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
}`,sl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cl=`#ifdef USE_SKINNING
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
#endif`,ll=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fl=`#ifdef USE_SKINNING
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
#endif`,dl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ul=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ml=`#ifdef USE_TRANSMISSION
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
#endif`,_l=`#ifdef USE_TRANSMISSION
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
#endif`,vl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,El=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ml=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xl=`uniform sampler2D t2D;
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
}`,Tl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Al=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cl=`#include <common>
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
}`,wl=`#if DEPTH_PACKING == 3200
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
}`,Pl=`#define DISTANCE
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
}`,Ll=`#define DISTANCE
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
}`,Ul=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dl=`uniform float scale;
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
}`,Il=`uniform vec3 diffuse;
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
}`,Nl=`#include <common>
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
}`,Fl=`uniform vec3 diffuse;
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
}`,Ol=`#define LAMBERT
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
}`,Bl=`#define LAMBERT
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
}`,Gl=`#define MATCAP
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
}`,Hl=`#define MATCAP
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
}`,Vl=`#define NORMAL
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
}`,kl=`#define NORMAL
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
}`,zl=`#define PHONG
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
}`,Wl=`#define PHONG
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
}`,Xl=`#define STANDARD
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
}`,Yl=`#define STANDARD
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
}`,ql=`#define TOON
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
}`,Kl=`#define TOON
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
}`,$l=`uniform float size;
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
}`,Zl=`uniform vec3 diffuse;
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
}`,Ql=`#include <common>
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
}`,Jl=`uniform vec3 color;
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
}`,jl=`uniform float rotation;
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
}`,ef=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:xs,alphahash_pars_fragment:Ts,alphamap_fragment:As,alphamap_pars_fragment:Rs,alphatest_fragment:bs,alphatest_pars_fragment:Cs,aomap_fragment:ws,aomap_pars_fragment:Ps,batching_pars_vertex:Ls,batching_vertex:Us,begin_vertex:ys,beginnormal_vertex:Ds,bsdfs:Is,iridescence_fragment:Ns,bumpmap_pars_fragment:Fs,clipping_planes_fragment:Os,clipping_planes_pars_fragment:Bs,clipping_planes_pars_vertex:Gs,clipping_planes_vertex:Hs,color_fragment:Vs,color_pars_fragment:ks,color_pars_vertex:zs,color_vertex:Ws,common:Xs,cube_uv_reflection_fragment:Ys,defaultnormal_vertex:qs,displacementmap_pars_vertex:Ks,displacementmap_vertex:$s,emissivemap_fragment:Zs,emissivemap_pars_fragment:Qs,colorspace_fragment:Js,colorspace_pars_fragment:js,envmap_fragment:ec,envmap_common_pars_fragment:tc,envmap_pars_fragment:nc,envmap_pars_vertex:ic,envmap_physical_pars_fragment:hc,envmap_vertex:ac,fog_vertex:rc,fog_pars_vertex:oc,fog_fragment:sc,fog_pars_fragment:cc,gradientmap_pars_fragment:lc,lightmap_pars_fragment:fc,lights_lambert_fragment:dc,lights_lambert_pars_fragment:uc,lights_pars_begin:pc,lights_toon_fragment:mc,lights_toon_pars_fragment:_c,lights_phong_fragment:vc,lights_phong_pars_fragment:gc,lights_physical_fragment:Sc,lights_physical_pars_fragment:Ec,lights_fragment_begin:Mc,lights_fragment_maps:xc,lights_fragment_end:Tc,logdepthbuf_fragment:Ac,logdepthbuf_pars_fragment:Rc,logdepthbuf_pars_vertex:bc,logdepthbuf_vertex:Cc,map_fragment:wc,map_pars_fragment:Pc,map_particle_fragment:Lc,map_particle_pars_fragment:Uc,metalnessmap_fragment:yc,metalnessmap_pars_fragment:Dc,morphinstance_vertex:Ic,morphcolor_vertex:Nc,morphnormal_vertex:Fc,morphtarget_pars_vertex:Oc,morphtarget_vertex:Bc,normal_fragment_begin:Gc,normal_fragment_maps:Hc,normal_pars_fragment:Vc,normal_pars_vertex:kc,normal_vertex:zc,normalmap_pars_fragment:Wc,clearcoat_normal_fragment_begin:Xc,clearcoat_normal_fragment_maps:Yc,clearcoat_pars_fragment:qc,iridescence_pars_fragment:Kc,opaque_fragment:$c,packing:Zc,premultiplied_alpha_fragment:Qc,project_vertex:Jc,dithering_fragment:jc,dithering_pars_fragment:el,roughnessmap_fragment:tl,roughnessmap_pars_fragment:nl,shadowmap_pars_fragment:il,shadowmap_pars_vertex:al,shadowmap_vertex:rl,shadowmask_pars_fragment:ol,skinbase_vertex:sl,skinning_pars_vertex:cl,skinning_vertex:ll,skinnormal_vertex:fl,specularmap_fragment:dl,specularmap_pars_fragment:ul,tonemapping_fragment:pl,tonemapping_pars_fragment:hl,transmission_fragment:ml,transmission_pars_fragment:_l,uv_pars_fragment:vl,uv_pars_vertex:gl,uv_vertex:Sl,worldpos_vertex:El,background_vert:Ml,background_frag:xl,backgroundCube_vert:Tl,backgroundCube_frag:Al,cube_vert:Rl,cube_frag:bl,depth_vert:Cl,depth_frag:wl,distanceRGBA_vert:Pl,distanceRGBA_frag:Ll,equirect_vert:Ul,equirect_frag:yl,linedashed_vert:Dl,linedashed_frag:Il,meshbasic_vert:Nl,meshbasic_frag:Fl,meshlambert_vert:Ol,meshlambert_frag:Bl,meshmatcap_vert:Gl,meshmatcap_frag:Hl,meshnormal_vert:Vl,meshnormal_frag:kl,meshphong_vert:zl,meshphong_frag:Wl,meshphysical_vert:Xl,meshphysical_frag:Yl,meshtoon_vert:ql,meshtoon_frag:Kl,points_vert:$l,points_frag:Zl,shadow_vert:Ql,shadow_frag:Jl,sprite_vert:jl,sprite_frag:ef},ie={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},bt={basic:{uniforms:ht([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:ht([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:ht([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:ht([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:ht([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:ht([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:ht([ie.points,ie.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:ht([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:ht([ie.common,ie.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:ht([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:ht([ie.sprite,ie.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:ht([ie.common,ie.displacementmap,{referencePosition:{value:new Me},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:ht([ie.lights,ie.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};bt.physical={uniforms:ht([bt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const Tn={r:0,b:0,g:0},Bt=new Ci,tf=new un;function nf(e,n,t,i,a,r,l){const s=new Oe(0);let p=r===!0?0:1,u,T,v=null,S=0,g=null;function y(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:n).get(x)),x}function R(b){let x=!1;const D=y(b);D===null?o(s,p):D&&D.isColor&&(o(D,1),x=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,l):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function f(b,x){const D=y(x);D&&(D.isCubeTexture||D.mapping===kn)?(T===void 0&&(T=new et(new zn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:ga(bt.backgroundCube.uniforms),vertexShader:bt.backgroundCube.vertexShader,fragmentShader:bt.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),T.geometry.deleteAttribute("uv"),T.onBeforeRender=function(w,I,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(T.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(T)),Bt.copy(x.backgroundRotation),Bt.x*=-1,Bt.y*=-1,Bt.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Bt.y*=-1,Bt.z*=-1),T.material.uniforms.envMap.value=D,T.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,T.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,T.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,T.material.uniforms.backgroundRotation.value.setFromMatrix4(tf.makeRotationFromEuler(Bt)),T.material.toneMapped=it.getTransfer(D.colorSpace)!==qe,(v!==D||S!==D.version||g!==e.toneMapping)&&(T.material.needsUpdate=!0,v=D,S=D.version,g=e.toneMapping),T.layers.enableAll(),b.unshift(T,T.geometry,T.material,0,0,null)):D&&D.isTexture&&(u===void 0&&(u=new et(new _n(2,2),new yt({name:"BackgroundMaterial",uniforms:ga(bt.background.uniforms),vertexShader:bt.background.vertexShader,fragmentShader:bt.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=D,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=it.getTransfer(D.colorSpace)!==qe,D.matrixAutoUpdate===!0&&D.updateMatrix(),u.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||S!==D.version||g!==e.toneMapping)&&(u.material.needsUpdate=!0,v=D,S=D.version,g=e.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function o(b,x){b.getRGB(Tn,hr(e)),i.buffers.color.setClear(Tn.r,Tn.g,Tn.b,x,l)}function M(){T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return s},setClearColor:function(b,x=1){s.set(b),p=x,o(s,p)},getClearAlpha:function(){return p},setClearAlpha:function(b){p=b,o(s,p)},render:R,addToRenderList:f,dispose:M}}function af(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=S(null);let r=a,l=!1;function s(h,C,O,W,Y){let q=!1;const k=v(W,O,C);r!==k&&(r=k,u(r.object)),q=g(h,W,O,Y),q&&y(h,W,O,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(q||l)&&(l=!1,x(h,C,O,W),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function p(){return e.createVertexArray()}function u(h){return e.bindVertexArray(h)}function T(h){return e.deleteVertexArray(h)}function v(h,C,O){const W=O.wireframe===!0;let Y=i[h.id];Y===void 0&&(Y={},i[h.id]=Y);let q=Y[C.id];q===void 0&&(q={},Y[C.id]=q);let k=q[W];return k===void 0&&(k=S(p()),q[W]=k),k}function S(h){const C=[],O=[],W=[];for(let Y=0;Y<t;Y++)C[Y]=0,O[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:W,object:h,attributes:{},index:null}}function g(h,C,O,W){const Y=r.attributes,q=C.attributes;let k=0;const te=O.getAttributes();for(const V in te)if(te[V].location>=0){const Te=Y[V];let ye=q[V];if(ye===void 0&&(V==="instanceMatrix"&&h.instanceMatrix&&(ye=h.instanceMatrix),V==="instanceColor"&&h.instanceColor&&(ye=h.instanceColor)),Te===void 0||Te.attribute!==ye||ye&&Te.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==W}function y(h,C,O,W){const Y={},q=C.attributes;let k=0;const te=O.getAttributes();for(const V in te)if(te[V].location>=0){let Te=q[V];Te===void 0&&(V==="instanceMatrix"&&h.instanceMatrix&&(Te=h.instanceMatrix),V==="instanceColor"&&h.instanceColor&&(Te=h.instanceColor));const ye={};ye.attribute=Te,Te&&Te.data&&(ye.data=Te.data),Y[V]=ye,k++}r.attributes=Y,r.attributesNum=k,r.index=W}function R(){const h=r.newAttributes;for(let C=0,O=h.length;C<O;C++)h[C]=0}function f(h){o(h,0)}function o(h,C){const O=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;O[h]=1,W[h]===0&&(e.enableVertexAttribArray(h),W[h]=1),Y[h]!==C&&(e.vertexAttribDivisor(h,C),Y[h]=C)}function M(){const h=r.newAttributes,C=r.enabledAttributes;for(let O=0,W=C.length;O<W;O++)C[O]!==h[O]&&(e.disableVertexAttribArray(O),C[O]=0)}function b(h,C,O,W,Y,q,k){k===!0?e.vertexAttribIPointer(h,C,O,Y,q):e.vertexAttribPointer(h,C,O,W,Y,q)}function x(h,C,O,W){R();const Y=W.attributes,q=O.getAttributes(),k=C.defaultAttributeValues;for(const te in q){const V=q[te];if(V.location>=0){let ve=Y[te];if(ve===void 0&&(te==="instanceMatrix"&&h.instanceMatrix&&(ve=h.instanceMatrix),te==="instanceColor"&&h.instanceColor&&(ve=h.instanceColor)),ve!==void 0){const Te=ve.normalized,ye=ve.itemSize,He=n.get(ve);if(He===void 0)continue;const tt=He.buffer,Je=He.type,ze=He.bytesPerElement,z=Je===e.INT||Je===e.UNSIGNED_INT||ve.gpuType===cr;if(ve.isInterleavedBufferAttribute){const $=ve.data,le=$.stride,we=ve.offset;if($.isInstancedInterleavedBuffer){for(let Se=0;Se<V.locationSize;Se++)o(V.location+Se,$.meshPerAttribute);h.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Se=0;Se<V.locationSize;Se++)f(V.location+Se);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let Se=0;Se<V.locationSize;Se++)b(V.location+Se,ye/V.locationSize,Je,Te,le*ze,(we+ye/V.locationSize*Se)*ze,z)}else{if(ve.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)o(V.location+$,ve.meshPerAttribute);h.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let $=0;$<V.locationSize;$++)f(V.location+$);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let $=0;$<V.locationSize;$++)b(V.location+$,ye/V.locationSize,Je,Te,ye*ze,ye/V.locationSize*$*ze,z)}}else if(k!==void 0){const Te=k[te];if(Te!==void 0)switch(Te.length){case 2:e.vertexAttrib2fv(V.location,Te);break;case 3:e.vertexAttrib3fv(V.location,Te);break;case 4:e.vertexAttrib4fv(V.location,Te);break;default:e.vertexAttrib1fv(V.location,Te)}}}}M()}function D(){G();for(const h in i){const C=i[h];for(const O in C){const W=C[O];for(const Y in W)T(W[Y].object),delete W[Y];delete C[O]}delete i[h]}}function w(h){if(i[h.id]===void 0)return;const C=i[h.id];for(const O in C){const W=C[O];for(const Y in W)T(W[Y].object),delete W[Y];delete C[O]}delete i[h.id]}function I(h){for(const C in i){const O=i[C];if(O[h.id]===void 0)continue;const W=O[h.id];for(const Y in W)T(W[Y].object),delete W[Y];delete O[h.id]}}function G(){m(),l=!0,r!==a&&(r=a,u(r.object))}function m(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:G,resetDefaultState:m,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:R,enableAttribute:f,disableUnusedAttributes:M}}function rf(e,n,t){let i;function a(u){i=u}function r(u,T){e.drawArrays(i,u,T),t.update(T,i,1)}function l(u,T,v){v!==0&&(e.drawArraysInstanced(i,u,T,v),t.update(T,i,v))}function s(u,T,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,T,0,v);let g=0;for(let y=0;y<v;y++)g+=T[y];t.update(g,i,1)}function p(u,T,v,S){if(v===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let y=0;y<u.length;y++)l(u[y],T[y],S[y]);else{g.multiDrawArraysInstancedWEBGL(i,u,0,T,0,S,0,v);let y=0;for(let R=0;R<v;R++)y+=T[R]*S[R];t.update(y,i,1)}}this.setMode=a,this.render=r,this.renderInstances=l,this.renderMultiDraw=s,this.renderMultiDrawInstances=p}function of(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const I=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function l(I){return!(I!==Ut&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(I){const G=I===Hn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(I!==Wt&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==kt&&!G)}function p(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const T=p(u);T!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",T,"instead."),u=T);const v=t.logarithmicDepthBuffer===!0,S=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:p,textureFormatReadable:l,textureTypeReadable:s,precision:u,logarithmicDepthBuffer:v,reversedDepthBuffer:S,maxTextures:g,maxVertexTextures:y,maxTextureSize:R,maxCubemapSize:f,maxAttributes:o,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:D,maxSamples:w}}function sf(e){const n=this;let t=null,i=0,a=!1,r=!1;const l=new ir,s=new Ge,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,S){const g=v.length!==0||S||i!==0||a;return a=S,i=v.length,g},this.beginShadows=function(){r=!0,T(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,S){t=T(v,S,0)},this.setState=function(v,S,g){const y=v.clippingPlanes,R=v.clipIntersection,f=v.clipShadows,o=e.get(v);if(!a||y===null||y.length===0||r&&!f)r?T(null):u();else{const M=r?0:i,b=M*4;let x=o.clippingState||null;p.value=x,x=T(y,S,b,g);for(let D=0;D!==b;++D)x[D]=t[D];o.clippingState=x,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function u(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function T(v,S,g,y){const R=v!==null?v.length:0;let f=null;if(R!==0){if(f=p.value,y!==!0||f===null){const o=g+R*4,M=S.matrixWorldInverse;s.getNormalMatrix(M),(f===null||f.length<o)&&(f=new Float32Array(o));for(let b=0,x=g;b!==R;++b,x+=4)l.copy(v[b]).applyMatrix4(M,s),l.normal.toArray(f,x),f[x+3]=l.constant}p.value=f,p.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,f}}function cf(e){let n=new WeakMap;function t(l,s){return s===Si?l.mapping=vn:s===Ei&&(l.mapping=tn),l}function i(l){if(l&&l.isTexture){const s=l.mapping;if(s===Si||s===Ei)if(n.has(l)){const p=n.get(l).texture;return t(p,l.mapping)}else{const p=l.image;if(p&&p.height>0){const u=new Do(p.height);return u.fromEquirectangularTexture(e,l),n.set(l,u),l.addEventListener("dispose",a),t(u.texture,l.mapping)}else return null}}return l}function a(l){const s=l.target;s.removeEventListener("dispose",a);const p=n.get(s);p!==void 0&&(n.delete(s),p.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const Qt=4,xa=[.125,.215,.35,.446,.526,.582],Vt=20,ti=new Oo,Ta=new Oe;let ni=null,ii=0,ai=0,ri=!1;const Ht=(1+Math.sqrt(5))/2,qt=1/Ht,Aa=[new Me(-Ht,qt,0),new Me(Ht,qt,0),new Me(-qt,0,Ht),new Me(qt,0,Ht),new Me(0,Ht,-qt),new Me(0,Ht,qt),new Me(-1,1,-1),new Me(1,1,-1),new Me(-1,1,1),new Me(1,1,1)],lf=new Me;class Ra{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,a=100,r={}){const{size:l=256,position:s=lf}=r;ni=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ai=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(n,i,a,p,s),t>0&&this._blur(p,0,0,t),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ca(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(ni,ii,ai),this._renderer.xr.enabled=ri,n.scissorTest=!1,An(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===vn||n.mapping===tn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),ni=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ai=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Hn,format:Ut,colorSpace:Vn,depthBuffer:!1},a=ba(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ba(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ff(r)),this._blurMaterial=df(r,n,t)}return a}_compileMaterial(n){const t=new et(this._lodPlanes[0],n);this._renderer.compile(t,ti)}_sceneToCubeUV(n,t,i,a,r){const p=new dn(90,1,t,i),u=[1,-1,1,1,1,1],T=[1,1,1,-1,-1,-1],v=this._renderer,S=v.autoClear,g=v.toneMapping;v.getClearColor(Ta),v.toneMapping=Nt,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(a),v.clearDepth(),v.setRenderTarget(null));const R=new Rt({name:"PMREM.Background",side:xt,depthWrite:!1,depthTest:!1}),f=new et(new zn,R);let o=!1;const M=n.background;M?M.isColor&&(R.color.copy(M),n.background=null,o=!0):(R.color.copy(Ta),o=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(p.up.set(0,u[b],0),p.position.set(r.x,r.y,r.z),p.lookAt(r.x+T[b],r.y,r.z)):x===1?(p.up.set(0,0,u[b]),p.position.set(r.x,r.y,r.z),p.lookAt(r.x,r.y+T[b],r.z)):(p.up.set(0,u[b],0),p.position.set(r.x,r.y,r.z),p.lookAt(r.x,r.y,r.z+T[b]));const D=this._cubeSize;An(a,x*D,b>2?D:0,D,D),v.setRenderTarget(a),o&&v.render(f,p),v.render(n,p)}f.geometry.dispose(),f.material.dispose(),v.toneMapping=g,v.autoClear=S,n.background=M}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===vn||n.mapping===tn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=wa()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ca());const r=a?this._cubemapMaterial:this._equirectMaterial,l=new et(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const p=this._cubeSize;An(t,0,0,3*p,2*p),i.setRenderTarget(t),i.render(l,ti)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const l=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Aa[(a-r-1)%Aa.length];this._blur(n,r-1,r,l,s)}t.autoClear=i}_blur(n,t,i,a,r){const l=this._pingPongRenderTarget;this._halfBlur(n,l,t,i,a,"latitudinal",r),this._halfBlur(l,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,l,s){const p=this._renderer,u=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const T=3,v=new et(this._lodPlanes[a],u),S=u.uniforms,g=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Vt-1),R=r/y,f=isFinite(r)?1+Math.floor(T*R):Vt;f>Vt&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Vt}`);const o=[];let M=0;for(let I=0;I<Vt;++I){const G=I/R,m=Math.exp(-G*G/2);o.push(m),I===0?M+=m:I<f&&(M+=2*m)}for(let I=0;I<o.length;I++)o[I]=o[I]/M;S.envMap.value=n.texture,S.samples.value=f,S.weights.value=o,S.latitudinal.value=l==="latitudinal",s&&(S.poleAxis.value=s);const{_lodMax:b}=this;S.dTheta.value=y,S.mipInt.value=b-i;const x=this._sizeLods[a],D=3*x*(a>b-Qt?a-b+Qt:0),w=4*(this._cubeSize-x);An(t,D,w,3*x,2*x),p.setRenderTarget(t),p.render(v,ti)}}function ff(e){const n=[],t=[],i=[];let a=e;const r=e-Qt+1+xa.length;for(let l=0;l<r;l++){const s=Math.pow(2,a);t.push(s);let p=1/s;l>e-Qt?p=xa[l-e+Qt-1]:l===0&&(p=0),i.push(p);const u=1/(s-2),T=-u,v=1+u,S=[T,T,v,T,v,v,T,T,v,v,T,v],g=6,y=6,R=3,f=2,o=1,M=new Float32Array(R*y*g),b=new Float32Array(f*y*g),x=new Float32Array(o*y*g);for(let w=0;w<g;w++){const I=w%3*2/3-1,G=w>2?0:-1,m=[I,G,0,I+2/3,G,0,I+2/3,G+1,0,I,G,0,I+2/3,G+1,0,I,G+1,0];M.set(m,R*y*w),b.set(S,f*y*w);const h=[w,w,w,w,w,w];x.set(h,o*y*w)}const D=new gn;D.setAttribute("position",new Ct(M,R)),D.setAttribute("uv",new Ct(b,f)),D.setAttribute("faceIndex",new Ct(x,o)),n.push(D),a>Qt&&a--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function ba(e,n,t){const i=new en(e,n,t);return i.texture.mapping=kn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function An(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function df(e,n,t){const i=new Float32Array(Vt),a=new Me(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Vt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Li(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function Ca(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Li(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function wa(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Li(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zt,depthTest:!1,depthWrite:!1})}function Li(){return`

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
	`}function uf(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const p=s.mapping,u=p===Si||p===Ei,T=p===vn||p===tn;if(u||T){let v=n.get(s);const S=v!==void 0?v.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==S)return t===null&&(t=new Ra(e)),v=u?t.fromEquirectangular(s,v):t.fromCubemap(s,v),v.texture.pmremVersion=s.pmremVersion,n.set(s,v),v.texture;if(v!==void 0)return v.texture;{const g=s.image;return u&&g&&g.height>0||T&&g&&a(g)?(t===null&&(t=new Ra(e)),v=u?t.fromEquirectangular(s):t.fromCubemap(s),v.texture.pmremVersion=s.pmremVersion,n.set(s,v),s.addEventListener("dispose",r),v.texture):null}}}return s}function a(s){let p=0;const u=6;for(let T=0;T<u;T++)s[T]!==void 0&&p++;return p===u}function r(s){const p=s.target;p.removeEventListener("dispose",r);const u=n.get(p);u!==void 0&&(n.delete(p),u.dispose())}function l(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:l}}function pf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&fi("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function hf(e,n,t,i){const a={},r=new WeakMap;function l(v){const S=v.target;S.index!==null&&n.remove(S.index);for(const y in S.attributes)n.remove(S.attributes[y]);S.removeEventListener("dispose",l),delete a[S.id];const g=r.get(S);g&&(n.remove(g),r.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function s(v,S){return a[S.id]===!0||(S.addEventListener("dispose",l),a[S.id]=!0,t.memory.geometries++),S}function p(v){const S=v.attributes;for(const g in S)n.update(S[g],e.ARRAY_BUFFER)}function u(v){const S=[],g=v.index,y=v.attributes.position;let R=0;if(g!==null){const M=g.array;R=g.version;for(let b=0,x=M.length;b<x;b+=3){const D=M[b+0],w=M[b+1],I=M[b+2];S.push(D,w,w,I,I,D)}}else if(y!==void 0){const M=y.array;R=y.version;for(let b=0,x=M.length/3-1;b<x;b+=3){const D=b+0,w=b+1,I=b+2;S.push(D,w,w,I,I,D)}}else return;const f=new(Ho(S)?Bo:Go)(S,1);f.version=R;const o=r.get(v);o&&n.remove(o),r.set(v,f)}function T(v){const S=r.get(v);if(S){const g=v.index;g!==null&&S.version<g.version&&u(v)}else u(v);return r.get(v)}return{get:s,update:p,getWireframeAttribute:T}}function mf(e,n,t){let i;function a(S){i=S}let r,l;function s(S){r=S.type,l=S.bytesPerElement}function p(S,g){e.drawElements(i,g,r,S*l),t.update(g,i,1)}function u(S,g,y){y!==0&&(e.drawElementsInstanced(i,g,r,S*l,y),t.update(g,i,y))}function T(S,g,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,S,0,y);let f=0;for(let o=0;o<y;o++)f+=g[o];t.update(f,i,1)}function v(S,g,y,R){if(y===0)return;const f=n.get("WEBGL_multi_draw");if(f===null)for(let o=0;o<S.length;o++)u(S[o]/l,g[o],R[o]);else{f.multiDrawElementsInstancedWEBGL(i,g,0,r,S,0,R,0,y);let o=0;for(let M=0;M<y;M++)o+=g[M]*R[M];t.update(o,i,1)}}this.setMode=a,this.setIndex=s,this.render=p,this.renderInstances=u,this.renderMultiDraw=T,this.renderMultiDrawInstances=v}function _f(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,l,s){switch(t.calls++,l){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function vf(e,n,t){const i=new WeakMap,a=new mt;function r(l,s,p){const u=l.morphTargetInfluences,T=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,v=T!==void 0?T.length:0;let S=i.get(s);if(S===void 0||S.count!==v){let m=function(){I.dispose(),i.delete(s),s.removeEventListener("dispose",m)};S!==void 0&&S.texture.dispose();const g=s.morphAttributes.position!==void 0,y=s.morphAttributes.normal!==void 0,R=s.morphAttributes.color!==void 0,f=s.morphAttributes.position||[],o=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let b=0;g===!0&&(b=1),y===!0&&(b=2),R===!0&&(b=3);let x=s.attributes.position.count*b,D=1;x>n.maxTextureSize&&(D=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const w=new Float32Array(x*D*4*v),I=new pr(w,x,D,v);I.type=kt,I.needsUpdate=!0;const G=b*4;for(let h=0;h<v;h++){const C=f[h],O=o[h],W=M[h],Y=x*D*4*h;for(let q=0;q<C.count;q++){const k=q*G;g===!0&&(a.fromBufferAttribute(C,q),w[Y+k+0]=a.x,w[Y+k+1]=a.y,w[Y+k+2]=a.z,w[Y+k+3]=0),y===!0&&(a.fromBufferAttribute(O,q),w[Y+k+4]=a.x,w[Y+k+5]=a.y,w[Y+k+6]=a.z,w[Y+k+7]=0),R===!0&&(a.fromBufferAttribute(W,q),w[Y+k+8]=a.x,w[Y+k+9]=a.y,w[Y+k+10]=a.z,w[Y+k+11]=W.itemSize===4?a.w:1)}}S={count:v,texture:I,size:new ct(x,D)},i.set(s,S),s.addEventListener("dispose",m)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",l.morphTexture,t);else{let g=0;for(let R=0;R<u.length;R++)g+=u[R];const y=s.morphTargetsRelative?1:1-g;p.getUniforms().setValue(e,"morphTargetBaseInfluence",y),p.getUniforms().setValue(e,"morphTargetInfluences",u)}p.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:r}}function gf(e,n,t,i){let a=new WeakMap;function r(p){const u=i.render.frame,T=p.geometry,v=n.get(p,T);if(a.get(v)!==u&&(n.update(v),a.set(v,u)),p.isInstancedMesh&&(p.hasEventListener("dispose",s)===!1&&p.addEventListener("dispose",s),a.get(p)!==u&&(t.update(p.instanceMatrix,e.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,e.ARRAY_BUFFER),a.set(p,u))),p.isSkinnedMesh){const S=p.skeleton;a.get(S)!==u&&(S.update(),a.set(S,u))}return v}function l(){a=new WeakMap}function s(p){const u=p.target;u.removeEventListener("dispose",s),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:l}}const Mr=new Qo,Pa=new tr(1,1),xr=new pr,Tr=new Zo,Ar=new $o,La=[],Ua=[],ya=new Float32Array(16),Da=new Float32Array(9),Ia=new Float32Array(4);function nn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=La[a];if(r===void 0&&(r=new Float32Array(a),La[a]=r),n!==0){i.toArray(r,0);for(let l=1,s=0;l!==n;++l)s+=t,e[l].toArray(r,s)}return r}function at(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function rt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Wn(e,n){let t=Ua[n];t===void 0&&(t=new Int32Array(n),Ua[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Sf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2fv(this.addr,n),rt(t,n)}}function Mf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(at(t,n))return;e.uniform3fv(this.addr,n),rt(t,n)}}function xf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4fv(this.addr,n),rt(t,n)}}function Tf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),rt(t,n)}else{if(at(t,i))return;Ia.set(i),e.uniformMatrix2fv(this.addr,!1,Ia),rt(t,i)}}function Af(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),rt(t,n)}else{if(at(t,i))return;Da.set(i),e.uniformMatrix3fv(this.addr,!1,Da),rt(t,i)}}function Rf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),rt(t,n)}else{if(at(t,i))return;ya.set(i),e.uniformMatrix4fv(this.addr,!1,ya),rt(t,i)}}function bf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Cf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2iv(this.addr,n),rt(t,n)}}function wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3iv(this.addr,n),rt(t,n)}}function Pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4iv(this.addr,n),rt(t,n)}}function Lf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2uiv(this.addr,n),rt(t,n)}}function yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3uiv(this.addr,n),rt(t,n)}}function Df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4uiv(this.addr,n),rt(t,n)}}function If(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(Pa.compareFunction=nr,r=Pa):r=Mr,t.setTexture2D(n||r,a)}function Nf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Tr,a)}function Ff(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||Ar,a)}function Of(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||xr,a)}function Bf(e){switch(e){case 5126:return Sf;case 35664:return Ef;case 35665:return Mf;case 35666:return xf;case 35674:return Tf;case 35675:return Af;case 35676:return Rf;case 5124:case 35670:return bf;case 35667:case 35671:return Cf;case 35668:case 35672:return wf;case 35669:case 35673:return Pf;case 5125:return Lf;case 36294:return Uf;case 36295:return yf;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return If;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return Ff;case 36289:case 36303:case 36311:case 36292:return Of}}function Gf(e,n){e.uniform1fv(this.addr,n)}function Hf(e,n){const t=nn(n,this.size,2);e.uniform2fv(this.addr,t)}function Vf(e,n){const t=nn(n,this.size,3);e.uniform3fv(this.addr,t)}function kf(e,n){const t=nn(n,this.size,4);e.uniform4fv(this.addr,t)}function zf(e,n){const t=nn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Wf(e,n){const t=nn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Xf(e,n){const t=nn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Yf(e,n){e.uniform1iv(this.addr,n)}function qf(e,n){e.uniform2iv(this.addr,n)}function Kf(e,n){e.uniform3iv(this.addr,n)}function $f(e,n){e.uniform4iv(this.addr,n)}function Zf(e,n){e.uniform1uiv(this.addr,n)}function Qf(e,n){e.uniform2uiv(this.addr,n)}function Jf(e,n){e.uniform3uiv(this.addr,n)}function jf(e,n){e.uniform4uiv(this.addr,n)}function ed(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);at(i,r)||(e.uniform1iv(this.addr,r),rt(i,r));for(let l=0;l!==a;++l)t.setTexture2D(n[l]||Mr,r[l])}function td(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);at(i,r)||(e.uniform1iv(this.addr,r),rt(i,r));for(let l=0;l!==a;++l)t.setTexture3D(n[l]||Tr,r[l])}function nd(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);at(i,r)||(e.uniform1iv(this.addr,r),rt(i,r));for(let l=0;l!==a;++l)t.setTextureCube(n[l]||Ar,r[l])}function id(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);at(i,r)||(e.uniform1iv(this.addr,r),rt(i,r));for(let l=0;l!==a;++l)t.setTexture2DArray(n[l]||xr,r[l])}function ad(e){switch(e){case 5126:return Gf;case 35664:return Hf;case 35665:return Vf;case 35666:return kf;case 35674:return zf;case 35675:return Wf;case 35676:return Xf;case 5124:case 35670:return Yf;case 35667:case 35671:return qf;case 35668:case 35672:return Kf;case 35669:case 35673:return $f;case 5125:return Zf;case 36294:return Qf;case 36295:return Jf;case 36296:return jf;case 35678:case 36198:case 36298:case 36306:case 35682:return ed;case 35679:case 36299:case 36307:return td;case 35680:case 36300:case 36308:case 36293:return nd;case 36289:case 36303:case 36311:case 36292:return id}}class rd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bf(t.type)}}class od{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ad(t.type)}}class sd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,l=a.length;r!==l;++r){const s=a[r];s.setValue(n,t[s.id],i)}}}const oi=/(\w+)(\])?(\[|\.)?/g;function Na(e,n){e.seq.push(n),e.map[n.id]=n}function cd(e,n,t){const i=e.name,a=i.length;for(oi.lastIndex=0;;){const r=oi.exec(i),l=oi.lastIndex;let s=r[1];const p=r[2]==="]",u=r[3];if(p&&(s=s|0),u===void 0||u==="["&&l+2===a){Na(t,u===void 0?new rd(s,e,n):new od(s,e,n));break}else{let v=t.map[s];v===void 0&&(v=new sd(s),Na(t,v)),t=v}}}class Ln{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=n.getActiveUniform(t,a),l=n.getUniformLocation(t,r.name);cd(r,l,this)}}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,l=t.length;r!==l;++r){const s=t[r],p=i[s.id];p.needsUpdate!==!1&&s.setValue(n,p.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const l=n[a];l.id in t&&i.push(l)}return i}}function Fa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const ld=37297;let fd=0;function dd(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let l=a;l<r;l++){const s=l+1;i.push(`${s===n?">":" "} ${s}: ${t[l]}`)}return i.join(`
`)}const Oa=new Ge;function ud(e){it._getMatrix(Oa,it.workingColorSpace,e);const n=`mat3( ${Oa.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(e)){case mr:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ba(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const l=/ERROR: 0:(\d+)/.exec(r);if(l){const s=parseInt(l[1]);return t.toUpperCase()+`

`+r+`

`+dd(e.getShaderSource(n),s)}else return r}function pd(e,n){const t=ud(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hd(e,n){let t;switch(n){case Ko:t="Linear";break;case qo:t="Reinhard";break;case Yo:t="Cineon";break;case Xo:t="ACESFilmic";break;case Wo:t="AgX";break;case zo:t="Neutral";break;case ko:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rn=new Me;function md(){it.getLuminanceCoefficients(Rn);const e=Rn.x.toFixed(4),n=Rn.y.toFixed(4),t=Rn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _d(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function vd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function gd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),l=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[l]={type:r.type,location:e.getAttribLocation(n,l),locationSize:s}}return t}function fn(e){return e!==""}function Ga(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ha(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Sd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ti(e){return e.replace(Sd,Md)}const Ed=new Map;function Md(e,n){let t=Ie[n];if(t===void 0){const i=Ed.get(n);if(i!==void 0)t=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Ti(t)}const xd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Va(e){return e.replace(xd,Td)}function Td(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ka(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Ad(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ar?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===_r?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Pt&&(n="SHADOWMAP_TYPE_VSM"),n}function Rd(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case vn:case tn:n="ENVMAP_TYPE_CUBE";break;case kn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function bd(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case tn:n="ENVMAP_MODE_REFRACTION";break}return n}function Cd(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ts:n="ENVMAP_BLENDING_MULTIPLY";break;case es:n="ENVMAP_BLENDING_MIX";break;case jo:n="ENVMAP_BLENDING_ADD";break}return n}function wd(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Pd(e,n,t,i){const a=e.getContext(),r=t.defines;let l=t.vertexShader,s=t.fragmentShader;const p=Ad(t),u=Rd(t),T=bd(t),v=Cd(t),S=wd(t),g=_d(t),y=vd(r),R=a.createProgram();let f,o,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(fn).join(`
`),f.length>0&&(f+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(fn).join(`
`),o.length>0&&(o+=`
`)):(f=[ka(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),o=[ka(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+T:"",t.envMap?"#define "+v:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nt?"#define TONE_MAPPING":"",t.toneMapping!==Nt?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Nt?hd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,pd("linearToOutputTexel",t.outputColorSpace),md(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),l=Ti(l),l=Ga(l,t),l=Ha(l,t),s=Ti(s),s=Ga(s,t),s=Ha(s,t),l=Va(l),s=Va(s),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,o=["#define varying in",t.glslVersion===Ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const b=M+f+l,x=M+o+s,D=Fa(a,a.VERTEX_SHADER,b),w=Fa(a,a.FRAGMENT_SHADER,x);a.attachShader(R,D),a.attachShader(R,w),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function I(C){if(e.debug.checkShaderErrors){const O=a.getProgramInfoLog(R)||"",W=a.getShaderInfoLog(D)||"",Y=a.getShaderInfoLog(w)||"",q=O.trim(),k=W.trim(),te=Y.trim();let V=!0,ve=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,R,D,w);else{const Te=Ba(a,D,"vertex"),ye=Ba(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+Te+`
`+ye)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(k===""||te==="")&&(ve=!1);ve&&(C.diagnostics={runnable:V,programLog:q,vertexShader:{log:k,prefix:f},fragmentShader:{log:te,prefix:o}})}a.deleteShader(D),a.deleteShader(w),G=new Ln(a,R),m=gd(a,R)}let G;this.getUniforms=function(){return G===void 0&&I(this),G};let m;this.getAttributes=function(){return m===void 0&&I(this),m};let h=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return h===!1&&(h=a.getProgramParameter(R,ld)),h},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fd++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=D,this.fragmentShader=w,this}let Ld=0;class Ud{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),l=this._getShaderCacheForMaterial(n);return l.has(a)===!1&&(l.add(a),a.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new yd(n),t.set(n,i)),i}}class yd{constructor(n){this.id=Ld++,this.code=n,this.usedTimes=0}}function Dd(e,n,t,i,a,r,l){const s=new Vo,p=new Ud,u=new Set,T=[],v=a.logarithmicDepthBuffer,S=a.vertexTextures;let g=a.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(m){return u.add(m),m===0?"uv":`uv${m}`}function f(m,h,C,O,W){const Y=O.fog,q=W.geometry,k=m.isMeshStandardMaterial?O.environment:null,te=(m.isMeshStandardMaterial?t:n).get(m.envMap||k),V=te&&te.mapping===kn?te.image.height:null,ve=y[m.type];m.precision!==null&&(g=a.getMaxPrecision(m.precision),g!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",g,"instead."));const Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=Te!==void 0?Te.length:0;let He=0;q.morphAttributes.position!==void 0&&(He=1),q.morphAttributes.normal!==void 0&&(He=2),q.morphAttributes.color!==void 0&&(He=3);let tt,Je,ze,z;if(ve){const Ve=bt[ve];tt=Ve.vertexShader,Je=Ve.fragmentShader}else tt=m.vertexShader,Je=m.fragmentShader,p.update(m),ze=p.getVertexShaderID(m),z=p.getFragmentShaderID(m);const $=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),we=W.isInstancedMesh===!0,Se=W.isBatchedMesh===!0,Fe=!!m.map,lt=!!m.matcap,E=!!te,Ke=!!m.aoMap,Le=!!m.lightMap,be=!!m.bumpMap,ue=!!m.normalMap,$e=!!m.displacementMap,pe=!!m.emissiveMap,De=!!m.metalnessMap,ot=!!m.roughnessMap,nt=m.anisotropy>0,_=m.clearcoat>0,c=m.dispersion>0,U=m.iridescence>0,H=m.sheen>0,K=m.transmission>0,B=nt&&!!m.anisotropyMap,ge=_&&!!m.clearcoatMap,ee=_&&!!m.clearcoatNormalMap,he=_&&!!m.clearcoatRoughnessMap,me=U&&!!m.iridescenceMap,J=U&&!!m.iridescenceThicknessMap,oe=H&&!!m.sheenColorMap,Re=H&&!!m.sheenRoughnessMap,_e=!!m.specularMap,ae=!!m.specularColorMap,Ue=!!m.specularIntensityMap,A=K&&!!m.transmissionMap,j=K&&!!m.thicknessMap,ne=!!m.gradientMap,ce=!!m.alphaMap,Z=m.alphaTest>0,X=!!m.alphaHash,de=!!m.extensions;let Pe=Nt;m.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pe=e.toneMapping);const Xe={shaderID:ve,shaderType:m.type,shaderName:m.name,vertexShader:tt,fragmentShader:Je,defines:m.defines,customVertexShaderID:ze,customFragmentShaderID:z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:g,batching:Se,batchingColor:Se&&W._colorsTexture!==null,instancing:we,instancingColor:we&&W.instanceColor!==null,instancingMorph:we&&W.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Vn,alphaToCoverage:!!m.alphaToCoverage,map:Fe,matcap:lt,envMap:E,envMapMode:E&&te.mapping,envMapCubeUVHeight:V,aoMap:Ke,lightMap:Le,bumpMap:be,normalMap:ue,displacementMap:S&&$e,emissiveMap:pe,normalMapObjectSpace:ue&&m.normalMapType===Fo,normalMapTangentSpace:ue&&m.normalMapType===No,metalnessMap:De,roughnessMap:ot,anisotropy:nt,anisotropyMap:B,clearcoat:_,clearcoatMap:ge,clearcoatNormalMap:ee,clearcoatRoughnessMap:he,dispersion:c,iridescence:U,iridescenceMap:me,iridescenceThicknessMap:J,sheen:H,sheenColorMap:oe,sheenRoughnessMap:Re,specularMap:_e,specularColorMap:ae,specularIntensityMap:Ue,transmission:K,transmissionMap:A,thicknessMap:j,gradientMap:ne,opaque:m.transparent===!1&&m.blending===Pn&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:Z,alphaHash:X,combine:m.combine,mapUv:Fe&&R(m.map.channel),aoMapUv:Ke&&R(m.aoMap.channel),lightMapUv:Le&&R(m.lightMap.channel),bumpMapUv:be&&R(m.bumpMap.channel),normalMapUv:ue&&R(m.normalMap.channel),displacementMapUv:$e&&R(m.displacementMap.channel),emissiveMapUv:pe&&R(m.emissiveMap.channel),metalnessMapUv:De&&R(m.metalnessMap.channel),roughnessMapUv:ot&&R(m.roughnessMap.channel),anisotropyMapUv:B&&R(m.anisotropyMap.channel),clearcoatMapUv:ge&&R(m.clearcoatMap.channel),clearcoatNormalMapUv:ee&&R(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&R(m.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&R(m.iridescenceMap.channel),iridescenceThicknessMapUv:J&&R(m.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&R(m.sheenColorMap.channel),sheenRoughnessMapUv:Re&&R(m.sheenRoughnessMap.channel),specularMapUv:_e&&R(m.specularMap.channel),specularColorMapUv:ae&&R(m.specularColorMap.channel),specularIntensityMapUv:Ue&&R(m.specularIntensityMap.channel),transmissionMapUv:A&&R(m.transmissionMap.channel),thicknessMapUv:j&&R(m.thicknessMap.channel),alphaMapUv:ce&&R(m.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ue||nt),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!q.attributes.uv&&(Fe||ce),fog:!!Y,useFog:m.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:le,skinning:W.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:He,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Fe&&m.map.isVideoTexture===!0&&it.getTransfer(m.map.colorSpace)===qe,decodeVideoTextureEmissive:pe&&m.emissiveMap.isVideoTexture===!0&&it.getTransfer(m.emissiveMap.colorSpace)===qe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===st,flipSided:m.side===xt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:de&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&m.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Xe.vertexUv1s=u.has(1),Xe.vertexUv2s=u.has(2),Xe.vertexUv3s=u.has(3),u.clear(),Xe}function o(m){const h=[];if(m.shaderID?h.push(m.shaderID):(h.push(m.customVertexShaderID),h.push(m.customFragmentShaderID)),m.defines!==void 0)for(const C in m.defines)h.push(C),h.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(M(h,m),b(h,m),h.push(e.outputColorSpace)),h.push(m.customProgramCacheKey),h.join()}function M(m,h){m.push(h.precision),m.push(h.outputColorSpace),m.push(h.envMapMode),m.push(h.envMapCubeUVHeight),m.push(h.mapUv),m.push(h.alphaMapUv),m.push(h.lightMapUv),m.push(h.aoMapUv),m.push(h.bumpMapUv),m.push(h.normalMapUv),m.push(h.displacementMapUv),m.push(h.emissiveMapUv),m.push(h.metalnessMapUv),m.push(h.roughnessMapUv),m.push(h.anisotropyMapUv),m.push(h.clearcoatMapUv),m.push(h.clearcoatNormalMapUv),m.push(h.clearcoatRoughnessMapUv),m.push(h.iridescenceMapUv),m.push(h.iridescenceThicknessMapUv),m.push(h.sheenColorMapUv),m.push(h.sheenRoughnessMapUv),m.push(h.specularMapUv),m.push(h.specularColorMapUv),m.push(h.specularIntensityMapUv),m.push(h.transmissionMapUv),m.push(h.thicknessMapUv),m.push(h.combine),m.push(h.fogExp2),m.push(h.sizeAttenuation),m.push(h.morphTargetsCount),m.push(h.morphAttributeCount),m.push(h.numDirLights),m.push(h.numPointLights),m.push(h.numSpotLights),m.push(h.numSpotLightMaps),m.push(h.numHemiLights),m.push(h.numRectAreaLights),m.push(h.numDirLightShadows),m.push(h.numPointLightShadows),m.push(h.numSpotLightShadows),m.push(h.numSpotLightShadowsWithMaps),m.push(h.numLightProbes),m.push(h.shadowMapType),m.push(h.toneMapping),m.push(h.numClippingPlanes),m.push(h.numClipIntersection),m.push(h.depthPacking)}function b(m,h){s.disableAll(),h.supportsVertexTextures&&s.enable(0),h.instancing&&s.enable(1),h.instancingColor&&s.enable(2),h.instancingMorph&&s.enable(3),h.matcap&&s.enable(4),h.envMap&&s.enable(5),h.normalMapObjectSpace&&s.enable(6),h.normalMapTangentSpace&&s.enable(7),h.clearcoat&&s.enable(8),h.iridescence&&s.enable(9),h.alphaTest&&s.enable(10),h.vertexColors&&s.enable(11),h.vertexAlphas&&s.enable(12),h.vertexUv1s&&s.enable(13),h.vertexUv2s&&s.enable(14),h.vertexUv3s&&s.enable(15),h.vertexTangents&&s.enable(16),h.anisotropy&&s.enable(17),h.alphaHash&&s.enable(18),h.batching&&s.enable(19),h.dispersion&&s.enable(20),h.batchingColor&&s.enable(21),h.gradientMap&&s.enable(22),m.push(s.mask),s.disableAll(),h.fog&&s.enable(0),h.useFog&&s.enable(1),h.flatShading&&s.enable(2),h.logarithmicDepthBuffer&&s.enable(3),h.reversedDepthBuffer&&s.enable(4),h.skinning&&s.enable(5),h.morphTargets&&s.enable(6),h.morphNormals&&s.enable(7),h.morphColors&&s.enable(8),h.premultipliedAlpha&&s.enable(9),h.shadowMapEnabled&&s.enable(10),h.doubleSided&&s.enable(11),h.flipSided&&s.enable(12),h.useDepthPacking&&s.enable(13),h.dithering&&s.enable(14),h.transmission&&s.enable(15),h.sheen&&s.enable(16),h.opaque&&s.enable(17),h.pointsUvs&&s.enable(18),h.decodeVideoTexture&&s.enable(19),h.decodeVideoTextureEmissive&&s.enable(20),h.alphaToCoverage&&s.enable(21),m.push(s.mask)}function x(m){const h=y[m.type];let C;if(h){const O=bt[h];C=Io.clone(O.uniforms)}else C=m.uniforms;return C}function D(m,h){let C;for(let O=0,W=T.length;O<W;O++){const Y=T[O];if(Y.cacheKey===h){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new Pd(e,h,m,r),T.push(C)),C}function w(m){if(--m.usedTimes===0){const h=T.indexOf(m);T[h]=T[T.length-1],T.pop(),m.destroy()}}function I(m){p.remove(m)}function G(){p.dispose()}return{getParameters:f,getProgramCacheKey:o,getUniforms:x,acquireProgram:D,releaseProgram:w,releaseShaderCache:I,programs:T,dispose:G}}function Id(){let e=new WeakMap;function n(l){return e.has(l)}function t(l){let s=e.get(l);return s===void 0&&(s={},e.set(l,s)),s}function i(l){e.delete(l)}function a(l,s,p){e.get(l)[s]=p}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Nd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function za(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Wa(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function l(v,S,g,y,R,f){let o=e[n];return o===void 0?(o={id:v.id,object:v,geometry:S,material:g,groupOrder:y,renderOrder:v.renderOrder,z:R,group:f},e[n]=o):(o.id=v.id,o.object=v,o.geometry=S,o.material=g,o.groupOrder=y,o.renderOrder=v.renderOrder,o.z=R,o.group=f),n++,o}function s(v,S,g,y,R,f){const o=l(v,S,g,y,R,f);g.transmission>0?i.push(o):g.transparent===!0?a.push(o):t.push(o)}function p(v,S,g,y,R,f){const o=l(v,S,g,y,R,f);g.transmission>0?i.unshift(o):g.transparent===!0?a.unshift(o):t.unshift(o)}function u(v,S){t.length>1&&t.sort(v||Nd),i.length>1&&i.sort(S||za),a.length>1&&a.sort(S||za)}function T(){for(let v=n,S=e.length;v<S;v++){const g=e[v];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:s,unshift:p,finish:T,sort:u}}function Fd(){let e=new WeakMap;function n(i,a){const r=e.get(i);let l;return r===void 0?(l=new Wa,e.set(i,[l])):a>=r.length?(l=new Wa,r.push(l)):l=r[a],l}function t(){e=new WeakMap}return{get:n,dispose:t}}function Od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Me,color:new Oe};break;case"SpotLight":t={position:new Me,direction:new Me,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Me,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Me,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new Me,halfWidth:new Me,halfHeight:new Me};break}return e[n.id]=t,t}}}function Bd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Gd=0;function Hd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Vd(e){const n=new Od,t=Bd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Me);const a=new Me,r=new un,l=new un;function s(u){let T=0,v=0,S=0;for(let m=0;m<9;m++)i.probe[m].set(0,0,0);let g=0,y=0,R=0,f=0,o=0,M=0,b=0,x=0,D=0,w=0,I=0;u.sort(Hd);for(let m=0,h=u.length;m<h;m++){const C=u[m],O=C.color,W=C.intensity,Y=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)T+=O.r*W,v+=O.g*W,S+=O.b*W;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],W);I++}else if(C.isDirectionalLight){const k=n.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const te=C.shadow,V=t.get(C);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=C.shadow.matrix,M++}i.directional[g]=k,g++}else if(C.isSpotLight){const k=n.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(O).multiplyScalar(W),k.distance=Y,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[R]=k;const te=C.shadow;if(C.map&&(i.spotLightMap[D]=C.map,D++,te.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[R]=te.matrix,C.castShadow){const V=t.get(C);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,i.spotShadow[R]=V,i.spotShadowMap[R]=q,x++}R++}else if(C.isRectAreaLight){const k=n.get(C);k.color.copy(O).multiplyScalar(W),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[f]=k,f++}else if(C.isPointLight){const k=n.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const te=C.shadow,V=t.get(C);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,i.pointShadow[y]=V,i.pointShadowMap[y]=q,i.pointShadowMatrix[y]=C.shadow.matrix,b++}i.point[y]=k,y++}else if(C.isHemisphereLight){const k=n.get(C);k.skyColor.copy(C.color).multiplyScalar(W),k.groundColor.copy(C.groundColor).multiplyScalar(W),i.hemi[o]=k,o++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=T,i.ambient[1]=v,i.ambient[2]=S;const G=i.hash;(G.directionalLength!==g||G.pointLength!==y||G.spotLength!==R||G.rectAreaLength!==f||G.hemiLength!==o||G.numDirectionalShadows!==M||G.numPointShadows!==b||G.numSpotShadows!==x||G.numSpotMaps!==D||G.numLightProbes!==I)&&(i.directional.length=g,i.spot.length=R,i.rectArea.length=f,i.point.length=y,i.hemi.length=o,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+D-w,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,G.directionalLength=g,G.pointLength=y,G.spotLength=R,G.rectAreaLength=f,G.hemiLength=o,G.numDirectionalShadows=M,G.numPointShadows=b,G.numSpotShadows=x,G.numSpotMaps=D,G.numLightProbes=I,i.version=Gd++)}function p(u,T){let v=0,S=0,g=0,y=0,R=0;const f=T.matrixWorldInverse;for(let o=0,M=u.length;o<M;o++){const b=u[o];if(b.isDirectionalLight){const x=i.directional[v];x.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(f),v++}else if(b.isSpotLight){const x=i.spot[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(f),g++}else if(b.isRectAreaLight){const x=i.rectArea[y];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(f),l.identity(),r.copy(b.matrixWorld),r.premultiply(f),l.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(l),x.halfHeight.applyMatrix4(l),y++}else if(b.isPointLight){const x=i.point[S];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(f),S++}else if(b.isHemisphereLight){const x=i.hemi[R];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(f),R++}}}return{setup:s,setupView:p,state:i}}function Xa(e){const n=new Vd(e),t=[],i=[];function a(T){u.camera=T,t.length=0,i.length=0}function r(T){t.push(T)}function l(T){i.push(T)}function s(){n.setup(t)}function p(T){n.setupView(t,T)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:s,setupLightsView:p,pushLight:r,pushShadow:l}}function kd(e){let n=new WeakMap;function t(a,r=0){const l=n.get(a);let s;return l===void 0?(s=new Xa(e),n.set(a,[s])):r>=l.length?(s=new Xa(e),l.push(s)):s=l[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const zd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wd=`uniform sampler2D shadow_pass;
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
}`;function Xd(e,n,t){let i=new er;const a=new ct,r=new ct,l=new mt,s=new Eo({depthPacking:Mo}),p=new xo,u={},T=t.maxTextureSize,v={[pn]:xt,[xt]:pn,[st]:st},S=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:zd,fragmentShader:Wd}),g=S.clone();g.defines.HORIZONTAL_PASS=1;const y=new gn;y.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new et(y,S),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let o=this.type;this.render=function(w,I,G){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;const m=e.getRenderTarget(),h=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),O=e.state;O.setBlending(zt),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=o!==Pt&&this.type===Pt,Y=o===Pt&&this.type!==Pt;for(let q=0,k=w.length;q<k;q++){const te=w[q],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ve=V.getFrameExtents();if(a.multiply(ve),r.copy(V.mapSize),(a.x>T||a.y>T)&&(a.x>T&&(r.x=Math.floor(T/ve.x),a.x=r.x*ve.x,V.mapSize.x=r.x),a.y>T&&(r.y=Math.floor(T/ve.y),a.y=r.y*ve.y,V.mapSize.y=r.y)),V.map===null||W===!0||Y===!0){const ye=this.type!==Pt?{minFilter:Tt,magFilter:Tt}:{};V.map!==null&&V.map.dispose(),V.map=new en(a.x,a.y,ye),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();const Te=V.getViewportCount();for(let ye=0;ye<Te;ye++){const He=V.getViewport(ye);l.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),O.viewport(l),V.updateMatrices(te,ye),i=V.getFrustum(),x(I,G,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===Pt&&M(V,G),V.needsUpdate=!1}o=this.type,f.needsUpdate=!1,e.setRenderTarget(m,h,C)};function M(w,I){const G=n.update(R);S.defines.VSM_SAMPLES!==w.blurSamples&&(S.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,S.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new en(a.x,a.y)),S.uniforms.shadow_pass.value=w.map.texture,S.uniforms.resolution.value=w.mapSize,S.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(I,null,G,S,R,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value=w.mapSize,g.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(I,null,G,g,R,null)}function b(w,I,G,m){let h=null;const C=G.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)h=C;else if(h=G.isPointLight===!0?p:s,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const O=h.uuid,W=I.uuid;let Y=u[O];Y===void 0&&(Y={},u[O]=Y);let q=Y[W];q===void 0&&(q=h.clone(),Y[W]=q,I.addEventListener("dispose",D)),h=q}if(h.visible=I.visible,h.wireframe=I.wireframe,m===Pt?h.side=I.shadowSide!==null?I.shadowSide:I.side:h.side=I.shadowSide!==null?I.shadowSide:v[I.side],h.alphaMap=I.alphaMap,h.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,h.map=I.map,h.clipShadows=I.clipShadows,h.clippingPlanes=I.clippingPlanes,h.clipIntersection=I.clipIntersection,h.displacementMap=I.displacementMap,h.displacementScale=I.displacementScale,h.displacementBias=I.displacementBias,h.wireframeLinewidth=I.wireframeLinewidth,h.linewidth=I.linewidth,G.isPointLight===!0&&h.isMeshDistanceMaterial===!0){const O=e.properties.get(h);O.light=G}return h}function x(w,I,G,m,h){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&h===Pt)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld);const W=n.update(w),Y=w.material;if(Array.isArray(Y)){const q=W.groups;for(let k=0,te=q.length;k<te;k++){const V=q[k],ve=Y[V.materialIndex];if(ve&&ve.visible){const Te=b(w,ve,m,h);w.onBeforeShadow(e,w,I,G,W,Te,V),e.renderBufferDirect(G,null,W,Te,w,V),w.onAfterShadow(e,w,I,G,W,Te,V)}}}else if(Y.visible){const q=b(w,Y,m,h);w.onBeforeShadow(e,w,I,G,W,q,null),e.renderBufferDirect(G,null,W,q,w,null),w.onAfterShadow(e,w,I,G,W,q,null)}}const O=w.children;for(let W=0,Y=O.length;W<Y;W++)x(O[W],I,G,m,h)}function D(w){w.target.removeEventListener("dispose",D);for(const G in u){const m=u[G],h=w.target.uuid;h in m&&(m[h].dispose(),delete m[h])}}}const Yd={[vi]:_i,[mi]:ui,[hi]:di,[Nn]:pi,[_i]:vi,[ui]:mi,[di]:hi,[pi]:Nn};function qd(e,n){function t(){let A=!1;const j=new mt;let ne=null;const ce=new mt(0,0,0,0);return{setMask:function(Z){ne!==Z&&!A&&(e.colorMask(Z,Z,Z,Z),ne=Z)},setLocked:function(Z){A=Z},setClear:function(Z,X,de,Pe,Xe){Xe===!0&&(Z*=Pe,X*=Pe,de*=Pe),j.set(Z,X,de,Pe),ce.equals(j)===!1&&(e.clearColor(Z,X,de,Pe),ce.copy(j))},reset:function(){A=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let A=!1,j=!1,ne=null,ce=null,Z=null;return{setReversed:function(X){if(j!==X){const de=n.get("EXT_clip_control");X?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),j=X;const Pe=Z;Z=null,this.setClear(Pe)}},getReversed:function(){return j},setTest:function(X){X?$(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(X){ne!==X&&!A&&(e.depthMask(X),ne=X)},setFunc:function(X){if(j&&(X=Yd[X]),ce!==X){switch(X){case vi:e.depthFunc(e.NEVER);break;case _i:e.depthFunc(e.ALWAYS);break;case mi:e.depthFunc(e.LESS);break;case Nn:e.depthFunc(e.LEQUAL);break;case hi:e.depthFunc(e.EQUAL);break;case pi:e.depthFunc(e.GEQUAL);break;case ui:e.depthFunc(e.GREATER);break;case di:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=X}},setLocked:function(X){A=X},setClear:function(X){Z!==X&&(j&&(X=1-X),e.clearDepth(X),Z=X)},reset:function(){A=!1,ne=null,ce=null,Z=null,j=!1}}}function a(){let A=!1,j=null,ne=null,ce=null,Z=null,X=null,de=null,Pe=null,Xe=null;return{setTest:function(Ve){A||(Ve?$(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(Ve){j!==Ve&&!A&&(e.stencilMask(Ve),j=Ve)},setFunc:function(Ve,wt,At){(ne!==Ve||ce!==wt||Z!==At)&&(e.stencilFunc(Ve,wt,At),ne=Ve,ce=wt,Z=At)},setOp:function(Ve,wt,At){(X!==Ve||de!==wt||Pe!==At)&&(e.stencilOp(Ve,wt,At),X=Ve,de=wt,Pe=At)},setLocked:function(Ve){A=Ve},setClear:function(Ve){Xe!==Ve&&(e.clearStencil(Ve),Xe=Ve)},reset:function(){A=!1,j=null,ne=null,ce=null,Z=null,X=null,de=null,Pe=null,Xe=null}}}const r=new t,l=new i,s=new a,p=new WeakMap,u=new WeakMap;let T={},v={},S=new WeakMap,g=[],y=null,R=!1,f=null,o=null,M=null,b=null,x=null,D=null,w=null,I=new Oe(0,0,0),G=0,m=!1,h=null,C=null,O=null,W=null,Y=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,te=0;const V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=te>=2);let ve=null,Te={};const ye=e.getParameter(e.SCISSOR_BOX),He=e.getParameter(e.VIEWPORT),tt=new mt().fromArray(ye),Je=new mt().fromArray(He);function ze(A,j,ne,ce){const Z=new Uint8Array(4),X=e.createTexture();e.bindTexture(A,X),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<ne;de++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(j+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return X}const z={};z[e.TEXTURE_2D]=ze(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),l.setClear(1),s.setClear(0),$(e.DEPTH_TEST),l.setFunc(Nn),be(!1),ue(ma),$(e.CULL_FACE),Ke(zt);function $(A){T[A]!==!0&&(e.enable(A),T[A]=!0)}function le(A){T[A]!==!1&&(e.disable(A),T[A]=!1)}function we(A,j){return v[A]!==j?(e.bindFramebuffer(A,j),v[A]=j,A===e.DRAW_FRAMEBUFFER&&(v[e.FRAMEBUFFER]=j),A===e.FRAMEBUFFER&&(v[e.DRAW_FRAMEBUFFER]=j),!0):!1}function Se(A,j){let ne=g,ce=!1;if(A){ne=S.get(j),ne===void 0&&(ne=[],S.set(j,ne));const Z=A.textures;if(ne.length!==Z.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let X=0,de=Z.length;X<de;X++)ne[X]=e.COLOR_ATTACHMENT0+X;ne.length=Z.length,ce=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ce=!0);ce&&e.drawBuffers(ne)}function Fe(A){return y!==A?(e.useProgram(A),y=A,!0):!1}const lt={[rn]:e.FUNC_ADD,[Yr]:e.FUNC_SUBTRACT,[Xr]:e.FUNC_REVERSE_SUBTRACT};lt[ns]=e.MIN,lt[is]=e.MAX;const E={[so]:e.ZERO,[oo]:e.ONE,[ro]:e.SRC_COLOR,[ao]:e.SRC_ALPHA,[io]:e.SRC_ALPHA_SATURATE,[no]:e.DST_COLOR,[to]:e.DST_ALPHA,[eo]:e.ONE_MINUS_SRC_COLOR,[jr]:e.ONE_MINUS_SRC_ALPHA,[Jr]:e.ONE_MINUS_DST_COLOR,[Qr]:e.ONE_MINUS_DST_ALPHA,[Zr]:e.CONSTANT_COLOR,[$r]:e.ONE_MINUS_CONSTANT_COLOR,[Kr]:e.CONSTANT_ALPHA,[qr]:e.ONE_MINUS_CONSTANT_ALPHA};function Ke(A,j,ne,ce,Z,X,de,Pe,Xe,Ve){if(A===zt){R===!0&&(le(e.BLEND),R=!1);return}if(R===!1&&($(e.BLEND),R=!0),A!==yo){if(A!==f||Ve!==m){if((o!==rn||x!==rn)&&(e.blendEquation(e.FUNC_ADD),o=rn,x=rn),Ve)switch(A){case Pn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gi:e.blendFunc(e.ONE,e.ONE);break;case va:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case _a:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case Pn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case va:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _a:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}M=null,b=null,D=null,w=null,I.set(0,0,0),G=0,f=A,m=Ve}return}Z=Z||j,X=X||ne,de=de||ce,(j!==o||Z!==x)&&(e.blendEquationSeparate(lt[j],lt[Z]),o=j,x=Z),(ne!==M||ce!==b||X!==D||de!==w)&&(e.blendFuncSeparate(E[ne],E[ce],E[X],E[de]),M=ne,b=ce,D=X,w=de),(Pe.equals(I)===!1||Xe!==G)&&(e.blendColor(Pe.r,Pe.g,Pe.b,Xe),I.copy(Pe),G=Xe),f=A,m=!1}function Le(A,j){A.side===st?le(e.CULL_FACE):$(e.CULL_FACE);let ne=A.side===xt;j&&(ne=!ne),be(ne),A.blending===Pn&&A.transparent===!1?Ke(zt):Ke(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),l.setFunc(A.depthFunc),l.setTest(A.depthTest),l.setMask(A.depthWrite),r.setMask(A.colorWrite);const ce=A.stencilWrite;s.setTest(ce),ce&&(s.setMask(A.stencilWriteMask),s.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),s.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),pe(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(A){h!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),h=A)}function ue(A){A!==Lo?($(e.CULL_FACE),A!==C&&(A===ma?e.cullFace(e.BACK):A===Uo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),C=A}function $e(A){A!==O&&(k&&e.lineWidth(A),O=A)}function pe(A,j,ne){A?($(e.POLYGON_OFFSET_FILL),(W!==j||Y!==ne)&&(e.polygonOffset(j,ne),W=j,Y=ne)):le(e.POLYGON_OFFSET_FILL)}function De(A){A?$(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function ot(A){A===void 0&&(A=e.TEXTURE0+q-1),ve!==A&&(e.activeTexture(A),ve=A)}function nt(A,j,ne){ne===void 0&&(ve===null?ne=e.TEXTURE0+q-1:ne=ve);let ce=Te[ne];ce===void 0&&(ce={type:void 0,texture:void 0},Te[ne]=ce),(ce.type!==A||ce.texture!==j)&&(ve!==ne&&(e.activeTexture(ne),ve=ne),e.bindTexture(A,j||z[A]),ce.type=A,ce.texture=j)}function _(){const A=Te[ve];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function c(){try{e.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function H(){try{e.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function K(){try{e.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ge(){try{e.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ee(){try{e.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function he(){try{e.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function me(){try{e.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function J(){try{e.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function oe(A){tt.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),tt.copy(A))}function Re(A){Je.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),Je.copy(A))}function _e(A,j){let ne=u.get(j);ne===void 0&&(ne=new WeakMap,u.set(j,ne));let ce=ne.get(A);ce===void 0&&(ce=e.getUniformBlockIndex(j,A.name),ne.set(A,ce))}function ae(A,j){const ce=u.get(j).get(A);p.get(j)!==ce&&(e.uniformBlockBinding(j,ce,A.__bindingPointIndex),p.set(j,ce))}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),l.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),T={},ve=null,Te={},v={},S=new WeakMap,g=[],y=null,R=!1,f=null,o=null,M=null,b=null,x=null,D=null,w=null,I=new Oe(0,0,0),G=0,m=!1,h=null,C=null,O=null,W=null,Y=null,tt.set(0,0,e.canvas.width,e.canvas.height),Je.set(0,0,e.canvas.width,e.canvas.height),r.reset(),l.reset(),s.reset()}return{buffers:{color:r,depth:l,stencil:s},enable:$,disable:le,bindFramebuffer:we,drawBuffers:Se,useProgram:Fe,setBlending:Ke,setMaterial:Le,setFlipSided:be,setCullFace:ue,setLineWidth:$e,setPolygonOffset:pe,setScissorTest:De,activeTexture:ot,bindTexture:nt,unbindTexture:_,compressedTexImage2D:c,compressedTexImage3D:U,texImage2D:me,texImage3D:J,updateUBOMapping:_e,uniformBlockBinding:ae,texStorage2D:ee,texStorage3D:he,texSubImage2D:H,texSubImage3D:K,compressedTexSubImage2D:B,compressedTexSubImage3D:ge,scissor:oe,viewport:Re,reset:Ue}}function Kd(e,n,t,i,a,r,l){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ct,T=new WeakMap;let v;const S=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(_,c){return g?new OffscreenCanvas(_,c):Jo("canvas")}function R(_,c,U){let H=1;const K=nt(_);if((K.width>U||K.height>U)&&(H=U/Math.max(K.width,K.height)),H<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const B=Math.floor(H*K.width),ge=Math.floor(H*K.height);v===void 0&&(v=y(B,ge));const ee=c?y(B,ge):v;return ee.width=B,ee.height=ge,ee.getContext("2d").drawImage(_,0,0,B,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+B+"x"+ge+")."),ee}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),_;return _}function f(_){return _.generateMipmaps}function o(_){e.generateMipmap(_)}function M(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(_,c,U,H,K=!1){if(_!==null){if(e[_]!==void 0)return e[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let B=c;if(c===e.RED&&(U===e.FLOAT&&(B=e.R32F),U===e.HALF_FLOAT&&(B=e.R16F),U===e.UNSIGNED_BYTE&&(B=e.R8)),c===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(B=e.R8UI),U===e.UNSIGNED_SHORT&&(B=e.R16UI),U===e.UNSIGNED_INT&&(B=e.R32UI),U===e.BYTE&&(B=e.R8I),U===e.SHORT&&(B=e.R16I),U===e.INT&&(B=e.R32I)),c===e.RG&&(U===e.FLOAT&&(B=e.RG32F),U===e.HALF_FLOAT&&(B=e.RG16F),U===e.UNSIGNED_BYTE&&(B=e.RG8)),c===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(B=e.RG8UI),U===e.UNSIGNED_SHORT&&(B=e.RG16UI),U===e.UNSIGNED_INT&&(B=e.RG32UI),U===e.BYTE&&(B=e.RG8I),U===e.SHORT&&(B=e.RG16I),U===e.INT&&(B=e.RG32I)),c===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(B=e.RGB8UI),U===e.UNSIGNED_SHORT&&(B=e.RGB16UI),U===e.UNSIGNED_INT&&(B=e.RGB32UI),U===e.BYTE&&(B=e.RGB8I),U===e.SHORT&&(B=e.RGB16I),U===e.INT&&(B=e.RGB32I)),c===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),U===e.UNSIGNED_INT&&(B=e.RGBA32UI),U===e.BYTE&&(B=e.RGBA8I),U===e.SHORT&&(B=e.RGBA16I),U===e.INT&&(B=e.RGBA32I)),c===e.RGB&&(U===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(B=e.R11F_G11F_B10F)),c===e.RGBA){const ge=K?mr:it.getTransfer(H);U===e.FLOAT&&(B=e.RGBA32F),U===e.HALF_FLOAT&&(B=e.RGBA16F),U===e.UNSIGNED_BYTE&&(B=ge===qe?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&n.get("EXT_color_buffer_float"),B}function x(_,c){let U;return _?c===null||c===mn||c===hn?U=e.DEPTH24_STENCIL8:c===kt?U=e.DEPTH32F_STENCIL8:c===Fn&&(U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===mn||c===hn?U=e.DEPTH_COMPONENT24:c===kt?U=e.DEPTH_COMPONENT32F:c===Fn&&(U=e.DEPTH_COMPONENT16),U}function D(_,c){return f(_)===!0||_.isFramebufferTexture&&_.minFilter!==Tt&&_.minFilter!==Zt?Math.log2(Math.max(c.width,c.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?c.mipmaps.length:1}function w(_){const c=_.target;c.removeEventListener("dispose",w),G(c),c.isVideoTexture&&T.delete(c)}function I(_){const c=_.target;c.removeEventListener("dispose",I),h(c)}function G(_){const c=i.get(_);if(c.__webglInit===void 0)return;const U=_.source,H=S.get(U);if(H){const K=H[c.__cacheKey];K.usedTimes--,K.usedTimes===0&&m(_),Object.keys(H).length===0&&S.delete(U)}i.remove(_)}function m(_){const c=i.get(_);e.deleteTexture(c.__webglTexture);const U=_.source,H=S.get(U);delete H[c.__cacheKey],l.memory.textures--}function h(_){const c=i.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),i.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(c.__webglFramebuffer[H]))for(let K=0;K<c.__webglFramebuffer[H].length;K++)e.deleteFramebuffer(c.__webglFramebuffer[H][K]);else e.deleteFramebuffer(c.__webglFramebuffer[H]);c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer[H])}else{if(Array.isArray(c.__webglFramebuffer))for(let H=0;H<c.__webglFramebuffer.length;H++)e.deleteFramebuffer(c.__webglFramebuffer[H]);else e.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&e.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let H=0;H<c.__webglColorRenderbuffer.length;H++)c.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(c.__webglColorRenderbuffer[H]);c.__webglDepthRenderbuffer&&e.deleteRenderbuffer(c.__webglDepthRenderbuffer)}const U=_.textures;for(let H=0,K=U.length;H<K;H++){const B=i.get(U[H]);B.__webglTexture&&(e.deleteTexture(B.__webglTexture),l.memory.textures--),i.remove(U[H])}i.remove(_)}let C=0;function O(){C=0}function W(){const _=C;return _>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+a.maxTextures),C+=1,_}function Y(_){const c=[];return c.push(_.wrapS),c.push(_.wrapT),c.push(_.wrapR||0),c.push(_.magFilter),c.push(_.minFilter),c.push(_.anisotropy),c.push(_.internalFormat),c.push(_.format),c.push(_.type),c.push(_.generateMipmaps),c.push(_.premultiplyAlpha),c.push(_.flipY),c.push(_.unpackAlignment),c.push(_.colorSpace),c.join()}function q(_,c){const U=i.get(_);if(_.isVideoTexture&&De(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&U.__version!==_.version){const H=_.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(U,_,c);return}}else _.isExternalTexture&&(U.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+c)}function k(_,c){const U=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&U.__version!==_.version){z(U,_,c);return}t.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+c)}function te(_,c){const U=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&U.__version!==_.version){z(U,_,c);return}t.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+c)}function V(_,c){const U=i.get(_);if(_.version>0&&U.__version!==_.version){$(U,_,c);return}t.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+c)}const ve={[fo]:e.REPEAT,[lo]:e.CLAMP_TO_EDGE,[co]:e.MIRRORED_REPEAT},Te={[Tt]:e.NEAREST,[uo]:e.NEAREST_MIPMAP_NEAREST,[xn]:e.NEAREST_MIPMAP_LINEAR,[Zt]:e.LINEAR,[$n]:e.LINEAR_MIPMAP_NEAREST,[ln]:e.LINEAR_MIPMAP_LINEAR},ye={[So]:e.NEVER,[go]:e.ALWAYS,[vo]:e.LESS,[nr]:e.LEQUAL,[_o]:e.EQUAL,[mo]:e.GEQUAL,[ho]:e.GREATER,[po]:e.NOTEQUAL};function He(_,c){if(c.type===kt&&n.has("OES_texture_float_linear")===!1&&(c.magFilter===Zt||c.magFilter===$n||c.magFilter===xn||c.magFilter===ln||c.minFilter===Zt||c.minFilter===$n||c.minFilter===xn||c.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(_,e.TEXTURE_WRAP_S,ve[c.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,ve[c.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,ve[c.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,Te[c.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,Te[c.minFilter]),c.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,ye[c.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===Tt||c.minFilter!==xn&&c.minFilter!==ln||c.type===kt&&n.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){const U=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,a.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function tt(_,c){let U=!1;_.__webglInit===void 0&&(_.__webglInit=!0,c.addEventListener("dispose",w));const H=c.source;let K=S.get(H);K===void 0&&(K={},S.set(H,K));const B=Y(c);if(B!==_.__cacheKey){K[B]===void 0&&(K[B]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,U=!0),K[B].usedTimes++;const ge=K[_.__cacheKey];ge!==void 0&&(K[_.__cacheKey].usedTimes--,ge.usedTimes===0&&m(c)),_.__cacheKey=B,_.__webglTexture=K[B].texture}return U}function Je(_,c,U){return Math.floor(Math.floor(_/U)/c)}function ze(_,c,U,H){const B=_.updateRanges;if(B.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,c.width,c.height,U,H,c.data);else{B.sort((J,oe)=>J.start-oe.start);let ge=0;for(let J=1;J<B.length;J++){const oe=B[ge],Re=B[J],_e=oe.start+oe.count,ae=Je(Re.start,c.width,4),Ue=Je(oe.start,c.width,4);Re.start<=_e+1&&ae===Ue&&Je(Re.start+Re.count-1,c.width,4)===ae?oe.count=Math.max(oe.count,Re.start+Re.count-oe.start):(++ge,B[ge]=Re)}B.length=ge+1;const ee=e.getParameter(e.UNPACK_ROW_LENGTH),he=e.getParameter(e.UNPACK_SKIP_PIXELS),me=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,c.width);for(let J=0,oe=B.length;J<oe;J++){const Re=B[J],_e=Math.floor(Re.start/4),ae=Math.ceil(Re.count/4),Ue=_e%c.width,A=Math.floor(_e/c.width),j=ae,ne=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ue),e.pixelStorei(e.UNPACK_SKIP_ROWS,A),t.texSubImage2D(e.TEXTURE_2D,0,Ue,A,j,ne,U,H,c.data)}_.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,he),e.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function z(_,c,U){let H=e.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),c.isData3DTexture&&(H=e.TEXTURE_3D);const K=tt(_,c),B=c.source;t.bindTexture(H,_.__webglTexture,e.TEXTURE0+U);const ge=i.get(B);if(B.version!==ge.__version||K===!0){t.activeTexture(e.TEXTURE0+U);const ee=it.getPrimaries(it.workingColorSpace),he=c.colorSpace===$t?null:it.getPrimaries(c.colorSpace),me=c.colorSpace===$t||ee===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let J=R(c.image,!1,a.maxTextureSize);J=ot(c,J);const oe=r.convert(c.format,c.colorSpace),Re=r.convert(c.type);let _e=b(c.internalFormat,oe,Re,c.colorSpace,c.isVideoTexture);He(H,c);let ae;const Ue=c.mipmaps,A=c.isVideoTexture!==!0,j=ge.__version===void 0||K===!0,ne=B.dataReady,ce=D(c,J);if(c.isDepthTexture)_e=x(c.format===In,c.type),j&&(A?t.texStorage2D(e.TEXTURE_2D,1,_e,J.width,J.height):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Re,null));else if(c.isDataTexture)if(Ue.length>0){A&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Ue[0].width,Ue[0].height);for(let Z=0,X=Ue.length;Z<X;Z++)ae=Ue[Z],A?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,oe,Re,ae.data):t.texImage2D(e.TEXTURE_2D,Z,_e,ae.width,ae.height,0,oe,Re,ae.data);c.generateMipmaps=!1}else A?(j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height),ne&&ze(c,J,oe,Re)):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Re,J.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){A&&j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,Ue[0].width,Ue[0].height,J.depth);for(let Z=0,X=Ue.length;Z<X;Z++)if(ae=Ue[Z],c.format!==Ut)if(oe!==null)if(A){if(ne)if(c.layerUpdates.size>0){const de=Sa(ae.width,ae.height,c.format,c.type);for(const Pe of c.layerUpdates){const Xe=ae.data.subarray(Pe*de/ae.data.BYTES_PER_ELEMENT,(Pe+1)*de/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Pe,ae.width,ae.height,1,oe,Xe)}c.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,J.depth,oe,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,_e,ae.width,ae.height,J.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?ne&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,J.depth,oe,Re,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,_e,ae.width,ae.height,J.depth,0,oe,Re,ae.data)}else{A&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Ue[0].width,Ue[0].height);for(let Z=0,X=Ue.length;Z<X;Z++)ae=Ue[Z],c.format!==Ut?oe!==null?A?ne&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,oe,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,_e,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,oe,Re,ae.data):t.texImage2D(e.TEXTURE_2D,Z,_e,ae.width,ae.height,0,oe,Re,ae.data)}else if(c.isDataArrayTexture)if(A){if(j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,J.width,J.height,J.depth),ne)if(c.layerUpdates.size>0){const Z=Sa(J.width,J.height,c.format,c.type);for(const X of c.layerUpdates){const de=J.data.subarray(X*Z/J.data.BYTES_PER_ELEMENT,(X+1)*Z/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,J.width,J.height,1,oe,Re,de)}c.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,Re,J.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,J.width,J.height,J.depth,0,oe,Re,J.data);else if(c.isData3DTexture)A?(j&&t.texStorage3D(e.TEXTURE_3D,ce,_e,J.width,J.height,J.depth),ne&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,Re,J.data)):t.texImage3D(e.TEXTURE_3D,0,_e,J.width,J.height,J.depth,0,oe,Re,J.data);else if(c.isFramebufferTexture){if(j)if(A)t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height);else{let Z=J.width,X=J.height;for(let de=0;de<ce;de++)t.texImage2D(e.TEXTURE_2D,de,_e,Z,X,0,oe,Re,null),Z>>=1,X>>=1}}else if(Ue.length>0){if(A&&j){const Z=nt(Ue[0]);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}for(let Z=0,X=Ue.length;Z<X;Z++)ae=Ue[Z],A?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,oe,Re,ae):t.texImage2D(e.TEXTURE_2D,Z,_e,oe,Re,ae);c.generateMipmaps=!1}else if(A){if(j){const Z=nt(J);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}ne&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Re,J)}else t.texImage2D(e.TEXTURE_2D,0,_e,oe,Re,J);f(c)&&o(H),ge.__version=B.version,c.onUpdate&&c.onUpdate(c)}_.__version=c.version}function $(_,c,U){if(c.image.length!==6)return;const H=tt(_,c),K=c.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+U);const B=i.get(K);if(K.version!==B.__version||H===!0){t.activeTexture(e.TEXTURE0+U);const ge=it.getPrimaries(it.workingColorSpace),ee=c.colorSpace===$t?null:it.getPrimaries(c.colorSpace),he=c.colorSpace===$t||ge===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const me=c.isCompressedTexture||c.image[0].isCompressedTexture,J=c.image[0]&&c.image[0].isDataTexture,oe=[];for(let X=0;X<6;X++)!me&&!J?oe[X]=R(c.image[X],!0,a.maxCubemapSize):oe[X]=J?c.image[X].image:c.image[X],oe[X]=ot(c,oe[X]);const Re=oe[0],_e=r.convert(c.format,c.colorSpace),ae=r.convert(c.type),Ue=b(c.internalFormat,_e,ae,c.colorSpace),A=c.isVideoTexture!==!0,j=B.__version===void 0||H===!0,ne=K.dataReady;let ce=D(c,Re);He(e.TEXTURE_CUBE_MAP,c);let Z;if(me){A&&j&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Ue,Re.width,Re.height);for(let X=0;X<6;X++){Z=oe[X].mipmaps;for(let de=0;de<Z.length;de++){const Pe=Z[de];c.format!==Ut?_e!==null?A?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,0,0,Pe.width,Pe.height,_e,Pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,Ue,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,0,0,Pe.width,Pe.height,_e,ae,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,Ue,Pe.width,Pe.height,0,_e,ae,Pe.data)}}}else{if(Z=c.mipmaps,A&&j){Z.length>0&&ce++;const X=nt(oe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Ue,X.width,X.height)}for(let X=0;X<6;X++)if(J){A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,oe[X].width,oe[X].height,_e,ae,oe[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ue,oe[X].width,oe[X].height,0,_e,ae,oe[X].data);for(let de=0;de<Z.length;de++){const Xe=Z[de].image[X].image;A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,0,0,Xe.width,Xe.height,_e,ae,Xe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,Ue,Xe.width,Xe.height,0,_e,ae,Xe.data)}}else{A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,_e,ae,oe[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ue,_e,ae,oe[X]);for(let de=0;de<Z.length;de++){const Pe=Z[de];A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,0,0,_e,ae,Pe.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,Ue,_e,ae,Pe.image[X])}}}f(c)&&o(e.TEXTURE_CUBE_MAP),B.__version=K.version,c.onUpdate&&c.onUpdate(c)}_.__version=c.version}function le(_,c,U,H,K,B){const ge=r.convert(U.format,U.colorSpace),ee=r.convert(U.type),he=b(U.internalFormat,ge,ee,U.colorSpace),me=i.get(c),J=i.get(U);if(J.__renderTarget=c,!me.__hasExternalTextures){const oe=Math.max(1,c.width>>B),Re=Math.max(1,c.height>>B);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,B,he,oe,Re,c.depth,0,ge,ee,null):t.texImage2D(K,B,he,oe,Re,0,ge,ee,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),pe(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,K,J.__webglTexture,0,$e(c)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,K,J.__webglTexture,B),t.bindFramebuffer(e.FRAMEBUFFER,null)}function we(_,c,U){if(e.bindRenderbuffer(e.RENDERBUFFER,_),c.depthBuffer){const H=c.depthTexture,K=H&&H.isDepthTexture?H.type:null,B=x(c.stencilBuffer,K),ge=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=$e(c);pe(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ee,B,c.width,c.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,B,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,B,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,_)}else{const H=c.textures;for(let K=0;K<H.length;K++){const B=H[K],ge=r.convert(B.format,B.colorSpace),ee=r.convert(B.type),he=b(B.internalFormat,ge,ee,B.colorSpace),me=$e(c);U&&pe(c)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,me,he,c.width,c.height):pe(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,he,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,he,c.width,c.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(_,c){if(c&&c.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=i.get(c.depthTexture);H.__renderTarget=c,(!H.__webglTexture||c.depthTexture.image.width!==c.width||c.depthTexture.image.height!==c.height)&&(c.depthTexture.image.width=c.width,c.depthTexture.image.height=c.height,c.depthTexture.needsUpdate=!0),q(c.depthTexture,0);const K=H.__webglTexture,B=$e(c);if(c.depthTexture.format===bi)pe(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(c.depthTexture.format===In)pe(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Fe(_){const c=i.get(_),U=_.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==_.depthTexture){const H=_.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),H){const K=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,H.removeEventListener("dispose",K)};H.addEventListener("dispose",K),c.__depthDisposeCallback=K}c.__boundDepthTexture=H}if(_.depthTexture&&!c.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");const H=_.texture.mipmaps;H&&H.length>0?Se(c.__webglFramebuffer[0],_):Se(c.__webglFramebuffer,_)}else if(U){c.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[H]),c.__webglDepthbuffer[H]===void 0)c.__webglDepthbuffer[H]=e.createRenderbuffer(),we(c.__webglDepthbuffer[H],_,!1);else{const K=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=c.__webglDepthbuffer[H];e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}else{const H=_.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=e.createRenderbuffer(),we(c.__webglDepthbuffer,_,!1);else{const K=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=c.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,B)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function lt(_,c,U){const H=i.get(_);c!==void 0&&le(H.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&Fe(_)}function E(_){const c=_.texture,U=i.get(_),H=i.get(c);_.addEventListener("dispose",I);const K=_.textures,B=_.isWebGLCubeRenderTarget===!0,ge=K.length>1;if(ge||(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=c.version,l.memory.textures++),B){U.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(c.mipmaps&&c.mipmaps.length>0){U.__webglFramebuffer[ee]=[];for(let he=0;he<c.mipmaps.length;he++)U.__webglFramebuffer[ee][he]=e.createFramebuffer()}else U.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(c.mipmaps&&c.mipmaps.length>0){U.__webglFramebuffer=[];for(let ee=0;ee<c.mipmaps.length;ee++)U.__webglFramebuffer[ee]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ge)for(let ee=0,he=K.length;ee<he;ee++){const me=i.get(K[ee]);me.__webglTexture===void 0&&(me.__webglTexture=e.createTexture(),l.memory.textures++)}if(_.samples>0&&pe(_)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ee=0;ee<K.length;ee++){const he=K[ee];U.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[ee]);const me=r.convert(he.format,he.colorSpace),J=r.convert(he.type),oe=b(he.internalFormat,me,J,he.colorSpace,_.isXRRenderTarget===!0),Re=$e(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,oe,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,U.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),we(U.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(B){t.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),He(e.TEXTURE_CUBE_MAP,c);for(let ee=0;ee<6;ee++)if(c.mipmaps&&c.mipmaps.length>0)for(let he=0;he<c.mipmaps.length;he++)le(U.__webglFramebuffer[ee][he],_,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he);else le(U.__webglFramebuffer[ee],_,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);f(c)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let ee=0,he=K.length;ee<he;ee++){const me=K[ee],J=i.get(me);let oe=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(oe=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),He(oe,me),le(U.__webglFramebuffer,_,me,e.COLOR_ATTACHMENT0+ee,oe,0),f(me)&&o(oe)}t.unbindTexture()}else{let ee=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(ee=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ee,H.__webglTexture),He(ee,c),c.mipmaps&&c.mipmaps.length>0)for(let he=0;he<c.mipmaps.length;he++)le(U.__webglFramebuffer[he],_,c,e.COLOR_ATTACHMENT0,ee,he);else le(U.__webglFramebuffer,_,c,e.COLOR_ATTACHMENT0,ee,0);f(c)&&o(ee),t.unbindTexture()}_.depthBuffer&&Fe(_)}function Ke(_){const c=_.textures;for(let U=0,H=c.length;U<H;U++){const K=c[U];if(f(K)){const B=M(_),ge=i.get(K).__webglTexture;t.bindTexture(B,ge),o(B),t.unbindTexture()}}}const Le=[],be=[];function ue(_){if(_.samples>0){if(pe(_)===!1){const c=_.textures,U=_.width,H=_.height;let K=e.COLOR_BUFFER_BIT;const B=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=i.get(_),ee=c.length>1;if(ee)for(let me=0;me<c.length;me++)t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const he=_.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<c.length;me++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);const J=i.get(c[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,U,H,0,0,U,H,K,e.NEAREST),p===!0&&(Le.length=0,be.length=0,Le.push(e.COLOR_ATTACHMENT0+me),_.depthBuffer&&_.resolveDepthBuffer===!1&&(Le.push(B),be.push(B),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<c.length;me++){t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);const J=i.get(c[me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,J,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&p){const c=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[c])}}}function $e(_){return Math.min(a.maxSamples,_.samples)}function pe(_){const c=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function De(_){const c=l.render.frame;T.get(_)!==c&&(T.set(_,c),_.update())}function ot(_,c){const U=_.colorSpace,H=_.format,K=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||U!==Vn&&U!==$t&&(it.getTransfer(U)===qe?(H!==Ut||K!==Wt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),c}function nt(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(u.width=_.naturalWidth||_.width,u.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(u.width=_.displayWidth,u.height=_.displayHeight):(u.width=_.width,u.height=_.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=lt,this.setupRenderTarget=E,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=pe}function $d(e,n){function t(i,a=$t){let r;const l=it.getTransfer(a);if(i===Wt)return e.UNSIGNED_BYTE;if(i===rr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===or)return e.UNSIGNED_SHORT_5_5_5_1;if(i===To)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ao)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ro)return e.BYTE;if(i===bo)return e.SHORT;if(i===Fn)return e.UNSIGNED_SHORT;if(i===cr)return e.INT;if(i===mn)return e.UNSIGNED_INT;if(i===kt)return e.FLOAT;if(i===Hn)return e.HALF_FLOAT;if(i===Co)return e.ALPHA;if(i===wo)return e.RGB;if(i===Ut)return e.RGBA;if(i===bi)return e.DEPTH_COMPONENT;if(i===In)return e.DEPTH_STENCIL;if(i===lr)return e.RED;if(i===fr)return e.RED_INTEGER;if(i===Po)return e.RG;if(i===dr)return e.RG_INTEGER;if(i===ur)return e.RGBA_INTEGER;if(i===Zn||i===Qn||i===Jn||i===jn)if(l===qe)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vi||i===ki||i===zi||i===Wi)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vi)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ki)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zi)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wi)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xi||i===Yi||i===qi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xi||i===Yi)return l===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qi)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ki||i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===ea||i===ta||i===na||i===ia||i===aa||i===ra||i===oa||i===sa)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ki)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$i)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zi)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qi)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ji)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ji)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===aa)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ra)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oa)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sa)return l===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===la||i===fa)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===ca)return l===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===da||i===ua||i===pa||i===ha)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Zd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qd=`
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

}`;class Jd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new sr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new yt({vertexShader:Zd,fragmentShader:Qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jd extends kr{constructor(n,t){super();const i=this;let a=null,r=1,l=null,s="local-floor",p=1,u=null,T=null,v=null,S=null,g=null,y=null;const R=typeof XRWebGLBinding<"u",f=new Jd,o={},M=t.getContextAttributes();let b=null,x=null;const D=[],w=[],I=new ct;let G=null;const m=new dn;m.viewport=new mt;const h=new dn;h.viewport=new mt;const C=[m,h],O=new zr;let W=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=D[z];return $===void 0&&($=new Kn,D[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=D[z];return $===void 0&&($=new Kn,D[z]=$),$.getGripSpace()},this.getHand=function(z){let $=D[z];return $===void 0&&($=new Kn,D[z]=$),$.getHandSpace()};function q(z){const $=w.indexOf(z.inputSource);if($===-1)return;const le=D[$];le!==void 0&&(le.update(z.inputSource,z.frame,u||l),le.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",te);for(let z=0;z<D.length;z++){const $=w[z];$!==null&&(w[z]=null,D[z].disconnect($))}W=null,Y=null,f.reset();for(const z in o)delete o[z];n.setRenderTarget(b),g=null,S=null,v=null,a=null,x=null,ze.stop(),i.isPresenting=!1,n.setPixelRatio(G),n.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(z){u=z},this.getBaseLayer=function(){return S!==null?S:g},this.getBinding=function(){return v===null&&R&&(v=new XRWebGLBinding(a,t)),v},this.getFrame=function(){return y},this.getSession=function(){return a},this.setSession=async function(z){if(a=z,a!==null){if(b=n.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",k),a.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),G=n.getPixelRatio(),n.getSize(I),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,we=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?In:bi,we=M.stencil?hn:mn);const Fe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};v=this.getBinding(),S=v.createProjectionLayer(Fe),a.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),x=new en(S.textureWidth,S.textureHeight,{format:Ut,type:Wt,depthTexture:new tr(S.textureWidth,S.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(a,t,le),a.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new en(g.framebufferWidth,g.framebufferHeight,{format:Ut,type:Wt,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(p),u=null,l=await a.requestReferenceSpace(s),ze.setContext(a),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function te(z){for(let $=0;$<z.removed.length;$++){const le=z.removed[$],we=w.indexOf(le);we>=0&&(w[we]=null,D[we].disconnect(le))}for(let $=0;$<z.added.length;$++){const le=z.added[$];let we=w.indexOf(le);if(we===-1){for(let Fe=0;Fe<D.length;Fe++)if(Fe>=w.length){w.push(le),we=Fe;break}else if(w[Fe]===null){w[Fe]=le,we=Fe;break}if(we===-1)break}const Se=D[we];Se&&Se.connect(le)}}const V=new Me,ve=new Me;function Te(z,$,le){V.setFromMatrixPosition($.matrixWorld),ve.setFromMatrixPosition(le.matrixWorld);const we=V.distanceTo(ve),Se=$.projectionMatrix.elements,Fe=le.projectionMatrix.elements,lt=Se[14]/(Se[10]-1),E=Se[14]/(Se[10]+1),Ke=(Se[9]+1)/Se[5],Le=(Se[9]-1)/Se[5],be=(Se[8]-1)/Se[0],ue=(Fe[8]+1)/Fe[0],$e=lt*be,pe=lt*ue,De=we/(-be+ue),ot=De*-be;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ot),z.translateZ(De),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Se[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const nt=lt+De,_=E+De,c=$e-ot,U=pe+(we-ot),H=Ke*E/_*nt,K=Le*E/_*nt;z.projectionMatrix.makePerspective(c,U,H,K,nt,_),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ye(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(a===null)return;let $=z.near,le=z.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(le=f.depthFar)),O.near=h.near=m.near=$,O.far=h.far=m.far=le,(W!==O.near||Y!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,Y=O.far),O.layers.mask=z.layers.mask|6,m.layers.mask=O.layers.mask&3,h.layers.mask=O.layers.mask&5;const we=z.parent,Se=O.cameras;ye(O,we);for(let Fe=0;Fe<Se.length;Fe++)ye(Se[Fe],we);Se.length===2?Te(O,m,h):O.projectionMatrix.copy(m.projectionMatrix),He(z,O,we)};function He(z,$,le){le===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(le.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Wr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(S===null&&g===null))return p},this.setFoveation=function(z){p=z,S!==null&&(S.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(z){return o[z]};let tt=null;function Je(z,$){if(T=$.getViewerPose(u||l),y=$,T!==null){const le=T.views;g!==null&&(n.setRenderTargetFramebuffer(x,g.framebuffer),n.setRenderTarget(x));let we=!1;le.length!==O.cameras.length&&(O.cameras.length=0,we=!0);for(let E=0;E<le.length;E++){const Ke=le[E];let Le=null;if(g!==null)Le=g.getViewport(Ke);else{const ue=v.getViewSubImage(S,Ke);Le=ue.viewport,E===0&&(n.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),n.setRenderTarget(x))}let be=C[E];be===void 0&&(be=new dn,be.layers.enable(E),be.viewport=new mt,C[E]=be),be.matrix.fromArray(Ke.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ke.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Le.x,Le.y,Le.width,Le.height),E===0&&(O.matrix.copy(be.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),we===!0&&O.cameras.push(be)}const Se=a.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){v=i.getBinding();const E=v.getDepthInformation(le[0]);E&&E.isValid&&E.texture&&f.init(E,a.renderState)}if(Se&&Se.includes("camera-access")&&R){n.state.unbindTexture(),v=i.getBinding();for(let E=0;E<le.length;E++){const Ke=le[E].camera;if(Ke){let Le=o[Ke];Le||(Le=new sr,o[Ke]=Le);const be=v.getCameraImage(Ke);Le.sourceTexture=be}}}}for(let le=0;le<D.length;le++){const we=w[le],Se=D[le];we!==null&&Se!==void 0&&Se.update(we,$,u||l)}tt&&tt(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),y=null}const ze=new Er;ze.setAnimationLoop(Je),this.setAnimationLoop=function(z){tt=z},this.dispose=function(){}}}const Gt=new Ci,eu=new un;function tu(e,n){function t(f,o){f.matrixAutoUpdate===!0&&f.updateMatrix(),o.value.copy(f.matrix)}function i(f,o){o.color.getRGB(f.fogColor.value,hr(e)),o.isFog?(f.fogNear.value=o.near,f.fogFar.value=o.far):o.isFogExp2&&(f.fogDensity.value=o.density)}function a(f,o,M,b,x){o.isMeshBasicMaterial||o.isMeshLambertMaterial?r(f,o):o.isMeshToonMaterial?(r(f,o),v(f,o)):o.isMeshPhongMaterial?(r(f,o),T(f,o)):o.isMeshStandardMaterial?(r(f,o),S(f,o),o.isMeshPhysicalMaterial&&g(f,o,x)):o.isMeshMatcapMaterial?(r(f,o),y(f,o)):o.isMeshDepthMaterial?r(f,o):o.isMeshDistanceMaterial?(r(f,o),R(f,o)):o.isMeshNormalMaterial?r(f,o):o.isLineBasicMaterial?(l(f,o),o.isLineDashedMaterial&&s(f,o)):o.isPointsMaterial?p(f,o,M,b):o.isSpriteMaterial?u(f,o):o.isShadowMaterial?(f.color.value.copy(o.color),f.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(f,o){f.opacity.value=o.opacity,o.color&&f.diffuse.value.copy(o.color),o.emissive&&f.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.bumpMap&&(f.bumpMap.value=o.bumpMap,t(o.bumpMap,f.bumpMapTransform),f.bumpScale.value=o.bumpScale,o.side===xt&&(f.bumpScale.value*=-1)),o.normalMap&&(f.normalMap.value=o.normalMap,t(o.normalMap,f.normalMapTransform),f.normalScale.value.copy(o.normalScale),o.side===xt&&f.normalScale.value.negate()),o.displacementMap&&(f.displacementMap.value=o.displacementMap,t(o.displacementMap,f.displacementMapTransform),f.displacementScale.value=o.displacementScale,f.displacementBias.value=o.displacementBias),o.emissiveMap&&(f.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,f.emissiveMapTransform)),o.specularMap&&(f.specularMap.value=o.specularMap,t(o.specularMap,f.specularMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest);const M=n.get(o),b=M.envMap,x=M.envMapRotation;b&&(f.envMap.value=b,Gt.copy(x),Gt.x*=-1,Gt.y*=-1,Gt.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gt.y*=-1,Gt.z*=-1),f.envMapRotation.value.setFromMatrix4(eu.makeRotationFromEuler(Gt)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=o.reflectivity,f.ior.value=o.ior,f.refractionRatio.value=o.refractionRatio),o.lightMap&&(f.lightMap.value=o.lightMap,f.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,f.lightMapTransform)),o.aoMap&&(f.aoMap.value=o.aoMap,f.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,f.aoMapTransform))}function l(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform))}function s(f,o){f.dashSize.value=o.dashSize,f.totalSize.value=o.dashSize+o.gapSize,f.scale.value=o.scale}function p(f,o,M,b){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.size.value=o.size*M,f.scale.value=b*.5,o.map&&(f.map.value=o.map,t(o.map,f.uvTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function u(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.rotation.value=o.rotation,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function T(f,o){f.specular.value.copy(o.specular),f.shininess.value=Math.max(o.shininess,1e-4)}function v(f,o){o.gradientMap&&(f.gradientMap.value=o.gradientMap)}function S(f,o){f.metalness.value=o.metalness,o.metalnessMap&&(f.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,f.metalnessMapTransform)),f.roughness.value=o.roughness,o.roughnessMap&&(f.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,f.roughnessMapTransform)),o.envMap&&(f.envMapIntensity.value=o.envMapIntensity)}function g(f,o,M){f.ior.value=o.ior,o.sheen>0&&(f.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),f.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(f.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,f.sheenColorMapTransform)),o.sheenRoughnessMap&&(f.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,f.sheenRoughnessMapTransform))),o.clearcoat>0&&(f.clearcoat.value=o.clearcoat,f.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(f.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,f.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(f.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===xt&&f.clearcoatNormalScale.value.negate())),o.dispersion>0&&(f.dispersion.value=o.dispersion),o.iridescence>0&&(f.iridescence.value=o.iridescence,f.iridescenceIOR.value=o.iridescenceIOR,f.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(f.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,f.iridescenceMapTransform)),o.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),o.transmission>0&&(f.transmission.value=o.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),o.transmissionMap&&(f.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,f.transmissionMapTransform)),f.thickness.value=o.thickness,o.thicknessMap&&(f.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=o.attenuationDistance,f.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(f.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(f.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=o.specularIntensity,f.specularColor.value.copy(o.specularColor),o.specularColorMap&&(f.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,f.specularColorMapTransform)),o.specularIntensityMap&&(f.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,o){o.matcap&&(f.matcap.value=o.matcap)}function R(f,o){const M=n.get(o).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function nu(e,n,t,i){let a={},r={},l=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function p(M,b){const x=b.program;i.uniformBlockBinding(M,x)}function u(M,b){let x=a[M.id];x===void 0&&(y(M),x=T(M),a[M.id]=x,M.addEventListener("dispose",f));const D=b.program;i.updateUBOMapping(M,D);const w=n.render.frame;r[M.id]!==w&&(S(M),r[M.id]=w)}function T(M){const b=v();M.__bindingPointIndex=b;const x=e.createBuffer(),D=M.__size,w=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,D,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,x),x}function v(){for(let M=0;M<s;M++)if(l.indexOf(M)===-1)return l.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(M){const b=a[M.id],x=M.uniforms,D=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let w=0,I=x.length;w<I;w++){const G=Array.isArray(x[w])?x[w]:[x[w]];for(let m=0,h=G.length;m<h;m++){const C=G[m];if(g(C,w,m,D)===!0){const O=C.__offset,W=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let q=0;q<W.length;q++){const k=W[q],te=R(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,O+Y,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,Y),Y+=te.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(M,b,x,D){const w=M.value,I=b+"_"+x;if(D[I]===void 0)return typeof w=="number"||typeof w=="boolean"?D[I]=w:D[I]=w.clone(),!0;{const G=D[I];if(typeof w=="number"||typeof w=="boolean"){if(G!==w)return D[I]=w,!0}else if(G.equals(w)===!1)return G.copy(w),!0}return!1}function y(M){const b=M.uniforms;let x=0;const D=16;for(let I=0,G=b.length;I<G;I++){const m=Array.isArray(b[I])?b[I]:[b[I]];for(let h=0,C=m.length;h<C;h++){const O=m[h],W=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,q=W.length;Y<q;Y++){const k=W[Y],te=R(k),V=x%D,ve=V%te.boundary,Te=V+ve;x+=ve,Te!==0&&D-Te<te.storage&&(x+=D-Te),O.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=te.storage}}}const w=x%D;return w>0&&(x+=D-w),M.__size=x,M.__cache={},this}function R(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function f(M){const b=M.target;b.removeEventListener("dispose",f);const x=l.indexOf(b.__bindingPointIndex);l.splice(x,1),e.deleteBuffer(a[b.id]),delete a[b.id],delete r[b.id]}function o(){for(const M in a)e.deleteBuffer(a[M]);l=[],a={},r={}}return{bind:p,update:u,dispose:o}}class iu{constructor(n={}){const{canvas:t=Gr(),context:i=null,depth:a=!0,stencil:r=!1,alpha:l=!1,antialias:s=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:u=!1,powerPreference:T="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:S=!1}=n;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=l;const y=new Uint32Array(4),R=new Int32Array(4);let f=null,o=null;const M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let D=!1;this._outputColorSpace=Xt;let w=0,I=0,G=null,m=-1,h=null;const C=new mt,O=new mt;let W=null;const Y=new Oe(0);let q=0,k=t.width,te=t.height,V=1,ve=null,Te=null;const ye=new mt(0,0,k,te),He=new mt(0,0,k,te);let tt=!1;const Je=new er;let ze=!1,z=!1;const $=new un,le=new Me,we=new mt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function lt(){return G===null?V:1}let E=i;function Ke(d,P){return t.getContext(d,P)}try{const d={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:p,preserveDrawingBuffer:u,powerPreference:T,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hr}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Z,!1),E===null){const P="webgl2";if(E=Ke(P,d),E===null)throw Ke(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(d){throw console.error("THREE.WebGLRenderer: "+d.message),d}let Le,be,ue,$e,pe,De,ot,nt,_,c,U,H,K,B,ge,ee,he,me,J,oe,Re,_e,ae,Ue;function A(){Le=new pf(E),Le.init(),_e=new $d(E,Le),be=new of(E,Le,n,_e),ue=new qd(E,Le),be.reversedDepthBuffer&&S&&ue.buffers.depth.setReversed(!0),$e=new _f(E),pe=new Id,De=new Kd(E,Le,ue,pe,be,_e,$e),ot=new cf(x),nt=new uf(x),_=new Ms(E),ae=new af(E,_),c=new hf(E,_,$e,ae),U=new gf(E,c,_,$e),J=new vf(E,be,De),ee=new sf(pe),H=new Dd(x,ot,nt,Le,be,ae,ee),K=new tu(x,pe),B=new Fd,ge=new kd(Le),me=new nf(x,ot,nt,ue,U,g,p),he=new Xd(x,U,be),Ue=new nu(E,$e,be,ue),oe=new rf(E,Le,$e),Re=new mf(E,Le,$e),$e.programs=H.programs,x.capabilities=be,x.extensions=Le,x.properties=pe,x.renderLists=B,x.shadowMap=he,x.state=ue,x.info=$e}A();const j=new jd(x,E);this.xr=j,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const d=Le.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){const d=Le.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(d){d!==void 0&&(V=d,this.setSize(k,te,!1))},this.getSize=function(d){return d.set(k,te)},this.setSize=function(d,P,N=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=d,te=P,t.width=Math.floor(d*V),t.height=Math.floor(P*V),N===!0&&(t.style.width=d+"px",t.style.height=P+"px"),this.setViewport(0,0,d,P)},this.getDrawingBufferSize=function(d){return d.set(k*V,te*V).floor()},this.setDrawingBufferSize=function(d,P,N){k=d,te=P,V=N,t.width=Math.floor(d*N),t.height=Math.floor(P*N),this.setViewport(0,0,d,P)},this.getCurrentViewport=function(d){return d.copy(C)},this.getViewport=function(d){return d.copy(ye)},this.setViewport=function(d,P,N,F){d.isVector4?ye.set(d.x,d.y,d.z,d.w):ye.set(d,P,N,F),ue.viewport(C.copy(ye).multiplyScalar(V).round())},this.getScissor=function(d){return d.copy(He)},this.setScissor=function(d,P,N,F){d.isVector4?He.set(d.x,d.y,d.z,d.w):He.set(d,P,N,F),ue.scissor(O.copy(He).multiplyScalar(V).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(d){ue.setScissorTest(tt=d)},this.setOpaqueSort=function(d){ve=d},this.setTransparentSort=function(d){Te=d},this.getClearColor=function(d){return d.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(d=!0,P=!0,N=!0){let F=0;if(d){let L=!1;if(G!==null){const Q=G.texture.format;L=Q===ur||Q===dr||Q===fr}if(L){const Q=G.texture.type,re=Q===Wt||Q===mn||Q===Fn||Q===hn||Q===rr||Q===or,fe=me.getClearColor(),se=me.getClearAlpha(),Ae=fe.r,Ce=fe.g,Ee=fe.b;re?(y[0]=Ae,y[1]=Ce,y[2]=Ee,y[3]=se,E.clearBufferuiv(E.COLOR,0,y)):(R[0]=Ae,R[1]=Ce,R[2]=Ee,R[3]=se,E.clearBufferiv(E.COLOR,0,R))}else F|=E.COLOR_BUFFER_BIT}P&&(F|=E.DEPTH_BUFFER_BIT),N&&(F|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),me.dispose(),B.dispose(),ge.dispose(),pe.dispose(),ot.dispose(),nt.dispose(),U.dispose(),ae.dispose(),Ue.dispose(),H.dispose(),j.dispose(),j.removeEventListener("sessionstart",At),j.removeEventListener("sessionend",Ii),Ft.stop()};function ne(d){d.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const d=$e.autoReset,P=he.enabled,N=he.autoUpdate,F=he.needsUpdate,L=he.type;A(),$e.autoReset=d,he.enabled=P,he.autoUpdate=N,he.needsUpdate=F,he.type=L}function Z(d){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function X(d){const P=d.target;P.removeEventListener("dispose",X),de(P)}function de(d){Pe(d),pe.remove(d)}function Pe(d){const P=pe.get(d).programs;P!==void 0&&(P.forEach(function(N){H.releaseProgram(N)}),d.isShaderMaterial&&H.releaseShaderCache(d))}this.renderBufferDirect=function(d,P,N,F,L,Q){P===null&&(P=Se);const re=L.isMesh&&L.matrixWorld.determinant()<0,fe=Dr(d,P,N,F,L);ue.setMaterial(F,re);let se=N.index,Ae=1;if(F.wireframe===!0){if(se=c.getWireframeAttribute(N),se===void 0)return;Ae=2}const Ce=N.drawRange,Ee=N.attributes.position;let Ne=Ce.start*Ae,ke=(Ce.start+Ce.count)*Ae;Q!==null&&(Ne=Math.max(Ne,Q.start*Ae),ke=Math.min(ke,(Q.start+Q.count)*Ae)),se!==null?(Ne=Math.max(Ne,0),ke=Math.min(ke,se.count)):Ee!=null&&(Ne=Math.max(Ne,0),ke=Math.min(ke,Ee.count));const je=ke-Ne;if(je<0||je===1/0)return;ae.setup(L,F,fe,N,se);let Ye,We=oe;if(se!==null&&(Ye=_.get(se),We=Re,We.setIndex(Ye)),L.isMesh)F.wireframe===!0?(ue.setLineWidth(F.wireframeLinewidth*lt()),We.setMode(E.LINES)):We.setMode(E.TRIANGLES);else if(L.isLine){let xe=F.linewidth;xe===void 0&&(xe=1),ue.setLineWidth(xe*lt()),L.isLineSegments?We.setMode(E.LINES):L.isLineLoop?We.setMode(E.LINE_LOOP):We.setMode(E.LINE_STRIP)}else L.isPoints?We.setMode(E.POINTS):L.isSprite&&We.setMode(E.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),We.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))We.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const xe=L._multiDrawStarts,Ze=L._multiDrawCounts,Be=L._multiDrawCount,_t=se?_.get(se).bytesPerElement:1,Yt=pe.get(F).currentProgram.getUniforms();for(let vt=0;vt<Be;vt++)Yt.setValue(E,"_gl_DrawID",vt),We.render(xe[vt]/_t,Ze[vt])}else if(L.isInstancedMesh)We.renderInstances(Ne,je,L.count);else if(N.isInstancedBufferGeometry){const xe=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Ze=Math.min(N.instanceCount,xe);We.renderInstances(Ne,je,Ze)}else We.render(Ne,je)};function Xe(d,P,N){d.transparent===!0&&d.side===st&&d.forceSinglePass===!1?(d.side=xt,d.needsUpdate=!0,Mn(d,P,N),d.side=pn,d.needsUpdate=!0,Mn(d,P,N),d.side=st):Mn(d,P,N)}this.compile=function(d,P,N=null){N===null&&(N=d),o=ge.get(N),o.init(P),b.push(o),N.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(o.pushLight(L),L.castShadow&&o.pushShadow(L))}),d!==N&&d.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(o.pushLight(L),L.castShadow&&o.pushShadow(L))}),o.setupLights();const F=new Set;return d.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const Q=L.material;if(Q)if(Array.isArray(Q))for(let re=0;re<Q.length;re++){const fe=Q[re];Xe(fe,N,L),F.add(fe)}else Xe(Q,N,L),F.add(Q)}),o=b.pop(),F},this.compileAsync=function(d,P,N=null){const F=this.compile(d,P,N);return new Promise(L=>{function Q(){if(F.forEach(function(re){pe.get(re).currentProgram.isReady()&&F.delete(re)}),F.size===0){L(d);return}setTimeout(Q,10)}Le.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ve=null;function wt(d){Ve&&Ve(d)}function At(){Ft.stop()}function Ii(){Ft.start()}const Ft=new Er;Ft.setAnimationLoop(wt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(d){Ve=d,j.setAnimationLoop(d),d===null?Ft.stop():Ft.start()},j.addEventListener("sessionstart",At),j.addEventListener("sessionend",Ii),this.render=function(d,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(P),P=j.getCamera()),d.isScene===!0&&d.onBeforeRender(x,d,P,G),o=ge.get(d,b.length),o.init(P),b.push(o),$.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Je.setFromProjectionMatrix($,Hi,P.reversedDepth),z=this.localClippingEnabled,ze=ee.init(this.clippingPlanes,z),f=B.get(d,M.length),f.init(),M.push(f),j.enabled===!0&&j.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&Yn(Q,P,-1/0,x.sortObjects)}Yn(d,P,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(ve,Te),Fe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Fe&&me.addToRenderList(f,d),this.info.render.frame++,ze===!0&&ee.beginShadows();const N=o.state.shadowsArray;he.render(N,d,P),ze===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=f.opaque,L=f.transmissive;if(o.setupLights(),P.isArrayCamera){const Q=P.cameras;if(L.length>0)for(let re=0,fe=Q.length;re<fe;re++){const se=Q[re];Fi(F,L,d,se)}Fe&&me.render(d);for(let re=0,fe=Q.length;re<fe;re++){const se=Q[re];Ni(f,d,se,se.viewport)}}else L.length>0&&Fi(F,L,d,P),Fe&&me.render(d),Ni(f,d,P);G!==null&&I===0&&(De.updateMultisampleRenderTarget(G),De.updateRenderTargetMipmap(G)),d.isScene===!0&&d.onAfterRender(x,d,P),ae.resetDefaultState(),m=-1,h=null,b.pop(),b.length>0?(o=b[b.length-1],ze===!0&&ee.setGlobalState(x.clippingPlanes,o.state.camera)):o=null,M.pop(),M.length>0?f=M[M.length-1]:f=null};function Yn(d,P,N,F){if(d.visible===!1)return;if(d.layers.test(P.layers)){if(d.isGroup)N=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(P);else if(d.isLight)o.pushLight(d),d.castShadow&&o.pushShadow(d);else if(d.isSprite){if(!d.frustumCulled||Je.intersectsSprite(d)){F&&we.setFromMatrixPosition(d.matrixWorld).applyMatrix4($);const re=U.update(d),fe=d.material;fe.visible&&f.push(d,re,fe,N,we.z,null)}}else if((d.isMesh||d.isLine||d.isPoints)&&(!d.frustumCulled||Je.intersectsObject(d))){const re=U.update(d),fe=d.material;if(F&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),we.copy(d.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),we.copy(re.boundingSphere.center)),we.applyMatrix4(d.matrixWorld).applyMatrix4($)),Array.isArray(fe)){const se=re.groups;for(let Ae=0,Ce=se.length;Ae<Ce;Ae++){const Ee=se[Ae],Ne=fe[Ee.materialIndex];Ne&&Ne.visible&&f.push(d,re,Ne,N,we.z,Ee)}}else fe.visible&&f.push(d,re,fe,N,we.z,null)}}const Q=d.children;for(let re=0,fe=Q.length;re<fe;re++)Yn(Q[re],P,N,F)}function Ni(d,P,N,F){const L=d.opaque,Q=d.transmissive,re=d.transparent;o.setupLightsView(N),ze===!0&&ee.setGlobalState(x.clippingPlanes,N),F&&ue.viewport(C.copy(F)),L.length>0&&En(L,P,N),Q.length>0&&En(Q,P,N),re.length>0&&En(re,P,N),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Fi(d,P,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[F.id]===void 0&&(o.state.transmissionRenderTarget[F.id]=new en(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Hn:Wt,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const Q=o.state.transmissionRenderTarget[F.id],re=F.viewport||C;Q.setSize(re.z*x.transmissionResolutionScale,re.w*x.transmissionResolutionScale);const fe=x.getRenderTarget(),se=x.getActiveCubeFace(),Ae=x.getActiveMipmapLevel();x.setRenderTarget(Q),x.getClearColor(Y),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Fe&&me.render(N);const Ce=x.toneMapping;x.toneMapping=Nt;const Ee=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),o.setupLightsView(F),ze===!0&&ee.setGlobalState(x.clippingPlanes,F),En(d,N,F),De.updateMultisampleRenderTarget(Q),De.updateRenderTargetMipmap(Q),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ke=0,je=P.length;ke<je;ke++){const Ye=P[ke],We=Ye.object,xe=Ye.geometry,Ze=Ye.material,Be=Ye.group;if(Ze.side===st&&We.layers.test(F.layers)){const _t=Ze.side;Ze.side=xt,Ze.needsUpdate=!0,Oi(We,N,F,xe,Ze,Be),Ze.side=_t,Ze.needsUpdate=!0,Ne=!0}}Ne===!0&&(De.updateMultisampleRenderTarget(Q),De.updateRenderTargetMipmap(Q))}x.setRenderTarget(fe,se,Ae),x.setClearColor(Y,q),Ee!==void 0&&(F.viewport=Ee),x.toneMapping=Ce}function En(d,P,N){const F=P.isScene===!0?P.overrideMaterial:null;for(let L=0,Q=d.length;L<Q;L++){const re=d[L],fe=re.object,se=re.geometry,Ae=re.group;let Ce=re.material;Ce.allowOverride===!0&&F!==null&&(Ce=F),fe.layers.test(N.layers)&&Oi(fe,P,N,se,Ce,Ae)}}function Oi(d,P,N,F,L,Q){d.onBeforeRender(x,P,N,F,L,Q),d.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),L.onBeforeRender(x,P,N,F,d,Q),L.transparent===!0&&L.side===st&&L.forceSinglePass===!1?(L.side=xt,L.needsUpdate=!0,x.renderBufferDirect(N,P,F,L,d,Q),L.side=pn,L.needsUpdate=!0,x.renderBufferDirect(N,P,F,L,d,Q),L.side=st):x.renderBufferDirect(N,P,F,L,d,Q),d.onAfterRender(x,P,N,F,L,Q)}function Mn(d,P,N){P.isScene!==!0&&(P=Se);const F=pe.get(d),L=o.state.lights,Q=o.state.shadowsArray,re=L.state.version,fe=H.getParameters(d,L.state,Q,P,N),se=H.getProgramCacheKey(fe);let Ae=F.programs;F.environment=d.isMeshStandardMaterial?P.environment:null,F.fog=P.fog,F.envMap=(d.isMeshStandardMaterial?nt:ot).get(d.envMap||F.environment),F.envMapRotation=F.environment!==null&&d.envMap===null?P.environmentRotation:d.envMapRotation,Ae===void 0&&(d.addEventListener("dispose",X),Ae=new Map,F.programs=Ae);let Ce=Ae.get(se);if(Ce!==void 0){if(F.currentProgram===Ce&&F.lightsStateVersion===re)return Gi(d,fe),Ce}else fe.uniforms=H.getUniforms(d),d.onBeforeCompile(fe,x),Ce=H.acquireProgram(fe,se),Ae.set(se,Ce),F.uniforms=fe.uniforms;const Ee=F.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(Ee.clippingPlanes=ee.uniform),Gi(d,fe),F.needsLights=Nr(d),F.lightsStateVersion=re,F.needsLights&&(Ee.ambientLightColor.value=L.state.ambient,Ee.lightProbe.value=L.state.probe,Ee.directionalLights.value=L.state.directional,Ee.directionalLightShadows.value=L.state.directionalShadow,Ee.spotLights.value=L.state.spot,Ee.spotLightShadows.value=L.state.spotShadow,Ee.rectAreaLights.value=L.state.rectArea,Ee.ltc_1.value=L.state.rectAreaLTC1,Ee.ltc_2.value=L.state.rectAreaLTC2,Ee.pointLights.value=L.state.point,Ee.pointLightShadows.value=L.state.pointShadow,Ee.hemisphereLights.value=L.state.hemi,Ee.directionalShadowMap.value=L.state.directionalShadowMap,Ee.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Ee.spotShadowMap.value=L.state.spotShadowMap,Ee.spotLightMatrix.value=L.state.spotLightMatrix,Ee.spotLightMap.value=L.state.spotLightMap,Ee.pointShadowMap.value=L.state.pointShadowMap,Ee.pointShadowMatrix.value=L.state.pointShadowMatrix),F.currentProgram=Ce,F.uniformsList=null,Ce}function Bi(d){if(d.uniformsList===null){const P=d.currentProgram.getUniforms();d.uniformsList=Ln.seqWithValue(P.seq,d.uniforms)}return d.uniformsList}function Gi(d,P){const N=pe.get(d);N.outputColorSpace=P.outputColorSpace,N.batching=P.batching,N.batchingColor=P.batchingColor,N.instancing=P.instancing,N.instancingColor=P.instancingColor,N.instancingMorph=P.instancingMorph,N.skinning=P.skinning,N.morphTargets=P.morphTargets,N.morphNormals=P.morphNormals,N.morphColors=P.morphColors,N.morphTargetsCount=P.morphTargetsCount,N.numClippingPlanes=P.numClippingPlanes,N.numIntersection=P.numClipIntersection,N.vertexAlphas=P.vertexAlphas,N.vertexTangents=P.vertexTangents,N.toneMapping=P.toneMapping}function Dr(d,P,N,F,L){P.isScene!==!0&&(P=Se),De.resetTextureUnits();const Q=P.fog,re=F.isMeshStandardMaterial?P.environment:null,fe=G===null?x.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Vn,se=(F.isMeshStandardMaterial?nt:ot).get(F.envMap||re),Ae=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ce=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!N.morphAttributes.position,Ne=!!N.morphAttributes.normal,ke=!!N.morphAttributes.color;let je=Nt;F.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(je=x.toneMapping);const Ye=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,We=Ye!==void 0?Ye.length:0,xe=pe.get(F),Ze=o.state.lights;if(ze===!0&&(z===!0||d!==h)){const dt=d===h&&F.id===m;ee.setState(F,d,dt)}let Be=!1;F.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Ze.state.version||xe.outputColorSpace!==fe||L.isBatchedMesh&&xe.batching===!1||!L.isBatchedMesh&&xe.batching===!0||L.isBatchedMesh&&xe.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&xe.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&xe.instancing===!1||!L.isInstancedMesh&&xe.instancing===!0||L.isSkinnedMesh&&xe.skinning===!1||!L.isSkinnedMesh&&xe.skinning===!0||L.isInstancedMesh&&xe.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&xe.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&xe.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&xe.instancingMorph===!1&&L.morphTexture!==null||xe.envMap!==se||F.fog===!0&&xe.fog!==Q||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ee.numPlanes||xe.numIntersection!==ee.numIntersection)||xe.vertexAlphas!==Ae||xe.vertexTangents!==Ce||xe.morphTargets!==Ee||xe.morphNormals!==Ne||xe.morphColors!==ke||xe.toneMapping!==je||xe.morphTargetsCount!==We)&&(Be=!0):(Be=!0,xe.__version=F.version);let _t=xe.currentProgram;Be===!0&&(_t=Mn(F,P,L));let Yt=!1,vt=!1,an=!1;const Qe=_t.getUniforms(),St=xe.uniforms;if(ue.useProgram(_t.program)&&(Yt=!0,vt=!0,an=!0),F.id!==m&&(m=F.id,vt=!0),Yt||h!==d){ue.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),Qe.setValue(E,"projectionMatrix",d.projectionMatrix),Qe.setValue(E,"viewMatrix",d.matrixWorldInverse);const pt=Qe.map.cameraPosition;pt!==void 0&&pt.setValue(E,le.setFromMatrixPosition(d.matrixWorld)),be.logarithmicDepthBuffer&&Qe.setValue(E,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Qe.setValue(E,"isOrthographic",d.isOrthographicCamera===!0),h!==d&&(h=d,vt=!0,an=!0)}if(L.isSkinnedMesh){Qe.setOptional(E,L,"bindMatrix"),Qe.setOptional(E,L,"bindMatrixInverse");const dt=L.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),Qe.setValue(E,"boneTexture",dt.boneTexture,De))}L.isBatchedMesh&&(Qe.setOptional(E,L,"batchingTexture"),Qe.setValue(E,"batchingTexture",L._matricesTexture,De),Qe.setOptional(E,L,"batchingIdTexture"),Qe.setValue(E,"batchingIdTexture",L._indirectTexture,De),Qe.setOptional(E,L,"batchingColorTexture"),L._colorsTexture!==null&&Qe.setValue(E,"batchingColorTexture",L._colorsTexture,De));const Et=N.morphAttributes;if((Et.position!==void 0||Et.normal!==void 0||Et.color!==void 0)&&J.update(L,N,_t),(vt||xe.receiveShadow!==L.receiveShadow)&&(xe.receiveShadow=L.receiveShadow,Qe.setValue(E,"receiveShadow",L.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(St.envMap.value=se,St.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&P.environment!==null&&(St.envMapIntensity.value=P.environmentIntensity),vt&&(Qe.setValue(E,"toneMappingExposure",x.toneMappingExposure),xe.needsLights&&Ir(St,an),Q&&F.fog===!0&&K.refreshFogUniforms(St,Q),K.refreshMaterialUniforms(St,F,V,te,o.state.transmissionRenderTarget[d.id]),Ln.upload(E,Bi(xe),St,De)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ln.upload(E,Bi(xe),St,De),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Qe.setValue(E,"center",L.center),Qe.setValue(E,"modelViewMatrix",L.modelViewMatrix),Qe.setValue(E,"normalMatrix",L.normalMatrix),Qe.setValue(E,"modelMatrix",L.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const dt=F.uniformsGroups;for(let pt=0,qn=dt.length;pt<qn;pt++){const Ot=dt[pt];Ue.update(Ot,_t),Ue.bind(Ot,_t)}}return _t}function Ir(d,P){d.ambientLightColor.needsUpdate=P,d.lightProbe.needsUpdate=P,d.directionalLights.needsUpdate=P,d.directionalLightShadows.needsUpdate=P,d.pointLights.needsUpdate=P,d.pointLightShadows.needsUpdate=P,d.spotLights.needsUpdate=P,d.spotLightShadows.needsUpdate=P,d.rectAreaLights.needsUpdate=P,d.hemisphereLights.needsUpdate=P}function Nr(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(d,P,N){const F=pe.get(d);F.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),pe.get(d.texture).__webglTexture=P,pe.get(d.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:N,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,P){const N=pe.get(d);N.__webglFramebuffer=P,N.__useDefaultFramebuffer=P===void 0};const Fr=E.createFramebuffer();this.setRenderTarget=function(d,P=0,N=0){G=d,w=P,I=N;let F=!0,L=null,Q=!1,re=!1;if(d){const se=pe.get(d);if(se.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(E.FRAMEBUFFER,null),F=!1;else if(se.__webglFramebuffer===void 0)De.setupRenderTarget(d);else if(se.__hasExternalTextures)De.rebindTextures(d,pe.get(d.texture).__webglTexture,pe.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){const Ee=d.depthTexture;if(se.__boundDepthTexture!==Ee){if(Ee!==null&&pe.has(Ee)&&(d.width!==Ee.image.width||d.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(d)}}const Ae=d.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(re=!0);const Ce=pe.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(Ce[P])?L=Ce[P][N]:L=Ce[P],Q=!0):d.samples>0&&De.useMultisampledRTT(d)===!1?L=pe.get(d).__webglMultisampledFramebuffer:Array.isArray(Ce)?L=Ce[N]:L=Ce,C.copy(d.viewport),O.copy(d.scissor),W=d.scissorTest}else C.copy(ye).multiplyScalar(V).floor(),O.copy(He).multiplyScalar(V).floor(),W=tt;if(N!==0&&(L=Fr),ue.bindFramebuffer(E.FRAMEBUFFER,L)&&F&&ue.drawBuffers(d,L),ue.viewport(C),ue.scissor(O),ue.setScissorTest(W),Q){const se=pe.get(d.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+P,se.__webglTexture,N)}else if(re){const se=P;for(let Ae=0;Ae<d.textures.length;Ae++){const Ce=pe.get(d.textures[Ae]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ae,Ce.__webglTexture,N,se)}}else if(d!==null&&N!==0){const se=pe.get(d.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,se.__webglTexture,N)}m=-1},this.readRenderTargetPixels=function(d,P,N,F,L,Q,re,fe=0){if(!(d&&d.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=pe.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&re!==void 0&&(se=se[re]),se){ue.bindFramebuffer(E.FRAMEBUFFER,se);try{const Ae=d.textures[fe],Ce=Ae.format,Ee=Ae.type;if(!be.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=d.width-F&&N>=0&&N<=d.height-L&&(d.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+fe),E.readPixels(P,N,F,L,_e.convert(Ce),_e.convert(Ee),Q))}finally{const Ae=G!==null?pe.get(G).__webglFramebuffer:null;ue.bindFramebuffer(E.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(d,P,N,F,L,Q,re,fe=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=pe.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&re!==void 0&&(se=se[re]),se)if(P>=0&&P<=d.width-F&&N>=0&&N<=d.height-L){ue.bindFramebuffer(E.FRAMEBUFFER,se);const Ae=d.textures[fe],Ce=Ae.format,Ee=Ae.type;if(!be.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ne),E.bufferData(E.PIXEL_PACK_BUFFER,Q.byteLength,E.STREAM_READ),d.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+fe),E.readPixels(P,N,F,L,_e.convert(Ce),_e.convert(Ee),0);const ke=G!==null?pe.get(G).__webglFramebuffer:null;ue.bindFramebuffer(E.FRAMEBUFFER,ke);const je=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Vr(E,je,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ne),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Q),E.deleteBuffer(Ne),E.deleteSync(je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,P=null,N=0){const F=Math.pow(2,-N),L=Math.floor(d.image.width*F),Q=Math.floor(d.image.height*F),re=P!==null?P.x:0,fe=P!==null?P.y:0;De.setTexture2D(d,0),E.copyTexSubImage2D(E.TEXTURE_2D,N,0,0,re,fe,L,Q),ue.unbindTexture()};const Or=E.createFramebuffer(),Br=E.createFramebuffer();this.copyTextureToTexture=function(d,P,N=null,F=null,L=0,Q=null){Q===null&&(L!==0?(fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=L,L=0):Q=0);let re,fe,se,Ae,Ce,Ee,Ne,ke,je;const Ye=d.isCompressedTexture?d.mipmaps[Q]:d.image;if(N!==null)re=N.max.x-N.min.x,fe=N.max.y-N.min.y,se=N.isBox3?N.max.z-N.min.z:1,Ae=N.min.x,Ce=N.min.y,Ee=N.isBox3?N.min.z:0;else{const Et=Math.pow(2,-L);re=Math.floor(Ye.width*Et),fe=Math.floor(Ye.height*Et),d.isDataArrayTexture?se=Ye.depth:d.isData3DTexture?se=Math.floor(Ye.depth*Et):se=1,Ae=0,Ce=0,Ee=0}F!==null?(Ne=F.x,ke=F.y,je=F.z):(Ne=0,ke=0,je=0);const We=_e.convert(P.format),xe=_e.convert(P.type);let Ze;P.isData3DTexture?(De.setTexture3D(P,0),Ze=E.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(De.setTexture2DArray(P,0),Ze=E.TEXTURE_2D_ARRAY):(De.setTexture2D(P,0),Ze=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,P.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,P.unpackAlignment);const Be=E.getParameter(E.UNPACK_ROW_LENGTH),_t=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Yt=E.getParameter(E.UNPACK_SKIP_PIXELS),vt=E.getParameter(E.UNPACK_SKIP_ROWS),an=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ye.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ye.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ae),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ce),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ee);const Qe=d.isDataArrayTexture||d.isData3DTexture,St=P.isDataArrayTexture||P.isData3DTexture;if(d.isDepthTexture){const Et=pe.get(d),dt=pe.get(P),pt=pe.get(Et.__renderTarget),qn=pe.get(dt.__renderTarget);ue.bindFramebuffer(E.READ_FRAMEBUFFER,pt.__webglFramebuffer),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Ot=0;Ot<se;Ot++)Qe&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(d).__webglTexture,L,Ee+Ot),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(P).__webglTexture,Q,je+Ot)),E.blitFramebuffer(Ae,Ce,re,fe,Ne,ke,re,fe,E.DEPTH_BUFFER_BIT,E.NEAREST);ue.bindFramebuffer(E.READ_FRAMEBUFFER,null),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(L!==0||d.isRenderTargetTexture||pe.has(d)){const Et=pe.get(d),dt=pe.get(P);ue.bindFramebuffer(E.READ_FRAMEBUFFER,Or),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,Br);for(let pt=0;pt<se;pt++)Qe?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Et.__webglTexture,L,Ee+pt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Et.__webglTexture,L),St?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,dt.__webglTexture,Q,je+pt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,dt.__webglTexture,Q),L!==0?E.blitFramebuffer(Ae,Ce,re,fe,Ne,ke,re,fe,E.COLOR_BUFFER_BIT,E.NEAREST):St?E.copyTexSubImage3D(Ze,Q,Ne,ke,je+pt,Ae,Ce,re,fe):E.copyTexSubImage2D(Ze,Q,Ne,ke,Ae,Ce,re,fe);ue.bindFramebuffer(E.READ_FRAMEBUFFER,null),ue.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else St?d.isDataTexture||d.isData3DTexture?E.texSubImage3D(Ze,Q,Ne,ke,je,re,fe,se,We,xe,Ye.data):P.isCompressedArrayTexture?E.compressedTexSubImage3D(Ze,Q,Ne,ke,je,re,fe,se,We,Ye.data):E.texSubImage3D(Ze,Q,Ne,ke,je,re,fe,se,We,xe,Ye):d.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Q,Ne,ke,re,fe,We,xe,Ye.data):d.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Q,Ne,ke,Ye.width,Ye.height,We,Ye.data):E.texSubImage2D(E.TEXTURE_2D,Q,Ne,ke,re,fe,We,xe,Ye);E.pixelStorei(E.UNPACK_ROW_LENGTH,Be),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,_t),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Yt),E.pixelStorei(E.UNPACK_SKIP_ROWS,vt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,an),Q===0&&P.generateMipmaps&&E.generateMipmap(Ze),ue.unbindTexture()},this.initRenderTarget=function(d){pe.get(d).__webglFramebuffer===void 0&&De.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?De.setTextureCube(d,0):d.isData3DTexture?De.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?De.setTexture2DArray(d,0):De.setTexture2D(d,0),ue.unbindTexture()},this.resetState=function(){w=0,I=0,G=null,ue.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(n),t.unpackColorSpace=it._getUnpackColorSpace()}}const Un=30,yn=4,gt=16,Kt=Un+1+yn*2,Ya=.2,au={blue:[1336063,6157311],gold:[16741141,16770902]};class ru{constructor(n,t){this.ballRadius=t,this.positions=new Ct(new Float32Array(Kt*gt*3),3),this.normals=new Ct(new Float32Array(Kt*gt*3),3);const i=new Ct(new Float32Array(Kt*gt),1);for(const p of[this.positions,this.normals])p.setUsage(wi);const a=new gn;a.setAttribute("position",this.positions),a.setAttribute("normal",this.normals),a.setAttribute("progression",i);const r=[];for(let p=0;p<Kt;p++)for(let u=0;u<gt;u++){const T=p*gt+u,v=p*gt+(u+1)%gt;i.setX(T,Jt.clamp((p-yn)/Un,0,1)),p<Kt-1&&r.push(T,v,T+gt,v,v+gt,T+gt)}a.setIndex(r);const l=new yt({transparent:!0,depthWrite:!1,uniforms:{shade:{value:new Oe},light:{value:new Oe},fade:{value:1},halo:{value:0}},vertexShader:`
    attribute float progression;
    uniform float halo;
    varying float trailProgress;
    varying vec3 trailNormal,eyePosition;
    void main(){
     trailProgress=progression;
     trailNormal=normalize(normalMatrix*normal);
     vec4 pos=modelViewMatrix*vec4(position+normal*halo*.065,1.0);
     eyePosition=-pos.xyz;
     gl_Position=projectionMatrix*pos;
    }
   `,fragmentShader:`
    uniform vec3 shade,light;
    uniform float fade,halo;
    varying float trailProgress;
    varying vec3 trailNormal,eyePosition;
    void main(){
     float facing=max(0.0,dot(normalize(trailNormal),normalize(eyePosition)));
     float softEdge=smoothstep(.025,.58,facing);
     float freshness=mix(.64,1.0,pow(trailProgress,.68));
     float core=smoothstep(.80,.99,facing);
     vec3 color=mix(mix(shade,light,.18+softEdge*.61),vec3(.91,1.0,.97),core*.60);
     float glow=smoothstep(.0,.84,facing);
     if(halo>0.0)color=mix(shade,light,.53);
     float alpha=mix(.88*softEdge,.31*glow,halo)*freshness*fade;
     gl_FragColor=vec4(color,alpha);
     #include <colorspace_fragment>
    }
   `});this.trail=new et(a,l);const s=l.clone();Object.assign(s.uniforms,l.uniforms,{halo:{value:1}}),s.blending=gi,this.halo=new et(a,s),this.halo.frustumCulled=!1,this.halo.visible=!1,this.halo.renderOrder=this.trail.renderOrder+1,this.trail.frustumCulled=!1,this.trail.visible=!1,n.add(this.trail,this.halo),this.from=new Me,this.to=new Me,this.direction=new Me,this.lateral=new Me,this.binormal=new Me,this.normal=new Me,this.row=new Me,this.trailColor=null,this.shot=null,this.fade=0}update({ball:n,flight:t,clock:i},a){var v;t||(this.shot=null),t!=null&&t.comet&&this.shot!==t&&(this.shot=t,this.fade=Ya);const r=this.shot;if(!r){this.trail.visible=this.halo.visible=!1;return}this.from.copy(r.origin),this.to.copy(r.end??n);const l=this.from.distanceTo(this.to);if(r.end&&(this.fade=Math.max(0,this.fade-a)),this.trail.visible=this.halo.visible=l>.025&&this.fade>0,!this.trail.visible)return;const{uniforms:s}=this.trail.material;s.fade.value=this.fade/Ya;const p=r.special?"blue":"gold";if(this.trailColor!==p){this.trailColor=p;const[S,g]=au[p];s.shade.value.setHex(S),s.light.value.setHex(g)}const u=Math.max(0,(((v=r.end)==null?void 0:v.time)??i)-r.started),T=.5*r.gravity*u*u;for(let S=0;S<Kt;S++){const g=(S-yn)/Un,y=Jt.clamp(g,0,1),R=Jt.clamp((g-y)*Un/yn,-1,1)*Math.PI/2;this.row.copy(this.from).lerp(this.to,y),this.row.y+=T*y*(1-y),this.direction.subVectors(this.to,this.from),this.direction.y+=T*(1-2*y),this.direction.normalize(),this.lateral.set(-this.direction.z,0,this.direction.x),this.lateral.lengthSq()<1e-5&&this.lateral.set(1,0,0),this.lateral.normalize(),this.binormal.crossVectors(this.direction,this.lateral).normalize();for(let f=0;f<gt;f++){const o=2*Math.PI*f/gt;this.normal.copy(this.lateral).multiplyScalar(Math.cos(o)).addScaledVector(this.binormal,Math.sin(o)).multiplyScalar(Math.cos(R)).addScaledVector(this.direction,Math.sin(R));const M=S*gt+f;this.positions.setXYZ(M,this.row.x+this.normal.x*this.ballRadius,this.row.y+this.normal.y*this.ballRadius,this.row.z+this.normal.z*this.ballRadius),this.normals.setXYZ(M,this.normal.x,this.normal.y,this.normal.z)}}this.positions.needsUpdate=!0,this.normals.needsUpdate=!0}}const Lt=23,Ai=3,si=14,ci=(Lt+1)*2*Ai,ou={gold:[16751656,16768084,16775360],blue:[2193151,4712703,14220287],violet:[9323755,13732607,16047615]};class su{constructor(n){const t=ci+si*4;this.positions=new Ct(new Float32Array(t*3),3),this.charge=new Ct(new Float32Array(t),1);const i=new Ct(new Float32Array(t*2),2);for(const s of[this.positions,this.charge])s.setUsage(wi);const a=[];for(let s=0;s<Ai;s++)for(let p=0;p<=Lt;p++){const u=(s*(Lt+1)+p)*2;i.setXY(u,0,p/Lt),i.setXY(u+1,1,p/Lt),p<Lt&&a.push(u,u+1,u+2,u+1,u+3,u+2)}for(let s=0;s<si;s++){const p=ci+s*4;i.setXY(p,0,0),i.setXY(p+1,1,0),i.setXY(p+2,0,1),i.setXY(p+3,1,1),a.push(p,p+1,p+2,p+1,p+3,p+2)}const r=new gn;r.setAttribute("position",this.positions),r.setAttribute("charge",this.charge),r.setAttribute("uv",i),r.setIndex(a);const l=new yt({transparent:!0,depthWrite:!1,side:st,forceSinglePass:!0,uniforms:{shade:{value:new Oe},color:{value:new Oe},highlight:{value:new Oe},intensity:{value:1}},vertexShader:`
    attribute float charge;
    varying vec2 stripe;
    varying float energy;
    void main(){
     stripe=uv;
     energy=charge;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
   `,fragmentShader:`
    uniform vec3 shade,color,highlight;
    uniform float intensity;
    varying vec2 stripe;
    varying float energy;
    void main(){
     float edge=abs(stripe.x*2.0-1.0);
     float glow=1.0-smoothstep(.10,1.0,edge);
     float core=1.0-smoothstep(.13,.44,edge);
     vec3 tint=mix(mix(shade,color,glow),highlight,core*.86);
     float ends=smoothstep(0.0,.12,stripe.y)*(1.0-smoothstep(.82,1.0,stripe.y));
     float alpha=(.42*glow+.56*core)*ends*energy*intensity;
     gl_FragColor=vec4(tint,alpha);
     #include <colorspace_fragment>
    }
   `});this.mesh=new et(r,l),this.mesh.visible=!1,this.mesh.frustumCulled=!1,n.add(this.mesh),this.eye=new Me,this.tangent=new Me,this.side=new Me,this.palette=null}pair(n,t,i,a,r){const{positions:l,charge:s,side:p}=this;l.setXYZ(n,t-p.x,i-p.y,a-p.z),l.setXYZ(n+1,t+p.x,i+p.y,a+p.z),s.setX(n,r),s.setX(n+1,r)}update(n,t,i,a,r=1){if(this.mesh.visible=!!i,!i)return;const{uniforms:l}=this.mesh.material;if(this.palette!==i){const[u,T,v]=ou[i];l.shade.value.setHex(u),l.color.value.setHex(T),l.highlight.value.setHex(v),this.palette=i}const s=n.scale.x,p=i==="blue";this.mesh.scale.setScalar(s),this.mesh.position.copy(n.position),this.eye.subVectors(t.position,n.position).normalize();for(let u=0;u<Ai;u++)for(let T=0;T<=Lt;T++){const v=T/Lt,S=a*(u%2?5:-6)+u*2.2+v*(u?4.1:5.6),g=.77+u*.095+.12*Math.sin(v*5+u),y=u?.42+u*.15+1.49*v:.17+.57*v+.1*Math.sin(S*2),R=.62+.38*(.5+.5*Math.sin(v*17-a*11+u))**2,f=(p?.115:.091)*(.59+.41*R);this.tangent.set(-Math.sin(S),u?.41:.18,Math.cos(S)),this.side.crossVectors(this.eye,this.tangent).normalize().multiplyScalar(f),this.pair((u*(Lt+1)+T)*2,Math.cos(S)*g,y,Math.sin(S)*g,R)}for(let u=0;u<si;u++){const T=(a*(p?1.75:1.45)+u*.618)%1,v=u*2.399+a*1.55,S=.73+T*.49,g=Math.cos(v)*S,y=Math.sin(v)*S,R=.16+T*(1.55+u%3*.21),f=Math.sin(T*Math.PI),o=ci+u*4;this.side.set(this.eye.z,0,-this.eye.x).normalize().multiplyScalar(.038+.013*(u%3)),this.pair(o,g,R,y,f),this.side.multiplyScalar(.62),this.pair(o+2,g+Math.cos(v)*.045,R+.16+.03*(u%3),y+Math.sin(v)*.045,f)}l.intensity.value=r,this.positions.needsUpdate=!0,this.charge.needsUpdate=!0}}const on=new Me;function Mt(e,n,t,i,a,r){const l=2*Math.PI*a/4,s=Math.max(r-2*a,0),p=Math.PI/4;on.copy(n),on[i]=0,on.normalize();const u=.5*l/(l+s),T=1-on.angleTo(e)/p;return Math.sign(on[t])===1?T*u:s/(l+s)+u+u*(1-T)}class Ui extends zn{constructor(n=1,t=1,i=1,a=2,r=.1){const l=a*2+1;if(r=Math.min(n/2,t/2,i/2,r),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:a,radius:r},l===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const p=new Me,u=new Me,T=new Me(n,t,i).divideScalar(2).subScalar(r),v=this.attributes.position.array,S=this.attributes.normal.array,g=this.attributes.uv.array,y=v.length/6,R=new Me,f=.5/l;for(let o=0,M=0;o<v.length;o+=3,M+=2)switch(p.fromArray(v,o),u.copy(p),u.x-=Math.sign(u.x)*f,u.y-=Math.sign(u.y)*f,u.z-=Math.sign(u.z)*f,u.normalize(),v[o+0]=T.x*Math.sign(p.x)+u.x*r,v[o+1]=T.y*Math.sign(p.y)+u.y*r,v[o+2]=T.z*Math.sign(p.z)+u.z*r,S[o+0]=u.x,S[o+1]=u.y,S[o+2]=u.z,Math.floor(o/y)){case 0:R.set(1,0,0),g[M+0]=Mt(R,u,"z","y",r,i),g[M+1]=1-Mt(R,u,"y","z",r,t);break;case 1:R.set(-1,0,0),g[M+0]=1-Mt(R,u,"z","y",r,i),g[M+1]=1-Mt(R,u,"y","z",r,t);break;case 2:R.set(0,1,0),g[M+0]=1-Mt(R,u,"x","z",r,n),g[M+1]=Mt(R,u,"z","x",r,i);break;case 3:R.set(0,-1,0),g[M+0]=1-Mt(R,u,"x","z",r,n),g[M+1]=1-Mt(R,u,"z","x",r,i);break;case 4:R.set(0,0,1),g[M+0]=1-Mt(R,u,"x","y",r,n),g[M+1]=1-Mt(R,u,"y","x",r,t);break;case 5:R.set(0,0,-1),g[M+0]=Mt(R,u,"x","y",r,n),g[M+1]=1-Mt(R,u,"y","x",r,t);break}}static fromJSON(n){return new Ui(n.width,n.height,n.depth,n.segments,n.radius)}}const qa=new vr(1,20,13),cu=new Ui(1,1,1,1,.21),Ka=.79,lu=new gr([[0,-1],[.68,-1],[.84,-.97],[.95,-.86],[1,-.68],[1,.63],[.97,.79],[.87,.94],[.72,1],[0,1]].map(([e,n])=>new ct(e,n)),24),yi=new gr([[0,-1],[.59,-1],[.78,-.96],[.9,-.84],[.95,-.65],[1,.47],[.99,.67],[.91,.85],[.77,.96],[.61,1],[0,1]].map(([e,n])=>new ct(e,n)),32).rotateY(-Math.PI/2),$a=yi.attributes.uv;for(let e=0;e<$a.count;e++)$a.setY(e,(yi.attributes.position.getY(e)+1)*.5);const On=new rs(new Uint8Array([54,144,250]),3,1,lr);On.minFilter=On.magFilter=Tt;On.needsUpdate=!0;const fu=new Oe(2237495);let sn;function du(){if(sn)return sn;const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,256,128),n.fillStyle="#645457",n.beginPath(),n.moveTo(0,0),n.lineTo(256,0);for(let t=256;t>=0;t-=4){const i=Math.cos((t-64)*Math.PI/128);n.lineTo(t,45-10*i)}n.closePath(),n.fill(),n.fillStyle=n.strokeStyle="#201724";for(const[t,i]of[54,74].entries())n.beginPath(),n.ellipse(i,57,2.6,5.5,0,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(i+(t?4:-4),48),n.lineTo(i+(t?-2:2),50),n.lineCap="round",n.lineWidth=2,n.stroke();return n.beginPath(),n.moveTo(59,68),n.quadraticCurveTo(64,72,69,68),n.lineCap="round",n.lineWidth=1.8,n.stroke(),sn=new Sn(e),sn.colorSpace=Xt,sn}function bn(e,n,t=null){const i=new as({gradientMap:On,map:t,toneMapped:!1});return i.customProgramCacheKey=()=>`player-toon-${e}`,i.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=`varying vec3 kitPosition;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
kitPosition = position;`),a.fragmentShader=`
   varying vec3 kitPosition;
   uniform vec3 kitPrimary, kitTrim, kitShorts;
   #define KIT_PART ${e}
  `+a.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   #if KIT_PART == 1
    float collar = step(.72, kitPosition.y);
    float sidePanel = step(.70, abs(kitPosition.x));
    float waist = step(-.40, kitPosition.y);
    vec3 jersey = mix(kitPrimary, kitTrim, max(collar, sidePanel)*.83);
    diffuseColor.rgb *= mix(kitShorts, jersey, waist);
   #elif KIT_PART == 2
    vec3 sole = mix(kitShorts, vec3(.85,.89,.95), step(-.40, kitPosition.y));
    vec3 shoe = mix(kitPrimary, kitTrim, step(.21, kitPosition.z));
    diffuseColor.rgb *= mix(sole, shoe, step(-.25, kitPosition.y));
   #endif
  `).replace("#include <opaque_fragment>",`
   float line = smoothstep(.13, .29, dot(normalize(vViewPosition), normal));
   outgoingLight = mix(outgoingLight * .34, outgoingLight, line);
   #include <opaque_fragment>
  `)},i}const Rr=Jt.lerp,Dt=e=>Jt.clamp(e,0,1),Dn=e=>e*e*(3-2*e),ft=(e,n,t,i=[-.2,.105,.05],a=[.2,.105,-.06])=>[...e,...n,...t,...i,...a],ut=ft([.65,.13,0],[-.47,-.04,.15],[.47,-.04,.15]),br=ft([.45,.43,-.22],[-.54,-.17,-.55],[.56,-.14,-.58],[-.27,.105,.14],[.27,.105,-.19]),Cr=ft([.79,-.17,0],[-.52,1.14,.38],[.52,1.14,.38],[-.23,.01,-.26],[.23,.01,-.26]),Za=ft([.75,-.36,-.61],[-.56,.98,.55],[.67,.78,-.71],[-.33,.29,.18],[.33,.48,-.47]),wr=ft([.85,.14,.49],[-.55,-.25,.24],[.39,1.41,.62],[-.25,-.15,.37],[.21,.15,-.38]),Pr=ft([.57,.83,.71],[-.48,-.25,-.12],[.1,-.47,.96],[-.26,.35,.46],[.28,.54,-.31]),Xn=ft([.46,.38,0],[-.56,-.17,.24],[.56,-.17,.24],[-.29,.105,.15],[.29,.105,-.1]),Ri=ft([.43,.4,0],[-.16,-.19,.66],[.16,-.19,.66],[-.31,.105,.18],[.31,.105,-.13]),uu=ft([.56,.34,0],[-.14,-.03,.8],[.14,-.03,.8],[-.28,.105,.16],[.28,.105,-.1]),Bn=ft([.61,-.08,0],[-.31,.7,.46],[.31,.7,.46]),pu=ft([.75,-.12,0],[-.33,1.13,.48],[.33,1.13,.48]),Gn=ft([.79,.19,0],[-.43,1.33,.5],[.43,1.33,.5],[-.28,-.11,-.13],[.28,-.11,-.13]),Di=ft([.67,-.06,-.14],[-.32,.07,.48],[.42,-.17,-.31]),hu=ft([.73,-.14,-.4],[-.34,1.02,.43],[.54,.5,-.46]),Qa=ft([.32,1.16,0],[-.24,.2,.74],[.24,.2,.74],[-.26,.24,-.82],[.28,.29,-.72]),mu=ft([.49,-.68,.27],[-.66,.03,-.07],[.66,.21,.09]),_u=[[0,br],[.18,Cr],[.49,Za],[.66,Za],[.86,ut],[1,Xn],[1.15,ut]],vu=[[0,wr],[.23,Pr],[.73,Xn],[1,ut]],gu=[[0,wr],[.24,Pr],[.68,Di],[1,ut]],Su=[[0,Ri],[.24,uu],[.58,Ri],[1,ut]],Eu=[[0,Bn],[.24,pu],[.57,Bn],[1,ut]],Mu=[[0,br],[.19,Cr],[.36,Gn],[.62,Gn],[.91,Bn],[1,Xn],[1.15,ut]],xu=[[0,Gn],[.39,Gn],[.78,Bn],[1,ut]],Tu=[[0,Ri],[.27,Qa],[.57,Qa],[1,ut]],Au=[[0,Di],[.62,hu],[1,ut]],Ru=[[0,mu],[.61,Xn],[1,ut]];function It(e,n,t){const i=e.findIndex(([g])=>g>n);if(i<1){t.set(e[i===0?0:e.length-1][1]);return}const[a,r]=e[i-1],[l,s]=e[i],p=e[i-2],u=e[i+1],T=l-a,v=(n-a)/T,S=Dn(v);for(let g=0;g<t.length;g++){const y=(s[g]-r[g])/T,R=p?Ja((r[g]-p[1][g])/(a-p[0]),y):0,f=u?Ja(y,(u[1][g]-s[g])/(u[0]-l)):0;t[g]=Rr(r[g],s[g],S)+T*v*(1-v)*(R*(1-v)-f*v)}}const Ja=(e,n)=>e*n>0?2*e*n/(e+n):0;function cn(e,n,t,i,a,r){const l=new et(n,t);return l.scale.set(i,a,r),e.add(l),l}class bu{constructor(){this.root=new jt,this.root.scale.setScalar(Ka),this.kit={kitPrimary:{value:new Oe},kitTrim:{value:new Oe},kitShorts:{value:new Oe}};const n=bn(0,this.kit),t=bn(0,this.kit,du()),i=bn(1,this.kit),a=bn(2,this.kit);this.skinMaterials=[n,t],this.body=new jt,this.root.add(this.body),this.trunk=cn(this.body,lu,i,.255,.333,.205),this.headPivot=new jt,this.headPivot.position.y=.86,this.body.add(this.headPivot),this.head=cn(this.headPivot,yi,t,.31,.324,.277),this.ears=[-1,1].map(r=>{const l=cn(this.headPivot,qa,n,.044,.066,.05);return l.position.set(r*.3,-.035,-.038),l}),this.hands=[-1,1].map(()=>cn(this.body,qa,n,.142,.142,.142)),this.feet=[-1,1].map(()=>cn(this.root,cu,a,.268,.187,.34)),this.pose=new Float32Array(ut),this.target=new Float32Array(ut),this.impact=new Me,this.reach=new Me,this.airborne=!1,this.launchSpeed=8}setUniform(n,t,i){var r;if(this.team===n&&this.athleteId===t&&this.libero===i)return;this.team=n,this.athleteId=t,this.libero=i,this.kit.kitPrimary.value.set(i?"#eef4ff":n.primary),this.kit.kitTrim.value.set(i?n.primary:n.secondary),this.kit.kitShorts.value.set(n.secondary).lerp(fu,.64);const a=((r=Es(t))==null?void 0:r.skin)??"#c88c64";for(const l of this.skinMaterials)l.color.set(a)}update(n,{dt:t,time:i,flight:a,clock:r,warmup:l=!1,frozenHit:s=!1}){const p=n.y>.025;p&&!this.airborne&&(this.launchSpeed=Math.max(1,n.vy)),this.airborne=p;const u=n.actionTime>0?n.actionPose:null,T=(a==null?void 0:a.playerId)===n.id&&r-a.started<.56,v=u==="attack"&&T&&a.kind==="attack",S=u==="serve",g=u==="block"||p&&Math.abs(n.x)<1.58&&(a==null?void 0:a.team)!==n.team&&(a==null?void 0:a.kind)==="attack",y=n.jumpProgress??Dt((this.launchSpeed-n.vy)/(2*this.launchSpeed));let R=l||n.dive?n.facing:n.team?Math.PI:0;(v||S)&&T?R=Math.atan2(a.target.z-n.z,a.target.x-n.x):n.action==="run"&&!u&&!p&&n.jumpProgress==null&&(R=n.facing);const f=Math.PI/2-R-this.root.rotation.y;this.root.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(s?1:1-Math.exp(-t*15));const o=Dt(1-n.actionTime/.55),M=this.target;if(n.recoil)It(Ru,n.recoil.slideProgress,M);else if(v)It(vu,o,M);else if(S)It(gu,o,M);else if(u==="pass")It(Su,o,M);else if(u==="set")It(n.action==="Lançamento"?Au:Eu,n.action==="Lançamento"?Dt(1-n.actionTime/.35):o,M);else if(u==="dive")It(Tu,o,M);else if(g&&T&&a.kind==="block")It(xu,o,M);else if(p||n.jumpProgress!=null)It(g?Mu:_u,y,M);else if(n.action==="serve-ready")M.set(Di);else if(n.action==="run"){const h=Math.sin(n.anim*3.7);M.set(ut),M[0]+=.05*Math.abs(h),M[1]=.27,M[2]=.19*h,M[4]=-.1+.26*h,M[5]=.1-.58*h,M[7]=-.1-.26*h,M[8]=.1+.58*h,M[10]=.105+.34*Math.max(0,h),M[11]=.57*h,M[13]=.105+.34*Math.max(0,-h),M[14]=-.57*h}else M.set(ut),M[0]+=.019*Math.sin(i*4+n.id);const b=(v||S)&&o<.11,x=s?1:1-Math.exp(-t*(b?58:27));for(let h=0;h<M.length;h++)this.pose[h]=Rr(this.pose[h],M[h],x);const[D,w,I]=this.pose;this.body.position.y=D+.048,this.body.rotation.set(w,I,-I*.24);const G=Dt((.65-D)*3+Math.max(0,w)*.32),m=Dt((D-.65)*5);this.trunk.scale.set(.255*(1+.17*G-.07*m),.333*(1-.25*G+.16*m),.205),this.headPivot.position.y=.86-.085*G+.06*m,this.headPivot.rotation.set(-w*.36,-I*.24,I*.16),this.hands[0].position.fromArray(this.pose,3),this.hands[1].position.fromArray(this.pose,6);for(const[h,C]of this.feet.entries())C.position.fromArray(this.pose,9+3*h),C.position.x+=(h?1:-1)*(.022+.035*G),C.rotation.set(p?-.5*C.position.z+w*.28:0,h?.18:-.18,0),C.scale.z=.34*(1+.37*Math.abs(C.position.z));if((v||S)&&T&&o<.24){const h=this.impact.copy(a.origin);this.body.worldToLocal(h);const C=h.clampLength(0,1.58/Ka);this.hands[1].position.lerp(C,(1-Dn(o/.24))*.97)}if(n.dive){const{dx:h,dz:C,contact:O,elapsed:W}=n.dive,Y=Dn(Dt(W/.12))*(1-Dn(Dt((W-.35)/.24)));O&&W-O.elapsed<.12?this.reach.set(O.x,Math.max(.15,O.y-.17),O.z):this.reach.set(n.x+h*.67,.25,n.z+C*.67),this.body.worldToLocal(this.reach),this.hands.forEach((q,k)=>{this.impact.copy(this.reach).x+=k?.14:-.14,q.position.lerp(this.impact,Y)})}for(const[h,C]of this.hands.entries()){const O=C.position,W=this.trunk.scale,Y=Math.max(0,Math.abs(O.y)-W.y*.74)/.24,q=Math.sqrt(Math.max(0,1-Y*Y)),k=Math.hypot(O.x/(W.x+.18),O.z/(W.z+.18));k<q&&(k<.001?O.x=(h?1:-1)*q*(W.x+.18):(O.x*=q/k,O.z*=q/k));const te=Dt((O.length()-.55)*1.25);C.rotation.x=O.z*.42,C.scale.set(.141*(1-.12*te),.141*(1+.37*te),.141)}}}const Cu=""+new URL("xandao-quadra-CSgtYu-J.png",import.meta.url).href,Cn=92;class wu{constructor(n,t){this.time=0,this.flags=[],this.dummy=new os,this.crowds=[-1,1].map(s=>{const p=new _n(1.03,1.03).translate(0,.43,0);p.setAttribute("spectatorCell",new ss(new Float32Array(Cn*2),2));const u=new Rt({transparent:!0,alphaTest:.55,side:st}),T={value:1};u.onBeforeCompile=g=>{g.uniforms.spectatorColumns=T,g.vertexShader=`attribute vec2 spectatorCell;
uniform float spectatorColumns;
`+g.vertexShader,g.vertexShader=g.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = (uv * 0.9875 + 0.00625 + spectatorCell) / vec2(spectatorColumns, 2.0);`)};const v=new cs(p,u,Cn);v.instanceMatrix.setUsage(wi),v.frustumCulled=!1,v.visible=!1,n.add(v);const S=Array.from({length:Cn},(g,y)=>{const R=Math.floor(y/23),f=y%23,o=Math.random();return{x:-12.15+f*1.1+(o-.5)*.34,y:.6+R*.45,z:s*(8.5+R*.55),phase:o*Math.PI*2,scale:.77+o*.38}});return{mesh:v,people:S,columns:T}}),t.anisotropy=2;const i=new Rt({map:t,side:st}),a=document.createElement("canvas");a.width=a.height=64,this.rivalFlag=new Sn(a),this.rivalFlag.colorSpace=Xt;const r=new Rt({map:this.rivalFlag,side:st}),l=new Pi({color:14080465,roughness:.8});for(let s of[-1,1])for(let p of[-6,5]){let u=s*9.75,T=new et(new ls(.045,.045,3.2,6),l);T.position.set(p,2.2,u),n.add(T);let v=new _n(1.65,1.65,10,2),S=new et(v,s>0?r:i);S.rotation.y=-Math.PI/2,S.position.set(p,2.95,u+.825),n.add(S),this.flags.push({geometry:v,initial:Float32Array.from(v.attributes.position.array),phase:p*.4+s})}}setSupporters(n,t){const i=this.rivalFlag.image.getContext("2d");i.fillStyle=t.primary,i.fillRect(0,0,64,64),i.fillStyle=t.secondary,i.fillRect(0,23,64,18),this.rivalFlag.needsUpdate=!0,this.crowds.forEach(({mesh:a,columns:r},l)=>{const s=n[l];r.value=s.image.width/80,a.material.map=s,a.material.needsUpdate=!0;const p=a.geometry.attributes.spectatorCell;for(let u=0;u<Cn;u++)p.setXY(u,Math.floor(Math.random()*r.value),Math.random()>.65?1:0);p.needsUpdate=!0,a.visible=!0})}update(n,t){this.time+=Math.min(n,.1),this.dummy.rotation.y=Math.atan2(t.position.x,t.position.z);for(const{mesh:i,people:a}of this.crowds)i.visible&&(a.forEach((r,l)=>{const s=Math.max(0,Math.sin(this.time*3.4+r.phase))*.17;this.dummy.position.set(r.x,r.y+s,r.z),this.dummy.scale.setScalar(r.scale),this.dummy.updateMatrix(),i.setMatrixAt(l,this.dummy.matrix)}),i.instanceMatrix.needsUpdate=!0);for(let i of this.flags){let a=i.geometry.attributes.position,r=i.initial;for(let l=0;l<a.count;l++){let s=r[l*3],p=(s+.825)/1.65;a.array[l*3+2]=Math.sin(this.time*2.8+s*3+i.phase)*.1*p}a.needsUpdate=!0}}}function Pu(e){const n=new Sn(e);return n.magFilter=Tt,n.minFilter=Tt,n.colorSpace=Xt,n}function Lu(){const e=document.createElement("canvas");e.width=384,e.height=192;const n=e.getContext("2d");n.fillStyle="#fff12e",n.fillRect(0,0,384,192);for(let i=-1;i<=3;i++)n.save(),n.translate(i*128,0),n.beginPath(),n.moveTo(-10,8),n.bezierCurveTo(24,3,27,29,52,58),n.bezierCurveTo(76,85,125,107,137,132),n.bezierCurveTo(102,119,59,107,32,86),n.bezierCurveTo(8,67,9,28,-10,18),n.closePath(),n.fillStyle="#245fcc",n.fill(),n.lineWidth=2,n.strokeStyle="#193477",n.stroke(),n.beginPath(),n.moveTo(137,184),n.bezierCurveTo(112,186,103,174,77,147),n.bezierCurveTo(55,124,21,109,-8,101),n.bezierCurveTo(32,111,74,112,100,142),n.bezierCurveTo(126,172,141,167,137,184),n.closePath(),n.fillStyle="#245fcc",n.fill(),n.stroke(),n.restore();const t=new Sn(e);return t.colorSpace=Xt,t.anisotropy=2,new et(new vr(.24,24,16),new Pi({map:t,emissive:16777215,emissiveMap:t,emissiveIntensity:.19,roughness:.64}))}const Uu=new Me(0,1,0);class yu{constructor(){this.root=new jt,this.mesh=Lu(),this.root.add(this.mesh),this.axis=new Me,this.spin=new Ci,this.spinQuaternion=new fs}update(n,t,i=!1){const{impact:a}=n,r=a?Math.max(0,t-a.time):1/0,l=Math.min(r/.2,1),s=l<1?-a.strength*Math.cos(l*Math.PI*1.8)*(1-l)**1.65:0,p=1+s,u=1/Math.sqrt(p);if(this.root.position.copy(n),this.root.scale.set(u,p,u),this.root.quaternion.identity(),l<1&&(this.axis.set(a.x,a.y,a.z),this.axis.lengthSq()>1e-6&&this.root.quaternion.setFromUnitVectors(Uu,this.axis.normalize()),a.ground)){const T=this.mesh.geometry.parameters.radius,v=Math.max(0,1-(n.y-T)/.25);this.root.position.y+=T*s*v}i?this.spin.set(.31,n.angle,.45):this.spin.set(.31,n.angle*.42-.4,n.angle),this.spinQuaternion.setFromEuler(this.spin),this.mesh.quaternion.copy(this.root.quaternion).invert().multiply(this.spinQuaternion)}}function Du(){const e=document.createElement("canvas");e.width=32,e.height=64;const n=e.getContext("2d");n.imageSmoothingEnabled=!1;const t=(i,a,r,l,s)=>{n.fillStyle=i,n.fillRect(a,r,l,s)};return t("#17242d",9,3,14,15),t("#25313a",8,5,16,10),t("#c18a65",10,8,12,10),t("#202a30",10,4,12,5),t("#202a30",9,7,2,6),t("#202a30",21,7,2,6),t("#27323c",11,11,2,2),t("#27323c",19,11,2,2),t("#e2a477",14,18,5,3),t("#20313c",6,20,20,21),t("#f2f4ee",8,21,16,18),t("#d5e3df",12,20,8,3),t("#477da5",15,23,2,15),t("#25547d",8,22,2,16),t("#25547d",22,22,2,16),t("#c18a65",5,24,3,14),t("#c18a65",24,24,3,14),t("#d39a70",5,35,3,5),t("#d39a70",24,35,3,5),t("#151f2b",8,39,16,15),t("#1d2b37",9,40,6,16),t("#1d2b37",17,40,6,16),t("#18232a",7,55,9,5),t("#18232a",17,55,9,5),t("#dae1dc",7,59,9,2),t("#dae1dc",17,59,9,2),Pu(e)}function Iu(e,n){n(0,1.4,-6.05,1.5,.16,1.25,3231321);for(const r of[-.65,.65])for(const l of[-6.55,-5.55])n(r,.68,l,.1,1.35,.1,10795451);for(const r of[-.65,.65])n(r,1.95,-6.55,.09,1,.09,10795451),n(r,1.95,-5.55,.09,1,.09,10795451),n(r,2.42,-6.05,.09,.08,1.08,10795451);n(0,2.42,-6.55,1.35,.08,.09,10795451);for(let r=.3;r<1.35;r+=.3)n(-.72,r,-6.05,.08,.07,1,10795451);const a=new Mi(new xi({map:Du(),transparent:!0,depthWrite:!1}));a.center.set(.5,.03),a.scale.set(1.05,1.85,1),a.position.set(0,1.49,-6.04),e.add(a)}const Nu=""+new URL("jefferson-reaction-lNkrgNKp.webp",import.meta.url).href,Fu=""+new URL("torcida-atletas-BK3XcrCU.webp",import.meta.url).href,Ou=""+new URL("jefferson-rjgJe8ui.webp",import.meta.url).href,Bu=""+new URL("atletica-financas-C5QjJKFQ.webp",import.meta.url).href;function Gu(e,n,t){const i=document.createElement("canvas");i.width=e.width,i.height=e.height;const a=i.getContext("2d",{willReadFrequently:!0});a.imageSmoothingEnabled=!1,a.drawImage(e,0,0,i.width,i.height);const r=a.getImageData(0,0,i.width,i.height),l=ja(n.id==="financas"?n.secondary:n.primary),s=ja(n.id==="financas"?n.primary:n.secondary),p=r.data;for(const[u,T]of[28,30].entries())for(let v=0;v<i.width/80;v++){const S=v*80;for(let g=T+1;g<62;g++){const y=((u*80+g)*i.width+S)*4,R=y+320,f=t.has(v)&&g<55;for(let o=y;o<R;o+=4){if(!p[o+3])continue;const M=p[o],b=p[o+1],x=p[o+2],D=Math.max(M,b,x)-Math.min(M,b,x),w=M>=22&&M<100&&D<25,I=f&&M>110&&D<25,G=w||I,m=M>130&&M>b*1.55&&b>x*1.65;if(!G&&!m)continue;const h=G?l:s,C=I?.5+M/480:G?Math.max(.55,Math.min(1.2,(M+b+x)/240+.25)):.68+M/650;p[o]=h[0]*C,p[o+1]=h[1]*C,p[o+2]=h[2]*C}}}return a.putImageData(r,0,0),i}function ja(e){return e.slice(1).match(/../g).map(n=>parseInt(n,16))}const Hu={ciep:{floor:[10267307,9544358],border:6585731,background:8888220,wall:11321278,trim:3373734,gym:"arches"},"thiago-costa":{floor:[6456689,5799021],border:8935245,background:7575949,wall:11839364,trim:3632535,gym:"trusses"},sombrinha:{floor:[10395811,9409176],border:7814472,background:5063760,wall:10790054,trim:7485512,gym:"annex"},"arena-sombrao":{floor:[10594989,10331563],border:7352642,background:4012098,wall:12696759,trim:7613754,gym:"arena"}};function Vu(e,n){const t=new jt,i=(...p)=>{const u=e.box(...p);return t.add(u),u},{gym:a,wall:r,trim:l}=n,s=a==="arena"?8.7:a==="annex"?4.8:6.8;if(i(13.8,s/2,0,.35,s,22,r),i(13.57,.6,0,.1,1.2,22,l),i(13.56,s-.35,0,.15,.65,22,l),a==="arches"){for(let p=-9;p<=9;p+=3){i(13.55,3.9,p,.12,4.9,2.25,13294551);for(const u of[2.1,4.6])i(13.48,u,p,.1,.9,1.77,5933210),i(13.47,u+.52,p,.1,.16,1.27,5933210),i(13.43,u-.3,p,.13,.12,1.83,7644348)}for(const p of[-9.7,9.7])for(const u of[6,9.7,13.3])i(u,2.5,p,.45,5,.45,l),i(u,5.11,p,1.3,.38,.58,9024191)}else if(a==="trusses"){for(let p=-9;p<=9;p+=3)i(13.55,4.65,p,.13,.63,2.05,6189677),i(13.49,4.67,p,.09,.13,1.98,11842709);for(const p of[5.8,9.8,13])for(const u of[-1,1])i(p,2.9,u*10.05,.23,5.8,.27,l),i(p,6.1,u*5.1,.22,.19,10.7,l).rotation.x=u*.115,i(p,5.65,u*5.1,.13,.16,10.35,l);for(const p of[-1,1])i(10.1,4,p*10.11,5.6,2.1,.1,9086098),i(10.1,5.1,p*10.11,5.6,.16,.2,l)}else{for(let p=-10;p<=10;p+=2.5)i(13.55,s*.53,p,.18,s*.8,.27,14735823),i(13.42,s*.72,p,.12,.31,.35,16511432);if(a==="arena"){i(13.46,1.8,6.4,.16,3.6,2.1,3879480),i(13.33,2.8,6.4,.18,1.2,1.9,12887932);for(const p of[6,9.3,12.6])for(const u of[-1,1])i(p,3.55,u*11.05,.32,7.1,.3,l),i(p,6.98,u*5.6,.16,.22,11.2,4933200)}}return e.scene.add(t),t}const ku=e=>new Pi({color:e,roughness:.85}),zu=(e,n,t)=>n.id+":"+e+":"+t,Wu=new Ss,li=24,Lr=Sr.map(e=>e.id).sort(),Xu=new Set(Sr.filter(e=>e.role==="Líbero").map(e=>Lr.indexOf(e.id)));async function Ur(e){const n=await Wu.loadAsync(e);return await n.image.decode(),n.colorSpace=Xt,n}async function wn(e){const n=await Ur(e);return n.magFilter=Tt,n.minFilter=Tt,n}async function Yu(e,n){let t=0,i=!0;n(t,e.length);try{await Promise.all(e.map(async a=>{await a(),i&&n(++t,e.length)}))}finally{i=!1}}class yr{static async create(n,t,i){const a={};return await Yu([async()=>{a.fans=await wn(Fu)},async()=>{a.coachIdle=await wn(Ou)},async()=>{a.xandao=await wn(Cu)},async()=>{a.coachCheer=await wn(Nu)},async()=>{a.crest=await Ur(Bu)}],i),new yr(n,t.players,a)}prepareMatch(n,t){t(1,1)}constructor(n,t,{fans:i,coachIdle:a,xandao:r,coachCheer:l,crest:s}){this.host=n,this.scene=new ds,this.scene.background=new Oe(1052688),this.camera=new dn(38,1,.1,120),this.camera.position.set(-27,20,.01),this.camera.lookAt(0,0,0),this.cameraYaw=0,this.lastRender=performance.now(),this.renderer=new iu({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_r,n.appendChild(this.renderer.domElement),this.scene.add(new us(16118767,5718322,2));const p=new ps(16773855,2.3);p.position.set(-6,20,9),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16}),this.scene.add(p),this.buildCourt(),this.tacticalOverlay=new hs(this.scene),this.stands=new wu(this.scene,s),this.fans=i.image,this.uniforms=new Map,this.rivalCoachFrames=new Map,this.coachIdle=a,this.xandao=r,this.coachCheer=l,this.coaches=[0,1].map(T=>this.makeCoach(T)),Iu(this.scene,(...T)=>this.box(...T)),this.playerMeshes=t.map(()=>this.makePlayer()),this.ballModel=new yu,this.ball=this.ballModel.mesh,this.scene.add(this.ballModel.root),this.powerEffects=new ru(this.scene,this.ball.geometry.parameters.radius),this.createWarmupArt(),this.ballShadow=this.shadow(.3),this.createSetIndicator(),this.aim=new et(new ei(.3,.38,32),new Rt({color:16774375,side:st,transparent:!0,opacity:.8})),this.aim.rotation.x=-Math.PI/2,this.aim.position.y=.035,this.scene.add(this.aim);const u=new gn;u.setAttribute("position",new ms(new Float32Array((li+1)*3),3)),u.setDrawRange(0,0),this.line=new _s(u,new vs({color:16774375,transparent:!0,opacity:.55})),this.line.frustumCulled=!1,this.scene.add(this.line),this.ray=new gs,this.plane=new ir(new Me(0,1,0),0),this.resize(),window.addEventListener("resize",()=>this.resize())}createSetIndicator(){this.setArea=new jt;let n=new et(new Ma(.95,32),new Rt({color:4843388,transparent:!0,opacity:.28,depthWrite:!1,side:st}));n.rotation.x=-Math.PI/2,this.setArea.add(n);let t=new et(new ei(.91,.98,32),new Rt({color:8978347,transparent:!0,opacity:.88,side:st,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,this.setArea.add(t),this.setArea.visible=!1,this.scene.add(this.setArea),this.setLabelCanvas=document.createElement("canvas"),this.setLabelCanvas.width=256,this.setLabelCanvas.height=64,this.setLabelTexture=this.texture(this.setLabelCanvas),this.setLabel=new Mi(new xi({map:this.setLabelTexture,transparent:!0,depthWrite:!1,depthTest:!1})),this.setLabel.scale.set(2.6,.65,1),this.setLabel.renderOrder=15,this.setLabel.visible=!1,this.scene.add(this.setLabel),this.setLabelText=""}updateSetIndicator(n){let t=n.setTarget,i=t&&n.players.find(l=>l.id===t.playerId),a=!!(t&&i&&n.ball.live);if(this.setArea.visible=a,this.setLabel.visible=a,!a)return;this.setArea.position.set(t.x,.105,t.z),this.setLabel.position.set(i.x,i.y+1.95,i.z);let r=i===n.controlled&&!n.liberoOff?"PARA VOCÊ":(i.team===0?"":"RIVAL · ")+(n.playerName(i)??i.role+" #"+(i.index+1)).toUpperCase();if(r!==this.setLabelText){this.setLabelText=r;let l=this.setLabelCanvas,s=l.getContext("2d");s.clearRect(0,0,l.width,l.height),s.fillStyle="rgba(14,49,31,.92)",s.fillRect(0,5,256,52),s.fillStyle="#89ffab",s.font="bold 25px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(r,128,32,242),this.setLabelTexture.needsUpdate=!0}}rivalCoachFrame(n,t,i){const a=this.uniforms.get(t.id),r=Lr.indexOf(n);if(!a||r<0)return null;const l=zu(n,t,i);if(!this.rivalCoachFrames.has(l)){const s=document.createElement("canvas"),p=80;s.width=s.height=p;const u=Number(i);s.getContext("2d").drawImage(a.image,r*p,u*p,p,p,0,0,p,p),this.rivalCoachFrames.set(l,this.texture(s))}return this.rivalCoachFrames.get(l)}makeCoach(n){const t=new Mi(new xi({map:this.coachIdle,transparent:!0,depthWrite:!1}));return t.center.set(.5,.1),t.scale.set(1.7,1.95,1),t.position.set(n?7:-7,.1,n?6.1:-6.1),this.scene.add(t),{sprite:t,reaction:0}}showCoachReaction(n,t){this.coaches[n]&&(this.coaches[n].reaction=n===1&&t?2.3:1.7)}resetMatchArt(n){for(const t of this.coaches)t.reaction=0;for(const t of n.teams)this.uniforms.has(t.id)||this.uniforms.set(t.id,this.texture(Gu(this.fans,t,Xu)));this.stands.setSupporters(n.teams.map(t=>this.uniforms.get(t.id)),n.teams[1]);for(const t of this.rivalCoachFrames.values())t.dispose();this.rivalCoachFrames.clear()}updateCoaches(n,t){this.coaches.forEach((i,a)=>{if(n.training){i.sprite.visible=!1;return}i.reaction=Math.max(0,i.reaction-t);const r=i.reaction>0,l=a===0?n.xandao?this.xandao:r?this.coachCheer:this.coachIdle:this.rivalCoachFrame(n.rivalRoster.coach,n.teams[1],r);i.sprite.visible=!!l,l&&(i.sprite.material.map=l)})}createWarmupArt(){this.coachBubble=document.createElement("div"),this.coachBubble.className="coach-speech",this.coachBubble.setAttribute("role","status"),this.coachBubble.hidden=!0,this.host.appendChild(this.coachBubble),this.stagePoint=new Me,this.warmupBalls=Array.from({length:3},()=>{const n=this.ball.clone();return n.visible=!1,this.scene.add(n),n})}updateWarmupArt(n,t,i){const a=t!==null;if(this.warmupBalls.forEach(r=>r.visible=a),this.aim.visible=!a,!!a){this.ball.visible=this.ballShadow.visible=!1;for(let r=0;r<6;r++){const l=n.players[r],s=this.playerMeshes[r],p=r%3,u=r<3?-1:1,T=-7.6+p*2.5,v=u*3.6,S=(t+p*.23)%1.8,g=S%.9/.9,y=S<.9?-1:1,R=u!==y,f=R?g>.82:g<.2,o=f?.1*Math.sin(Math.PI*(R?(g-.82)/.18:g/.2)):0;if(s.model.root.position.set(T,.1+o,v),s.shadow.position.set(T,.1,v),s.marker.visible=!1,s.model.update({...l,action:f?"set":"idle",actionPose:"set",actionTime:f?.4:0,facing:-u*Math.PI/2},{dt:i,time:t,warmup:!0}),r<3){const M=this.warmupBalls[p];M.position.set(T,1.35+Math.sin(g*Math.PI)*1.7,y*3.6*(1-2*g)),M.rotation.set(t*3,0,.31)}}}}projectStage(n,t,i,a,r){const l=this.stagePoint.copy(n).applyMatrix4(this.camera.matrixWorldInverse);return l.x+=t,l.y+=i,l.applyMatrix4(this.camera.projectionMatrix),{x:(l.x+1)*a/2,y:(1-l.y)*r/2}}updateCoachSpeech(n,t){const i=t?`Aquecimento até o GN
ficar sóbrio!`:n.xandao&&this.coaches[1].reaction>0?`Se tivesse feito o que eu pedi,
não teria perdido a Supercopa`:"",a=this.coachBubble;if(a.hidden=!i,!i)return;a.textContent!==i&&(a.textContent=i);const r=this.host.clientWidth,l=this.host.clientHeight,s=a.offsetWidth,p=a.offsetHeight,u=14,T=34,v=(M,b,x)=>Math.max(b,Math.min(M,x));this.camera.updateMatrixWorld();const S=this.coaches[0].sprite,g=this.projectStage(S.position,0,S.scale.y*(1-S.center.y),r,l),y=this.playerMeshes.filter(({model:M})=>M.root.visible).map(({model:M})=>{const{scale:b,position:x}=M.root,D=this.projectStage(x,-.58*b.x,2*b.y,r,l),w=this.projectStage(x,.58*b.x,0,r,l);return{left:D.x-6,top:D.y-6,right:w.x+6,bottom:w.y+6}}),R=g.x-s/2,f=v(g.y-p-T,u,l-p-u);let o;for(const[M,b]of[[0,0],[-s*.28,0],[s*.28,0],[0,-p*.55],[-s*.28,-p*.55],[s*.28,-p*.55]]){const x=v(R+M,u,r-s-u),D=Math.max(u,f+b),I=y.reduce((G,m)=>G+Math.max(0,Math.min(x+s,m.right)-Math.max(x,m.left))*Math.max(0,Math.min(D+p,m.bottom)-Math.max(D,m.top)),0)*4+Math.hypot(x-v(R,u,r-s-u),D-f);(!o||I<o.score)&&(o={x,y:D,score:I})}a.style.transform=`translate(${Math.round(o.x)}px,${Math.round(o.y)}px)`,a.style.setProperty("--tail-offset",`${v(g.x-o.x,22,s-22)}px`)}box(n,t,i,a,r,l,s){let p=new et(new zn(a,r,l),ku(s));return p.position.set(n,t,i),p.receiveShadow=!0,this.scene.add(p),p}buildCourt(){this.box(0,-.38,0,34,.6,25,1776411),this.courtBorder=this.box(0,-.03,0,23,.08,14,3748911),this.courtFloor=[this.box(-4.5,.02,0,9,.08,9,14918254),this.box(4.5,.02,0,9,.08,9,14521702)];const n=(i,a,r,l)=>this.box(i,.075,a,r,.025,l,16181456);n(0,-4.5,18,.07),n(0,4.5,18,.07),n(-9,0,.07,9),n(9,0,.07,9),n(-3,0,.055,9),n(3,0,.055,9),n(0,0,.08,9);for(const i of[-5,5])this.box(0,1.35,i,.15,2.7,.15,12899795);for(const i of[-4.5,4.5])for(let a=0;a<8;a++)this.box(0,2.625+a*.125,i,.075,.125,.075,a%2?16381418:15022389);const t=new et(new _n(9.8,1,20,5),new Rt({color:14149858,wireframe:!0,transparent:!0,opacity:.35,side:st}));t.rotation.y=Math.PI/2,t.position.set(0,2.07,0),this.scene.add(t),this.box(0,2.57,0,.08,.08,10,16380639);for(let i=0;i<4;i++)this.box(0,.3+i*.45,-8.5-i*.55,27,.45,.8,2697513),this.box(0,.3+i*.45,8.5+i*.55,27,.45,.8,2697513)}setVenue(n){if(this.venue===n)return;this.venue=n,this.venueArt&&(this.scene.remove(this.venueArt),this.venueArt.traverse(a=>{var r,l;(r=a.geometry)==null||r.dispose(),(l=a.material)==null||l.dispose()}),this.venueArt=null);const t=Hu[n],i=(t==null?void 0:t.floor)??[14918254,14521702];this.courtFloor.forEach((a,r)=>a.material.color.setHex(i[r])),this.courtBorder.material.color.setHex((t==null?void 0:t.border)??3748911),this.scene.background.setHex((t==null?void 0:t.background)??1052688),t&&(this.venueArt=Vu(this,t))}shadow(n){let t=new et(new Ma(n,24),new Rt({color:1315088,transparent:!0,opacity:.25,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.09,this.scene.add(t),t}texture(n){let t=new Sn(n);return t.magFilter=Tt,t.minFilter=Tt,t.colorSpace=Xt,t}makePlayer(){const n=new bu;this.scene.add(n.root);const t=this.shadow(.33),i=new et(new ei(.39,.46,32),new Rt({side:st,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,this.scene.add(i),{model:n,shadow:t,marker:i,aura:new su(this.scene)}}pointer(n,t){let i=this.renderer.domElement.getBoundingClientRect();this.ray.setFromCamera(new ct((n-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.camera);let a=new Me;return this.ray.ray.intersectPlane(this.plane,a)?{x:a.x,z:a.z}:null}resize(){let n=this.host.clientWidth,t=this.host.clientHeight;this.renderer.setSize(n,t),this.camera.aspect=n/t,this.camera.fov=n/t<.8?55:38,this.camera.updateProjectionMatrix(),this.camera.projectionMatrix.elements[0]*=1.16,this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()}updateBallModel(n){const{ball:t}=n,i=t.live||!!n.groundBounce;this.ball.visible=this.ballShadow.visible=i,i&&(this.ballModel.update(t,n.clock),this.ballShadow.position.set(t.x,.1,t.z),this.ballShadow.scale.setScalar(Math.max(.35,1-t.y*.08)))}render(n,t=null,i=!1){const a=performance.now(),r=Math.min((a-this.lastRender)/1e3,.1);this.lastRender=a;const l=n.specialCutIn,s=l?1-l.remaining/l.duration:0,p=l?Math.sin(Math.PI*s):0,u=l?n.players[l.playerId]:null,T=l?0:r;this.updateCoaches(n,T);const v=n.ball.live?Jt.clamp(n.ball.z*.045,-.22,.22):0;this.cameraYaw+=(v-this.cameraYaw)*(1-Math.exp(-T*1.8));const S=27-.45*p;this.camera.position.set(-S*Math.cos(this.cameraYaw),20-.28*p,S*Math.sin(this.cameraYaw)),this.camera.lookAt(0,0,0),this.stands.update(T,this.camera),n.cameraYaw=this.cameraYaw;const g=i&&n.inPowerWindow()&&(n.awaitUserServe||n.ball.live);for(const[R,f]of n.players.entries()){const{model:o,shadow:M,marker:b,aura:x}=this.playerMeshes[R];if(o.root.visible=M.visible=b.visible=!f.inactive,f.inactive){x.mesh.visible=!1;continue}o.root.position.set(f.x,.09+f.y,f.z);const D=f===n.controlled&&!n.liberoOff,w=n.flight,I=w?n.clock-w.started:1/0,G=(w==null?void 0:w.comet)&&w.playerId===f.id&&I<.26,m=G?w.special?"blue":"gold":D&&g?"gold":f.recoil?"violet":null;o.setUniform(n.teams[f.team],f.athleteId,f.role==="Líbero"),o.update(f,{dt:f===u?r:T,time:n.clock,frozenHit:f===u,flight:w,clock:n.clock}),x.update(o.root,this.camera,t===null?m:null,a/1e3,G?Math.min(1,(.26-I)*8):.87),M.position.set(f.x,.1,f.z),M.scale.setScalar(o.root.scale.x*(1-f.y*.12)),b.position.set(f.x,.11,f.z),b.scale.setScalar(D?1.2:.81),b.material.color.set(D?16764035:n.teams[f.team].primary),b.material.opacity=D?1:.64}this.updateBallModel(n);const y=n.displayAim();this.aim.position.set(y.x,.1,y.z),this.aim.material.color.set(n.aimValid(y)?16774375:16743024),this.updateShotPreview(n),this.updateSetIndicator(n),this.tacticalOverlay.update(n),this.updateWarmupArt(n,t,r),this.updateCoachSpeech(n,t!==null),this.powerEffects.update(n,r),this.renderer.render(this.scene,this.camera)}updateShotPreview(n){const t=n.specialCutIn?null:n.previewShot(),i=[];if(t){const{destination:a,duration:r,gravity:l}=t,s=t.origin||n.ball;if(l===0){const p=t.previewEnd??a;i.push(new Me(s.x,s.y,s.z),new Me(p.x,p.y,p.z))}else for(let p=0;p<=li;p++){const u=p/li;i.push(new Me(s.x+(a.x-s.x)*u,s.y+(a.y-s.y)*u+.5*l*r*r*u*(1-u),s.z+(a.z-s.z)*u))}}i.length&&this.line.geometry.setFromPoints(i),this.line.geometry.setDrawRange(0,i.length)}}export{yr as View};
