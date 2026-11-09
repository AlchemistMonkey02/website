import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
  light?: boolean;
}

export const SectionHeading = ({
  subtitle,
  title,
  description,
  centered = false,
  className,
  light = false,
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center mx-auto" : "items-start",
        className
      )}
    >
      <div className="flex items-center gap-2.5">
        <div className="h-1.5 w-6 rounded-full bg-primary" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary font-heading">
          {subtitle}
        </span>
      </div>
      <h2 className={cn(
        "text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight font-heading",
        light ? "text-white" : "text-secondary"
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "max-w-2xl text-base md:text-lg leading-relaxed mt-1 font-body",
          light ? "text-slate-300" : "text-slate-600"
        )}>
          {description}
        </p>
      )}
    </div>
  );
};
