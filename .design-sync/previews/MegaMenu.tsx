import { MegaMenu } from "../../components/MegaMenu";
import { navigation } from "../../lib/navigation";

const productsItem = navigation.find((item) => item.label === "Products")!;
const aboutUsItem = navigation.find((item) => item.label === "About Us")!;

export function Open() {
  return (
    <div style={{ position: "relative", minHeight: 420 }}>
      <MegaMenu
        id="mega-products"
        open
        activeLabel="Products"
        columns={productsItem.columns ?? []}
        pathname="/product-overview"
        onNavigate={() => {}}
      />
    </div>
  );
}

export function FourColumns() {
  return (
    <div style={{ position: "relative", minHeight: 420 }}>
      <MegaMenu
        id="mega-about"
        open
        activeLabel="About Us"
        columns={aboutUsItem.columns ?? []}
        pathname="/about-us"
        onNavigate={() => {}}
      />
    </div>
  );
}
