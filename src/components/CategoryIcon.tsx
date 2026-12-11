"use client";

import {
  Building2,
  Cog,
  Disc,
  Droplets,
  Package,
  Settings,
  ShieldCheck,
  Truck,
  Wheat,
  Wrench,
  Zap,
} from "lucide-react";

export default function CategoryIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Disc":
      return <Disc className={className} />;
    case "Cog":
      return <Cog className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "Settings":
      return <Settings className={className} />;
    case "Truck":
      return <Truck className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Wheat":
      return <Wheat className={className} />;
    case "Building2":
      return <Building2 className={className} />;
    default:
      return <Package className={className} />;
  }
}
