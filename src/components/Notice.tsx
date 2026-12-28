import { site } from "@/data/site";
import { own, says } from "@/data/standing";

/*
 * The notice. On the first page of a visit it is a window that must be answered before the page can be used; after that a badge
 * stays on every page and opens it again. One calm line under it says the same. All of it is here only while the home is unofficial
 * (src/data/standing.ts). The words stand in the page itself three ways: this banner (shown where scripts are off or
 * the window cannot open, and on paper), the window, and the badge in Bar.tsx.
 *
 * The script runs as soon as the browser has read the window, before the rest of the page is drawn, so the page is never usable
 * first. It keeps one word, "understood", in sessionStorage: this visit only, on this device, sent nowhere. The same script and the same key stand in the
 * record (changelog-astro) and the reading room's window (reading-room-public), so one answer covers all three.
 */
const SCRIPT = `(function(){
var d=document.getElementById("notice"),root=document.documentElement,K="eric-osborne-home-notice",ok=false;
if(!d||!d.showModal)return;
root.setAttribute("data-notice","ready");
try{ok=sessionStorage.getItem(K)==="understood"}catch(e){}
function open(){if(d.open)return;d.setAttribute("closedby",ok?"closerequest":"none");d.showModal();d.querySelector("h2").focus()}
d.addEventListener("cancel",function(e){if(!ok)e.preventDefault()});
d.addEventListener("close",function(){if(!ok)open()});
d.addEventListener("keydown",function(e){e.stopPropagation();
if(e.key==="Escape"&&!ok){e.preventDefault();return}
if(e.key!=="Tab")return;
var f=d.querySelectorAll("a[href],button"),a=document.activeElement,last=f[f.length-1];
if(e.shiftKey&&(a===f[0]||a===d.querySelector("h2"))){e.preventDefault();last.focus()}
else if(!e.shiftKey&&a===last){e.preventDefault();f[0].focus()}});
d.querySelector("[data-notice-understood]").addEventListener("click",function(){
var first=!ok;ok=true;try{sessionStorage.setItem(K,"understood")}catch(e){}
d.close();if(first){var m=document.getElementById("main");if(m)m.focus({preventScroll:true})}});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-notice-open]");if(b)open()});
if(!ok)open()})()`;

export default function Notice() {
  const { title, made, stands, real, his, go, stay, badge, badgeHint } = site.notice;
  if (!says.top) return null;
  return (
    <>
      <div className="notice-banner">
        <div className="frame">
          <p>
            <strong>{title}.</strong> {made} {stands} {real} {his}{" "}
            <a href={site.door.href} className="text-link">
              {go}
            </a>
          </p>
        </div>
      </div>
      <dialog id="notice" className="notice" aria-labelledby="notice-title" aria-describedby="notice-words" suppressHydrationWarning>
        <div>
          <h2 id="notice-title" tabIndex={-1}>
            {title}
          </h2>
          <div id="notice-words">
            <p>{made}</p>
            <p>{stands}</p>
            <p>{real}</p>
            <p>{his}</p>
          </div>
          <div className="notice-answers">
            <a href={site.door.href} className="notice-go">
              {go}
            </a>
            <button type="button" data-notice-understood="">
              {stay}
            </button>
          </div>
        </div>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <p className="frame top-line">
        {says.top.before}
        <a href={own.href}>{own.label}</a>
        {says.top.after}
      </p>
      <div className="badge">
        <div className="frame">
          <button type="button" data-notice-open="" aria-haspopup="dialog">
            {badge}
            <span> ({badgeHint})</span>
          </button>
        </div>
      </div>
    </>
  );
}
