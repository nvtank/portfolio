import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { isCompact } from "./works";
import {
  apertureRadius,
  enterFrame,
  hitContour,
  mobileLayout,
  recenterScroll,
  projectedSheet,
  relativeSlot,
  ribbonFrame,
  ribbonSize,
  ribbonSpeed,
  wrap,
} from "@/lib/ribbon";
import type { Motion, createRibbon } from "@/components/three/ribbonRenderer";

export type GalleryView = "featured" | "full" | "portal" | "notes";

const projections=new WeakMap<HTMLElement,()=>ReturnType<typeof projectedSheet>|undefined>();
export const projectionOf=(source:HTMLElement|null)=>source?projections.get(source)?.():undefined;

export function mountGallery(el: HTMLDivElement) {
  gsap.registerPlugin(Observer);
  const canvas = el.querySelector("canvas")!;
  const scroll = el.querySelector<HTMLElement>(".ribbon-scroll")!;
  const track = el.querySelector<HTMLElement>(".ribbon-track")!;
  const cards = Array.from(
    el.querySelectorAll<HTMLButtonElement>("button[data-card]"),
  );
  const total = cards.length;
  const small = matchMedia(isCompact);
  const motion: Motion = {
    velocity: 0,
    look: 0,
    travel: 0,
    entry: 1,
    clock: 0,
    radius: 0,
    portrait: false,
    distortion: 0,
    trail: new Float32Array(32),
    stroke: 0,
    compact: small.matches,
    hover: cards.map(() => 0),
    opening: cards.map(() => 1),
  };
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  let view: GalleryView = "featured",
    detail = false,
    playing = false;
  let reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = el.clientWidth,
    height = el.clientHeight;
  let position = 0,
    target = 0,
    look = 0,
    selected = -1,
    hot = -1;
  let disposed = false,
    lost = false,
    loading = false,
    queued = 0,
    ticking = false;
  let renderer: ReturnType<typeof createRibbon>;
  let aperture: gsap.core.Tween | undefined, entry: gsap.core.Tween | undefined;
  let touch = mobileLayout(width, height, total);
  let loop = false;
  let lastLayout = "";
  let lastFrames: ReturnType<typeof ribbonFrame>[] = [];
  cards.forEach((card,i)=>projections.set(card,()=>{
    const frame=lastFrames[i];
    if(motion.compact||!el.dataset.gpu||!frame?.visible)return;
    return projectedSheet(frame,width,motion.velocity,motion.look);
  }));
  const canMove = () =>
    view === "featured" && !detail && !document.querySelector("dialog[open]");
  const covered = () => view === "full" || view === "notes";
  function paintResult(ok: boolean) {
    if (renderer?.failed) {
      fallback();
      return;
    }
    if (ok && !el.dataset.gpu) el.dataset.gpu = "on";
    else if (!ok) delete el.dataset.gpu;
  }
  // Video decoders can deliver frames together. Coalesce those notifications
  // and avoid any layout or React work when only the video has changed.
  function wake() {
    if (
      queued ||
      disposed ||
      !renderer ||
      ticking ||
      document.hidden ||
      detail ||
      covered()
    )
      return;
    if (motion.compact && motion.radius < 0.5) return;
    queued = requestAnimationFrame(() => {
      queued = 0;
      if (!renderer || disposed || ticking || detail) return;
      try {
        paintResult(renderer.repaint());
      } catch {
        fallback();
      }
    });
  }
  function fallback() {
    renderer?.dispose();
    renderer = undefined;
    delete el.dataset.gpu;
    if (!disposed)
      for (const card of cards) {
        for (const key of ["--label-y", "--arrow-y", "--angle", "--contour"])
          card.style.removeProperty(key);
      }
  }
  function onLost() {
    lost = true;
    fallback();
  }
  function prepare() {
    if (
      renderer ||
      loading ||
      reduced ||
      lost ||
      disposed ||
      (device.deviceMemory ?? 8) <= 4 ||
      device.connection?.saveData
    )
      return;
    if (motion.compact && view === "featured") return;
    loading = true;
    import("@/components/three/ribbonRenderer")
      .then((mod) => {
        if (disposed || lost || reduced) return;
        renderer = mod.createRibbon(canvas, cards, wake);
        if (!renderer) lost = true;
        draw();
      })
      .catch(onLost)
      .finally(() => {
        loading = false;
      });
  }

  function draw() {
    if (disposed || !width || !height) return;
    const mobile = motion.compact;
    const nearest = wrap(Math.round(position), total);
    if (nearest !== selected) {
      selected = nearest;
      if (!mobile) {
        const focused = cards.some((c) => c === document.activeElement);
        cards.forEach((c, i) => {
          c.tabIndex = i === nearest ? 0 : -1;
        });
        if (focused && canMove()) cards[nearest].focus({ preventScroll: true });
        el.dataset.current = String(nearest);
      }
    }
    const offset = mobile ? scroll.scrollTop : 0;
    // A breathing lens or fading pointer highlight affects only the shader.
    // Keep calculated geometry, hit regions and DOM styles until the pose moves.
    const layout = [
      width,
      height,
      mobile,
      loop,
      offset,
      position,
      motion.entry,
      motion.velocity,
      motion.look,
      !!renderer,
    ].join("/");
    if (layout !== lastLayout) {
      lastLayout = layout;
      const baseSize = mobile ? touch : ribbonSize(width, height);
      lastFrames = cards.map((card, i) => {
        const slot = relativeSlot(i, position, total);
        const frame = ribbonFrame(
          width,
          height,
          slot,
          motion.velocity,
          motion.look,
        );
        if (mobile) {
          const y = loop
            ? (height - touch.height) / 2 + slot * touch.stride
            : height * 0.12 + i * touch.stride - offset;
          frame.x = (width - touch.width) / 2;
          frame.y = y;
          frame.width = touch.width;
          frame.height = touch.height;
          frame.visible = y < height && y + touch.height > 0;
        }
        const entering = motion.entry < 1 && frame.visible;
        const p = entering
          ? enterFrame(
              frame,
              width,
              height,
              mobile ? Math.max(-1, Math.min(1, slot)) : slot,
              motion.entry,
            )
          : 1;
        motion.opening[i] = p;
        const style = card.style;
        if (!mobile) {
          style.visibility = frame.visible ? "visible" : "hidden";
          if (!frame.visible) return frame;
          const warped = renderer && p === 1;
          style.setProperty("--label-y", (warped ? frame.left : 0) + "px");
          style.setProperty("--arrow-y", (warped ? frame.right : 0) + "px");
          style.setProperty("--angle", (warped ? frame.angle : 0) + "rad");
          if (warped)
            style.setProperty(
              "--contour",
              hitContour(frame, width, motion.velocity, motion.look),
            );
        }
        const sx = entering ? frame.width / baseSize.width : 1;
        const sy = entering ? frame.height / baseSize.height : 1;
        style.transform =
          "translate3d(" +
          frame.x +
          "px," +
          (frame.y + offset) +
          "px,0) scale(" +
          sx +
          "," +
          sy +
          ")";
        if (entering)
          style.setProperty("--wash", String(1 - Math.min(1, p * 2)));
        else if (style.getPropertyValue("--wash"))
          style.removeProperty("--wash");
        return frame;
      });
    }
    motion.travel = wrap(position, total);
    if (renderer && (!mobile || motion.radius > 0.5)) {
      try {
        paintResult(renderer.draw(width, height, lastFrames, motion));
      } catch {
        onLost();
      }
    } else delete el.dataset.gpu;
    if (!mobile && !renderer) {
      el.style.setProperty(
        "--tilt",
        -3 + motion.look * 2 - motion.velocity * 1.5 + "deg",
      );
      el.style.setProperty("--grid-x", -wrap(position, 1) * 118 + "px");
    }
  }

  function stop() {
    gsap.ticker.remove(tick);
    ticking = false;
  }
  function request() {
    if (disposed || ticking || document.hidden || detail || covered()) return;
    gsap.ticker.add(tick);
    ticking = true;
  }
  let lastX = 0,
    lastY = 0,
    lastTime = 0,
    trailIndex = 0;
  function brush(e: PointerEvent) {
    if (!renderer || !playing || e.pointerType !== "mouse" || motion.compact)
      return;
    const dt = e.timeStamp - lastTime;
    const length = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (dt < 9 && length < 16) return;
    if (dt < 180 && length > 1.2) {
      const k = (trailIndex++ % 8) * 4;
      motion.trail[k] = e.clientX - width / 2;
      motion.trail[k + 1] = height / 2 - e.clientY;
      motion.trail[k + 2] = Math.min(0.95, (length / Math.max(6, dt)) * 0.47);
      motion.trail[k + 3] = Math.min(105, Math.max(43, width * 0.061));
    }
    lastTime = e.timeStamp;
    lastX = e.clientX;
    lastY = e.clientY;
  }
  function tick(_time: number, delta: number) {
    if (disposed || document.hidden || detail || covered()) {
      stop();
      return;
    }
    const dt = Math.min(54, Math.max(1, delta));
    const ease = reduced ? 1 : 1 - Math.exp(-dt / (dragging ? 29 : 92));
    const diff = target - position;
    const step = Math.abs(diff) < 0.00025 ? diff : diff * ease;
    position += step;
    motion.velocity = reduced
      ? 0
      : motion.velocity +
        (ribbonSpeed(step, dt) - motion.velocity) * (1 - Math.exp(-dt / 68));
    motion.look += (look - motion.look) * ease;
    motion.clock += dt * 0.001;
    motion.stroke = 0;
    for (let i = 2; i < 32; i += 4) {
      motion.trail[i] *= Math.exp(-dt * 0.0057);
      motion.stroke = Math.max(motion.stroke, motion.trail[i]);
    }
    let moving =
      Math.abs(diff) > 0.00025 ||
      Math.abs(motion.velocity) > 0.002 ||
      Math.abs(look - motion.look) > 0.002 ||
      motion.stroke > 0.003;
    motion.hover.forEach((v, i) => {
      const desired = !reduced && i === hot ? 1 : 0;
      motion.hover[i] += (desired - v) * ease;
      if (Math.abs(desired - v) > 0.003) moving = true;
    });
    if (!moving && !(view === "portal" && playing && renderer)) {
      position = target;
      motion.velocity = 0;
      motion.look = look;
      motion.stroke = 0;
      stop();
    }
    draw();
  }

  const introAllowed = !location.hash && !reduced;
  function finishEntry() {
    entry?.progress(1);
    delete el.dataset.entering;
    motion.entry = 1;
  }
  function enter() {
    if (!introAllowed) return;
    el.dataset.entering = "true";
    motion.entry = 0;
    entry = gsap.to(motion, {
      entry: 1,
      delay: 0.24,
      duration: 1.24,
      ease: "power3.inOut",
      onUpdate: () => {
        draw();
        if (motion.entry > 0.72) delete el.dataset.entering;
      },
      onComplete: () => {
        delete el.dataset.entering;
      },
    });
  }

  function lens(animate: boolean) {
    motion.portrait = view === "portal";
    aperture?.kill();
    const goal =
      view === "portal"
        ? apertureRadius(width, height, motion.compact)
        : covered()
          ? Math.hypot(width, height) * 0.66
          : 0;
    if (!animate || reduced) {
      motion.radius = goal;
      motion.distortion = 0;
      draw();
      return;
    }
    const opening = goal > motion.radius;
    const duration = opening ? 0.94 : 0.7;
    aperture = gsap.to(motion, {
      radius: goal,
      duration,
      ease: opening ? "power3.out" : "power3.inOut",
      onUpdate() {
        motion.distortion = Math.sin(Math.PI * this.progress());
        draw();
      },
      onComplete() {
        motion.distortion = 0;
        if (covered()) stop();
        else if (view === "portal") request();
        draw();
      },
    });
  }
  let wheelStart = 0,
    burst = false;
  const snap = gsap
    .delayedCall(0.105, () => {
      const travel = target - wheelStart;
      target = Math.round(target);
      if (target === wheelStart && Math.abs(travel) > 0.07)
        target += Math.sign(travel);
      burst = false;
      request();
    })
    .pause();
  function resetWheel() {
    burst = false;
    snap.pause();
  }
  const wheel = Observer.create({
    target: el,
    type: "wheel",
    onWheel: (self) => {
      if (!canMove() || (self.event as WheelEvent).ctrlKey || motion.compact)
        return;
      finishEntry();
      const amount =
        Math.abs(self.deltaX) > Math.abs(self.deltaY)
          ? self.deltaX
          : self.deltaY;
      if (!burst) wheelStart = Math.round(target);
      if (reduced) {
        if (!burst) target += Math.sign(amount);
      } else
        target += Math.max(
          -1.85,
          Math.min(1.85, amount / (ribbonSize(width, height).stride * 0.79)),
        );
      burst = true;
      request();
      snap.restart(true);
    },
  });

  let dragStart: number | null = null,
    initial = 0,
    dragging = false,
    ignoreClick = false,
    dragId = -1;
  let dragSpeed = 0,
    pointX = 0,
    pointTime = 0;
  function down(e: PointerEvent) {
    if (!canMove() || !e.isPrimary || e.button !== 0) return;
    finishEntry();
    ignoreClick = false;
    if (motion.compact) return;
    dragStart = pointX = e.clientX;
    dragId = e.pointerId;
    pointTime = e.timeStamp;
    initial = position;
    dragSpeed = 0;
    resetWheel();
  }
  function move(e: PointerEvent) {
    if (!canMove() || motion.compact) return;
    if (dragStart === null) brush(e);
    if (dragStart !== null && e.pointerId === dragId) {
      const dx = dragStart - e.clientX;
      if (Math.abs(dx) > 5 || dragging) {
        if (!dragging) {
          el.setPointerCapture(e.pointerId);
          el.dataset.dragging = "true";
        }
        dragging = ignoreClick = true;
        dragSpeed =
          0.58 * dragSpeed +
          (0.42 * (pointX - e.clientX)) / Math.max(8, e.timeStamp - pointTime);
        pointX = e.clientX;
        pointTime = e.timeStamp;
        target = initial + dx / ribbonSize(width, height).stride;
        hot = -1;
        request();
      }
    } else {
      const over = (e.target as Element).closest("button");
      hot = over ? cards.indexOf(over) : -1;
      look = reduced ? 0 : e.clientX / width - 0.5;
      request();
    }
  }
  function up(e: PointerEvent) {
    if (dragStart === null || e.pointerId !== dragId) return;
    if (dragging) {
      const dx = dragStart - e.clientX;
      const momentum =
        e.timeStamp - pointTime < 100 && !reduced
          ? Math.max(-0.49, Math.min(0.49, dragSpeed * 0.13))
          : 0;
      const nudge = Math.abs(dx) > 42 ? Math.sign(dx) * 0.25 : 0;
      target = Math.round(
        target + (Math.abs(momentum) > Math.abs(nudge) ? momentum : nudge),
      );
      request();
    }
    dragStart = null;
    dragging = false;
    delete el.dataset.dragging;
  }
  function leave() {
    hot = -1;
    look = 0;
    request();
  }
  function key(e: KeyboardEvent) {
    if (el.closest(".exhibition[inert]")) return;
    if (!canMove() || e.altKey || e.ctrlKey || e.metaKey || motion.compact)
      return;
    const dir =
      e.key === "ArrowLeft" || e.key === "ArrowUp"
        ? -1
        : e.key === "ArrowRight" || e.key === "ArrowDown"
          ? 1
          : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    finishEntry();
    resetWheel();
    hot = -1;
    target = dir
      ? Math.round(target) + dir
      : target + relativeSlot(e.key === "Home" ? 0 : total - 1, target, total);
    request();
  }

  function nativeScroll() {
    if (!motion.compact || disposed) return;
    if (loop) {
      const { cycle, stride } = touch;
      const next = recenterScroll(scroll.scrollTop, cycle);
      if (next !== scroll.scrollTop) scroll.scrollTop = next;
      position = target = (next - cycle * 1.5) / stride;
    } else position = target = scroll.scrollTop / touch.stride;
    draw();
  }
  function size() {
    if (disposed) return;
    const change = motion.compact !== small.matches;
    width = el.clientWidth;
    height = el.clientHeight;
    motion.compact = small.matches;
    if (change) {
      finishEntry();
      resetWheel();
      stop();
      look = motion.look = motion.velocity = 0;
      position = target = Math.round(position);
      motion.hover.fill(0);
      motion.trail.fill(0);
      motion.stroke = 0;
      selected = -1;
      cards.forEach((card) => {
        card.removeAttribute("style");
        card.tabIndex = 0;
      });
    }
    touch = mobileLayout(width, height, total);
    loop = motion.compact && touch.wraps && !reduced;
    const sz = motion.compact ? touch : ribbonSize(width, height);
    el.style.setProperty("--card-w", sz.width + "px");
    el.style.setProperty("--card-h", sz.height + "px");
    el.dataset.layout = motion.compact ? "stack" : "wave";
    if (motion.compact) {
      delete el.dataset.current;
      track.style.height =
        (loop ? height + touch.cycle * 3 : touch.cycle + height * 0.24 - 20) +
        "px";
      scroll.scrollTop = loop
        ? touch.cycle * 1.5 + relativeSlot(position, 0, total) * touch.stride
        : wrap(Math.round(position), total) * touch.stride;
      nativeScroll();
    } else {
      track.style.height = "";
      scroll.scrollTop = 0;
    }
    prepare();
    lens(false);
  }
  function visibility() {
    if (document.hidden) stop();
    else {
      request();
      draw();
    }
  }

  const events = new AbortController();
  const opts = { signal: events.signal };
  el.addEventListener("pointerdown", down, opts);
  el.addEventListener("pointermove", move, opts);
  el.addEventListener("pointerleave", leave, opts);
  el.addEventListener("lostpointercapture", up, opts);
  for (const name of ["pointerup", "pointercancel"] as const)
    window.addEventListener(name, up, opts);
  window.addEventListener("keydown", key, opts);
  scroll.addEventListener("scroll", nativeScroll, { ...opts, passive: true });
  document.addEventListener("visibilitychange", visibility, opts);
  canvas.addEventListener("webglcontextlost", onLost, opts);
  // Older video implementations use timeupdate to refresh a paused playhead.
  if (!("requestVideoFrameCallback" in HTMLVideoElement.prototype))
    el.addEventListener("timeupdate", wake, { ...opts, capture: true });
  small.addEventListener("change", size, opts);
  const resize = new ResizeObserver(() => {
    if (
      el.clientWidth !== width ||
      el.clientHeight !== height ||
      motion.compact !== small.matches
    )
      size();
  });
  resize.observe(el);
  enter();
  size();
  return {
    cancelClick() {
      const cancel = ignoreClick;
      ignoreClick = false;
      return cancel;
    },
    update(next: GalleryView, modal: boolean, play: boolean, reduce: boolean) {
      const switched = view !== next,
        accessChanged = reduced !== reduce;
      view = next;
      detail = modal;
      playing = play;
      reduced = reduce;
      if (!playing) {
        motion.trail.fill(0);
        motion.stroke = 0;
      }
      if (accessChanged) {
        if (reduced) {
          finishEntry();
          fallback();
        }
        size();
      }
      if (detail || switched) {
        finishEntry();
        resetWheel();
        stop();
        hot = -1;
        look = 0;
        if (!motion.compact) target = Math.round(target);
      }
      if (switched) {
        prepare();
        lens(true);
      }
      if (!detail && !covered()) request();
    },
    destroy() {
      disposed = true;
      events.abort();
      stop();
      cancelAnimationFrame(queued);
      entry?.kill();
      aperture?.kill();
      wheel.kill();
      snap.kill();
      resize.disconnect();
      fallback();
      delete el.dataset.entering;
      cards.forEach((c) => {
        c.style.removeProperty("--wash");
      });
    },
  };
}
