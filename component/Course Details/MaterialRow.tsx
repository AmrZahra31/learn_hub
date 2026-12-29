import { ReactNode } from "react";


  
  export default function MaterialRow({
    icon,
    label,
    value,
  }: {
    icon: ReactNode;
    label: string;
    value: string;
  }) {
    return (
      <div className="flex justify-between py-2">
        <div className="flex gap-1">
          {icon}
          <span>{label}:</span>
        </div>
        <span>{value}</span>
      </div>
    );
  }