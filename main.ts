import s from"fs"
let d="/input/",f=s.readdirSync(d)[0],T=x=>x.split`\t`[1].replace(/\d+/g,n=>n.padStart(99,0))
s.writeFileSync(`/output/${f.slice(0,-2)}out`,(s.readFileSync(d+f)+"").match(/.+/g).sort((a,b)=>T(a)<T(b)?-1:T(a)>T(b)).join`\n`+"\n")