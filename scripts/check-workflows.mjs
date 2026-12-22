// Run from the repository root with a compatible CLI and verified local components.
// No shell evaluation of markdown, implicit installation or inherited credentials.
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {copyFileSync,existsSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,realpathSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname,join,resolve,sep} from "node:path";

const read = file=>readFileSync(file,"utf8");
const digest = file=>createHash("sha256").update(readFileSync(file)).digest("hex");
const examples = file=>read(file).split("\x60\x60\x60json\n").slice(1).map(block=>JSON.parse(block.split("\n\x60\x60\x60")[0]));
const catalog = readdirSync("skills").filter(name=>name.startsWith("halleyfy"));
assert.equal(catalog.length,17);
for(const name of catalog) {
  const root=realpathSync(join("skills",name));
  const body=read(join(root,"SKILL.md"));
  assert.doesNotMatch(body, /(?:needs? a yes|ask|approval required) only (?:when|if|above|over)[^\n]*\$\d/i, name);
  assert.equal(/^name: (.*)$/m.exec(body)?.[1],name);
  for(const [,ref] of body.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
    if(!/^https?:/.test(ref)) assert(realpathSync(resolve(root,ref)).startsWith(root+sep),ref);
  }
}
const [launch,proof]=examples("skills/halleyfy/references/projects.md");
const [changes]=examples("skills/halleyfy-prism/references/revision.md");
if (process.argv[2] === "--catalog-only") process.exit(0);
const tool = key=>realpathSync(process.env[key]);
const binary=tool("PRISM_TEST_HOST");
const home=mkdtempSync(join(tmpdir(),"workflow-"));
const env={HOME:home,USERPROFILE:home,PATH:[dirname(process.execPath),"/usr/bin","/bin"].join(":"),
  HALLEYFY_PRISM_BROWSER:tool("PRISM_TEST_BROWSER"),HALLEYFY_PRISM_FFMPEG:tool("PRISM_FFMPEG"),
  HALLEYFY_PRISM_FFPROBE:tool("PRISM_FFPROBE"),HALLEYFY_NPM_REGISTRY:"http://127.0.0.1:1",
  HALLEYFY_BASE_URL:"http://127.0.0.1:1"};
let cwd=join(home,"work");
function run(args,input,code=0) {
  const child=spawnSync(binary,["--json",...args],{env,cwd,encoding:"utf8",timeout:60000,input:JSON.stringify(input)});
  assert.equal(child.status,code,args[0]+" "+child.stderr.slice(0,200)+" "+child.stdout.slice(0,320));
  const data=JSON.parse(child.stdout);
  if(!code) {
    assert.equal(data.cost_usd,0);
    if(args[0]==="project") assert.equal(data.uploaded,false);
    else assert.equal(data.uploads,false);
  }
  return data;
}
const file=(name,value)=>writeFileSync(join(cwd,name),JSON.stringify(value),{flag:"wx"});
const prism=(...args)=>run(["prism",...args]);
try {
  mkdirSync(cwd);
  file("launch.json",launch);
  const remote=run(["project","launch.json"]);
  assert.equal(remote.started,false);
  assert.equal(remote.dispatch_enabled,false);
  assert.equal(remote.max_cost_usd,null);
  assert.equal(run(["project","launch.json","--execute",remote.plan_id,"--max-cost","0"],undefined,2).error.code,
    "campaign_execution_unavailable");
  assert(!existsSync(join(cwd,"hero.png")));
  assert.equal(run(["prism","inspect"],undefined,1).error.code,"runtime_missing");
  file("voice.json",{version:2,project:"voices",assets:{voice:{kind:"audio",local_only:true,sha256:"e".repeat(64)}},
    steps:[{id:"localize",op:"dub",inputs:{audio:"asset:voice"},params:{to:"de"}},
      {id:"send",op:"deliver",inputs:{source:"step:localize"},output:"line.mp3"}]});
  assert.equal(run(["project","voice.json"],undefined,1).error.code,"consent_required");
  prism("setup","--from",tool("PRISM_TEST_CANDIDATE"));
  for(const name of ["renderer","image"]) prism("setup","--component",name,"--from",tool("PRISM_TEST_"+name.toUpperCase()));
  const first=prism("init","--id","launch");
  const {revision:base}=run(["prism","edit","--base",first.revision,"--edits","-"],[{id:"shape",set:{fill:"#c35442"}}]);
  assert.notEqual(base,first.revision);
  const snap=prism("snapshot","poster","--base",base);
  const source=join(cwd,snap.path);
  assert.equal(digest(source),snap.sha256);
  const check=run(["prism","review","check","-"],{base,output:"poster"});
  assert.equal(check.failures,0);
  assert.equal(check.creative_review,"unassessed");
  mkdirSync(join(cwd,"assets"),{recursive:true});
  copyFileSync(source,join(cwd,proof.assets.source.path));
  assert.equal(proof.assets.source.sha256,"DIGEST");
  proof.assets.source.sha256=snap.sha256;
  file("proof.json",proof);
  const local=(...args)=>run(["project","proof.json",...args]);
  const plan=local();
  assert(plan.local_ready && plan.max_cost_usd===0);
  const receipt=local("--execute",plan.plan_id,"--max-cost","0");
  assert(receipt.complete);
  assert.deepEqual(local("--resume",plan.plan_id,"--max-cost","0").steps,receipt.steps);
  const output=receipt.steps.find(s=>s.id==="save").artifact;
  assert.equal(digest(join(cwd,output.path)),snap.sha256);
  console.log("17 workflows, no-budget and no-consent denials, missing runtime, editable poster, proof and replay passed");

  // Execute the local example from the public photo guide without sending the fixture anywhere.
  const guide=read("skills/halleyfy-image/references/stills.md");
  const requests=guide.split("## Select, preview and adjust locally")[1].split("## Request a hosted edit")[0]
    .split("\x60\x60\x60jsonl\n").slice(1).flatMap(block=>block.split("\n\x60\x60\x60")[0].split("\n").map(line=>JSON.parse(line)));
  const [photo]=examples("skills/halleyfy-image/references/stills.md");
  assert.equal(photo.sha256,"DIGEST");
  if (join(cwd,photo.path)!==join(cwd,proof.assets.source.path)) copyFileSync(source,join(cwd,photo.path));
  const imported=run(["prism","import","--base",base,"--asset","-"],{...photo,sha256:snap.sha256});
  let current=imported.revision;
  const actions=[];
  for(const request of requests) {
    assert.equal(request.base,"REV");
    const result=run(["prism","still","-"],{...request,base:current});
    actions.push(request.action);
    if(request.save || request.action==="accept") {
      assert(result.revision && result.revision!==current);
      current=result.revision;
    }
    if(request.action==="preview") assert.equal(digest(join(cwd,result.path)),result.sha256);
    if(request.action==="compare") {
      assert.equal(result.comparison.changed_protected_pixels,0);
      assert(result.comparison.changed_pixels>0);
    }
  }
  assert.deepEqual(actions,["preview","select","preview","select","preview","accept","adjust","preview","compare","inspect"]);
  assert.equal(prism("restore",imported.revision,"--base",current).revision,imported.revision);
  assert.equal(digest(join(cwd,photo.path)),snap.sha256);
  console.log("Photo skill selection, previews, review, adjustment, protected comparison and restore passed");
  // The 4:5 poster exercises the guide's explicitly permitted transparent-padding case.
  const resize=examples("skills/halleyfy-image/references/stills.md").find(entry=>entry.resize);
  assert.deepEqual(resize.resize,{width:832,height:1248,fit:"contain"});
  const copy=run(["prism","image","edit",photo.id,"--base",imported.revision,"--recipe","-"],resize);
  const working={...photo,id:"working",path:"assets/working.png",sha256:copy.sha256};
  copyFileSync(join(cwd,copy.path),join(cwd,working.path));
  const registered=run(["prism","import","--base",imported.revision,"--asset","-"],working);
  const inspected=prism("image","inspect","working","--base",registered.revision);
  assert.deepEqual([inspected.width,inspected.height],[832,1248]);
  assert(inspected.alpha.transparent>0 && inspected.alpha.opaque>0);
  const selected=run(["prism","still","-"],{base:registered.revision,asset:"working",action:"select",
    shape:{kind:"rect",x:192,y:248,width:300,height:300},save:"working-area"});
  const overlay=run(["prism","still","-"],{base:selected.revision,asset:"working",action:"preview",view:"overlay",mask:"working-area"});
  assert.equal(digest(join(cwd,overlay.path)),overlay.sha256);
  assert.equal(digest(join(cwd,photo.path)),snap.sha256);
  console.log("Working copy, reviewed dimensions, independent selection overlay and original digest passed");
  const generator=resolve("skills/halleyfy-director/scripts/board.mjs");
  for (const kind of ["launch","architecture","character","software","product","technical"]) {
    cwd=join(home,"board-"+kind);
    const generate=()=>spawnSync(process.execPath,[generator,kind,cwd],{env,encoding:"utf8",timeout:10000});
    const result=generate();
    assert.equal(result.status,0,result.stderr);
    const brief=JSON.parse(read(join(cwd,"direction.json")));
    const ledger=JSON.parse(read(join(cwd,"sources.json")));
    assert.equal(ledger.generator_sha256,digest(generator));
    assert.deepEqual(ledger.assets,brief.assets);
    for(const asset of brief.assets) assert.equal(digest(join(cwd,asset.path)),asset.sha256);
    const plan=run(["prism","direct","-"],brief);
    assert.equal(plan.dispatch_enabled,false);
    assert.equal(plan.duration_seconds,6);
    assert.equal(plan.document.tracks[0].start,plan.shots[kind==="character"?2:1].start);
    assert(!existsSync(join(cwd,"prism.json")));
    const init=run(["prism","direct","-","--init",plan.plan_id],brief);
    assert.equal(prism("validate").revision,init.revision);
    assert.notEqual(generate().status,0);
    assert.equal(prism("inspect").revision,init.revision);
    const [change]=examples("skills/halleyfy-director/SKILL.md");
    const request={version:1,base:init.revision,brief,changes:[change]};
    const proposal=run(["prism","revise","-"],request);
    assert.deepEqual(proposal.changed_cues,["accent"]);
    assert(proposal.shots.every(s=>s.status==="unchanged"));
    assert.equal(prism("inspect").revision,init.revision);
    const mix=run(["prism","revise","-","--apply",proposal.plan_id],request);
    const edited=prism("inspect").document;
    assert.deepEqual(edited.scenes,plan.document.scenes);
    assert.equal(edited.tracks[0].gainDb,change.gainDb);
    assert.equal(prism("restore",init.revision,"--base",mix.revision).revision,init.revision);
    if(process.env.PRISM_TEST_BOARDS==="1") {
      const film=prism("render","animatic","--base",init.revision);
      assert.equal(film.frames,144);
      assert.equal(film.sha256,digest(join(cwd,film.path)));
      const evidence=run(["prism","review","film","-"],{base:init.revision,output:"animatic",sha256:film.sha256});
      assert.equal(evidence.film.frames,144);
      assert.deepEqual(evidence.shots.map(s=>s.id),brief.shots.map(s=>s.id));
      assert.equal(evidence.film.audio.samples,288000);
      assert.equal(evidence.creative_review,"unassessed");
    }
  }
  console.log("Six editable studies, source ledgers, cues and overwrite refusals passed");
  if(process.env.PRISM_TEST_OREE) {
    const sample=tool("PRISM_TEST_OREE");
    cwd=join(home,"commercial");
    mkdirSync(join(cwd,"assets"),{recursive:true});
    const original=JSON.parse(read(join(sample,"inputs/project.json")));
    for(const asset of original.assets) {
      assert.match(asset.path,/^assets\/[a-zA-Z0-9._-]+$/);
      assert.equal(digest(join(sample,asset.path)),asset.sha256);
      copyFileSync(join(sample,asset.path),join(cwd,asset.path));
    }
    const start=run(["prism","init","--document","-"],original);
    const before=JSON.parse(read(join(cwd,"prism.json")));
    const next=run(["prism","edit","--base",start.revision,"--edits","-"],changes);
    const after=JSON.parse(read(join(cwd,"prism.json")));
    const locked=doc=>doc.scenes.flatMap(s=>s.layers.filter(l=>l.locked));
    assert.equal(locked(before).length,3);
    assert.deepEqual(locked(before),locked(after));
    assert.deepEqual(before.assets,after.assets);
    const items=[...after.scenes.flatMap(s=>s.layers),...after.tracks];
    for(const {id,set} of changes) for(const [key,value] of Object.entries(set))
      assert.deepEqual(items.find(item=>item.id===id)[key],value);
    const poster=prism("snapshot","poster","--base",next.revision);
    assert.equal(poster.height,1350);
    assert.equal(prism("validate").revision,next.revision);
    assert.equal(prism("restore",start.revision,"--base",next.revision).revision,start.revision);
    console.log("Product, marks, title, bed and restore passed",next.revision,poster.sha256);
  }
} finally { rmSync(home,{recursive:true,force:true}); }
