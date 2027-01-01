const $=id=>document.getElementById(id);
const colors=[["pink","#f390a6"],["lilac","#c59ccd"],["blue","#99b6d8"],["butter","#f7bf68"],["sage","#a9bf7c"],["sky","#99b6d8"],["lavender","#c59ccd"]];
let picked=0,candles=[],night=false;
const years={false:[],true:[]}; // 2026 wins and 2027 goals are kept separately

function el(tag,cls,parent){const e=document.createElement(tag);e.className=cls;parent.appendChild(e);return e;}
function candle(tag,color,parent){
  const e=el(tag,"candle",parent);e.style.setProperty("--c",color);if(!night)el("span","flame",e);return e;
}
function swatches(){
  $("swatches").innerHTML="";
  colors.forEach(([name,color],i)=>{
    const b=el("button","swatch",$("swatches"));
    b.setAttribute("aria-label",name+" candle");b.setAttribute("aria-pressed",i===picked);
    candle("span",color,b);
    b.onclick=()=>{picked=i;swatches();};
  });
}
function draw(){
  $("candles").innerHTML="";
  const n=candles.length,gap=n>1?Math.min(61,244/(n-1)):0;
  candles.forEach((c,i)=>{
    // Back rim of cake.png, measured in the image's 540 x 374 pixels.
    const x=270+(i-(n-1)/2)*gap, y=107-48*Math.sqrt(1-((x-270)/128)**2);
    const e=candle("button",c.color,$("candles"));
    e.style.left=(x/540*100-1.57)+"%";e.style.bottom=((374-y)/374*100)+"%";
    e.setAttribute("aria-label",c.text);
    const t=el("span","tip",e);t.textContent=c.text;
    t.style.setProperty("--s",(-(x-148)/244*100)+"%");
  });
}
// Views: "edit" (cake with the text box), "cake" (cake only), "done" (after blowing out).
function show(view){
  document.body.classList.toggle("night",night||view==="done");
  $("candles").classList.toggle("out",view==="done");
  $("picker").hidden=view!=="edit";$("main").hidden=view==="edit";
  $("more").hidden=view!=="cake";$("burst").hidden=view!=="done";
  $("title").textContent=view==="done"?"a year to remember ♡":night?"my wishes for 2027 ✧":"a year well spent ♡";
  $("ask").textContent=night?"what is one goal for 2027?":"what did you accomplish in 2026?";
  $("achievement").placeholder=night?"learn something new ✧":"graduated college ♡";
  $("done").disabled=!candles.length;$("add").disabled=candles.length>=12;
  $("main").textContent=view==="done"?"↺ start over":night?"↺ clear my goals":"blow out candles";
  $("main").onclick=()=>{
    if(view==="cake"&&night&&!confirm("Clear all your 2027 goals?"))return;
    if(view==="cake"&&!night)return show("done"); // blow out: candles stay on the cake
    candles.length=0;draw();show("edit");
  };
  $("list").innerHTML="";$("list").hidden=!night;
  if(night)candles.forEach(c=>{const li=el("li","",$("list"));li.textContent=c.text;li.style.setProperty("--c",c.color);});
}
$("mode").onclick=()=>{
  night=!night;candles=years[night];
  document.body.classList.toggle("night",night);
  $("mode").setAttribute("aria-checked",night);
  $("mode").textContent=night?"☀ 2026":"☾ 2027";
  $("cake").src=night?"cake2027.png":"cake.png";
  $("achievement").value="";swatches();draw();show("edit");
};
$("add").onclick=()=>{
  const text=$("achievement").value.trim();
  if(!text){$("achievement").focus();return;}
  candles.push({text,color:colors[picked][1]});
  $("achievement").value="";picked=(picked+1)%colors.length;
  swatches();draw();show("edit");
};
$("more").onclick=()=>show("edit");
$("done").onclick=()=>show("cake");
candles=years[night];swatches();show("edit");
