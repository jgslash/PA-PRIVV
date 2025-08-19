import { useMemo, useState } from 'react';
import { selectedColor } from '@/shared.js';
import soundManager from '../../utils/sound.js';

function PaletteBtn({ id, index, color, isSelected, onSelect }) {
  const [r, g, b] = color;
  const handleClick = () => {
    selectedColor.value = color;
    onSelect?.(index);
    soundManager.play('colorSelect');
  };
  return (
    <div
      className={`plt-colors${isSelected ? ' selected' : ''}`}
      id={id}
      role="button"
      title={`Select color rgb(${r}, ${g}, ${b})`}
      onClick={handleClick}
      style={{ backgroundColor: `rgb(${color})`, cursor: 'pointer' }}
    />
  );
}

export default function ColorPicker({ colors, colorsPerRow = 4 }) {
  const initialIdx = useMemo(() => {
    const [sr, sg, sb] = selectedColor.value || [];
    const idx = colors.findIndex(([r, g, b]) => r === sr && g === sg && b === sb);
    return Math.max(0, idx);
  }, [colors]);

  const [selectedIdx, setSelectedIdx] = useState(initialIdx);

  const rows = [];
  for (let i = 0; i < colors.length; i += colorsPerRow) {
    const row = [];
    for (let j = 0; j < colorsPerRow && i + j < colors.length; j++) {
      const idx = i + j;
      row.push(
        <PaletteBtn
          key={idx}
          id={idx}
          index={idx}
          color={colors[idx]}
          isSelected={selectedIdx === idx}
          onSelect={setSelectedIdx}
        />
      );
    }
    rows.push(
      <div className="plt-row" key={i}>
        {row}
      </div>
    );
  }

  return <>{rows}</>;
}
