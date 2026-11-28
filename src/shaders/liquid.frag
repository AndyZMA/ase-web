precision mediump float;
varying vec2 vUv;
uniform sampler2D uPhoto;
uniform float uProgress;
uniform float uAspect;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*4375.85);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+17.;a*=.5;}return v;}
void main(){
 vec2 uv=vUv;float t=uProgress*5.;vec2 p=vec2(uv.x*uAspect,uv.y);
 float flow=fbm(vec2(p.x*5.,t*.65));
 float edge=mix(-.42,1.48,uProgress)+.13*(flow-.5)+.035*sin(p.x*13.+t*2.);
 float d=uv.y-edge;float thickness=.16+.10*fbm(vec2(p.x*8.,t));
 float n=fbm(p*15.+vec2(t*.25,-t*.6));
 float body=smoothstep(-thickness,-thickness*.45,d)*(1.-smoothstep(thickness*.65,thickness,d));
 float droplets=0.;
 for(int i=0;i<12;i++){float k=float(i);float x=hash(vec2(k,3.));float y=edge+thickness+.025+hash(vec2(k,8.))*.12;vec2 q=vec2((uv.x-x)*uAspect,(uv.y-y)*.65);float r=.006+hash(vec2(k,2.))*.012;droplets=max(droplets,1.-smoothstep(r*.65,r,length(q)));}
 float liquid=max(body,droplets*.88);
 vec2 warp=vec2(fbm(p*22.+t)-.5,fbm(p*19.-t)-.5)*.055*liquid;
 vec3 photo=texture2D(uPhoto,clamp(uv+warp,0.,1.)).rgb;
 vec3 paper=vec3(.85,.80,.72);vec3 base=mix(photo,paper,smoothstep(-.025,.025,d));
 vec3 blood=mix(vec3(.12,.003,.015),vec3(.59,.035,.075),smoothstep(.20,.80,n));
 float shine=pow(max(0.,sin((d+n*.035)*95.)),18.)*body*.22;
 blood+=vec3(.65,.24,.19)*shine;
 float rim=exp(-abs(d-thickness*.68)*170.)*body;
 blood+=vec3(.24,.08,.07)*rim;
 vec3 color=mix(base,blood,liquid*.94);color+=(hash(gl_FragCoord.xy)-.5)*.045;
 gl_FragColor=vec4(color,1.);
}
