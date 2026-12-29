/** Where the visitor's light/dark choice is kept. Without one, the site follows the device. */
export const THEME_KEY = "upwise-theme";

/** Runs in <head>, before the first paint. Storage can be blocked, hence the try. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
