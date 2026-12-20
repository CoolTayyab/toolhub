/* Shared site shell: header, footer, tool list. Rename the brand here. */
window.SITE = {
  brand: "ToolHub",
  brandSuffix: "PK",
  // Set this after you buy a domain, e.g. "https://toolhubpk.com"
  baseUrl: "",
  tools: [
    {slug:"image-resizer", ico:"🖼️", name:"Image Resizer (KB, Enlarge & Shrink)", short:"Make images bigger or smaller, or compress to 20KB, 50KB, 100KB."},
    {slug:"passport-photo-maker", ico:"🪪", name:"Passport & CNIC Photo Maker", short:"Crop to passport, CNIC or visa size and print a 4x6 sheet."},
    {slug:"salary-tax-calculator", ico:"🧮", name:"Pakistan Salary Tax Calculator", short:"Monthly and yearly income tax on salary, FY 2026-27 slabs."},
    {slug:"roman-urdu-to-urdu", ico:"✍️", name:"Roman Urdu to Urdu Converter", short:"Type in Roman Urdu and get Urdu script instantly."},
    {slug:"gold-calculator", ico:"🪙", name:"Gold Price Calculator (Tola, Gram)", short:"Convert tola, gram, masha, ratti and price your gold."},
    {slug:"electricity-bill-calculator", ico:"💡", name:"Bijli Bill Calculator", short:"Estimate your electricity bill from units and rates."},
    {slug:"urdu-ocr", ico:"🔎", name:"Urdu & English Image to Text (OCR)", short:"Pull text out of a photo or scan, right in your browser."},
    {slug:"invoice-generator", ico:"🧾", name:"Free Invoice Generator", short:"Make a clean invoice and print or save it as PDF."},
    {slug:"word-counter", ico:"🔢", name:"Word & Character Counter", short:"Count words, characters, sentences and reading time."},
    {slug:"zakat-calculator", ico:"🌙", name:"Zakat Calculator", short:"Work out Zakat on cash, gold, silver and business assets."}
  ]
};
(function(){
  var S=window.SITE;
  var depth=document.body.getAttribute("data-root")||"";
  var head=document.createElement("header");head.className="site";
  head.innerHTML='<div class="wrap"><a class="logo" href="'+depth+'index.html">'+S.brand+'<span>'+S.brandSuffix+'</span></a><nav class="top"><a href="'+depth+'index.html">All tools</a><a href="'+depth+'about.html">About</a><a href="'+depth+'privacy.html">Privacy</a></nav></div>';
  document.body.insertBefore(head,document.body.firstChild);
  var foot=document.createElement("footer");foot.className="site";
  var links=S.tools.slice(0,10).map(function(t){return '<a href="'+depth+t.slug+'.html">'+t.name.split(" (")[0]+'</a>'}).join("");
  foot.innerHTML='<div class="wrap"><p>'+links+'</p><p>&copy; '+new Date().getFullYear()+' '+S.brand+S.brandSuffix+'. All tools run in your browser, your files are never uploaded.</p><p><a href="'+depth+'about.html">About</a><a href="'+depth+'privacy.html">Privacy Policy</a><a href="'+depth+'contact.html">Contact</a></p></div>';
  document.body.appendChild(foot);
  // Related tools block (if a placeholder exists)
  var rel=document.getElementById("related");
  if(rel){
    var cur=location.pathname.split("/").pop().replace(".html","");
    var others=S.tools.filter(function(t){return t.slug!==cur}).sort(function(){return .5-Math.random()}).slice(0,4);
    rel.innerHTML='<h2>More free tools</h2><div class="grid">'+others.map(function(t){return '<a class="tile" href="'+depth+t.slug+'.html"><span class="ico">'+t.ico+'</span><b>'+t.name+'</b><small>'+t.short+'</small></a>'}).join("")+'</div>';
  }
})();

/* Small helpers used by tool pages */
window.$ = function(id){return document.getElementById(id)};
window.fmt = function(n,d){return Number(n).toLocaleString("en-PK",{maximumFractionDigits:d==null?0:d,minimumFractionDigits:d==null?0:d})};
