import Image from "next/image";

type ImageItem = {
  src: string;
  alt: string;
};

type SkillCardPropos = {
  images: ImageItem[];
  title: string;
  languages: string[];
};

function formatLanguage(languages: string[]) {
  if (languages.length === 1) return languages[0];
  if (languages.length === 2) return languages.join(" & ");
  return languages.join(", ");
}

export default function SkillInfoCard({
  title,
  languages,
  images,
}: SkillCardPropos) {
  return (
    <>
      <div className="bg-(--color-surface) border border-(--color-border) p-8 text-center transition-transform hover:transform-[translateY(-10px)] hover:border-(--color-accent) relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-[linear-gradient(90deg,var(--color-accent),var(--color-accent-bright))] before:transform-[scaleX(0)] before:origin-left before:transition-transform hover:before:transform-[scaleX(1)]">
        <div className="flex justify-center items-center mb-6 min-h-20">
          {images.map((image, index) => (
            <div className="w-15 h-15 flex items-center justify-center" key={index}>
              <Image
                src={image.src}
                alt={image.alt}
                width={60}
                height={60}
              />
            </div>
          ))}
        </div>
        <h4>{title}</h4>
        <p>{formatLanguage(languages)}</p>
      </div>
    </>
  );
}
