export const Variants = {
  default: "default",
  Primary: "primary",
  Secondary: "secondary",
  Tertiary: "tertiary",
  Success: "success",
  Danger: "danger",
  Warning: "warning",
  Surface: "surface",
} as const;

export type Variants = (typeof Variants)[keyof typeof Variants];

export const Sizes = {
  Small: "sm",
  Medium: "md",
  Large: "lg",
} as const;

export type Sizes = (typeof Sizes)[keyof typeof Sizes];

export const HeadingSizes = {
  DisplayLarge: "display-lg",
  DisplayMedium: "display-md",
  Heading1: "heading-1",
  Heading2: "heading-2",
  Heading3: "heading-3",
  Heading4: "heading-4",
} as const;

export type HeadingSizes = (typeof HeadingSizes)[keyof typeof HeadingSizes];

export const HeadingElement = {
  Heading1: "h1",
  Heading2: "h2",
  Heading3: "h3",
  Heading4: "h4",
  Heading5: "h5",
  Heading6: "h6",
} as const;

export type HeadingElement = (typeof HeadingElement)[keyof typeof HeadingElement];

export const TextVariants = {
  BodyLarge: "body-lg",
  BodyMedium: "body-md",
  BodySmall: "body-sm",
  Label: "label",
  Caption: "caption",
} as const;

export type TextVariants = (typeof TextVariants)[keyof typeof TextVariants];

export const TextElement = {
  Paragraph: "p",
  Span: "span",
  Div: "div",
} as const;

export type TextElement = (typeof TextElement)[keyof typeof TextElement];
