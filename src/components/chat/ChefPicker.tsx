import { CHEF_PRESETS, type ChefPreset } from "@core/data/chefs";

interface Props {
  selectedId: string;
  onSelect: (preset: ChefPreset) => void;
}

export function ChefPicker({ selectedId, onSelect }: Props) {
  return (
    <div className="chef-grid">
      {CHEF_PRESETS.map((preset) => (
        <button
          key={preset.id}
          type="button"
          className={`chef-card${selectedId === preset.id ? " selected" : ""}`}
          onClick={() => onSelect(preset)}
          aria-label={`Выбрать шефа ${preset.name}`}
          aria-pressed={selectedId === preset.id}
        >
          <div className="chef-card-img">
            <img src={preset.image} alt={preset.name} />
          </div>
          <span className="chef-card-name">{preset.name}</span>
          <span className="chef-card-desc">{preset.description}</span>
        </button>
      ))}
    </div>
  );
}
