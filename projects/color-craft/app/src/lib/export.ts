import type { Color } from "@/types/palette";
import type { ExportOptions, ExportResult } from "@/types/export";

function sanitizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function colorVarName(color: Color, index: number, prefix: string): string {
  const name = color.name
    ? sanitizeName(color.name)
    : `color-${index + 1}`;
  return prefix ? `${prefix}-${name}` : name;
}

export function exportCSS(colors: Color[], prefix: string = ""): string {
  const lines = colors.map((c, i) => {
    const name = colorVarName(c, i, prefix);
    return `  --${name}: ${c.hex};`;
  });
  return `:root {\n${lines.join("\n")}\n}`;
}

export function exportTailwind(colors: Color[], prefix: string = ""): string {
  const obj: Record<string, string> = {};
  colors.forEach((c, i) => {
    const name = colorVarName(c, i, prefix);
    obj[name] = c.hex;
  });

  const entries = Object.entries(obj)
    .map(([k, v]) => `    "${k}": "${v}",`)
    .join("\n");

  return `// tailwind.config.ts\n{\n  theme: {\n    extend: {\n      colors: {\n${entries}\n      },\n    },\n  },\n}`;
}

export function exportSCSS(colors: Color[], prefix: string = ""): string {
  return colors
    .map((c, i) => {
      const name = colorVarName(c, i, prefix);
      return `$${name}: ${c.hex};`;
    })
    .join("\n");
}

export function exportJSON(colors: Color[]): string {
  const obj = colors.map((c) => ({
    name: c.name,
    hex: c.hex,
  }));
  return JSON.stringify(obj, null, 2);
}

export function exportPalette(
  colors: Color[],
  options: ExportOptions
): ExportResult {
  const prefix = options.prefix ?? "";

  switch (options.format) {
    case "css":
      return {
        content: exportCSS(colors, prefix),
        filename: "palette.css",
        mimeType: "text/css",
      };
    case "tailwind":
      return {
        content: exportTailwind(colors, prefix),
        filename: "tailwind-colors.ts",
        mimeType: "text/typescript",
      };
    case "scss":
      return {
        content: exportSCSS(colors, prefix),
        filename: "palette.scss",
        mimeType: "text/x-scss",
      };
    case "json":
      return {
        content: exportJSON(colors),
        filename: "palette.json",
        mimeType: "application/json",
      };
  }
}
