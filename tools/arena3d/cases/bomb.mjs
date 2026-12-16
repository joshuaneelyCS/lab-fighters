// The Bouncy Bomb for the progression cases: the battle's own model (js/arena-models.js), its paint changed to the owner's progression
// picture: glossy purple rubber over the same cracks and scuffs, an ink smile, a gunmetal cap, and a rope fuse (made here) that whips
// about as it flies. Its middle at the origin, its radius 1, its smile toward +Z, its cap up.
import { Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, BufferGeometry, BufferAttribute, CanvasTexture, NoColorSpace, SRGBColorSpace, RepeatWrapping, Color, Vector3 } from 'three';

function repaint(img) {                // its own picture (a map round it, its smile in the middle), in purple: {map, rough} (rough: G how rough, B how much like metal)
  const w = 1024, h = 512, mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, A = mk(), B = mk(), a = A.getContext('2d', { willReadFrequently: true }), b = B.getContext('2d');
  a.fillStyle = '#241f2b'; a.fillRect(0, 0, w, h); if (img) a.drawImage(img, 0, 0, w, h);
  const I = a.getImageData(0, 0, w, h), J = b.createImageData(w, h), d = I.data, e = J.data, CAP = 83;
  for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k += 4) {
    const r = d[k], g = d[k + 1], l = d[k + 2], lum = (r * 0.3 + g * 0.59 + l * 0.11) / 255, cap = y < CAP, paint = lum > 0.5 || r + g + l < 12, crack = paint ? 0 : Math.min(1, Math.max(0, (r - l - 8) / 60));
    const v = paint ? 1 : 0.82 + 1.5 * Math.min(0.24, lum);
    if (cap) { const q = paint ? 1 : 0.7 + 2.2 * lum; d[k] = 112 * q; d[k + 1] = 116 * q; d[k + 2] = 126 * q; }
    else { d[k] = 122 * v + 62 * crack; d[k + 1] = 22 * v + 46 * crack; d[k + 2] = 196 * v; }
    d[k + 3] = 255; e[k] = 0; e[k + 1] = cap ? 96 : 84 + 120 * crack; e[k + 2] = cap ? 225 : 0; e[k + 3] = 255;
  }
  a.putImageData(I, 0, 0); b.putImageData(J, 0, 0);
  // the smile, in ink (the middle of its face at x 512, a little above its waist)
  const X = 512, Y = 246; a.fillStyle = a.strokeStyle = '#12071c'; a.lineCap = 'round'; a.lineJoin = 'round';
  for (const s of [-1, 1]) { a.save(); a.translate(X + s * 33, Y - 44); a.rotate(0.05); a.beginPath(); a.ellipse(0, 0, 14.5, 35, 0, 0, 7); a.fill(); a.restore(); }
  a.lineWidth = 12; a.beginPath(); a.moveTo(X - 86, Y + 10); a.bezierCurveTo(X - 58, Y + 84, X + 58, Y + 84, X + 86, Y + 10); a.stroke();
  a.lineWidth = 9; for (const s of [-1, 1]) { a.beginPath(); a.moveTo(X + s * 98, Y + 15); a.quadraticCurveTo(X + s * 88, Y + 4, X + s * 74, Y + 2); a.stroke(); }
  const t = (c, col) => { const q = new CanvasTexture(c); q.colorSpace = col ? SRGBColorSpace : NoColorSpace; q.flipY = false; q.wrapS = RepeatWrapping; q.anisotropy = 8; return q; };
  return { map: t(A, true), rough: t(B, false) };
}

const FN = 18, FM = 18, FLEN = 1.05, FR = 0.125;   // the fuse: lengthwise, round, how long and how thick
function makeFuse() {
  const n = (FN + 1) * (FM + 1), g = new BufferGeometry(), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), ix = [];
  for (let i = 0; i < FN; i++) for (let j = 0; j < FM; j++) { const a = i * (FM + 1) + j, b = a + FM + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const strand = (i, j) => Math.abs(Math.cos(1.5 * (j / FM * Math.PI * 2 - i / FN * 11)));   // three strands, twisted
  for (let i = 0; i <= FN; i++) for (let j = 0; j <= FM; j++) { const k = (i * (FM + 1) + j) * 3, s = 0.35 + 0.65 * strand(i, j), end = i > FN - 2 ? 1.15 : 1; C[k] = 0.80 * s * end; C[k + 1] = 0.64 * s * s * end; C[k + 2] = 0.42 * s * s * end; }
  for (const [a, v] of [['position', P], ['normal', N], ['color', C]]) g.setAttribute(a, new BufferAttribute(v, 3)); g.setIndex(ix);
  const m = new Mesh(g, new MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 })); m.frustumCulled = false; m.castShadow = true;
  function pose(bx, bz) {              // bent by bx to its right and bz toward you (radians over its length), the bend growing toward its loose end
    let x = 0, y = 1.18, z = 0; const st = FLEN / FN;
    for (let i = 0; i <= FN; i++) {
      const u = i / FN, w = u * (0.45 + 0.55 * u), ax = bx * w, az = bz * w, tx = Math.sin(ax), tz = Math.sin(az), ty = Math.sqrt(Math.max(0.02, 1 - tx * tx * 0.98 - tz * tz * 0.98)) * (Math.abs(ax) > 1.57 ? -1 : 1), l = Math.hypot(tx, ty, tz);
      if (i) { x += tx / l * st; y += ty / l * st; z += tz / l * st; }
      const t = [tx / l, ty / l, tz / l], q = [t[1], -t[0], 0], ql = Math.hypot(q[0], q[1]) || 1; q[0] /= ql; q[1] /= ql; const s = [t[1] * 0 - t[2] * q[1], t[2] * q[0] - t[0] * 0, t[0] * q[1] - t[1] * q[0]];
      for (let j = 0; j <= FM; j++) {
        const a = j / FM * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), r = FR * (0.8 + 0.2 * strand(i, j)) * (i === FN ? 0.12 : i > FN - 3 ? 1.12 : 1), k = (i * (FM + 1) + j) * 3;
        const nx = q[0] * c + s[0] * sn, ny = q[1] * c + s[1] * sn, nz = q[2] * c + s[2] * sn; P[k] = x + nx * r; P[k + 1] = y + ny * r; P[k + 2] = z + nz * r; N[k] = nx; N[k + 1] = ny; N[k + 2] = nz;
      }
    }
    g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
  }
  return { mesh: m, pose };
}

export function makeBomb(gltf) {       // gltf: the battle's bomb as its GLB loads
  let src = null; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
  const skin = repaint(src.material.map && src.material.map.image), g = new Group(), jelly = new Group();
  const mat = new MeshPhysicalMaterial({ map: skin.map, roughnessMap: skin.rough, metalnessMap: skin.rough, roughness: 1, metalness: 1, clearcoat: 0.85, clearcoatRoughness: 0.16, envMapIntensity: 1, emissive: new Color(0.16, 0.01, 0.24), emissiveMap: skin.map, emissiveIntensity: 1.5 });
  // its shell made an even ball (the paint and tape Meshy modelled on it would break up the shine), its cap left as it is
  const geo = src.geometry.clone(), P = geo.attributes.position, N = geo.attributes.normal, p = new Vector3(), m = new Vector3();
  for (let i = 0; i < P.count; i++) {
    p.fromBufferAttribute(P, i); const l = p.length(), up = p.y / l, k = Math.min(1, Math.max(0, (0.87 - up) / 0.05)); if (!k) continue;
    m.fromBufferAttribute(N, i).multiplyScalar(1 - k).addScaledVector(p, k / l).normalize(); p.multiplyScalar(1 + (1 / l - 1) * k); P.setXYZ(i, p.x, p.y, p.z); N.setXYZ(i, m.x, m.y, m.z);
  }
  const ball = new Mesh(geo, mat); src.matrixWorld.decompose(ball.position, ball.quaternion, ball.scale); ball.castShadow = ball.receiveShadow = true;
  const fuse = makeFuse(); fuse.pose(0.9, 0); g.add(ball, fuse.mesh);
  jelly.add(g);                        // (jelly is squashed along its own x: turn it to squash it another way)
  return { group: jelly, spin: g, ball, fuse, drop() { skin.map.dispose(); skin.rough.dispose(); mat.dispose(); geo.dispose(); fuse.mesh.material.dispose(); if (src.material.map) src.material.map.dispose(); } };
}
