import { memo } from "react";

const PageHeading = memo(function PageHeading({
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        {eyebrow && (
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-600">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.04em] text-slate-950 sm:text-[30px]">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
});

export default PageHeading;
