"use client";
import { useCallback, useEffect, useState } from "react";

type Project = {id:string;title:string;category:string;ward:string;location:string;description:string;funding_source:string;implementing_agency:string;budget_kes:string|null;budget_note:string;status:string;evidence_url:string;evidence_label:string;editorial_status:string;is_verified:boolean};
type Page = {id:string;slug:string;title:string;excerpt:string;body:string;seo_title:string;seo_description:string;status:string};
type Submission = {id:string;entity_type:string;entity_id:string;action:string;comment:string;created_at:string;submitter_name:string};
type User = {id:string;name:string;email:string;role:string;active:boolean};
type Settings = {siteTitle:string;heroTitle:string;heroLead:string;footerNote:string};
const blankProject={title:"",category:"Education",ward:"",location:"",description:"",funding_source:"",implementing_agency:"",budget_kes:"",budget_note:"",status:"proposed",evidence_url:"",evidence_label:"",verification_note:""};
const blankPage={slug:"",title:"",excerpt:"",body:"",seo_title:"",seo_description:""};
const defaultSettings={siteTitle:"Wajir West Public Information Portal",heroTitle:"A clearer view of Wajir West.",heroLead:"A central public information portal for documented constituency development records, parliamentary activity and proposed programmes.",footerNote:"Evidence-led public information. All records should be independently verifiable."};

export default function AdminWorkspace({role,currentUserId}:{role:string;currentUserId:string}) {
  const [tab,setTab]=useState("overview");
  const [projects,setProjects]=useState<Project[]>([]);
  const [pages,setPages]=useState<Page[]>([]);
  const [submissions,setSubmissions]=useState<Submission[]>([]);
  const [media,setMedia]=useState<any[]>([]);
  const [documents,setDocuments]=useState<any[]>([]);
  const [users,setUsers]=useState<User[]>([]);
  const [settings,setSettings]=useState<Settings>(defaultSettings);
  const [project,setProject]=useState<any>(blankProject);
  const [page,setPage]=useState<any>(blankPage);
  const [editingProject,setEditingProject]=useState("");
  const [editingPage,setEditingPage]=useState("");
  const [notice,setNotice]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  const isAdmin=role==="admin";

  const request=useCallback(async (url:string,options:RequestInit={})=>{
    const response=await fetch(url,{...options,headers:{...(options.body instanceof FormData?{}:{"Content-Type":"application/json"}),...(options.headers||{})}});
    const data=await response.json().catch(()=>({}));
    if(!response.ok) throw new Error(data.error||"The request could not be completed.");
    return data;
  },[]);

  const load=useCallback(async()=>{
    setBusy(true);setError("");
    try {
      const [p,pg,e,m]=await Promise.all([request("/api/admin/projects"),request("/api/admin/pages"),request("/api/admin/editorial"),request("/api/admin/media")]);
      setProjects(p.projects||[]);setPages(pg.pages||[]);setSubmissions(e.submissions||[]);setMedia(m.media||[]);setDocuments(m.documents||[]);
      const s=await request("/api/admin/settings");setSettings({...defaultSettings,...s.settings});
      if(isAdmin){const u=await request("/api/admin/users");setUsers(u.users||[]);}
    } catch(err){setError(err instanceof Error?err.message:"Unable to load CMS data.");}
    finally{setBusy(false);}
  },[request,isAdmin]);
  useEffect(()=>{void load();},[load]);

  async function saveProject(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setBusy(true);setNotice("");setError("");
    try{
      const payload={...project,budget_kes:project.budget_kes?Number(project.budget_kes):null};
      await request(editingProject?`/api/admin/projects/${editingProject}`:"/api/admin/projects",{method:editingProject?"PATCH":"POST",body:JSON.stringify(payload)});
      setProject(blankProject);setEditingProject("");setNotice("Project saved as a draft. Submit it for editorial review when its evidence is ready.");await load();
    }catch(err){setError(err instanceof Error?err.message:"Could not save project.");}finally{setBusy(false);}
  }
  async function savePage(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setBusy(true);setNotice("");setError("");
    try{await request(editingPage?`/api/admin/pages/${editingPage}`:"/api/admin/pages",{method:editingPage?"PATCH":"POST",body:JSON.stringify(page)});setPage(blankPage);setEditingPage("");setNotice("Page saved as a draft.");await load();}
    catch(err){setError(err instanceof Error?err.message:"Could not save page.");}finally{setBusy(false);}
  }
  async function editorial(entityType:string,entityId:string,action:string){
    setBusy(true);setError("");setNotice("");
    try{await request("/api/admin/editorial",{method:"POST",body:JSON.stringify({entityType,entityId,action})});setNotice(`Editorial action completed: ${action.replace("_"," ")}.`);await load();}
    catch(err){setError(err instanceof Error?err.message:"Editorial action failed.");}finally{setBusy(false);}
  }
  async function upload(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();const form=event.currentTarget;const data=new FormData(form);setBusy(true);setError("");setNotice("");
    try{await request("/api/admin/media",{method:"POST",body:data});form.reset();setNotice("File uploaded to private document storage.");await load();}
    catch(err){setError(err instanceof Error?err.message:"Upload failed.");}finally{setBusy(false);}
  }
  async function saveSettings(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setBusy(true);setError("");setNotice("");
    try{await request("/api/admin/settings",{method:"PUT",body:JSON.stringify(settings)});setNotice("Website settings saved.");}
    catch(err){setError(err instanceof Error?err.message:"Could not save settings.");}finally{setBusy(false);}
  }
  async function createUser(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();const form=event.currentTarget;const data=new FormData(form);setBusy(true);setError("");setNotice("");
    try{await request("/api/admin/users",{method:"POST",body:JSON.stringify(Object.fromEntries(data))});form.reset();setNotice("Staff account created.");await load();}
    catch(err){setError(err instanceof Error?err.message:"Could not create account.");}finally{setBusy(false);}
  }
  async function updateUser(user:User){
    try{await request("/api/admin/users",{method:"PATCH",body:JSON.stringify({id:user.id,role:user.role,active:user.active})});setNotice("Staff permissions updated.");await load();}
    catch(err){setError(err instanceof Error?err.message:"Could not update account.");}
  }
  const nav=[["overview","Overview"],["projects","Projects"],["pages","Website pages"],["review","Editorial review"],["media","Media & documents"],...(isAdmin?[["users","Staff accounts"],["settings","Website settings"]]:[])];
  const field=(label:string,key:string,value:any,setter:(v:any)=>void,opts:any={})=><div className={opts.className||"col-md-6"}><label className="form-label">{label}</label>{opts.textarea?<textarea className="form-control" rows={opts.rows||3} maxLength={opts.maxLength||6000} required={opts.required} value={value??""} onChange={e=>setter(e.target.value)}/>:<input className="form-control" type={opts.type||"text"} required={opts.required} maxLength={opts.maxLength||180} value={value??""} onChange={e=>setter(e.target.value)}/>}</div>;

  return <div className="cms-layout">
    <aside className="cms-sidebar"><div className="small text-uppercase fw-bold text-secondary px-3 mb-2">Workspace</div>{nav.map(([key,label])=><button key={key} className={`cms-nav ${tab===key?"active":""}`} onClick={()=>setTab(key)}><i className={`bi ${key==="overview"?"bi-grid":key==="projects"?"bi-buildings":key==="pages"?"bi-file-earmark-text":key==="review"?"bi-clipboard-check":key==="media"?"bi-images":key==="users"?"bi-people":"bi-sliders"}`}/>{label}</button>)}<div className="small text-secondary px-3 mt-4">Role: {role}</div></aside>
    <section className="cms-main">
      {notice&&<div className="alert alert-success py-2">{notice}</div>}{error&&<div className="alert alert-danger py-2">{error}</div>}
      {tab==="overview"&&<><div className="row g-3 mb-4">{[[projects.length,"Project records"],[pages.length,"Website pages"],[submissions.length,"Pending reviews"],[media.length+documents.length,"Stored files"]].map(([n,l])=><div className="col-6 col-xl-3" key={String(l)}><div className="cms-stat"><strong>{n}</strong><span>{l}</span></div></div>)}</div><div className="cms-panel"><h2>Editorial workflow</h2><p>Editors create draft records, submit them for review, reviewers approve or return them, and authorised publishers publish approved material. Every change is recorded in the audit log.</p><div className="d-flex flex-wrap gap-2"><button className="btn btn-dark rounded-pill" onClick={()=>setTab("projects")}>Manage projects</button><button className="btn btn-outline-dark rounded-pill" onClick={()=>setTab("pages")}>Edit website pages</button><button className="btn btn-outline-dark rounded-pill" onClick={()=>setTab("review")}>Open review queue</button></div></div></>}
      {tab==="projects"&&<><div className="cms-panel mb-4"><div className="d-flex justify-content-between align-items-center"><h2>{editingProject?"Edit project":"Create project record"}</h2><button className="btn btn-sm btn-outline-secondary" onClick={()=>{setProject(blankProject);setEditingProject("");}}>New</button></div><form onSubmit={saveProject}><div className="row g-3">{field("Project title","title",project.title,v=>setProject({...project,title:v}),{required:true})}{field("Category","category",project.category,v=>setProject({...project,category:v}),{required:true})}{field("Ward","ward",project.ward,v=>setProject({...project,ward:v}))}{field("Location","location",project.location,v=>setProject({...project,location:v}))}{field("Funding institution/source","funding_source",project.funding_source,v=>setProject({...project,funding_source:v}))}{field("Implementing agency","implementing_agency",project.implementing_agency,v=>setProject({...project,implementing_agency:v}))}{field("Budget (KES)","budget_kes",project.budget_kes,v=>setProject({...project,budget_kes:v}),{type:"number"})}{field("Budget note","budget_note",project.budget_note,v=>setProject({...project,budget_note:v}))}{field("Description","description",project.description,v=>setProject({...project,description:v}),{textarea:true,className:"col-12"})}{field("Evidence URL (HTTPS)","evidence_url",project.evidence_url,v=>setProject({...project,evidence_url:v}))}{field("Evidence label","evidence_label",project.evidence_label,v=>setProject({...project,evidence_label:v}))}<div className="col-md-6"><label className="form-label">Implementation status</label><select className="form-select" value={project.status} onChange={e=>setProject({...project,status:e.target.value})}><option value="proposed">Proposed</option><option value="ongoing">Ongoing</option><option value="completed">Completed</option><option value="delayed">Delayed</option></select></div></div><button className="btn btn-dark rounded-pill mt-3" disabled={busy}>{editingProject?"Save changes":"Create draft"}</button></form></div><div className="cms-panel"><h2>Project register</h2><div className="table-responsive"><table className="table align-middle"><thead><tr><th>Project</th><th>Status</th><th>Editorial</th><th>Actions</th></tr></thead><tbody>{projects.map(p=><tr key={p.id}><td><strong>{p.title}</strong><div className="small text-secondary">{p.ward} · {p.category}</div></td><td>{p.status}</td><td>{p.editorial_status}</td><td className="d-flex gap-2"><button className="btn btn-sm btn-outline-dark" onClick={()=>{setProject({...p,budget_kes:p.budget_kes||""});setEditingProject(p.id);window.scrollTo({top:0,behavior:"smooth"});}}>Edit</button>{p.editorial_status==="draft"||p.editorial_status==="rejected"?<button className="btn btn-sm btn-outline-primary" onClick={()=>editorial("project",p.id,"submit")}>Submit</button>:null}</td></tr>)}</tbody></table></div></div></>}
      {tab==="pages"&&<><div className="cms-panel mb-4"><div className="d-flex justify-content-between align-items-center"><h2>{editingPage?"Edit page":"Create website page"}</h2><button className="btn btn-sm btn-outline-secondary" onClick={()=>{setPage(blankPage);setEditingPage("");}}>New</button></div><form onSubmit={savePage}><div className="row g-3">{field("Page title","title",page.title,v=>setPage({...page,title:v}),{required:true})}{field("URL slug (lowercase-hyphenated)","slug",page.slug,v=>setPage({...page,slug:v}),{required:true})}{field("Short introduction","excerpt",page.excerpt,v=>setPage({...page,excerpt:v}),{className:"col-12",textarea:true,rows:2})}{field("Page content (plain text; separate paragraphs with blank lines)","body",page.body,v=>setPage({...page,body:v}),{className:"col-12",textarea:true,rows:9,maxLength:30000})}{field("SEO title","seo_title",page.seo_title,v=>setPage({...page,seo_title:v}))}{field("SEO description","seo_description",page.seo_description,v=>setPage({...page,seo_description:v}),{maxLength:320})}</div><button className="btn btn-dark rounded-pill mt-3" disabled={busy}>{editingPage?"Save page":"Create draft page"}</button></form></div><div className="cms-panel"><h2>Website pages</h2><div className="table-responsive"><table className="table align-middle"><thead><tr><th>Page</th><th>Status</th><th>Public URL</th><th>Action</th></tr></thead><tbody>{pages.map(p=><tr key={p.id}><td><strong>{p.title}</strong><div className="small text-secondary">/{p.slug}</div></td><td>{p.status}</td><td><a href={`/content/${p.slug}`} target="_blank">Preview</a></td><td className="d-flex gap-2"><button className="btn btn-sm btn-outline-dark" onClick={()=>{setPage(p);setEditingPage(p.id);window.scrollTo({top:0,behavior:"smooth"});}}>Edit</button>{p.status==="draft"||p.status==="rejected"?<button className="btn btn-sm btn-outline-primary" onClick={()=>editorial("page",p.id,"submit")}>Submit</button>:null}</td></tr>)}</tbody></table></div></div></>}
      {tab==="review"&&<div className="cms-panel"><h2>Editorial review queue</h2><p className="text-secondary">Reviewers may approve, reject or request changes. Publishers may publish approved items.</p>{submissions.length===0?<p className="text-secondary">No pending submissions.</p>:submissions.map(s=><div className="cms-review-row" key={s.id}><div><span className="badge text-bg-warning">{s.entity_type}</span><strong className="ms-2">{s.entity_id}</strong><div className="small text-secondary">Submitted by {s.submitter_name||"Staff"} · {new Date(s.created_at).toLocaleString("en-GB")}</div></div><div className="d-flex flex-wrap gap-2">{["admin","reviewer"].includes(role)&&<><button className="btn btn-sm btn-success" onClick={()=>editorial(s.entity_type,s.entity_id,"approve")}>Approve</button><button className="btn btn-sm btn-outline-danger" onClick={()=>editorial(s.entity_type,s.entity_id,"reject")}>Reject</button><button className="btn btn-sm btn-outline-secondary" onClick={()=>editorial(s.entity_type,s.entity_id,"request_changes")}>Request changes</button></>}{["admin","publisher"].includes(role)&&<button className="btn btn-sm btn-dark" onClick={()=>editorial(s.entity_type,s.entity_id,"publish")}>Publish approved</button>}</div></div>)}</div>}
      {tab==="media"&&<><div className="cms-panel mb-4"><h2>Upload media or supporting documents</h2><p className="text-secondary">Private Vercel Blob storage. Supported: JPG, PNG, WebP, AVIF, PDF and MP4; maximum 25 MB per file.</p><form onSubmit={upload} encType="multipart/form-data"><div className="row g-3"><div className="col-md-4"><label className="form-label">File category</label><select className="form-select" name="kind"><option value="media">Media asset</option><option value="document">Supporting document</option></select></div><div className="col-md-8"><label className="form-label">Title</label><input className="form-control" name="title" maxLength={180}/></div><div className="col-md-6"><label className="form-label">Caption / description</label><input className="form-control" name="description" maxLength={1000}/></div><div className="col-md-6"><label className="form-label">Alt text (media)</label><input className="form-control" name="alt_text" maxLength={300}/></div><div className="col-md-6"><label className="form-label">Document type</label><select className="form-select" name="document_type"><option value="supporting_evidence">Supporting evidence</option><option value="official_report">Official report</option><option value="financial_record">Financial record</option><option value="policy_document">Policy document</option></select></div><div className="col-md-6"><label className="form-label">Choose file</label><input className="form-control" type="file" name="file" required accept="image/jpeg,image/png,image/webp,image/avif,application/pdf,video/mp4"/></div></div><button className="btn btn-dark rounded-pill mt-3" disabled={busy}>Upload securely</button></form></div><div className="cms-panel"><h2>Stored files</h2><div className="table-responsive"><table className="table"><thead><tr><th>File</th><th>Type</th><th>Size</th><th>Added</th></tr></thead><tbody>{[...media,...documents].map((f:any)=><tr key={f.id}><td>{f.title}</td><td>{f.content_type}</td><td>{Math.round(Number(f.size_bytes)/1024)} KB</td><td>{new Date(f.created_at).toLocaleDateString("en-GB")}</td></tr>)}</tbody></table></div></div></>}
      {tab==="users"&&isAdmin&&<><div className="cms-panel mb-4"><h2>Create staff account</h2><form onSubmit={createUser}><div className="row g-3"><div className="col-md-4"><label className="form-label">Name</label><input className="form-control" name="name" required/></div><div className="col-md-4"><label className="form-label">Email</label><input className="form-control" name="email" type="email" required/></div><div className="col-md-4"><label className="form-label">Temporary password</label><input className="form-control" name="password" type="password" minLength={12} required/></div><div className="col-md-4"><label className="form-label">Role</label><select className="form-select" name="role"><option value="editor">Editor</option><option value="reviewer">Reviewer</option><option value="publisher">Publisher</option><option value="admin">Administrator</option></select></div></div><button className="btn btn-dark rounded-pill mt-3">Create account</button></form></div><div className="cms-panel"><h2>Staff access</h2>{users.map(u=><div className="cms-review-row" key={u.id}><div><strong>{u.name}</strong><div className="small text-secondary">{u.email}</div></div><div className="d-flex gap-2 align-items-center"><select className="form-select form-select-sm" value={u.role} onChange={e=>setUsers(old=>old.map(x=>x.id===u.id?{...x,role:e.target.value}:x))}><option value="admin">Admin</option><option value="editor">Editor</option><option value="reviewer">Reviewer</option><option value="publisher">Publisher</option></select><input className="form-check-input" type="checkbox" checked={u.active} onChange={e=>setUsers(old=>old.map(x=>x.id===u.id?{...x,active:e.target.checked}:x))}/><button className="btn btn-sm btn-outline-dark" onClick={()=>updateUser(u)} disabled={u.id===currentUserId}>Save</button></div></div>)}</div></>}
      {tab==="settings"&&isAdmin&&<div className="cms-panel"><h2>Website appearance & content</h2><p className="text-secondary">These values control the public portal's main title and introductory copy.</p><form onSubmit={saveSettings}><div className="row g-3">{field("Site title","siteTitle",settings.siteTitle,v=>setSettings({...settings,siteTitle:v}),{className:"col-12"})}{field("Homepage headline","heroTitle",settings.heroTitle,v=>setSettings({...settings,heroTitle:v}),{className:"col-12"})}{field("Homepage introduction","heroLead",settings.heroLead,v=>setSettings({...settings,heroLead:v}),{className:"col-12",textarea:true,rows:3})}{field("Footer note","footerNote",settings.footerNote,v=>setSettings({...settings,footerNote:v}),{className:"col-12",textarea:true,rows:2})}</div><button className="btn btn-dark rounded-pill mt-3" disabled={busy}>Save website settings</button></form></div>}
    </section>
  </div>;
}
