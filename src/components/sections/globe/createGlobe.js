import * as THREE from "three";

// Own all WebGL resources and return a single cleanup function.
export default function createGlobe(container) {
    const scene = new THREE.Scene();
    const compact = container.clientWidth < 768;
    const segments = compact ? 64 : 128;

    const camera = new THREE.PerspectiveCamera(
      28,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );

    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "default",
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(renderer.domElement);

    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    // =====================================================
    // EARTH GROUP
    // =====================================================

    const earthGroup = new THREE.Group();

    scene.add(earthGroup);

    /*
      IMPORTANT:
      Earth অনেক বড় করা হয়েছে এবং center নিচে রাখা হয়েছে।
      তাই screen-এ শুধু upper half / horizon দেখা যাবে।
    */

  earthGroup.scale.set(2.55, 2.55, 2.55);

    // Start from below
    earthGroup.position.y = -5.2;

    // Slight tilt for cinematic horizon
    earthGroup.rotation.x =
      THREE.MathUtils.degToRad(-8);

    earthGroup.rotation.z =
      THREE.MathUtils.degToRad(-2);

    // =====================================================
    // EARTH TEXTURES
    // =====================================================

    const loader = new THREE.TextureLoader();
    let refreshTexture = () => {};
    const onTexture = texture => refreshTexture(texture);

    const earthTexture = loader.load(
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg", onTexture
    );

    const earthNormal = loader.load(
      "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg", onTexture
    );

    const earthSpecular = loader.load(
      "https://threejs.org/examples/textures/planets/earth_specular_2048.jpg", onTexture
    );

    const cloudTexture = loader.load(
      "https://threejs.org/examples/textures/planets/earth_clouds_1024.png", onTexture
    );

    earthTexture.colorSpace =
      THREE.SRGBColorSpace;

    cloudTexture.colorSpace =
      THREE.SRGBColorSpace;

    // =====================================================
    // EARTH
    // =====================================================

    const earthGeometry =
      new THREE.SphereGeometry(
        2.3,
        segments,
        segments
      );

    const earthMaterial =
      new THREE.MeshPhongMaterial({
        map: earthTexture,
        normalMap: earthNormal,
        specularMap: earthSpecular,
        specular: new THREE.Color(0x6fa8ff),
        shininess: 22,
      });

    const earth = new THREE.Mesh(
      earthGeometry,
      earthMaterial
    );

    earthGroup.add(earth);

    // =====================================================
    // CLOUD LAYER
    // =====================================================

    const cloudGeometry =
      new THREE.SphereGeometry(
        2.325,
        segments,
        segments
      );

    const cloudMaterial =
      new THREE.MeshPhongMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      });

    const clouds = new THREE.Mesh(
      cloudGeometry,
      cloudMaterial
    );

    earthGroup.add(clouds);

    // =====================================================
    // ATMOSPHERE
    // =====================================================

    const atmosphereGeometry =
      new THREE.SphereGeometry(
        2.38,
        segments,
        segments
      );

    const atmosphereMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x21a9ff,
        transparent: true,
        opacity: 0.16,
        side: THREE.BackSide,
      });

    const atmosphere = new THREE.Mesh(
      atmosphereGeometry,
      atmosphereMaterial
    );

    earthGroup.add(atmosphere);

    // =====================================================
    // LIGHTING
    // =====================================================

    const ambientLight =
      new THREE.AmbientLight(
        0x8bbcff,
        0.4
      );

    scene.add(ambientLight);

    const sunLight =
      new THREE.DirectionalLight(
        0xffffff,
        2.8
      );

    sunLight.position.set(
      -5,
      4,
      6
    );

    scene.add(sunLight);

    const blueLight =
      new THREE.DirectionalLight(
        0x168cff,
        0.65
      );

    blueLight.position.set(
      4,
      0,
      -5
    );

    scene.add(blueLight);

    // =====================================================
    // STARS
    // =====================================================

    const starCount = compact ? 650 : 1300;

    const starPositions =
      new Float32Array(
        starCount * 3
      );

    for (let i = 0; i < starCount; i++) {
      const radius =
        13 + Math.random() * 25;

      const theta =
        Math.random() *
        Math.PI *
        2;

      const phi =
        Math.acos(
          2 * Math.random() - 1
        );

      starPositions[i * 3] =
        radius *
        Math.sin(phi) *
        Math.cos(theta);

      starPositions[i * 3 + 1] =
        radius *
        Math.cos(phi);

      starPositions[i * 3 + 2] =
        radius *
        Math.sin(phi) *
        Math.sin(theta);
    }

    const starGeometry =
      new THREE.BufferGeometry();

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        starPositions,
        3
      )
    );

    const starMaterial =
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.025,
        transparent: true,
        opacity: 0.75,
      });

    const stars =
      new THREE.Points(
        starGeometry,
        starMaterial
      );

    scene.add(stars);

    // =====================================================
    // SMOOTH EARTH RISE
    // =====================================================

    let earthTargetY = -3.65;

    let currentY =
      earthGroup.position.y;

    // =====================================================
    // ANIMATION
    // =====================================================

    let animationId = 0;
    let lastTime = 0;
    let visible = true;
    let disposed = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const draw = () => renderer.render(scene, camera);

    // Pause GPU work outside the viewport or in a background tab.
    const animate = time => {
      animationId = 0;
      if (disposed || !visible || document.hidden || motion.matches) return;
      const delta = lastTime ? Math.min((time - lastTime) / 16.667, 3) : 1;
      lastTime = time;
      currentY += (earthTargetY - currentY) * (1 - Math.pow(0.992, delta));
      earthGroup.position.y = currentY;
      earth.rotation.y += 0.00065 * delta;
      clouds.rotation.y += 0.00082 * delta;
      stars.rotation.y += 0.000015 * delta;
      draw();
      animationId = requestAnimationFrame(animate);
    };
    const sync = () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      observer?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      animationId = 0;
      lastTime = 0;
      if (!visible || document.hidden || disposed) return;
      if (motion.matches) {
        earthGroup.position.y = currentY = earthTargetY;
        draw();
      } else {
        animationId = requestAnimationFrame(animate);
      }
    };
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }) : null;
    observer?.observe(container);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height || disposed) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 2));
      renderer.setSize(width, height);
      if (visible && !document.hidden) draw();
    };
    const resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);
    window.addEventListener("resize", handleResize);
    refreshTexture = texture => {
      if (disposed) { texture.dispose(); return; }
      if (motion.matches && visible && !document.hidden) draw();
    };
    sync();

    // =====================================================
    // CLEANUP
    // =====================================================

    return () => {
      cancelAnimationFrame(
        animationId
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      earthGeometry.dispose();
      cloudGeometry.dispose();
      atmosphereGeometry.dispose();

      earthMaterial.dispose();
      cloudMaterial.dispose();
      atmosphereMaterial.dispose();

      starGeometry.dispose();
      starMaterial.dispose();

      [earthTexture, earthNormal, earthSpecular, cloudTexture].forEach(texture => texture.dispose());
      renderer.dispose();

      if (
        renderer.domElement.parentNode ===
        container
      ) {
        container.removeChild(
          renderer.domElement
        );
      }
    };
}
