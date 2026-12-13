// Original kinetic sculpture. All geometry is in metres. Only JSON goes to Prism.
const tau=2*Math.PI;
const objects=[];
const indigo=[.023,.047,.083], brass=[.92,.48,.16], steel=[.38,.49,.59], carbon=[.006,.009,.014];
function disc(id,r,z,h,color,bevel=.004,metallic=.91,roughness=.22){
  objects.push({id,shape:"cylinder",position:[0,0,z],size:[2*r,2*r,h],color,metallic,roughness,bevel});
}
disc("plinth",40,-.23,.4,[.004,.008,.015],.01,.22,.52);
disc("shell",1.58,.12,.27,indigo,.042);
disc("band",1.57,.23,.024,brass);
disc("bezel",1.55,.29,.12,indigo,.023);
disc("edge",1.49,.348,.016,steel);
disc("dial",1.468,.36,.02,carbon,.004,.65,.31);
disc("inlay",1.275,.378,.02,brass);
disc("shadow",1.25,.39,.02,indigo);
disc("bed",1.21,.4,.01,carbon);
for(let i=0;i<96;i++){
  const a=i*tau/96,long=i%8===0;
  objects.push({id:"mark-"+i,shape:"cube",position:[1.37*Math.cos(a),1.37*Math.sin(a),.374],
    rotation:[0,0,i*360/96],size:[long?.113:.034,long?.018:.007,.008],
    color:long?brass:steel,roughness:.26,metallic:.82,bevel:.002});
}
// Sweep a narrow curved cross section with a twisting normal around the common hub.
// Each vane belongs to the same mesh so the rotor turns around its bearing.
function vanes(id,offset,width,color){
  const vertices=[],triangles=[];
  const point=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),z].map(n=>Number(n.toFixed(5)));
  for(let i=0;i<24;i++){
    const steps=84;
    for(let k=0;k<=steps;k++){
      const u=k/steps,r=.26+.94*u,base=tau*i/24+.82*u+.32*Math.sin(u*2.7);
      const n=vertices.length;
      for(const v of [offset,offset+width]){
        const a=base+v*tau/24;
        const z=.435+.175*Math.sin(Math.PI*u)**.65+.08*v*(.75+u);
        vertices.push(point(r,a,z));
      }
      if(k>0) triangles.push([n-2,n,n+1],[n-2,n+1,n-1]);
    }
  }
  objects.push({id,shape:"mesh",mesh:{vertices,triangles},size:[1,1,1],position:[0,0,0],
    color,metallic:.88,roughness:.21,spin:40});
}
vanes("flutes",0,.76,[.053,.177,.234]);
vanes("pinstripe",.76,.062,brass);
disc("socket",.312,.483,.15,indigo,.018);
disc("ferrule",.296,.557,.036,brass,.012);
disc("bearing",.26,.568,.035,steel);
disc("cap",.235,.586,.04,indigo,.009);
disc("pivot",.117,.605,.018,brass);
objects.push({id:"jewel",shape:"sphere",size:[.198,.198,.101],position:[0,0,.61],
  color:[.85,.115,.023],metallic:.69,roughness:.14});
const lights=[
  {id:"softbox",position:[-2.7,-1.7,4.4],power:475,size:2.9,color:[1,.8,.61]},
  {id:"rake",position:[.4,2.4,1.3],power:214,size:1.85,color:[.35,.76,1]},
  {id:"strip",position:[2.9,-.6,2.8],power:370,size:1,color:[1,.58,.26]},
  {id:"fill",position:[-1,2.9,5],power:295,size:2,color:[.51,.74,1]},
].map(l=>({...l,target:[0,0,.45]}));
const scene={version:1,width:960,height:540,fps:24,frames:60,objects,lights,camera:{fstop:3.6,keys:[
  {frame:0,angle:-46,radius:1.94,height:.77,target:[-.21,-.19,.57],lens:76,roll:-11},
  {frame:59,angle:38,radius:1.65,height:6.25,target:[0,0,.38],lens:35,roll:0}
]}};
const preview=process.argv.includes("--preview");
const draft=process.argv.includes("--draft");
if(draft){scene.width=640;scene.height=360;}
if(preview){scene.width=512;scene.height=288;}
console.log(JSON.stringify({scene,samples:preview||draft?8:12,clip:!preview,...(preview?{frames:[0,15,30,45,59]}:{})}));
