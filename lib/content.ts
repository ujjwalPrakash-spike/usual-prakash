export type Room = { href: string; name: string; descriptor: string; number: string; color: string };
export const rooms: Room[] = [
  {href:'/notebook', name:'Writing', descriptor:'Diary entries, essays and short thoughts.', number:'01', color:'#f5dadf'},
  {href:'/cinema', name:'Movies', descriptor:'Films, reviews and watchlists.', number:'02', color:'#e8cdd4'},
  {href:'/garage', name:'Racing', descriptor:'Sim racing, cars and circuits.', number:'03', color:'#d6e2dd'},
  {href:'/workbench', name:'Software', descriptor:'Side projects and things I build.', number:'04', color:'#e7ddea'},
  {href:'/frames', name:'Art', descriptor:'Photography and art from around the web.', number:'05', color:'#d6e4eb'},
  {href:'/shelf', name:'Links', descriptor:'Interesting websites worth visiting.', number:'06', color:'#ecdfc9'},
];
export type Asset = {title?:string;src:string; alt:string; credit:string; source:string; width:number; height:number};
export const art = {
  clouds:{src:'/images/cotton-candy-cloud.jpg',alt:'A rose-colored cloud floating across a pale blue sky',credit:'eberhard grossgasteiger / Pexels',source:'https://www.pexels.com/photo/clouds-1612432/',width:1000,height:667},
  dusk:{src:'/images/pink-cloudscape.jpg',alt:'Soft blue and lavender clouds under a pink evening sky',credit:'Natalia García Prieto / Pexels',source:'https://www.pexels.com/photo/clouds-under-pink-sky-13367878/',width:1000,height:687},
  flowers:{src:'/images/instant-film-flowers.jpg',alt:'An instant-film photograph of pink flowers set against a saturated blue sky',credit:'Lisa Fotios / Pexels',source:'https://www.pexels.com/photo/pink-flowers-on-an-instant-film-7819716/',width:798,height:1000},
  field:{src:'/images/pink-flowers-hillside.jpg',alt:'A sloping field covered in small pink flowers under a blue sky',credit:'Duc Nguyen / Pexels',source:'https://www.pexels.com/photo/blooming-field-of-pink-flowers-under-blue-sky-28990136/',width:768,height:512},
  cars:{src:'/images/pastel-cars.jpg',alt:'A row of vintage pastel-colored cars beside the sea',credit:'Tanya Barrow / Unsplash',source:'https://unsplash.com/photos/row-of-vintage-pastel-cars-by-the-water-ZrzygvnLl3s',width:1000,height:663},
  print:{title:'Cherry Blossoms at Arashiyama (c. 1834)',src:'/images/hiroshige-cherry.jpg',alt:'Hiroshige woodblock print of cherry blossoms and a boat on a blue river',credit:'Utagawa Hiroshige / The Met, Public Domain',source:'https://www.metmuseum.org/art/collection/search/36515',width:768,height:498},
  blossom:{title:'Viewing Cherry Blossoms (1790)',src:'/images/blossom-print.jpg',alt:'An antique woodblock print of people gathered to view cherry blossoms',credit:'Kitagawa Utamaro / The Met, Public Domain',source:'https://www.metmuseum.org/art/collection/search/37337',width:768,height:534},
  poem:{title:'Poem by the Monk Sosei (c. 1767–68)',src:'/images/spring-poem.jpg',alt:'An antique Japanese print of two figures walking beneath an umbrella',credit:'Suzuki Harunobu / The Met, Public Domain',source:'https://www.metmuseum.org/art/collection/search/45066',width:569,height:768},
  cinema:{src:'/images/empty-theater-unsplash.jpg',alt:'Rows of empty cinema seats outlined in red light',credit:'Quentin Baret / Unsplash',source:'https://unsplash.com/photos/rows-of-empty-red-theater-seats-in-darkness-sxIgttmk0AY',width:1000,height:667},
  racing:{src:'/images/vintage-racing-unsplash.jpg',alt:'A vintage racing car captured in monochrome motion blur',credit:'Jeff Cooper / Unsplash',source:'https://unsplash.com/photos/vintage-car-driving-on-a-track-with-motion-blur-hLiVn1ob7qg',width:1000,height:667},
  desk:{src:'/images/late-night-desk-pexels.jpg',alt:'A late-night desk and glowing monitor showing one in the morning',credit:'Julien Bachelet / Pexels',source:'https://www.pexels.com/photo/black-digital-alarm-clock-at-1-00-880989/',width:1000,height:667},
  road:{src:'/images/empty-road-unsplash.jpg',alt:'An empty blue-black road lit by a succession of streetlights',credit:'Ivan Baton / Unsplash',source:'https://unsplash.com/photos/empty-road-illuminated-by-streetlights-at-night-rPPs7ZEiGzg',width:667,height:1000},
} satisfies Record<string,Asset>;
export type Resource = { title:string; domain:string; url:string; description:string; category:'Look'|'Watch'|'Play'|'Make'|'Drive' };
export const resources: Resource[] = [
  {title:'The Public Domain Review',domain:'publicdomainreview.org',url:'https://publicdomainreview.org/',description:'Public-domain art, historical illustrations and manuscripts.',category:'Look'},
  {title:'WindowSwap',domain:'window-swap.com',url:'https://www.window-swap.com/',description:'Watch videos of the view from windows around the world.',category:'Look'},
  {title:'Film Grab',domain:'film-grab.com',url:'https://film-grab.com/',description:'A searchable collection of film stills.',category:'Watch'},
  {title:'RacingCircuits.info',domain:'racingcircuits.info',url:'https://www.racingcircuits.info/',description:'Track maps and the history of racing circuits worldwide.',category:'Drive'},
  {title:'Codrops',domain:'tympanus.net',url:'https://tympanus.net/codrops/',description:'Creative web design tutorials and frontend experiments.',category:'Make'},
  {title:'The Pudding',domain:'pudding.cool',url:'https://pudding.cool/',description:'Interactive data-driven essays.',category:'Look'},
  {title:'Neal.fun',domain:'neal.fun',url:'https://neal.fun/',description:'Playful interactive experiments and browser games.',category:'Play'},
  {title:'The Creative Independent',domain:'thecreativeindependent.com',url:'https://thecreativeindependent.com/',description:'Interviews and practical advice from artists and creative people.',category:'Make'},
];
export type Note = {slug:string; status:'draft'|'published'; topic?:'Writing'|'Movies'|'Racing'|'Software'; kind:string; title:string; intro:string; body:string[]; accent:string; image?:Asset};
export const notes: Note[] = [
  {slug:'beautifully-unimportant',status:'draft',kind:'Essay',title:'Why hobbies matter',intro:'A short essay about doing things just for enjoyment.',accent:'rose',body:[
    'There is a peculiar expectation that every hour of the day ought to have an output. Reading becomes learning, walking becomes a wellness activity, hobbies become something to put on a résumé.',
    'But there should be space for the beautifully unimportant: a conversation that wanders into nonsense, a picture of the sky, a movie that makes the walk home feel different.',
    'This corner of the internet is an experiment in keeping some of those things. Nothing about it has to be efficient. It just has to be worth noticing.'
  ]},
  {slug:'computer-personality',status:'draft',kind:'Fragment',title:'Building things for fun',intro:'A short thought about making side projects.',accent:'lavender',body:[
    'Build a little website. Make a button that is enjoyable to press. Spend an irresponsible amount of time choosing the right shade of pink.',
    'Not every project needs a market. Some of them are reminders that making things can be pleasurable even when nobody asks you to make them.'
  ]},
  {slug:'things-without-posts',status:'draft',kind:'List',title:'Four small observations',intro:'A list of everyday thoughts.',accent:'blue',body:[
    'A conversation is often best just after someone says they should probably leave.',
    'There is a particular joy in an impractically long way home.',
    'A good movie can turn a normal street into closing credits.',
    '“Quickly” has never made an estimate more accurate.'
  ]},
];

export const resourceTopics: Record<Resource['category'], string> = {
  Look:'Art', Watch:'Movies', Play:'Games', Make:'Software', Drive:'Racing'
};
export type Entry = {
  id:string; title:string; description:string; topic:string; type:'Draft'|'Post'|'Collection'|'Project'|'Website';
  href:string; external?:boolean;
};
export const archiveEntries:Entry[] = [
  {id:'usual-site', title:'usual_prakash', description:'The Next.js source code for this personal website.', topic:'Software',type:'Project',href:'/workbench#projects'},
  {id:'woodblock-prints',title:'Japanese woodblock prints',description:'Three public-domain prints from The Metropolitan Museum of Art.',topic:'Art',type:'Collection',href:'/frames#prints'},
  {id:'photographs',title:'Photography from around the web',description:'A small collection of credited photographs.',topic:'Art',type:'Collection',href:'/frames#photos'},
  ...resources.map((resource):Entry=>({id:resource.domain,title:resource.title,description:resource.description,topic:resourceTopics[resource.category],type:'Website',href:resource.url,external:true})),
  ...notes.map((note):Entry=>({id:note.slug,title:note.title,description:note.intro,topic:note.topic??'Writing',type:note.status==='draft'?'Draft':'Post',href:'/notebook/'+note.slug})),
];
export const discoverableEntries=archiveEntries.filter(entry=>entry.type!=='Draft');
