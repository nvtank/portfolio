import { CanvasTexture, Mesh, ShaderMaterial, Vector2 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Small sculpted keys drift inside the lens behind the HTML biography.
export function createKeys() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 128;
  const context = canvas.getContext("2d")!;
  context.fillStyle = "white";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "bold 52px Consolas, monospace";
  ["{", "}", "/", "→", "<", ">"].forEach((s, i) =>
    context.fillText(s, 64 + 128 * i, 66),
  );
  const legends = new CanvasTexture(canvas);
  const geometry = new RoundedBoxGeometry(1, 1, 0.62, 3, 0.113);
  const radius = { value: 0 },
    viewport = { value: new Vector2() };
  const keys = Array.from({ length: 6 }, (_, i) => {
    const material = new ShaderMaterial({
      uniforms: {
        uRadius: radius,
        uSize: viewport,
        uKey: { value: i },
        uLetters: { value: legends },
      },
      vertexShader: `
        varying vec3 vView,vNormal,vLocal;
        varying vec2 vScreen;
        uniform vec2 uSize;
        void main(){
          vec3 p=position;
          p.xy*=.935-.23*p.z;
          p.z-=.055*max(0.,1.-5.*dot(position.xy,position.xy))*step(.3,position.z);
          vLocal=position;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          vView=-mv.xyz;
          vNormal=normalMatrix*normalize(normal+vec3(-.25*p.xy,.15*length(normal.xy)));
          gl_Position=projectionMatrix*mv;
          vScreen=gl_Position.xy/gl_Position.w*uSize*.5;
        }`,
      fragmentShader: `
        varying vec3 vView,vNormal,vLocal;
        varying vec2 vScreen;
        uniform float uRadius,uKey;
        uniform sampler2D uLetters;
        void main(){
          float d=length(vScreen)/max(1.,uRadius);
          if(d>.98)discard;
          vec3 N=normalize(vNormal);
          vec3 V=normalize(vView);
          vec3 R=reflect(-V,N);
          float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
          float softbox=pow(max(0.,dot(R,normalize(vec3(-.18,.69,.72)))),15.);
          float band=pow(max(0.,1.-abs(R.y+R.x*.42-.3)),24.);
          float label=texture2D(uLetters,vec2((vLocal.x+.5+uKey)/6.,vLocal.y+.5)).a*step(.304,vLocal.z);
          vec3 c=vec3(.019,.022,.027)+vec3(.16*edge+.12*label);
          c+=vec3(.43,.58,.83)*softbox+vec3(.39,.36,.32)*band;
          c*=smoothstep(.36,.75,d)*(1.-smoothstep(.82,.98,d));
          gl_FragColor=vec4(c,1.);
        }`,
    });
    const cap = new Mesh(geometry, material);
    cap.renderOrder = 1;
    cap.frustumCulled = false;
    return cap;
  });
  return {
    keys,
    update(w: number, h: number, x: number, r: number, time: number) {
      radius.value = r;
      viewport.value.set(w, h);
      keys.forEach((mesh, i) => {
        const progress =
          (time * (0.07 + 0.01 * (i % 3)) + 0.163 * i + 0.07) % 1;
        const y = 1.14 - 2.28 * (progress * 0.55 + progress * progress * 0.45);
        const side = i % 2 === 0 ? -1 : 1;
        const px =
          side * (0.32 + 0.21 * (i % 3) + 0.17 * Math.sin(time * 0.46 + i));
        mesh.position.set(x + r * px, r * y, 14 * Math.cos(i + time));
        mesh.scale.setScalar(r * (0.177 + 0.036 * (i % 3)));
        mesh.rotation.set(
          i + time * 0.55,
          0.34 + Math.cos(0.46 * time + i),
          time * 0.31 + 2 * i,
        );
      });
    },
    dispose() {
      legends.dispose();
      geometry.dispose();
      keys.forEach((m) => m.material.dispose());
    },
  };
}
