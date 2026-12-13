// Run from the skills repository. The CLI must be a compatible native release candidate.
import {createServer} from "node:http";
import {createHash} from "node:crypto";
import {execFile,execFileSync} from "node:child_process";
import {promisify} from "node:util";
import {mkdirSync,mkdtempSync,readFileSync,writeFileSync,existsSync,copyFileSync,readdirSync,rmSync,symlinkSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import assert from "node:assert/strict";

const root=mkdtempSync(join(tmpdir(),"install-check-"));
const run=promisify(execFile);
const packageBin=join(root,"package/bin");
const script=resolve("scripts/install.sh");
const launcher=resolve("bin/halleyfy");
const fixture=createServer();
try {
  mkdirSync(packageBin,{recursive:true});
  copyFileSync(process.env.PRISM_TEST_HOST,join(packageBin,"halleyfy"));
  execFileSync("tar",["-czf","candidate.tgz","package/bin/halleyfy"],{cwd:root});
  const body=readFileSync(join(root,"candidate.tgz"));
  const sha=createHash("sha512").update(body).digest("base64");
  await new Promise(resolve=>fixture.listen(0,"127.0.0.1",resolve));
  const registry="http://127.0.0.1:"+fixture.address().port;
  let requests=0;
  let corrupt=false;
  fixture.on("request",(req,res)=>{
    requests++;
    if(req.url==="/candidate.tgz") return res.end(body);
    if(!/^\/@halleyfy%2fcli-[a-z0-9-]+\/latest$/.test(req.url)) return res.writeHead(404).end();
    res.end(JSON.stringify({dist:{tarball:registry+"/candidate.tgz",integrity:"sha512-"+(corrupt?"YWJj":sha)}}));
  });
  const home=join(root,"fresh");
  mkdirSync(home);
  const bin=join(home,"my tools");
  const env={HOME:home,USERPROFILE:home,HALLEYFY_INSTALL_DIR:bin,HALLEYFY_NPM_REGISTRY:registry,
    PATH:"/usr/bin:/bin:/usr/sbin:/sbin",HALLEYFY_NO_UPDATE_CHECK:"1",HALLEYFY_BASE_URL:"http://127.0.0.1:1"};
  const command=(file,args,extra={})=>run(file,args,{cwd:home,env:{...env,...extra},timeout:30000});
  const install=(...args)=>command("sh",[script,...args]);
  const cli=(...args)=>command(launcher,[...args,"--json"]).then(r=>JSON.parse(r.stdout));
  const missing=e=>e.code===1 && JSON.parse(e.stdout).error.code==="cli_missing";
  await assert.rejects(cli("doctor"),missing);
  const alias=join(home,"aliases");
  mkdirSync(alias);
  symlinkSync(launcher,join(alias,"halleyfy"));
  await assert.rejects(command(launcher,["--json"],{HALLEYFY_INSTALL_DIR:alias}),missing);
  await assert.rejects(install("--skill","halleyfy-image"),/--with-skills/);
  await assert.rejects(install("--with-skills","--skill","halleyfy-../outside"),/Invalid skill/);
  assert.equal(requests,0);
  await install();
  const agents=join(home,".agents/skills");
  const claude=join(home,".claude/skills");
  assert(!existsSync(agents)&&!existsSync(claude));
  const before=await cli("skills","list");
  assert(before.skills.includes("halleyfy-image"));
  const opts=["--harness","codex","--skill","halleyfy-image"];
  await install("--with-skills",...opts);
  assert.deepEqual(readdirSync(agents),["halleyfy-image"]);
  assert(!existsSync(claude));
  writeFileSync(join(agents,"keep.txt"),"mine");
  await install("--no-skills");
  assert.deepEqual(readdirSync(agents).sort(),["halleyfy-image","keep.txt"]);
  assert(!existsSync(claude));
  corrupt=true;
  await assert.rejects(install(),/checksum/);
  assert.deepEqual(await cli("skills","list"),before);
  assert.equal((await cli("skills","remove",...opts)).removed.length,1);
  assert.deepEqual(readdirSync(agents),["keep.txt"]);
  assert.equal(readFileSync(join(agents,"keep.txt"),"utf8"),"mine");
  assert(!existsSync(claude));
  const selected=["--harness","codex","--skill","halleyfy-director","--skill","halleyfy-cinematography"];
  await cli("skills","install",...selected);
  for(const name of ["halleyfy-director/scripts/board.mjs","halleyfy-director/assets/LICENSE",
    "halleyfy-director/references/library.md","halleyfy-cinematography/assets/rigs.json","halleyfy-cinematography/scripts/rotor.mjs"]) {
    assert.deepEqual(readFileSync(join(agents,name)),readFileSync(join("skills",name)));
  }
  execFileSync(process.execPath,[join(agents,"halleyfy-director/scripts/board.mjs"),"product","study"],{env,cwd:home});
  assert.equal(JSON.parse(readFileSync(join(home,"study/direction.json"))).project,"product");
  const study=execFileSync(process.execPath,[join(agents,"halleyfy-cinematography/scripts/rotor.mjs"),"--preview"],{env,cwd:home});
  const board=JSON.parse(execFileSync(launcher,["prism","blender","plan","-","--json"],{env,cwd:home,input:study}));
  assert.deepEqual(board.frames,[0,15,30,45,59]);
  assert.equal(board.cost_usd,0);
  assert.equal(board.uploads,false);
  assert.equal((await cli("skills","remove",...selected)).removed.length,2);
  assert.deepEqual(readdirSync(agents),["keep.txt"]);
  assert.equal(requests,8);
  console.log("CLI only, selected install, opt out, invalid update, launch and removal passed",before.skills_commit);
} finally {
  fixture.close();
  rmSync(root,{recursive:true,force:true});
}
