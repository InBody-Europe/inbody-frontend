import { FooterMark } from "../../components/FooterMark";

export function Default() {
  return (
    <div
      className="footer-shell relative h-[360px] w-full overflow-hidden"
      style={{ background: "linear-gradient(86deg, #ececed 1.95%, #fbfbfb 48.14%, #ececed 94.85%)" }}
    >
      <FooterMark />
    </div>
  );
}
