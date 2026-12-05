import Image from "next/image";

/**
 * PREVIEW FRAME, a browser window holding a real screenshot.
 *
 * The point of the Work section is that you see the product before you click
 * it, so this draws the chrome (traffic lights and an address bar) around the
 * screenshot itself. If a project has no screenshot, the drawn InkPlate is
 * passed in as `children` instead. No generated artwork, no stock imagery.
 */
export function PreviewFrame({
  shot,
  name,
  url,
  sizes = "(min-width: 1024px) 52vw, 92vw",
  priority = false,
  className = "",
  children,
}: {
  shot?: string;
  name: string;
  url?: string | null;
  sizes?: string;
  priority?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const host = (() => {
    if (!url) return null;
    try {
      return new URL(url).host;
    } catch {
      return null;
    }
  })();

  return (
    <div
      className={`sticker overflow-hidden bg-paper p-0 ${className}`}
      aria-label={shot ? `Screenshot of ${name}` : undefined}
    >
      {/* Window chrome. Decorative only, so it is hidden from screen readers. */}
      <div
        aria-hidden
        className="flex items-center gap-2 border-b-[2.5px] border-ink bg-paper px-3 py-2"
      >
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full border-2 border-ink bg-tang" />
          <span className="size-2.5 rounded-full border-2 border-ink bg-leaf" />
          <span className="size-2.5 rounded-full border-2 border-ink bg-lagoon" />
        </span>
        <span className="ml-1 flex-1 truncate rounded-full border-2 border-ink px-2.5 py-[3px] font-mono text-[0.55rem] font-bold uppercase tracking-[0.08em] muted-soft">
          {host ?? name.toLowerCase()}
        </span>
      </div>

      <div className="relative aspect-[16/10]">
        {shot ? (
          <Image
            src={shot}
            alt={`${name} interface`}
            width={1440}
            height={900}
            sizes={sizes}
            priority={priority}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
