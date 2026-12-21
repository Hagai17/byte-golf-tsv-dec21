let{readdirSync:R,readFileSync:F,writeFileSync:W}=require('fs'),p='/input/',f=R(p)[0],r=(''+F(p+f)).split('\n'),k=x=>x.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0))
r.pop()
r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b))
W('/output/'+f.slice(0,-3)+'.out',r.join('\n')+'\n')
