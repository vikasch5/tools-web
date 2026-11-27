import {
  ArrowLeftRight,
  Banknote,
  Binary,
  Blend,
  Braces,
  Cake,
  Calculator,
  CalendarRange,
  CaseSensitive,
  Clock,
  Code,
  CodeXml,
  Coins,
  Merge,
  Database,
  Diff,
  Droplet,
  FileCode,
  FileImage,
  FileInput,
  FileMinus,
  FileOutput,
  FileStack,
  Fingerprint,
  Gem,
  HandCoins,
  Hash,
  HeartPulse,
  House,
  Image,
  ImageDown,
  Images,
  IndianRupee,
  KeyRound,
  Keyboard,
  Landmark,
  LetterText,
  Link,
  Lock,
  LockOpen,
  Minimize2,
  Palette,
  Percent,
  PiggyBank,
  QrCode,
  ReceiptIndianRupee,
  RotateCw,
  Ruler,
  Scaling,
  Scissors,
  Sheet,
  Signature,
  Crop,
  SquareUser,
  Tag,
  Text,
  TrendingUp,
  Type,
  WholeWord,
  type LucideIcon,
} from "lucide-react";
import { categories } from "./categories";
import { toolVariants } from "./tools";

/**
 * One icon per tool, so tiles are recognisable at a glance (the way
 * iLovePDF or Smallpdf tiles are). Tools missing here fall back to their
 * category icon, so a new tool never breaks a page.
 */
const icons: Record<string, LucideIcon> = {
  // PDF
  "compress-pdf": Minimize2,
  "merge-pdf": Merge,
  "split-pdf": Scissors,
  "word-to-pdf": FileInput,
  "pdf-to-word": FileOutput,
  "image-to-pdf": FileImage,
  "pdf-to-image": Images,
  "organize-pdf": FileStack,
  "delete-pdf-pages": FileMinus,
  "add-page-numbers": Hash,
  "watermark-pdf": Droplet,
  "protect-pdf": Lock,
  "unlock-pdf": LockOpen,
  "rotate-pdf": RotateCw,
  // Image
  "compress-image": ImageDown,
  "resize-image": Scaling,
  "crop-image": Crop,
  "image-converter": ArrowLeftRight,
  "exam-photo-resizer": SquareUser,
  "signature-resizer": Signature,
  "passport-photo": SquareUser,
  "add-text-to-photo": Type,
  // Calculators
  "income-tax-calculator": Landmark,
  "gst-calculator": ReceiptIndianRupee,
  "sip-calculator": TrendingUp,
  "fd-calculator": PiggyBank,
  "compound-interest-calculator": Coins,
  "ppf-calculator": Banknote,
  "gratuity-calculator": HandCoins,
  "hra-calculator": House,
  "loan-calculator": IndianRupee,
  "bmi-calculator": HeartPulse,
  "age-calculator": Cake,
  "date-calculator": CalendarRange,
  "discount-calculator": Tag,
  "gold-price-calculator": Gem,
  "percentage-calculator": Percent,
  // Text
  "word-counter": WholeWord,
  "character-counter": LetterText,
  "case-converter": CaseSensitive,
  "diff-checker": Diff,
  "typing-test": Keyboard,
  // Converters
  "unit-converter": Ruler,
  "feet-to-cm": Ruler,
  "csv-to-json": Sheet,
  "yaml-to-json": ArrowLeftRight,
  // Generators
  "qr-code-generator": QrCode,
  "upi-qr-code-generator": QrCode,
  "password-generator": KeyRound,
  "uuid-generator": Fingerprint,
  "lorem-ipsum": Text,
  "rent-receipt-generator": ReceiptIndianRupee,
  // Web design
  "color-converter": Palette,
  "gradient-generator": Blend,
  // Developer
  "json-formatter": Braces,
  "xml-formatter": CodeXml,
  "html-formatter": CodeXml,
  "html-minifier": CodeXml,
  "css-formatter": Code,
  "css-minifier": Code,
  "js-formatter": FileCode,
  "js-minifier": FileCode,
  "sql-formatter": Database,
  "base64": Binary,
  "url-encoder": Link,
  "jwt-decoder": KeyRound,
  "hash-generator": Hash,
  "timestamp-converter": Clock,
};

const categoryIcon = new Map(categories.map((c) => [c.slug, c.icon]));
// Landing pages ("Compress PDF to 200 KB") use the icon of the tool they set up.
const variantOf = new Map(toolVariants.map((v) => [v.slug, v.variantOf]));

/** Icon for a tool or landing page: its own, else its category's. */
export function toolIcon(tool: { slug: string; category: string }): LucideIcon {
  return (
    icons[tool.slug] ??
    icons[variantOf.get(tool.slug) ?? ""] ??
    categoryIcon.get(tool.category) ??
    Calculator
  );
}
