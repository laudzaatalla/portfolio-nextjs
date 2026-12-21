"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { categories, colorOf, projects, shortTitle } from "@/data";

type Hover = { title: string; category: string; x: number; y: number } | null;

/**
 * Peta 3D proyek: setiap bola adalah satu proyek, warnanya mengikuti bidang.
 * Bola di bidang yang sama saling terhubung dan semuanya terhubung ke inti di tengah.
 * Arahkan kursor untuk melihat judul, klik untuk membuka detail proyek.
 */
export default function Constellation() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Hover>(null);
  const router = useRouter();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.4, 11);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d8ec, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(4, 6, 8);
    scene.add(key);

    const world = new THREE.Group();
    world.rotation.x = 0.18;
    scene.add(world);

    // Inti di tengah: icosahedron kaca + rangka
    const core = new THREE.Group();
    core.add(
      new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.85, 1),
        new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, transmission: 0.6, thickness: 1, transparent: true, opacity: 0.85 })
      )
    );
    core.add(
      new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.05, 1)),
        new THREE.LineBasicMaterial({ color: 0x17263a, transparent: true, opacity: 0.18 })
      )
    );
    world.add(core);

    // Posisi proyek: tiap bidang punya pusat sendiri di sekitar inti
    const nodes: THREE.Mesh[] = [];
    const linePts: number[] = [];
    const lineCols: number[] = [];
    const sphereGeo = new THREE.SphereGeometry(1, 32, 32);
    categories.forEach((cat, ci) => {
      const members = projects.filter((p) => p.category === cat);
      const theta = (ci / categories.length) * Math.PI * 2;
      const phi = Math.PI / 2 + (ci % 2 ? 0.45 : -0.45);
      const center = new THREE.Vector3().setFromSphericalCoords(4, phi, theta);
      const color = new THREE.Color(colorOf(cat));
      const placed: THREE.Vector3[] = [];
      members.forEach((p, i) => {
        const a = (i / Math.max(members.length, 1)) * Math.PI * 2 + ci;
        const r = members.length > 1 ? 0.75 + (i % 2) * 0.35 : 0;
        const pos = center.clone().add(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r * 0.8, Math.sin(a * 1.7) * 0.6));
        const size = 0.17 + (p.link ? 0.05 : 0);
        const m = new THREE.Mesh(
          sphereGeo,
          new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.1, emissive: color, emissiveIntensity: 0.25 })
        );
        m.scale.setScalar(size);
        m.position.copy(pos);
        m.userData = { title: p.title, slug: p.slug, category: cat, base: size, phase: Math.random() * 6 };
        world.add(m);
        nodes.push(m);
        // garis ke anggota lain di bidang yang sama
        placed.forEach((q) => {
          linePts.push(pos.x, pos.y, pos.z, q.x, q.y, q.z);
          lineCols.push(color.r, color.g, color.b, color.r, color.g, color.b);
        });
        placed.push(pos);
      });
      // garis pusat bidang ke inti
      linePts.push(center.x, center.y, center.z, 0, 0, 0);
      lineCols.push(color.r, color.g, color.b, 0.09, 0.15, 0.23);
    });
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePts, 3));
    lineGeo.setAttribute("color", new THREE.Float32BufferAttribute(lineCols, 3));
    world.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.35 })));

    // Debu partikel untuk kedalaman
    const dust = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(2.5 + Math.random() * 5);
      dust.set([v.x, v.y, v.z], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const dustPts = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0x4a6a92, size: 0.03, transparent: true, opacity: 0.45, sizeAttenuation: true })
    );
    world.add(dustPts);

    // Ukuran kanvas
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 14 : 11;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // Interaksi
    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2(9, 9);
    const target = { x: 0, y: 0 };
    let hovered: THREE.Mesh | null = null;
    const onMove = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect();
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      target.x = pointer.x * 0.35;
      target.y = pointer.y * 0.2;
    };
    const onLeave = () => {
      pointer.set(9, 9);
      target.x = target.y = 0;
    };
    const onClick = () => {
      if (hovered) router.push(`/projects/${hovered.userData.slug}`);
    };
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerleave", onLeave);
    renderer.domElement.addEventListener("click", onClick);

    // Jalan hanya saat terlihat di layar
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(mount);

    const start = performance.now();
    let last = start;
    let raf = 0;
    const tmp = new THREE.Vector3();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - start) / 1000;
      if (!reduced) {
        world.rotation.y += (hovered ? 0.02 : 0.12) * dt;
        core.rotation.x = t * 0.15;
        core.rotation.z = t * 0.1;
        dustPts.rotation.y = -t * 0.02;
      }
      world.rotation.x += (0.18 + target.y - world.rotation.x) * 0.05;
      scene.rotation.y += (target.x - scene.rotation.y) * 0.05;

      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(nodes, false)[0]?.object as THREE.Mesh | undefined;
      if ((hit ?? null) !== hovered) {
        hovered = hit ?? null;
        renderer.domElement.style.cursor = hovered ? "pointer" : "default";
        if (!hovered) setHover(null);
      }
      nodes.forEach((n) => {
        const pulse = reduced ? 0 : Math.sin(t * 1.6 + n.userData.phase) * 0.015;
        const goal = n.userData.base * (n === hovered ? 1.7 : 1) + pulse;
        n.scale.setScalar(n.scale.x + (goal - n.scale.x) * 0.15);
      });
      if (hovered) {
        hovered.getWorldPosition(tmp).project(camera);
        const r = mount.getBoundingClientRect();
        setHover({
          title: hovered.userData.title,
          category: hovered.userData.category,
          x: ((tmp.x + 1) / 2) * r.width,
          y: ((1 - tmp.y) / 2) * r.height,
        });
      }
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerleave", onLeave);
      renderer.domElement.removeEventListener("click", onClick);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [router]);

  return (
    <div className="relative h-full w-full">
      <div ref={mountRef} className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" aria-hidden />
      {hover && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+18px)] whitespace-nowrap rounded-lg border border-line bg-paper/95 px-3 py-2 shadow-lg shadow-ink/10"
          style={{ left: hover.x, top: hover.y }}
        >
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ink-soft">
            <span className="h-2 w-2 rounded-full" style={{ background: colorOf(hover.category) }} />
            {hover.category}
          </div>
          <div className="text-sm font-medium">{shortTitle(hover.title)}</div>
        </div>
      )}
    </div>
  );
}
