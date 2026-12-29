import{y as ga,z as Ut,g as Ir,C as ke,J as yr,V as Oe,K as va,U as pt,W as qn,X as an,Y as Ei,Z as qt,_ as nt,$ as tn,a0 as Rn,a1 as Bt,c as Rt,a2 as Et,a3 as on,a4 as bn,a5 as Ea,a6 as Sa,v as ct,n as _n,a7 as Ma,a8 as wn,a9 as bt,aa as En,ab as oi,ac as sn,ad as cn,ae as Nr,af as Ta,ag as zt,ah as Sn,ai as xa,aj as Aa,ak as Jt,al as Ra,am as ba,an as Ca,ao as Pa,ap as Ua,aq as La,ar as Da,as as wa,at as Ia,au as ya,av as Na,aw as Oa,ax as Fa,ay as Ba,az as Ga,aA as Ha,aB as Va,aC as ka,aD as In,aE as Xt,aF as dn,aG as za,N as Kt,aH as Wa,aI as Xa,aJ as Ya,aK as Ka,aL as Or,aM as qa,aN as $a,aO as Za,s as Qa,aP as Be,aQ as Ja,aR as ja,aS as eo,S as Gt,a as si,B as rn,b as Ct,aT as Fr,aU as Ft,aV as At,aW as Mn,aX as Br,aY as Gr,aZ as Hr,P as Vr,a_ as to,a$ as no,b0 as io,b1 as ro,b2 as kr,b3 as Ot,b4 as ao,b5 as oo,b6 as zr,b7 as Wr,b8 as so,b9 as Xr,ba as Yr,bb as yn,bc as Nn,bd as On,be as Fn,bf as Ke,bg as Si,bh as Mi,bi as Ti,bj as xi,bk as Ai,bl as Ri,bm as bi,bn as Ci,bo as Pi,bp as Ui,bq as Li,br as Di,bs as wi,bt as Ii,bu as yi,bv as Ni,bw as Oi,bx as Fi,by as Bi,bz as Gi,bA as Hi,bB as Vi,bC as ki,bD as zi,bE as Wi,bF as Xi,bG as Yi,bH as Ki,bI as $n,bJ as Zn,bK as Qn,bL as Jn,bM as jn,bN as ei,bO as ti,bP as co,bQ as qi,bR as lo,bS as gn,bT as fo,bU as $i,bV as Zi,A as Qi,bW as ni,bX as ii,bY as uo,bZ as Kr,b_ as po,b$ as Cn,c0 as ho,c1 as mo,c2 as qr,u as ci,c3 as Ji,E as $r,c4 as ji,c5 as Zr,c6 as ln,c7 as $t,x as _o,d as go,c8 as vo,c9 as Eo,ca as So,cb as er,cc as dt,cd as Mo,o as To,ce as xo,cf as Ao,cg as Ro,ch as bo,ci as Co,cj as Po,ck as Uo,cl as Lo,cm as Do,cn as wo,co as Io,cp as yo,cq as No,cr as Oo,cs as Fo,ct as Bo,f as Go,l as Qr,G as Bn,cu as Ho,cv as Vo,M as Jr,cw as jr}from"./three.core-Dulpyh04.js";import{w as ea}from"./index-0W99HJvR.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ta(){let e=null,n=!1,t=null,i=null;function o(a,d){t(a,d),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function ko(e){const n=new WeakMap;function t(u,M){const _=u.array,m=u.usage,g=_.byteLength,S=e.createBuffer();e.bindBuffer(M,S),e.bufferData(M,_,m),u.onUploadCallback();let v;if(_ instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&_ instanceof Float16Array)v=e.HALF_FLOAT;else if(_ instanceof Uint16Array)u.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(_ instanceof Int16Array)v=e.SHORT;else if(_ instanceof Uint32Array)v=e.UNSIGNED_INT;else if(_ instanceof Int32Array)v=e.INT;else if(_ instanceof Int8Array)v=e.BYTE;else if(_ instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:S,type:v,bytesPerElement:_.BYTES_PER_ELEMENT,version:u.version,size:g}}function i(u,M,_){const m=M.array,g=M.updateRanges;if(e.bindBuffer(_,u),g.length===0)e.bufferSubData(_,0,m);else{g.sort((v,w)=>v.start-w.start);let S=0;for(let v=1;v<g.length;v++){const w=g[S],b=g[v];b.start<=w.start+w.count+1?w.count=Math.max(w.count,b.start+b.count-w.start):(++S,g[S]=b)}g.length=S+1;for(let v=0,w=g.length;v<w;v++){const b=g[v];e.bufferSubData(_,b.start*m.BYTES_PER_ELEMENT,m,b.start,b.count)}M.clearUpdateRanges()}M.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const M=n.get(u);M&&(e.deleteBuffer(M.buffer),n.delete(u))}function d(u,M){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=n.get(u);(!m||m.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const _=n.get(u);if(_===void 0)n.set(u,t(u,M));else if(_.version<u.version){if(_.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(_.buffer,u,M),_.version=u.version}}return{get:o,remove:a,update:d}}var zo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wo=`#ifdef USE_ALPHAHASH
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
#endif`,Xo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ko=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$o=`#ifdef USE_AOMAP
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
#endif`,Zo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qo=`#ifdef USE_BATCHING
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
#endif`,Jo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,es=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ts=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ns=`#ifdef USE_IRIDESCENCE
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
#endif`,is=`#ifdef USE_BUMPMAP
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
#endif`,rs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,as=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,os=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ss=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cs=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ls=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,us=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ds=`#define PI 3.141592653589793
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
} // validated`,ps=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hs=`vec3 transformedNormal = objectNormal;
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
#endif`,ms=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_s=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Es="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ss=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ms=`#ifdef USE_ENVMAP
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
#endif`,Ts=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xs=`#ifdef USE_ENVMAP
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
#endif`,As=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rs=`#ifdef USE_ENVMAP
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
#endif`,bs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ps=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Us=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ls=`#ifdef USE_GRADIENTMAP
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
}`,Ds=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ws=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Is=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ys=`uniform bool receiveShadow;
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
#endif`,Ns=`#ifdef USE_ENVMAP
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
#endif`,Os=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hs=`PhysicalMaterial material;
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
#endif`,Vs=`struct PhysicalMaterial {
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
}`,ks=`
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
#endif`,zs=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ws=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ys=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ks=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$s=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zs=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Js=`#if defined( USE_POINTS_UV )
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
#endif`,js=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ec=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ic=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rc=`#ifdef USE_MORPHTARGETS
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
#endif`,ac=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uc=`#ifdef USE_NORMALMAP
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
#endif`,dc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_c=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ec=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ac=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cc=`float getShadowMask() {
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
}`,Pc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uc=`#ifdef USE_SKINNING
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
#endif`,Lc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dc=`#ifdef USE_SKINNING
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
#endif`,wc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ic=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oc=`#ifdef USE_TRANSMISSION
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
#endif`,Fc=`#ifdef USE_TRANSMISSION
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
#endif`,Bc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zc=`uniform sampler2D t2D;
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
}`,Wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qc=`#include <common>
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
}`,$c=`#if DEPTH_PACKING == 3200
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
}`,Zc=`#define DISTANCE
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
}`,Qc=`#define DISTANCE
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
}`,Jc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,el=`uniform float scale;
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
}`,tl=`uniform vec3 diffuse;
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
}`,nl=`#include <common>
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
}`,il=`uniform vec3 diffuse;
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
}`,rl=`#define LAMBERT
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
}`,al=`#define LAMBERT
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
}`,ol=`#define MATCAP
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
}`,sl=`#define MATCAP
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
}`,cl=`#define NORMAL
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
}`,ll=`#define NORMAL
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
}`,fl=`#define PHONG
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
}`,ul=`#define PHONG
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
}`,dl=`#define STANDARD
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
}`,pl=`#define STANDARD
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
}`,hl=`#define TOON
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
}`,ml=`#define TOON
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
}`,_l=`uniform float size;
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
}`,gl=`uniform vec3 diffuse;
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
}`,vl=`#include <common>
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
}`,El=`uniform vec3 color;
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
}`,Sl=`uniform float rotation;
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
}`,Ml=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:zo,alphahash_pars_fragment:Wo,alphamap_fragment:Xo,alphamap_pars_fragment:Yo,alphatest_fragment:Ko,alphatest_pars_fragment:qo,aomap_fragment:$o,aomap_pars_fragment:Zo,batching_pars_vertex:Qo,batching_vertex:Jo,begin_vertex:jo,beginnormal_vertex:es,bsdfs:ts,iridescence_fragment:ns,bumpmap_pars_fragment:is,clipping_planes_fragment:rs,clipping_planes_pars_fragment:as,clipping_planes_pars_vertex:os,clipping_planes_vertex:ss,color_fragment:cs,color_pars_fragment:ls,color_pars_vertex:fs,color_vertex:us,common:ds,cube_uv_reflection_fragment:ps,defaultnormal_vertex:hs,displacementmap_pars_vertex:ms,displacementmap_vertex:_s,emissivemap_fragment:gs,emissivemap_pars_fragment:vs,colorspace_fragment:Es,colorspace_pars_fragment:Ss,envmap_fragment:Ms,envmap_common_pars_fragment:Ts,envmap_pars_fragment:xs,envmap_pars_vertex:As,envmap_physical_pars_fragment:Ns,envmap_vertex:Rs,fog_vertex:bs,fog_pars_vertex:Cs,fog_fragment:Ps,fog_pars_fragment:Us,gradientmap_pars_fragment:Ls,lightmap_pars_fragment:Ds,lights_lambert_fragment:ws,lights_lambert_pars_fragment:Is,lights_pars_begin:ys,lights_toon_fragment:Os,lights_toon_pars_fragment:Fs,lights_phong_fragment:Bs,lights_phong_pars_fragment:Gs,lights_physical_fragment:Hs,lights_physical_pars_fragment:Vs,lights_fragment_begin:ks,lights_fragment_maps:zs,lights_fragment_end:Ws,logdepthbuf_fragment:Xs,logdepthbuf_pars_fragment:Ys,logdepthbuf_pars_vertex:Ks,logdepthbuf_vertex:qs,map_fragment:$s,map_pars_fragment:Zs,map_particle_fragment:Qs,map_particle_pars_fragment:Js,metalnessmap_fragment:js,metalnessmap_pars_fragment:ec,morphinstance_vertex:tc,morphcolor_vertex:nc,morphnormal_vertex:ic,morphtarget_pars_vertex:rc,morphtarget_vertex:ac,normal_fragment_begin:oc,normal_fragment_maps:sc,normal_pars_fragment:cc,normal_pars_vertex:lc,normal_vertex:fc,normalmap_pars_fragment:uc,clearcoat_normal_fragment_begin:dc,clearcoat_normal_fragment_maps:pc,clearcoat_pars_fragment:hc,iridescence_pars_fragment:mc,opaque_fragment:_c,packing:gc,premultiplied_alpha_fragment:vc,project_vertex:Ec,dithering_fragment:Sc,dithering_pars_fragment:Mc,roughnessmap_fragment:Tc,roughnessmap_pars_fragment:xc,shadowmap_pars_fragment:Ac,shadowmap_pars_vertex:Rc,shadowmap_vertex:bc,shadowmask_pars_fragment:Cc,skinbase_vertex:Pc,skinning_pars_vertex:Uc,skinning_vertex:Lc,skinnormal_vertex:Dc,specularmap_fragment:wc,specularmap_pars_fragment:Ic,tonemapping_fragment:yc,tonemapping_pars_fragment:Nc,transmission_fragment:Oc,transmission_pars_fragment:Fc,uv_pars_fragment:Bc,uv_pars_vertex:Gc,uv_vertex:Hc,worldpos_vertex:Vc,background_vert:kc,background_frag:zc,backgroundCube_vert:Wc,backgroundCube_frag:Xc,cube_vert:Yc,cube_frag:Kc,depth_vert:qc,depth_frag:$c,distanceRGBA_vert:Zc,distanceRGBA_frag:Qc,equirect_vert:Jc,equirect_frag:jc,linedashed_vert:el,linedashed_frag:tl,meshbasic_vert:nl,meshbasic_frag:il,meshlambert_vert:rl,meshlambert_frag:al,meshmatcap_vert:ol,meshmatcap_frag:sl,meshnormal_vert:cl,meshnormal_frag:ll,meshphong_vert:fl,meshphong_frag:ul,meshphysical_vert:dl,meshphysical_frag:pl,meshtoon_vert:hl,meshtoon_frag:ml,points_vert:_l,points_frag:gl,shadow_vert:vl,shadow_frag:El,sprite_vert:Sl,sprite_frag:Ml},ie={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Tt={basic:{uniforms:dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:dt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:dt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:dt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:dt([ie.points,ie.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:dt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:dt([ie.common,ie.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:dt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:dt([ie.sprite,ie.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:dt([ie.common,ie.displacementmap,{referencePosition:{value:new Oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:dt([ie.lights,ie.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Tt.physical={uniforms:dt([Tt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const pn={r:0,b:0,g:0},wt=new $r,Tl=new an;function xl(e,n,t,i,o,a,d){const u=new ke(0);let M=a===!0?0:1,_,m,g=null,S=0,v=null;function w(U){let T=U.isScene===!0?U.background:null;return T&&T.isTexture&&(T=(U.backgroundBlurriness>0?t:n).get(T)),T}function b(U){let T=!1;const F=w(U);F===null?r(u,M):F&&F.isColor&&(r(F,1),T=!0);const L=e.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,d):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,d),(e.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function l(U,T){const F=w(T);F&&(F.isCubeTexture||F.mapping===Cn)?(m===void 0&&(m=new Ct(new ci(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Ji(Tt.backgroundCube.uniforms),vertexShader:Tt.backgroundCube.vertexShader,fragmentShader:Tt.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(L,O,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),wt.copy(T.backgroundRotation),wt.x*=-1,wt.y*=-1,wt.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(wt.y*=-1,wt.z*=-1),m.material.uniforms.envMap.value=F,m.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Tl.makeRotationFromEuler(wt)),m.material.toneMapped=nt.getTransfer(F.colorSpace)!==Ke,(g!==F||S!==F.version||v!==e.toneMapping)&&(m.material.needsUpdate=!0,g=F,S=F.version,v=e.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null)):F&&F.isTexture&&(_===void 0&&(_=new Ct(new Vr(2,2),new Gt({name:"BackgroundMaterial",uniforms:Ji(Tt.background.uniforms),vertexShader:Tt.background.vertexShader,fragmentShader:Tt.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(_)),_.material.uniforms.t2D.value=F,_.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,_.material.toneMapped=nt.getTransfer(F.colorSpace)!==Ke,F.matrixAutoUpdate===!0&&F.updateMatrix(),_.material.uniforms.uvTransform.value.copy(F.matrix),(g!==F||S!==F.version||v!==e.toneMapping)&&(_.material.needsUpdate=!0,g=F,S=F.version,v=e.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null))}function r(U,T){U.getRGB(pn,qr(e)),i.buffers.color.setClear(pn.r,pn.g,pn.b,T,d)}function x(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return u},setClearColor:function(U,T=1){u.set(U),M=T,r(u,M)},getClearAlpha:function(){return M},setClearAlpha:function(U){M=U,r(u,M)},render:b,addToRenderList:l,dispose:x}}function Al(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=S(null);let a=o,d=!1;function u(f,R,I,W,Y){let K=!1;const V=g(W,I,R);a!==V&&(a=V,_(a.object)),K=v(f,W,I,Y),K&&w(f,W,I,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(K||d)&&(d=!1,T(f,R,I,W),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function M(){return e.createVertexArray()}function _(f){return e.bindVertexArray(f)}function m(f){return e.deleteVertexArray(f)}function g(f,R,I){const W=I.wireframe===!0;let Y=i[f.id];Y===void 0&&(Y={},i[f.id]=Y);let K=Y[R.id];K===void 0&&(K={},Y[R.id]=K);let V=K[W];return V===void 0&&(V=S(M()),K[W]=V),V}function S(f){const R=[],I=[],W=[];for(let Y=0;Y<t;Y++)R[Y]=0,I[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:W,object:f,attributes:{},index:null}}function v(f,R,I,W){const Y=a.attributes,K=R.attributes;let V=0;const te=I.getAttributes();for(const H in te)if(te[H].location>=0){const Te=Y[H];let De=K[H];if(De===void 0&&(H==="instanceMatrix"&&f.instanceMatrix&&(De=f.instanceMatrix),H==="instanceColor"&&f.instanceColor&&(De=f.instanceColor)),Te===void 0||Te.attribute!==De||De&&Te.data!==De.data)return!0;V++}return a.attributesNum!==V||a.index!==W}function w(f,R,I,W){const Y={},K=R.attributes;let V=0;const te=I.getAttributes();for(const H in te)if(te[H].location>=0){let Te=K[H];Te===void 0&&(H==="instanceMatrix"&&f.instanceMatrix&&(Te=f.instanceMatrix),H==="instanceColor"&&f.instanceColor&&(Te=f.instanceColor));const De={};De.attribute=Te,Te&&Te.data&&(De.data=Te.data),Y[H]=De,V++}a.attributes=Y,a.attributesNum=V,a.index=W}function b(){const f=a.newAttributes;for(let R=0,I=f.length;R<I;R++)f[R]=0}function l(f){r(f,0)}function r(f,R){const I=a.newAttributes,W=a.enabledAttributes,Y=a.attributeDivisors;I[f]=1,W[f]===0&&(e.enableVertexAttribArray(f),W[f]=1),Y[f]!==R&&(e.vertexAttribDivisor(f,R),Y[f]=R)}function x(){const f=a.newAttributes,R=a.enabledAttributes;for(let I=0,W=R.length;I<W;I++)R[I]!==f[I]&&(e.disableVertexAttribArray(I),R[I]=0)}function U(f,R,I,W,Y,K,V){V===!0?e.vertexAttribIPointer(f,R,I,Y,K):e.vertexAttribPointer(f,R,I,W,Y,K)}function T(f,R,I,W){b();const Y=W.attributes,K=I.getAttributes(),V=R.defaultAttributeValues;for(const te in K){const H=K[te];if(H.location>=0){let ge=Y[te];if(ge===void 0&&(te==="instanceMatrix"&&f.instanceMatrix&&(ge=f.instanceMatrix),te==="instanceColor"&&f.instanceColor&&(ge=f.instanceColor)),ge!==void 0){const Te=ge.normalized,De=ge.itemSize,Ge=n.get(ge);if(Ge===void 0)continue;const et=Ge.buffer,Je=Ge.type,ze=Ge.bytesPerElement,z=Je===e.INT||Je===e.UNSIGNED_INT||ge.gpuType===kr;if(ge.isInterleavedBufferAttribute){const $=ge.data,le=$.stride,Ce=ge.offset;if($.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)r(H.location+Ee,$.meshPerAttribute);f.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)l(H.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,et);for(let Ee=0;Ee<H.locationSize;Ee++)U(H.location+Ee,De/H.locationSize,Je,Te,le*ze,(Ce+De/H.locationSize*Ee)*ze,z)}else{if(ge.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)r(H.location+$,ge.meshPerAttribute);f.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let $=0;$<H.locationSize;$++)l(H.location+$);e.bindBuffer(e.ARRAY_BUFFER,et);for(let $=0;$<H.locationSize;$++)U(H.location+$,De/H.locationSize,Je,Te,De*ze,De/H.locationSize*$*ze,z)}}else if(V!==void 0){const Te=V[te];if(Te!==void 0)switch(Te.length){case 2:e.vertexAttrib2fv(H.location,Te);break;case 3:e.vertexAttrib3fv(H.location,Te);break;case 4:e.vertexAttrib4fv(H.location,Te);break;default:e.vertexAttrib1fv(H.location,Te)}}}}x()}function F(){k();for(const f in i){const R=i[f];for(const I in R){const W=R[I];for(const Y in W)m(W[Y].object),delete W[Y];delete R[I]}delete i[f]}}function L(f){if(i[f.id]===void 0)return;const R=i[f.id];for(const I in R){const W=R[I];for(const Y in W)m(W[Y].object),delete W[Y];delete R[I]}delete i[f.id]}function O(f){for(const R in i){const I=i[R];if(I[f.id]===void 0)continue;const W=I[f.id];for(const Y in W)m(W[Y].object),delete W[Y];delete I[f.id]}}function k(){h(),d=!0,a!==o&&(a=o,_(a.object))}function h(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:k,resetDefaultState:h,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:b,enableAttribute:l,disableUnusedAttributes:x}}function Rl(e,n,t){let i;function o(_){i=_}function a(_,m){e.drawArrays(i,_,m),t.update(m,i,1)}function d(_,m,g){g!==0&&(e.drawArraysInstanced(i,_,m,g),t.update(m,i,g))}function u(_,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,_,0,m,0,g);let v=0;for(let w=0;w<g;w++)v+=m[w];t.update(v,i,1)}function M(_,m,g,S){if(g===0)return;const v=n.get("WEBGL_multi_draw");if(v===null)for(let w=0;w<_.length;w++)d(_[w],m[w],S[w]);else{v.multiDrawArraysInstancedWEBGL(i,_,0,m,0,S,0,g);let w=0;for(let b=0;b<g;b++)w+=m[b]*S[b];t.update(w,i,1)}}this.setMode=o,this.render=a,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=M}function bl(e,n,t,i){let o;function a(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(O){return!(O!==bt&&i.convert(O)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(O){const k=O===Rn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(O!==Bt&&i.convert(O)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ot&&!k)}function M(O){if(O==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=t.precision!==void 0?t.precision:"highp";const m=M(_);m!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",m,"instead."),_=m);const g=t.logarithmicDepthBuffer===!0,S=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),U=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=w>0,L=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:M,textureFormatReadable:d,textureTypeReadable:u,precision:_,logarithmicDepthBuffer:g,reversedDepthBuffer:S,maxTextures:v,maxVertexTextures:w,maxTextureSize:b,maxCubemapSize:l,maxAttributes:r,maxVertexUniforms:x,maxVaryings:U,maxFragmentUniforms:T,vertexTextures:F,maxSamples:L}}function Cl(e){const n=this;let t=null,i=0,o=!1,a=!1;const d=new Qa,u=new Be,M={value:null,needsUpdate:!1};this.uniform=M,this.numPlanes=0,this.numIntersection=0,this.init=function(g,S){const v=g.length!==0||S||i!==0||o;return o=S,i=g.length,v},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,S){t=m(g,S,0)},this.setState=function(g,S,v){const w=g.clippingPlanes,b=g.clipIntersection,l=g.clipShadows,r=e.get(g);if(!o||w===null||w.length===0||a&&!l)a?m(null):_();else{const x=a?0:i,U=x*4;let T=r.clippingState||null;M.value=T,T=m(w,S,U,v);for(let F=0;F!==U;++F)T[F]=t[F];r.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function _(){M.value!==t&&(M.value=t,M.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(g,S,v,w){const b=g!==null?g.length:0;let l=null;if(b!==0){if(l=M.value,w!==!0||l===null){const r=v+b*4,x=S.matrixWorldInverse;u.getNormalMatrix(x),(l===null||l.length<r)&&(l=new Float32Array(r));for(let U=0,T=v;U!==b;++U,T+=4)d.copy(g[U]).applyMatrix4(x,u),d.normal.toArray(l,T),l[T+3]=d.constant}M.value=l,M.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,l}}function Pl(e){let n=new WeakMap;function t(d,u){return u===ni?d.mapping=ln:u===ii&&(d.mapping=$t),d}function i(d){if(d&&d.isTexture){const u=d.mapping;if(u===ni||u===ii)if(n.has(d)){const M=n.get(d).texture;return t(M,d.mapping)}else{const M=d.image;if(M&&M.height>0){const _=new uo(M.height);return _.fromEquirectangularTexture(e,d),n.set(d,_),d.addEventListener("dispose",o),t(_.texture,d.mapping)}else return null}}return d}function o(d){const u=d.target;u.removeEventListener("dispose",o);const M=n.get(u);M!==void 0&&(n.delete(u),M.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const Yt=4,tr=[.125,.215,.35,.446,.526,.582],Nt=20,Gn=new _o,nr=new ke;let Hn=null,Vn=0,kn=0,zn=!1;const yt=(1+Math.sqrt(5))/2,Vt=1/yt,ir=[new Oe(-yt,Vt,0),new Oe(yt,Vt,0),new Oe(-Vt,0,yt),new Oe(Vt,0,yt),new Oe(0,yt,-Vt),new Oe(0,yt,Vt),new Oe(-1,1,-1),new Oe(1,1,-1),new Oe(-1,1,1),new Oe(1,1,1)],Ul=new Oe;class rr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100,a={}){const{size:d=256,position:u=Ul}=a;Hn=this._renderer.getRenderTarget(),Vn=this._renderer.getActiveCubeFace(),kn=this._renderer.getActiveMipmapLevel(),zn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const M=this._allocateTargets();return M.depthBuffer=!0,this._sceneToCubeUV(n,i,o,M,u),t>0&&this._blur(M,0,0,t),this._applyPMREM(M),this._cleanup(M),M}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=or(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Hn,Vn,kn),this._renderer.xr.enabled=zn,n.scissorTest=!1,hn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===ln||n.mapping===$t?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Hn=this._renderer.getRenderTarget(),Vn=this._renderer.getActiveCubeFace(),kn=this._renderer.getActiveMipmapLevel(),zn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Rn,format:bt,colorSpace:bn,depthBuffer:!1},o=ar(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ar(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ll(a)),this._blurMaterial=Dl(a,n,t)}return o}_compileMaterial(n){const t=new Ct(this._lodPlanes[0],n);this._renderer.compile(t,Gn)}_sceneToCubeUV(n,t,i,o,a){const M=new _n(90,1,t,i),_=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,S=g.autoClear,v=g.toneMapping;g.getClearColor(nr),g.toneMapping=Ut,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(o),g.clearDepth(),g.setRenderTarget(null));const b=new go({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),l=new Ct(new ci,b);let r=!1;const x=n.background;x?x.isColor&&(b.color.copy(x),n.background=null,r=!0):(b.color.copy(nr),r=!0);for(let U=0;U<6;U++){const T=U%3;T===0?(M.up.set(0,_[U],0),M.position.set(a.x,a.y,a.z),M.lookAt(a.x+m[U],a.y,a.z)):T===1?(M.up.set(0,0,_[U]),M.position.set(a.x,a.y,a.z),M.lookAt(a.x,a.y+m[U],a.z)):(M.up.set(0,_[U],0),M.position.set(a.x,a.y,a.z),M.lookAt(a.x,a.y,a.z+m[U]));const F=this._cubeSize;hn(o,T*F,U>2?F:0,F,F),g.setRenderTarget(o),r&&g.render(l,M),g.render(n,M)}l.geometry.dispose(),l.material.dispose(),g.toneMapping=v,g.autoClear=S,n.background=x}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===ln||n.mapping===$t;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=sr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=or());const a=o?this._cubemapMaterial:this._equirectMaterial,d=new Ct(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=n;const M=this._cubeSize;hn(t,0,0,3*M,2*M),i.setRenderTarget(t),i.render(d,Gn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const d=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=ir[(o-a-1)%ir.length];this._blur(n,a-1,a,d,u)}t.autoClear=i}_blur(n,t,i,o,a){const d=this._pingPongRenderTarget;this._halfBlur(n,d,t,i,o,"latitudinal",a),this._halfBlur(d,n,i,i,o,"longitudinal",a)}_halfBlur(n,t,i,o,a,d,u){const M=this._renderer,_=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Ct(this._lodPlanes[o],_),S=_.uniforms,v=this._sizeLods[i]-1,w=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*Nt-1),b=a/w,l=isFinite(a)?1+Math.floor(m*b):Nt;l>Nt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${Nt}`);const r=[];let x=0;for(let O=0;O<Nt;++O){const k=O/b,h=Math.exp(-k*k/2);r.push(h),O===0?x+=h:O<l&&(x+=2*h)}for(let O=0;O<r.length;O++)r[O]=r[O]/x;S.envMap.value=n.texture,S.samples.value=l,S.weights.value=r,S.latitudinal.value=d==="latitudinal",u&&(S.poleAxis.value=u);const{_lodMax:U}=this;S.dTheta.value=w,S.mipInt.value=U-i;const T=this._sizeLods[o],F=3*T*(o>U-Yt?o-U+Yt:0),L=4*(this._cubeSize-T);hn(t,F,L,3*T,2*T),M.setRenderTarget(t),M.render(g,Gn)}}function Ll(e){const n=[],t=[],i=[];let o=e;const a=e-Yt+1+tr.length;for(let d=0;d<a;d++){const u=Math.pow(2,o);t.push(u);let M=1/u;d>e-Yt?M=tr[d-e+Yt-1]:d===0&&(M=0),i.push(M);const _=1/(u-2),m=-_,g=1+_,S=[m,m,g,m,g,g,m,m,g,g,m,g],v=6,w=6,b=3,l=2,r=1,x=new Float32Array(b*w*v),U=new Float32Array(l*w*v),T=new Float32Array(r*w*v);for(let L=0;L<v;L++){const O=L%3*2/3-1,k=L>2?0:-1,h=[O,k,0,O+2/3,k,0,O+2/3,k+1,0,O,k,0,O+2/3,k+1,0,O,k+1,0];x.set(h,b*w*L),U.set(S,l*w*L);const f=[L,L,L,L,L,L];T.set(f,r*w*L)}const F=new si;F.setAttribute("position",new rn(x,b)),F.setAttribute("uv",new rn(U,l)),F.setAttribute("faceIndex",new rn(T,r)),n.push(F),o>Yt&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function ar(e,n,t){const i=new qt(e,n,t);return i.texture.mapping=Cn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hn(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function Dl(e,n,t){const i=new Float32Array(Nt),o=new Oe(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Nt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:li(),fragmentShader:`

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
		`,blending:Ft,depthTest:!1,depthWrite:!1})}function or(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:li(),fragmentShader:`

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
		`,blending:Ft,depthTest:!1,depthWrite:!1})}function sr(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:li(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ft,depthTest:!1,depthWrite:!1})}function li(){return`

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
	`}function wl(e){let n=new WeakMap,t=null;function i(u){if(u&&u.isTexture){const M=u.mapping,_=M===ni||M===ii,m=M===ln||M===$t;if(_||m){let g=n.get(u);const S=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==S)return t===null&&(t=new rr(e)),g=_?t.fromEquirectangular(u,g):t.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{const v=u.image;return _&&v&&v.height>0||m&&v&&o(v)?(t===null&&(t=new rr(e)),g=_?t.fromEquirectangular(u):t.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",a),g.texture):null}}}return u}function o(u){let M=0;const _=6;for(let m=0;m<_;m++)u[m]!==void 0&&M++;return M===_}function a(u){const M=u.target;M.removeEventListener("dispose",a);const _=n.get(M);_!==void 0&&(n.delete(M),_.dispose())}function d(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:d}}function Il(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&qn("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function yl(e,n,t,i){const o={},a=new WeakMap;function d(g){const S=g.target;S.index!==null&&n.remove(S.index);for(const w in S.attributes)n.remove(S.attributes[w]);S.removeEventListener("dispose",d),delete o[S.id];const v=a.get(S);v&&(n.remove(v),a.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function u(g,S){return o[S.id]===!0||(S.addEventListener("dispose",d),o[S.id]=!0,t.memory.geometries++),S}function M(g){const S=g.attributes;for(const v in S)n.update(S[v],e.ARRAY_BUFFER)}function _(g){const S=[],v=g.index,w=g.attributes.position;let b=0;if(v!==null){const x=v.array;b=v.version;for(let U=0,T=x.length;U<T;U+=3){const F=x[U+0],L=x[U+1],O=x[U+2];S.push(F,L,L,O,O,F)}}else if(w!==void 0){const x=w.array;b=w.version;for(let U=0,T=x.length/3-1;U<T;U+=3){const F=U+0,L=U+1,O=U+2;S.push(F,L,L,O,O,F)}}else return;const l=new(So(S)?vo:Eo)(S,1);l.version=b;const r=a.get(g);r&&n.remove(r),a.set(g,l)}function m(g){const S=a.get(g);if(S){const v=g.index;v!==null&&S.version<v.version&&_(g)}else _(g);return a.get(g)}return{get:u,update:M,getWireframeAttribute:m}}function Nl(e,n,t){let i;function o(S){i=S}let a,d;function u(S){a=S.type,d=S.bytesPerElement}function M(S,v){e.drawElements(i,v,a,S*d),t.update(v,i,1)}function _(S,v,w){w!==0&&(e.drawElementsInstanced(i,v,a,S*d,w),t.update(v,i,w))}function m(S,v,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,S,0,w);let l=0;for(let r=0;r<w;r++)l+=v[r];t.update(l,i,1)}function g(S,v,w,b){if(w===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let r=0;r<S.length;r++)_(S[r]/d,v[r],b[r]);else{l.multiDrawElementsInstancedWEBGL(i,v,0,a,S,0,b,0,w);let r=0;for(let x=0;x<w;x++)r+=v[x]*b[x];t.update(r,i,1)}}this.setMode=o,this.setIndex=u,this.render=M,this.renderInstances=_,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function Ol(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,d,u){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=u*(a/3);break;case e.LINES:t.lines+=u*(a/2);break;case e.LINE_STRIP:t.lines+=u*(a-1);break;case e.LINE_LOOP:t.lines+=u*a;break;case e.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Fl(e,n,t){const i=new WeakMap,o=new pt;function a(d,u,M){const _=d.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0;let S=i.get(u);if(S===void 0||S.count!==g){let h=function(){O.dispose(),i.delete(u),u.removeEventListener("dispose",h)};S!==void 0&&S.texture.dispose();const v=u.morphAttributes.position!==void 0,w=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,l=u.morphAttributes.position||[],r=u.morphAttributes.normal||[],x=u.morphAttributes.color||[];let U=0;v===!0&&(U=1),w===!0&&(U=2),b===!0&&(U=3);let T=u.attributes.position.count*U,F=1;T>n.maxTextureSize&&(F=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const L=new Float32Array(T*F*4*g),O=new Kr(L,T,F,g);O.type=Ot,O.needsUpdate=!0;const k=U*4;for(let f=0;f<g;f++){const R=l[f],I=r[f],W=x[f],Y=T*F*4*f;for(let K=0;K<R.count;K++){const V=K*k;v===!0&&(o.fromBufferAttribute(R,K),L[Y+V+0]=o.x,L[Y+V+1]=o.y,L[Y+V+2]=o.z,L[Y+V+3]=0),w===!0&&(o.fromBufferAttribute(I,K),L[Y+V+4]=o.x,L[Y+V+5]=o.y,L[Y+V+6]=o.z,L[Y+V+7]=0),b===!0&&(o.fromBufferAttribute(W,K),L[Y+V+8]=o.x,L[Y+V+9]=o.y,L[Y+V+10]=o.z,L[Y+V+11]=W.itemSize===4?o.w:1)}}S={count:g,texture:O,size:new ct(T,F)},i.set(u,S),u.addEventListener("dispose",h)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)M.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let v=0;for(let b=0;b<_.length;b++)v+=_[b];const w=u.morphTargetsRelative?1:1-v;M.getUniforms().setValue(e,"morphTargetBaseInfluence",w),M.getUniforms().setValue(e,"morphTargetInfluences",_)}M.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),M.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:a}}function Bl(e,n,t,i){let o=new WeakMap;function a(M){const _=i.render.frame,m=M.geometry,g=n.get(M,m);if(o.get(g)!==_&&(n.update(g),o.set(g,_)),M.isInstancedMesh&&(M.hasEventListener("dispose",u)===!1&&M.addEventListener("dispose",u),o.get(M)!==_&&(t.update(M.instanceMatrix,e.ARRAY_BUFFER),M.instanceColor!==null&&t.update(M.instanceColor,e.ARRAY_BUFFER),o.set(M,_))),M.isSkinnedMesh){const S=M.skeleton;o.get(S)!==_&&(S.update(),o.set(S,_))}return g}function d(){o=new WeakMap}function u(M){const _=M.target;_.removeEventListener("dispose",u),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:a,dispose:d}}const na=new wo,cr=new Nr(1,1),ia=new Kr,ra=new Do,aa=new Lo,lr=[],fr=[],ur=new Float32Array(16),dr=new Float32Array(9),pr=new Float32Array(4);function Zt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let a=lr[o];if(a===void 0&&(a=new Float32Array(o),lr[o]=a),n!==0){i.toArray(a,0);for(let d=1,u=0;d!==n;++d)u+=t,e[d].toArray(a,u)}return a}function rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function at(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Pn(e,n){let t=fr[n];t===void 0&&(t=new Int32Array(n),fr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Gl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Hl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2fv(this.addr,n),at(t,n)}}function Vl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(rt(t,n))return;e.uniform3fv(this.addr,n),at(t,n)}}function kl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4fv(this.addr,n),at(t,n)}}function zl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;pr.set(i),e.uniformMatrix2fv(this.addr,!1,pr),at(t,i)}}function Wl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;dr.set(i),e.uniformMatrix3fv(this.addr,!1,dr),at(t,i)}}function Xl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;ur.set(i),e.uniformMatrix4fv(this.addr,!1,ur),at(t,i)}}function Yl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Kl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2iv(this.addr,n),at(t,n)}}function ql(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3iv(this.addr,n),at(t,n)}}function $l(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4iv(this.addr,n),at(t,n)}}function Zl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Ql(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2uiv(this.addr,n),at(t,n)}}function Jl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3uiv(this.addr,n),at(t,n)}}function jl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4uiv(this.addr,n),at(t,n)}}function ef(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let a;this.type===e.SAMPLER_2D_SHADOW?(cr.compareFunction=Or,a=cr):a=na,t.setTexture2D(n||a,o)}function tf(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||ra,o)}function nf(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||aa,o)}function rf(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||ia,o)}function af(e){switch(e){case 5126:return Gl;case 35664:return Hl;case 35665:return Vl;case 35666:return kl;case 35674:return zl;case 35675:return Wl;case 35676:return Xl;case 5124:case 35670:return Yl;case 35667:case 35671:return Kl;case 35668:case 35672:return ql;case 35669:case 35673:return $l;case 5125:return Zl;case 36294:return Ql;case 36295:return Jl;case 36296:return jl;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return rf}}function of(e,n){e.uniform1fv(this.addr,n)}function sf(e,n){const t=Zt(n,this.size,2);e.uniform2fv(this.addr,t)}function cf(e,n){const t=Zt(n,this.size,3);e.uniform3fv(this.addr,t)}function lf(e,n){const t=Zt(n,this.size,4);e.uniform4fv(this.addr,t)}function ff(e,n){const t=Zt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function uf(e,n){const t=Zt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function df(e,n){const t=Zt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function pf(e,n){e.uniform1iv(this.addr,n)}function hf(e,n){e.uniform2iv(this.addr,n)}function mf(e,n){e.uniform3iv(this.addr,n)}function _f(e,n){e.uniform4iv(this.addr,n)}function gf(e,n){e.uniform1uiv(this.addr,n)}function vf(e,n){e.uniform2uiv(this.addr,n)}function Ef(e,n){e.uniform3uiv(this.addr,n)}function Sf(e,n){e.uniform4uiv(this.addr,n)}function Mf(e,n,t){const i=this.cache,o=n.length,a=Pn(t,o);rt(i,a)||(e.uniform1iv(this.addr,a),at(i,a));for(let d=0;d!==o;++d)t.setTexture2D(n[d]||na,a[d])}function Tf(e,n,t){const i=this.cache,o=n.length,a=Pn(t,o);rt(i,a)||(e.uniform1iv(this.addr,a),at(i,a));for(let d=0;d!==o;++d)t.setTexture3D(n[d]||ra,a[d])}function xf(e,n,t){const i=this.cache,o=n.length,a=Pn(t,o);rt(i,a)||(e.uniform1iv(this.addr,a),at(i,a));for(let d=0;d!==o;++d)t.setTextureCube(n[d]||aa,a[d])}function Af(e,n,t){const i=this.cache,o=n.length,a=Pn(t,o);rt(i,a)||(e.uniform1iv(this.addr,a),at(i,a));for(let d=0;d!==o;++d)t.setTexture2DArray(n[d]||ia,a[d])}function Rf(e){switch(e){case 5126:return of;case 35664:return sf;case 35665:return cf;case 35666:return lf;case 35674:return ff;case 35675:return uf;case 35676:return df;case 5124:case 35670:return pf;case 35667:case 35671:return hf;case 35668:case 35672:return mf;case 35669:case 35673:return _f;case 5125:return gf;case 36294:return vf;case 36295:return Ef;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return Tf;case 35680:case 36300:case 36308:case 36293:return xf;case 36289:case 36303:case 36311:case 36292:return Af}}class bf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=af(t.type)}}class Cf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rf(t.type)}}class Pf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let a=0,d=o.length;a!==d;++a){const u=o[a];u.setValue(n,t[u.id],i)}}}const Wn=/(\w+)(\])?(\[|\.)?/g;function hr(e,n){e.seq.push(n),e.map[n.id]=n}function Uf(e,n,t){const i=e.name,o=i.length;for(Wn.lastIndex=0;;){const a=Wn.exec(i),d=Wn.lastIndex;let u=a[1];const M=a[2]==="]",_=a[3];if(M&&(u=u|0),_===void 0||_==="["&&d+2===o){hr(t,_===void 0?new bf(u,e,n):new Cf(u,e,n));break}else{let g=t.map[u];g===void 0&&(g=new Pf(u),hr(t,g)),t=g}}}class vn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=n.getActiveUniform(t,o),d=n.getUniformLocation(t,a.name);Uf(a,d,this)}}setValue(n,t,i,o){const a=this.map[t];a!==void 0&&a.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let a=0,d=t.length;a!==d;++a){const u=t[a],M=i[u.id];M.needsUpdate!==!1&&u.setValue(n,M.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,a=n.length;o!==a;++o){const d=n[o];d.id in t&&i.push(d)}return i}}function mr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Lf=37297;let Df=0;function wf(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let d=o;d<a;d++){const u=d+1;i.push(`${u===n?">":" "} ${u}: ${t[d]}`)}return i.join(`
`)}const _r=new Be;function If(e){nt._getMatrix(_r,nt.workingColorSpace,e);const n=`mat3( ${_r.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(e)){case Zr:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function gr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const d=/ERROR: 0:(\d+)/.exec(a);if(d){const u=parseInt(d[1]);return t.toUpperCase()+`

`+a+`

`+wf(e.getShaderSource(n),u)}else return a}function yf(e,n){const t=If(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nf(e,n){let t;switch(n){case Uo:t="Linear";break;case Po:t="Reinhard";break;case Co:t="Cineon";break;case bo:t="ACESFilmic";break;case Ro:t="AgX";break;case Ao:t="Neutral";break;case xo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mn=new Oe;function Of(){nt.getLuminanceCoefficients(mn);const e=mn.x.toFixed(4),n=mn.y.toFixed(4),t=mn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ff(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nn).join(`
`)}function Bf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Gf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=e.getActiveAttrib(n,o),d=a.name;let u=1;a.type===e.FLOAT_MAT2&&(u=2),a.type===e.FLOAT_MAT3&&(u=3),a.type===e.FLOAT_MAT4&&(u=4),t[d]={type:a.type,location:e.getAttribLocation(n,d),locationSize:u}}return t}function nn(e){return e!==""}function vr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Er(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Hf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ri(e){return e.replace(Hf,kf)}const Vf=new Map;function kf(e,n){let t=Ie[n];if(t===void 0){const i=Vf.get(n);if(i!==void 0)t=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ri(t)}const zf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sr(e){return e.replace(zf,Wf)}function Wf(e,n,t,i){let o="";for(let a=parseInt(n);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Mr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function Xf(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Fr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===To?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===At&&(n="SHADOWMAP_TYPE_VSM"),n}function Yf(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ln:case $t:n="ENVMAP_TYPE_CUBE";break;case Cn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Kf(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case $t:n="ENVMAP_MODE_REFRACTION";break}return n}function qf(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Oo:n="ENVMAP_BLENDING_MULTIPLY";break;case No:n="ENVMAP_BLENDING_MIX";break;case yo:n="ENVMAP_BLENDING_ADD";break}return n}function $f(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Zf(e,n,t,i){const o=e.getContext(),a=t.defines;let d=t.vertexShader,u=t.fragmentShader;const M=Xf(t),_=Yf(t),m=Kf(t),g=qf(t),S=$f(t),v=Ff(t),w=Bf(a),b=o.createProgram();let l,r,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(nn).join(`
`),l.length>0&&(l+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(nn).join(`
`),r.length>0&&(r+=`
`)):(l=[Mr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+M:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nn).join(`
`),r=[Mr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+M:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ut?"#define TONE_MAPPING":"",t.toneMapping!==Ut?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Ut?Nf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,yf("linearToOutputTexel",t.outputColorSpace),Of(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nn).join(`
`)),d=ri(d),d=vr(d,t),d=Er(d,t),u=ri(u),u=vr(u,t),u=Er(u,t),d=Sr(d),u=Sr(u),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,l=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,r=["#define varying in",t.glslVersion===er?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===er?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const U=x+l+d,T=x+r+u,F=mr(o,o.VERTEX_SHADER,U),L=mr(o,o.FRAGMENT_SHADER,T);o.attachShader(b,F),o.attachShader(b,L),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function O(R){if(e.debug.checkShaderErrors){const I=o.getProgramInfoLog(b)||"",W=o.getShaderInfoLog(F)||"",Y=o.getShaderInfoLog(L)||"",K=I.trim(),V=W.trim(),te=Y.trim();let H=!0,ge=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,b,F,L);else{const Te=gr(o,F,"vertex"),De=gr(o,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+K+`
`+Te+`
`+De)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(V===""||te==="")&&(ge=!1);ge&&(R.diagnostics={runnable:H,programLog:K,vertexShader:{log:V,prefix:l},fragmentShader:{log:te,prefix:r}})}o.deleteShader(F),o.deleteShader(L),k=new vn(o,b),h=Gf(o,b)}let k;this.getUniforms=function(){return k===void 0&&O(this),k};let h;this.getAttributes=function(){return h===void 0&&O(this),h};let f=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return f===!1&&(f=o.getProgramParameter(b,Lf)),f},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Df++,this.cacheKey=n,this.usedTimes=1,this.program=b,this.vertexShader=F,this.fragmentShader=L,this}let Qf=0;class Jf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(i),d=this._getShaderCacheForMaterial(n);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(a)===!1&&(d.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new jf(n),t.set(n,i)),i}}class jf{constructor(n){this.id=Qf++,this.code=n,this.usedTimes=0}}function eu(e,n,t,i,o,a,d){const u=new Mo,M=new Jf,_=new Set,m=[],g=o.logarithmicDepthBuffer,S=o.vertexTextures;let v=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(h){return _.add(h),h===0?"uv":`uv${h}`}function l(h,f,R,I,W){const Y=I.fog,K=W.geometry,V=h.isMeshStandardMaterial?I.environment:null,te=(h.isMeshStandardMaterial?t:n).get(h.envMap||V),H=te&&te.mapping===Cn?te.image.height:null,ge=w[h.type];h.precision!==null&&(v=o.getMaxPrecision(h.precision),v!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",v,"instead."));const Te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,De=Te!==void 0?Te.length:0;let Ge=0;K.morphAttributes.position!==void 0&&(Ge=1),K.morphAttributes.normal!==void 0&&(Ge=2),K.morphAttributes.color!==void 0&&(Ge=3);let et,Je,ze,z;if(ge){const He=Tt[ge];et=He.vertexShader,Je=He.fragmentShader}else et=h.vertexShader,Je=h.fragmentShader,M.update(h),ze=M.getVertexShaderID(h),z=M.getFragmentShaderID(h);const $=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),Ce=W.isInstancedMesh===!0,Ee=W.isBatchedMesh===!0,Ne=!!h.map,st=!!h.matcap,E=!!te,qe=!!h.aoMap,Ue=!!h.lightMap,Re=!!h.bumpMap,de=!!h.normalMap,$e=!!h.displacementMap,pe=!!h.emissiveMap,we=!!h.metalnessMap,ot=!!h.roughnessMap,tt=h.anisotropy>0,p=h.clearcoat>0,s=h.dispersion>0,D=h.iridescence>0,G=h.sheen>0,q=h.transmission>0,B=tt&&!!h.anisotropyMap,ve=p&&!!h.clearcoatMap,ee=p&&!!h.clearcoatNormalMap,he=p&&!!h.clearcoatRoughnessMap,me=D&&!!h.iridescenceMap,J=D&&!!h.iridescenceThicknessMap,oe=G&&!!h.sheenColorMap,Ae=G&&!!h.sheenRoughnessMap,_e=!!h.specularMap,re=!!h.specularColorMap,Le=!!h.specularIntensityMap,A=q&&!!h.transmissionMap,j=q&&!!h.thicknessMap,ne=!!h.gradientMap,ce=!!h.alphaMap,Z=h.alphaTest>0,X=!!h.alphaHash,ue=!!h.extensions;let Pe=Ut;h.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pe=e.toneMapping);const Xe={shaderID:ge,shaderType:h.type,shaderName:h.name,vertexShader:et,fragmentShader:Je,defines:h.defines,customVertexShaderID:ze,customFragmentShaderID:z,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:v,batching:Ee,batchingColor:Ee&&W._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&W.instanceColor!==null,instancingMorph:Ce&&W.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:bn,alphaToCoverage:!!h.alphaToCoverage,map:Ne,matcap:st,envMap:E,envMapMode:E&&te.mapping,envMapCubeUVHeight:H,aoMap:qe,lightMap:Ue,bumpMap:Re,normalMap:de,displacementMap:S&&$e,emissiveMap:pe,normalMapObjectSpace:de&&h.normalMapType===mo,normalMapTangentSpace:de&&h.normalMapType===ho,metalnessMap:we,roughnessMap:ot,anisotropy:tt,anisotropyMap:B,clearcoat:p,clearcoatMap:ve,clearcoatNormalMap:ee,clearcoatRoughnessMap:he,dispersion:s,iridescence:D,iridescenceMap:me,iridescenceThicknessMap:J,sheen:G,sheenColorMap:oe,sheenRoughnessMap:Ae,specularMap:_e,specularColorMap:re,specularIntensityMap:Le,transmission:q,transmissionMap:A,thicknessMap:j,gradientMap:ne,opaque:h.transparent===!1&&h.blending===gn&&h.alphaToCoverage===!1,alphaMap:ce,alphaTest:Z,alphaHash:X,combine:h.combine,mapUv:Ne&&b(h.map.channel),aoMapUv:qe&&b(h.aoMap.channel),lightMapUv:Ue&&b(h.lightMap.channel),bumpMapUv:Re&&b(h.bumpMap.channel),normalMapUv:de&&b(h.normalMap.channel),displacementMapUv:$e&&b(h.displacementMap.channel),emissiveMapUv:pe&&b(h.emissiveMap.channel),metalnessMapUv:we&&b(h.metalnessMap.channel),roughnessMapUv:ot&&b(h.roughnessMap.channel),anisotropyMapUv:B&&b(h.anisotropyMap.channel),clearcoatMapUv:ve&&b(h.clearcoatMap.channel),clearcoatNormalMapUv:ee&&b(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&b(h.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&b(h.iridescenceMap.channel),iridescenceThicknessMapUv:J&&b(h.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&b(h.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&b(h.sheenRoughnessMap.channel),specularMapUv:_e&&b(h.specularMap.channel),specularColorMapUv:re&&b(h.specularColorMap.channel),specularIntensityMapUv:Le&&b(h.specularIntensityMap.channel),transmissionMapUv:A&&b(h.transmissionMap.channel),thicknessMapUv:j&&b(h.thicknessMap.channel),alphaMapUv:ce&&b(h.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(de||tt),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(Ne||ce),fog:!!Y,useFog:h.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:h.flatShading===!0&&h.wireframe===!1,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:le,skinning:W.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ge,numDirLights:f.directional.length,numPointLights:f.point.length,numSpotLights:f.spot.length,numSpotLightMaps:f.spotLightMap.length,numRectAreaLights:f.rectArea.length,numHemiLights:f.hemi.length,numDirLightShadows:f.directionalShadowMap.length,numPointLightShadows:f.pointShadowMap.length,numSpotLightShadows:f.spotShadowMap.length,numSpotLightShadowsWithMaps:f.numSpotLightShadowsWithMaps,numLightProbes:f.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Ne&&h.map.isVideoTexture===!0&&nt.getTransfer(h.map.colorSpace)===Ke,decodeVideoTextureEmissive:pe&&h.emissiveMap.isVideoTexture===!0&&nt.getTransfer(h.emissiveMap.colorSpace)===Ke,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Rt,flipSided:h.side===Et,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ue&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&h.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Xe.vertexUv1s=_.has(1),Xe.vertexUv2s=_.has(2),Xe.vertexUv3s=_.has(3),_.clear(),Xe}function r(h){const f=[];if(h.shaderID?f.push(h.shaderID):(f.push(h.customVertexShaderID),f.push(h.customFragmentShaderID)),h.defines!==void 0)for(const R in h.defines)f.push(R),f.push(h.defines[R]);return h.isRawShaderMaterial===!1&&(x(f,h),U(f,h),f.push(e.outputColorSpace)),f.push(h.customProgramCacheKey),f.join()}function x(h,f){h.push(f.precision),h.push(f.outputColorSpace),h.push(f.envMapMode),h.push(f.envMapCubeUVHeight),h.push(f.mapUv),h.push(f.alphaMapUv),h.push(f.lightMapUv),h.push(f.aoMapUv),h.push(f.bumpMapUv),h.push(f.normalMapUv),h.push(f.displacementMapUv),h.push(f.emissiveMapUv),h.push(f.metalnessMapUv),h.push(f.roughnessMapUv),h.push(f.anisotropyMapUv),h.push(f.clearcoatMapUv),h.push(f.clearcoatNormalMapUv),h.push(f.clearcoatRoughnessMapUv),h.push(f.iridescenceMapUv),h.push(f.iridescenceThicknessMapUv),h.push(f.sheenColorMapUv),h.push(f.sheenRoughnessMapUv),h.push(f.specularMapUv),h.push(f.specularColorMapUv),h.push(f.specularIntensityMapUv),h.push(f.transmissionMapUv),h.push(f.thicknessMapUv),h.push(f.combine),h.push(f.fogExp2),h.push(f.sizeAttenuation),h.push(f.morphTargetsCount),h.push(f.morphAttributeCount),h.push(f.numDirLights),h.push(f.numPointLights),h.push(f.numSpotLights),h.push(f.numSpotLightMaps),h.push(f.numHemiLights),h.push(f.numRectAreaLights),h.push(f.numDirLightShadows),h.push(f.numPointLightShadows),h.push(f.numSpotLightShadows),h.push(f.numSpotLightShadowsWithMaps),h.push(f.numLightProbes),h.push(f.shadowMapType),h.push(f.toneMapping),h.push(f.numClippingPlanes),h.push(f.numClipIntersection),h.push(f.depthPacking)}function U(h,f){u.disableAll(),f.supportsVertexTextures&&u.enable(0),f.instancing&&u.enable(1),f.instancingColor&&u.enable(2),f.instancingMorph&&u.enable(3),f.matcap&&u.enable(4),f.envMap&&u.enable(5),f.normalMapObjectSpace&&u.enable(6),f.normalMapTangentSpace&&u.enable(7),f.clearcoat&&u.enable(8),f.iridescence&&u.enable(9),f.alphaTest&&u.enable(10),f.vertexColors&&u.enable(11),f.vertexAlphas&&u.enable(12),f.vertexUv1s&&u.enable(13),f.vertexUv2s&&u.enable(14),f.vertexUv3s&&u.enable(15),f.vertexTangents&&u.enable(16),f.anisotropy&&u.enable(17),f.alphaHash&&u.enable(18),f.batching&&u.enable(19),f.dispersion&&u.enable(20),f.batchingColor&&u.enable(21),f.gradientMap&&u.enable(22),h.push(u.mask),u.disableAll(),f.fog&&u.enable(0),f.useFog&&u.enable(1),f.flatShading&&u.enable(2),f.logarithmicDepthBuffer&&u.enable(3),f.reversedDepthBuffer&&u.enable(4),f.skinning&&u.enable(5),f.morphTargets&&u.enable(6),f.morphNormals&&u.enable(7),f.morphColors&&u.enable(8),f.premultipliedAlpha&&u.enable(9),f.shadowMapEnabled&&u.enable(10),f.doubleSided&&u.enable(11),f.flipSided&&u.enable(12),f.useDepthPacking&&u.enable(13),f.dithering&&u.enable(14),f.transmission&&u.enable(15),f.sheen&&u.enable(16),f.opaque&&u.enable(17),f.pointsUvs&&u.enable(18),f.decodeVideoTexture&&u.enable(19),f.decodeVideoTextureEmissive&&u.enable(20),f.alphaToCoverage&&u.enable(21),h.push(u.mask)}function T(h){const f=w[h.type];let R;if(f){const I=Tt[f];R=po.clone(I.uniforms)}else R=h.uniforms;return R}function F(h,f){let R;for(let I=0,W=m.length;I<W;I++){const Y=m[I];if(Y.cacheKey===f){R=Y,++R.usedTimes;break}}return R===void 0&&(R=new Zf(e,f,h,a),m.push(R)),R}function L(h){if(--h.usedTimes===0){const f=m.indexOf(h);m[f]=m[m.length-1],m.pop(),h.destroy()}}function O(h){M.remove(h)}function k(){M.dispose()}return{getParameters:l,getProgramCacheKey:r,getUniforms:T,acquireProgram:F,releaseProgram:L,releaseShaderCache:O,programs:m,dispose:k}}function tu(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let u=e.get(d);return u===void 0&&(u={},e.set(d,u)),u}function i(d){e.delete(d)}function o(d,u,M){e.get(d)[u]=M}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:a}}function nu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Tr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function xr(){const e=[];let n=0;const t=[],i=[],o=[];function a(){n=0,t.length=0,i.length=0,o.length=0}function d(g,S,v,w,b,l){let r=e[n];return r===void 0?(r={id:g.id,object:g,geometry:S,material:v,groupOrder:w,renderOrder:g.renderOrder,z:b,group:l},e[n]=r):(r.id=g.id,r.object=g,r.geometry=S,r.material=v,r.groupOrder=w,r.renderOrder=g.renderOrder,r.z=b,r.group=l),n++,r}function u(g,S,v,w,b,l){const r=d(g,S,v,w,b,l);v.transmission>0?i.push(r):v.transparent===!0?o.push(r):t.push(r)}function M(g,S,v,w,b,l){const r=d(g,S,v,w,b,l);v.transmission>0?i.unshift(r):v.transparent===!0?o.unshift(r):t.unshift(r)}function _(g,S){t.length>1&&t.sort(g||nu),i.length>1&&i.sort(S||Tr),o.length>1&&o.sort(S||Tr)}function m(){for(let g=n,S=e.length;g<S;g++){const v=e[g];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:u,unshift:M,finish:m,sort:_}}function iu(){let e=new WeakMap;function n(i,o){const a=e.get(i);let d;return a===void 0?(d=new xr,e.set(i,[d])):o>=a.length?(d=new xr,a.push(d)):d=a[o],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function ru(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Oe,color:new ke};break;case"SpotLight":t={position:new Oe,direction:new Oe,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Oe,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Oe,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new Oe,halfWidth:new Oe,halfHeight:new Oe};break}return e[n.id]=t,t}}}function au(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ou=0;function su(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function cu(e){const n=new ru,t=au(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)i.probe.push(new Oe);const o=new Oe,a=new an,d=new an;function u(_){let m=0,g=0,S=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let v=0,w=0,b=0,l=0,r=0,x=0,U=0,T=0,F=0,L=0,O=0;_.sort(su);for(let h=0,f=_.length;h<f;h++){const R=_[h],I=R.color,W=R.intensity,Y=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)m+=I.r*W,g+=I.g*W,S+=I.b*W;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],W);O++}else if(R.isDirectionalLight){const V=n.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const te=R.shadow,H=t.get(R);H.shadowIntensity=te.intensity,H.shadowBias=te.bias,H.shadowNormalBias=te.normalBias,H.shadowRadius=te.radius,H.shadowMapSize=te.mapSize,i.directionalShadow[v]=H,i.directionalShadowMap[v]=K,i.directionalShadowMatrix[v]=R.shadow.matrix,x++}i.directional[v]=V,v++}else if(R.isSpotLight){const V=n.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(I).multiplyScalar(W),V.distance=Y,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[b]=V;const te=R.shadow;if(R.map&&(i.spotLightMap[F]=R.map,F++,te.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[b]=te.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=te.intensity,H.shadowBias=te.bias,H.shadowNormalBias=te.normalBias,H.shadowRadius=te.radius,H.shadowMapSize=te.mapSize,i.spotShadow[b]=H,i.spotShadowMap[b]=K,T++}b++}else if(R.isRectAreaLight){const V=n.get(R);V.color.copy(I).multiplyScalar(W),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[l]=V,l++}else if(R.isPointLight){const V=n.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const te=R.shadow,H=t.get(R);H.shadowIntensity=te.intensity,H.shadowBias=te.bias,H.shadowNormalBias=te.normalBias,H.shadowRadius=te.radius,H.shadowMapSize=te.mapSize,H.shadowCameraNear=te.camera.near,H.shadowCameraFar=te.camera.far,i.pointShadow[w]=H,i.pointShadowMap[w]=K,i.pointShadowMatrix[w]=R.shadow.matrix,U++}i.point[w]=V,w++}else if(R.isHemisphereLight){const V=n.get(R);V.skyColor.copy(R.color).multiplyScalar(W),V.groundColor.copy(R.groundColor).multiplyScalar(W),i.hemi[r]=V,r++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=S;const k=i.hash;(k.directionalLength!==v||k.pointLength!==w||k.spotLength!==b||k.rectAreaLength!==l||k.hemiLength!==r||k.numDirectionalShadows!==x||k.numPointShadows!==U||k.numSpotShadows!==T||k.numSpotMaps!==F||k.numLightProbes!==O)&&(i.directional.length=v,i.spot.length=b,i.rectArea.length=l,i.point.length=w,i.hemi.length=r,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=U,i.pointShadowMap.length=U,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=U,i.spotLightMatrix.length=T+F-L,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=O,k.directionalLength=v,k.pointLength=w,k.spotLength=b,k.rectAreaLength=l,k.hemiLength=r,k.numDirectionalShadows=x,k.numPointShadows=U,k.numSpotShadows=T,k.numSpotMaps=F,k.numLightProbes=O,i.version=ou++)}function M(_,m){let g=0,S=0,v=0,w=0,b=0;const l=m.matrixWorldInverse;for(let r=0,x=_.length;r<x;r++){const U=_[r];if(U.isDirectionalLight){const T=i.directional[g];T.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(l),g++}else if(U.isSpotLight){const T=i.spot[v];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(l),T.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(l),v++}else if(U.isRectAreaLight){const T=i.rectArea[w];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(l),d.identity(),a.copy(U.matrixWorld),a.premultiply(l),d.extractRotation(a),T.halfWidth.set(U.width*.5,0,0),T.halfHeight.set(0,U.height*.5,0),T.halfWidth.applyMatrix4(d),T.halfHeight.applyMatrix4(d),w++}else if(U.isPointLight){const T=i.point[S];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(l),S++}else if(U.isHemisphereLight){const T=i.hemi[b];T.direction.setFromMatrixPosition(U.matrixWorld),T.direction.transformDirection(l),b++}}}return{setup:u,setupView:M,state:i}}function Ar(e){const n=new cu(e),t=[],i=[];function o(m){_.camera=m,t.length=0,i.length=0}function a(m){t.push(m)}function d(m){i.push(m)}function u(){n.setup(t)}function M(m){n.setupView(t,m)}const _={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:_,setupLights:u,setupLightsView:M,pushLight:a,pushShadow:d}}function lu(e){let n=new WeakMap;function t(o,a=0){const d=n.get(o);let u;return d===void 0?(u=new Ar(e),n.set(o,[u])):a>=d.length?(u=new Ar(e),d.push(u)):u=d[a],u}function i(){n=new WeakMap}return{get:t,dispose:i}}const fu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uu=`uniform sampler2D shadow_pass;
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
}`;function du(e,n,t){let i=new yr;const o=new ct,a=new ct,d=new pt,u=new Ja({depthPacking:ja}),M=new eo,_={},m=t.maxTextureSize,g={[on]:Et,[Et]:on,[Rt]:Rt},S=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:fu,fragmentShader:uu}),v=S.clone();v.defines.HORIZONTAL_PASS=1;const w=new si;w.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ct(w,S),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let r=this.type;this.render=function(L,O,k){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||L.length===0)return;const h=e.getRenderTarget(),f=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),I=e.state;I.setBlending(Ft),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const W=r!==At&&this.type===At,Y=r===At&&this.type!==At;for(let K=0,V=L.length;K<V;K++){const te=L[K],H=te.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const ge=H.getFrameExtents();if(o.multiply(ge),a.copy(H.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(a.x=Math.floor(m/ge.x),o.x=a.x*ge.x,H.mapSize.x=a.x),o.y>m&&(a.y=Math.floor(m/ge.y),o.y=a.y*ge.y,H.mapSize.y=a.y)),H.map===null||W===!0||Y===!0){const De=this.type!==At?{minFilter:Kt,magFilter:Kt}:{};H.map!==null&&H.map.dispose(),H.map=new qt(o.x,o.y,De),H.map.texture.name=te.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const Te=H.getViewportCount();for(let De=0;De<Te;De++){const Ge=H.getViewport(De);d.set(a.x*Ge.x,a.y*Ge.y,a.x*Ge.z,a.y*Ge.w),I.viewport(d),H.updateMatrices(te,De),i=H.getFrustum(),T(O,k,H.camera,te,this.type)}H.isPointLightShadow!==!0&&this.type===At&&x(H,k),H.needsUpdate=!1}r=this.type,l.needsUpdate=!1,e.setRenderTarget(h,f,R)};function x(L,O){const k=n.update(b);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,v.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,v.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new qt(o.x,o.y)),S.uniforms.shadow_pass.value=L.map.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,e.setRenderTarget(L.mapPass),e.clear(),e.renderBufferDirect(O,null,k,S,b,null),v.uniforms.shadow_pass.value=L.mapPass.texture,v.uniforms.resolution.value=L.mapSize,v.uniforms.radius.value=L.radius,e.setRenderTarget(L.map),e.clear(),e.renderBufferDirect(O,null,k,v,b,null)}function U(L,O,k,h){let f=null;const R=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)f=R;else if(f=k.isPointLight===!0?M:u,e.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const I=f.uuid,W=O.uuid;let Y=_[I];Y===void 0&&(Y={},_[I]=Y);let K=Y[W];K===void 0&&(K=f.clone(),Y[W]=K,O.addEventListener("dispose",F)),f=K}if(f.visible=O.visible,f.wireframe=O.wireframe,h===At?f.side=O.shadowSide!==null?O.shadowSide:O.side:f.side=O.shadowSide!==null?O.shadowSide:g[O.side],f.alphaMap=O.alphaMap,f.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,f.map=O.map,f.clipShadows=O.clipShadows,f.clippingPlanes=O.clippingPlanes,f.clipIntersection=O.clipIntersection,f.displacementMap=O.displacementMap,f.displacementScale=O.displacementScale,f.displacementBias=O.displacementBias,f.wireframeLinewidth=O.wireframeLinewidth,f.linewidth=O.linewidth,k.isPointLight===!0&&f.isMeshDistanceMaterial===!0){const I=e.properties.get(f);I.light=k}return f}function T(L,O,k,h,f){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&f===At)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);const W=n.update(L),Y=L.material;if(Array.isArray(Y)){const K=W.groups;for(let V=0,te=K.length;V<te;V++){const H=K[V],ge=Y[H.materialIndex];if(ge&&ge.visible){const Te=U(L,ge,h,f);L.onBeforeShadow(e,L,O,k,W,Te,H),e.renderBufferDirect(k,null,W,Te,L,H),L.onAfterShadow(e,L,O,k,W,Te,H)}}}else if(Y.visible){const K=U(L,Y,h,f);L.onBeforeShadow(e,L,O,k,W,K,null),e.renderBufferDirect(k,null,W,K,L,null),L.onAfterShadow(e,L,O,k,W,K,null)}}const I=L.children;for(let W=0,Y=I.length;W<Y;W++)T(I[W],O,k,h,f)}function F(L){L.target.removeEventListener("dispose",F);for(const k in _){const h=_[k],f=L.target.uuid;f in h&&(h[f].dispose(),delete h[f])}}}const pu={[ti]:ei,[jn]:Zn,[Jn]:$n,[Sn]:Qn,[ei]:ti,[Zn]:jn,[$n]:Jn,[Qn]:Sn};function hu(e,n){function t(){let A=!1;const j=new pt;let ne=null;const ce=new pt(0,0,0,0);return{setMask:function(Z){ne!==Z&&!A&&(e.colorMask(Z,Z,Z,Z),ne=Z)},setLocked:function(Z){A=Z},setClear:function(Z,X,ue,Pe,Xe){Xe===!0&&(Z*=Pe,X*=Pe,ue*=Pe),j.set(Z,X,ue,Pe),ce.equals(j)===!1&&(e.clearColor(Z,X,ue,Pe),ce.copy(j))},reset:function(){A=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let A=!1,j=!1,ne=null,ce=null,Z=null;return{setReversed:function(X){if(j!==X){const ue=n.get("EXT_clip_control");X?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),j=X;const Pe=Z;Z=null,this.setClear(Pe)}},getReversed:function(){return j},setTest:function(X){X?$(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(X){ne!==X&&!A&&(e.depthMask(X),ne=X)},setFunc:function(X){if(j&&(X=pu[X]),ce!==X){switch(X){case ti:e.depthFunc(e.NEVER);break;case ei:e.depthFunc(e.ALWAYS);break;case jn:e.depthFunc(e.LESS);break;case Sn:e.depthFunc(e.LEQUAL);break;case Jn:e.depthFunc(e.EQUAL);break;case Qn:e.depthFunc(e.GEQUAL);break;case Zn:e.depthFunc(e.GREATER);break;case $n:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=X}},setLocked:function(X){A=X},setClear:function(X){Z!==X&&(j&&(X=1-X),e.clearDepth(X),Z=X)},reset:function(){A=!1,ne=null,ce=null,Z=null,j=!1}}}function o(){let A=!1,j=null,ne=null,ce=null,Z=null,X=null,ue=null,Pe=null,Xe=null;return{setTest:function(He){A||(He?$(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(He){j!==He&&!A&&(e.stencilMask(He),j=He)},setFunc:function(He,xt,St){(ne!==He||ce!==xt||Z!==St)&&(e.stencilFunc(He,xt,St),ne=He,ce=xt,Z=St)},setOp:function(He,xt,St){(X!==He||ue!==xt||Pe!==St)&&(e.stencilOp(He,xt,St),X=He,ue=xt,Pe=St)},setLocked:function(He){A=He},setClear:function(He){Xe!==He&&(e.clearStencil(He),Xe=He)},reset:function(){A=!1,j=null,ne=null,ce=null,Z=null,X=null,ue=null,Pe=null,Xe=null}}}const a=new t,d=new i,u=new o,M=new WeakMap,_=new WeakMap;let m={},g={},S=new WeakMap,v=[],w=null,b=!1,l=null,r=null,x=null,U=null,T=null,F=null,L=null,O=new ke(0,0,0),k=0,h=!1,f=null,R=null,I=null,W=null,Y=null;const K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,te=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=te>=1):H.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=te>=2);let ge=null,Te={};const De=e.getParameter(e.SCISSOR_BOX),Ge=e.getParameter(e.VIEWPORT),et=new pt().fromArray(De),Je=new pt().fromArray(Ge);function ze(A,j,ne,ce){const Z=new Uint8Array(4),X=e.createTexture();e.bindTexture(A,X),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ue=0;ue<ne;ue++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(j+ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return X}const z={};z[e.TEXTURE_2D]=ze(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),d.setClear(1),u.setClear(0),$(e.DEPTH_TEST),d.setFunc(Sn),Re(!1),de(qi),$(e.CULL_FACE),qe(Ft);function $(A){m[A]!==!0&&(e.enable(A),m[A]=!0)}function le(A){m[A]!==!1&&(e.disable(A),m[A]=!1)}function Ce(A,j){return g[A]!==j?(e.bindFramebuffer(A,j),g[A]=j,A===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=j),A===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=j),!0):!1}function Ee(A,j){let ne=v,ce=!1;if(A){ne=S.get(j),ne===void 0&&(ne=[],S.set(j,ne));const Z=A.textures;if(ne.length!==Z.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let X=0,ue=Z.length;X<ue;X++)ne[X]=e.COLOR_ATTACHMENT0+X;ne.length=Z.length,ce=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ce=!0);ce&&e.drawBuffers(ne)}function Ne(A){return w!==A?(e.useProgram(A),w=A,!0):!1}const st={[Jt]:e.FUNC_ADD,[Aa]:e.FUNC_SUBTRACT,[xa]:e.FUNC_REVERSE_SUBTRACT};st[Fo]=e.MIN,st[Bo]=e.MAX;const E={[Ga]:e.ZERO,[Ba]:e.ONE,[Fa]:e.SRC_COLOR,[Oa]:e.SRC_ALPHA,[Na]:e.SRC_ALPHA_SATURATE,[ya]:e.DST_COLOR,[Ia]:e.DST_ALPHA,[wa]:e.ONE_MINUS_SRC_COLOR,[Da]:e.ONE_MINUS_SRC_ALPHA,[La]:e.ONE_MINUS_DST_COLOR,[Ua]:e.ONE_MINUS_DST_ALPHA,[Pa]:e.CONSTANT_COLOR,[Ca]:e.ONE_MINUS_CONSTANT_COLOR,[ba]:e.CONSTANT_ALPHA,[Ra]:e.ONE_MINUS_CONSTANT_ALPHA};function qe(A,j,ne,ce,Z,X,ue,Pe,Xe,He){if(A===Ft){b===!0&&(le(e.BLEND),b=!1);return}if(b===!1&&($(e.BLEND),b=!0),A!==fo){if(A!==l||He!==h){if((r!==Jt||T!==Jt)&&(e.blendEquation(e.FUNC_ADD),r=Jt,T=Jt),He)switch(A){case gn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qi:e.blendFunc(e.ONE,e.ONE);break;case Zi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $i:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case gn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Zi:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $i:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}x=null,U=null,F=null,L=null,O.set(0,0,0),k=0,l=A,h=He}return}Z=Z||j,X=X||ne,ue=ue||ce,(j!==r||Z!==T)&&(e.blendEquationSeparate(st[j],st[Z]),r=j,T=Z),(ne!==x||ce!==U||X!==F||ue!==L)&&(e.blendFuncSeparate(E[ne],E[ce],E[X],E[ue]),x=ne,U=ce,F=X,L=ue),(Pe.equals(O)===!1||Xe!==k)&&(e.blendColor(Pe.r,Pe.g,Pe.b,Xe),O.copy(Pe),k=Xe),l=A,h=!1}function Ue(A,j){A.side===Rt?le(e.CULL_FACE):$(e.CULL_FACE);let ne=A.side===Et;j&&(ne=!ne),Re(ne),A.blending===gn&&A.transparent===!1?qe(Ft):qe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),d.setFunc(A.depthFunc),d.setTest(A.depthTest),d.setMask(A.depthWrite),a.setMask(A.colorWrite);const ce=A.stencilWrite;u.setTest(ce),ce&&(u.setMask(A.stencilWriteMask),u.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),u.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),pe(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function Re(A){f!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),f=A)}function de(A){A!==co?($(e.CULL_FACE),A!==R&&(A===qi?e.cullFace(e.BACK):A===lo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),R=A}function $e(A){A!==I&&(V&&e.lineWidth(A),I=A)}function pe(A,j,ne){A?($(e.POLYGON_OFFSET_FILL),(W!==j||Y!==ne)&&(e.polygonOffset(j,ne),W=j,Y=ne)):le(e.POLYGON_OFFSET_FILL)}function we(A){A?$(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function ot(A){A===void 0&&(A=e.TEXTURE0+K-1),ge!==A&&(e.activeTexture(A),ge=A)}function tt(A,j,ne){ne===void 0&&(ge===null?ne=e.TEXTURE0+K-1:ne=ge);let ce=Te[ne];ce===void 0&&(ce={type:void 0,texture:void 0},Te[ne]=ce),(ce.type!==A||ce.texture!==j)&&(ge!==ne&&(e.activeTexture(ne),ge=ne),e.bindTexture(A,j||z[A]),ce.type=A,ce.texture=j)}function p(){const A=Te[ge];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function D(){try{e.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function G(){try{e.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function q(){try{e.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ee(){try{e.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function he(){try{e.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function me(){try{e.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function J(){try{e.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function oe(A){et.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),et.copy(A))}function Ae(A){Je.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),Je.copy(A))}function _e(A,j){let ne=_.get(j);ne===void 0&&(ne=new WeakMap,_.set(j,ne));let ce=ne.get(A);ce===void 0&&(ce=e.getUniformBlockIndex(j,A.name),ne.set(A,ce))}function re(A,j){const ce=_.get(j).get(A);M.get(j)!==ce&&(e.uniformBlockBinding(j,ce,A.__bindingPointIndex),M.set(j,ce))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},ge=null,Te={},g={},S=new WeakMap,v=[],w=null,b=!1,l=null,r=null,x=null,U=null,T=null,F=null,L=null,O=new ke(0,0,0),k=0,h=!1,f=null,R=null,I=null,W=null,Y=null,et.set(0,0,e.canvas.width,e.canvas.height),Je.set(0,0,e.canvas.width,e.canvas.height),a.reset(),d.reset(),u.reset()}return{buffers:{color:a,depth:d,stencil:u},enable:$,disable:le,bindFramebuffer:Ce,drawBuffers:Ee,useProgram:Ne,setBlending:qe,setMaterial:Ue,setFlipSided:Re,setCullFace:de,setLineWidth:$e,setPolygonOffset:pe,setScissorTest:we,activeTexture:ot,bindTexture:tt,unbindTexture:p,compressedTexImage2D:s,compressedTexImage3D:D,texImage2D:me,texImage3D:J,updateUBOMapping:_e,uniformBlockBinding:re,texStorage2D:ee,texStorage3D:he,texSubImage2D:G,texSubImage3D:q,compressedTexSubImage2D:B,compressedTexSubImage3D:ve,scissor:oe,viewport:Ae,reset:Le}}function mu(e,n,t,i,o,a,d){const u=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,M=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new ct,m=new WeakMap;let g;const S=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(p,s){return v?new OffscreenCanvas(p,s):Io("canvas")}function b(p,s,D){let G=1;const q=tt(p);if((q.width>D||q.height>D)&&(G=D/Math.max(q.width,q.height)),G<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){const B=Math.floor(G*q.width),ve=Math.floor(G*q.height);g===void 0&&(g=w(B,ve));const ee=s?w(B,ve):g;return ee.width=B,ee.height=ve,ee.getContext("2d").drawImage(p,0,0,B,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+B+"x"+ve+")."),ee}else return"data"in p&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),p;return p}function l(p){return p.generateMipmaps}function r(p){e.generateMipmap(p)}function x(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function U(p,s,D,G,q=!1){if(p!==null){if(e[p]!==void 0)return e[p];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let B=s;if(s===e.RED&&(D===e.FLOAT&&(B=e.R32F),D===e.HALF_FLOAT&&(B=e.R16F),D===e.UNSIGNED_BYTE&&(B=e.R8)),s===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(B=e.R8UI),D===e.UNSIGNED_SHORT&&(B=e.R16UI),D===e.UNSIGNED_INT&&(B=e.R32UI),D===e.BYTE&&(B=e.R8I),D===e.SHORT&&(B=e.R16I),D===e.INT&&(B=e.R32I)),s===e.RG&&(D===e.FLOAT&&(B=e.RG32F),D===e.HALF_FLOAT&&(B=e.RG16F),D===e.UNSIGNED_BYTE&&(B=e.RG8)),s===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(B=e.RG8UI),D===e.UNSIGNED_SHORT&&(B=e.RG16UI),D===e.UNSIGNED_INT&&(B=e.RG32UI),D===e.BYTE&&(B=e.RG8I),D===e.SHORT&&(B=e.RG16I),D===e.INT&&(B=e.RG32I)),s===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(B=e.RGB8UI),D===e.UNSIGNED_SHORT&&(B=e.RGB16UI),D===e.UNSIGNED_INT&&(B=e.RGB32UI),D===e.BYTE&&(B=e.RGB8I),D===e.SHORT&&(B=e.RGB16I),D===e.INT&&(B=e.RGB32I)),s===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),D===e.UNSIGNED_INT&&(B=e.RGBA32UI),D===e.BYTE&&(B=e.RGBA8I),D===e.SHORT&&(B=e.RGBA16I),D===e.INT&&(B=e.RGBA32I)),s===e.RGB&&(D===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(B=e.R11F_G11F_B10F)),s===e.RGBA){const ve=q?Zr:nt.getTransfer(G);D===e.FLOAT&&(B=e.RGBA32F),D===e.HALF_FLOAT&&(B=e.RGBA16F),D===e.UNSIGNED_BYTE&&(B=ve===Ke?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&n.get("EXT_color_buffer_float"),B}function T(p,s){let D;return p?s===null||s===cn||s===sn?D=e.DEPTH24_STENCIL8:s===Ot?D=e.DEPTH32F_STENCIL8:s===Mn&&(D=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===cn||s===sn?D=e.DEPTH_COMPONENT24:s===Ot?D=e.DEPTH_COMPONENT32F:s===Mn&&(D=e.DEPTH_COMPONENT16),D}function F(p,s){return l(p)===!0||p.isFramebufferTexture&&p.minFilter!==Kt&&p.minFilter!==Xt?Math.log2(Math.max(s.width,s.height))+1:p.mipmaps!==void 0&&p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?s.mipmaps.length:1}function L(p){const s=p.target;s.removeEventListener("dispose",L),k(s),s.isVideoTexture&&m.delete(s)}function O(p){const s=p.target;s.removeEventListener("dispose",O),f(s)}function k(p){const s=i.get(p);if(s.__webglInit===void 0)return;const D=p.source,G=S.get(D);if(G){const q=G[s.__cacheKey];q.usedTimes--,q.usedTimes===0&&h(p),Object.keys(G).length===0&&S.delete(D)}i.remove(p)}function h(p){const s=i.get(p);e.deleteTexture(s.__webglTexture);const D=p.source,G=S.get(D);delete G[s.__cacheKey],d.memory.textures--}function f(p){const s=i.get(p);if(p.depthTexture&&(p.depthTexture.dispose(),i.remove(p.depthTexture)),p.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(s.__webglFramebuffer[G]))for(let q=0;q<s.__webglFramebuffer[G].length;q++)e.deleteFramebuffer(s.__webglFramebuffer[G][q]);else e.deleteFramebuffer(s.__webglFramebuffer[G]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[G])}else{if(Array.isArray(s.__webglFramebuffer))for(let G=0;G<s.__webglFramebuffer.length;G++)e.deleteFramebuffer(s.__webglFramebuffer[G]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let G=0;G<s.__webglColorRenderbuffer.length;G++)s.__webglColorRenderbuffer[G]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[G]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const D=p.textures;for(let G=0,q=D.length;G<q;G++){const B=i.get(D[G]);B.__webglTexture&&(e.deleteTexture(B.__webglTexture),d.memory.textures--),i.remove(D[G])}i.remove(p)}let R=0;function I(){R=0}function W(){const p=R;return p>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+p+" texture units while this GPU supports only "+o.maxTextures),R+=1,p}function Y(p){const s=[];return s.push(p.wrapS),s.push(p.wrapT),s.push(p.wrapR||0),s.push(p.magFilter),s.push(p.minFilter),s.push(p.anisotropy),s.push(p.internalFormat),s.push(p.format),s.push(p.type),s.push(p.generateMipmaps),s.push(p.premultiplyAlpha),s.push(p.flipY),s.push(p.unpackAlignment),s.push(p.colorSpace),s.join()}function K(p,s){const D=i.get(p);if(p.isVideoTexture&&we(p),p.isRenderTargetTexture===!1&&p.isExternalTexture!==!0&&p.version>0&&D.__version!==p.version){const G=p.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(D,p,s);return}}else p.isExternalTexture&&(D.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+s)}function V(p,s){const D=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&D.__version!==p.version){z(D,p,s);return}t.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+s)}function te(p,s){const D=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&D.__version!==p.version){z(D,p,s);return}t.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+s)}function H(p,s){const D=i.get(p);if(p.version>0&&D.__version!==p.version){$(D,p,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+s)}const ge={[ka]:e.REPEAT,[Va]:e.CLAMP_TO_EDGE,[Ha]:e.MIRRORED_REPEAT},Te={[Kt]:e.NEAREST,[za]:e.NEAREST_MIPMAP_NEAREST,[dn]:e.NEAREST_MIPMAP_LINEAR,[Xt]:e.LINEAR,[In]:e.LINEAR_MIPMAP_NEAREST,[tn]:e.LINEAR_MIPMAP_LINEAR},De={[Za]:e.NEVER,[$a]:e.ALWAYS,[qa]:e.LESS,[Or]:e.LEQUAL,[Ka]:e.EQUAL,[Ya]:e.GEQUAL,[Xa]:e.GREATER,[Wa]:e.NOTEQUAL};function Ge(p,s){if(s.type===Ot&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Xt||s.magFilter===In||s.magFilter===dn||s.magFilter===tn||s.minFilter===Xt||s.minFilter===In||s.minFilter===dn||s.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,ge[s.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,ge[s.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,ge[s.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,Te[s.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,Te[s.minFilter]),s.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,De[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===Kt||s.minFilter!==dn&&s.minFilter!==tn||s.type===Ot&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const D=n.get("EXT_texture_filter_anisotropic");e.texParameterf(p,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,o.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function et(p,s){let D=!1;p.__webglInit===void 0&&(p.__webglInit=!0,s.addEventListener("dispose",L));const G=s.source;let q=S.get(G);q===void 0&&(q={},S.set(G,q));const B=Y(s);if(B!==p.__cacheKey){q[B]===void 0&&(q[B]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,D=!0),q[B].usedTimes++;const ve=q[p.__cacheKey];ve!==void 0&&(q[p.__cacheKey].usedTimes--,ve.usedTimes===0&&h(s)),p.__cacheKey=B,p.__webglTexture=q[B].texture}return D}function Je(p,s,D){return Math.floor(Math.floor(p/D)/s)}function ze(p,s,D,G){const B=p.updateRanges;if(B.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,D,G,s.data);else{B.sort((J,oe)=>J.start-oe.start);let ve=0;for(let J=1;J<B.length;J++){const oe=B[ve],Ae=B[J],_e=oe.start+oe.count,re=Je(Ae.start,s.width,4),Le=Je(oe.start,s.width,4);Ae.start<=_e+1&&re===Le&&Je(Ae.start+Ae.count-1,s.width,4)===re?oe.count=Math.max(oe.count,Ae.start+Ae.count-oe.start):(++ve,B[ve]=Ae)}B.length=ve+1;const ee=e.getParameter(e.UNPACK_ROW_LENGTH),he=e.getParameter(e.UNPACK_SKIP_PIXELS),me=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let J=0,oe=B.length;J<oe;J++){const Ae=B[J],_e=Math.floor(Ae.start/4),re=Math.ceil(Ae.count/4),Le=_e%s.width,A=Math.floor(_e/s.width),j=re,ne=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,A),t.texSubImage2D(e.TEXTURE_2D,0,Le,A,j,ne,D,G,s.data)}p.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,he),e.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function z(p,s,D){let G=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(G=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(G=e.TEXTURE_3D);const q=et(p,s),B=s.source;t.bindTexture(G,p.__webglTexture,e.TEXTURE0+D);const ve=i.get(B);if(B.version!==ve.__version||q===!0){t.activeTexture(e.TEXTURE0+D);const ee=nt.getPrimaries(nt.workingColorSpace),he=s.colorSpace===zt?null:nt.getPrimaries(s.colorSpace),me=s.colorSpace===zt||ee===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let J=b(s.image,!1,o.maxTextureSize);J=ot(s,J);const oe=a.convert(s.format,s.colorSpace),Ae=a.convert(s.type);let _e=U(s.internalFormat,oe,Ae,s.colorSpace,s.isVideoTexture);Ge(G,s);let re;const Le=s.mipmaps,A=s.isVideoTexture!==!0,j=ve.__version===void 0||q===!0,ne=B.dataReady,ce=F(s,J);if(s.isDepthTexture)_e=T(s.format===En,s.type),j&&(A?t.texStorage2D(e.TEXTURE_2D,1,_e,J.width,J.height):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Ae,null));else if(s.isDataTexture)if(Le.length>0){A&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Le[0].width,Le[0].height);for(let Z=0,X=Le.length;Z<X;Z++)re=Le[Z],A?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,oe,Ae,re.data);s.generateMipmaps=!1}else A?(j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height),ne&&ze(s,J,oe,Ae)):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Ae,J.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){A&&j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,Le[0].width,Le[0].height,J.depth);for(let Z=0,X=Le.length;Z<X;Z++)if(re=Le[Z],s.format!==bt)if(oe!==null)if(A){if(ne)if(s.layerUpdates.size>0){const ue=ji(re.width,re.height,s.format,s.type);for(const Pe of s.layerUpdates){const Xe=re.data.subarray(Pe*ue/re.data.BYTES_PER_ELEMENT,(Pe+1)*ue/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Pe,re.width,re.height,1,oe,Xe)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,J.depth,oe,re.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,_e,re.width,re.height,J.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?ne&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,J.depth,oe,Ae,re.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,_e,re.width,re.height,J.depth,0,oe,Ae,re.data)}else{A&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Le[0].width,Le[0].height);for(let Z=0,X=Le.length;Z<X;Z++)re=Le[Z],s.format!==bt?oe!==null?A?ne&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,re.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,oe,Ae,re.data)}else if(s.isDataArrayTexture)if(A){if(j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,J.width,J.height,J.depth),ne)if(s.layerUpdates.size>0){const Z=ji(J.width,J.height,s.format,s.type);for(const X of s.layerUpdates){const ue=J.data.subarray(X*Z/J.data.BYTES_PER_ELEMENT,(X+1)*Z/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,J.width,J.height,1,oe,Ae,ue)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,Ae,J.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,J.width,J.height,J.depth,0,oe,Ae,J.data);else if(s.isData3DTexture)A?(j&&t.texStorage3D(e.TEXTURE_3D,ce,_e,J.width,J.height,J.depth),ne&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,Ae,J.data)):t.texImage3D(e.TEXTURE_3D,0,_e,J.width,J.height,J.depth,0,oe,Ae,J.data);else if(s.isFramebufferTexture){if(j)if(A)t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height);else{let Z=J.width,X=J.height;for(let ue=0;ue<ce;ue++)t.texImage2D(e.TEXTURE_2D,ue,_e,Z,X,0,oe,Ae,null),Z>>=1,X>>=1}}else if(Le.length>0){if(A&&j){const Z=tt(Le[0]);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}for(let Z=0,X=Le.length;Z<X;Z++)re=Le[Z],A?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,oe,Ae,re):t.texImage2D(e.TEXTURE_2D,Z,_e,oe,Ae,re);s.generateMipmaps=!1}else if(A){if(j){const Z=tt(J);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}ne&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Ae,J)}else t.texImage2D(e.TEXTURE_2D,0,_e,oe,Ae,J);l(s)&&r(G),ve.__version=B.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function $(p,s,D){if(s.image.length!==6)return;const G=et(p,s),q=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+D);const B=i.get(q);if(q.version!==B.__version||G===!0){t.activeTexture(e.TEXTURE0+D);const ve=nt.getPrimaries(nt.workingColorSpace),ee=s.colorSpace===zt?null:nt.getPrimaries(s.colorSpace),he=s.colorSpace===zt||ve===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const me=s.isCompressedTexture||s.image[0].isCompressedTexture,J=s.image[0]&&s.image[0].isDataTexture,oe=[];for(let X=0;X<6;X++)!me&&!J?oe[X]=b(s.image[X],!0,o.maxCubemapSize):oe[X]=J?s.image[X].image:s.image[X],oe[X]=ot(s,oe[X]);const Ae=oe[0],_e=a.convert(s.format,s.colorSpace),re=a.convert(s.type),Le=U(s.internalFormat,_e,re,s.colorSpace),A=s.isVideoTexture!==!0,j=B.__version===void 0||G===!0,ne=q.dataReady;let ce=F(s,Ae);Ge(e.TEXTURE_CUBE_MAP,s);let Z;if(me){A&&j&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Le,Ae.width,Ae.height);for(let X=0;X<6;X++){Z=oe[X].mipmaps;for(let ue=0;ue<Z.length;ue++){const Pe=Z[ue];s.format!==bt?_e!==null?A?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue,0,0,Pe.width,Pe.height,_e,Pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue,Le,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue,0,0,Pe.width,Pe.height,_e,re,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue,Le,Pe.width,Pe.height,0,_e,re,Pe.data)}}}else{if(Z=s.mipmaps,A&&j){Z.length>0&&ce++;const X=tt(oe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Le,X.width,X.height)}for(let X=0;X<6;X++)if(J){A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,oe[X].width,oe[X].height,_e,re,oe[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Le,oe[X].width,oe[X].height,0,_e,re,oe[X].data);for(let ue=0;ue<Z.length;ue++){const Xe=Z[ue].image[X].image;A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue+1,0,0,Xe.width,Xe.height,_e,re,Xe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue+1,Le,Xe.width,Xe.height,0,_e,re,Xe.data)}}else{A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,_e,re,oe[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Le,_e,re,oe[X]);for(let ue=0;ue<Z.length;ue++){const Pe=Z[ue];A?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue+1,0,0,_e,re,Pe.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue+1,Le,_e,re,Pe.image[X])}}}l(s)&&r(e.TEXTURE_CUBE_MAP),B.__version=q.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function le(p,s,D,G,q,B){const ve=a.convert(D.format,D.colorSpace),ee=a.convert(D.type),he=U(D.internalFormat,ve,ee,D.colorSpace),me=i.get(s),J=i.get(D);if(J.__renderTarget=s,!me.__hasExternalTextures){const oe=Math.max(1,s.width>>B),Ae=Math.max(1,s.height>>B);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?t.texImage3D(q,B,he,oe,Ae,s.depth,0,ve,ee,null):t.texImage2D(q,B,he,oe,Ae,0,ve,ee,null)}t.bindFramebuffer(e.FRAMEBUFFER,p),pe(s)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,G,q,J.__webglTexture,0,$e(s)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,G,q,J.__webglTexture,B),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(p,s,D){if(e.bindRenderbuffer(e.RENDERBUFFER,p),s.depthBuffer){const G=s.depthTexture,q=G&&G.isDepthTexture?G.type:null,B=T(s.stencilBuffer,q),ve=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=$e(s);pe(s)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ee,B,s.width,s.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,B,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,B,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,p)}else{const G=s.textures;for(let q=0;q<G.length;q++){const B=G[q],ve=a.convert(B.format,B.colorSpace),ee=a.convert(B.type),he=U(B.internalFormat,ve,ee,B.colorSpace),me=$e(s);D&&pe(s)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,me,he,s.width,s.height):pe(s)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,he,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,he,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(p,s){if(s&&s.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,p),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=i.get(s.depthTexture);G.__renderTarget=s,(!G.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),K(s.depthTexture,0);const q=G.__webglTexture,B=$e(s);if(s.depthTexture.format===oi)pe(s)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,q,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,q,0);else if(s.depthTexture.format===En)pe(s)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,q,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ne(p){const s=i.get(p),D=p.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==p.depthTexture){const G=p.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),G){const q=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,G.removeEventListener("dispose",q)};G.addEventListener("dispose",q),s.__depthDisposeCallback=q}s.__boundDepthTexture=G}if(p.depthTexture&&!s.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");const G=p.texture.mipmaps;G&&G.length>0?Ee(s.__webglFramebuffer[0],p):Ee(s.__webglFramebuffer,p)}else if(D){s.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[G]),s.__webglDepthbuffer[G]===void 0)s.__webglDepthbuffer[G]=e.createRenderbuffer(),Ce(s.__webglDepthbuffer[G],p,!1);else{const q=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=s.__webglDepthbuffer[G];e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,B)}}else{const G=p.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Ce(s.__webglDepthbuffer,p,!1);else{const q=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,B)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function st(p,s,D){const G=i.get(p);s!==void 0&&le(G.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&Ne(p)}function E(p){const s=p.texture,D=i.get(p),G=i.get(s);p.addEventListener("dispose",O);const q=p.textures,B=p.isWebGLCubeRenderTarget===!0,ve=q.length>1;if(ve||(G.__webglTexture===void 0&&(G.__webglTexture=e.createTexture()),G.__version=s.version,d.memory.textures++),B){D.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(s.mipmaps&&s.mipmaps.length>0){D.__webglFramebuffer[ee]=[];for(let he=0;he<s.mipmaps.length;he++)D.__webglFramebuffer[ee][he]=e.createFramebuffer()}else D.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){D.__webglFramebuffer=[];for(let ee=0;ee<s.mipmaps.length;ee++)D.__webglFramebuffer[ee]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(ve)for(let ee=0,he=q.length;ee<he;ee++){const me=i.get(q[ee]);me.__webglTexture===void 0&&(me.__webglTexture=e.createTexture(),d.memory.textures++)}if(p.samples>0&&pe(p)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ee=0;ee<q.length;ee++){const he=q[ee];D.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[ee]);const me=a.convert(he.format,he.colorSpace),J=a.convert(he.type),oe=U(he.internalFormat,me,J,he.colorSpace,p.isXRRenderTarget===!0),Ae=$e(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,oe,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,D.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(D.__webglDepthRenderbuffer,p,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(B){t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,s);for(let ee=0;ee<6;ee++)if(s.mipmaps&&s.mipmaps.length>0)for(let he=0;he<s.mipmaps.length;he++)le(D.__webglFramebuffer[ee][he],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he);else le(D.__webglFramebuffer[ee],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);l(s)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ee=0,he=q.length;ee<he;ee++){const me=q[ee],J=i.get(me);let oe=e.TEXTURE_2D;(p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(oe=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Ge(oe,me),le(D.__webglFramebuffer,p,me,e.COLOR_ATTACHMENT0+ee,oe,0),l(me)&&r(oe)}t.unbindTexture()}else{let ee=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(ee=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ee,G.__webglTexture),Ge(ee,s),s.mipmaps&&s.mipmaps.length>0)for(let he=0;he<s.mipmaps.length;he++)le(D.__webglFramebuffer[he],p,s,e.COLOR_ATTACHMENT0,ee,he);else le(D.__webglFramebuffer,p,s,e.COLOR_ATTACHMENT0,ee,0);l(s)&&r(ee),t.unbindTexture()}p.depthBuffer&&Ne(p)}function qe(p){const s=p.textures;for(let D=0,G=s.length;D<G;D++){const q=s[D];if(l(q)){const B=x(p),ve=i.get(q).__webglTexture;t.bindTexture(B,ve),r(B),t.unbindTexture()}}}const Ue=[],Re=[];function de(p){if(p.samples>0){if(pe(p)===!1){const s=p.textures,D=p.width,G=p.height;let q=e.COLOR_BUFFER_BIT;const B=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(p),ee=s.length>1;if(ee)for(let me=0;me<s.length;me++)t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const he=p.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<s.length;me++){if(p.resolveDepthBuffer&&(p.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const J=i.get(s[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,D,G,0,0,D,G,q,e.NEAREST),M===!0&&(Ue.length=0,Re.length=0,Ue.push(e.COLOR_ATTACHMENT0+me),p.depthBuffer&&p.resolveDepthBuffer===!1&&(Ue.push(B),Re.push(B),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Re)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<s.length;me++){t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const J=i.get(s[me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,J,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.resolveDepthBuffer===!1&&M){const s=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function $e(p){return Math.min(o.maxSamples,p.samples)}function pe(p){const s=i.get(p);return p.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function we(p){const s=d.render.frame;m.get(p)!==s&&(m.set(p,s),p.update())}function ot(p,s){const D=p.colorSpace,G=p.format,q=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||D!==bn&&D!==zt&&(nt.getTransfer(D)===Ke?(G!==bt||q!==Bt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),s}function tt(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(_.width=p.naturalWidth||p.width,_.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(_.width=p.displayWidth,_.height=p.displayHeight):(_.width=p.width,_.height=p.height),_}this.allocateTextureUnit=W,this.resetTextureUnits=I,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=te,this.setTextureCube=H,this.rebindTextures=st,this.setupRenderTarget=E,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=le,this.useMultisampledRTT=pe}function _u(e,n){function t(i,o=zt){let a;const d=nt.getTransfer(o);if(i===Bt)return e.UNSIGNED_BYTE;if(i===Br)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Gr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===to)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===no)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===io)return e.BYTE;if(i===ro)return e.SHORT;if(i===Mn)return e.UNSIGNED_SHORT;if(i===kr)return e.INT;if(i===cn)return e.UNSIGNED_INT;if(i===Ot)return e.FLOAT;if(i===Rn)return e.HALF_FLOAT;if(i===ao)return e.ALPHA;if(i===oo)return e.RGB;if(i===bt)return e.RGBA;if(i===oi)return e.DEPTH_COMPONENT;if(i===En)return e.DEPTH_STENCIL;if(i===zr)return e.RED;if(i===Wr)return e.RED_INTEGER;if(i===so)return e.RG;if(i===Xr)return e.RG_INTEGER;if(i===Yr)return e.RGBA_INTEGER;if(i===yn||i===Nn||i===On||i===Fn)if(d===Ke)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===yn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===On)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===yn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===On)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Si||i===Mi||i===Ti||i===xi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Si)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ti)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ai||i===Ri||i===bi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ai||i===Ri)return d===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ci||i===Pi||i===Ui||i===Li||i===Di||i===wi||i===Ii||i===yi||i===Ni||i===Oi||i===Fi||i===Bi||i===Gi||i===Hi)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ci)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ui)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Li)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Di)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ii)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ni)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hi)return d===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vi||i===ki||i===zi)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Vi)return d===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ki)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zi)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wi||i===Xi||i===Yi||i===Ki)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Wi)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Xi)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yi)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ki)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vu=`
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

}`;class Eu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Hr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Gt({vertexShader:gu,fragmentShader:vu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Vr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Su extends Sa{constructor(n,t){super();const i=this;let o=null,a=1,d=null,u="local-floor",M=1,_=null,m=null,g=null,S=null,v=null,w=null;const b=typeof XRWebGLBinding<"u",l=new Eu,r={},x=t.getContextAttributes();let U=null,T=null;const F=[],L=[],O=new ct;let k=null;const h=new _n;h.viewport=new pt;const f=new _n;f.viewport=new pt;const R=[h,f],I=new Ma;let W=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=F[z];return $===void 0&&($=new wn,F[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=F[z];return $===void 0&&($=new wn,F[z]=$),$.getGripSpace()},this.getHand=function(z){let $=F[z];return $===void 0&&($=new wn,F[z]=$),$.getHandSpace()};function K(z){const $=L.indexOf(z.inputSource);if($===-1)return;const le=F[$];le!==void 0&&(le.update(z.inputSource,z.frame,_||d),le.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",V),o.removeEventListener("inputsourceschange",te);for(let z=0;z<F.length;z++){const $=L[z];$!==null&&(L[z]=null,F[z].disconnect($))}W=null,Y=null,l.reset();for(const z in r)delete r[z];n.setRenderTarget(U),v=null,S=null,g=null,o=null,T=null,ze.stop(),i.isPresenting=!1,n.setPixelRatio(k),n.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){u=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||d},this.setReferenceSpace=function(z){_=z},this.getBaseLayer=function(){return S!==null?S:v},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(o,t)),g},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(z){if(o=z,o!==null){if(U=n.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",V),o.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),k=n.getPixelRatio(),n.getSize(O),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?En:oi,Ce=x.stencil?sn:cn);const Ne={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};g=this.getBinding(),S=g.createProjectionLayer(Ne),o.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),T=new qt(S.textureWidth,S.textureHeight,{format:bt,type:Bt,depthTexture:new Nr(S.textureWidth,S.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(o,t,le),o.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new qt(v.framebufferWidth,v.framebufferHeight,{format:bt,type:Bt,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(M),_=null,d=await o.requestReferenceSpace(u),ze.setContext(o),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function te(z){for(let $=0;$<z.removed.length;$++){const le=z.removed[$],Ce=L.indexOf(le);Ce>=0&&(L[Ce]=null,F[Ce].disconnect(le))}for(let $=0;$<z.added.length;$++){const le=z.added[$];let Ce=L.indexOf(le);if(Ce===-1){for(let Ne=0;Ne<F.length;Ne++)if(Ne>=L.length){L.push(le),Ce=Ne;break}else if(L[Ne]===null){L[Ne]=le,Ce=Ne;break}if(Ce===-1)break}const Ee=F[Ce];Ee&&Ee.connect(le)}}const H=new Oe,ge=new Oe;function Te(z,$,le){H.setFromMatrixPosition($.matrixWorld),ge.setFromMatrixPosition(le.matrixWorld);const Ce=H.distanceTo(ge),Ee=$.projectionMatrix.elements,Ne=le.projectionMatrix.elements,st=Ee[14]/(Ee[10]-1),E=Ee[14]/(Ee[10]+1),qe=(Ee[9]+1)/Ee[5],Ue=(Ee[9]-1)/Ee[5],Re=(Ee[8]-1)/Ee[0],de=(Ne[8]+1)/Ne[0],$e=st*Re,pe=st*de,we=Ce/(-Re+de),ot=we*-Re;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ot),z.translateZ(we),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Ee[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const tt=st+we,p=E+we,s=$e-ot,D=pe+(Ce-ot),G=qe*E/p*tt,q=Ue*E/p*tt;z.projectionMatrix.makePerspective(s,D,G,q,tt,p),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function De(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(o===null)return;let $=z.near,le=z.far;l.texture!==null&&(l.depthNear>0&&($=l.depthNear),l.depthFar>0&&(le=l.depthFar)),I.near=f.near=h.near=$,I.far=f.far=h.far=le,(W!==I.near||Y!==I.far)&&(o.updateRenderState({depthNear:I.near,depthFar:I.far}),W=I.near,Y=I.far),I.layers.mask=z.layers.mask|6,h.layers.mask=I.layers.mask&3,f.layers.mask=I.layers.mask&5;const Ce=z.parent,Ee=I.cameras;De(I,Ce);for(let Ne=0;Ne<Ee.length;Ne++)De(Ee[Ne],Ce);Ee.length===2?Te(I,h,f):I.projectionMatrix.copy(h.projectionMatrix),Ge(z,I,Ce)};function Ge(z,$,le){le===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(le.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ta*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(S===null&&v===null))return M},this.setFoveation=function(z){M=z,S!==null&&(S.fixedFoveation=z),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=z)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(I)},this.getCameraTexture=function(z){return r[z]};let et=null;function Je(z,$){if(m=$.getViewerPose(_||d),w=$,m!==null){const le=m.views;v!==null&&(n.setRenderTargetFramebuffer(T,v.framebuffer),n.setRenderTarget(T));let Ce=!1;le.length!==I.cameras.length&&(I.cameras.length=0,Ce=!0);for(let E=0;E<le.length;E++){const qe=le[E];let Ue=null;if(v!==null)Ue=v.getViewport(qe);else{const de=g.getViewSubImage(S,qe);Ue=de.viewport,E===0&&(n.setRenderTargetTextures(T,de.colorTexture,de.depthStencilTexture),n.setRenderTarget(T))}let Re=R[E];Re===void 0&&(Re=new _n,Re.layers.enable(E),Re.viewport=new pt,R[E]=Re),Re.matrix.fromArray(qe.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(qe.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),E===0&&(I.matrix.copy(Re.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ce===!0&&I.cameras.push(Re)}const Ee=o.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&b){g=i.getBinding();const E=g.getDepthInformation(le[0]);E&&E.isValid&&E.texture&&l.init(E,o.renderState)}if(Ee&&Ee.includes("camera-access")&&b){n.state.unbindTexture(),g=i.getBinding();for(let E=0;E<le.length;E++){const qe=le[E].camera;if(qe){let Ue=r[qe];Ue||(Ue=new Hr,r[qe]=Ue);const Re=g.getCameraImage(qe);Ue.sourceTexture=Re}}}}for(let le=0;le<F.length;le++){const Ce=L[le],Ee=F[le];Ce!==null&&Ee!==void 0&&Ee.update(Ce,$,_||d)}et&&et(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),w=null}const ze=new ta;ze.setAnimationLoop(Je),this.setAnimationLoop=function(z){et=z},this.dispose=function(){}}}const It=new $r,Mu=new an;function Tu(e,n){function t(l,r){l.matrixAutoUpdate===!0&&l.updateMatrix(),r.value.copy(l.matrix)}function i(l,r){r.color.getRGB(l.fogColor.value,qr(e)),r.isFog?(l.fogNear.value=r.near,l.fogFar.value=r.far):r.isFogExp2&&(l.fogDensity.value=r.density)}function o(l,r,x,U,T){r.isMeshBasicMaterial||r.isMeshLambertMaterial?a(l,r):r.isMeshToonMaterial?(a(l,r),g(l,r)):r.isMeshPhongMaterial?(a(l,r),m(l,r)):r.isMeshStandardMaterial?(a(l,r),S(l,r),r.isMeshPhysicalMaterial&&v(l,r,T)):r.isMeshMatcapMaterial?(a(l,r),w(l,r)):r.isMeshDepthMaterial?a(l,r):r.isMeshDistanceMaterial?(a(l,r),b(l,r)):r.isMeshNormalMaterial?a(l,r):r.isLineBasicMaterial?(d(l,r),r.isLineDashedMaterial&&u(l,r)):r.isPointsMaterial?M(l,r,x,U):r.isSpriteMaterial?_(l,r):r.isShadowMaterial?(l.color.value.copy(r.color),l.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function a(l,r){l.opacity.value=r.opacity,r.color&&l.diffuse.value.copy(r.color),r.emissive&&l.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.bumpMap&&(l.bumpMap.value=r.bumpMap,t(r.bumpMap,l.bumpMapTransform),l.bumpScale.value=r.bumpScale,r.side===Et&&(l.bumpScale.value*=-1)),r.normalMap&&(l.normalMap.value=r.normalMap,t(r.normalMap,l.normalMapTransform),l.normalScale.value.copy(r.normalScale),r.side===Et&&l.normalScale.value.negate()),r.displacementMap&&(l.displacementMap.value=r.displacementMap,t(r.displacementMap,l.displacementMapTransform),l.displacementScale.value=r.displacementScale,l.displacementBias.value=r.displacementBias),r.emissiveMap&&(l.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,l.emissiveMapTransform)),r.specularMap&&(l.specularMap.value=r.specularMap,t(r.specularMap,l.specularMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest);const x=n.get(r),U=x.envMap,T=x.envMapRotation;U&&(l.envMap.value=U,It.copy(T),It.x*=-1,It.y*=-1,It.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(It.y*=-1,It.z*=-1),l.envMapRotation.value.setFromMatrix4(Mu.makeRotationFromEuler(It)),l.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=r.reflectivity,l.ior.value=r.ior,l.refractionRatio.value=r.refractionRatio),r.lightMap&&(l.lightMap.value=r.lightMap,l.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,l.lightMapTransform)),r.aoMap&&(l.aoMap.value=r.aoMap,l.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,l.aoMapTransform))}function d(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform))}function u(l,r){l.dashSize.value=r.dashSize,l.totalSize.value=r.dashSize+r.gapSize,l.scale.value=r.scale}function M(l,r,x,U){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.size.value=r.size*x,l.scale.value=U*.5,r.map&&(l.map.value=r.map,t(r.map,l.uvTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function _(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.rotation.value=r.rotation,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function m(l,r){l.specular.value.copy(r.specular),l.shininess.value=Math.max(r.shininess,1e-4)}function g(l,r){r.gradientMap&&(l.gradientMap.value=r.gradientMap)}function S(l,r){l.metalness.value=r.metalness,r.metalnessMap&&(l.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,l.metalnessMapTransform)),l.roughness.value=r.roughness,r.roughnessMap&&(l.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,l.roughnessMapTransform)),r.envMap&&(l.envMapIntensity.value=r.envMapIntensity)}function v(l,r,x){l.ior.value=r.ior,r.sheen>0&&(l.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),l.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(l.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,l.sheenColorMapTransform)),r.sheenRoughnessMap&&(l.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,l.sheenRoughnessMapTransform))),r.clearcoat>0&&(l.clearcoat.value=r.clearcoat,l.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(l.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,l.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(l.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===Et&&l.clearcoatNormalScale.value.negate())),r.dispersion>0&&(l.dispersion.value=r.dispersion),r.iridescence>0&&(l.iridescence.value=r.iridescence,l.iridescenceIOR.value=r.iridescenceIOR,l.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(l.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,l.iridescenceMapTransform)),r.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),r.transmission>0&&(l.transmission.value=r.transmission,l.transmissionSamplerMap.value=x.texture,l.transmissionSamplerSize.value.set(x.width,x.height),r.transmissionMap&&(l.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,l.transmissionMapTransform)),l.thickness.value=r.thickness,r.thicknessMap&&(l.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=r.attenuationDistance,l.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(l.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(l.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=r.specularIntensity,l.specularColor.value.copy(r.specularColor),r.specularColorMap&&(l.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,l.specularColorMapTransform)),r.specularIntensityMap&&(l.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,l.specularIntensityMapTransform))}function w(l,r){r.matcap&&(l.matcap.value=r.matcap)}function b(l,r){const x=n.get(r).light;l.referencePosition.value.setFromMatrixPosition(x.matrixWorld),l.nearDistance.value=x.shadow.camera.near,l.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function xu(e,n,t,i){let o={},a={},d=[];const u=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function M(x,U){const T=U.program;i.uniformBlockBinding(x,T)}function _(x,U){let T=o[x.id];T===void 0&&(w(x),T=m(x),o[x.id]=T,x.addEventListener("dispose",l));const F=U.program;i.updateUBOMapping(x,F);const L=n.render.frame;a[x.id]!==L&&(S(x),a[x.id]=L)}function m(x){const U=g();x.__bindingPointIndex=U;const T=e.createBuffer(),F=x.__size,L=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,F,L),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,U,T),T}function g(){for(let x=0;x<u;x++)if(d.indexOf(x)===-1)return d.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(x){const U=o[x.id],T=x.uniforms,F=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,U);for(let L=0,O=T.length;L<O;L++){const k=Array.isArray(T[L])?T[L]:[T[L]];for(let h=0,f=k.length;h<f;h++){const R=k[h];if(v(R,L,h,F)===!0){const I=R.__offset,W=Array.isArray(R.value)?R.value:[R.value];let Y=0;for(let K=0;K<W.length;K++){const V=W[K],te=b(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,I+Y,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,Y),Y+=te.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,I,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(x,U,T,F){const L=x.value,O=U+"_"+T;if(F[O]===void 0)return typeof L=="number"||typeof L=="boolean"?F[O]=L:F[O]=L.clone(),!0;{const k=F[O];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return F[O]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function w(x){const U=x.uniforms;let T=0;const F=16;for(let O=0,k=U.length;O<k;O++){const h=Array.isArray(U[O])?U[O]:[U[O]];for(let f=0,R=h.length;f<R;f++){const I=h[f],W=Array.isArray(I.value)?I.value:[I.value];for(let Y=0,K=W.length;Y<K;Y++){const V=W[Y],te=b(V),H=T%F,ge=H%te.boundary,Te=H+ge;T+=ge,Te!==0&&F-Te<te.storage&&(T+=F-Te),I.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=T,T+=te.storage}}}const L=T%F;return L>0&&(T+=F-L),x.__size=T,x.__cache={},this}function b(x){const U={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(U.boundary=4,U.storage=4):x.isVector2?(U.boundary=8,U.storage=8):x.isVector3||x.isColor?(U.boundary=16,U.storage=12):x.isVector4?(U.boundary=16,U.storage=16):x.isMatrix3?(U.boundary=48,U.storage=48):x.isMatrix4?(U.boundary=64,U.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),U}function l(x){const U=x.target;U.removeEventListener("dispose",l);const T=d.indexOf(U.__bindingPointIndex);d.splice(T,1),e.deleteBuffer(o[U.id]),delete o[U.id],delete a[U.id]}function r(){for(const x in o)e.deleteBuffer(o[x]);d=[],o={},a={}}return{bind:M,update:_,dispose:r}}class qu{constructor(n={}){const{canvas:t=ga(),context:i=null,depth:o=!0,stencil:a=!1,alpha:d=!1,antialias:u=!1,premultipliedAlpha:M=!0,preserveDrawingBuffer:_=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:S=!1}=n;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=d;const w=new Uint32Array(4),b=new Int32Array(4);let l=null,r=null;const x=[],U=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ut,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let F=!1;this._outputColorSpace=Ir;let L=0,O=0,k=null,h=-1,f=null;const R=new pt,I=new pt;let W=null;const Y=new ke(0);let K=0,V=t.width,te=t.height,H=1,ge=null,Te=null;const De=new pt(0,0,V,te),Ge=new pt(0,0,V,te);let et=!1;const Je=new yr;let ze=!1,z=!1;const $=new an,le=new Oe,Ce=new pt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function st(){return k===null?H:1}let E=i;function qe(c,C){return t.getContext(c,C)}try{const c={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:M,preserveDrawingBuffer:_,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${va}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Z,!1),E===null){const C="webgl2";if(E=qe(C,c),E===null)throw qe(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let Ue,Re,de,$e,pe,we,ot,tt,p,s,D,G,q,B,ve,ee,he,me,J,oe,Ae,_e,re,Le;function A(){Ue=new Il(E),Ue.init(),_e=new _u(E,Ue),Re=new bl(E,Ue,n,_e),de=new hu(E,Ue),Re.reversedDepthBuffer&&S&&de.buffers.depth.setReversed(!0),$e=new Ol(E),pe=new tu,we=new mu(E,Ue,de,pe,Re,_e,$e),ot=new Pl(T),tt=new wl(T),p=new ko(E),re=new Al(E,p),s=new yl(E,p,$e,re),D=new Bl(E,s,p,$e),J=new Fl(E,Re,we),ee=new Cl(pe),G=new eu(T,ot,tt,Ue,Re,re,ee),q=new Tu(T,pe),B=new iu,ve=new lu(Ue),me=new xl(T,ot,tt,de,D,v,M),he=new du(T,D,Re),Le=new xu(E,$e,Re,de),oe=new Rl(E,Ue,$e),Ae=new Nl(E,Ue,$e),$e.programs=G.programs,T.capabilities=Re,T.extensions=Ue,T.properties=pe,T.renderLists=B,T.shadowMap=he,T.state=de,T.info=$e}A();const j=new Su(T,E);this.xr=j,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const c=Ue.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=Ue.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(c){c!==void 0&&(H=c,this.setSize(V,te,!1))},this.getSize=function(c){return c.set(V,te)},this.setSize=function(c,C,y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=c,te=C,t.width=Math.floor(c*H),t.height=Math.floor(C*H),y===!0&&(t.style.width=c+"px",t.style.height=C+"px"),this.setViewport(0,0,c,C)},this.getDrawingBufferSize=function(c){return c.set(V*H,te*H).floor()},this.setDrawingBufferSize=function(c,C,y){V=c,te=C,H=y,t.width=Math.floor(c*y),t.height=Math.floor(C*y),this.setViewport(0,0,c,C)},this.getCurrentViewport=function(c){return c.copy(R)},this.getViewport=function(c){return c.copy(De)},this.setViewport=function(c,C,y,N){c.isVector4?De.set(c.x,c.y,c.z,c.w):De.set(c,C,y,N),de.viewport(R.copy(De).multiplyScalar(H).round())},this.getScissor=function(c){return c.copy(Ge)},this.setScissor=function(c,C,y,N){c.isVector4?Ge.set(c.x,c.y,c.z,c.w):Ge.set(c,C,y,N),de.scissor(I.copy(Ge).multiplyScalar(H).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(c){de.setScissorTest(et=c)},this.setOpaqueSort=function(c){ge=c},this.setTransparentSort=function(c){Te=c},this.getClearColor=function(c){return c.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(c=!0,C=!0,y=!0){let N=0;if(c){let P=!1;if(k!==null){const Q=k.texture.format;P=Q===Yr||Q===Xr||Q===Wr}if(P){const Q=k.texture.type,ae=Q===Bt||Q===cn||Q===Mn||Q===sn||Q===Br||Q===Gr,fe=me.getClearColor(),se=me.getClearAlpha(),xe=fe.r,be=fe.g,Se=fe.b;ae?(w[0]=xe,w[1]=be,w[2]=Se,w[3]=se,E.clearBufferuiv(E.COLOR,0,w)):(b[0]=xe,b[1]=be,b[2]=Se,b[3]=se,E.clearBufferiv(E.COLOR,0,b))}else N|=E.COLOR_BUFFER_BIT}C&&(N|=E.DEPTH_BUFFER_BIT),y&&(N|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),me.dispose(),B.dispose(),ve.dispose(),pe.dispose(),ot.dispose(),tt.dispose(),D.dispose(),re.dispose(),Le.dispose(),G.dispose(),j.dispose(),j.removeEventListener("sessionstart",St),j.removeEventListener("sessionend",pi),Lt.stop()};function ne(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const c=$e.autoReset,C=he.enabled,y=he.autoUpdate,N=he.needsUpdate,P=he.type;A(),$e.autoReset=c,he.enabled=C,he.autoUpdate=y,he.needsUpdate=N,he.type=P}function Z(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function X(c){const C=c.target;C.removeEventListener("dispose",X),ue(C)}function ue(c){Pe(c),pe.remove(c)}function Pe(c){const C=pe.get(c).programs;C!==void 0&&(C.forEach(function(y){G.releaseProgram(y)}),c.isShaderMaterial&&G.releaseShaderCache(c))}this.renderBufferDirect=function(c,C,y,N,P,Q){C===null&&(C=Ee);const ae=P.isMesh&&P.matrixWorld.determinant()<0,fe=ua(c,C,y,N,P);de.setMaterial(N,ae);let se=y.index,xe=1;if(N.wireframe===!0){if(se=s.getWireframeAttribute(y),se===void 0)return;xe=2}const be=y.drawRange,Se=y.attributes.position;let ye=be.start*xe,Ve=(be.start+be.count)*xe;Q!==null&&(ye=Math.max(ye,Q.start*xe),Ve=Math.min(Ve,(Q.start+Q.count)*xe)),se!==null?(ye=Math.max(ye,0),Ve=Math.min(Ve,se.count)):Se!=null&&(ye=Math.max(ye,0),Ve=Math.min(Ve,Se.count));const je=Ve-ye;if(je<0||je===1/0)return;re.setup(P,N,fe,y,se);let Ye,We=oe;if(se!==null&&(Ye=p.get(se),We=Ae,We.setIndex(Ye)),P.isMesh)N.wireframe===!0?(de.setLineWidth(N.wireframeLinewidth*st()),We.setMode(E.LINES)):We.setMode(E.TRIANGLES);else if(P.isLine){let Me=N.linewidth;Me===void 0&&(Me=1),de.setLineWidth(Me*st()),P.isLineSegments?We.setMode(E.LINES):P.isLineLoop?We.setMode(E.LINE_LOOP):We.setMode(E.LINE_STRIP)}else P.isPoints?We.setMode(E.POINTS):P.isSprite&&We.setMode(E.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)qn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),We.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))We.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{const Me=P._multiDrawStarts,Ze=P._multiDrawCounts,Fe=P._multiDrawCount,ht=se?p.get(se).bytesPerElement:1,Ht=pe.get(N).currentProgram.getUniforms();for(let mt=0;mt<Fe;mt++)Ht.setValue(E,"_gl_DrawID",mt),We.render(Me[mt]/ht,Ze[mt])}else if(P.isInstancedMesh)We.renderInstances(ye,je,P.count);else if(y.isInstancedBufferGeometry){const Me=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,Ze=Math.min(y.instanceCount,Me);We.renderInstances(ye,je,Ze)}else We.render(ye,je)};function Xe(c,C,y){c.transparent===!0&&c.side===Rt&&c.forceSinglePass===!1?(c.side=Et,c.needsUpdate=!0,un(c,C,y),c.side=on,c.needsUpdate=!0,un(c,C,y),c.side=Rt):un(c,C,y)}this.compile=function(c,C,y=null){y===null&&(y=c),r=ve.get(y),r.init(C),U.push(r),y.traverseVisible(function(P){P.isLight&&P.layers.test(C.layers)&&(r.pushLight(P),P.castShadow&&r.pushShadow(P))}),c!==y&&c.traverseVisible(function(P){P.isLight&&P.layers.test(C.layers)&&(r.pushLight(P),P.castShadow&&r.pushShadow(P))}),r.setupLights();const N=new Set;return c.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;const Q=P.material;if(Q)if(Array.isArray(Q))for(let ae=0;ae<Q.length;ae++){const fe=Q[ae];Xe(fe,y,P),N.add(fe)}else Xe(Q,y,P),N.add(Q)}),r=U.pop(),N},this.compileAsync=function(c,C,y=null){const N=this.compile(c,C,y);return new Promise(P=>{function Q(){if(N.forEach(function(ae){pe.get(ae).currentProgram.isReady()&&N.delete(ae)}),N.size===0){P(c);return}setTimeout(Q,10)}Ue.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let He=null;function xt(c){He&&He(c)}function St(){Lt.stop()}function pi(){Lt.start()}const Lt=new ta;Lt.setAnimationLoop(xt),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(c){He=c,j.setAnimationLoop(c),c===null?Lt.stop():Lt.start()},j.addEventListener("sessionstart",St),j.addEventListener("sessionend",pi),this.render=function(c,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(C),C=j.getCamera()),c.isScene===!0&&c.onBeforeRender(T,c,C,k),r=ve.get(c,U.length),r.init(C),U.push(r),$.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),Je.setFromProjectionMatrix($,Ei,C.reversedDepth),z=this.localClippingEnabled,ze=ee.init(this.clippingPlanes,z),l=B.get(c,x.length),l.init(),x.push(l),j.enabled===!0&&j.isPresenting===!0){const Q=T.xr.getDepthSensingMesh();Q!==null&&Ln(Q,C,-1/0,T.sortObjects)}Ln(c,C,0,T.sortObjects),l.finish(),T.sortObjects===!0&&l.sort(ge,Te),Ne=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ne&&me.addToRenderList(l,c),this.info.render.frame++,ze===!0&&ee.beginShadows();const y=r.state.shadowsArray;he.render(y,c,C),ze===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const N=l.opaque,P=l.transmissive;if(r.setupLights(),C.isArrayCamera){const Q=C.cameras;if(P.length>0)for(let ae=0,fe=Q.length;ae<fe;ae++){const se=Q[ae];mi(N,P,c,se)}Ne&&me.render(c);for(let ae=0,fe=Q.length;ae<fe;ae++){const se=Q[ae];hi(l,c,se,se.viewport)}}else P.length>0&&mi(N,P,c,C),Ne&&me.render(c),hi(l,c,C);k!==null&&O===0&&(we.updateMultisampleRenderTarget(k),we.updateRenderTargetMipmap(k)),c.isScene===!0&&c.onAfterRender(T,c,C),re.resetDefaultState(),h=-1,f=null,U.pop(),U.length>0?(r=U[U.length-1],ze===!0&&ee.setGlobalState(T.clippingPlanes,r.state.camera)):r=null,x.pop(),x.length>0?l=x[x.length-1]:l=null};function Ln(c,C,y,N){if(c.visible===!1)return;if(c.layers.test(C.layers)){if(c.isGroup)y=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(C);else if(c.isLight)r.pushLight(c),c.castShadow&&r.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||Je.intersectsSprite(c)){N&&Ce.setFromMatrixPosition(c.matrixWorld).applyMatrix4($);const ae=D.update(c),fe=c.material;fe.visible&&l.push(c,ae,fe,y,Ce.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||Je.intersectsObject(c))){const ae=D.update(c),fe=c.material;if(N&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),Ce.copy(c.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ce.copy(ae.boundingSphere.center)),Ce.applyMatrix4(c.matrixWorld).applyMatrix4($)),Array.isArray(fe)){const se=ae.groups;for(let xe=0,be=se.length;xe<be;xe++){const Se=se[xe],ye=fe[Se.materialIndex];ye&&ye.visible&&l.push(c,ae,ye,y,Ce.z,Se)}}else fe.visible&&l.push(c,ae,fe,y,Ce.z,null)}}const Q=c.children;for(let ae=0,fe=Q.length;ae<fe;ae++)Ln(Q[ae],C,y,N)}function hi(c,C,y,N){const P=c.opaque,Q=c.transmissive,ae=c.transparent;r.setupLightsView(y),ze===!0&&ee.setGlobalState(T.clippingPlanes,y),N&&de.viewport(R.copy(N)),P.length>0&&fn(P,C,y),Q.length>0&&fn(Q,C,y),ae.length>0&&fn(ae,C,y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function mi(c,C,y,N){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[N.id]===void 0&&(r.state.transmissionRenderTarget[N.id]=new qt(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Rn:Bt,minFilter:tn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const Q=r.state.transmissionRenderTarget[N.id],ae=N.viewport||R;Q.setSize(ae.z*T.transmissionResolutionScale,ae.w*T.transmissionResolutionScale);const fe=T.getRenderTarget(),se=T.getActiveCubeFace(),xe=T.getActiveMipmapLevel();T.setRenderTarget(Q),T.getClearColor(Y),K=T.getClearAlpha(),K<1&&T.setClearColor(16777215,.5),T.clear(),Ne&&me.render(y);const be=T.toneMapping;T.toneMapping=Ut;const Se=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),r.setupLightsView(N),ze===!0&&ee.setGlobalState(T.clippingPlanes,N),fn(c,y,N),we.updateMultisampleRenderTarget(Q),we.updateRenderTargetMipmap(Q),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ve=0,je=C.length;Ve<je;Ve++){const Ye=C[Ve],We=Ye.object,Me=Ye.geometry,Ze=Ye.material,Fe=Ye.group;if(Ze.side===Rt&&We.layers.test(N.layers)){const ht=Ze.side;Ze.side=Et,Ze.needsUpdate=!0,_i(We,y,N,Me,Ze,Fe),Ze.side=ht,Ze.needsUpdate=!0,ye=!0}}ye===!0&&(we.updateMultisampleRenderTarget(Q),we.updateRenderTargetMipmap(Q))}T.setRenderTarget(fe,se,xe),T.setClearColor(Y,K),Se!==void 0&&(N.viewport=Se),T.toneMapping=be}function fn(c,C,y){const N=C.isScene===!0?C.overrideMaterial:null;for(let P=0,Q=c.length;P<Q;P++){const ae=c[P],fe=ae.object,se=ae.geometry,xe=ae.group;let be=ae.material;be.allowOverride===!0&&N!==null&&(be=N),fe.layers.test(y.layers)&&_i(fe,C,y,se,be,xe)}}function _i(c,C,y,N,P,Q){c.onBeforeRender(T,C,y,N,P,Q),c.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),P.onBeforeRender(T,C,y,N,c,Q),P.transparent===!0&&P.side===Rt&&P.forceSinglePass===!1?(P.side=Et,P.needsUpdate=!0,T.renderBufferDirect(y,C,N,P,c,Q),P.side=on,P.needsUpdate=!0,T.renderBufferDirect(y,C,N,P,c,Q),P.side=Rt):T.renderBufferDirect(y,C,N,P,c,Q),c.onAfterRender(T,C,y,N,P,Q)}function un(c,C,y){C.isScene!==!0&&(C=Ee);const N=pe.get(c),P=r.state.lights,Q=r.state.shadowsArray,ae=P.state.version,fe=G.getParameters(c,P.state,Q,C,y),se=G.getProgramCacheKey(fe);let xe=N.programs;N.environment=c.isMeshStandardMaterial?C.environment:null,N.fog=C.fog,N.envMap=(c.isMeshStandardMaterial?tt:ot).get(c.envMap||N.environment),N.envMapRotation=N.environment!==null&&c.envMap===null?C.environmentRotation:c.envMapRotation,xe===void 0&&(c.addEventListener("dispose",X),xe=new Map,N.programs=xe);let be=xe.get(se);if(be!==void 0){if(N.currentProgram===be&&N.lightsStateVersion===ae)return vi(c,fe),be}else fe.uniforms=G.getUniforms(c),c.onBeforeCompile(fe,T),be=G.acquireProgram(fe,se),xe.set(se,be),N.uniforms=fe.uniforms;const Se=N.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Se.clippingPlanes=ee.uniform),vi(c,fe),N.needsLights=pa(c),N.lightsStateVersion=ae,N.needsLights&&(Se.ambientLightColor.value=P.state.ambient,Se.lightProbe.value=P.state.probe,Se.directionalLights.value=P.state.directional,Se.directionalLightShadows.value=P.state.directionalShadow,Se.spotLights.value=P.state.spot,Se.spotLightShadows.value=P.state.spotShadow,Se.rectAreaLights.value=P.state.rectArea,Se.ltc_1.value=P.state.rectAreaLTC1,Se.ltc_2.value=P.state.rectAreaLTC2,Se.pointLights.value=P.state.point,Se.pointLightShadows.value=P.state.pointShadow,Se.hemisphereLights.value=P.state.hemi,Se.directionalShadowMap.value=P.state.directionalShadowMap,Se.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Se.spotShadowMap.value=P.state.spotShadowMap,Se.spotLightMatrix.value=P.state.spotLightMatrix,Se.spotLightMap.value=P.state.spotLightMap,Se.pointShadowMap.value=P.state.pointShadowMap,Se.pointShadowMatrix.value=P.state.pointShadowMatrix),N.currentProgram=be,N.uniformsList=null,be}function gi(c){if(c.uniformsList===null){const C=c.currentProgram.getUniforms();c.uniformsList=vn.seqWithValue(C.seq,c.uniforms)}return c.uniformsList}function vi(c,C){const y=pe.get(c);y.outputColorSpace=C.outputColorSpace,y.batching=C.batching,y.batchingColor=C.batchingColor,y.instancing=C.instancing,y.instancingColor=C.instancingColor,y.instancingMorph=C.instancingMorph,y.skinning=C.skinning,y.morphTargets=C.morphTargets,y.morphNormals=C.morphNormals,y.morphColors=C.morphColors,y.morphTargetsCount=C.morphTargetsCount,y.numClippingPlanes=C.numClippingPlanes,y.numIntersection=C.numClipIntersection,y.vertexAlphas=C.vertexAlphas,y.vertexTangents=C.vertexTangents,y.toneMapping=C.toneMapping}function ua(c,C,y,N,P){C.isScene!==!0&&(C=Ee),we.resetTextureUnits();const Q=C.fog,ae=N.isMeshStandardMaterial?C.environment:null,fe=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:bn,se=(N.isMeshStandardMaterial?tt:ot).get(N.envMap||ae),xe=N.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,be=!!y.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Se=!!y.morphAttributes.position,ye=!!y.morphAttributes.normal,Ve=!!y.morphAttributes.color;let je=Ut;N.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(je=T.toneMapping);const Ye=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,We=Ye!==void 0?Ye.length:0,Me=pe.get(N),Ze=r.state.lights;if(ze===!0&&(z===!0||c!==f)){const lt=c===f&&N.id===h;ee.setState(N,c,lt)}let Fe=!1;N.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Ze.state.version||Me.outputColorSpace!==fe||P.isBatchedMesh&&Me.batching===!1||!P.isBatchedMesh&&Me.batching===!0||P.isBatchedMesh&&Me.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Me.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Me.instancing===!1||!P.isInstancedMesh&&Me.instancing===!0||P.isSkinnedMesh&&Me.skinning===!1||!P.isSkinnedMesh&&Me.skinning===!0||P.isInstancedMesh&&Me.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Me.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Me.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Me.instancingMorph===!1&&P.morphTexture!==null||Me.envMap!==se||N.fog===!0&&Me.fog!==Q||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ee.numPlanes||Me.numIntersection!==ee.numIntersection)||Me.vertexAlphas!==xe||Me.vertexTangents!==be||Me.morphTargets!==Se||Me.morphNormals!==ye||Me.morphColors!==Ve||Me.toneMapping!==je||Me.morphTargetsCount!==We)&&(Fe=!0):(Fe=!0,Me.__version=N.version);let ht=Me.currentProgram;Fe===!0&&(ht=un(N,C,P));let Ht=!1,mt=!1,Qt=!1;const Qe=ht.getUniforms(),_t=Me.uniforms;if(de.useProgram(ht.program)&&(Ht=!0,mt=!0,Qt=!0),N.id!==h&&(h=N.id,mt=!0),Ht||f!==c){de.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),Qe.setValue(E,"projectionMatrix",c.projectionMatrix),Qe.setValue(E,"viewMatrix",c.matrixWorldInverse);const ut=Qe.map.cameraPosition;ut!==void 0&&ut.setValue(E,le.setFromMatrixPosition(c.matrixWorld)),Re.logarithmicDepthBuffer&&Qe.setValue(E,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Qe.setValue(E,"isOrthographic",c.isOrthographicCamera===!0),f!==c&&(f=c,mt=!0,Qt=!0)}if(P.isSkinnedMesh){Qe.setOptional(E,P,"bindMatrix"),Qe.setOptional(E,P,"bindMatrixInverse");const lt=P.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Qe.setValue(E,"boneTexture",lt.boneTexture,we))}P.isBatchedMesh&&(Qe.setOptional(E,P,"batchingTexture"),Qe.setValue(E,"batchingTexture",P._matricesTexture,we),Qe.setOptional(E,P,"batchingIdTexture"),Qe.setValue(E,"batchingIdTexture",P._indirectTexture,we),Qe.setOptional(E,P,"batchingColorTexture"),P._colorsTexture!==null&&Qe.setValue(E,"batchingColorTexture",P._colorsTexture,we));const gt=y.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0)&&J.update(P,y,ht),(mt||Me.receiveShadow!==P.receiveShadow)&&(Me.receiveShadow=P.receiveShadow,Qe.setValue(E,"receiveShadow",P.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(_t.envMap.value=se,_t.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&C.environment!==null&&(_t.envMapIntensity.value=C.environmentIntensity),mt&&(Qe.setValue(E,"toneMappingExposure",T.toneMappingExposure),Me.needsLights&&da(_t,Qt),Q&&N.fog===!0&&q.refreshFogUniforms(_t,Q),q.refreshMaterialUniforms(_t,N,H,te,r.state.transmissionRenderTarget[c.id]),vn.upload(E,gi(Me),_t,we)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(vn.upload(E,gi(Me),_t,we),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Qe.setValue(E,"center",P.center),Qe.setValue(E,"modelViewMatrix",P.modelViewMatrix),Qe.setValue(E,"normalMatrix",P.normalMatrix),Qe.setValue(E,"modelMatrix",P.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const lt=N.uniformsGroups;for(let ut=0,Dn=lt.length;ut<Dn;ut++){const Dt=lt[ut];Le.update(Dt,ht),Le.bind(Dt,ht)}}return ht}function da(c,C){c.ambientLightColor.needsUpdate=C,c.lightProbe.needsUpdate=C,c.directionalLights.needsUpdate=C,c.directionalLightShadows.needsUpdate=C,c.pointLights.needsUpdate=C,c.pointLightShadows.needsUpdate=C,c.spotLights.needsUpdate=C,c.spotLightShadows.needsUpdate=C,c.rectAreaLights.needsUpdate=C,c.hemisphereLights.needsUpdate=C}function pa(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(c,C,y){const N=pe.get(c);N.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),pe.get(c.texture).__webglTexture=C,pe.get(c.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:y,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,C){const y=pe.get(c);y.__webglFramebuffer=C,y.__useDefaultFramebuffer=C===void 0};const ha=E.createFramebuffer();this.setRenderTarget=function(c,C=0,y=0){k=c,L=C,O=y;let N=!0,P=null,Q=!1,ae=!1;if(c){const se=pe.get(c);if(se.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(E.FRAMEBUFFER,null),N=!1;else if(se.__webglFramebuffer===void 0)we.setupRenderTarget(c);else if(se.__hasExternalTextures)we.rebindTextures(c,pe.get(c.texture).__webglTexture,pe.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Se=c.depthTexture;if(se.__boundDepthTexture!==Se){if(Se!==null&&pe.has(Se)&&(c.width!==Se.image.width||c.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(c)}}const xe=c.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ae=!0);const be=pe.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(be[C])?P=be[C][y]:P=be[C],Q=!0):c.samples>0&&we.useMultisampledRTT(c)===!1?P=pe.get(c).__webglMultisampledFramebuffer:Array.isArray(be)?P=be[y]:P=be,R.copy(c.viewport),I.copy(c.scissor),W=c.scissorTest}else R.copy(De).multiplyScalar(H).floor(),I.copy(Ge).multiplyScalar(H).floor(),W=et;if(y!==0&&(P=ha),de.bindFramebuffer(E.FRAMEBUFFER,P)&&N&&de.drawBuffers(c,P),de.viewport(R),de.scissor(I),de.setScissorTest(W),Q){const se=pe.get(c.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+C,se.__webglTexture,y)}else if(ae){const se=C;for(let xe=0;xe<c.textures.length;xe++){const be=pe.get(c.textures[xe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+xe,be.__webglTexture,y,se)}}else if(c!==null&&y!==0){const se=pe.get(c.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,se.__webglTexture,y)}h=-1},this.readRenderTargetPixels=function(c,C,y,N,P,Q,ae,fe=0){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&ae!==void 0&&(se=se[ae]),se){de.bindFramebuffer(E.FRAMEBUFFER,se);try{const xe=c.textures[fe],be=xe.format,Se=xe.type;if(!Re.textureFormatReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=c.width-N&&y>=0&&y<=c.height-P&&(c.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+fe),E.readPixels(C,y,N,P,_e.convert(be),_e.convert(Se),Q))}finally{const xe=k!==null?pe.get(k).__webglFramebuffer:null;de.bindFramebuffer(E.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(c,C,y,N,P,Q,ae,fe=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&ae!==void 0&&(se=se[ae]),se)if(C>=0&&C<=c.width-N&&y>=0&&y<=c.height-P){de.bindFramebuffer(E.FRAMEBUFFER,se);const xe=c.textures[fe],be=xe.format,Se=xe.type;if(!Re.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,ye),E.bufferData(E.PIXEL_PACK_BUFFER,Q.byteLength,E.STREAM_READ),c.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+fe),E.readPixels(C,y,N,P,_e.convert(be),_e.convert(Se),0);const Ve=k!==null?pe.get(k).__webglFramebuffer:null;de.bindFramebuffer(E.FRAMEBUFFER,Ve);const je=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Ea(E,je,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,ye),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Q),E.deleteBuffer(ye),E.deleteSync(je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,C=null,y=0){const N=Math.pow(2,-y),P=Math.floor(c.image.width*N),Q=Math.floor(c.image.height*N),ae=C!==null?C.x:0,fe=C!==null?C.y:0;we.setTexture2D(c,0),E.copyTexSubImage2D(E.TEXTURE_2D,y,0,0,ae,fe,P,Q),de.unbindTexture()};const ma=E.createFramebuffer(),_a=E.createFramebuffer();this.copyTextureToTexture=function(c,C,y=null,N=null,P=0,Q=null){Q===null&&(P!==0?(qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=P,P=0):Q=0);let ae,fe,se,xe,be,Se,ye,Ve,je;const Ye=c.isCompressedTexture?c.mipmaps[Q]:c.image;if(y!==null)ae=y.max.x-y.min.x,fe=y.max.y-y.min.y,se=y.isBox3?y.max.z-y.min.z:1,xe=y.min.x,be=y.min.y,Se=y.isBox3?y.min.z:0;else{const gt=Math.pow(2,-P);ae=Math.floor(Ye.width*gt),fe=Math.floor(Ye.height*gt),c.isDataArrayTexture?se=Ye.depth:c.isData3DTexture?se=Math.floor(Ye.depth*gt):se=1,xe=0,be=0,Se=0}N!==null?(ye=N.x,Ve=N.y,je=N.z):(ye=0,Ve=0,je=0);const We=_e.convert(C.format),Me=_e.convert(C.type);let Ze;C.isData3DTexture?(we.setTexture3D(C,0),Ze=E.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(we.setTexture2DArray(C,0),Ze=E.TEXTURE_2D_ARRAY):(we.setTexture2D(C,0),Ze=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,C.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,C.unpackAlignment);const Fe=E.getParameter(E.UNPACK_ROW_LENGTH),ht=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ht=E.getParameter(E.UNPACK_SKIP_PIXELS),mt=E.getParameter(E.UNPACK_SKIP_ROWS),Qt=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ye.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ye.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,xe),E.pixelStorei(E.UNPACK_SKIP_ROWS,be),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Se);const Qe=c.isDataArrayTexture||c.isData3DTexture,_t=C.isDataArrayTexture||C.isData3DTexture;if(c.isDepthTexture){const gt=pe.get(c),lt=pe.get(C),ut=pe.get(gt.__renderTarget),Dn=pe.get(lt.__renderTarget);de.bindFramebuffer(E.READ_FRAMEBUFFER,ut.__webglFramebuffer),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Dt=0;Dt<se;Dt++)Qe&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(c).__webglTexture,P,Se+Dt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(C).__webglTexture,Q,je+Dt)),E.blitFramebuffer(xe,be,ae,fe,ye,Ve,ae,fe,E.DEPTH_BUFFER_BIT,E.NEAREST);de.bindFramebuffer(E.READ_FRAMEBUFFER,null),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(P!==0||c.isRenderTargetTexture||pe.has(c)){const gt=pe.get(c),lt=pe.get(C);de.bindFramebuffer(E.READ_FRAMEBUFFER,ma),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,_a);for(let ut=0;ut<se;ut++)Qe?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,gt.__webglTexture,P,Se+ut):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,gt.__webglTexture,P),_t?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,lt.__webglTexture,Q,je+ut):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,lt.__webglTexture,Q),P!==0?E.blitFramebuffer(xe,be,ae,fe,ye,Ve,ae,fe,E.COLOR_BUFFER_BIT,E.NEAREST):_t?E.copyTexSubImage3D(Ze,Q,ye,Ve,je+ut,xe,be,ae,fe):E.copyTexSubImage2D(Ze,Q,ye,Ve,xe,be,ae,fe);de.bindFramebuffer(E.READ_FRAMEBUFFER,null),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else _t?c.isDataTexture||c.isData3DTexture?E.texSubImage3D(Ze,Q,ye,Ve,je,ae,fe,se,We,Me,Ye.data):C.isCompressedArrayTexture?E.compressedTexSubImage3D(Ze,Q,ye,Ve,je,ae,fe,se,We,Ye.data):E.texSubImage3D(Ze,Q,ye,Ve,je,ae,fe,se,We,Me,Ye):c.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Q,ye,Ve,ae,fe,We,Me,Ye.data):c.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Q,ye,Ve,Ye.width,Ye.height,We,Ye.data):E.texSubImage2D(E.TEXTURE_2D,Q,ye,Ve,ae,fe,We,Me,Ye);E.pixelStorei(E.UNPACK_ROW_LENGTH,Fe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ht),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ht),E.pixelStorei(E.UNPACK_SKIP_ROWS,mt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Qt),Q===0&&C.generateMipmaps&&E.generateMipmap(Ze),de.unbindTexture()},this.initRenderTarget=function(c){pe.get(c).__webglFramebuffer===void 0&&we.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?we.setTextureCube(c,0):c.isData3DTexture?we.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?we.setTexture2DArray(c,0):we.setTexture2D(c,0),de.unbindTexture()},this.resetState=function(){L=0,O=0,k=null,de.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(n),t.unpackColorSpace=nt._getUnpackColorSpace()}}const jt=new Oe;function vt(e,n,t,i,o,a){const d=2*Math.PI*o/4,u=Math.max(a-2*o,0),M=Math.PI/4;jt.copy(n),jt[i]=0,jt.normalize();const _=.5*d/(d+u),m=1-jt.angleTo(e)/M;return Math.sign(jt[t])===1?m*_:u/(d+u)+_+_*(1-m)}class fi extends ci{constructor(n=1,t=1,i=1,o=2,a=.1){const d=o*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:o,radius:a},d===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const M=new Oe,_=new Oe,m=new Oe(n,t,i).divideScalar(2).subScalar(a),g=this.attributes.position.array,S=this.attributes.normal.array,v=this.attributes.uv.array,w=g.length/6,b=new Oe,l=.5/d;for(let r=0,x=0;r<g.length;r+=3,x+=2)switch(M.fromArray(g,r),_.copy(M),_.x-=Math.sign(_.x)*l,_.y-=Math.sign(_.y)*l,_.z-=Math.sign(_.z)*l,_.normalize(),g[r+0]=m.x*Math.sign(M.x)+_.x*a,g[r+1]=m.y*Math.sign(M.y)+_.y*a,g[r+2]=m.z*Math.sign(M.z)+_.z*a,S[r+0]=_.x,S[r+1]=_.y,S[r+2]=_.z,Math.floor(r/w)){case 0:b.set(1,0,0),v[x+0]=vt(b,_,"z","y",a,i),v[x+1]=1-vt(b,_,"y","z",a,t);break;case 1:b.set(-1,0,0),v[x+0]=1-vt(b,_,"z","y",a,i),v[x+1]=1-vt(b,_,"y","z",a,t);break;case 2:b.set(0,1,0),v[x+0]=1-vt(b,_,"x","z",a,n),v[x+1]=vt(b,_,"z","x",a,i);break;case 3:b.set(0,-1,0),v[x+0]=1-vt(b,_,"x","z",a,n),v[x+1]=1-vt(b,_,"z","x",a,i);break;case 4:b.set(0,0,1),v[x+0]=1-vt(b,_,"x","y",a,n),v[x+1]=1-vt(b,_,"y","x",a,t);break;case 5:b.set(0,0,-1),v[x+0]=vt(b,_,"x","y",a,n),v[x+1]=1-vt(b,_,"y","x",a,t);break}}static fromJSON(n){return new fi(n.width,n.height,n.depth,n.segments,n.radius)}}function Au(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),a={},d={},u=e[0].morphTargetsRelative,M=new si;let _=0;for(let m=0;m<e.length;++m){const g=e[m];let S=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in g.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;a[v]===void 0&&(a[v]=[]),a[v].push(g.attributes[v]),S++}if(S!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(u!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in g.morphAttributes){if(!o.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;d[v]===void 0&&(d[v]=[]),d[v].push(g.morphAttributes[v])}if(n){let v;if(t)v=g.index.count;else if(g.attributes.position!==void 0)v=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;M.addGroup(_,v,m),_+=v}}if(t){let m=0;const g=[];for(let S=0;S<e.length;++S){const v=e[S].index;for(let w=0;w<v.count;++w)g.push(v.getX(w)+m);m+=e[S].attributes.position.count}M.setIndex(g)}for(const m in a){const g=Rr(a[m]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;M.setAttribute(m,g)}for(const m in d){const g=d[m][0].length;if(g===0)break;M.morphAttributes=M.morphAttributes||{},M.morphAttributes[m]=[];for(let S=0;S<g;++S){const v=[];for(let b=0;b<d[m].length;++b)v.push(d[m][b][S]);const w=Rr(v);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;M.morphAttributes[m].push(w)}}return M}function Rr(e){let n,t,i,o=-1,a=0;for(let _=0;_<e.length;++_){const m=e[_];if(n===void 0&&(n=m.array.constructor),n!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=m.gpuType),o!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=m.count*t}const d=new n(a),u=new rn(d,t,i);let M=0;for(let _=0;_<e.length;++_){const m=e[_];if(m.isInterleavedBufferAttribute){const g=M/t;for(let S=0,v=m.count;S<v;S++)for(let w=0;w<t;w++){const b=m.getComponent(S,w);u.setComponent(S+g,w,b)}}else d.set(m.array,M);M+=m.count*t}return o!==void 0&&(u.gpuType=o),u}const br={thiago:[.16,.15,"",!1,1,2],gaga:[0,0,"full",!1,2,0],betinho:[.03,.06,"chin",!1,2,1],joao:[.08,.09,"",!1,0,2],ryan:[.34,.21,"goatee",!1,0,3],leonel:[.19,.16,"goatee",!1,1,3],gn:[.17,.14,"full",!1,0,3],fabio:[.12,.12,"full",!1,2,1],bahia:[.27,.2,"stache",!1,2,1],"felipe-potter":[.34,.21,"",!0,1,3],pele:[.09,.1,"full",!1,2,1],ronan:[.07,.08,"goatee",!1,2,2],lucas:[.14,.12,"full",!0,0,2],gabe:[.41,.23,"stache",!1,1,0],lionel:[.31,.19,"",!0,2,0]},Xn=new Map;function Ru(e,n,t){if(!n)return null;const i=[];for(let o=0;o<3;o++){const a=[20,14,7][o];for(let d=0;d<a;d++){const u=(d+o*.5)*2*Math.PI/a,M=[.84,.58,.26][o],_=Math.sin(d*17+o*5),m=n*(1+.23*_),g=new Qr(1,8,6);g.scale(.21+m*.35,m,.21+m*.3),g.translate(M*Math.sin(u),.82+o*.092+e*.59+.05*_+(t==="bahia"?.14*Math.sin(u):0),(M+e*.21)*Math.cos(u)),i.push(g)}}return Au(i)}function Cr(e){var b;if(Xn.has(e))return Xn.get(e);const[n,t,i,o,a,d]=br[e]??br.joao,u=((b=ea(e))==null?void 0:b.skin)??"#c88c64",M=e==="bahia"?"#563022":e==="gaga"?"#392521":"#211820",_=document.createElement("canvas");_.width=512,_.height=256;const m=_.getContext("2d");m.scale(2,2),m.lineCap=m.lineJoin="round";function g(l,r,...x){m.strokeStyle=l,m.lineWidth=r,m.beginPath(),m.moveTo(x[0],x[1]),x.length===6?m.quadraticCurveTo(...x.slice(2)):m.lineTo(...x.slice(2)),m.stroke()}function S(l,r,x,U,T){m.fillStyle=T,m.beginPath(),m.ellipse(l,r,x,U,0,0,Math.PI*2),m.fill()}m.fillStyle=u,m.fillRect(0,0,256,128),m.fillStyle=M,m.beginPath(),m.moveTo(0,0),m.lineTo(256,0);for(let l=256;l>=0;l--){const r=Math.cos((l-64)*Math.PI/128),x=e==="gaga"?Math.max(0,40-65*r):r>.64?29+n*26+t*12*Math.sin(l*.69):56-r*29;m.lineTo(l,x)}if(m.fill(),i==="full"){m.fillRect(0,76,256,52),S(64,75,30,22,u);for(const l of[-1,1])g(M,12,64+l*40,41,64+l*33,79,64+l*16,98)}else if(i==="goatee"||i==="chin"){m.fillRect(43,113,42,15);for(const l of[-1,1])g(M,i==="chin"?6:10,64,114,64+l*14,113,64+l*22,104);i==="goatee"&&S(64,101,5,4,M)}for(const l of[-1,1]){const r=64+l*12;g(M,3.5,r-l*6,47+d,r,45,r+l*6,46-d),S(r,60,3.25,6.4,"#171220"),S(r-.7,57,1,1.65,"white"),i&&i!=="chin"&&g(M,e==="gabe"?1.8:3.6,64+l,74,64+l*6,73,64+l*10,77),o&&(m.strokeStyle="#17121b",m.lineWidth=2.8,m.beginPath(),m.roundRect(r-10,50,20,19,4),m.stroke(),g("#17121b",2.8,r+l*10,55,r+l*29,53),g("#ffe7d6",1,r-7,55,r-4,53))}o&&g("#17121b",3,62,57,66,57),a===2?(m.fillStyle="#331a25",m.beginPath(),m.moveTo(52,80),m.quadraticCurveTo(64,102,76,80),m.fill(),g("#fff8e9",3,55,81,64,84,73,81)):g("#381b21",2.4,57,82,64,82+6*a,71,82);const v=new Go(_);v.colorSpace=Ir;const w={texture:v,hair:M,geometry:Ru(n,t,e)};return Xn.set(e,w),w}const Yn=new Qr(1,20,13),bu=new fi(1,1,1,1,.21),Pr=.79,Cu=new jr([[0,-1],[.68,-1],[.84,-.97],[.95,-.86],[1,-.68],[1,.63],[.97,.79],[.87,.94],[.72,1],[0,1]].map(([e,n])=>new ct(e,n)),24),ui=new jr([[0,-1],[.59,-1],[.78,-.96],[.9,-.84],[.95,-.65],[1,.47],[.99,.67],[.91,.85],[.77,.96],[.61,1],[0,1]].map(([e,n])=>new ct(e,n)),32).rotateY(-Math.PI/2),Ur=ui.attributes.uv;for(let e=0;e<Ur.count;e++)Ur.setY(e,(ui.attributes.position.getY(e)+1)*.5);const Tn=new Vo(new Uint8Array([54,144,250]),3,1,zr);Tn.minFilter=Tn.magFilter=Kt;Tn.needsUpdate=!0;const Pu=new ke(2237495);function en(e,n,t=null){const i=new Ho({gradientMap:Tn,map:t,toneMapped:!1});return i.customProgramCacheKey=()=>`player-toon-${e}`,i.onBeforeCompile=o=>{Object.assign(o.uniforms,n),o.vertexShader=`varying vec3 kitPosition;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
kitPosition = position;`),o.fragmentShader=`
   varying vec3 kitPosition;
   uniform vec3 kitPrimary, kitTrim, kitShorts;
   #define KIT_PART ${e}
  `+o.fragmentShader.replace("#include <color_fragment>",`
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
  `)},i}const oa=Jr.lerp,Mt=e=>Jr.clamp(e,0,1),Wt=e=>e*e*(3-2*e),it=(e,n,t,i=[-.2,.105,.05],o=[.2,.105,-.06])=>[...e,...n,...t,...i,...o],ft=it([.65,.13,0],[-.47,-.04,.15],[.47,-.04,.15]),sa=it([.45,.43,-.22],[-.54,-.17,-.55],[.56,-.14,-.58],[-.27,.105,.14],[.27,.105,-.19]),ca=it([.79,-.17,0],[-.52,1.14,.38],[.52,1.14,.38],[-.23,.01,-.26],[.23,.01,-.26]),Lr=it([.75,-.36,-.61],[-.56,.98,.55],[.67,.78,-.71],[-.33,.29,.18],[.33,.48,-.47]),la=it([.85,.14,.49],[-.55,-.25,.24],[.39,1.41,.62],[-.25,-.15,.37],[.21,.15,-.38]),fa=it([.57,.83,.71],[-.48,-.25,-.12],[.1,-.47,.96],[-.26,.35,.46],[.28,.54,-.31]),Un=it([.46,.38,0],[-.56,-.17,.24],[.56,-.17,.24],[-.29,.105,.15],[.29,.105,-.1]),ai=it([.43,.4,0],[-.16,-.19,.66],[.16,-.19,.66],[-.31,.105,.18],[.31,.105,-.13]),Uu=it([.56,.34,0],[-.14,-.03,.8],[.14,-.03,.8],[-.28,.105,.16],[.28,.105,-.1]),xn=it([.61,-.08,0],[-.31,.7,.46],[.31,.7,.46]),Lu=it([.75,-.12,0],[-.33,1.13,.48],[.33,1.13,.48]),An=it([.79,.19,0],[-.43,1.33,.5],[.43,1.33,.5],[-.28,-.11,-.13],[.28,-.11,-.13]),di=it([.67,-.06,-.14],[-.32,.07,.48],[.42,-.17,-.31]),Du=it([.73,-.14,-.4],[-.34,1.02,.43],[.54,.5,-.46]),Dr=it([.32,1.16,0],[-.24,.2,.74],[.24,.2,.74],[-.26,.24,-.82],[.28,.29,-.72]),wu=it([.49,-.68,.27],[-.66,.03,-.07],[.66,.21,.09]),Iu=[[0,sa],[.18,ca],[.49,Lr],[.66,Lr],[.86,ft],[1,Un],[1.15,ft]],yu=[[0,la],[.23,fa],[.73,Un],[1,ft]],Nu=[[0,la],[.24,fa],[.68,di],[1,ft]],Ou=[[0,ai],[.24,Uu],[.58,ai],[1,ft]],Fu=[[0,xn],[.24,Lu],[.57,xn],[1,ft]],Bu=[[0,sa],[.19,ca],[.36,An],[.62,An],[.91,xn],[1,Un],[1.15,ft]],Gu=[[0,An],[.39,An],[.78,xn],[1,ft]],Hu=[[0,ai],[.27,Dr],[.57,Dr],[1,ft]],Vu=[[0,di],[.62,Du],[1,ft]],ku=it([.55,-1.04,-.45],[-.87,.53,.45],[.6,-.31,.64],[-.31,.42,.96],[.53,.18,.48]),zu=it([.48,-1.83,.38],[-.61,.26,.59],[.91,.52,.32],[-.49,1.23,.59],[.27,.62,1.01]),Kn=it([.29,-1.56,0],[-.78,.22,-.16],[.69,-.19,-.16],[-.4,.12,.9],[.32,.12,.72]),Wu=it([.39,-1.42,-.08],[-.8,.16,.03],[.72,-.14,.19],[-.43,.48,.81],[.29,.28,.73]),Xu=[[0,wu],[.45,ku],[.77,zu],[1,Kn],[1.11,Wu],[1.24,Kn],[1.72,Kn],[1.86,Un],[2,ft]];function Pt(e,n,t){const i=e.findIndex(([v])=>v>n);if(i<1){t.set(e[i===0?0:e.length-1][1]);return}const[o,a]=e[i-1],[d,u]=e[i],M=e[i-2],_=e[i+1],m=d-o,g=(n-o)/m,S=Wt(g);for(let v=0;v<t.length;v++){const w=(u[v]-a[v])/m,b=M?wr((a[v]-M[1][v])/(o-M[0]),w):0,l=_?wr(w,(_[1][v]-u[v])/(_[0]-d)):0;t[v]=oa(a[v],u[v],S)+m*g*(1-g)*(b*(1-g)-l*g)}}const wr=(e,n)=>e*n>0?2*e*n/(e+n):0;function kt(e,n,t,i,o,a){const d=new Ct(n,t);return d.scale.set(i,o,a),e.add(d),d}class $u{constructor(){this.root=new Bn,this.root.scale.setScalar(Pr),this.kit={kitPrimary:{value:new ke},kitTrim:{value:new ke},kitShorts:{value:new ke}};const n=en(0,this.kit),t=en(0,this.kit,Cr("joao").texture),i=en(1,this.kit),o=en(2,this.kit);this.skin=n,this.body=new Bn,this.root.add(this.body),this.trunk=kt(this.body,Cu,i,.255,.333,.205),this.headPivot=new Bn,this.headPivot.position.y=.86,this.body.add(this.headPivot),this.head=kt(this.headPivot,ui,t,.31,.324,.277),this.hair=kt(this.head,Yn,en(0,this.kit),1,1,1),this.hair.visible=!1,this.ears=[-1,1].map(a=>{const d=kt(this.headPivot,Yn,n,.044,.066,.05);return d.position.set(a*.3,-.035,-.038),d}),this.hands=[-1,1].map(()=>kt(this.body,Yn,n,.142,.142,.142)),this.feet=[-1,1].map(()=>kt(this.root,bu,o,.268,.187,.34)),this.pose=new Float32Array(ft),this.target=new Float32Array(ft),this.impact=new Oe,this.reach=new Oe,this.airborne=!1,this.launchSpeed=8}setUniform(n,t,i){var d;if(this.team===n&&this.athleteId===t&&this.libero===i)return;this.team=n,this.athleteId=t,this.libero=i,this.kit.kitPrimary.value.set(i?"#eef4ff":n.primary),this.kit.kitTrim.value.set(i?n.primary:n.secondary),this.kit.kitShorts.value.set(n.secondary).lerp(Pu,.64);const o=((d=ea(t))==null?void 0:d.skin)??"#c88c64";this.skin.color.set(o);const a=Cr(t);this.head.material.map=a.texture,this.hair.visible=!!a.geometry,a.geometry&&(this.hair.geometry=a.geometry),this.hair.material.color.set(a.hair)}update(n,{dt:t,time:i,flight:o,clock:a,warmup:d=!1,frozenHit:u=!1}){const M=n.y>.025;M&&!this.airborne&&(this.launchSpeed=Math.max(1,n.vy)),this.airborne=M;const _=n.actionTime>0?n.actionPose:null,m=(o==null?void 0:o.playerId)===n.id&&a-o.started<.56,g=_==="attack"&&m&&o.kind==="attack",S=_==="serve",v=_==="block"||M&&Math.abs(n.x)<1.58&&(o==null?void 0:o.team)!==n.team&&(o==null?void 0:o.kind)==="attack",w=n.jumpProgress??Mt((this.launchSpeed-n.vy)/(2*this.launchSpeed));let b=d||n.dive?n.facing:n.team?Math.PI:0;(g||S)&&m?b=Math.atan2(o.target.z-n.z,o.target.x-n.x):n.action==="run"&&!_&&!M&&n.jumpProgress==null&&(b=n.facing),n.recoil&&(b=n.recoil.facing);const l=Math.PI/2-b-this.root.rotation.y;this.root.rotation.y+=Math.atan2(Math.sin(l),Math.cos(l))*(u?1:1-Math.exp(-t*15));const r=Mt(1-n.actionTime/.55),x=this.target;if(n.recoil)Pt(Xu,n.recoil.progress+n.recoil.groundTime,x);else if(g)Pt(yu,r,x);else if(S)Pt(Nu,r,x);else if(_==="pass")Pt(Ou,r,x);else if(_==="set")Pt(n.action==="Lançamento"?Vu:Fu,n.action==="Lançamento"?Mt(1-n.actionTime/.35):r,x);else if(_==="dive")Pt(Hu,r,x);else if(v&&m&&o.kind==="block")Pt(Gu,r,x);else if(M||n.jumpProgress!=null)Pt(v?Bu:Iu,w,x);else if(n.action==="serve-ready")x.set(di);else if(n.action==="run"){const f=Math.sin(n.anim*3.7);x.set(ft),x[0]+=.05*Math.abs(f),x[1]=.27,x[2]=.19*f,x[4]=-.1+.26*f,x[5]=.1-.58*f,x[7]=-.1-.26*f,x[8]=.1+.58*f,x[10]=.105+.34*Math.max(0,f),x[11]=.57*f,x[13]=.105+.34*Math.max(0,-f),x[14]=-.57*f}else x.set(ft),x[0]+=.019*Math.sin(i*4+n.id);const U=(g||S)&&r<.11,T=u?1:1-Math.exp(-t*(U?58:27));for(let f=0;f<x.length;f++)this.pose[f]=oa(this.pose[f],x[f],T);const[F,L,O]=this.pose;this.body.position.y=F+.048,this.body.rotation.set(L,O,-O*.24);const k=Mt((.65-F)*3+Math.max(0,L)*.32),h=Mt((F-.65)*5);if(this.trunk.scale.set(.255*(1+.17*k-.07*h),.333*(1-.25*k+.16*h),.205),this.headPivot.position.y=.86-.085*k+.06*h,this.headPivot.rotation.set(-L*.36,-O*.24,O*.16),n.recoil){const{progress:f,groundTime:R}=n.recoil,I=Wt(Mt(f*2))*(1-Wt(Mt((R-.72)/.24)));this.headPivot.rotation.set(.12*I,I*(.58+.22*Math.sin(f*12)),.28*I)}this.hands[0].position.fromArray(this.pose,3),this.hands[1].position.fromArray(this.pose,6);for(const[f,R]of this.feet.entries())R.position.fromArray(this.pose,9+3*f),R.position.x+=(f?1:-1)*(.022+.035*k),R.rotation.set(M?-.5*R.position.z+L*.28:0,f?.18:-.18,0),R.scale.z=.34*(1+.37*Math.abs(R.position.z));if((g||S)&&m&&r<.24){const f=this.impact.copy(o.origin);this.body.worldToLocal(f);const R=f.clampLength(0,1.58/Pr);this.hands[1].position.lerp(R,(1-Wt(r/.24))*.97)}if(n.dive){const{dx:f,dz:R,contact:I,elapsed:W}=n.dive,Y=Wt(Mt(W/.12))*(1-Wt(Mt((W-.35)/.24)));I&&W-I.elapsed<.12?this.reach.set(I.x,Math.max(.15,I.y-.17),I.z):this.reach.set(n.x+f*.67,.25,n.z+R*.67),this.body.worldToLocal(this.reach),this.hands.forEach((K,V)=>{this.impact.copy(this.reach).x+=V?.14:-.14,K.position.lerp(this.impact,Y)})}for(const[f,R]of this.hands.entries()){const I=R.position,W=this.trunk.scale,Y=Math.max(0,Math.abs(I.y)-W.y*.74)/.24,K=Math.sqrt(Math.max(0,1-Y*Y)),V=Math.hypot(I.x/(W.x+.18),I.z/(W.z+.18));V<K&&(V<.001?I.x=(f?1:-1)*K*(W.x+.18):(I.x*=K/V,I.z*=K/V));const te=Mt((I.length()-.55)*1.25);R.rotation.x=I.z*.42,R.scale.set(.141*(1-.12*te),.141*(1+.37*te),.141)}}}export{$u as P,qu as W};
