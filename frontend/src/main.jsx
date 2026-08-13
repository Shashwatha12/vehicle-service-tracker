import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import "./style.css";

const API=import.meta.env.VITE_API_URL||"http://localhost:5000";
function App(){
 const [vehicles,setVehicles]=useState([]),[q,setQ]=useState(""),[selected,setSelected]=useState(null);
 const [form,setForm]=useState({number:"",owner:"",model:"",year:""});
 const [service,setService]=useState({date:"",description:"",cost:""});
 const load=()=>fetch(`${API}/api/vehicles`).then(r=>r.json()).then(setVehicles);
 useEffect(load,[]);
 const save=async e=>{e.preventDefault(); await fetch(`${API}/api/vehicles${selected?"/"+selected.id:""}`,{method:selected?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)}); setSelected(null);setForm({number:"",owner:"",model:"",year:""});load()};
 const edit=v=>{setSelected(v);setForm({number:v.number,owner:v.owner,model:v.model,year:v.year})};
 const del=async id=>{if(confirm("Delete vehicle?")){await fetch(`${API}/api/vehicles/${id}`,{method:"DELETE"});load()}};
 const addService=async id=>{await fetch(`${API}/api/vehicles/${id}/services`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(service)});setService({date:"",description:"",cost:""});load()};
 const list=vehicles.filter(v=>(v.number+" "+v.owner+" "+v.model).toLowerCase().includes(q.toLowerCase()));
 return <div className="app"><h1>Vehicle Service Tracker</h1><p className="sub">Simple vehicle and service history management</p>
 <div className="grid">
 <section className="card"><h2>{selected?"Edit Vehicle":"Add Vehicle"}</h2><form onSubmit={save}>
 {["number","owner","model","year"].map(x=><input key={x} placeholder={x==="number"?"Vehicle Number":x[0].toUpperCase()+x.slice(1)} value={form[x]} onChange={e=>setForm({...form,[x]:e.target.value})} required/>)}
 <button>{selected?"Update":"Add Vehicle"}</button>{selected&&<button type="button" className="secondary" onClick={()=>{setSelected(null);setForm({number:"",owner:"",model:"",year:""})}}>Cancel</button>}
 </form></section>
 <section className="card"><h2>Search Vehicle</h2><input placeholder="Search number, owner or model..." value={q} onChange={e=>setQ(e.target.value)}/><div className="list">{list.map(v=><div className="vehicle" key={v.id}>
 <b>{v.number}</b><span>{v.model} • {v.owner} • {v.year}</span>
 <div><button onClick={()=>edit(v)}>Edit</button><button className="danger" onClick={()=>del(v.id)}>Delete</button></div>
 <details><summary>Service History ({v.services?.length||0})</summary>
 {(v.services||[]).map(s=><p className="history" key={s.id}>{s.date} — {s.description} — ₹{s.cost}</p>)}
 <div className="service"><input type="date" value={service.date} onChange={e=>setService({...service,date:e.target.value})}/><input placeholder="Service description" value={service.description} onChange={e=>setService({...service,description:e.target.value})}/><input type="number" placeholder="Cost" value={service.cost} onChange={e=>setService({...service,cost:e.target.value})}/><button onClick={()=>addService(v.id)}>Record Service</button></div>
 </details></div>)}</div></section></div></div>
}
createRoot(document.getElementById("root")).render(<App/>);