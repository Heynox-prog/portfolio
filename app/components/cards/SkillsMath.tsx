import Image from "next/image";

type SkillMathProps = {
  icon: string;
  title: string;
  text: string[];
};

function formatText(text: string[]) {
    if (text.length === 1) return text[0];
    if (text.length === 2) return text.join(" & ");
    return text.join(", ");
}

export default function SkillMathCard({ icon, title, text }: SkillMathProps) {
  return (
    <>
      <div className="group bg-(--color-surface) border border-(--color-border) p-8 text-center transition-transform hover:transform-[translateY(-10px)] hover:border-(--color-accent) relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-[linear-gradient(90deg,var(--color-accent),var(--color-accent-bright))] before:transform-[scaleX(0)] before:origin-left before:transition-transform hover:before:transform-[scaleX(1)]">
        <div className="w-20 h-20 mx-auto mb-6 bg-[linear-gradient(135deg,var(--color-surface-light),var(--color-bg))] border-2 border-(--color-border) rounded-[50%] flex items-center justify-center text-[2rem] font-light text-(--color-accent-bright) transition-all group-hover:bg-[linear-gradient(135deg,var(--color-accent),var(--color-accent-bright))] group-hover:text-(--color-bg) group-hover:border-(--color-accent-bright) group-hover:transform-[rotate(360deg)] select-none">
          <span>{ icon }</span>
        </div>
        <h4 className="text-[1.2rem] font-semibold text-(--color-text) mb-2">{ title }</h4>
        <p className="text-[0.85rem] text-(--color-text-muted) leading-[1.6]">{ formatText(text) }</p>
      </div>
    </>
  );
}
