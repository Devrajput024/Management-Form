/// <reference types="next" />
/// <reference types="next/image-types/global" />

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly NEXT_PUBLIC_GOOGLE_FORM_ID?: string
      readonly NEXT_PUBLIC_GOOGLE_FORM_URL?: string
    }
  }
}

export {}
