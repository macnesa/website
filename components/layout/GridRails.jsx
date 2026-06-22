export default function GridRails() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <div className="absolute left-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
      <div className="absolute left-[35%] top-0 h-full w-px bg-[#171614]/[0.022]" />
      <div className="absolute left-[66%] top-0 h-full w-px bg-[#171614]/[0.022]" />
      <div className="absolute right-[7%] top-0 h-full w-px bg-[#171614]/[0.035]" />
    </div>
  );
}
