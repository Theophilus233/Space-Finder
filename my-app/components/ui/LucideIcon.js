import React from "react";
import * as LucideIcons from 'lucide-react-native';

function toPascalCase(name) {
  return name
    .replace(/[-_]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

export default function Icon({ name, size = 24, color = "currentColor", strokeWidth = 2, className = "", ...rest }) {
  if (!name) return null;

  const pascalName = toPascalCase(name);
  const LucideIcon = LucideIcons[pascalName];

  if (!LucideIcon) {
    console.warn(`Icon "${name}" (resolved as "${pascalName}") was not found in lucide-react.`);
    return null;
  }

  return (
    <LucideIcon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={className}
      {...rest}
    />
  );
}