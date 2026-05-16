import { CHEF_PRESETS } from "@core/data/chefs";

interface Props {
  presetId: string;
  size?: number;
}

export function ChefAvatar({ presetId, size = 64 }: Props) {
  const preset = CHEF_PRESETS.find((c) => c.id === presetId) ?? CHEF_PRESETS[0];

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <img
        src={preset.image}
        alt={preset.name}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
  );
}
