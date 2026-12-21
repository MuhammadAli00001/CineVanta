/* Local browser simulation only. No requests, sign-in, real tickets or payments. */
window.CineVantaDemo = (() => {
  const KEY='cinevanta.public-demo.tickets.v1';
  let memory=[];
  const catalogue=window.CineVantaCatalogue;
  const read=()=>{
    try { const data=JSON.parse(sessionStorage.getItem(KEY)||'[]');return Array.isArray(data)?data:[]; }
    catch {return memory.slice();}
  };
  const save=tickets=>{memory=tickets;try{sessionStorage.setItem(KEY,JSON.stringify(tickets));}catch{/* Session storage can be restricted in file previews. */}};
  const seatsFor=show=>Array.from({length:show.rows*show.cols},(_,i)=>String.fromCharCode(65+Math.floor(i/show.cols))+(i%show.cols+1));
  const occupiedFor=show=>[...new Set([...['A2','A6','C4','D8'],...read().filter(b=>b.status==='reserved'&&b.showId===show.id).flatMap(b=>Array.isArray(b.seats)?b.seats:[])])];
  const shows=(movieId,cinemaId,date)=>{
    if(!catalogue.movies.some(m=>m.id===movieId&&m.now)||!catalogue.cinemas.some(c=>c.id===cinemaId)||!/^\d{4}-\d{2}-\d{2}$/.test(date))return [];
    return ['12:30','15:15','18:00','20:45'].map((time,i)=>{
      const show={id:`sample-${movieId}-${cinemaId}-${date}-${i}`,movieId,cinemaId,date,time,format:'2D',price:800,screen:'Screen 1',rows:5,cols:8};
      return {...show,occupied:occupiedFor(show).length};
    });
  };
  const getSeats=show=>({show,seats:seatsFor(show),occupied:occupiedFor(show)});
  function reserve(show,selected){
    const movie=catalogue.movies.find(m=>m.id===show.movieId),cinema=catalogue.cinemas.find(c=>c.id===show.cinemaId);
    if(!movie||!cinema||!Array.isArray(selected)||selected.length<1||selected.length>6||new Set(selected).size!==selected.length||selected.some(s=>!seatsFor(show).includes(s)||occupiedFor(show).includes(s)))throw Error('A selected sample seat is unavailable. Please choose another seat.');
    const ref='DEMO-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
    const entry={ref,showId:show.id,movie:movie.title,cinema:cinema.name,date:show.date,time:show.time,screen:show.screen,seats:selected.slice(),total:show.price*selected.length,status:'reserved'};
    save([entry,...read()]); return entry;
  }
  function cancel(ref){save(read().map(b=>b.ref===ref?{...b,status:'cancelled'}:b));}
  return Object.freeze({shows,getSeats,reserve,list:read,cancel});
})();
