const plateConfig = {
  alraimi: {
    label: "Production / Inquiry",
    note: "Service → Process → Qualification",
    surface: "bg-[#d2bea0] text-[#171614]",
    border: "border-[#171614]/20",
  },
  serenity: {
    label: "Vessel / Destination",
    note: "Atmosphere → Detail → Inquiry",
    surface: "bg-[#9aaead] text-[#14211f]",
    border: "border-[#14211f]/20",
  },
  boson: {
    label: "Identity / Motion",
    note: "Ambiguity → System",
    surface: "bg-[#15161b] text-[#eee7da]",
    border: "border-[#eee7da]/15",
  },
  zodiar: {
    label: "Product / Collection",
    note: "Discovery → Selection → Purchase",
    surface: "bg-[#c66b39] text-[#fff3df]",
    border: "border-[#fff3df]/20",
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
      className={`relative aspect-[16/10] overflow-hidden border ${config.border} ${config.surface}`}
    >
      <div className="absolute inset-x-0 top-[18%] border-t border-current opacity-20" />
      <div className="absolute inset-x-0 bottom-[18%] border-t border-current opacity-20" />
      <div className="absolute bottom-0 left-[28%] top-0 border-l border-current opacity-20" />
      <div className="absolute bottom-0 right-[18%] top-0 border-l border-current opacity-20" />

      {project.plateVariant === "alraimi" && (
        <>
          <div className="absolute left-[28%] right-[18%] top-[42%] border-t border-current opacity-40" />
          <div className="absolute left-[28%] top-[42%] h-[25%] border-l border-current opacity-40" />
          <div className="absolute left-[52%] top-[42%] h-[25%] border-l border-current opacity-40" />
          <div className="absolute right-[18%] top-[42%] h-[25%] border-l border-current opacity-40" />
          <p className="absolute left-[31%] top-[48%] text-[10px] font-bold uppercase tracking-[0.16em] opacity-70">
            Service
          </p>
          <p className="absolute left-[55%] top-[48%] text-[10px] font-bold uppercase tracking-[0.16em] opacity-70">
            Process
          </p>
        </>
      )}

      {project.plateVariant === "serenity" && (
        <>
          <div className="absolute -left-[8%] right-[10%] top-[48%] h-[34%] rounded-[50%] border-t border-current opacity-35" />
          <div className="absolute -right-[8%] left-[12%] top-[57%] h-[28%] rounded-[50%] border-t border-current opacity-30" />
          <div className="absolute right-[24%] top-[27%] h-[16%] w-[16%] rounded-full border border-current opacity-35" />
        </>
      )}

      {project.plateVariant === "boson" && (
        <>
          <div className="absolute left-[43%] top-[19%] aspect-square w-[38%] rounded-full border border-[#b66b43]/45" />
          <div className="absolute left-[50%] top-[28%] aspect-square w-[24%] rounded-full border border-[#eee7da]/20" />
          <div className="absolute left-[60%] top-[42%] h-[7%] w-[7%] rounded-full border border-[#b66b43]/60 bg-[#b66b43]/25" />
          <div className="absolute left-[28%] right-[18%] top-1/2 -rotate-[18deg] border-t border-[#eee7da]/20" />
        </>
      )}

      {project.plateVariant === "zodiar" && (
        <>
          <div className="absolute left-[38%] top-[29%] h-[45%] w-[22%] border border-current opacity-35" />
          <div className="absolute left-[60%] top-[38%] h-[36%] w-[14%] border border-current opacity-25" />
          <div className="absolute left-[28%] right-[18%] top-[62%] border-t border-current opacity-40" />
          <p className="absolute left-[41%] top-[38%] text-[10px] font-bold uppercase tracking-[0.16em] opacity-75">
            Edition
          </p>
        </>
      )}

      <p className="absolute left-4 top-4 text-[10px] font-bold uppercase tracking-[0.18em] opacity-70 sm:left-5 sm:top-5">
        {config.label}
      </p>

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-5 sm:left-5 sm:right-5">
        <p className="max-w-[72%] text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.16em]">
          {config.note}
        </p>
        <p className="text-sm font-semibold tabular-nums opacity-70">
          {project.number}
        </p>
      </div>
    </div>
  );
}
