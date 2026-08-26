import type { ReactNode } from "react";

function Letter({
  className,
  width,
  height,
  children,
}: {
  className?: string;
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

function LetterI({ className }: { className?: string }) {
  return (
    <Letter className={className} width={74} height={411}>
      <path d="M73.6639 0H0V411.006H73.6639V0Z" fill="white" fillOpacity="0.5" />
    </Letter>
  );
}

function LetterN({ className }: { className?: string }) {
  return (
    <Letter className={className} width={299} height={255}>
      <path
        d="M195.073 0H130.807C111.178 0 91.322 3.12314 73.7397 10.3844V0H0V255.005H73.5881V104.235C73.5881 86.6672 87.457 72.3788 104.509 72.3788H193.557C210.609 72.3788 224.478 86.5891 224.478 104.235V255.005H298.142V99.8625C298.142 41.2255 251.988 0 194.997 0H195.073Z"
        fill="white"
        fillOpacity="0.5"
      />
    </Letter>
  );
}

function LetterB({ className }: { className?: string }) {
  return (
    <Letter className={className} width={297} height={411}>
      <path
        d="M296.778 274.134C296.55 269.683 295.641 261.407 293.216 251.491C288.441 232.518 277.68 207.611 253.125 192.698C251.912 191.995 250.624 191.214 249.336 190.512C249.336 190.512 264.569 180.361 274.269 156.391C278.665 145.304 281.999 130.704 281.999 113.292V106.187C281.999 105.016 281.999 103.844 281.848 102.673C279.953 44.8952 234.633 0 178.855 0H0V411.006H193.86C250.776 411.006 296.929 365.095 296.929 308.566C296.929 299.587 296.853 275.695 296.778 274.212V274.134ZM73.5881 72.2227H165.82C165.82 72.2227 166.35 72.2227 166.577 72.0665V72.2227C189.01 72.2227 207.199 90.9615 207.199 114.073C207.199 137.184 189.162 155.767 166.881 155.923H73.5123V72.2227H73.5881ZM222.432 285.611C222.432 314.813 199.469 338.549 171.049 338.549H73.5123V228.692H171.049C199.393 228.692 222.432 252.35 222.432 281.629V285.611Z"
        fill="white"
        fillOpacity="0.5"
      />
    </Letter>
  );
}

function LetterO({ className }: { className?: string }) {
  return (
    <Letter className={className} width={302} height={255}>
      <path
        d="M198.483 0H103.069C46.1536 0 0 47.5499 0 106.187V148.818C0 207.455 46.1536 255.005 103.069 255.005H198.483C255.399 255.005 301.552 207.455 301.552 148.818V106.187C301.552 47.5499 255.399 0 198.483 0ZM227.812 147.256C227.812 166.776 212.428 182.626 193.481 182.626H108.071C89.1243 182.626 73.7397 166.776 73.7397 147.256V107.826C73.7397 88.3069 89.1243 72.4569 108.071 72.4569H193.481C212.428 72.4569 227.812 88.3069 227.812 107.826V147.256Z"
        fill="white"
        fillOpacity="0.5"
      />
    </Letter>
  );
}

function LetterD({ className }: { className?: string }) {
  return (
    <Letter className={className} width={297} height={411}>
      <path
        d="M223.114 0V160.451C213.792 157.563 203.94 156.001 193.709 156.001H103.069C46.1537 156.001 0 203.551 0 262.188V304.819C0 363.456 46.1537 411.006 103.069 411.006H193.709C203.94 411.006 213.792 409.444 223.114 406.555V411.006H296.778V0H223.114ZM223.114 303.257C223.114 322.777 207.729 338.627 188.707 338.627H108.071C89.1243 338.627 73.7397 322.777 73.7397 303.257V263.827C73.7397 244.308 89.1243 228.458 108.071 228.458H188.707C207.653 228.458 223.114 244.308 223.114 263.827V303.257Z"
        fill="white"
        fillOpacity="0.5"
      />
    </Letter>
  );
}

function LetterY({ className }: { className?: string }) {
  return (
    <Letter className={className} width={338} height={343}>
      <path
        d="M253.049 0C224.857 51.9222 196.664 103.844 168.548 155.845C140.507 103.923 112.466 52.0003 84.4255 0H0C42.2885 78.2347 84.577 156.547 126.866 234.782C115.498 256.956 96.9302 272.494 70.102 272.494H48.3513V342.999H85.2591C107.616 342.999 128.23 335.582 145.13 323.167C146.797 321.918 148.465 320.669 150.132 319.341C150.435 319.107 150.814 318.795 151.117 318.56C177.718 296.23 197.346 259.221 197.346 259.221C244.182 172.866 291.018 86.433 337.778 0.0780803H253.125L253.049 0Z"
        fill="white"
        fillOpacity="0.5"
      />
    </Letter>
  );
}

function MarkLetters({ stacked }: { stacked?: boolean }) {
  const offset = stacked ? undefined : "mt-[156px]";

  return (
    <>
      <LetterI />
      <LetterN className={offset} />
      <LetterB />
      <LetterO className={offset} />
      <LetterD />
      <LetterY className={offset} />
    </>
  );
}

export function FooterMark() {
  return (
    <div className="h-full w-full" aria-hidden>
      <div className="flex h-full items-center justify-center overflow-hidden md:hidden">
        <div className="flex origin-center scale-[0.42] flex-col items-center gap-10 sm:scale-[0.5]">
          <MarkLetters stacked />
        </div>
      </div>
      <div className="hidden h-full items-center justify-center overflow-hidden md:flex">
        <div className="flex origin-center scale-[0.52] items-start gap-14 lg:scale-[0.78] xl:scale-100">
          <MarkLetters />
        </div>
      </div>
    </div>
  );
}
