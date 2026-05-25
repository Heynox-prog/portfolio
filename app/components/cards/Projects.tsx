type ProjectsProps = {
  image: string;
  title: string;
  tags: string[];
  description: string;
};

export default function ProjectCard({
  image,
  title,
  tags,
  description,
}: ProjectsProps) {
  return (
    <>
      <div className="grid grid-cols-[1fr_2fr] gap-12 bg-(--color-surface) border border-(--color-border) overflow-hidden transition-[border] hover:border-(--color-accent) max-lg:grid-cols-[1fr_1fr] max-md:grid-cols-1">
        <div className="relative bg-(--color-surface-light) flex items-center justify-center text-(--color-text-muted) text-[0.85rem] min-h-75 overflow-hidden before:content-[''] before:absolute before:-top-full before:-left-full before:w-[200%] before:h-[200%] before:bg-[linear-gradient(45deg,transparent_30%,rgba(95,179,217,0.05)_50%,transparent_70%)] before:animate-[shimmer_6s_linear_infinite]">
          { image }
        </div>
        <div className="p-10">
          <h3 className="text-[2rem] font-semibold mb-2">
            { title }
          </h3>
          <div className="flex flex-wrap gap-[0.8rem] mt-4 mb-6">
            {tags.map((tag, index) => (
              <span
                className="text-[0.8rem] py-[0.4rem] px-4 bg-(--color-surface-light) border border-(--color-border) text-(--color-accent)"
                key={index}
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-(--color-text-muted) leading-[1.6]">
            { description }
          </p>
        </div>
      </div>
    </>
  );
}
