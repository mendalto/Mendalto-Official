/**
 * "Story seen" memory. After a visitor has scrolled through the whole
 * Tangle → Mend → Alto story once, later visits load the site in its
 * finished state: no pinned scroll story, no reveal or draw-on animations.
 * Hover effects, the diagnostic deck and the form still animate.
 *
 * Add ?replay to the URL to clear the flag and see the full story again.
 */
export const SEEN_KEY = "mendalto:story-seen";
export const SEEN_ATTR = "data-seen";

/** Runs in <head> before first paint so the page never jumps. */
export const SEEN_SCRIPT = `try{var u=new URL(location.href);if(u.searchParams.has("replay")){localStorage.removeItem("${SEEN_KEY}")}else if(localStorage.getItem("${SEEN_KEY}")==="1"){document.documentElement.setAttribute("${SEEN_ATTR}","")}}catch(e){}`;
