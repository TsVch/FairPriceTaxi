import React, { useEffect, useState } from 'react';

const API = 'http://localhost:4000/api';

export function App({ socket }: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [tab, setTab] = useState<'passenger'|'driver'|'admin'>('passenger');
  const [form, setForm] = useState({ pickup:'', destination:'', tariff:'economy', distanceKm:10, durationMin:20});
  const [estimate, setEstimate] = useState<any>(null);
  const [addresses, setAddresses] = useState<string[]>([]);
  const [admin, setAdmin] = useState<any>({ speedMultiplier:1, ktodOverride:null, tariffs:{} });

  useEffect(() => {
    fetch(`${API}/orders`).then(r=>r.json()).then(setOrders);
    fetch(`${API}/admin/settings`).then(r=>r.json()).then(setAdmin);
    socket.on('order_created', (o:any)=>setOrders((prev)=>[o,...prev]));
    socket.on('order_status_changed', (u:any)=>setOrders((prev)=>prev.map(o=>o.id===u.id?u:o)));
    socket.on('trip_update', (u:any)=>setOrders((prev)=>prev.map(o=>o.id===u.id?u:o)));
    return () => { socket.off('order_created'); socket.off('order_status_changed'); socket.off('trip_update'); };
  }, []);

  const searchAddr = (q:string) => fetch(`${API}/addresses?q=${encodeURIComponent(q)}`).then(r=>r.json()).then(setAddresses);
  const calc = async () => setEstimate(await (await fetch(`${API}/estimate`, {method:'POST',headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)})).json());
  const order = async () => { await fetch(`${API}/orders`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form, estimateFare:estimate?.fare})}); };
  const status = async (id:string, s:string) => fetch(`${API}/orders/${id}/status`, {method:'POST',headers:{'Content-Type':'application/json'}, body:JSON.stringify({status:s})});
  const tick = async (id:string) => fetch(`${API}/orders/${id}/tick`, {method:'POST'});

  return <div className='wrap'>
    <h1>Ride MVP</h1>
    <div><button onClick={()=>setTab('passenger')}>Passenger</button><button onClick={()=>setTab('driver')}>Driver</button><button onClick={()=>setTab('admin')}>Admin</button></div>
    {tab==='passenger' && <section>
      <h2>Passenger UI</h2>
      <input placeholder='pickup' value={form.pickup} onChange={e=>{setForm({...form,pickup:e.target.value});searchAddr(e.target.value)}} />
      <input placeholder='destination' value={form.destination} onChange={e=>{setForm({...form,destination:e.target.value});searchAddr(e.target.value)}} />
      <small>{addresses.join(' | ')}</small>
      <select value={form.tariff} onChange={e=>setForm({...form,tariff:e.target.value})}><option>economy</option><option>comfort</option><option>business</option></select>
      <input type='number' value={form.distanceKm} onChange={e=>setForm({...form,distanceKm:Number(e.target.value)})} />
      <input type='number' value={form.durationMin} onChange={e=>setForm({...form,durationMin:Number(e.target.value)})} />
      <button onClick={calc}>Estimate</button><button onClick={order} disabled={!estimate}>Order</button>
      {estimate && <div>Estimation: {estimate.fare} (Ktod {estimate.ktod})</div>}
      <ul>{orders.slice(0,3).map(o=><li key={o.id}>{o.status} | meter {o.fareReal}</li>)}</ul>
    </section>}
    {tab==='driver' && <section><h2>Driver UI</h2>
      {orders.map(o=><div key={o.id} className='card'>#{o.id.slice(0,6)} {o.pickup}→{o.destination} [{o.status}]
      <div>
        <button onClick={()=>status(o.id,'accepted')}>accept</button>
        <button onClick={()=>status(o.id,'rejected')}>reject</button>
        <button onClick={()=>status(o.id,'arrived')}>arrived</button>
        <button onClick={()=>status(o.id,'in_trip')}>start trip</button>
        <button onClick={()=>tick(o.id)}>tick meter</button>
        <button onClick={()=>status(o.id,'completed')}>end trip</button>
      </div></div>)}
    </section>}
    {tab==='admin' && <section><h2>Admin</h2>
      <label>Speed 1-5 <input type='number' min={1} max={5} value={admin.speedMultiplier} onChange={e=>setAdmin({...admin,speedMultiplier:Number(e.target.value)})}/></label>
      <label>Ktod override <input type='number' step='0.1' value={admin.ktodOverride ?? ''} onChange={e=>setAdmin({...admin,ktodOverride:e.target.value?Number(e.target.value):null})}/></label>
      <button onClick={async()=>{await fetch(`${API}/admin/settings`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(admin)});}}>Save admin settings</button>
      <pre>{JSON.stringify(admin.tariffs,null,2)}</pre>
    </section>}
  </div>
}
