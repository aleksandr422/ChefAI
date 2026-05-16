import { useState } from "react";
import type { ChefSelection } from "@core/types";
import { CHEF_PRESETS, type ChefPreset } from "@core/data/chefs";
import { ChefAvatar } from "./ChefAvatar";
import { ChefPicker } from "./ChefPicker";

interface Props {
  currentChef: ChefSelection;
  onSave: (chef: ChefSelection) => void;
  onCancel: () => void;
  onClearChat: () => void;
}

export function ChefSettings({ currentChef, onSave, onCancel, onClearChat }: Props) {
  const [selectedId, setSelectedId] = useState(currentChef.presetId);
  const [name, setName] = useState(currentChef.name);
  const [showPicker, setShowPicker] = useState(false);

  const handlePickerSelect = (preset: ChefPreset) => {
    setSelectedId(preset.id);
    setName(preset.name);
    setShowPicker(false);
  };

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave({ presetId: selectedId, name: trimmed });
  };

  const currentPreset = CHEF_PRESETS.find((p) => p.id === selectedId) ?? CHEF_PRESETS[0];

  return (
    <div
      className="chef-settings-overlay"
      onClick={onCancel}
      role="dialog"
      aria-label="Настройки шефа"
    >
      <div className="chef-settings-panel" onClick={(e) => e.stopPropagation()}>
        {showPicker ? (
          <>
            <h3 className="settings-title">Выбери шефа</h3>
            <ChefPicker selectedId={selectedId} onSelect={handlePickerSelect} />
            <button
              className="btn secondary"
              type="button"
              style={{ width: "100%", marginTop: 8 }}
              onClick={() => setShowPicker(false)}
            >
              ← Назад
            </button>
          </>
        ) : (
          <>
            <h3 className="settings-title">Настройки шефа</h3>

            <div className="settings-chef-preview">
              <ChefAvatar presetId={selectedId} size={100} />
              <span className="settings-chef-preset-name">{currentPreset.name}</span>
            </div>

            <button
              className="change-chef-btn"
              type="button"
              onClick={() => setShowPicker(true)}
            >
              Сменить шефа
            </button>

            <div className="avatar-section">
              <div className="avatar-section-divider" />
              <label className="settings-label" htmlFor="chef-name-field">
                Имя
              </label>
              <input
                id="chef-name-field"
                className="chef-name-input"
                type="text"
                value={name}
                maxLength={20}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleSave(); }}
                autoFocus
                aria-label="Имя шефа"
              />
            </div>

            <div className="settings-actions">
              <button className="btn secondary" type="button" onClick={onCancel}>
                Отмена
              </button>
              <button
                className="btn primary"
                type="button"
                disabled={name.trim().length === 0}
                onClick={handleSave}
              >
                Сохранить
              </button>
            </div>

            <button className="settings-clear" type="button" onClick={onClearChat}>
              🗑 Сбросить чат
            </button>
          </>
        )}
      </div>
    </div>
  );
}
