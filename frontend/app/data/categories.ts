import {
  ArrowLeftRight,
  Braces,
  Calculator,
  FileText,
  Image,
  Palette,
  Type,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

export type CategoryHue =
  | "dev"
  | "pdf"
  | "image"
  | "text"
  | "convert"
  | "design"
  | "generate"
  | "calc";

export type Category = {
  slug: string;
  name: string;
  /** Short label for compact navigation. */
  shortName: string;
  description: string;
  icon: LucideIcon;
  /** Three-letter mono code shown as a compact label. */
  code: string;
  /** Tint for the category icon tile. */
  hue: CategoryHue;
};

/** Category registry. Order here is display order: everyday jobs first. */
export const categories: Category[] = [
  {
    slug: "pdf-tools",
    name: "PDF Tools",
    shortName: "PDF",
    description: "Compress, merge, split and organise PDFs, convert to and from Word and images, and add or remove passwords.",
    icon: FileText,
    code: "PDF",
    hue: "pdf",
  },
  {
    slug: "image-tools",
    name: "Image Tools",
    shortName: "Image",
    description: "Resize, crop, compress and convert photos, including exact pixel and KB sizes for exam and PAN forms.",
    icon: Image,
    code: "IMG",
    hue: "image",
  },
  {
    slug: "calculators",
    name: "Calculators",
    shortName: "Calculators",
    description: "Income tax, GST, SIP, EMI, BMI, age and other everyday calculations, with Indian rules and rupee formatting.",
    icon: Calculator,
    code: "CLC",
    hue: "calc",
  },
  {
    slug: "text-tools",
    name: "Text Tools",
    shortName: "Text",
    description: "Count words and characters, test your typing speed, change case and compare two texts.",
    icon: Type,
    code: "TXT",
    hue: "text",
  },
  {
    slug: "converters",
    name: "Converters",
    shortName: "Converters",
    description: "Convert units of length, weight and land area, height in feet to cm, and CSV or YAML to JSON.",
    icon: ArrowLeftRight,
    code: "CNV",
    hue: "convert",
  },
  {
    slug: "generators",
    name: "Generators",
    shortName: "Generators",
    description: "Make UPI payment QR codes, rent receipts, strong passwords, UUIDs and placeholder text.",
    icon: WandSparkles,
    code: "GEN",
    hue: "generate",
  },
  {
    slug: "web-design-tools",
    name: "Web Design Tools",
    shortName: "Design",
    description: "Convert colours, check contrast and build CSS gradients.",
    icon: Palette,
    code: "CSS",
    hue: "design",
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    shortName: "Developer",
    description: "Format, minify, encode and decode JSON, CSS, JavaScript, HTML, SQL and more.",
    icon: Braces,
    code: "DEV",
    hue: "dev",
  },
];

export const categoryPath = (slug: string) => `/${slug}`;
