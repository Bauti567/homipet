import logo from "@/assets/homipet-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="HOMIPET — Home, Pets, Living"
      className={cn("h-14 w-auto rounded-md object-cover", className)}
    />
  );
}
