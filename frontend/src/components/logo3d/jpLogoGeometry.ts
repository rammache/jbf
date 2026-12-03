import * as THREE from "three";

/**
 * Creates the 3D extruded "J" letter shape matching the Jabour Phone emblem.
 */
export function createJGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();

  // Top-right corner moving counter-clockwise / clockwise
  shape.moveTo(-0.06, 0.76);
  shape.lineTo(-0.92, 0.76);
  // Top-left diagonal bevel cut
  shape.lineTo(-0.56, 0.44);
  shape.lineTo(-0.42, 0.44);
  // Inner stem down
  shape.lineTo(-0.42, -0.50);
  // Inner bottom shelf
  shape.lineTo(-0.76, -0.50);
  // Inner spur step up
  shape.lineTo(-0.76, -0.14);
  // Outer bottom-left diagonal slash
  shape.lineTo(-1.32, -0.80);
  // Flat bottom
  shape.lineTo(-0.28, -0.80);
  // Bottom-right 45deg bevel
  shape.lineTo(-0.06, -0.58);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.032,
    bevelSegments: 4,
    curveSegments: 24,
  });

  geometry.translate(0, 0, -0.12);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Creates the 3D extruded stencil "P" letter shape with vertical cyan-to-blue vertex colors.
 */
export function createPGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();

  shape.moveTo(0.06, 0.76);
  shape.lineTo(0.62, 0.76);
  // Outer right bowl
  shape.bezierCurveTo(1.38, 0.76, 1.38, -0.22, 0.62, -0.22);
  shape.lineTo(0.40, -0.22);
  shape.lineTo(0.40, -0.68);
  shape.quadraticCurveTo(0.40, -0.80, 0.26, -0.80);
  shape.lineTo(0.06, -0.80);
  // Inner stem up to horizontal slot
  shape.lineTo(0.06, 0.12);
  shape.lineTo(0.56, 0.12);
  // Inner bowl curve
  shape.bezierCurveTo(0.88, 0.12, 0.88, 0.46, 0.56, 0.46);
  shape.lineTo(0.06, 0.46);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.032,
    bevelSegments: 4,
    curveSegments: 36,
  });

  geometry.translate(0, 0, -0.12);
  geometry.computeVertexNormals();

  // Apply cyan -> electric blue -> sapphire gradient along Y/X
  const posAttr = geometry.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const topColor = new THREE.Color("#38bdf8");
  const midColor = new THREE.Color("#0077fe");
  const botColor = new THREE.Color("#0040c8");
  const temp = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i);
    const x = posAttr.getX(i);
    // Normalize y from [-0.85, 0.81] -> [0, 1]
    const tY = THREE.MathUtils.clamp((y + 0.85) / 1.66, 0, 1);
    const tX = THREE.MathUtils.clamp((x - 0.06) / 1.25, 0, 1);

    if (tY > 0.52) {
      temp.copy(midColor).lerp(topColor, (tY - 0.52) / 0.48);
    } else {
      temp.copy(botColor).lerp(midColor, tY / 0.52);
    }
    // Slight cyan highlight toward top-left
    temp.lerp(topColor, (1 - tX) * 0.12 * tY);

    colors[i * 3] = temp.r;
    colors[i * 3 + 1] = temp.g;
    colors[i * 3 + 2] = temp.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

/**
 * Helper to build a rounded-U stroke segment for the smartphone frame outline.
 */
function buildUFrameShape(
  xLeft: number,
  xRight: number,
  yOuter: number,
  yLegEnd: number,
  yRightLegEnd: number,
  thickness: number,
  outerRadius: number,
  isTop: boolean
): THREE.Shape {
  const s = new THREE.Shape();
  const dir = isTop ? 1 : -1;
  const innerR = Math.max(0.04, outerRadius - thickness);
  const yCorner = yOuter - dir * outerRadius;
  const yInnerOuter = yOuter - dir * thickness;
  const yInnerCorner = yInnerOuter - dir * innerR;

  if (isTop) {
    // Top U-arch
    s.moveTo(xLeft, yLegEnd);
    s.lineTo(xLeft, yCorner);
    s.quadraticCurveTo(xLeft, yOuter, xLeft + outerRadius, yOuter);
    s.lineTo(xRight - outerRadius, yOuter);
    s.quadraticCurveTo(xRight, yOuter, xRight, yCorner);
    s.lineTo(xRight, yRightLegEnd);
    s.lineTo(xRight - thickness, yRightLegEnd);
    s.lineTo(xRight - thickness, yInnerCorner);
    s.quadraticCurveTo(
      xRight - thickness,
      yInnerOuter,
      xRight - thickness - innerR,
      yInnerOuter
    );
    s.lineTo(xLeft + thickness + innerR, yInnerOuter);
    s.quadraticCurveTo(
      xLeft + thickness,
      yInnerOuter,
      xLeft + thickness,
      yInnerCorner
    );
    s.lineTo(xLeft + thickness, yLegEnd);
    s.closePath();
  } else {
    // Bottom U-arch
    s.moveTo(xLeft, yLegEnd);
    s.lineTo(xLeft, yCorner);
    s.quadraticCurveTo(xLeft, yOuter, xLeft + outerRadius, yOuter);
    s.lineTo(xRight - outerRadius, yOuter);
    s.quadraticCurveTo(xRight, yOuter, xRight, yCorner);
    s.lineTo(xRight, yRightLegEnd);
    s.lineTo(xRight - thickness, yRightLegEnd);
    s.lineTo(xRight - thickness, yInnerCorner);
    s.quadraticCurveTo(
      xRight - thickness,
      yInnerOuter,
      xRight - thickness - innerR,
      yInnerOuter
    );
    s.lineTo(xLeft + thickness + innerR, yInnerOuter);
    s.quadraticCurveTo(
      xLeft + thickness,
      yInnerOuter,
      xLeft + thickness,
      yInnerCorner
    );
    s.lineTo(xLeft + thickness, yLegEnd);
    s.closePath();
  }

  return s;
}

/**
 * Helper to create a rounded pill bar (speaker notch & home indicator).
 */
function createPillShape(
  cx: number,
  cy: number,
  width: number,
  height: number
): THREE.Shape {
  const s = new THREE.Shape();
  const r = height / 2;
  const hw = width / 2;
  s.moveTo(cx - hw + r, cy - r);
  s.lineTo(cx + hw - r, cy - r);
  s.absarc(cx + hw - r, cy, r, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(cx - hw + r, cy + r);
  s.absarc(cx - hw + r, cy, r, Math.PI / 2, (3 * Math.PI) / 2, false);
  s.closePath();
  return s;
}

export interface PhoneFrameGeometries {
  topArch: THREE.ExtrudeGeometry;
  bottomArch: THREE.ExtrudeGeometry;
  speakerPill: THREE.ExtrudeGeometry;
  homePill: THREE.ExtrudeGeometry;
}

/**
 * Creates the 4 extruded pieces of the smartphone silhouette outline.
 */
export function createPhoneFrameGeometries(): PhoneFrameGeometries {
  const extrudeOpts: THREE.ExtrudeGeometryOptions = {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 3,
    curveSegments: 24,
  };

  const topShape = buildUFrameShape(-0.88, 0.88, 1.44, 0.90, 0.90, 0.095, 0.26, true);
  const bottomShape = buildUFrameShape(-0.88, 0.88, -1.44, -0.92, -0.36, 0.095, 0.26, false);
  const speakerShape = createPillShape(0, 1.19, 0.34, 0.068);
  const homeShape = createPillShape(0, -1.19, 0.32, 0.068);

  const topArch = new THREE.ExtrudeGeometry(topShape, extrudeOpts);
  const bottomArch = new THREE.ExtrudeGeometry(bottomShape, extrudeOpts);
  const speakerPill = new THREE.ExtrudeGeometry(speakerShape, extrudeOpts);
  const homePill = new THREE.ExtrudeGeometry(homeShape, extrudeOpts);

  [topArch, bottomArch, speakerPill, homePill].forEach((g) => {
    g.translate(0, 0, -0.05);
    g.computeVertexNormals();
  });

  return { topArch, bottomArch, speakerPill, homePill };
}

/**
 * Builds a procedural studio softbox environment texture for crisp metallic reflections.
 */
export function createStudioEnvTexture(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#050814");

  const addSoftbox = (
    w: number,
    h: number,
    color: string,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Top key light strip (cool white)
  addSoftbox(12, 3.5, "#ffffff", 3.0, [0, 8, 5]);
  // Left cyan rim light
  addSoftbox(5, 10, "#38bdf8", 3.2, [-9, 2, 3]);
  // Right electric blue accent light
  addSoftbox(5, 10, "#0077fe", 3.5, [9, -1, 4]);
  // Front-bottom bounce
  addSoftbox(10, 4, "#93c5fd", 1.5, [0, -7, 6]);
  // Back rim highlight
  addSoftbox(8, 8, "#0ea5e9", 2.4, [0, 3, -9]);

  const renderTarget = pmrem.fromScene(envScene, 0.035);
  // Dispose temporary envScene geometries/materials
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();

  return renderTarget.texture;
}

/**
 * Creates a crisp radial studio lens-flare / flash CanvasTexture.
 */
export function createFlashTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Outer electric blue bloom
  const outerGrad = ctx.createRadialGradient(c, c, 0, c, c, c);
  outerGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
  outerGrad.addColorStop(0.12, "rgba(186, 230, 253, 0.92)");
  outerGrad.addColorStop(0.32, "rgba(56, 189, 248, 0.45)");
  outerGrad.addColorStop(0.62, "rgba(0, 119, 254, 0.14)");
  outerGrad.addColorStop(1, "rgba(0, 119, 254, 0)");
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, size, size);

  // Horizontal anamorphic streak
  ctx.save();
  ctx.translate(c, c);
  ctx.scale(1, 0.055);
  const streakGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, c);
  streakGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
  streakGrad.addColorStop(0.35, "rgba(56, 189, 248, 0.65)");
  streakGrad.addColorStop(1, "rgba(0, 119, 254, 0)");
  ctx.fillStyle = streakGrad;
  ctx.beginPath();
  ctx.arc(0, 0, c, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle vertical cross streak
  ctx.save();
  ctx.translate(c, c);
  ctx.scale(0.038, 0.72);
  const vGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, c);
  vGrad.addColorStop(0, "rgba(255, 255, 255, 0.75)");
  vGrad.addColorStop(0.4, "rgba(125, 211, 252, 0.3)");
  vGrad.addColorStop(1, "rgba(0, 119, 254, 0)");
  ctx.fillStyle = vGrad;
  ctx.beginPath();
  ctx.arc(0, 0, c, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
