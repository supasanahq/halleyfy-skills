# Campaign planning and handoff

Inspect supported versions first. On a campaign v2 build save this example as launch.json in a dedicated directory. It can be planned offline even without a key.

```json
{
  "version":2,
  "project":"launch",
  "steps":[
    {"id":"hero","op":"image","params":{"prompt":"A red glass bottle"}},
    {"id":"save","op":"deliver","inputs":{"source":"step:hero"},"output":"hero.png"}
  ]
}
```

Run `halleyfy project launch.json --json`. Expect no upload, no start and an unresolved price. Never turn null into zero. Supply existing approved assets for local work. For a local image at assets/proof.png, replace DIGEST in this second example with the verified lowercase SHA-256. Save it as proof.json.

```json
{
  "version":2,
  "project":"proof",
  "assets":{"source":{"kind":"image","path":"assets/proof.png","sha256":"DIGEST"}},
  "steps":[
    {"id":"measure","op":"inspect","inputs":{"source":"asset:source"}},
    {"id":"save","op":"deliver","inputs":{"source":"asset:source","check":"step:measure"},"output":"approved.png"}
  ]
}
```

1. Run `halleyfy project proof.json --json`. Check the outputs and every step. Require local_ready and max_cost_usd equal to zero. Replace PLAN with the actual plan ID.
2. Run `halleyfy project proof.json --execute PLAN --max-cost 0 --json`. On interruption inspect `halleyfy project proof.json --status PLAN --json`. Resume with `halleyfy project proof.json --resume PLAN --max-cost 0 --json` after resolving the reported cause. To stop new work use `halleyfy project proof.json --cancel PLAN --json` and reconcile.
3. Verify output bytes and review the picture. The filename is illustrative. A stream or dimension check cannot approve creative quality. Retain the brief, editable document, source manifest, brand lock, revision, job IDs, review notes and receipt. Share only cleared material. Revalidate each digest in the receiving workspace.
4. For a revision, reuse the prior assets, name the parent revision and replan. Change a take only for deliberate regeneration. Check which outputs reused bytes. Separate historical costs, new charges, pending holds, releases and remaining USD.

Remote generation needs permission to send each input, a fresh quote and a cap within an approved total. Request a quote with `--quote` only when authorized. Remote project tools use workspace IDs and digests. Check dispatch_enabled. Requesting a quote cannot enable disabled v2 remote dispatch. A successor can inspect receipts but needs new authority for new work.

The legacy CLI 0.2 workflow uses an unversioned brief with project and steps containing name, recipe and input. Its default plan requests live quotes. Never substitute it for offline v2 planning. Preserve the same key, project and step names for replay. Reconcile jobs before changing any of them.
