import {VIDEO} from '../config/video';

export type Caption={start:number;end:number;text:string};
// Subtitle windows are re-timed by word count to fit the supplied 88.45-second VO.
const LINES=[
 'Jauh sebelum manusia mengenal langit, sebelum lautan terbentuk, bahkan sebelum Bumi memiliki nama... ada sebuah awan raksasa yang mengambang di ruang angkasa.',
 'Di dalamnya tersimpan bahan-bahan yang suatu hari akan membentuk sebuah dunia.',
 'Gravitasi mulai menarik gas dan debu menuju pusatnya. Awan perlahan runtuh, berputar semakin cepat, dan membentuk piringan kosmik.',
 'Di pusat piringan, tekanan dan suhu terus meningkat. Hingga akhirnya, reaksi fusi nuklir dimulai.',
 'Sebuah bintang baru telah lahir.',
 'Matahari.',
 'Namun, kisahnya belum selesai. Di sekeliling Matahari, partikel-partikel kecil mulai saling bertabrakan dan bergabung.',
 'Dari debu menjadi kerikil. Dari kerikil menjadi batuan raksasa. Hingga terbentuk calon-calon planet.',
 'Ruang angkasa saat itu bukan tempat yang tenang.',
 'Benda-benda langit saling berinteraksi, bertabrakan, dan berubah.',
 'Selama jutaan tahun, dunia-dunia baru perlahan mengambil bentuk.',
 'Di antara dunia yang terbentuk, ada satu planet berbatu yang kelak menjadi rumah bagi kehidupan.',
 'Bumi.',
 'Perjalanannya masih panjang. Permukaannya berubah, atmosfer berkembang, dan pada akhirnya sebuah dunia yang kita kenal mulai terbentuk.',
 'Ketika kita melihat langit malam, kita sebenarnya sedang melihat sebagian kecil dari kisah yang jauh lebih besar.',
 'Kita hidup di sebuah planet yang terbentuk dari materi kosmik yang telah menempuh perjalanan miliaran tahun.',
 'Ini bukan sekadar kisah tentang lahirnya sebuah planet.',
 'Ini adalah kisah tentang asal-usul rumah kita.',
];

const GAP_FRAMES=4;
const MIN_LINE_FRAMES=42;
const START_FRAME=12;
const END_MARGIN_FRAMES=6;
const wordCounts=LINES.map((line)=>line.trim().split(/\s+/).length);
const speechFrames=VIDEO.durationInFrames-START_FRAME-END_MARGIN_FRAMES-GAP_FRAMES*(LINES.length-1);
const durationAtRate=(rate:number)=>wordCounts.map((count)=>Math.max(MIN_LINE_FRAMES,Math.round(count*rate)));
let low=0;
let high=speechFrames;
for(let i=0;i<40;i++){
 const mid=(low+high)/2;
 const used=durationAtRate(mid).reduce((sum,frames)=>sum+frames,0);
 if(used>speechFrames)high=mid;else low=mid;
}
const durations=durationAtRate(low);
durations[durations.length-1]+=speechFrames-durations.reduce((sum,frames)=>sum+frames,0);

let cursor=START_FRAME;
export const CAPTIONS:Caption[]=LINES.map((text,index)=>{
 const start=cursor;
 const end=start+durations[index];
 cursor=end+GAP_FRAMES;
 return {start,end,text};
});
