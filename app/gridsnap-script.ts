// Runs inline at the end of <body>, before first paint and before React loads,
// so the page is already locked to its grid on the very first frame.
// 1. Splits the real viewport width (scrollbar excluded) into a whole number
//    of square cells and publishes the size as --c.
// 2. Rounds every .snap box up to whole cells tall and every .snap-w box up
//    to whole cells wide, deepest boxes first.
// 3. Publishes --panel (screen height under the header, in whole cells) and
//    centers each panel's content vertically by whole cells.
// The page stays hidden (html.gs-wait) until the web fonts are in and the
// grid has been laid out with them, so nothing moves after it appears.
// Column counts must match the media queries in globals.css.
export const GRID_SNAP_JS = `(function(){
var PANEL_MEDIA="(min-width: 1200px) and (min-height: 640px)";
function columns(){
  if(matchMedia("(min-width: 1200px)").matches)return 36;
  if(matchMedia("(min-width: 760px)").matches)return 20;
  if(matchMedia("(min-width: 480px)").matches)return 16;
  return 10;
}
function snap(){
  var root=document.documentElement;
  var c=root.clientWidth/columns();
  root.style.setProperty("--c",c+"px");
  var panel=Math.max(1,Math.floor((innerHeight-c)/c+0.001))*c;
  root.style.setProperty("--panel",panel+"px");
  root.style.setProperty("--tail",Math.max(0,innerHeight-c-panel)+"px");
  var panels=[].slice.call(document.querySelectorAll("main > section.panel"));
  panels.forEach(function(el){el.style.paddingTop=""});
  var tall=[].slice.call(document.querySelectorAll(".snap"));
  var wide=[].slice.call(document.querySelectorAll(".snap-w"));
  tall.forEach(function(el){el.style.minHeight=""});
  wide.forEach(function(el){el.style.minWidth=""});
  wide.forEach(function(el){
    var w=el.getBoundingClientRect().width;
    if(w>0)el.style.minWidth=Math.max(1,Math.ceil(w/c-0.01))*c+"px";
  });
  for(var i=tall.length-1;i>=0;i--){
    var h=tall[i].getBoundingClientRect().height;
    if(h>0)tall[i].style.minHeight=Math.max(1,Math.ceil(h/c-0.01))*c+"px";
  }
  if(matchMedia(PANEL_MEDIA).matches){
    panels.forEach(function(el){
      if(el.classList.contains("last"))return;
      var st=getComputedStyle(el);
      var used=parseFloat(st.paddingTop)+parseFloat(st.paddingBottom);
      [].slice.call(el.children).forEach(function(ch){
        used+=ch.getBoundingClientRect().height+parseFloat(getComputedStyle(ch).marginTop);
      });
      var spare=Math.floor((panel-used)/c+0.01);
      if(spare>=2)el.style.paddingTop=(parseFloat(st.paddingTop)+Math.floor(spare/2)*c)+"px";
    });
  }
}
window.__gridSnap=snap;
snap();
var shown=false;
function show(){if(shown)return;shown=true;snap();document.documentElement.classList.remove("gs-wait")}
if(!document.fonts||document.fonts.status==="loaded"){show()}
else{document.fonts.ready.then(show);setTimeout(show,1200)}
})();`;
