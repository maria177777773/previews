function bookTerm(now){
  const values=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Moscow',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,+x.value]));
  const last=new Date(Date.UTC(values.year,values.month+3,0)).getUTCDate();
  const next=new Date(Date.UTC(values.year,values.month+2,Math.min(last,values.day)));
  return {days:(next-Date.UTC(values.year,values.month-1,values.day))/86400000,next};
}
function bookDate(now){
  const {next}=bookTerm(now);
  return next.getUTCDate()+' '+['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][next.getUTCMonth()]+' '+next.getUTCFullYear()+' года';
}
(()=>{
const get=id=>document.getElementById(id);
get('edit').onclick=()=>{get('fields').hidden=false;get('ready').hidden=true;get('person').focus()};
})();
