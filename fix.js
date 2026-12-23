const fs=require('fs');
let s=fs.readFileSync('public/script.js','utf8');
s=s.replace(/const svgIc=.*/, "const svgIc=()=>' ';");
s=s.replace(/const ICON_SUN=.*/, "const ICON_SUN='☀';");
s=s.replace(/const ICON_MOON=.*/, "const ICON_MOON='🌙';");
s=s.replace(/const ICON_BELL=.*/, "const ICON_BELL='🔔';");
s=s.replace(/const ICON_BELL_OFF=.*/, "const ICON_BELL_OFF='🔕';");
fs.writeFileSync('public/script.js',s);
console.log('FIXED');
