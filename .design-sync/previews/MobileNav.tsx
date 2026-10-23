import { MobileNav } from "../../components/MobileNav";
import { navigation } from "../../lib/navigation";

export function Default() {
  return (
    <div className="max-w-sm">
      <MobileNav items={navigation} pathname="/product-overview" onNavigate={() => {}} />
    </div>
  );
}
