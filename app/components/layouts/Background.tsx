export default function Background() {
  return (
    <>
      <div className="fixed top-[10%] left-[5%] z-[-1] select-none text-[120px] opacity-[0.25] max-md:top-5 max-md:left-1 max-md:opacity-[0.15]">
        ∫
      </div>
      <div className="fixed top-[70%] left-[10%] z-[-1] select-none text-[100px] opacity-[0.25] max-md:bottom-0 max-md:left-2 max-md:opacity-[0.15]">
        ∑
      </div>
      <div className="fixed top-[45%] right-[5%] z-[-1] select-none text-[190px] opacity-[0.25] max-md:top-5 max-md:right-1 max-md:opacity-[0.15]">
        ∂
      </div>
    </>
  );
}
