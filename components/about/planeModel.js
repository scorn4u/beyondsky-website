// Real 3D airliner (Airbus A320 model, see public/models/a320) rendered with
// three.js on its own transparent canvas, lined up with the 2D night scenes.
// Model units are metres: span on x (+x = left wing), up on y, nose toward +z.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const GROUND_Y = -3.32; // ground under the wheels, in model space
const FUSE_Y = 0.47; // fuselage centre line
const NOSE_Z = 16.5;

// Points on the aircraft (model space) where the 2D glows are drawn
export const PLANE_POINTS = {
  navLeft: [17.1, 0.6, -2.9],
  navRight: [-17.1, 0.6, -2.9],
  strobeLeft: [17.2, 0.6, -3.3],
  strobeRight: [-17.2, 0.6, -3.3],
  tail: [0, 1.6, -21.1],
  beaconTop: [0, 2.62, 1.5],
  beaconBottom: [0, -1.68, 0.5],
  logo: [0, 5.5, -18.2],
  taxi: [0, -2.4, 12.2],
  landing: [0, -1.2, 9],
  engineL: [5.75, -1.55, -3.0],
  engineR: [-5.75, -1.55, -3.0],
  door: [1.9, 0.2, 10.6],
};

export async function createPlaneRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 20000);

  // night lighting: cool sky fill, moonlight rim, warm floodlight key, runway bounce
  const hemi = new THREE.HemisphereLight(0x8aa0dc, 0x2a1d14, 1.05);
  const moon = new THREE.DirectionalLight(0xbcd0ff, 1.1);
  const flood = new THREE.DirectionalLight(0xffdcb8, 1.5);
  const bounce = new THREE.PointLight(0xffb070, 0, 60, 1.6);
  scene.add(hemi, moon, flood, bounce, moon.target, flood.target);

  const root = new THREE.Group(); // positioned per scene
  const pitch = new THREE.Group(); // nose-up rotation about the main gear
  root.add(pitch);
  scene.add(root);

  const gltf = await new GLTFLoader().loadAsync("/models/a320/scene.gltf");
  const model = gltf.scene;
  model.updateMatrixWorld(true);

  // paint: white body, grey belly, yellow tail band, darker engines
  const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.15 });
  const white = new THREE.Color(0xf2f4f8), belly = new THREE.Color(0xb9c0cc), yellow = new THREE.Color(0xffc61a);
  const blue = new THREE.Color(0x2f6bed), nacelle = new THREE.Color(0xd5dae3), intake = new THREE.Color(0x1d212b);
  const wingGrey = new THREE.Color(0xc4cad4);
  const meshes = [];
  model.traverse((o) => {
    if (!o.isMesh) return;
    const name = o.material?.name || "";
    if (name === "material04") { o.visible = false; return; } // invisible light cones
    if (name === "material00") { // taxi-light lens
      o.material = new THREE.MeshBasicMaterial({ color: 0xfff6e0 });
      return;
    }
    const g = o.geometry;
    const pos = g.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const v = new THREE.Vector3();
    const m = o.matrixWorld;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m);
      let c = white;
      const ax = Math.abs(v.x);
      if (ax > 3.2 && ax < 8.3 && v.y < -0.35 && v.z > -3.6 && v.z < 5.4) {
        c = v.z > 4.3 ? intake : nacelle; // engines
      } else if (ax > 2.2 && v.y > -1.3) {
        c = wingGrey; // wings
      } else if (v.z < -14.2 && v.y > 4.4 && v.y < 6.6) {
        c = yellow; // tail band
      } else if (ax < 2.3 && v.y < FUSE_Y - 1.25) {
        c = belly;
      } else if (ax < 2.3 && Math.abs(v.y - (FUSE_Y - 0.55)) < 0.12 && v.z > -13 && v.z < 15) {
        c = blue; // cheat line
      }
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    o.material = paint;
    meshes.push(o);
  });
  pitch.add(model);

  // landing gear (the model has none): struts and wheels
  const gearMat = new THREE.MeshStandardMaterial({ color: 0x2b2f38, roughness: 0.6, metalness: 0.4 });
  const tyreMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.9 });
  const gear = new THREE.Group();
  const strut = (x, z, top, r) => {
    const h = top - (GROUND_Y + r);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, h, 10), gearMat);
    s.position.set(x, GROUND_Y + r + h / 2, z);
    gear.add(s);
  };
  const wheel = (x, z, r, w) => {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 22), tyreMat);
    t.rotation.z = Math.PI / 2;
    t.position.set(x, GROUND_Y + r, z);
    gear.add(t);
  };
  strut(0, 12.0, -1.45, 0.38);
  wheel(0.2, 12.0, 0.38, 0.22); wheel(-0.2, 12.0, 0.38, 0.22);
  for (const sx of [3.8, -3.8]) {
    strut(sx, -0.6, -0.8, 0.58);
    wheel(sx + 0.42, -0.6, 0.58, 0.36); wheel(sx - 0.42, -0.6, 0.58, 0.36);
  }
  pitch.add(gear);

  // lit cabin windows: find the fuselage skin with rays and place small glowing panes
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffd28e });
  const winGeo = new THREE.PlaneGeometry(0.24, 0.34);
  const windows = new THREE.InstancedMesh(winGeo, winMat, 120);
  const ray = new THREE.Raycaster();
  const tmp = new THREE.Object3D();
  let n = 0;
  for (const side of [1, -1]) {
    for (let z = 9.6; z > -12.5 && n < 120; z -= 0.53) {
      if (z < 1.4 && z > 0.2) continue; // over-wing exits
      ray.set(new THREE.Vector3(side * 6, FUSE_Y + 0.35, z), new THREE.Vector3(-side, 0, 0));
      const hit = ray.intersectObjects(meshes, false)[0];
      if (!hit) continue;
      tmp.position.copy(hit.point).add(new THREE.Vector3(side * 0.012, 0, 0));
      tmp.rotation.set(0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
      tmp.updateMatrix();
      windows.setMatrixAt(n++, tmp.matrix);
    }
  }
  windows.count = n;
  pitch.add(windows);

  // cockpit glass (it lived in the texture, which isn't used)
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x141c2e, roughness: 0.15, metalness: 0.6, side: THREE.DoubleSide });
  for (const side of [1, -1]) {
    for (const [z, w] of [[15.15, 0.5], [14.6, 0.5], [14.05, 0.42]]) {
      ray.set(new THREE.Vector3(side * 6, FUSE_Y + 0.82, z), new THREE.Vector3(-side, 0, 0));
      const hit = ray.intersectObjects(meshes, false)[0];
      if (!hit) continue;
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.36), glassMat);
      pane.position.copy(hit.point).add(new THREE.Vector3(side * 0.015, 0, 0));
      pane.rotation.set(0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
      pitch.add(pane);
    }
  }

  // open front door glow (boarding)
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.85), new THREE.MeshBasicMaterial({ color: 0xffe0a8 }));
  ray.set(new THREE.Vector3(6, FUSE_Y - 0.1, 10.6), new THREE.Vector3(-1, 0, 0));
  const dh = ray.intersectObjects(meshes, false)[0];
  door.position.set(dh ? dh.point.x + 0.02 : 1.9, FUSE_Y - 0.15, 10.6);
  door.rotation.y = Math.PI / 2;
  door.visible = false;
  pitch.add(door);

  let W = 1, H = 1, dpr = 1;
  const v3 = new THREE.Vector3();

  function setSize(w, h, ratio) {
    W = w; H = h; dpr = ratio;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
  }

  // camera that matches the 2D take-off projection: eye at height ch, looking
  // along the runway, vanishing point at (vx, y0), focal length f (pixels)
  function takeoff({ vx, y0, f, ch, z, alt, pitchDeg, bank }) {
    camera.fov = (2 * Math.atan(H / f) * 180) / Math.PI;
    camera.aspect = W / H;
    camera.setViewOffset(2 * W, 2 * H, W - vx, H - y0, W, H);
    camera.position.set(0, ch, 0);
    camera.lookAt(0, ch, -1);
    camera.updateProjectionMatrix();
    root.position.set(0, alt - GROUND_Y, -z);
    root.rotation.set(0, Math.PI, 0); // nose away from us
    root.rotation.z = bank || 0;
    pitch.position.set(0, 0, -0.6);
    pitch.rotation.x = -((pitchDeg || 0) * Math.PI) / 180;
    door.visible = false;
    moon.position.set(-40, 80, -z - 60); moon.target.position.set(0, 0, -z);
    flood.position.set(30, 20, -z + 40); flood.target.position.set(0, 0, -z);
    flood.intensity = Math.max(0.4, 1.4 - alt / 60);
    bounce.position.set(0, -1, -z + 8);
    bounce.intensity = alt < 30 ? 260 * (1 - alt / 30) : 0;
    renderer.render(scene, camera);
  }

  // side-on view, nose pointing left: (noseX, groundY) in pixels, s = px per metre
  function side({ noseX, groundY, s, doorOpen, floodFrom = 1 }) {
    const fovDeg = 24;
    const fpx = H / 2 / Math.tan((fovDeg * Math.PI) / 360);
    const D = fpx / s;
    camera.fov = fovDeg;
    camera.aspect = W / H;
    camera.clearViewOffset();
    camera.position.set(0, 0, D);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    // world x of the nose and world y of the ground at depth 0
    const wx = (noseX - W / 2) / s;
    const wy = -(groundY - H / 2) / s;
    root.rotation.set(0, -Math.PI / 2, 0); // nose to the left, left side toward us
    root.position.set(wx + NOSE_Z, wy - GROUND_Y, 0);
    pitch.position.set(0, 0, 0);
    pitch.rotation.x = 0;
    door.visible = !!doorOpen;
    moon.position.set(root.position.x + 60, 90, -40); moon.target.position.copy(root.position);
    flood.position.set(root.position.x - 30 * floodFrom, 25, 60); flood.target.position.copy(root.position);
    flood.intensity = 1.5;
    bounce.intensity = 0;
    renderer.render(scene, camera);
  }

  // model-space point -> screen pixels for the 2D glows
  function project(p) {
    v3.set(p[0], p[1], p[2]);
    pitch.updateMatrixWorld(true);
    v3.applyMatrix4(pitch.matrixWorld).project(camera);
    return [(v3.x * 0.5 + 0.5) * W, (-v3.y * 0.5 + 0.5) * H, v3.z < 1];
  }

  function clear() {
    renderer.clear();
  }

  return { setSize, takeoff, side, project, clear, dispose: () => renderer.dispose() };

}
