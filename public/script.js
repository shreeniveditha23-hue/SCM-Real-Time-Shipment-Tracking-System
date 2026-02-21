async function addShipment(){
 await fetch("/add-shipment",{
   method:"POST",
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({
     origin: origin.value,
     destination: destination.value
   })
 });
 load();
}

async function updateStatus(id){
 const status = prompt("New Status:");
 await fetch("/update-status",{
   method:"POST",
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id, status})
 });
 load();
}

async function load(){
 const res = await fetch("/shipments");
 const data = await res.json();

 list.innerHTML = data.map(s =>
   `<li>${s.origin} → ${s.destination} | ${s.status}
   <button onclick="updateStatus(${s.id})">Update</button></li>`
 ).join("");
}

load();