// Wireframe studies share a single set of ellipses. Each chapter gets a
// different axis and sweep. The SVG never needs a canvas or an idle loop.
const axes = {
  About: [22, 6, 46],
  "Selected work": [-28, 4, 24],
  Résumé: [14, 7, 42],
  Education: [-20, 9, 40],
  Contact: [34, 3, 27]
};
export function OrbitMark({ chapter }) {
  const [axis, sweep, radius] = axes[chapter] || [0, 5, 35];
  return (
    <svg className="p-orbit-mark" viewBox="0 0 400 216" aria-hidden="true" fill="none" stroke="currentColor">
      <path opacity=".27" strokeDasharray="2 6" d="M0 108H400M200 0V216"/>
      <ellipse cx="200" cy="108" rx="174" ry="76" transform="rotate(-16 200 108)" strokeDasharray="2 5" opacity=".48"/>
      <g transform={`translate(200 108) rotate(${axis})`}>
        {Array.from({length:21},(_,i)=>(
          <ellipse key={i} rx="89" ry={radius} transform={`rotate(${(i-10)*sweep})`}
            opacity={0.24+0.022*i} stroke={i>10?"var(--p-violet)":"currentColor"}/>
        ))}
        <circle r="4" fill="currentColor" />
      </g>
      <path d="M28 130h12m-6-6v12m317-70h12m-6-6v12"/>
    </svg>
  );
}
