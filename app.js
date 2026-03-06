let cl=console.log

let spreadDiv=document.getElementById("spread")
 cl(spreadDiv)

let spreadText=[...spreadDiv.innerText]


let spannerAdd=spreadText.map(t=>`<span>${t}</span>`)
spreadDiv.innerHTML=spannerAdd.join(" ")


