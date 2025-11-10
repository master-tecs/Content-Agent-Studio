declare module "next/font/google" {
  interface FontOptions {
    subsets?: string[];
    weight?: string | string[];
    style?: string | string[];
    display?: string;
    variable?: string;
    preload?: boolean;
    fallback?: string[];
    adjustFontFallback?: boolean;
  }

  interface FontResult {
    className: string;
    variable?: string;
    style?: {
      fontFamily: string;
    };
  }

  export function Inter(options?: FontOptions): FontResult;
  export function Roboto_Mono(options?: FontOptions): FontResult;
}

