// Panel colours and the intermediate colour attachment are both display
// encoded. Poster and H.264 frames follow the same path through the lens.
export const panelVertex = `
  uniform vec2 uSize;
  uniform float uLook, uBend, uVelocity, uDistance;
  uniform float uStroke;
  uniform vec4 uTrail[8];
  varying vec2 vBrush;
  varying vec2 vUv;
  varying float vWave;
  void main(){
    vUv = uv;
    vec4 p = modelViewMatrix * vec4(position, 1.);
    float screenX = .5 + p.x / uSize.x;
    float wave = cos((screenX-.345-uLook*.048)*8.85-uVelocity*.38)*uBend;
    vWave = wave;
    float scale = 1.+(.174+.072*abs(uVelocity))*wave;
    p.z = -uDistance/scale;
    p.x += position.y*(uVelocity*38.-12.)*uBend;
    p.y -= length(modelMatrix[1].xyz)*wave*.022/scale;
    p.x /= scale;
    gl_Position = projectionMatrix*p;
    // Interpolate the displacement on the card mesh. This avoids shading
    // the entire screen a second time when the pointer moves.
    vBrush=vec2(0.);
    if(uStroke>.002){
      vec2 point=gl_Position.xy/gl_Position.w*uSize*.5;
      for(int i=0;i<8;i++){
        vec4 v=uTrail[i];
        vec2 delta=(point-v.xy)/max(v.w,1.);
        vBrush+=delta*exp(-dot(delta,delta)*1.6)*v.z;
      }
    }
  }
`;

export const panelFragment = `
  varying vec2 vBrush;
  uniform sampler2D uFilm;
  uniform vec2 uCard;
  uniform float uBend,uEnter,uVelocity,uHover;
  varying vec2 vUv;
  varying float vWave;
  void main(){
    float r = min(21.,uCard.y*.072);
    vec2 dist = abs((vUv-.5)*uCard)-uCard*.5+r;
    float radius = length(max(dist,0.))+min(max(dist.x,dist.y),0.)-r;
    float alpha = 1.-smoothstep(-1.05,.25,radius);
    if(alpha<=0.) discard;
    float ratio = uCard.x/uCard.y/(16./9.);
    vec2 fit = vec2(min(1.,ratio),min(1.,1./ratio));
    vec2 tex = (vUv-.5)*fit*(1.-.025*uHover-.04*abs(uVelocity))+.5;
    tex.x += uVelocity*.019*sin(vUv.y*3.14159);
    tex -= vBrush*vec2(.065,.11)*smoothstep(.0,.13,min(vUv.y,1.-vUv.y));
    vec3 rgb = texture2D(uFilm,tex).rgb;
    float light = mix(1.,mix(.57,1.04,smoothstep(-1.1,1.,vWave)),uBend);
    float shade = mix(.37,1.,smoothstep(0.,.3,vUv.y));
    rgb = mix(vec3(1.),rgb*light*shade,smoothstep(.025,.55,uEnter));
    gl_FragColor = vec4(rgb+dot(vBrush,vec2(-.28,.34)),alpha);
  }
`;

export const fullscreen = `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = vec4(position.xy,0.,1.);
  }
`;

// Intersect a perspective ray with the floor. fwidth preserves hairline grid
// strokes close to the horizon where a CSS transform would alias.
export const floorFragment = `
  varying vec2 vUv;
  uniform vec2 uSize;
  uniform float uTravel,uLook,uVelocity,uEntry;
  void main(){
    vec2 p=(vUv-.5)*vec2(uSize.x/uSize.y,1.);
    float bank=-.045+uLook*.045-uVelocity*.083;
    float y=max(.008,-p.y-p.x*bank+.01*uVelocity);
    float z=1./y;
    vec2 cell=vec2(p.x*z*1.78+uTravel,z*2.94+p.x*.4);
    vec2 edge=abs(fract(cell-.5)-.5)/max(fwidth(cell),vec2(.001));
    float intensity=1.-smoothstep(.05,1.32,min(edge.x,edge.y));
    float opacity=smoothstep(.075,.315,y)*(1.-smoothstep(.32,.67,y)*.78);
    gl_FragColor=vec4(vec3(.172*intensity*opacity*uEntry),1.);
  }
`;

// Only the profile lens needs the full scene texture.
export const lensFragment = `
  varying vec2 vUv;
  uniform sampler2D uScene;
  uniform vec2 uSize;
  uniform vec4 uTrail[8];
  uniform float uRadius,uDistortion,uTime,uStroke;
  vec3 readScene(vec2 p){
    vec2 q=p/uSize+.5;
    vec2 outOfFrame=max(-q,q-1.);
    float edge=1.-smoothstep(-.005,.005,max(outOfFrame.x,outOfFrame.y));
    return texture2D(uScene,clamp(q,0.,1.)).rgb*edge;
  }
  mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  void main(){
    vec2 p = (vUv-.5)*uSize;
    float side = min(uSize.x,uSize.y);
    float d = length(p);
    vec2 normal = p/max(d,.01);
    vec3 rgb;
    if(uRadius<.5){
      rgb=readScene(p);
    }else{
      float angle=atan(p.y,p.x);
      float wave=sin(3.*angle+uTime*2.)*.060+cos(5.*angle-uTime*2.7)*.042;
      float r=uRadius*(1.+wave*uDistortion+.009*sin(uTime*1.65));
      float border=max(3.,min(side*.131,r*.42));
      float offset=d-r;
      if(offset< -1.){
        gl_FragColor=vec4(0.,0.,0.,1.);
        return;
      }
      if(offset>border){
        rgb=readScene(p);
      }else{
        float t=clamp(offset/border,0.,1.);
        float strength=1.-smoothstep(.02,.99,t);
        float deflection=r*r*2.23/max(1.,d)*strength;
        vec2 refracted=rotate((.44*sin(uTime*.43)+.21)*strength)*normal;
        float dispersion=side*.0045*strength;
        vec2 pos=refracted*(d-deflection);
        rgb=vec3(readScene(pos+normal*dispersion).r,readScene(pos).g,readScene(pos-normal*dispersion).b);
        float rim=exp(-abs(offset)*.40);
        float shine=pow(max(0.,cos(angle*3.-uTime*.29)),8.);
        rgb+=vec3(.68,.76,.89)*rim*(.62+shine);
        rgb+=vec3(1.,.88,.77)*shine*exp(-abs(offset-border*.17)*.32)*.40;
        rgb*=smoothstep(-1.,1.,offset);
      }
    }
    gl_FragColor=vec4(rgb,1.);
  }
`;
