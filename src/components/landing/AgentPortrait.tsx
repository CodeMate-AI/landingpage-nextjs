import { useEffect, useRef } from 'react';
import Image from 'next/image';

const portrait = '/hp/agent-portrait.svg';

export default function AgentPortrait() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current;
    if (!container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dispose: (() => void) | undefined;
    let cancelled = false;

    async function mount(element: HTMLDivElement) {
      const THREE = await import('three');
      if (cancelled || reduced.matches) return;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
      if (!context) return;
      const texture = await new THREE.TextureLoader().loadAsync(portrait);
      if (cancelled || reduced.matches) {
        texture.dispose();
        return;
      }
      const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
      renderer.setSize(1024, 1024, false);
      texture.colorSpace = THREE.SRGBColorSpace;
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 4;

      // A rounded visor with flatter sides keeps the earpieces rigid during turns.
      const geometry = new THREE.PlaneGeometry(2, 2, 96, 96);
      const vertices = geometry.attributes.position;
      for (let i = 0; i < vertices.count; i++) {
        const x = vertices.getX(i);
        const y = vertices.getY(i);
        const visor = Math.cos(Math.min(Math.abs(x) / 0.83, 1) * Math.PI / 2);
        const crown = Math.cos(y * Math.PI / 2);
        vertices.setZ(i, 0.78 * visor * crown);
      }
      const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
      const head = new THREE.Mesh(geometry, material);
      scene.add(head);
      let pitch = 0;
      let yaw = 0;
      let frame = 0;
      function render() {
        head.rotation.x += (pitch - head.rotation.x) * 0.12;
        head.rotation.y += (yaw - head.rotation.y) * 0.12;
        renderer.render(scene, camera);
        const moving = Math.abs(pitch - head.rotation.x) + Math.abs(yaw - head.rotation.y) > 0.0005;
        frame = moving ? requestAnimationFrame(render) : 0;
      }
      function aim(event?: PointerEvent) {
        const rect = element.getBoundingClientRect();
        const clamp = (v: number) => Math.max(-1, Math.min(1, v));
        yaw = event ? clamp((event.clientX - rect.left) * 2 / rect.width - 1) * 0.24 : 0;
        pitch = event ? clamp((event.clientY - rect.top) * 2 / rect.height - 1) * 0.15 : 0;
        if (!frame) frame = requestAnimationFrame(render);
      }
      const reset = () => aim();
      const release = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') reset();
      };
      const section = element.closest('section') ?? element;
      section.addEventListener('pointermove', aim);
      section.addEventListener('pointerleave', reset);
      section.addEventListener('pointercancel', reset);
      section.addEventListener('pointerup', release);
      canvas.addEventListener('webglcontextlost', () => delete element.dataset.ready);
      render();
      canvas.className = 'absolute inset-0 size-full';
      element.append(canvas);
      element.dataset.ready = 'true';
      dispose = () => {
        cancelAnimationFrame(frame);
        section.removeEventListener('pointermove', aim);
        section.removeEventListener('pointerleave', reset);
        section.removeEventListener('pointercancel', reset);
        section.removeEventListener('pointerup', release);
        delete element.dataset.ready;
        canvas.remove();
        texture.dispose();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    }

    let loading = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || reduced.matches || loading || dispose) return;
      observer.disconnect();
      loading = true;
      // Keep the still illustration if WebGL or the optional renderer is unavailable.
      void mount(container).catch(() => {}).finally(() => { loading = false; });
    }, { rootMargin: '200px' });
    const updateMotion = () => {
      if (reduced.matches) {
        observer.disconnect();
        dispose?.();
        dispose = undefined;
      } else {
        observer.observe(container);
      }
    };
    reduced.addEventListener('change', updateMotion);
    updateMotion();
    return () => {
      cancelled = true;
      reduced.removeEventListener('change', updateMotion);
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <div ref={host} aria-hidden="true" className="group relative mx-auto aspect-square w-full max-w-[340px] select-none [mask-image:linear-gradient(black_68%,transparent_99%)] md:max-w-[500px]">
      <Image src={portrait} alt="" fill unoptimized draggable={false} className="group-data-[ready=true]:invisible" />
    </div>
  );
}
