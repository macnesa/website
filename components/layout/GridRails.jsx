export default function GridRails() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden sm:block"
    >
      <div
        data-rail-line=""
        className="absolute left-[7%] top-0 h-full w-px origin-top bg-[#171614]/[0.07]"
      />
      <div
        data-rail-line=""
        className="absolute right-[7%] top-0 h-full w-px origin-top bg-[#171614]/[0.07]"
      />
    </div>
  );
}
