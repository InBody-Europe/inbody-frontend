import { Reveal } from "../../components/Reveal";

export function Default() {
  return (
    <Reveal>
      <div className="max-w-sm rounded-[8px] bg-white p-6 shadow-navbar">
        <h3 className="text-h4 font-medium text-ink">Scroll-triggered reveal</h3>
        <p className="mt-2 text-body text-ink">
          Fades and slides this content into place once it enters the viewport.
        </p>
      </div>
    </Reveal>
  );
}

export function FromRight() {
  return (
    <Reveal from="right">
      <div className="max-w-sm rounded-[8px] bg-white p-6 shadow-navbar">
        <h3 className="text-h4 font-medium text-ink">Entering from the right</h3>
      </div>
    </Reveal>
  );
}

export function Delayed() {
  return (
    <Reveal delay={240}>
      <div className="max-w-sm rounded-[8px] bg-white p-6 shadow-navbar">
        <h3 className="text-h4 font-medium text-ink">240ms delay</h3>
      </div>
    </Reveal>
  );
}
