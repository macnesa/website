const plateConfig = {
  alraimi: {
    surface: "bg-[#d2bea0] text-[#171614]",
  },
  serenity: {
    surface: "bg-[#9aaead] text-[#14211f]",
  },
  boson: {
    surface: "bg-[#15161b] text-[#eee7da]",
  },
  zodiar: {
    surface: "bg-[#c66b39] text-[#fff3df]",
  },
  issa: {
    surface: "bg-[#17394a] text-[#eef6ef]",
  },
};

export default function ProjectPlate({ project }) {
  const config = plateConfig[project.plateVariant];

  if (!config) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[4/3] overflow-hidden ${config.surface}`}
    >
      <img
        src={project.imageUrl}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
