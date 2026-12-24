import {
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Texture,
  VideoTexture,
  WebGLRenderer,
  WebGLRenderTarget,
  LinearFilter,
  Vector2,
} from "three";
import type { Frame } from "@/lib/ribbon";
import { createKeys } from "./portalKeys";
import {
  panelVertex,
  panelFragment,
  fullscreen,
  floorFragment,
  lensFragment,
} from "./ribbonShaders";

export type Motion = {
  velocity: number;
  look: number;
  travel: number;
  entry: number;
  clock: number;
  radius: number;
  portrait: boolean;
  distortion: number;
  stroke: number;
  trail: Float32Array;
  compact: boolean;
  hover: number[];
  opening: number[];
};
export function createRibbon(
  canvas: HTMLCanvasElement,
  cards: HTMLButtonElement[],
  wake: () => void,
) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: false });
  const camera = new PerspectiveCamera(45, 1, 1, 60000);
  const scene = new Scene(),
    post = new Scene();
  const plane = new PlaneGeometry(1, 1, 68, 10);
  const screen = new PlaneGeometry(2, 2);
  const size = { value: new Vector2(1, 1) },
    velocity = { value: 0 },
    look = { value: 0 },
    distance = { value: 1 };
  const surface = new WebGLRenderTarget(1, 1, { depthBuffer: false });
  const background = new Mesh(
    screen,
    new ShaderMaterial({
      vertexShader: fullscreen,
      fragmentShader: floorFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSize: size,
        uVelocity: velocity,
        uLook: look,
        uTravel: { value: 0 },
        uEntry: { value: 1 },
      },
    }),
  );
  background.frustumCulled = false;
  background.renderOrder = -1;
  scene.add(background);
  const lens = new Mesh(
    screen,
    new ShaderMaterial({
      vertexShader: fullscreen,
      fragmentShader: lensFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSize: size,
        uScene: { value: surface.texture },
        uRadius: { value: 0 },
        uTime: { value: 0 },
        uTrail: { value: new Float32Array(32) },
        uStroke: { value: 0 },
        uDistortion: { value: 0 },
      },
    }),
  );
  lens.frustumCulled = false;
  lens.renderOrder = -1;
  post.add(lens);
  let decorations: ReturnType<typeof createKeys> | undefined;
  let failed = false,
    disposed = false,
    inPost = false;
  renderer.debug.onShaderError = (_gl, program, vert, frag) => {
    failed = true;
    console.error(
      "Ribbon shader failed",
      _gl.getProgramInfoLog(program),
      _gl.getShaderInfoLog(vert),
      _gl.getShaderInfoLog(frag),
    );
  };
  const panels = cards.map((card) => {
    const image = card.querySelector("img")!,
      video = card.querySelector("video")!;
    const poster = new Texture(image);
    poster.minFilter = LinearFilter;
    poster.generateMipmaps = false;
    function updatePoster() {
      poster.needsUpdate = true;
      wake();
    }
    image.addEventListener("load", updatePoster);
    if (image.complete && image.naturalWidth) poster.needsUpdate = true;
    const material = new ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      vertexShader: panelVertex,
      fragmentShader: panelFragment,
      uniforms: {
        uFilm: { value: poster },
        uCard: { value: new Vector2() },
        uSize: size,
        uVelocity: velocity,
        uLook: look,
        uDistance: distance,
        uHover: { value: 0 },
        uBend: { value: 1 },
        uEnter: { value: 1 },
      },
    });
    const mesh = new Mesh(plane, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    // Allocate a VideoTexture only after the decoder has a valid frame.
    let film: VideoTexture | undefined;
    let callback = 0;
    const frame = () => {
      callback = 0;
      if (!mesh.visible || disposed) return;
      wake();
      if (!video.paused && video.requestVideoFrameCallback)
        callback = video.requestVideoFrameCallback(frame);
    };
    const stop = () => {
      if (callback) video.cancelVideoFrameCallback(callback);
      callback = 0;
    };
    const release = () => {
      stop();
      film?.dispose();
      film = undefined;
      material.uniforms.uFilm.value = poster;
      if (!disposed && mesh.visible) wake();
    };
    video.addEventListener("playing", wake);
    video.addEventListener("seeked", wake);
    video.addEventListener("emptied", release);
    video.addEventListener("error", release);
    video.addEventListener("pause", stop);
    function bind() {
      const ready =
        video.dataset.frame &&
        video.readyState >= 2 &&
        video.videoWidth &&
        !video.error;
      if (ready && !film) film = new VideoTexture(video);
      material.uniforms.uFilm.value = ready ? film : poster;
      if (
        !callback &&
        ready &&
        !video.paused &&
        video.requestVideoFrameCallback
      )
        callback = video.requestVideoFrameCallback(frame);
      return !!ready || !!(image.complete && image.naturalWidth);
    }
    return {
      mesh,
      bind,
      stop,
      destroy() {
        video.removeEventListener("playing", wake);
        video.removeEventListener("seeked", wake);
        video.removeEventListener("emptied", release);
        video.removeEventListener("error", release);
        video.removeEventListener("pause", stop);
        image.removeEventListener("load", updatePoster);
        release();
        poster.dispose();
        material.dispose();
      },
    };
  });
  let width = 0,
    height = 0;
  const paint = () => {
    if (failed || disposed || gl.isContextLost()) return false;
    let ready = true;
    for (const panel of panels)
      if (panel.mesh.visible) ready = panel.bind() && ready;
    if (!ready) return false;
    if (inPost) renderer.setRenderTarget(surface);
    renderer.render(scene, camera);
    if (inPost) {
      renderer.setRenderTarget(null);
      renderer.render(post, camera);
    }
    return !failed;
  };
  return {
    repaint: paint,
    get failed() {
      return failed || gl.isContextLost();
    },
    draw(w: number, h: number, frames: Frame[], motion: Motion) {
      if (width !== w || height !== h) {
        width = w;
        height = h;
        size.value.set(w, h);
        // Cap drawing buffer area on high DPI and ultra-wide displays.
        const ratio = Math.min(
          devicePixelRatio,
          motion.compact ? 1.35 : 1.5,
          Math.sqrt(2750000 / (w * h)),
        );
        renderer.setPixelRatio(ratio);
        renderer.setSize(w, h, false);
        surface.setSize(canvas.width, canvas.height);
        camera.position.z = distance.value = Math.max(w, h) * 1.5;
        camera.aspect = w / h;
        camera.fov = (360 / Math.PI) * Math.atan(h / (2 * distance.value));
        camera.updateProjectionMatrix();
      }
      velocity.value = motion.velocity;
      look.value = motion.look;
      camera.position.x = motion.travel * w;
      background.visible = !motion.compact;
      background.material.uniforms.uTravel.value = motion.travel;
      background.material.uniforms.uEntry.value = motion.entry;
      panels.forEach(({ mesh, stop }, i) => {
        const f = frames[i];
        if (!f.visible && mesh.visible) stop();
        mesh.visible = f.visible;
        if (!mesh.visible) return;
        mesh.position.set(
          camera.position.x + f.x + f.width / 2 - w / 2,
          h / 2 - f.y - f.height / 2,
          0,
        );
        mesh.scale.set(f.width, f.height, 1);
        const u = mesh.material.uniforms;
        u.uCard.value.set(f.width, f.height);
        u.uHover.value = motion.hover[i];
        u.uBend.value = motion.compact ? 0 : motion.opening[i];
        u.uEnter.value = motion.opening[i];
      });
      inPost = motion.radius > 0.5 || motion.stroke > 0.001;
      if (inPost) {
        const show = motion.portrait && motion.radius > 70;
        if (show && !decorations) {
          decorations = createKeys();
          post.add(...decorations.keys);
        }
        if (decorations) {
          decorations.keys.forEach((m) => (m.visible = show));
          if (show)
            decorations.update(
              w,
              h,
              camera.position.x,
              motion.radius,
              motion.clock,
            );
        }
        const u = lens.material.uniforms;
        u.uRadius.value = motion.radius;
        u.uDistortion.value = motion.distortion;
        u.uTime.value = motion.clock;
        u.uStroke.value = motion.stroke;
        u.uTrail.value = motion.trail;
      }
      return paint();
    },
    dispose() {
      disposed = true;
      panels.forEach((p) => p.destroy());
      surface.dispose();
      decorations?.dispose();
      background.material.dispose();
      lens.material.dispose();
      plane.dispose();
      screen.dispose();
      renderer.dispose();
    },
  };
}
