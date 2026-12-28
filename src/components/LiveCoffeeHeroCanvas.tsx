import React, { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vScreenUv;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
    // Map NDC (-1..1) to top-left origin UV (0..1 left->right, 0..1 top->bottom)
    vScreenUv = vec2(aPosition.x * 0.5 + 0.5, 0.5 - aPosition.y * 0.5);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform vec2 uObjectPos;

  varying vec2 vScreenUv;

  // Hash & 2D smooth value noise for fluid domain-warped FBM steam
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Rotated 5-octave FBM (eliminates grid artifacts for organic smoky curl)
  const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);

  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 0.52;
    for (int i = 0; i < 5; i++) {
      sum += amp * vnoise(p);
      p = ROT * p * 2.04 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return sum;
  }

  float fbm3(vec2 p) {
    float sum = 0.0;
    float amp = 0.55;
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = ROT * p * 2.05 + vec2(9.2, 13.4);
      amp *= 0.5;
    }
    return sum;
  }

  // Exact object-fit: cover mapping matching CSS image placement
  vec2 coverUv(vec2 screenUv) {
    float screenRatio = uResolution.x / max(1.0, uResolution.y);
    float imgRatio = uImageSize.x / max(1.0, uImageSize.y);
    vec2 scale = vec2(1.0);
    if (screenRatio > imgRatio) {
      scale.y = imgRatio / screenRatio;
    } else {
      scale.x = screenRatio / imgRatio;
    }
    return (screenUv - uObjectPos) * scale + uObjectPos;
  }

  // Exact upper coffee pour curve X(y) measured on hero-sable.jpg
  float upperStreamX(float y) {
    float s = clamp((y - 0.145) / 0.215, 0.0, 1.0);
    return 0.708 - 0.088 * s + 0.039 * s * s;
  }

  // Derivative dX/dy of upper pour stream for tangent flow advection
  float upperStreamSlope(float y) {
    float s = clamp((y - 0.145) / 0.215, 0.0, 1.0);
    return (-0.088 + 0.078 * s) / 0.215;
  }

  void main() {
    vec2 uv = coverUv(vScreenUv);
    vec3 baseCol = texture2D(uTexture, uv).rgb;
    vec3 color = baseCol;

    // =========================================================================
    // 1. LIVE UNEVEN POURING COFFEE STREAM (Kettle Spout -> Matte Ceramic Cup)
    //    Aperiodic hand-pour surges, organic thinning/thickening, vertically
    //    stretched liquid refraction (zero periodic barber-pole stripes).
    // =========================================================================
    {
      float s = clamp((uv.y - 0.140) / 0.222, 0.0, 1.0);
      float cx = upperStreamX(uv.y);

      // Non-repeating irrational-frequency hand-pour flow rate variation
      float pourSurge =
        0.52 * sin(uTime * 0.73) +
        0.33 * sin(uTime * 1.61 + 1.9) +
        0.22 * sin(uTime * 2.89 + 4.3);
      // Integrated non-uniform time coordinate so flow accelerates & relaxes organically
      float flowClock = uTime * 1.15 + 0.14 * sin(uTime * 0.73) + 0.05 * sin(uTime * 1.61 + 1.9);

      // Subtle uneven lateral drift (mostly in lower half of free-falling stream)
      float lateralNoise = fbm3(vec2(s * 2.4 - flowClock * 1.3, uTime * 0.27)) - 0.5;
      float flutter = lateralNoise * 0.0012 * smoothstep(0.08, 0.78, s);

      // Keep animation strictly inside the crisp photographed amber liquid (no foggy halo outside edge!)
      float halfW = mix(0.0102, 0.0068, s);
      float distX = abs((uv.x + flutter) - cx) / max(0.001, halfW);
      float vertMask = smoothstep(0.134, 0.150, uv.y) * smoothstep(0.364, 0.348, uv.y);

      // Color-key strictly to actual amber liquid pixels so zero glow bleeds onto dark studio wall
      float amberChroma = smoothstep(0.042, 0.115, baseCol.r - baseCol.g)
        * smoothstep(0.095, 0.21, baseCol.r - baseCol.b);
      float coreMask = smoothstep(1.08, 0.55, distX) * vertMask * amberChroma;

      if (coreMask > 0.001) {
        vec2 tangent = normalize(vec2(upperStreamSlope(uv.y), 1.0));
        // Gravity accelerates droplets as s approaches 1.0
        float flowDist = mix(0.026, 0.054, s);

        // Two long-cycle out-of-phase advection layers with noise-jittered phase (breaks loop rhythm)
        float phaseJitter = fbm3(vec2(s * 1.8, uTime * 0.21)) * 0.18;
        float p0 = fract(flowClock * 0.88 + phaseJitter);
        float p1 = fract(flowClock * 0.88 + phaseJitter + 0.5);
        float blend = abs(2.0 * p0 - 1.0);

        vec2 uv0 = uv - tangent * (p0 * flowDist);
        vec2 uv1 = uv - tangent * (p1 * flowDist);

        // Keep advected UVs locked cleanly to stream centerline without expanding width
        uv0.x = upperStreamX(uv0.y) + (uv.x - cx);
        uv1.x = upperStreamX(uv1.y) + (uv.x - cx);
        uv0.y = clamp(uv0.y, 0.145, 0.356);
        uv1.y = clamp(uv1.y, 0.145, 0.356);

        vec3 flowCol = mix(
          texture2D(uTexture, uv0).rgb,
          texture2D(uTexture, uv1).rgb,
          blend
        );

        // Aperiodic vertically-stretched fluid gloss streaks (never evenly spaced stripes!)
        float xRel = (uv.x - cx) / max(0.001, halfW);
        vec2 liqP = vec2(xRel * 1.9, s * 3.4 - flowClock * 2.85);
        vec2 liqWarp = vec2(
          fbm3(liqP * 0.9 + vec2(0.0, -uTime * 0.6)),
          fbm3(liqP * 1.1 + vec2(4.2, -flowClock * 1.4))
        );
        float streakField = fbm(liqP + liqWarp * 1.35);
        float brightStreak = smoothstep(0.60, 0.86, streakField);
        float darkFold = smoothstep(0.38, 0.16, streakField);
        float swell = smoothstep(0.66, 0.90, fbm3(vec2(xRel * 1.1, s * 2.1 - flowClock * 3.4 + 7.3)));

        float centerFalloff = smoothstep(0.95, 0.10, distX);
        float rimCatch = smoothstep(0.55, 0.10, abs(xRel + 0.22)) * smoothstep(0.55, 0.85, fbm3(vec2(1.5, s * 4.5 - flowClock * 3.1)));

        vec3 liquidColor = flowCol * (0.98 - darkFold * 0.24 + brightStreak * 0.16)
          + vec3(0.96, 0.72, 0.36) * (brightStreak * 0.26 + swell * 0.34 + rimCatch * 0.24) * centerFalloff;

        color = mix(color, liquidColor, coreMask);
      }

      // Uneven hot splash shimmer right where stream meets coffee inside the cup
      vec2 impactDelta = (uv - vec2(0.659 - flutter * 0.5, 0.356)) / vec2(0.026, 0.008);
      float impactD = length(impactDelta);
      if (impactD < 1.5) {
        float splashBurst = smoothstep(0.42, 0.85, fbm3(vec2(uv.x * 50.0, uTime * 3.2 + pourSurge)));
        float splashGlow = smoothstep(1.3, 0.0, impactD) * (0.14 + splashBurst * 0.34);
        color += vec3(0.95, 0.74, 0.42) * splashGlow;
      }
    }

    // =========================================================================
    // 2. CALM RESTING COFFEE IN SMOKED-GLASS CARAFE (NO DRIP / NO SPLASH)
    //    Subtle ambient warm light sheen only — coffee rests calmly below.
    // =========================================================================
    {
      vec2 bodyRel = (uv - vec2(0.658, 0.792)) / vec2(0.088, 0.044);
      float bodyMask = smoothstep(1.0, 0.35, length(bodyRel));
      if (bodyMask > 0.001) {
        float ambientBreathe = 0.5 + 0.5 * sin(uTime * 0.75 + uv.x * 8.0);
        color += vec3(0.42, 0.24, 0.10) * ambientBreathe * bodyMask * 0.07;
      }
    }

    // =========================================================================
    // 4. UNEVEN, INTERMITTENT CURLING HOT STEAM / SMOKE
    //    Strictly constrained to emerge ONLY from inside the ceramic cup mouth
    //    (x: 0.598..0.714, y: 0.354) with zero leakage to the left or right.
    // =========================================================================
    {
      float rimY = 0.355;
      float rise = rimY - uv.y;
      // Strict bounding box around cup opening & rising column above it
      if (rise > 0.0 && uv.x > 0.55 && uv.x < 0.76) {
        float riseNorm = clamp(rise / 0.355, 0.0, 1.0);

        // Zero lateral shift at cup rim; gentle organic room-air drift ONLY higher up
        float breeze =
          0.55 * sin(uTime * 0.23) +
          0.35 * sin(uTime * 0.53 + 2.1) +
          0.20 * sin(uTime * 1.07 + 4.7);

        float highFactor = pow(riseNorm, 1.85);
        float coneCenter = 0.656
          + breeze * 0.018 * highFactor
          + (fbm3(vec2(riseNorm * 2.0 - uTime * 0.26, uTime * 0.13)) - 0.5) * 0.024 * highFactor;

        // Hard-bounded smoothstep cone: strictly inside cup mouth (halfW=0.048) at rim,
        // widening softly to 0.088 only well above the cup — guaranteed 0.0 outside!
        float coneHalfW = mix(0.048, 0.088, pow(riseNorm, 1.25));
        float distFromCenter = abs(uv.x - coneCenter);
        float horizEnv = smoothstep(coneHalfW, coneHalfW * 0.18, distFromCenter);

        // Emerges smoothly right above the liquid surface inside the rim, fades out cleanly near top
        float vertEnv = smoothstep(0.0, 0.036, rise) * smoothstep(1.0, 0.22, riseNorm);
        float envelope = horizEnv * vertEnv;

        if (envelope > 0.001) {
          // Non-uniform buoyant speed (hotter center rises slightly faster)
          float coreBoost = smoothstep(coneHalfW, 0.0, distFromCenter) * 0.28;
          float tRise = uTime * (0.44 + coreBoost * 0.32);

          // Isotropic curl-warped coordinates -> soft organic swirling plumes (zero vertical streaks)
          vec2 p1 = vec2((uv.x - coneCenter) * 7.2, rise * 6.8);
          vec2 q1 = vec2(
            fbm(p1 * 0.85 + vec2(breeze * 0.3, -tRise * 0.82)),
            fbm(p1 * 0.85 + vec2(4.7 - breeze * 0.25, -tRise * 0.76 + 1.9))
          );
          vec2 r1 = vec2(
            fbm(p1 * 1.05 + 2.8 * q1 + vec2(1.7, -tRise * 1.12)),
            fbm(p1 * 1.05 + 2.8 * q1 + vec2(8.3, -tRise * 0.96))
          );
          float n1 = fbm(p1 * 1.0 + 2.9 * r1 + vec2(0.0, -tRise * 0.58));
          // Soft curling silk ribbons (gentler exponent avoids sharp vertical hairline artifacts)
          float curl1 = pow(clamp(1.0 - abs(n1 * 2.0 - 1.0), 0.0, 1.0), 2.1);

          // Secondary independent wisp at an irrational tempo for uneven natural motion
          vec2 p2 = vec2((uv.x - coneCenter) * 9.0 + 1.1, rise * 8.2);
          vec2 q2 = vec2(
            fbm3(p2 * 0.9 + vec2(-0.5 * breeze, -uTime * 0.59)),
            fbm3(p2 * 0.9 + vec2(6.1, -uTime * 0.53))
          );
          float n2 = fbm(p2 * 1.1 + 2.5 * q2 + vec2(2.3, -uTime * 0.81));
          float curl2 = pow(clamp(1.0 - abs(n2 * 2.0 - 1.0), 0.0, 1.0), 2.4);

          // Intermittent gust/patchiness breakup -> uneven bursts & dark air pockets
          float gust1 = smoothstep(
            0.34,
            0.76,
            fbm3(vec2((uv.x - coneCenter) * 6.0 + breeze * 0.4, rise * 3.4 - uTime * 0.36))
          );
          float gust2 = smoothstep(
            0.38,
            0.78,
            fbm3(vec2((uv.x - coneCenter) * 7.5 - breeze * 0.35, rise * 4.2 - uTime * 0.49 + 9.4))
          );

          // Subtle soft core vapor inside active bursts
          float softVapor = smoothstep(0.36, 0.80, n1) * gust1 * 0.22;

          float steamDensity = (
            curl1 * gust1 * 0.62 +
            curl2 * gust2 * 0.54 +
            softVapor
          ) * envelope;

          // Keep steam behind the solid dark bronze kettle spout
          float spoutS = clamp((uv.x - 0.704) / 0.10, 0.0, 1.0);
          float spoutTop = mix(0.118, 0.210, spoutS * spoutS);
          float spoutBot = mix(0.158, 0.285, spoutS * spoutS);
          float inSpout = smoothstep(0.700, 0.710, uv.x)
            * smoothstep(spoutTop - 0.008, spoutTop + 0.006, uv.y)
            * smoothstep(spoutBot + 0.012, spoutBot - 0.006, uv.y);
          steamDensity *= (1.0 - inSpout * 0.88);

          // Let the crisp amber pour stream stay legible through wisps without carving an outline
          float amberStreamGuard = smoothstep(0.06, 0.16, baseCol.r - baseCol.g)
            * smoothstep(0.138, 0.155, uv.y)
            * smoothstep(0.360, 0.340, uv.y);
          steamDensity *= (1.0 - amberStreamGuard * 0.48);

          // Studio chiaroscuro diagonal warm sunbeam lighting
          float shaftCoord = (uv.x - 0.66) * 0.78 + (uv.y - 0.18) * 0.62;
          float inShaft = exp(-pow(shaftCoord / 0.19, 2.0));

          vec3 litSteam = vec3(0.92, 0.87, 0.80);
          vec3 shadowSteam = vec3(0.56, 0.50, 0.45);
          vec3 steamColor = mix(shadowSteam, litSteam, 0.32 + 0.68 * inShaft);

          float finalSteam = clamp(steamDensity * 0.86, 0.0, 0.72);
          color = color + steamColor * finalSteam * (1.0 - color * 0.50);
        }
      }

      // --- B. Very gentle warm condensation mist inside resting carafe ---
      if (uv.y > 0.625 && uv.y < 0.742 && uv.x > 0.595 && uv.x < 0.72) {
        float cRise = (0.742 - uv.y) / 0.117;
        float cEnv = smoothstep(0.0, 0.3, cRise)
          * smoothstep(1.0, 0.25, cRise)
          * exp(-pow((uv.x - 0.658) / 0.052, 2.0));
        vec2 cp = vec2((uv.x - 0.658) * 14.0, cRise * 4.0 - uTime * 0.32);
        vec2 cq = vec2(fbm3(cp), fbm3(cp + vec2(3.4, 2.1)));
        float cVapor = smoothstep(0.45, 0.84, fbm3(cp * 1.2 + 1.4 * cq)) * cEnv * 0.12;
        color += vec3(0.86, 0.78, 0.66) * cVapor * (1.0 - color * 0.45);
      }
    }

    // =========================================================================
    // 5. SUBTLE DRIFTING WARM SUNBEAM ATMOSPHERE & DUST MOTES
    // =========================================================================
    {
      // Very gentle living warm light shaft breathing
      float shaftCoord = (uv.x - 0.64) * 0.72 + (uv.y - 0.24) * 0.68;
      float beam = exp(-pow(shaftCoord / 0.22, 2.0)) * smoothstep(0.75, 0.05, uv.y);
      float beamBreathe = 0.5 + 0.5 * sin(uTime * 0.55 + uv.y * 3.0);
      color += vec3(0.75, 0.63, 0.49) * beam * beamBreathe * 0.025;
    }

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('SABLE Hero shader compile error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const LiveCoffeeHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('SABLE Hero shader link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Full-screen quad
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTexture = gl.getUniformLocation(program, 'uTexture');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uImageSize = gl.getUniformLocation(program, 'uImageSize');
    const uObjectPos = gl.getUniformLocation(program, 'uObjectPos');

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let rafId = 0;
    let imgW = 1344;
    let imgH = 756;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.floor(parent.clientWidth * dpr));
      const h = Math.max(1, Math.floor(parent.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    resize();

    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.src = assetUrl('images/hero-sable-clean.jpg?v=3');

    image.onload = () => {
      if (disposed) return;
      imgW = image.naturalWidth || 1344;
      imgH = image.naturalHeight || 756;

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

      setWebglReady(true);

      const startTime = performance.now();
      const render = (now: number) => {
        if (disposed) return;
        const elapsed = (now - startTime) * 0.001;

        const cssW = canvas.parentElement?.clientWidth || window.innerWidth;
        const objPosX = cssW < 640 ? 0.72 : 0.5;

        gl.uniform1i(uTexture, 0);
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform2f(uImageSize, imgW, imgH);
        gl.uniform2f(uObjectPos, objPosX, 0.5);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);
    };

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full">
      {/* Instant fallback image visible before WebGL texture uploads (or if WebGL is disabled) */}
      <img
        src={assetUrl('images/hero-sable-clean.jpg?v=3')}
        alt="Slow pour from a blackened-bronze kettle into a matte black ceramic coffee cup with rising hot steam"
        className={`h-full w-full object-cover object-[72%_center] transition-opacity duration-700 sm:object-center ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
