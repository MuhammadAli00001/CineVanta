/* Fictional catalogue for the static portfolio edition. No production data. */
window.CineVantaCatalogue = (() => {
  const film=(id,title,genre,lang,date,now=false,description='',featured=false)=>({
    id,title,poster:`assets/poster-${id}.jpg`,genre,lang,date,now,desc:description,
    ...(featured ? {art:`assets/banner-${id}.jpg`,journalArt:`assets/banner-${id}.jpg`,trailer:true} : {})
  });
  const movies=[
    film('nightfall','Nightfall: Afterlight','Action · Sci-fi','English','Demo release',true,'A lone traveler crosses a rain-soaked city in search of the light that could change its future.',true),
    film('dunes','The Amber Frontier','Sci-fi · Adventure','English','Demo release',true,'Across a vast desert, an expedition uncovers the echoes of a lost civilization.',true),
    film('letters','Letters at Dusk','Drama','Urdu','Demo release',true,'Two lives intersect at a quiet cafe as an unexpected letter changes the course of their evening.'),
    film('wild','Beyond the Wild','Action · Adventure','English','Coming soon',false,'A group of explorers discovers a mysterious gateway deep in the jungle.',true),
    film('sunrise','Sunrise Kingdom','Animation · Family','English','January · Demo'),
    film('clouds','Cloudbound','Animation · Family','English','January · Demo'),
    film('hollow','The Hollow Crown','Fantasy · Adventure','English','February · Demo'),
    film('frost','Frostbound','Animation · Family','English','February · Demo'),
    film('harbor','Harbor of Stars','Animation · Family','English','March · Demo'),
    film('signal','Signal from Orion','Sci-fi · Adventure','English','May · Demo'),
    film('mirror','The Mirror Room','Drama','Other','Coming soon'),
    film('return','A Quiet Return','Drama','English','Coming soon'),
    film('rhythm','Rhythm City','Music','Other','Coming soon'),
    film('gilded','The Gilded Hour','Thriller','English','Coming soon'),
    film('crossing','The Crossing','Action','English','Coming soon'),
    film('echo','Echo Protocol','Thriller','English','Coming soon'),
    film('midnight','Midnight Reverie','Horror','English','Coming soon'),
    film('lasttrain','The Last Train','Thriller','English','Coming soon')
  ];
  const cinemas=[
    {id:'demo-park',name:'CineVanta Parkside',city:'Lahore',address:'Fictional cinema · Parkside district',formats:'2D · 3D',pin:[29,61]},
    {id:'demo-plaza',name:'CineVanta Plaza',city:'Lahore',address:'Fictional cinema · Central district',formats:'2D',pin:[55,32]},
    {id:'demo-riverside',name:'CineVanta Riverside',city:'Lahore',address:'Fictional cinema · Riverside district',formats:'2D',pin:[78,57]},
    {id:'demo-central',name:'CineVanta Central',city:'Sargodha',address:'Fictional cinema · Central district',formats:'2D',pin:[51,49]}
  ];
  return {movies,cinemas};
})();
