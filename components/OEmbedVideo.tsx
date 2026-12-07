import { normalizeOEmbed } from "@/lib/oembed-video";

type OEmbedVideoProps = {
  embed: string;
  className?: string;
};

export function OEmbedVideo({ embed, className }: OEmbedVideoProps) {
  const markup = normalizeOEmbed(embed);
  if (!markup) return null;

  return (
    <div
      className={`oembed-video relative aspect-video w-full overflow-hidden rounded-[20px] bg-black/5 ${className ?? ""}`}
    >
      <div
        className="absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0 [&>video]:h-full [&>video]:w-full [&>video]:object-contain"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </div>
  );
}
