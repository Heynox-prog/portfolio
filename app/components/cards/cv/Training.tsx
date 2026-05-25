import { calculateDuration } from "@/app/utils/cv/date";
import { formatDate } from "@/app/utils/cv/date";

import ArrowUp from "@/public/icons/icon-arrow-up.svg";

import styles from "@/app/components/cards/cv/cv.module.css";

type Training = {
  name: string;
  from: string;
  to?: string;
  experiences: string[];
  description: string;
  labels: string[];
};

export default function Training({
  name,
  from,
  to,
  experiences,
  description,
  labels,
}: Training) {
  const duration = calculateDuration(from, to);
  const formattedFrom = formatDate(from);
  const formattedTo = to ? formatDate(to) : "Présent";

  return (
    <div className={`${styles.cardTraining} group flex flex-col justify-between gap-3 min-h-80 transition-all duration-100 p-5 border border-(--color-border) hover:bg-(--black-bg-opacity) rounded-[10px]`}>
      <div className="flex flex-col gap-2">
        <div className="flex items-end gap-2 mb-4">
          <h2 className="text-2xl max-w-3/4 transition-colors duration-100 group-hover:text-(--label-text) w-fit">
            {name}
          </h2>
          <ArrowUp className="w-5 transition-all duration-100 group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:text-(--label-text)" />
        </div>
        <div className="relative w-full mb-4">
          <span className="block w-2 h-2 bg-(--color-text-muted)"></span>
          <span className="absolute top-1/2 left-0 block w-full h-px bg-(--color-text-muted)"></span>
        </div>
        <div className="title-time">
          <div className="time">
            <span>
              {formattedFrom} - {formattedTo} · {duration}
            </span>
          </div>
        </div>
        <div className="experiences">
          <ul>
            {experiences.map((experience, i) => (
              <li key={i} className="list-disc ml-5">
                {experience}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="w-20 h-0.5 bg-[linear-gradient(90deg,var(--label-border),transparent)]"></div>
      <div className="body">
        <p className="">{description}</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        {labels.map((label, i) => (
          <span
            key={i}
            className="flex items-center rounded-full bg-(--label-bg) px-3 py-1 text-xs font-medium leading-5 text-(--label-text) border border-(--label-border)"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
