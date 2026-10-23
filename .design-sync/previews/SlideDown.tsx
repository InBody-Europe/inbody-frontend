import { SlideDown } from "../../components/SlideDown";

export function Open() {
  return (
    <div className="max-w-sm rounded-[4px] border border-dashed border-[#c7c7c9]">
      <SlideDown open>
        <div className="p-4">
          <p className="text-body text-ink">Expanded panel content, fully visible.</p>
        </div>
      </SlideDown>
    </div>
  );
}

export function Closed() {
  return (
    <div className="max-w-sm rounded-[4px] border border-dashed border-[#c7c7c9] p-3 text-body text-ink">
      Collapsed (height 0) &mdash; the real component renders at zero height when closed:
      <SlideDown open={false} className="mt-2 bg-[#f7f7f8]">
        <div className="p-4">
          <p className="text-body text-ink">Collapsed panel content.</p>
        </div>
      </SlideDown>
    </div>
  );
}
