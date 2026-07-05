"use client";

export default function GradientPage({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_35%,rgba(188,74,38,0.42),transparent_34%),linear-gradient(135deg,#050505,#16110f_48%,#050505)]" />
      {children}
    </div>
  );
}
