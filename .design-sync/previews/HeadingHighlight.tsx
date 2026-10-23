import { HeadingHighlight } from "../../components/HeadingHighlight";

export function InHeading() {
  return (
    <h2 className="text-h2 font-medium text-ink">
      Precision body composition
      <HeadingHighlight className="font-[700] text-primary">
        for every body
      </HeadingHighlight>
    </h2>
  );
}

export function NoHighlight() {
  return (
    <h2 className="text-h2 font-medium text-ink">
      Precision body composition
      <HeadingHighlight className="font-[700] text-primary">{null}</HeadingHighlight>
    </h2>
  );
}
