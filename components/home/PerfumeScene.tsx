"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { perfumes } from "@/data/perfumes";

// Put your brand colors here
const COLORS = {
  bottle: "#0f3d3a",
  cap: "#44090E", // cap and neck
  particles: "#68151A",
  label: "#ffffff",
};

// Set to true to paint your own perfume.glb with the bottle color
const TINT_MODEL = false;

export default function PerfumeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;

    // Bottle
    const bottle = new THREE.Group();
    scene.add(bottle);

    const makeLabel = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 525;
      canvas.height = 600;
      const ctx = canvas.getContext("2d")!;
      const { name, size } = perfumes[0];

      ctx.fillStyle = COLORS.label;
      ctx.strokeStyle = COLORS.label;
      ctx.textAlign = "center";

      ctx.lineWidth = 3;
      ctx.strokeRect(20, 20, 485, 560);

      ctx.font = "44px Georgia, serif";
      ctx.fillText("RASEBEAUTY", 262, 130, 440);
      ctx.fillRect(202, 165, 120, 2);

      ctx.font = "italic 70px Georgia, serif";
      ctx.fillText(name, 262, 310, 440);

      ctx.font = "30px Georgia, serif";
      ctx.fillText("EAU DE PARFUM", 262, 420, 440);
      ctx.fillText(size, 262, 520, 440);

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return texture;
    };

    const addPlaceholder = () => {
      const glass = new THREE.MeshPhysicalMaterial({
        color: COLORS.bottle,
        roughness: 2.08,
        metalness: 0.1,
        transmission: 0.25,
        thickness: 1,
        clearcoat: 1,
      });
      const metal = new THREE.MeshStandardMaterial({
        color: COLORS.cap,
        metalness: 1,
        roughness: 0.25,
      });
      const labelMaterial = new THREE.MeshBasicMaterial({
        map: makeLabel(),
        transparent: true,
      });

      // width, height, depth, smoothness, corner radius
      const body = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.9, 0.7, 8, 0.22), glass);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.25, 32), metal);
      const cap = new THREE.Mesh(new RoundedBoxGeometry(0.75, 0.6, 0.6, 6, 0.12), metal);

      const front = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.2), labelMaterial);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.2), labelMaterial);

      body.position.y = -0.3;
      neck.position.y = 0.78;
      cap.position.y = 1.2;
      front.position.set(0, -0.3, 0.356);
      back.position.set(0, -0.3, -0.356);
      back.rotation.y = Math.PI;

      bottle.add(body, neck, cap, front, back);
    };

    // Load your own model; if there isn't one, show the built-in bottle
    new GLTFLoader().load(
      "/models/perfume.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        if (TINT_MODEL) {
          model.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              [obj.material].flat().forEach((m) => {
                if (m instanceof THREE.MeshStandardMaterial) m.color.set(COLORS.bottle);
              });
            }
          });
        }

        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const scale = 2.8 / Math.max(size.x, size.y, size.z);
        model.scale.multiplyScalar(scale);
        model.position.sub(center.multiplyScalar(scale));
        bottle.add(model);
      },
      undefined,
      () => {
        if (!disposed) addPlaceholder();
      }
    );

    // Particles
    const dot = document.createElement("canvas");
    dot.width = dot.height = 64;
    const ctx = dot.getContext("2d")!;
    ctx.fillStyle = COLORS.particles;
    ctx.beginPath();
    ctx.arc(32, 32, 28, 0, Math.PI * 2);
    ctx.fill();
    const dotTexture = new THREE.CanvasTexture(dot);
    dotTexture.colorSpace = THREE.SRGBColorSpace;

    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      map: dotTexture,
      size: 0.09,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    scene.add(new THREE.Points(particleGeometry, particleMaterial));

    const resize = () => {
      const { clientWidth, clientHeight } = mount;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!still) {
        bottle.rotation.y += delta * 0.6;
        bottle.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.15;
        const attr = particleGeometry.attributes.position;
        for (let i = 0; i < count; i++) {
          const y = attr.getY(i) + delta * 0.15;
          attr.setY(i, y > 2.5 ? -2.5 : y);
        }
        attr.needsUpdate = true;
      }
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      observer.disconnect();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          [obj.material].flat().forEach((m) => {
            if (m instanceof THREE.MeshBasicMaterial) m.map?.dispose();
            m.dispose();
          });
        }
      });
      dotTexture.dispose();
      env.dispose();
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="h-72 w-full overflow-hidden md:h-[440px]" />;
}