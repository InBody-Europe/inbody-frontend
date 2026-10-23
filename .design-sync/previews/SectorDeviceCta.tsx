import { SectorDeviceCta } from "../../components/sector/SectorDeviceCta";

const products = [
  {
    id: "1",
    title: "InBody 770",
    image: { src: "/sample-product-770.png", alt: "InBody 770 analyzer", width: 400, height: 600 },
  },
  {
    id: "2",
    title: "InBody BPBIO 750",
    image: { src: "/sample-product-bpbio750.png", alt: "InBody BPBIO 750 analyzer", width: 400, height: 600 },
  },
];

export function Default() {
  return (
    <SectorDeviceCta
      slug="medical"
      headingLineStart="Find the right"
      headingHighlight="device"
      headingLineEnd="for your clinic"
      cta={{ title: "View all devices", url: "/product-overview" }}
      products={products}
      background={{ src: "/sample-sector-device-bg.jpg", alt: "" }}
    />
  );
}
