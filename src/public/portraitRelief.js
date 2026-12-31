// A shallow, orthographically projected mesh. Coordinates are measured on
// the 540px portrait. At zero rotation each texel maps to its original point.
function portraitMesh() {
  const steps = 64;
  const vertices = [];
  const indices = [];
  for (let row = 0; row <= steps; row++) {
    for (let col = 0; col <= steps; col++) {
      const u = col / steps, v = row / steps;
      const x = u * 540, y = v * 540;
      const mound = (cx, cy, rx, ry) => Math.exp(-(((x-cx)/rx)**2 + ((y-cy)/ry)**2));
      const depth = 75 * mound(276, 248, 104, 157)  // face
        + 38 * mound(255, 132, 119, 79)             // hair
        + 20 * mound(287, 271, 24, 39)              // nose
        + 17 * mound(289, 332, 61, 43)              // chin
        + 30 * mound(279, 487, 162, 88) - 37;      // shoulders
      vertices.push(u, v, depth / 540);
      if (row && col) {
        const i = row * (steps + 1) + col;
        const above = i - steps - 1;
        indices.push(above - 1, above, i, i, i - 1, above - 1);
      }
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

// Use one texture and one indexed draw, without pulling the desktop orbit
// library into the mobile bundle. An unavailable GPU leaves the photo intact.
export function createRelief(photo) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = photo.naturalWidth;
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { depth: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  const buffers = [];
  const texture = gl.createTexture();
  const host = photo.parentElement;
  function dispose() {
    delete host.dataset.depth;
    canvas.remove();
    for (const buffer of buffers) gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
  }
  function shader(type, source) {
    const part = gl.createShader(type);
    gl.shaderSource(part, source);
    gl.compileShader(part);
    gl.attachShader(program, part);
    gl.deleteShader(part);
  }
  function upload(target, data) {
    const buffer = gl.createBuffer();
    buffers.push(buffer);
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
  }
  try {
    shader(gl.VERTEX_SHADER, `
      attribute vec3 point;
      uniform vec2 angle;
      varying vec2 uv;
      void main() {
        uv = point.xy;
        vec2 p = uv - 0.5;
        vec2 c = cos(angle), s = sin(angle);
        float x = c.x * p.x + s.x * point.z;
        float z = c.x * point.z - s.x * p.x;
        float y = c.y * p.y - s.y * z;
        gl_Position = vec4(2.0 * x, -2.0 * y, 0.0, 1.0);
      }`);
    shader(gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D photo;
      varying vec2 uv;
      void main() { gl_FragColor = texture2D(photo, uv); }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      dispose();
      return null;
    }
    gl.useProgram(program);
    const { vertices, indices } = portraitMesh();
    upload(gl.ARRAY_BUFFER, vertices);
    upload(gl.ELEMENT_ARRAY_BUFFER, indices);
    const point = gl.getAttribLocation(program, "point");
    const angle = gl.getUniformLocation(program, "angle");
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 3, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo);
    canvas.addEventListener("webglcontextlost", () => { delete host.dataset.depth; }, { once: true });
    host.append(canvas);
    return {
      draw(yaw, pitch) {
        if (gl.isContextLost() || (!yaw && !pitch)) {
          delete host.dataset.depth;
          canvas.hidden = true;
          return;
        }
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(angle, yaw, pitch);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
        canvas.hidden = false;
        host.dataset.depth = "";
      },
      dispose,
    };
  } catch {
    dispose();
    return null;
  }
}
