const examples={mascot:["Meet your mascot.","A 20-second brand welcome"],lesson:["Why the Moon changes shape","A 60-second lesson plan"],campaign:["Plan your first campaign","Three sample briefs from a business website"]};
const buttons=[...document.querySelectorAll("[data-demo]")];
for(const button of buttons)button.addEventListener("click",()=>{
  const [title,note]=examples[button.dataset.demo];
  document.querySelector("#scene-title").textContent=title;
  document.querySelector("#scene-note").textContent=note;
  document.querySelector("#announce").textContent=title+". "+note;
  for(const item of buttons)item.setAttribute("aria-pressed",String(item===button));
});
