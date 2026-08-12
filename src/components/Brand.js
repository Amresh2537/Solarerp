export default function Brand({ light = false }) {
  return (
    <a href="#" className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-[#082354]"}`}>
      Infotech<span className="text-blue-500">Brains</span>
      <span className={`mt-0.5 block text-[7px] font-medium tracking-normal ${light ? "text-blue-100" : "text-slate-400"}`}>
        Smart Solutions. Better Business.
      </span>
    </a>
  );
}
