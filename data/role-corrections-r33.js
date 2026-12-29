(()=>{
const fixes=[
  {
    "id": "MN-1945-R-Athens-Tovil-Household21",
    "person": "simha_tubil",
    "from": "v",
    "to": "spouse"
  },
  {
    "id": "MN-1949-MATSA-FAMILY-MIGRATION-TESTIMONY",
    "person": "sofi",
    "from": "v",
    "to": "spouse"
  }
];
if(typeof RECORDS==="undefined"||!Array.isArray(RECORDS))return;
for(const {id,person,from,to} of fixes){const m=RECORDS.filter(r=>r.id===id);if(m.length!==1)continue;const p=(m[0].people||[]).filter(v=>v.person===person&&v.role===from);if(p.length===1)p[0].role=to;}
})();
