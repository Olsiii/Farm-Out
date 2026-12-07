export const INTRO_KEY = "fo-intro-seen";

/** Inline script (runs before paint) that hides the preloader on repeat visits and for reduced motion. */
export const introBootScript = `try{if(sessionStorage.getItem('${INTRO_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-intro-seen','')}}catch(e){}`;
