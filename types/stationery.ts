// دفتر
export interface Notebook {
  pages: number; // عدد الصفحات
  paperWeight: number; // وزن الورق بالجم/م²
  lineType: "lined" | "squared" | "blank";
  coverType: "cardboard" | "leather" | "plastic";
  binding: "stapled" | "spiral" | "perfectBound";
  size: "A4" | "A5" | { width: number; height: number }; // يمكن تحديد أبعاد مخصصة
}

// قلم حبر
export interface Pen {
  inkType: "ballpoint" | "gel" | "fountain";
  inkColor: "black" | "blue" | "red" | string;
  bodyMaterial: "plastic" | "metal" | "coatedMetal";
  tipSize: "fine" | "medium" | "broad";
  lengthCm: number;
}

// براية
export interface PencilSharpener {
  type: "portable" | "desktop";
  bladeMaterial: "stainlessSteel";
  holeType: "single" | "double";
  bodyMaterial: "plastic" | "metal";
}

// محايات
export interface Eraser {
  sizeCm: { length: number; width?: number; height?: number };
  shape: "rectangular" | "circular" | "funShape";
  material: "naturalRubber" | "syntheticRubber" | "silicone";
  forPen?: boolean; // هل يمكن استخدامها لمحايات الحبر
}

// أقلام رصاص
export interface Pencil {
  hardness: "H" | "HB" | "B" | "2B" | "4B" | string;
  lengthCm: number;
  diameterMm: number;
  woodType: "natural" | "processed";
  coreMaterial: "graphite";
}

// لاصق
export interface Glue {
  type: "PVA" | "glueStick" | "liquid";
  weightGr: number;
  color: "white" | "transparent";
}

// ألوان
export interface Colors {
  type: "coloredPencils" | "crayons" | "markers";
  count: number;
  washable: boolean;
  shape: "round" | "hexagonal";
}

// أدوات مكتب أخرى
export interface OfficeSupplies {
  scissors?: {
    bladeLengthCm: number;
    material: "metal";
    handleMaterial: "plastic";
  };
  stapler?: {
    type: "mini" | "desktop";
    maxSheets: number;
  };
  paperClips?: {
    size: "small" | "medium" | "large";
    material: "metal";
  };
  folders?: {
    material: "plastic" | "cardboard";
    size: "A4" | "custom";
    hasInnerClip: boolean;
  };
}

// مثال على type عام لكل منتجات القرطاسية
export type StationeryItem =
  | Notebook
  | Pen
  | PencilSharpener
  | Eraser
  | Pencil
  | Glue
  | Colors
  | OfficeSupplies;
