import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function createSurfaceTexture(walnut: boolean) {
    const canvas = document.createElement('canvas');
    const size = 512;
    canvas.width = canvas.height = size;
    const context = canvas.getContext('2d')!;
    const pixels = context.createImageData(size, size);
    let seed = 42;
    function noise() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647 - 0.5;
    }

    // Interpolate neighboring samples to keep the grain irregular but continuous.
    const samples = Float32Array.from({ length: 64 * 64 }, noise);
    function variation(x: number, y: number) {
        const column = Math.floor(x);
        const row = Math.floor(y);
        const index = row * 64 + column;
        const top = THREE.MathUtils.lerp(samples[index], samples[index + 1], x - column);
        const bottom = THREE.MathUtils.lerp(samples[index + 64], samples[index + 65], x - column);
        return THREE.MathUtils.lerp(top, bottom, y - row);
    }

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const index = (y * size + x) * 4;
            const speckle = noise();
            if (walnut) {
                const line = y + 22 * variation(x / 120, y / 90)
                    + 5 * variation(x / 40, y / 24);
                const grain = 8 * Math.sin(line / 15) + 11 * Math.sin(line / 3)
                    + 13 * Math.sin(line * 0.85) + 14 * speckle;
                const pore = Math.sin(line * 2.1 + x / 35) > 0.85 ? -24 : 0;
                pixels.data[index] = 132 + grain + pore;
                pixels.data[index + 1] = 89 + grain + pore;
                pixels.data[index + 2] = 60 + grain + pore;
            } else {
                const height = 225 + 58 * speckle + 16 * variation(x / 10, y / 10);
                pixels.data[index] = height;
                pixels.data[index + 1] = height;
                pixels.data[index + 2] = height;
            }
            pixels.data[index + 3] = 255;
        }
    }
    context.putImageData(pixels, 0, 0);
    const texture = new THREE.CanvasTexture(canvas);
    if (walnut) texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
}

function shadeInnerEdges(geometry: THREE.BufferGeometry, x: number, y: number, z: number) {
    const { position, normal } = geometry.attributes;
    const colors = new Float32Array(position.count * 3);
    for (let index = 0; index < position.count; index++) {
        const dx = 0.5 + position.getX(index) * x;
        const dy = 0.5 + position.getY(index) * y;
        const dz = 0.5 + position.getZ(index) * z;
        const shadeX = Math.exp(-dx * 6) * (1 - Math.abs(normal.getX(index)));
        const shadeY = Math.exp(-dy * 6) * (1 - Math.abs(normal.getY(index)));
        const shadeZ = Math.exp(-dz * 6) * (1 - Math.abs(normal.getZ(index)));
        const brightness = 1 - 0.46 * Math.max(shadeX, shadeY, shadeZ);
        colors.fill(brightness, index * 3, index * 3 + 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

export default function CubeCluster() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        if (!canvas.getContext('webgl2', { alpha: true, antialias: true })) {
            canvas.classList.add('cube-fallback');
            return;
        }

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1.65, 1.65, 1.65, -1.65, 0.1, 20);
        camera.position.set(5, 2.6, 5);
        camera.lookAt(0, 0, 0);

        const room = new RoomEnvironment();
        const generator = new THREE.PMREMGenerator(renderer);
        const environment = generator.fromScene(room);
        scene.environment = environment.texture;
        scene.environmentIntensity = 0.38;
        room.dispose();
        generator.dispose();

        const light = new THREE.DirectionalLight(0xfff5e7, 3.1);
        light.position.set(-3, 5, 4);
        light.castShadow = true;
        light.shadow.mapSize.set(1024, 1024);
        const shadowCamera = light.shadow.camera;
        shadowCamera.left = shadowCamera.bottom = -2;
        shadowCamera.right = shadowCamera.top = 2;
        shadowCamera.near = 3;
        shadowCamera.far = 11;
        shadowCamera.updateProjectionMatrix();
        light.shadow.normalBias = 0.012;
        light.shadow.bias = -0.0004;
        light.shadow.radius = 5;
        scene.add(light);
        const fill = new THREE.PointLight(0xffedd7, 3.2, 7);
        fill.position.set(2.4, 1.8, -1.2);
        scene.add(fill);

        const geometry = new RoundedBoxGeometry(1, 1, 1, 5, 0.1);
        const cubeGeometries: THREE.BufferGeometry[] = [];
        const grain = createSurfaceTexture(true);
        const surface = createSurfaceTexture(false);
        const wood = new THREE.MeshPhysicalMaterial({
            vertexColors: true,
            map: grain,
            bumpMap: grain,
            bumpScale: 0.012,
            roughness: 0.46,
            clearcoat: 0.25,
            clearcoatRoughness: 0.3,
        });
        const green = new THREE.MeshPhysicalMaterial({
            vertexColors: true,
            color: 0x527865,
            map: surface,
            bumpMap: surface,
            bumpScale: 0.045,
            roughness: 0.5,
            sheen: 0.2,
            sheenColor: 0x8ca99b,
        });
        const glass = new THREE.MeshPhysicalMaterial({
            vertexColors: true,
            color: 0xe6dbcd,
            transmission: 0.9,
            thickness: 0.95,
            roughness: 0.44,
            ior: 1.46,
            attenuationColor: 0xd9cabc,
            attenuationDistance: 3,
            envMapIntensity: 0.78,
            bumpMap: surface,
            bumpScale: 0.004,
            clearcoat: 0.8,
            clearcoatRoughness: 0.12,
        });

        const cluster = new THREE.Group();
        scene.add(cluster);

        function addCube(x: number, y: number, z: number, material: THREE.Material) {
            const shape = geometry.clone();
            shadeInnerEdges(shape, x, y, z);
            if (material === wood) {
                const uv = shape.attributes.uv;
                const offset = (x + 1) * 0.1 + (y + 1) * 0.2;
                for (let index = 0; index < uv.count; index++) {
                    uv.setY(index, uv.getY(index) * 0.6 + offset);
                }
            }
            cubeGeometries.push(shape);
            const cube = new THREE.Mesh(shape, material);
            cube.position.set(x * 0.55, y * 0.55, z * 0.55);
            cube.castShadow = material !== glass;
            cube.receiveShadow = true;
            cluster.add(cube);
        }

        addCube(-1, 1, -1, wood);
        addCube(1, 1, -1, green);
        addCube(-1, 1, 1, glass);
        addCube(1, 1, 1, green);
        addCube(-1, -1, -1, wood);
        addCube(1, -1, -1, wood);
        addCube(-1, -1, 1, green);
        addCube(1, -1, 1, glass);

        const symbol = new THREE.Group();
        const stroke = new THREE.CapsuleGeometry(0.022, 0.19, 4, 8);
        const brass = new THREE.MeshStandardMaterial({
            color: 0xffd7a6,
            roughness: 0.35,
            metalness: 0.32,
        });
        for (const [x, y, angle] of [
            [-0.22, 0.065, -Math.PI / 4],
            [-0.22, -0.065, Math.PI / 4],
            [0.22, 0.065, Math.PI / 4],
            [0.22, -0.065, -Math.PI / 4],
            [0, 0, -0.32],
        ]) {
            const line = new THREE.Mesh(stroke, brass);
            line.castShadow = true;
            line.receiveShadow = true;
            line.position.set(x, y, 0);
            line.rotation.z = angle;
            if (x === 0) line.scale.y = 1.8;
            symbol.add(line);
        }
        symbol.rotation.y = Math.PI / 2;
        symbol.position.set(1.06, 0.55, 0.55);
        cluster.add(symbol);

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const target = new THREE.Vector2();
        let frame: number | null = null;
        let previousTime = 0;

        function animate(time: number) {
            const elapsed = Math.min((time - previousTime) / 1000, 0.05);
            previousTime = time;
            const rotation = cluster.rotation;
            rotation.x = THREE.MathUtils.damp(rotation.x, target.x, 9, elapsed);
            rotation.y = THREE.MathUtils.damp(rotation.y, target.y, 9, elapsed);

            const settled = Math.hypot(rotation.x - target.x, rotation.y - target.y) < 0.001;
            if (settled) rotation.set(target.x, target.y, 0);
            renderer.render(scene, camera);
            frame = settled ? null : requestAnimationFrame(animate);
        }

        function startAnimation() {
            if (frame !== null) return;
            previousTime = performance.now();
            frame = requestAnimationFrame(animate);
        }

        const tilt = (event: PointerEvent) => {
            if (reducedMotion.matches || event.pointerType === 'touch') return;
            const bounds = canvas.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            target.set(y * 0.18, x * 0.32);
            startAnimation();
        };

        function resetTilt() {
            target.set(0, 0);
            if (reducedMotion.matches) {
                if (frame !== null) cancelAnimationFrame(frame);
                frame = null;
                cluster.rotation.set(0, 0, 0);
                renderer.render(scene, camera);
            } else {
                startAnimation();
            }
        }

        canvas.addEventListener('pointermove', tilt);
        canvas.addEventListener('pointerleave', resetTilt);
        reducedMotion.addEventListener('change', resetTilt);

        const observer = new ResizeObserver(() => {
            renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
            renderer.render(scene, camera);
        });
        observer.observe(canvas);

        return () => {
            if (frame !== null) cancelAnimationFrame(frame);
            canvas.removeEventListener('pointermove', tilt);
            canvas.removeEventListener('pointerleave', resetTilt);
            reducedMotion.removeEventListener('change', resetTilt);
            observer.disconnect();
            geometry.dispose();
            cubeGeometries.forEach(shape => shape.dispose());
            stroke.dispose();
            brass.dispose();
            grain.dispose();
            surface.dispose();
            wood.dispose();
            green.dispose();
            glass.dispose();
            environment.dispose();
            light.shadow.dispose();
            renderer.dispose();
        };
    }, []);

    return <canvas ref={canvasRef} />;
}
