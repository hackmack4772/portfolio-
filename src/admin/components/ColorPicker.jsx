export default function ColorPicker({ color, onChange }) {
  const value = typeof color === 'string' ? color : '';
  const hex = /^#[0-9a-f]{6}$/i.test(value) ? value : '#000000';
  return <div className="flex items-center gap-2">
    <input aria-label="Select colour" type="color" value={hex} onChange={e => onChange(e.target.value)} className="w-11 h-11"/>
    <input aria-label="CSS colour value" type="text" value={value} onChange={e => onChange(e.target.value)}
      className="min-w-0 flex-1 min-h-11 px-3 bg-bg-sub text-text-base rounded-lg border border-border-base" />
  </div>;
}
