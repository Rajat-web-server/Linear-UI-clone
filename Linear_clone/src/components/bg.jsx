export const BG = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#101010]">
      {/* Glow */}
      <div className="absolute top-0 right-0 h-20 w-20 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-10 right-189 h-96 w-96 rounded-full bg-blue-500/10 blur-2xl" />

      {/* Grid */}
      <div
        className="
          absolute
          inset-0
          bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
          bg-[size:10px_10px]
        "
      />

      {/* Content */}
      <div className="relative z-10">{/* Your components */}</div>
    </div>
  );
};
