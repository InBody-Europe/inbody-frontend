import { Hero } from "../../components/Hero";

// Hero types its rotating word out character-by-character; a static
// screenshot otherwise catches it mid-type. Force prefers-reduced-motion so
// the component (which already supports it) renders the settled word.
if (typeof window !== "undefined" && window.matchMedia) {
  const realMatchMedia = window.matchMedia.bind(window);
  window.matchMedia = (query: string) => {
    if (!query.includes("prefers-reduced-motion")) return realMatchMedia(query);
    return {
      matches: true,
      media: query,
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return false;
      },
    } as MediaQueryList;
  };
}

// 1x1 light-gray PNG, stretched via width/height — avoids any network
// dependency for the preview (real hero images come from the WordPress CMS).
const placeholderImage =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGO4ees2AAUeAo98V7H9AAAAAElFTkSuQmCC";

export function Default() {
  return (
    <div style={{ position: "relative", minHeight: 480 }}>
      <Hero
        headingIntro="Precision body composition analysis for"
        rotatingWords={["clinics", "fitness studios", "research teams"]}
        cta={{ url: "/product-overview", title: "Explore devices", target: undefined }}
        image={{ src: placeholderImage, alt: "InBody device", width: 640, height: 760 }}
      />
    </div>
  );
}

export function NoImage() {
  return (
    <div style={{ position: "relative", minHeight: 320 }}>
      <Hero
        headingIntro="Precision body composition analysis for"
        rotatingWords={["clinics"]}
        cta={{ url: "/product-overview", title: "Explore devices", target: undefined }}
        image={null}
      />
    </div>
  );
}
