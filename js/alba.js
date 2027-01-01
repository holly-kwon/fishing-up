/* 마을알바 미니게임 (2026-12-28): 물고기 카드 3장 맞추기. 1판부터 이어지고 10판마다 배경·음악·물고기가 바뀜.
   게임 화면(app.js)과 분리된 화면이라 window.FAlba.mount(자리, 설정) 으로 붙이고, 돌려받은 함수로 뗀다.
   그림은 섀도 DOM 안에 그려서 게임 스타일과 서로 안 섞인다.
   설정 o: { n 다음 판, energy() 지금 에너지 { e, at 다음 1이 차는 시각 }, coin, open 깬 마을 수(1부터), road 지금까지 한 알바 마을들, bg 마을 번호→배경 주소, coinImg, pieceImg,
            onWin(N) 성공 저장, onSpend(코인) 코인 쓰기, onClose() 나가기 }
   일당: 1묶음 500, 묶음마다 +100, 12묶음부터 1,600. 아이템은 일당의 절반. 에너지(EN): 최대 120, 10분에 1, 성공하면 30, 하루 한 번 무료 30
   special() 오늘 특별알바를 할 수 있나, onSpecialGo() 시작해서 오늘 기회를 씀, onSpecial(돈) 성공해서 돈 받기
   free() 오늘 무료 에너지를 받을 수 있나, onFree() 받기, onCharge(코인) 에너지 30 코인 충전 (가격은 일당 1.5배), onChgUse() 충전한 판 시작해 에너지 30 사용 (다시 하기 없음) */
(() => {
"use strict";
/*LOGIC*/
/* 난이도표: k 물고기 종류, n 카드 수(3의 배수), z 겹친 층, w·h 판 크기(칸), s 양옆 뒤집힌 더미 한 줄 장수, cap 정답 길에서 칸을 몇 개까지 쓰게 할지 */
const ST=[
 {k:3,n:12,z:2,w:4,h:3,s:0,cap:3},
 {k:4,n:21,z:2,w:4,h:4,s:0,cap:4},
 {k:5,n:30,z:3,w:5,h:4,s:0,cap:4},
 {k:7,n:39,z:3,w:5,h:5,s:0,cap:5},
 {k:8,n:51,z:4,w:6,h:5,s:3,cap:5},
 {k:9,n:57,z:4,w:6,h:5,s:4,cap:5},
 {k:10,n:66,z:4,w:6,h:6,s:5,cap:6},
 {k:11,n:81,z:5,w:7,h:6,s:6,cap:6},
 {k:12,n:90,z:5,w:7,h:6,s:7,cap:6},
 {k:14,n:105,z:5,w:7,h:6,s:8,cap:6}];
/* 10번째 판마다 나오는 모양 */
const SH=[
 {n:"물고기",m:["..XX...",".XXXX.X","XXXXXXX","XXXXXXX",".XXXX.X","..XX..."]},
 {n:"하트",m:[".XX.XX.","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."]},
 {n:"왕관",m:["X..X..X","XX.X.XX","XXXXXXX","XXXXXXX","XXXXXXX"]},
 {n:"돛단배",m:["...XX..","..XXX..",".XXXX..","...X...","XXXXXXX","XXXXXXX",".XXXXX."]},
 {n:"별",m:["...X...","..XXX..","XXXXXXX",".XXXXX.",".XXXXX.","XXX.XXX","X.....X"]},
 {n:"보석",m:[".XXXXX.","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."]}];
const BMAX=11,bun=N=>Math.floor((N-1)/10),pos=N=>(N-1)%10;
/* 특수 카드 (2026-12-28): 10판 묶음마다 하나씩 새로 나오고 8묶음부터 섞임. 값은 [묶음 첫 판, 마지막 판] 개수
   rope 묶인 카드(바로 옆 카드를 누르면 그 하나만 풀림. 왼쪽인지 오른쪽인지는 판마다 바뀜(C.dir). 2026-12-29 전에는 세 장 맞출 때마다 하나씩이라 너무 어려웠음) · ice 얼음(드러난 얼음 중 한 장씩만, 다른 카드를 세 번 누르면 깨짐. 여러 장이 같이 깨지면 안 됨(사용자). 2026-12-29 전에는 두 번 눌러 담기라 난이도가 전혀 없었음) · bomb 폭탄(숫자가 0이 되기 전에 담기)
   q 물음표(담아야 보임) · pop 중간에 튀어나오는 세 장(묶음 수. 서로 다른 물고기라 바로 못 맞추고 아래 카드를 덮음. 2026-12-29 전에는 같은 물고기 세 장이라 오히려 쉬웠음) · ord 손님 주문 */
const GM={rope:[3,7],ice:[6,12],bomb:[1,3],q:[2,5],pop:[1,3],ord:[3,3]};
/* 순서는 쉬운 카드부터 (2026-12-29, 같은 판 크기로 재 본 성공률: 없음 80, 주문 80(팁을 주는 덤), 폭탄 78, 튀어나오는 76, 얼음 76, 밧줄 71, 물음표 65) */
const GB=[[],["ord"],["bomb"],["pop"],["ice"],["rope"],["q"],["ice","bomb"],["rope","pop","ord"],["ice","rope","pop"],["q","bomb"],["rope","q"]];
function gims(N){
  const b=bun(N),q=pos(N);let L=b<GB.length?GB[b]:GB[7+(b-7)%5];
  /* 타임어택 판에는 폭탄·주문 대신 얼음(얼음이 나오기 전 묶음은 빼기만) */
  if(q===9)L=L.map(k=>k==="bomb"||k==="ord"?(b<4?"":"ice"):k).filter(Boolean).filter((k,i,a)=>a.indexOf(k)===i);
  const f={};for(const k of L){const[a,z]=GM[k];f[k]=Math.max(1,Math.round((a+(z-a)*q/9)*(L.length>1&&k!=="ord"?.7:1)))}
  return f;
}
/* 1~10단계 난이도 (10판 묶음별, ST의 몇 번째인지). 2026-12-29 자동으로 수천 판 돌려 맞춘 값: 도구 없이 깨는 비율이 묶음 첫 단계 약 90~100%에서
   9단계로 갈수록 고르게 내려가고(첫 묶음 약 80%, 12묶음 약 40%) 묶음이 갈수록 전체가 낮아짐. 마지막 칸은 10단계 타임어택(시간은 빼고 9단계와 비슷하게). 카드 수와 종류도 뒤로 갈수록 안 줄어드는 쪽으로 고름.
   13~17번째 줄은 121단계부터 다섯 묶음씩 되풀이. 특수 카드 규칙이나 개수(GM·GB)를 바꾸면 이 값도 다시 재야 함 */
const DT=[
 [0,0,1.6,2.6,2.6,3,2.8,2.8,4.4,6.4],
 [0,1.6,2.4,2.4,2.4,3,2.8,4.4,4.4,6.4],
 [1,2,2.4,2.4,2.4,3,2.8,4.4,4.4,6.8],
 [2.2,2.2,2.6,2.6,2.6,2.4,2.8,3,5.2,7],
 [0.6,0.6,2.2,2.2,2.2,2,1.6,1.6,3.2,6.6],
 [1,1.6,1.6,3.2,3.2,3.2,3,3,4.4,7.2],
 [1.6,1.6,2,2.4,2.6,2.8,3,3,3.6,4.8],
 [2,2,2,2.6,3,3,3,4,3.8,7.2],
 [1.6,2,2,3.2,4.4,4.4,4.4,6.4,6.4,7.2],
 [2,2,2.6,2.6,2.4,2.4,3,4,6.2,7.6],
 [1.6,2,2.6,2.6,2.8,2.8,4.4,4.4,6.4,6],
 [1.6,1.6,1.6,2.4,3,3,3,4,5.2,6.4],
 [1.6,2.4,3,3,4.4,4,4,4.8,6,7.6],
 [1.6,2.6,2.6,3,3,3.8,4,4.6,5.6,7.2],
 [2,2,2.4,2.4,2.8,3,2.8,3.8,4.6,7.6],
 [1.6,2,2.6,3,3,3.6,4.4,4.4,6.4,6.6],
 [1.6,1.6,2.6,2.6,2.8,3,4.4,4.4,5.2,6.4]];
/* 타임어택 제한 시간(초) */
const limit=(o,b)=>Math.round(((o.n+3*(o.f.pop||0))*(2.5-.06*b)+(o.f.ice||0)*.5)*.7/10)*10;
/* N번째 판의 난이도 */
function spec(N){
  const b=Math.min(BMAX,bun(N)),q=pos(N),u=bun(N),d=DT[u<12?u:12+(u-12)%5][q],i=Math.min(8,Math.floor(d)),f=d-i,A=ST[i],B=ST[i+1],L=(k,g=Math.round)=>g(A[k]+(B[k]-A[k])*f);
  const o={k:L("k"),n:3*Math.round((A.n+(B.n-A.n)*f)/3),z:L("z"),w:L("w",Math.ceil),h:L("h",Math.ceil),s:L("s"),cap:L("cap")};
  o.f=gims(N);
  if(q===9){const g=SH[bun(N)%SH.length];o.m=g.m;o.w=7;o.h=g.m.length;o.nm=g.n;o.sec=limit(o,b)/* 타임어택: 카드 한 장에 2.5초(묶음마다 조금씩 줄어 12묶음은 약 1.84초)에서 30% 줄임 (2026-12-29 사용자가 정함. 3분 30초 판을 1분 20초에 깸) */}
  return o;
}
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const hit=(a,b)=>Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2;
/* 좌우가 같은 모양으로 층층이 쌓음. 위층은 반 칸 어긋나고, 아래에 받쳐 주는 카드가 있어야 놓임 */
function shape(o){
  if(o.m){
    const need=o.n-o.s*2,L=[],on=(x,y)=>o.m[y]?.[x]==="X";
    for(let z=0;z<14&&L.length<need;z++){
      const d=z%2,sp=[];
      for(let y=0;y<o.h-d;y++)for(let x=0;x<o.w-d;x++){
        if(d?!(on(x,y)&&on(x+1,y)&&on(x,y+1)&&on(x+1,y+1)):!on(x,y))continue;
        const p={x:2*x+d,y:2*y+d,z};if(!z||L.some(c=>c.z===z-1&&hit(c,p)))sp.push({p,r:Math.random()});
      }
      sp.sort((a,b)=>a.r-b.r);
      const lim=z?Math.ceil(sp.length*.8):sp.length;
      for(const s of sp.slice(0,lim))if(L.length<need)L.push(s.p);
    }
    for(let g=0;g<2;g++)for(let i=0;i<o.s;i++)L.push({g:g+1,i,z:i});
    return L.map((c,id)=>({...c,id,t:-1,at:"board"}));
  }
  const need=o.n-o.s*2,L=[];
  let wt=0;for(let z=0;z<o.z;z++)wt+=o.z-z*.55;
  let left=need;
  for(let z=0;z<o.z&&left>0;z++){
    const d=z%2,W=o.w-d,H=o.h-d,sp=[];
    for(let y=0;y<H;y++)for(let x=0;x<Math.ceil(W/2);x++){
      const p={x:2*x+d,y:2*y+d,z};
      if(!z||L.some(c=>c.z===z-1&&hit(c,p)))sp.push({p,q:{x:2*(W-1-x)+d,y:p.y,z},r:Math.abs(x-(W-1)/2)+Math.abs(y-(H-1)/2)+Math.random()*2.6});
    }
    sp.sort((a,b)=>a.r-b.r);
    let want=z===o.z-1?left:Math.min(left,Math.round(need*(o.z-z*.55)/wt));
    for(const s of sp){if(want<=0)break;L.push(s.p);want--;left--;if(s.q.x!==s.p.x&&want>0){L.push(s.q);want--;left--}}
  }
  /* 자리가 모자라 남은 카드는 맨 위에 한 층 더 */
  for(let z=o.z;left>0&&z<o.z+4;z++){
    const d=z%2;
    for(let y=0;y<o.h-d&&left>0;y++)for(let x=0;x<o.w-d&&left>0;x++){const p={x:2*x+d,y:2*y+d,z};if(L.some(c=>c.z===z-1&&hit(c,p))){L.push(p);left--}}
  }
  for(let g=0;g<2;g++)for(let i=0;i<o.s;i++)L.push({g:g+1,i,z:i});
  return L.map((c,id)=>({...c,id,t:-1,at:"board"}));
}
const covers=(a,b)=>a.g||b.g?a.g===b.g&&a.i===b.i+1:a.z>b.z&&hit(a,b);
/* 밧줄: a를 누르면 b가 풀리는 자리인지. d=-1 왼쪽, 1 오른쪽 (층은 상관없음, 양옆 카드 더미는 빼고). key 나를 푸는 카드들, frees 내가 푸는 카드들 */
const opens=(a,b,d)=>!a.g&&!b.g&&a.x===b.x+2*d&&a.y===b.y,dirOf=C=>C.dir<0?"왼쪽":"오른쪽";
function link(C){for(const b of C){b.up=C.filter(a=>covers(a,b)).map(a=>a.id);b.key=C.filter(a=>opens(a,b,C.dir)).map(a=>a.id);b.frees=C.filter(a=>opens(b,a,C.dir)).map(a=>a.id)}}
/* open: 위에 덮은 카드가 없음 / free: 눌러서 담을 수 있음(밧줄이 풀리고 얼음이 깨짐). C.m = 지금까지 맞춘 횟수 */
const open=(C,c)=>c.at==="hold"||(c.at==="board"&&c.up.every(i=>C[i].at!=="board"));
const tied=(C,c)=>c.at==="board"&&!!c.rope,iced=c=>c.at==="board"&&c.ice>0,free=(C,c)=>open(C,c)&&!tied(C,c)&&!iced(c);
/* 물고기 정하기: 실제로 끝까지 없애는 순서를 먼저 만들고 그 순서대로 물고기를 붙임 → 아이템 없이도 반드시 깰 수 있는 판 */
function deal(C,pool,cap,have={}){
  const wt=new Set(C.filter(c=>c.at==="wait").map(c=>c.id)),on=C.filter(c=>c.at==="board"||c.at==="hold"||c.at==="wait"),rp=new Set(on.filter(c=>tied(C,c)).map(c=>c.id)),ic=new Map(on.filter(iced).map(c=>[c.id,c.ice])),bare=c=>c.up.every(i=>gone.has(i)||wt.has(i)||(C[i].at!=="board"&&C[i].at!=="wait")),gone=new Set(),rem={...pool},hv={...have},res=[];
  let mt=C.m||0,size=Object.values(hv).reduce((a,b)=>a+b,0);
  const ok=(h,s)=>{if(s===0)return true;let m=9;for(const t in h)if(h[t])m=Math.min(m,2-h[t]);return s+m<=6};
  while(gone.size<on.length){
    const f=on.filter(c=>!gone.has(c.id)&&!wt.has(c.id)&&(c.at==="hold"||(!rp.has(c.id)&&!ic.has(c.id)&&bare(c))));
    if(!f.length){
      /* loose 와 같은 순서: 얼음 한 장, 없으면 밧줄 하나, 없으면 튀어나올 카드 */
      const ia=[...ic].filter(([i])=>bare(C[i])).sort(icy)[0],ro=[...rp].filter(i=>bare(C[i])).sort((a,b)=>a-b)[0];
      if(ia)ic.delete(ia[0]);else if(ro!=null)rp.delete(ro);
      else{if(!wt.size)return null;const m=Math.min(...[...wt].map(i=>C[i].wm));for(const i of[...wt])if(C[i].wm===m)wt.delete(i)}
      continue}
    const c=pick(f),can=[];
    for(const t in rem)if(rem[t]>0){
      const n=(hv[t]||0)+1,h={...hv,[t]:n===3?0:n},s=n===3?size-2:size+1;
      if(n===3||(s<=Math.max(cap,3)&&ok(h,s))||(s<=6&&ok(h,s)&&size>=cap))can.push({t,h,s,w:n===3?1.2:n===2?1.6:2.6});
    }
    if(!can.length)return null;
    let r=Math.random()*can.reduce((a,b)=>a+b.w,0),g=can[0];for(const x of can){r-=x.w;if(r<=0){g=x;break}}
    const hit3=g.s<size;Object.assign(hv,g.h);size=g.s;const ia=[...ic].filter(([i])=>bare(C[i])).sort(icy)[0];if(ia)ia[1]>1?ic.set(ia[0],ia[1]-1):ic.delete(ia[0]);if(c.at!=="hold")for(const i of c.frees)rp.delete(i);rem[g.t]--;gone.add(c.id);res.push([c.id,+g.t]);if(hit3){mt++;for(const i of[...wt])if(C[i].wm<=mt)wt.delete(i)}
  }
  for(const[id,t]of res)C[id].t=t;
  return res;
}
/* 얼음: 드러난 얼음 중 한 장만 다른 카드를 누를 때마다 3부터 줄고 0이면 깨짐. 그다음 얼음은 그 뒤부터. 녹던 얼음이 먼저, 없으면 앞 번호 */
const ICE=3,icy=(a,b)=>a[1]-b[1]||a[0]-b[0],melt=C=>{const a=C.filter(c=>iced(c)&&open(C,c)).map(c=>[c.id,c.ice]).sort(icy)[0];return a?a[0]:-1};
/* 폭탄: 눌러지는 상태가 되면 5부터 줄어듦. 정답 길에서 그 안에 담을 수 있는 카드에만 붙임 */
const BOMB=5;
function bombs(C,ans,want){
  const at={};ans.forEach(([id],i)=>at[id]=i);
  const wait=c=>{let e=0;for(const u of c.up)if(at[u]!=null)e=Math.max(e,at[u]+1);const p=at[c.id];return p-e};
  const L=C.filter(c=>c.at==="board"&&!c.g&&!c.rope&&!c.ice&&!c.q&&!c.up.some(u=>C[u].at==="wait")&&wait(c)<BOMB).sort(()=>Math.random()-.5);
  if(L.length<want)return false;
  L.slice(0,want).forEach(c=>c.b=BOMB);return true;
}
/* 튀어나오는 세 장은 서로 다른 물고기 */
const mixed3=(C,pops)=>pops.every(p=>C[p.ids[0]].at!=="wait"||new Set(p.ids.map(i=>C[i].t)).size===3);
function make(N){
  const o=spec(N),F=o.f;
  for(;;){
    const C=shape(o);if(C.length!==o.n)continue;
    /* 튀어나올 카드는 처음부터 자리를 정해 두고 숨겨 둠(at: wait) */
    const pops=[],mz=Math.max(...C.map(c=>c.g?0:c.z)),sets=o.n/3;
    for(let i=0;i<(F.pop||0);i++){
      const P=[];for(let k=0;k<300&&P.length<3;k++){const p={x:rnd(2*o.w-1),y:rnd(2*o.h-1),z:mz+1+i};if(!P.some(a=>hit(a,p)))P.push(p)}
      if(P.length<3)break;
      const wm=Math.max(2,Math.round(sets*(i+1)/((F.pop||0)+1.6))),ids=P.map(p=>{const id=C.length;C.push({...p,id,t:-1,at:"wait",wm});return id});
      pops.push({m:wm,ids});
    }
    if(pops.length<(F.pop||0))continue;
    C.dir=rnd(2)?1:-1;link(C);C.m=0;
    const B=C.filter(c=>c.at==="board"&&!c.g).map(c=>({c,r:c.up.length+Math.random()*4})).sort((a,b)=>a.r-b.r).map(x=>x.c),used=new Set();
    const give=(n,set,L=B)=>{for(const c of L){if(n<=0)break;if(!used.has(c)){used.add(c);set(c);n--}}};
    /* 묶인 카드: 푸는 쪽에 같은 층 카드가 딱 붙어 있고(아래층이면 가려져서 혼자 있는 것처럼 보임) 그 카드에 밧줄이 없고 그 카드가 묶인 카드 밑에 깔려 있지 않은 곳에만. 같은 자리에는 하나만(한 번에 하나씩 풀리게) */
    const keep=new Set(),under=(i,t)=>C[i].up.some(u=>u===t||under(u,t));
    let k=F.rope||0;for(let i=0;k>0&&i<B.length;i++){
      const c=B[i];if(used.has(c)||keep.has(c)||C.some(a=>a.rope&&a.x===c.x&&a.y===c.y))continue;
      const l=c.key.find(j=>C[j].z===c.z&&C[j].at==="board"&&!used.has(C[j])&&!under(j,c.id));
      if(l!=null){c.rope=1;used.add(c);keep.add(C[l]);k--}
    }
    if(k>0)continue;/* 밧줄 놓을 자리가 모자란 판은 다시 만듦 */
    const M=[...B].sort(()=>Math.random()-.5);give(F.ice||0,c=>c.ice=ICE,M);give(F.q||0,c=>c.q=1,M);
    const pool={};for(let i=0;i<o.k;i++)pool[i]=0;for(let i=0;i<o.n/3+pops.length;i++)pool[i%o.k]+=3;
    const ans=deal(C,pool,o.cap);
    /* 처음부터 누를 카드가 너무 적은 판은 다시 만듦 */
    if((F.ice||F.rope)&&C.filter(c=>free(C,c)).length<3)continue;
    if(!ans||(F.bomb&&!bombs(C,ans,F.bomb)))continue;
    if(!mixed3(C,pops))continue;
    return{C,ans,o,pops};
  }
}
/* 손님 주문: 지금 보이는 물고기 중에서 세 마리를 부탁. 다른 물고기를 WAIT번 맞추는 동안 못 주면 그냥 감 */
const WAIT=2;
function order(S){
  const O=S.ord;if(!O)return;O.t=-1;
  if(O.i>=O.total)return;
  const n={},f={};for(const c of S.C)if(c.at==="board"||c.at==="hold"||c.at==="tray"){n[c.t]=(n[c.t]||0)+1;if(c.at!=="board"||(open(S.C,c)&&!c.q))f[c.t]=(f[c.t]||0)+1}
  const L=Object.keys(n).filter(t=>n[t]>=3&&f[t]).sort((a,b)=>f[b]-f[a]).slice(0,4);
  if(!L.length)return;
  O.t=+pick(L);O.i++;O.left=WAIT;
}
/* 카드 하나 담기. 돌려주는 값: thaw 이번에 깨진 얼음들, same 맞춘 세 장(없으면 null), boom 터진 폭탄 */
function put(S,id){
  const C=S.C,c=C[id],bs=C.filter(b=>b.b>0&&b.id!==id&&b.at==="board"&&open(C,b)),mi=melt(C),thaw=[];let boom=null;
  const tick=()=>{if(mi>=0&&mi!==id&&--C[mi].ice<=0)thaw.push(mi);for(const b of bs)if(--b.b<=0)boom=b.id;if(boom!=null)S.end=4};
  if(c.at==="board")for(const i of c.frees)C[i].rope=0;
  let at=S.tray.length;for(let i=S.tray.length-1;i>=0;i--)if(C[S.tray[i]].t===c.t){at=i+1;break}
  c.at="tray";c.sn=1;S.tray.splice(at,0,id);
  const same=S.tray.filter(i=>C[i].t===c.t);tick();
  if(same.length<3&&S.tray.length>=7&&!S.end)S.end=2;
  const pop=same.length<3?loose(S):[];
  return{same:same.length===3?same:null,boom,thaw,pop};
}
/* 누를 카드가 하나도 없으면 얼음 한 장이 저절로 깨짐. 얼음이 없으면 밧줄 하나가 풀림 (막히지 않게, 우르르 풀리지 않게) */
function loose(S){
  const C=S.C,pop=[];
  while(!S.end&&!C.some(c=>free(C,c))){
    const i=melt(C),k=C.find(c=>tied(C,c)&&open(C,c));
    if(i>=0){C[i].ice=0;continue}
    if(k){k.rope=0;continue}
    /* 판이 비었는데 튀어나올 카드가 남았으면 바로 나옴 */
    const w=C.filter(c=>c.at==="wait");if(!w.length)break;
    const m=Math.min(...w.map(c=>c.wm));for(const c of w)if(c.wm===m){c.at="board";pop.push(c.id)}
  }
  return pop;
}
/* 세 장 없애기. pop 튀어나온 카드, serve 주문 성공 */
function clear(S,same){
  const C=S.C,t=C[same[0]].t,ev={pop:[],serve:false};
  S.last=t;/* 성공 창에 보여 줄 마지막 물고기 */for(const i of same)C[i].at="gone";S.tray=S.tray.filter(i=>!same.includes(i));C.m++;
  const O=S.ord;if(O&&O.t>=0){if(O.t===t){O.done++;ev.serve=true;O.t=-1}else if(--O.left<=0)O.t=-1}
  const out=()=>{for(const p of S.pops)if(C.m>=p.m)for(const i of p.ids)if(C[i].at==="wait"){C[i].at="board";ev.pop.push(i)}};
  out();
  ev.pop.push(...loose(S));
  if(O&&O.t<0)order(S);
  if(!S.end&&C.every(c=>c.at==="gone"))S.end=1;
  return ev;
}
const fresh=(m,N)=>{const S={N,o:m.o,C:m.C,pops:m.pops,tray:[],end:0,ord:m.o.f.ord?{total:m.o.f.ord,i:0,done:0,t:-1,left:0}:null};order(S);return S};
/*END*/
/* 에너지: 최대 max, min분마다 1씩 참. 성공하면 use만큼 줄어듦 */
const EN={max:120,min:10,use:30,free:30/* 하루 한 번 무료. 120을 넘겨서도 받음 */},STEP=EN.min*6e4;
/* 저장된 { e 에너지, t 마지막으로 찬 시각 } → 지금 값. at은 다음 1이 차는 시각 */
function energy(a,now=Date.now()){
  let e=a?.e??EN.max,t=Math.min(a?.t??now,now);if(e>=EN.max)return{e,t:now,at:0};
  const g=Math.floor((now-t)/STEP);e=Math.min(EN.max,e+g);return e>=EN.max?{e,t:now,at:0}:{e,t:t+g*STEP,at:t+(g+1)*STEP};
}
const wage=N=>500+100*Math.min(BMAX,bun(N)),price=N=>wage(N)/2,gift=N=>pos(N)===9&&N<=120?1:0;
/* 오늘의 특별알바 (2026-12-29 사용자가 정함, 랜덤 연습 대신): 가장 어려운 판 중 하나를 랜덤으로. 기회는 하루 한 번(시작을 누르면 씀, 실패하거나 나가도 끝), 성공하면 2,000 고정(팁·조각 없음), 에너지 안 듦.
   118·119, 128·129 … 168·169단계 판이라 특수 카드가 섞이는 다섯 가지가 다 나옴 */
const SPW=2000,SPS=120/* 특별알바 제한 시간(초): 어느 판이든 2분 (2026-12-29 사용자가 정함) */,spN=()=>118+10*rnd(6)+rnd(2);
/* 손님 주문 하나를 맞췄을 때 더 받는 돈: 일당의 몇 배. (2026-12-28 사용자가 정함) */
const TIP=.1,tipOf=(N,n)=>Math.round(wage(N)*TIP*n/10)*10;
/* 새 카드가 처음 나오는 단계에서 보여 주는 설명 */
const NEW={rope:["rope","묶인 카드","왼쪽이나 오른쪽 카드를 누르면 풀려요<br>어느 쪽인지는 판마다 달라요"],ice:["ice","얼음 카드","다른 카드를 세 번 누를 때마다<br>얼음이 한 장씩 깨져요"],bomb:["bomb","폭탄 카드","5부터 줄어들어요<br>0이 되기 전에 담으세요"],q:["q","물음표 카드","담아야 무슨 물고기인지<br>알 수 있어요"],pop:["splash","튀어나오는 카드","하다 보면 서로 다른 물고기 세 장이<br>튀어나와 다른 카드를 덮어요"],ord:["note","손님 주문","손님이 찾는 물고기를<br>먼저 세 마리 맞춰 주세요"]};
const VIL=[["chobo","초보마을"],["jaeyong","냇가마을"],["hayoung","달빛마을"],["yeri","심해마을"],["space","우주마을"],["ghost","유령마을"],["toy","토이마을"],["food","요리마을"],["jewel","보석마을"],["hell","지옥마을"],["heaven","천국마을"],["time","시간마을"]];
const A="assets/alba/",num=n=>n>=1e5?`${(Math.floor(n/1e3)/10).toLocaleString("ko-KR")}만`:Math.round(n).toLocaleString("ko-KR");
const bgp=(v,t)=>`background-image:url(${A}fish-${VIL[v][0]}.webp);background-position:${t/13*100}% 0`,pic=(v,t)=>`<i class="pic" style="${bgp(v,t)}"></i>`;
const mmss=ms=>{const t=Math.ceil(ms/1000);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};
const CSS=`
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:host{all:initial;position:absolute;left:0;top:0;right:0;bottom:0;display:block}
[hidden]{display:none!important}
button{font:inherit;color:inherit;border:0;padding:0;margin:0;background:none;cursor:pointer;touch-action:manipulation}
button:focus-visible{outline:3px solid #ffd54a;outline-offset:2px}
#app{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;background:#3d8fc4 center/cover;font-family:Pretendard,ui-sans-serif,system-ui,"Apple SD Gothic Neo",sans-serif;font-weight:500;line-height:1.3;color:#fff;text-align:left;user-select:none;-webkit-user-select:none}
#shade{position:absolute;left:0;top:0;right:0;bottom:0;background:rgba(10,34,64,.34)}
#sa{position:absolute;width:0;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
header{position:absolute;z-index:10;top:calc(var(--st) + 8px);left:10px;right:10px;height:32px;display:flex;align-items:center;gap:7px}
.pill{height:32px;padding:1px 12px 0;white-space:nowrap;border-radius:16px;background:rgba(22,53,95,.92);font-size:13px/* 홈 화면 상단 칩과 같은 크기 */;line-height:1;display:flex;align-items:center;gap:4px}
/* 수족관의 '← 나가기' 버튼과 같은 모양 */
header #x{position:relative;flex:none;padding:6px 11px;border-radius:999px;background:rgba(10,35,68,.7);border:1px solid rgba(255,255,255,.32);color:#fff;font-family:Pretendard,ui-sans-serif,system-ui,sans-serif;font-size:12px;font-weight:700;line-height:1.5;white-space:nowrap}#x:after{content:"";position:absolute;left:-8px;top:-8px;right:-5px;bottom:-8px}
/* 에너지가 모자라거나 다음 단계를 안 시작했을 때: 판을 어둡게 덮어 못 누르게 */
#veil{position:absolute;left:0;top:0;right:0;bottom:0;z-index:5;background:#061528b0;display:none;align-items:center;justify-content:center;color:#fff;font-size:15px}#app.wait>#veil{display:flex}#app.lobby>#veil{display:none}
#veil span{padding:9px 16px 8px;border-radius:18px;background:rgba(22,53,95,.95);line-height:1.1}#veil .big{flex:none}#veil .bolt{height:16px;width:auto;vertical-align:-3px;margin:0 2px}
#app.mixing>#play,#app.mixing>#tools{pointer-events:none}
#en{margin-left:auto;position:relative}#en:after{content:"";position:absolute;left:0;top:-8px;right:0;bottom:-8px}
#tip{position:absolute;z-index:12;top:calc(var(--st) + 48px);left:0;padding:9px 13px 8px;border-radius:14px;white-space:nowrap;text-align:left;background:#f8f0df;border:2px solid #e8b04a;box-shadow:0 8px 20px rgba(10,20,50,.4);color:#64748b;font-size:13px;line-height:1.3}
#tip:before{content:"";position:absolute;top:-8px;left:var(--ax);width:12px;height:12px;margin-left:-6px;background:#f8f0df;border:2px solid #e8b04a;border-right:0;border-bottom:0;transform:rotate(45deg)}
#tip.sm{padding:4px;border-radius:17px}#tip button{position:relative;display:block;height:26px;padding:1px 11px 0;border-radius:13px;background:#0ea5e9;color:#fff;font-size:13px;line-height:1;white-space:nowrap}#tip button:after{content:"";position:absolute;left:-8px;top:-6px;right:-8px;bottom:-10px}
.dot{position:absolute;top:-2px;right:-1px;width:10px;height:10px;border-radius:5px;background:#ef4444;border:1.5px solid #fff;box-sizing:border-box}
#tip b{display:block;font-weight:400;font-size:14px;color:#2a3c5e;margin-bottom:2px}
#en img,.wage .bolt,.big .bolt{width:auto;height:19px}#en img{height:16px}.big .bolt{height:16px;vertical-align:-3px;margin:0 2px}.pill.coin{padding:1px 11px 0 7px}.coin img{width:17px;height:17px;object-fit:contain}
#app.nar header{gap:5px;left:7px;right:7px}
#clock{position:absolute;z-index:3;top:calc(var(--st) + 47px);left:10px;right:10px;height:26px;padding:0 12px 0 11px;border-radius:13px;background:rgba(22,53,95,.92);display:flex;align-items:center;gap:9px}
#clock span{width:34px;flex:none;padding-top:1px;font-size:13px;line-height:1;text-align:left}
#clock i{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.16);overflow:hidden}
#clock b{display:block;height:100%;border-radius:3px;background:#ffcb45}
/* 15초 남으면 글씨와 줄만 붉게 */
#clock.hot span{color:#ff9488}#clock.hot b{background:#ff6b5e}
#play{position:absolute;left:0;top:0;right:0;bottom:0;z-index:2}
#tray{position:absolute;border-radius:16px;background:#8a4b22;border:4px solid #c67a3c;box-shadow:0 4px 0 #6b3512,0 8px 18px #0005}
#tray i{position:absolute;top:4px;bottom:4px;border-radius:9px;background:#0002}
.c{position:absolute;left:0;top:0;transform-origin:0 0;transition:transform .22s cubic-bezier(.3,.8,.4,1),translate .11s ease-out,opacity .18s;border-radius:18%/16%;background:#fffaf0;border:1.5px solid #7a5230;box-shadow:inset 0 -4px 0 #ecc98f,0 2px 3px #0004}
.c i{position:absolute;left:50%;top:calc(50% - 2px);transform:translate(-50%,-50%);width:88%;height:0;padding-top:88%;background-size:1400% 100%;pointer-events:none}
.prog{margin:0 0 9px;font-size:13px;color:#64748b}.prog div{display:flex;justify-content:space-between;margin-bottom:5px}.prog b{font-weight:400;color:#1d4a7a}.prog i{display:flex}.prog u{flex:1;height:7px;margin:0 1.5px;border-radius:4px;background:#e4d9c0}.prog u:first-child{margin-left:0}.prog u:last-child{margin-right:0}.prog u.on{background:#0ea5e9}.prog u.now{background:#ffcb45}
.st{display:grid;grid-template-columns:repeat(6,30px);grid-gap:6px;justify-content:center}.st s{width:30px;height:30px;box-sizing:border-box;border-radius:50%;background:#e4d9c0}.st s.on{background:#fff;border:1.5px solid #e4d9c0}.st s.gold{border:3px solid #f0a81c}.st s.gold i{margin:-1.5px;width:calc(100% + 3px);height:calc(100% + 3px)}.st s i{display:block;width:100%;height:100%;background-size:1400% 100%}.st s.new{animation:stamp .5s .35s cubic-bezier(.3,1.4,.5,1) both}
@keyframes stamp{0%{opacity:0;transform:scale(2.6) rotate(-18deg)}60%{opacity:1;transform:scale(.86)}100%{transform:none}}
.sth{display:flex;justify-content:space-between;margin-bottom:7px;font-size:13px;line-height:1.2;color:#64748b}.sth b{font-weight:400;color:#1d4a7a}
#box .stw{width:210px;margin:2px auto 12px}
/* 위쪽 단계 이름을 누르면 나오는 마을 도장 말풍선 */
#stage{position:relative}#stage:after{content:"";position:absolute;left:0;top:-8px;right:0;bottom:-8px}#stage small{font-size:15px;line-height:0;margin-right:-3px}
#stp{position:absolute;z-index:12;top:calc(var(--st) + 48px);left:10px;width:236px;box-sizing:border-box;padding:10px 11px 12px;border-radius:14px;background:#f8f0df;border:2px solid #e8b04a;box-shadow:0 8px 20px rgba(10,20,50,.4)}
#stp:before{content:"";position:absolute;top:-8px;left:var(--ax);width:12px;height:12px;margin-left:-6px;background:#f8f0df;border:2px solid #e8b04a;border-right:0;border-bottom:0;transform:rotate(45deg)}
/* 의뢰창: 홈 화면 위에 창만 뜸. 카드 판은 시작을 눌러야 나옴 */
#app.lobby{background:none}#app.lobby>#shade,#app.lobby>header,#app.lobby>#clock,#app.lobby>#ord,#app.lobby>#hint,#app.lobby>#play,#app.lobby>#tools{display:none}
#box{position:relative}#box .ex{position:absolute;right:8px;top:8px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;color:#8b7455}#box .ex svg{width:15px;height:15px}
#box .een{position:absolute;left:12px;top:14px;height:24px;padding:1px 9px 0 6px;border-radius:12px;background:#dcebfa;color:#1d4a7a;font-size:13px;line-height:1;display:flex;align-items:center;gap:3px}#box .een .bolt{height:15px;width:auto}
.pic{display:block;background-size:1400% 100%}
/* 맞춘 카드: 살짝 떠오른 채로 사라짐 (중간에 잘려 툭 떨어지지 않게) */
.c.pop,.c.gone{translate:0 -9px}
/* 덮인 카드: 카드마다 filter 를 걸면 휴대폰에서 무거워 반투명 검정으로 덮음 */
.c.off{cursor:default}
.c::after{content:"";position:absolute;inset:-1.5px;border-radius:inherit;background:rgba(0,0,0,.5);opacity:0;transition:opacity .18s;pointer-events:none}
.c.off::after{opacity:1}
.c.off:has(u.ice)::after,.c.off:has(u.rope)::after{inset:-3.5%}
.c.back i{opacity:0}
.c.gone{opacity:0;pointer-events:none}
.c.no{animation:no .25s}
@keyframes no{25%{margin-left:-4px}75%{margin-left:4px}}
#tools{position:absolute;z-index:3;left:0;right:0;bottom:calc(var(--sb) + 8px);display:flex;justify-content:center}
/* 게임 오른쪽 위 통발·어망·랭킹 버튼과 같은 모양: 흰 동그라미 + 그림 + 남색 이름표 */
#tools button{position:relative;width:78px;height:84px;font-size:15px;line-height:1;transition:transform .1s}
#tools i{position:absolute;left:6px;top:0;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 50% 30%,#fff 55%,#e3eef9);box-shadow:0 3px 0 #a9c0d8,0 6px 12px #0006}
#tools i img{position:absolute;left:10px;top:7px;width:46px;height:46px;object-fit:contain}
#tools span{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);height:25px;padding:1px 10px 0;border-radius:13px;background:#0d2a50;color:#fff;display:flex;align-items:center;white-space:nowrap}
#tools button:active:not(:disabled){transform:scale(.93)}
#tools small{position:absolute;right:-6px;top:-7px;height:23px;padding:0 8px;border-radius:12px;font-size:13px;display:flex;align-items:center;gap:3px;border:2px solid #fff;box-shadow:0 2px 3px #0004;background:#2fae4e;color:#fff;white-space:nowrap}
#tools small.pay{background:#fff3cf;color:#7a4300;padding:0 7px 0 3px}
#tools small img{width:17px;height:17px;object-fit:contain}
#tools button:disabled{cursor:default}
#tools button:disabled i{background:#c3ccd6;box-shadow:0 3px 0 #8794a2}
#tools button:disabled i img{filter:grayscale(1);opacity:.5}
#tools button:disabled span{background:#4d5b6b;color:#d5dce3}
#tools button:disabled small{filter:grayscale(1);opacity:.8}
#tools #out.on i{box-shadow:0 0 0 4px #ffd94a,0 6px 12px #0006}
.c.pickme{outline:3px solid #fff27a;animation:pk .6s ease-in-out infinite alternate}
@keyframes pk{to{margin-top:-6px}}
.job{display:flex;align-items:center;gap:12px;text-align:left;background:#fff;border:2px solid #ecd9ae;border-radius:18px;padding:12px;margin:0 0 10px}
.job>img{width:62px;height:62px;flex:none;object-fit:contain}.hero{width:96px;height:80px;object-fit:contain;display:block;margin:2px auto 6px}.job b{display:block;font-weight:400;font-size:18px}.job span{font-size:14px;color:#7c6445;line-height:1.35;display:block}
.wage{display:flex;align-items:center;justify-content:center;gap:6px;font-size:18px;color:#8a5200;background:#fff0c2;border-radius:14px;padding:9px;margin-bottom:6px}.wage img{width:24px;height:24px;object-fit:contain}
#box .note{font-size:13px;color:#8b7455;margin:10px 0 0}
#dim{position:absolute;left:0;top:0;right:0;bottom:0;z-index:9;background:#061528b0;display:none;align-items:center;justify-content:center;padding:20px}
#dim.on{display:flex}
#box{width:100%;max-width:330px;max-height:440px;overflow:auto;border-radius:24px;background:#fffaf0;color:#4a2f14;border:4px solid #e6b422;padding:22px 18px 18px;text-align:center;box-shadow:0 14px 34px #0008}
#box h2{margin:0 0 6px;font-size:26px;font-weight:400}
#box p{margin:0 0 14px;font-size:16px;line-height:1.45}
#box>.pic{width:104px;height:104px;margin:-6px auto 4px}
.big{display:block;width:100%;height:50px;border-radius:16px;font-size:18px;margin-top:9px;background:#2f7fd0;color:#fff;box-shadow:0 3px 0 #1d5690}
.big.g{background:#e9dcc3;color:#5b4122;box-shadow:0 3px 0 #c5b18c}
#box{max-width:290px;padding:18px 16px 16px;background:#f8f0df;border:3px solid #e8b04a;box-shadow:0 10px 26px rgba(10,20,50,.45)}
#box h2{font-size:21px;color:#2a3c5e;margin:0 0 4px}
#box p{font-size:14px;color:#64748b;margin:0 0 12px;word-break:keep-all}
#box .note{font-size:12px;margin:9px 0 0}
#box>.pic{width:92px;height:92px}
.job{justify-content:center;border:1.5px solid #ecdcb8;border-radius:16px;padding:9px 11px;margin-bottom:8px}.job>img{width:52px;height:52px}.job b{font-size:16px;color:#2a3c5e}.job span{font-size:13px;color:#64748b}
.wage,.two .wage{font-size:14px;padding:8px 6px;border-radius:12px;margin-bottom:8px;line-height:1.2}.wage.b{background:#dcebfa;color:#1d4a7a}.two{display:grid;grid-template-columns:1fr 1fr;grid-gap:8px}.wage img{width:20px;height:20px}
.row{display:flex;justify-content:center;margin-top:5px}
/* 의뢰창: 에너지가 모자랄 때만 시작 버튼 바로 아래에 뜨는 충전 안내 (2027-01-02). 꼬리는 시작 버튼 가운데를 가리킴 */
#chb{display:none;position:absolute;isolation:isolate;height:26px;padding:1px 11px 0;border-radius:13px;color:#fff;font-size:12px;font-weight:700;line-height:1;align-items:center;white-space:nowrap}#app.lobby #chb.on{display:flex}#chb img{height:13px;width:10px;object-fit:contain;margin-right:4px}
/* 몸통과 꼬리를 한 덩어리(u)로 겹쳐 그리고 통째로 비치게 함: 따로 비치게 하면 사이에 틈이 보임 */
#chb u{position:absolute;inset:0;z-index:-1;border-radius:13px;background:#0d2a50;opacity:.8}#chb u:before{content:"";position:absolute;top:-6px;left:var(--ax);margin-left:-8px;width:16px;height:10px;background:#0d2a50;clip-path:polygon(50% 0,100% 100%,0 100%)}#chb:after{content:"";position:absolute;left:0;top:-4px;right:0;bottom:-10px}
.big{display:block;flex:1.5;width:auto;min-width:128px;height:38px;margin:0 auto;padding:1px 14px 0;border-radius:19px;font-size:15px;line-height:1;white-space:nowrap;background:#0ea5e9;color:#fff;box-shadow:none;transition:transform .1s}
.big.g{flex:1;min-width:0;background:#fff;color:#475569;border:1.5px solid #e2cba0;box-shadow:none}
.row .big{margin:0 4px}.row .big:only-child{flex:none;min-width:150px}
.big:active{transform:scale(.96)}
#tools{height:70px;gap:30px}
#tools button{width:62px;height:70px;font-size:12px}
#tools i{left:6px;width:50px;height:50px;background:#fff;box-shadow:0 2px 8px rgba(10,30,60,.25)}
#tools i img{left:11px;top:11px;width:28px;height:28px}/* 흰 동그라미 정중앙 */
#tools span{bottom:3px;height:20px;padding:1px 8px 0;border-radius:10px}
#tools small{right:-7px;top:-5px;height:18px;padding:1px 6px 0;border-radius:9px;font-size:11px;border-width:1.5px;box-shadow:none}
#tools small.pay{padding:1px 6px 0 2px}#tools small img{width:14px;height:14px}
#tools button:disabled i{background:#dfe5ec;box-shadow:none}
#tools #out.on i{box-shadow:0 0 0 3px #ffd94a}
/* 특수 카드 */
.c u{position:absolute;left:-3%;top:-3%;width:106%;height:106%;background:center/100% 100% no-repeat;pointer-events:none;text-decoration:none}
.c u.q{left:-1.5px;top:-1.5px;right:-1.5px;bottom:-1.5px;width:auto;height:auto}
.c u.bomb{left:13%;top:9%;width:76%;height:84%}
.c u.bomb b{position:absolute;left:43%;top:64%;transform:translate(-50%,-46%);font-weight:400;font-size:19px;line-height:1;color:#e0261b}
.c u.ice b{position:absolute;right:11%;bottom:9%;font-weight:400;font-size:19px;line-height:1;color:#fff;-webkit-text-stroke:4px #1c6fb5;paint-order:stroke fill}
.c.live u.bomb.hot{animation:hot .4s infinite alternate}
@keyframes hot{to{transform:scale(1.14)}}
.c.jump{animation:jump .5s cubic-bezier(.3,1.5,.5,1)}
@keyframes jump{0%{opacity:0;margin-top:26px}55%{opacity:1;margin-top:-16px}100%{margin-top:0}}
.c.crack{animation:no .2s}
.c.boom{animation:boom .5s forwards;z-index:900!important}
@keyframes boom{40%{filter:brightness(2.4) saturate(2);margin:-8px}100%{filter:brightness(3);opacity:0;margin:-16px}}
.sp{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;animation:sp .7s forwards}
@keyframes sp{0%{opacity:0}30%{opacity:1}70%{opacity:1}100%{opacity:0}}
/* 손님 주문 */
#ord{position:absolute;z-index:3;top:calc(var(--st) + 48px);left:50%;transform:translateX(-50%);height:46px;padding:0 14px 0 54px;border-radius:14px;background:rgba(22,53,95,.92);display:flex;flex-direction:column;justify-content:center;white-space:nowrap;font-size:13px;line-height:1.3}
#ord>div{position:absolute;left:3px;top:-3px;width:47px;height:51px;background:url(${A}note.webp) center/contain no-repeat}
#ord>div i{position:absolute;left:10px;top:14px;width:27px;height:27px;background-size:1400% 100%}
/* 초보알바 1~3단계에만 나오는 한 줄 설명 */
#hint{position:absolute;z-index:3;top:calc(var(--st) + 48px);left:50%;transform:translateX(-50%);height:28px;padding:1px 14px 0;border-radius:14px;background:#ffeebb;color:#6b4712;box-shadow:0 2px 6px rgba(10,20,50,.25);display:flex;align-items:center;white-space:nowrap;font-size:13px;line-height:1}
#ord small{font-size:11.5px;color:#bcd4ee}
#box>.new{width:96px;height:96px;object-fit:contain;display:block;margin:0 auto 6px}
#msg{position:absolute;z-index:8;left:50%;top:44%;transform:translate(-50%,-50%);background:#ffeebb;color:#6b4712;box-shadow:0 4px 14px rgba(10,20,50,.35);padding:12px 18px;border-radius:18px;font-size:16px;opacity:0;transition:opacity .2s;pointer-events:none;white-space:nowrap}
#msg.on{opacity:1}
/* 글꼴: 제목·단계 이름·큰 버튼·카드 숫자만 이사만루, 나머지는 기본 글꼴 */
#box h2,.job b,.big,.c u b,#msg{font-family:"esamanru","Apple SD Gothic Neo",system-ui,sans-serif;font-weight:400}
.pill,.een,.wage,#clock span,#hint,#ord,#tools button,#tip b,#tip button,.prog b,.sth b,#box #until{font-weight:700}
@media(prefers-reduced-motion:reduce){.c{transition:none}.c.no,.c.pickme,.c.jump,.c.crack,.c.live u.bomb.hot,.st s.new{animation:none}}`;
const HTML=`<style>${CSS}</style><div id="app"><div id="shade"></div><div id="sa"></div>
<header><button id="x" aria-label="마을알바 나가기">← 나가기</button><button class="pill" id="stage"></button><button class="pill" id="en" aria-label="에너지 설명"></button><div class="pill coin" id="coin"></div></header>
<div id="clock" hidden><span></span><i><b></b></i></div>
<div id="ord" hidden></div>
<div id="hint" hidden>같은 물고기 세 마리를 모으세요</div>
<div id="play"><div id="tray"></div></div>
<div id="tools"><button id="undo"><i><img alt="" src="${A}undo.webp"></i><span>되돌리기</span><small></small></button><button id="mix"><i><img alt="" src="${A}mix.webp"></i><span>섞기</span><small></small></button><button id="out"><i><img alt="" src="${A}out.webp"></i><span>1장 빼기</span><small></small></button></div>
<div id="msg" role="status"></div>
<div id="veil"></div>
<div id="tip" role="status" hidden></div>
<div id="stp" hidden></div>
<div id="dim"><div id="box" role="dialog" aria-modal="true"></div><button id="chb"><u></u><img alt="" src="${A}energy.webp">코인으로 충전할 수 있어요</button></div></div>`;
function mount(host,o){
  const root=host.shadowRoot||host.attachShadow({mode:"open"});root.innerHTML=HTML;
  const $=i=>root.getElementById(i),app=$("app"),play=$("play"),tray=$("tray"),COIN=o.coinImg,PIECE=o.pieceImg;
  const F=window.FSound,/* 소리는 모두 게임에 있던 것: 누르기 tap · 세 장 맞춤 catch · 성공 catchRare · 실패 miss */
    SND={hit:"catch",win:"catchRare",bad:"miss"},sfx=k=>F&&F.play(SND[k]||"tap");
  let S,el=[],hist=[],busy=0,best=Math.max(1,o.n||1),nt=0,coin=o.coin||0,picking=false,short=0,dead=false,G,mt,ST_=0,SB=0;
  /* 열 단계마다 어느 마을 알바인지 (R: 묶음 → 마을 번호 0부터). 깬 마을(o.open 곳) 중 가장 적게 한 곳, 같으면 앞 마을부터.
     그래서 마을을 새로 깨면 하던 알바 다음에 그 마을 알바가 옴. 아직 1단계를 안 깬 묶음은 열 때마다 다시 고름 */
  const R=(o.road||[]).slice(0,bun(best)+(pos(best)?1:0));
  const vil=N=>{
    const b=bun(N),m=Math.max(1,Math.min(VIL.length,o.open||1));
    while(R.length<=b){const c=Array(m).fill(0);for(const v of R)if(v<m)c[v]++;R.push(c.indexOf(Math.min(...c)))}
    return R[b];
  };
  /* 보이는 이름: 마을마다 1~10단계 (초보알바 5단계). 같은 마을을 또 하면 초보알바2 */
  const nth=N=>pos(N)+1,job=N=>{const v=vil(N),k=R.slice(0,bun(N)).filter(x=>x===v).length;return VIL[v][1].replace("마을","알바")+(k?k+1:"")},name=N=>`${job(N)} ${nth(N)}단계`;
  const bar=N=>`<div class="prog"><div><span>진행 상황</span><b>${nth(N)}/10단계 진행 중</b></div><i>${Array.from({length:10},(_,i)=>`<u class="${i<pos(N)?"on":i===pos(N)?"now":""}"></u>`).join("")}</i></div>`;
  /* 마을 도장: 그 마을 알바를 10단계까지 한 번이라도 다 했으면 그 마을 물고기, 두 번(알바2)부터는 금테두리 (2026-12-29) */
  const stamps=nw=>{const L=R.slice(0,bun(best)),d=new Set(L);return`<div class="sth"><span>마을 도장</span><b>${d.size}/12</b></div><div class="st" role="img" aria-label="마을 도장 12개 중 ${d.size}개">${VIL.map((_,v)=>d.has(v)?`<s class="on${L.filter(x=>x===v).length>1?" gold":""}${v===nw?" new":""}"><i style="${bgp(v,0)}"></i></s>`:"<s></s>").join("")}</div>`};
  const stTip=()=>{
    const t=$("stp"),a=app.getBoundingClientRect(),b=$("stage").getBoundingClientRect(),z=a.width/app.clientWidth||1,c=(b.left+b.width/2-a.left)/z;
    t.innerHTML=stamps();t.hidden=false;const l=Math.max(10,Math.min(app.clientWidth-246,c-118));t.style.left=l+"px";t.style.setProperty("--ax",c-l-2+"px");
  };
  /* 특별알바는 배경·물고기 마을도 깬 마을 중 랜덤(S.v), 아이템은 일당의 절반 */
  const art=()=>S.sp?S.v:vil(S.N),cost=()=>S.sp?SPW/2:price(S.N),spOk=()=>best>1&&!!o.special&&o.special();
  const say=t=>{$("msg").textContent=t;$("msg").classList.add("on");clearTimeout(mt);mt=setTimeout(()=>$("msg").classList.remove("on"),1500)};
  const left=()=>S.C.filter(c=>c.at==="board"||c.at==="hold").length,close=()=>$("dim").classList.remove("on"),shown=()=>$("dim").classList.contains("on");
  function start(N,sp){
    const m=make(N);
    /* 특별알바도 시간제한 (2026-12-29 사용자가 정함). 손님 주문은 특별알바에선 팁이 없고 시계 자리와 겹쳐서 뺌 */
    if(sp){m.o.sec=SPS;delete m.o.f.ord}
    S={...fresh(m,N),sp:!!sp,v:rnd(Math.max(1,Math.min(VIL.length,o.open||1))),ms:(m.o.sec||0)*1000,use:{undo:1,mix:1,out:1},moved:false};hist=[];picking=false;busy++;
    build();F&&F.bgm(art()+1);
  }
  function build(){
    app.classList.remove("lobby","wait","mixing");short=0;
    app.style.backgroundImage=`url(${o.bg(art()+1)})`;close();$("box").innerHTML="";
    el.forEach(e=>e.remove());
    el=S.C.map(c=>{const b=document.createElement("button");b.className="c";b.innerHTML="<i></i>";b.onclick=()=>tap(c.id);play.append(b);return b});
    draw(true);
  }
  function safe(){
    const c=getComputedStyle($("sa"));ST_=parseFloat(c.paddingTop)||0;SB=Math.max(0,(parseFloat(c.paddingBottom)||0)-10);
    app.style.setProperty("--st",ST_+"px");app.style.setProperty("--sb",SB+"px");app.classList.toggle("nar",app.clientWidth<=390);
  }
function geo(){
  const W=app.clientWidth,H=app.clientHeight,cw=Math.min(54,(W-34)/7),ch=cw*1.12,o=S.o;
  const top=(o.sec?82:o.f.ord?104:S.N<=3||o.f.rope/* 밧줄 방향 안내 자리 */?84:50)+ST_;
  /* k 아래 카드(담는 칸·양옆 더미·빼 둔 카드) 크기. 늘 위 판 카드의 85% 이하 (사용자: 아래가 더 작아야 함). 줄인 만큼 위에 자리를 더 줌 */
  let k=1,trayY,holdY,room,bs;
  for(;;){
    trayY=H-8-SB-70-16-(ch*k+16);holdY=trayY-ch*k-12;room=holdY-10-top;bs=Math.min(1.35,(W-20)/(o.w*cw),room/(o.h*ch+10));
    if(bs*.85>=k||k<=.45)break;k=Math.max(.45,k-.01);
  }
  /* 판 세로 자리: 모양이 위나 아래로 몰려 있어도 카드들의 가운데가 위 메뉴와 아래 칸 사이 한가운데에 오게(처음 카드 자리 기준이라 하는 동안 안 움직임).
     양옆 더미가 없으면 그 줄까지 쓰고, 1장 빼기로 뺀 카드가 놓이면 그만큼 위로 비켜 줌. 위 안내는 안 넘음 */
  const Y=S.C.filter(c=>!c.g).map(c=>c.y/2*ch*bs-c.z*2),lo=Math.min(...Y),hi=Math.max(...Y)+ch*bs,md=Y.reduce((p,q)=>p+q,0)/Y.length+ch*bs/2,
    x0=(W-o.w*cw*bs)/2,bt=o.s||S.C.some(c=>c.at==="hold")?holdY:trayY-4,y0=Math.max(top+2-lo,Math.min(bt-8-hi,(top+bt-6)/2-md));
  return{W,cw,ch,k,trayY,holdY,bs,x0,y0,tx:(W-7*cw*k)/2};
}
const U=k=>`<u class="${k}" style="background-image:url(${A}${k}.webp)"></u>`;
function draw(now){
  safe();G=geo();const{cw,ch,k:tk}=G,tw=cw*tk,C=S.C;
  tray.style.cssText=`left:${G.tx-8}px;top:${G.trayY-4}px;width:${7*tw+16}px;height:${ch*tk+16}px`;
  tray.innerHTML=Array.from({length:7},(_,i)=>`<i style="left:${4+i*tw+1}px;width:${tw-2}px"></i>`).join("");
  const hold=C.filter(c=>c.at==="hold"),mlt=melt(C);
  C.forEach((c,i)=>{
    const e=el[i];let x,y,s=1,z,op=free(C,c),wt=c.at==="wait",bd=c.at==="board"||wt;
    if(bd&&!c.g){s=G.bs;x=G.x0+c.x/2*cw*s;y=G.y0+c.y/2*ch*s-c.z*2;z=10+c.z*20+c.y}
    else if(c.at==="board"){const st=Math.min(7,tw*.95/S.o.s);s=tk;x=c.g===1?G.tx+c.i*st:G.tx+6*tw-c.i*st;y=G.holdY;z=10+c.i}
    else if(c.at==="hold"){s=tk;x=G.tx+(2+hold.indexOf(c))*tw;y=G.holdY;z=40}
    else{s=tk;const k=S.tray.indexOf(c.id);if(k>=0){x=G.tx+k*tw;y=G.trayY+4;c.lx=x;c.ly=y}else{x=c.lx??0;y=c.ly??0}z=400}
    if(now)e.style.transition="none";
    e.style.width=cw-2+"px";e.style.height=ch-1+"px";e.style.zIndex=z;e.style.transform=`translate(${x+1}px,${y}px) scale(${s})`;
    const cov=c.at==="board"&&!open(C,c),q=c.q&&!c.sn&&bd,jp=e.classList.contains("jump");
    e.className="c"+(cov?" off":"")+(op&&c.b>0?" live":"")+(jp?" jump":"")+(wt?" gone":"")+(c.g&&c.at==="board"&&!op?" back":"")+(c.at==="gone"?" gone":"")+(picking&&c.at==="tray"?" pickme":"");
    e.setAttribute("aria-label",(q?"물음표 카드":`물고기 ${c.t+1}번`)+(bd&&c.ice?` 얼음 ${c.ice}`:"")+(bd&&c.b>0?` 폭탄 ${c.b}`:"")+(tied(C,c)?" 묶임":"")+(op?"":" (못 누름)"));e.tabIndex=op||(picking&&c.at==="tray")?0:-1;
    const im=e.firstChild;if(im.dataset.t!=c.t){im.dataset.t=c.t;im.style.cssText=bgp(art(),c.t)}
    const g=(q?U("q"):"")+(bd&&c.ice?`<u class="ice" style="background-image:url(${A}ice.webp)">${c.id===mlt?`<b>${c.ice}</b>`:""}</u>`:"")+(bd&&c.b>0?`<u class="bomb${c.b<=2?" hot":""}" style="background-image:url(${A}bomb.webp)"><b>${c.b}</b></u>`:"")+(tied(C,c)?U("rope"):"");
    if(e.g!==g){e.g=g;e.querySelectorAll("u").forEach(u=>u.remove());e.insertAdjacentHTML("beforeend",g)}
    if(now){e.offsetWidth;e.style.transition=""}
  });
  clock();orderBar();enBar();
  $("stage").innerHTML=`${S.sp?"특별알바":name(S.N)} <small>▾</small>`;$("en").style.display=S.sp||S.chg?"none":"";$("coin").style.marginLeft=S.sp||S.chg?"auto":"";
  $("coin").innerHTML=`<img alt="코인" src="${COIN}">${coin>=1e6?num(coin):Math.round(coin).toLocaleString("ko-KR")/* 100만부터만 줄여서 */}`;
  for(const k of["undo","mix","out"]){const m=$(k).lastElementChild,f=S.use[k]>0;m.className=f?"":"pay";m.innerHTML=f?`무료 ${S.use[k]}`:`<img alt="코인" src="${COIN}">${cost()}`}
  const can=k=>S.use[k]>0||coin>=cost(),held=hold.length;
  $("undo").disabled=!can("undo")||!hist.length||!!S.end;$("mix").disabled=!can("mix")||!!S.end;
  $("out").disabled=!can("out")||!S.tray.length||held>=3||(!!S.end&&!picking);$("out").classList.toggle("on",picking);
}
const BOLT=`<img class="bolt" alt="에너지" src="${A}energy.webp">`,able=()=>o.energy().e>=EN.use;
/* 모자랄 때: 한 판을 할 수 있을 때까지 남은 시간 */
const until=()=>{const x=o.energy(),m=Math.max(1,Math.ceil((x.at+(EN.use-x.e-1)*STEP-Date.now())/6e4)),h=Math.floor(m/60);return`${h?h+"시간 ":""}${m%60?m%60+"분 ":""}뒤에 할 수 있어요`};
/* 에너지를 누르면 언제 어떻게 차는지 말풍선으로 */
let tipT=0,tipH="",got=false;const onTake=()=>{if(short&&able())mixGo(short)};
const gratis=()=>!!o.free&&o.free();/* free()는 카드 누르기 함수라 다른 이름으로. */
/* 위쪽 에너지에서 받기: 부족 창에 받기 버튼이 떠 있으면 겹치니 뺌 */
const topFree=()=>gratis()&&!(shown()&&$("fre"));
function take(){if(!gratis())return;o.onFree();sfx("hit");got=true;enBar();onTake&&onTake()}
const hm=ms=>{const t=Math.max(1,Math.ceil(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t/60)%60,c=t%60;return h?`${h}시간${m?` ${m}분`:""}`:m?`${m}분${c?` ${c}초`:""}`:`${c}초`};
function enTip(){
  const x=o.energy(),n=Date.now(),t=$("tip"),a=app.getBoundingClientRect(),b=$(app.classList.contains("lobby")?"een":"en").getBoundingClientRect(),z=a.width/app.clientWidth||1;
  /* 받을 무료 에너지가 있으면 작은 버튼 하나만, 없으면 차는 시간 설명 */
  const fr=topFree(),h=fr?`<button id="fr">무료 ${EN.free} 받기</button>`:got?`<b style="margin:0">에너지 ${EN.free}을 받았어요</b>`:`<b>${EN.min}분에 1씩 차요</b>${x.at?`가득 차기까지 ${hm(x.at-n+(EN.max-x.e-1)*STEP)}`:"지금 가득 찼어요"}`;t.classList.toggle("sm",fr);
  if(h!==tipH)t.innerHTML=tipH=h;/* 누르는 중에 버튼이 바뀌지 않게 달라졌을 때만 */t.hidden=false;
  /* 에너지 칸 바로 아래 가운데. 화면 밖으로는 안 나가게 */
  const c=(b.left+b.width/2-a.left)/z,w=t.offsetWidth,l=Math.max(10,Math.min(app.clientWidth-10-w,c-w/2));
  t.style.left=l+"px";t.style.top=(b.bottom-a.top)/z+9+"px";t.style.setProperty("--ax",c-l-2+"px");
}
/* 충전 안내 말풍선: 에너지가 모자랄 때만, 시작 버튼 바로 아래에 붙음. 창 테두리에 걸쳐 나가도 됨 */
function chBub(){
  const c=$("chb"),g=$("go"),on=!!g&&app.classList.contains("lobby")&&!able();c.classList.toggle("on",on);if(!on)return;
  const a=app.getBoundingClientRect(),z=a.width/app.clientWidth||1,b=g.getBoundingClientRect(),x=(b.left+b.width/2-a.left)/z,w=c.offsetWidth,l=Math.max(10,Math.min(app.clientWidth-10-w,x-w/2));
  c.style.left=l+"px";c.style.top=(b.bottom-a.top)/z+9+"px";c.style.setProperty("--ax",x-l+"px");
}
function enBar(){chBub();if(!$("tip").hidden){if(performance.now()>tipT)$("tip").hidden=true;else enTip()}const L=$("een"),D=topFree()?'<u class="dot"></u>':"";if(L)L.innerHTML=`${BOLT}${o.energy().e}/${EN.max}${D}`;$("en").innerHTML=`${BOLT}${o.energy().e}${app.clientWidth<=375?"":"/"+EN.max}${D}`}
function orderBar(){
  const O=S.ord,b=$("ord"),h=$("hint"),rp=!O&&!S.o.sec&&S.C.some(c=>tied(S.C,c));
    h.hidden=S.N>3&&!rp;h.textContent=rp?`이번 판은 ${dirOf(S.C)} 카드를 누르면 밧줄이 풀려요`:"같은 물고기 세 마리를 모으세요";b.hidden=!O;if(!O)return;
  b.style.paddingLeft=O.t<0?"14px":"";
  b.innerHTML=O.t<0?`손님 주문 끝! ${O.total}번 중 ${O.done}번 성공`:`<div><i style="${bgp(art(),O.t)}"></i></div>이 물고기 먼저 세 마리!<small>주문 ${O.i}/${O.total} · 다른 것 ${O.left}번 맞추면 손님이 가요</small>`;
}
/* 카드가 물속에서 튀어나옴 */
function jump(ids){
  for(const i of ids){
    const e=el[i],s=G.bs*1.5,x=G.x0+S.C[i].x/2*G.cw*G.bs-G.cw*G.bs*.25,y=G.y0+S.C[i].y/2*G.ch*G.bs-S.C[i].z*2-G.ch*G.bs*.25,m=document.createElement("img");
    m.className="sp";m.alt="";m.src=A+"splash.webp";m.style.cssText=`width:${G.cw*s}px;height:${G.ch*s}px;transform:translate(${x}px,${y}px);z-index:${+e.style.zIndex-1}`;
    play.append(m);e.classList.add("jump");setTimeout(()=>{m.remove();e.classList.remove("jump")},700);
  }
}
function clock(){
  const c=$("clock");c.hidden=!S.o.sec;if(c.hidden)return;
  c.lastChild.firstChild.style.width=S.ms/S.o.sec/10+"%";c.firstChild.textContent=mmss(S.ms);c.classList.toggle("hot",S.ms<=15000&&S.ms>0);
}
/* 창이 떠 있거나 화면을 벗어나면 시간이 멈춤 */
  let last=performance.now();
  const iv=setInterval(()=>{
    if(++nt%10===0){enBar();if(short){if(able())mixGo(short);else for(const k of["until","vt"])if($(k))$(k).textContent=until()}}
    const t=performance.now(),dt=Math.min(400,t-last);last=t;
    if(!S||!S.o.sec||S.end===1||S.end>=3||(S.end===2&&!picking)||document.hidden||shown()||app.classList.contains("wait")||app.classList.contains("mixing"))return;
    S.ms=Math.max(0,S.ms-dt);clock();
    if(!S.ms){S.end=3;picking=false;busy++;draw();timeup()}
  },100);
const snap=()=>JSON.stringify({c:S.C.map(c=>[c.at,c.ice||0,c.b||0,c.rope||0]),m:S.C.m,tray:S.tray,ord:S.ord});
function tap(id){
  const c=S.C[id];
  if(picking&&c.at==="tray")return takeOut(id);
  if(S.end||c.at==="tray"||c.at==="gone"||c.at==="wait")return;
  if(!free(S.C,c)){if(open(S.C,c))say(tied(S.C,c)?dirOf(S.C)+" 카드를 누르면 밧줄이 풀려요":melt(S.C)===id?`다른 카드를 ${c.ice}번 누르면 얼음이 깨져요`:"얼음은 숫자가 보이는 것부터 한 장씩 깨져요");el[id].classList.add("no");setTimeout(()=>el[id]?.classList.remove("no"),260);return}
  picking=false;S.moved=true;hist.push(snap());
  const run=busy,{same,boom,thaw,pop}=put(S,id);
  if(thaw.length)setTimeout(()=>{if(run===busy)for(const i of thaw){el[i]?.classList.add("crack");setTimeout(()=>el[i]?.classList.remove("crack"),220)}},0);
  if(boom!=null){
    draw();el[boom].classList.add("boom");sfx("bad");setTimeout(()=>run===busy&&burst(),620);return;
  }
  if(same){
    /* 규칙은 바로 처리하고, 사라지는 모습만 조금 늦게 */
    draw();sfx();
    const ev=clear(S,same),win=S.end===1;
    setTimeout(()=>run===busy&&same.forEach(i=>el[i].classList.add("pop")),120);
    setTimeout(()=>{if(run!==busy)return;sfx("hit");draw();jump(ev.pop);if(ev.serve)say(`주문 성공! 팁 +${num(tipOf(S.N,1))}`);if(win)setTimeout(()=>run===busy&&won(),380)},230);
  }else{
    sfx();
    if(S.end===2)setTimeout(()=>run===busy&&lost(),380);
    draw();jump(pop);
  }
}
function box(h){$("box").innerHTML=h;$("box").scrollTop=0;$("dim").classList.add("on")}
  const on=(i,f)=>{const b=$(i);if(b)b.onclick=f};
  const noteF=()=>S.sp?'<p class="note">그만하면 오늘 특별알바는 끝나요</p>':S.chg?'<p class="note">충전한 판은 다시 하기 없어요</p>':'<p class="note">실패해도 에너지는 안 줄어요</p>';
  function pay(n){coin-=n;o.onSpend(n)}
  /* 무료 횟수부터 쓰고, 없으면 코인 */
  function spend(k){if(S.use[k]>0){S.use[k]--;return true}if(coin<cost()){say("코인이 모자라요");return false}pay(cost());return true}
  const again=()=>S.sp||S.chg?home():intro(S.N),reT=()=>S.sp||S.chg?"그만하기":"다시 하기";
  /* 판 시작. 타임어택은 시간이 바로 가지 않게 안내부터 */
  function intro(N){start(N);begin(N)}
  function begin(N){
    const rp=S.C.some(c=>c.rope)?`이번 판은 ${dirOf(S.C)} 카드를 누르면 밧줄이 풀려요`:"";
    if(!S.o.sec){if(rp&&S.ord)say(rp);return teach()}
    box(`<h2>타임어택!</h2><p>${mmss(S.ms)} 안에 모두 치워 주세요${rp?`<br>${dirOf(S.C)} 카드를 누르면 밧줄이 풀려요`:""}</p>${!S.chg&&gift(N)?`<div class="wage b"><img alt="" src="${PIECE}">성공하면 교환조각 +1</div>`:""}<button class="big" id="go">시작</button>`);
    on("go",()=>{close()});
  }
  /* 처음 보는 특수 카드면 한 번 설명 (기기마다 한 번. 규칙이 바뀌면 TK 숫자를 올려 다시 보여 줌) */
  const TK="fishing-alba-teach-3",seen=new Set((()=>{try{return JSON.parse(localStorage.getItem(TK))||[]}catch{return[]}})());
  function teach(){
    const k=S.o.sec?0:Object.keys(S.o.f).find(k=>NEW[k]&&!seen.has(k)),n=k&&NEW[k];if(!n)return;
    box(`<img class="new" alt="" src="${A}${n[0]}.webp"><h2>${n[1]}</h2><p>${n[2]}</p><button class="big" id="go">알겠어요</button>`);on("go",()=>{seen.add(k);try{localStorage.setItem(TK,JSON.stringify([...seen]))}catch{}close();teach()});
  }
  /* 진짜 판으로 들어가기. 에너지가 모자라면 알바 화면에서 알려 줌 */
  function enter(N){
    if(able())return intro(N);
    start(N);lack(N);
  }
  function lack(N){
    const pr=spOk(),fr=gratis(),cp=wage(N)*3/2;short=N;
    /* 오늘 무료 에너지를 안 받았으면 특별알바 대신 받기. 코인 충전은 일당 1.5배 (2027-01-01) */
    box(`<h2>에너지가 모자라요</h2><img class="hero" alt="" src="${A}energy.webp"><p>한 단계에 ${EN.use}이 필요해요<br><b id="until" style="color:#1d4a7a">${until()}</b></p><div class="row"><button class="big g" id="hm">닫기</button>${fr?`<button class="big" id="fre">무료 ${EN.free} 받기</button>`:pr?'<button class="big" id="pr">특별알바</button>':""}</div><button class="big" id="chg" style="width:100%;margin-top:8px${coin<cp?";opacity:.5":""}">${num(cp)}코인으로 에너지 ${EN.use} 충전</button><p class="note">충전한 판은 다시 하기·교환조각 없어요</p>${pr&&!fr?'<p class="note">특별알바는 에너지가 안 들어요</p>':""}`);
    $("tip").hidden=true;enBar();on("fre",take);on("hm",()=>rest(N));on("pr",special);
    on("chg",()=>{if(coin<cp){say("코인이 모자라요");return}coin-=cp;o.onCharge&&o.onCharge(cp);S.chg=true;o.onChgUse&&o.onChgUse();sfx("hit");draw();enBar();mixGo(N)});
  }
  /* 창만 닫고 판은 어둡게 덮어 둠. 에너지가 되면 시작 버튼, 모자라면 남은 시간(누르면 창이 다시 뜸) */
  function rest(N){
    if(!S||S.N!==N||S.sp||S.moved||S.end)start(N);
    close();$("box").innerHTML="";app.classList.add("wait");const v=$("veil");
    if(able()){short=0;v.innerHTML=`<button class="big" id="vg">${nth(N)}단계 시작 ${BOLT}${EN.use}</button>`;v.onclick=null;on("vg",()=>{sfx();app.classList.remove("wait");begin(N)})}
    else{short=N;v.innerHTML=`<span id="vt">${until()}</span>`;v.onclick=()=>{sfx();lack(N)}}
    enBar();
  }
  /* 에너지가 채워지면 카드가 자리를 바꾸며 섞이고 시작 */
  function mixGo(N){
    short=0;close();$("box").innerHTML="";app.classList.remove("wait");app.classList.add("mixing");sfx("mix");
    const run=++busy,ids=S.C.filter(c=>c.at==="board").map(c=>c.id);
    const swap=()=>{const p=ids.map(i=>el[i].style.transform);for(let i=p.length-1;i>0;i--){const j=rnd(i+1);[p[i],p[j]]=[p[j],p[i]]}ids.forEach((id,i)=>el[id].style.transform=p[i])};
    swap();for(const t of[230,460])setTimeout(()=>run===busy&&S&&swap(),t);
    setTimeout(()=>{
      if(run!==busy||!S)return;
      const pool={};for(const i of ids)pool[S.C[i].t]=(pool[S.C[i].t]||0)+1;
      for(let i=0;i<50;i++)if(deal(S.C,pool,6))break;
      draw();setTimeout(()=>{if(run!==busy||!S)return;app.classList.remove("mixing");begin(N)},260);
    },690);
  }
  /* 오늘의 특별알바: 설명 창부터 보여 주고, 시작을 누르면 오늘 기회를 씀 */
  function special(){
    if(!spOk())return home();
    start(spN(),true);
    box(`<h2>오늘의 특별알바</h2><p>가장 어려운 판을 ${mmss(S.ms)} 안에 치워요<br>기회는 하루 한 번, 에너지는 안 들어요${S.C.some(c=>c.rope)?`<br>${dirOf(S.C)} 카드를 누르면 밧줄이 풀려요`:""}</p><div class="wage"><img alt="" src="${A}pay.webp">일당 ${num(SPW)}</div><div class="row"><button class="big g" id="hm">닫기</button><button class="big" id="go">시작</button></div>`);
    on("hm",home);on("go",()=>{o.onSpecialGo();close()});
  }
  function won(){
    sfx("win");const N=S.N;
    if(S.sp){
      if(!S.paid){S.paid=true;coin+=SPW;o.onSpecial(SPW);draw()}
      box(`${pic(art(),S.last)}<h2>특별알바 성공!</h2><div class="wage"><img alt="" src="${A}pay.webp">일당 +${num(SPW)}</div><p>내일 또 할 수 있어요</p><button class="big" id="hm">처음으로</button>`);
      on("hm",home);return;
    }
    const tip=S.ord?tipOf(N,S.ord.done):0;
    if(!S.paid){S.paid=true;best=N+1;coin+=wage(N)+tip;vil(N);o.onWin(N,tip,R.slice(0,bun(N)+1),!!S.chg);draw()}
    /* 이 마을 알바를 처음(새 도장)이나 두 번째(금테두리)로 다 했으면 물고기 그림 대신 도장판에 찍힘 */
    const nst=pos(N)===9&&R.slice(0,bun(N)).filter(x=>x===vil(N)).length<2,head=nst?`<div class="stw">${stamps(vil(N))}</div>`:pic(vil(N),S.last);
    const g=S.chg?0:gift(N),nv=pos(N)===9?`<p>다음은 ${job(N+1)}예요</p>`:"";
    box(`${head}<h2>${name(N)} 성공!</h2><div class="${g?"two":""}"><div class="wage"><img alt="" src="${A}pay.webp">일당 +${num(wage(N))}</div>${g?`<div class="wage b"><img alt="" src="${PIECE}">조각 +1</div>`:""}</div>${tip?`<div class="wage b">손님 주문 ${S.ord.done}번 · 팁 +${num(tip)}</div>`:""}${nv}<div class="row"><button class="big g" id="hm">닫기</button><button class="big" id="nx">다음 단계 ${BOLT}${EN.use}</button></div>`);on("hm",()=>rest(N+1));
    on("nx",()=>enter(N+1));
  }
  function lost(){
    sfx("bad");
    const go=(S.use.out>0||coin>=cost())&&S.C.filter(c=>c.at==="hold").length<3;
    box(`<h2>칸이 꽉 찼어요</h2><p>남은 카드 ${left()}장</p><div class="row"><button class="big${go?" g":""}" id="re">${reT()}</button>${go?`<button class="big" id="go">1장 빼기 · ${S.use.out>0?"무료":num(cost())+"코인"}</button>`:""}</div>${noteF()}`);
    on("go",()=>{close();pickOn()});on("re",again);
  }
  function burst(){
    const go=S.use.undo>0||coin>=cost();
    box(`<h2>폭탄이 터졌어요</h2><p>숫자가 0이 되기 전에 담아 주세요</p><div class="row"><button class="big${go?" g":""}" id="re">${reT()}</button>${go?`<button class="big" id="go">되돌리기 · ${S.use.undo>0?"무료":num(cost())+"코인"}</button>`:""}</div>${noteF()}`);
    on("go",()=>{S.end=0;close();undo()});on("re",again);
  }
  function timeup(){
    sfx("bad");
    box(`<h2>시간이 다 됐어요</h2><p>남은 카드 ${left()}장</p><button class="big" id="re">${reT()}</button>${noteF()}`);on("re",again);
  }
  function pickOn(){picking=true;draw();say("뺄 카드를 누르세요")}
  function takeOut(id){
    if(!spend("out"))return;
    picking=false;S.end=0;hist=[];S.tray=S.tray.filter(i=>i!==id);{const pop=loose(S);/* 판에 누를 카드가 없으면 얼음·밧줄 풀기 */S.C[id].at="hold";sfx();draw();jump(pop)}
  }
  $("out").onclick=()=>{if(S.end)return;if(picking){picking=false;draw()}else pickOn()};
  function undo(){
    if(S.end||!hist.length||!spend("undo"))return;
    const h=JSON.parse(hist.pop());picking=false;
    S.C.forEach((c,i)=>{[c.at,c.ice,c.b,c.rope]=h.c[i];el[i].classList.remove("boom")});S.C.m=h.m;S.tray=h.tray;S.ord=h.ord;busy++;sfx("back");draw();
  }
  $("undo").onclick=undo;
  $("mix").onclick=()=>{
    if(S.end)return;
    const have={},pool={};for(const c of S.tray.map(i=>S.C[i]))have[c.t]=(have[c.t]||0)+1;
    for(const c of S.C)if(c.at==="board"||c.at==="hold"||c.at==="wait")pool[c.t]=(pool[c.t]||0)+1;
    let r=null;const old=S.C.map(c=>c.t);for(let i=0;i<200&&!r;i++){r=deal(S.C,pool,6,have);if(r&&i<150&&!mixed3(S.C,S.pops))r=null}
    if(!r)S.C.forEach((c,i)=>c.t=old[i]);
    if(!r)return say("칸이 모자라요. 1장 빼기를 먼저 써요");
    if(!spend("mix"))return;
    /* 폭탄은 다시 5부터. 섞기 전으로는 못 되돌림 */
    S.C.forEach(c=>{if(c.at==="board"){c.sn=0;if(c.b>0)c.b=BOMB}});hist=[];
    picking=false;sfx("mix");draw();
  };
  /* 의뢰창 (홈 화면 위) */
  $("dim").addEventListener("click",e=>{if(e.target===$("dim")&&app.classList.contains("lobby"))o.onClose()});
  function home(){
    const N=best,sp=pos(N)===9;
    if(S){busy++;S=null;picking=false;o.onLobby?.()}
    app.classList.add("lobby");app.classList.remove("wait","mixing");short=0;app.style.backgroundImage="none";
    const top=`<button class="een" id="een" aria-label="에너지 설명"></button><button class="ex" id="ex" aria-label="닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>`;
    const jobBox=`<div class="job"><img alt="" src="${A}job.webp"><div><b>${nth(N)}단계 · 물고기 분류하기</b><span>${sp?`타임어택! ${mmss(spec(N).sec*1000)} 안에 끝내기`:"같은 물고기 세 마리씩 담기"}</span></div></div>`;
    const pr=best>1&&o.special?`<button class="big g" id="pr" style="position:relative${spOk()?"":";opacity:.5"}"${spOk()?"":" disabled"}>특별알바${spOk()?'<u class="dot" style="top:-1px;right:0" aria-hidden="true"></u>':" ✓"}</button>`:"";
    box(top+`<h2 style="margin:2px 0 -2px">마을알바</h2><p>${VIL[vil(N)][1]} 어판장에서 일손을 구해요</p>${jobBox}${bar(N)}<div class="two"><div class="wage b">${BOLT}${EN.use} 사용</div><div class="wage"><img alt="" src="${A}pay.webp">일당 ${num(wage(N))}</div></div>${gift(N)?`<div class="wage b"><img alt="" src="${PIECE}">성공하면 교환조각 +1</div>`:""}<div class="row">${pr}<button class="big" id="go">${nth(N)}단계 시작</button></div>`);
    enBar();$("chb").onclick=()=>{sfx();enter(N)};on("een",enTap);on("ex",o.onClose);
    on("go",()=>enter(N));on("pr",special);on("hm",o.onClose);
  }
  $("box").addEventListener("click",e=>{if(e.target.closest("button"))sfx()});
  const enTap=e=>{e.stopPropagation();sfx();if($("tip").hidden){tipT=performance.now()+8000;got=false;enTip()}else $("tip").hidden=true};
  $("en").onclick=enTap;
  $("stage").onclick=()=>{sfx();if($("stp").hidden)stTip();else $("stp").hidden=true};
  $("tip").onclick=e=>{if(e.target.closest("#fr")){take();tipT=performance.now()+2500;enTip()}};
  app.addEventListener("click",e=>{if(!e.composedPath().some(x=>x&&(x.id==="en"||x.id==="een"||x.id==="tip")))$("tip").hidden=true;if(!e.composedPath().some(x=>x&&(x.id==="stage"||x.id==="stp")))$("stp").hidden=true},true);
  $("x").onclick=()=>{
    sfx();
    if(shown()||S.end||(!S.moved&&!S.sp)){if(S.sp||S.chg)return home();return o.onClose()}
    box(`<h2>그만할까요?</h2><p>${S.sp?"나가면 오늘 특별알바는 끝나요":S.chg?"나가면 충전한 판은 끝나요":"지금 판은 처음부터 다시 해요<br>에너지는 안 줄어요"}</p><div class="row"><button class="big g" id="hm">나가기</button><button class="big" id="go">계속하기</button></div>`);
    on("go",close);on("hm",S.sp||S.chg?home:o.onClose);
  };
  const rs=()=>S?draw(true):enBar();addEventListener("resize",rs);
  /* 특수 카드 그림을 미리 받아 둠 */
  for(const k of["rope","ice","bomb","q","splash","note","energy"])new Image().src=A+k+".webp";
  home();
  return()=>{if(dead)return;dead=true;busy++;clearInterval(iv);clearTimeout(mt);removeEventListener("resize",rs);root.innerHTML=""};
}
window.FAlba={mount,EN,energy,wage,gift};
})();
