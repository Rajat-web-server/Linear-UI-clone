export const Box = () => {
  return (
    <div className="relative h-screen w-screen flex overflow-hidden justify-center items-center gap-20">
      <div
        className="w-20 h-20 bg-amber-300 
          transition-all duration-300 ease-in-out 
          hover:bg-blue-400 hover:scale-50 hover:rotate-90 hover:w-30"
      />
      <div
        className="w-20 h-20 bg-amber-300 
          transition-all duration-300 ease-in-out 
          hover:bg-blue-400 hover:scale-70 hover:rotate-90 hover:w-30"
      />
       <div
        className="w-20 h-20 bg-amber-300 
          transition-all duration-300 ease-in-out 
          hover:bg-blue-400 hover:scale-100 hover:rotate-90 hover:w-30"
      />
       <div
        className="w-20 h-20 bg-amber-300 
          transition-all duration-300 ease-in-out 
          hover:bg-blue-400 hover:scale-125 hover:rotate-90 hover:w-30 "
      />
    </div>
  );
};
