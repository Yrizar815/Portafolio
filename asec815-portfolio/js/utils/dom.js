export const qs=(selector,root=document)=>root.querySelector(selector);
export const qsa=(selector,root=document)=>[...root.querySelectorAll(selector)];
export function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
