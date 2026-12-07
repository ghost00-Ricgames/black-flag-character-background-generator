import fs from "node:fs";
const m=JSON.parse(fs.readFileSync(new URL("../module.json",import.meta.url),"utf8"));
function assert(condition,message){if(!condition)throw new Error(message);}
assert(m.id==="black-flag-character-background-generator","Unexpected module ID");
assert(m.socket===true,"Socket namespace must be enabled for GM-mediated requests");
assert(m.compatibility?.minimum==="14","Foundry v14 minimum required");
assert(m.relationships?.systems?.some(s=>s.id==="black-flag"&&s.type==="system"),"Missing Black Flag dependency");
for(const path of [...m.esmodules,...m.styles])assert(fs.existsSync(new URL("../"+path,import.meta.url)),"Missing "+path);
assert(m.manifest?.includes("/releases/"),"Manifest must use GitHub Releases");
assert(m.manifest === "https://raw.githubusercontent.com/ghost00-Ricgames/black-flag-character-background-generator/main/module.json","Update manifest must track main for future beta updates");
assert(m.download === "https://github.com/ghost00-Ricgames/black-flag-character-background-generator/releases/download/v" + m.version + "/black-flag-character-background-generator.zip","Download must point to exact versioned release");
assert(m.compatibility.maximum === "14", "Only Foundry v14 is supported");
assert(m.compatibility.verified === "14", "Do not claim in-world v14.371 validation from mock tests alone");
assert(m.relationships.systems.some(s => s.id === "black-flag" && s.compatibility?.minimum === "3.0.075"),"Black Flag minimum system version changed unexpectedly");
console.log("Manifest and module assets validated");
