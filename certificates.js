(()=>{
 const filters=document.querySelectorAll('.filters button')
 const cards=document.querySelectorAll('.credential')
 for(const filter of filters)filter.onclick=()=>{
   for(const button of filters)button.setAttribute('aria-pressed',button===filter)
   let shown=0
   for(const card of cards){
    card.hidden=!!filter.dataset.issuer&&card.dataset.issuer!==filter.dataset.issuer
    if(!card.hidden)shown++
   }
   document.querySelector('#cert-count').textContent=shown+' of '+cards.length+' certificates'
 }
})()
