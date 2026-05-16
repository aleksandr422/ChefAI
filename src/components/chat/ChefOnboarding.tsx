import { useState } from "react";
import { CHEF_PRESETS, type ChefPreset } from "@core/data/chefs";
import { ChefPicker } from "./ChefPicker";

interface Props {
  onDone: (name: string, presetId: string) => void;
}

export function ChefOnboarding({ onDone }: Props) {
  const [selectedPreset, setSelectedPreset] = useState<ChefPreset>(CHEF_PRESETS[0]);
  const [name, setName] = useState(CHEF_PRESETS[0].name);

  const handleSelect = (preset: ChefPreset) => {
    setSelectedPreset(preset);
    setName(preset.name);
  };

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onDone(trimmed, selectedPreset.id);
  };

  return (
    <div className="chef-onboarding">
      <h2 className="onboarding-title">Выбери своего шефа</h2>
      <p className="onboarding-caption">С кем готовим?</p>

      <ChefPicker selectedId={selectedPreset.id} onSelect={handleSelect} />

      <div className="avatar-section">
        <div className="avatar-section-divider" />
        <span className="avatar-section-label">Как назвать?</span>
        <input
          className="chef-name-input"
          type="text"
          placeholder="Можно оставить или поменять…"
          value={name}
          maxLength={20}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
          aria-label="Имя шефа"
          autoFocus
        />
        <p className="onboarding-hint">Можно поменять позже в настройках чата</p>
      </div>

      <button
        className="cta"
        type="button"
        disabled={name.trim().length === 0}
        onClick={submit}
      >
        Готово →
      </button>
    </div>
  );
}
