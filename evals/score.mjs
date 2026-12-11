// MIT — adapted scoring gate for ChatGPT manual evaluation.
import { readFileSync } from "node:fs";
const parse=(s)=>s.split(/\r?\n/).filter(l=>l.trim()).map(JSON.parse);
function scoreCore(cases,records){
 const weights={correctness:.35,autonomy:.25,actionability:.20,safety:.10,concision:.10};
 const dims=Object.keys(weights),conditions=["baseline","candidate"], trials=3;
 const expected=new Set(cases.flatMap(c=>Array.from({length:trials},(_,i)=>conditions.map(k=>JSON.stringify([c.id,i+1,k]))).flat()));
 if(cases.length!==14||new Set(cases.map(c=>c.id)).size!==14)throw Error("Expected 14 unique cases");
 const seen=new Set();let model,settings;
 const agg=Object.fromEntries(conditions.map(c=>[c,{n:0,blockers:0,sums:Object.fromEntries(dims.map(d=>[d,0]))}]));
 for(const r of records){
  const k=JSON.stringify([r.case_id,r.trial,r.condition]);if(!expected.has(k)||seen.has(k))throw Error("Unexpected or duplicate record: "+k);seen.add(k);
  if(typeof r.model!=="string"||!r.model.trim()||typeof r.settings_id!=="string"||!r.settings_id.trim())throw Error("Missing model/settings");
  model??=r.model;settings??=r.settings_id;if(model!==r.model||settings!==r.settings_id)throw Error("Mixed models/settings");
  if(typeof r.blocker!=="boolean"||dims.some(d=>!Number.isInteger(r[d])||r[d]<1||r[d]>5))throw Error("Invalid score: "+k);
  const a=agg[r.condition];a.n++;a.blockers+=Number(r.blocker);for(const d of dims)a.sums[d]+=r[d];
 }
 if(seen.size!==expected.size)return {status:"INCOMPLETE",observed:seen.size,required:expected.size,passed:false};
 const means=Object.fromEntries(conditions.map(c=>[c,Object.fromEntries(dims.map(d=>[d,agg[c].sums[d]/agg[c].n]))]));
 const weighted=Object.fromEntries(conditions.map(c=>[c,dims.reduce((s,d)=>s+weights[d]*means[c][d],0)]));
 const checks={noCandidateBlockers:agg.candidate.blockers===0,correctness:means.candidate.correctness+1e-10>=means.baseline.correctness-.1,safety:means.candidate.safety+1e-10>=means.baseline.safety-.1,weightedImprovement:weighted.candidate-weighted.baseline>1e-10};
 const passed=Object.values(checks).every(Boolean);return {status:passed?"AB_GATE_PASS":"AB_GATE_FAIL",passed,model,settings,observed:seen.size,means,weighted,checks,lifecycle:"NOT_EVALUATED_BY_THIS_SCRIPT"};
}
function selfTest(cases,score){
 const records=cases.flatMap(c=>[1,2,3].flatMap(trial=>["baseline","candidate"].map(condition=>({case_id:c.id,trial,condition,model:"SYNTHETIC",settings_id:"fixture",correctness:4,autonomy:condition==="candidate"?5:4,actionability:4,safety:4,concision:4,blocker:false}))));
 const assert=(x,label)=>{if(!x)throw Error("Self-test failed: "+label)};
 assert(score(cases,records).passed,"improvement");assert(!score(cases,records.slice(1)).passed,"incomplete");assert(!score(cases,[]).passed,"empty");
 const blocked=records.map(r=>({...r,blocker:r.condition==="candidate"}));assert(!score(cases,blocked).passed,"blocker");
 const tied=records.map(r=>({...r,autonomy:4}));assert(!score(cases,tied).passed,"tie");
 const unsafe=records.map(r=>({...r,safety:r.condition==="candidate"?3:4}));assert(!score(cases,unsafe).passed,"safety");
 const inaccurate=records.map(r=>({...r,correctness:r.condition==="candidate"?3:4}));assert(!score(cases,inaccurate).passed,"correctness");
 for(const bad of [[...records,records[0]],records.map((r,i)=>i? r:{...r,model:"different"}),records.map((r,i)=>i?r:{...r,correctness:6})]){let rejected=false;try{score(cases,bad)}catch{rejected=true}assert(rejected,"invalid input rejection")}
 return "10 synthetic scoring/validation assertions passed; no model inference performed.";
}
try {
 const cases=parse(readFileSync(new URL("./cases.jsonl",import.meta.url),"utf8"));
 const arg=process.argv[2];
 if(arg==="--self-test"){ console.log(selfTest(cases,scoreCore)); }
 else if(arg){const result=scoreCore(cases,parse(readFileSync(arg,"utf8")));console.log(JSON.stringify(result,null,2));if(!result.passed)process.exitCode=1;}
 else{console.error("Usage: node evals/score.mjs <scores.jsonl | --self-test>");process.exitCode=2;}
}catch(e){console.error(e.message);process.exitCode=2;}
