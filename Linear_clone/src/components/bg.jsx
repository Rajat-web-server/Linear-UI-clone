import { Box } from "./box";
export const BG = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0a0a0a]">
      {/* Light Ray */}
      <div
        className="
          absolute
          left-1/2
          top-30
          h-[500px]
          w-[100px]
          -translate-x-1/2
          -translate-y-1/2
          rotate-[-140deg]
          rounded-full
          bg-white/20
          blur-3xl
        "
      />

      {/* Optional grain */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4px_4px]" />
      <Box/>
    
      {/* Content */}
      {/* <div className="relative z-10"><p className=" relative text-7xl text-center top-80 text-white font-extrabold font-serif">let' go</p></div> */}
    </div>
  );
};
