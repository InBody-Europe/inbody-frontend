import { OEmbedVideo } from "../../components/OEmbedVideo";

export function FromWatchUrl() {
  return <OEmbedVideo embed="https://www.youtube.com/watch?v=aqz-KE-bpKQ" />;
}

export function FromIframeHtml() {
  return (
    <OEmbedVideo embed='<iframe src="https://player.vimeo.com/video/76979871" title="Video"></iframe>' />
  );
}
