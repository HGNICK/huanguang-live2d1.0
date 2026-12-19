// Huanguang / Misakago LangCore NB3 v3. One skull, mirrored yaw and three elevations.
// Use model-space Bézier controls for the shared face. Normalized lateral coordinate
// u in [-1,1] has cubic control ordinates [-1,-1/3,1/3,1], u² has [1,-1/3,-1/3,1].
export function turnGrid(r){
 const h=r.head9Axis
 h.parallaxScale=0 // avoid applying the default per-strand parallax on top of these controls
 const zero=()=>({dx:Array(16).fill(0),dy:Array(16).fill(0)})
 const box={x:416,y:75,w:168,h:180}
 h.groups.head={bounds:{...box}}
 h.groups.face={bounds:{...box}}
 h.groups.hair={bounds:{x:360,y:8,w:280,h:282}}
 const keys={center:[0,0],up:[0,1],down:[0,-1],left:[-1,0],right:[1,0],
  upLeft:[-1,1],upRight:[1,1],downLeft:[-1,-1],downRight:[1,-1]}
 const snap=n=>+n.toFixed(5)
 for(const [key,[x,y]] of Object.entries(keys)){
  const face=h.groups.face[key]=zero(),skull=h.groups.head[key]=zero(),hair=h.groups.hair[key]=zero()
  for(let i=0;i<16;i++){
   const j=i>>2,u=((i%4)*2-3)/3,q=Math.abs(u)===1?1:-1/3
   const yaw=x*(1-.06*Math.abs(y)),turn=Math.abs(yaw)
   // Move the bridge farther than the temples. Foreshorten the far eye
   // without changing the relation between lids, masks and catchlights.
   face.dx[i]=snap(yaw*([12,27,32,30][j]-17*q)-turn*14*u)
   face.dy[i]=snap(-y*([1,13,9,0][j]-4*q)-x*y*1.04*u)
   // The cheek rim turns less than the tip of the chin. On looking up
   // the lower jaw lags behind the mouth. On looking down it foreshortens.
   skull.dx[i]=snap(yaw*([4,26,33,30][j]-[4,23,30,23][j]*q)-turn*5*u)
   skull.dy[i]=snap(-y*([0,11,11,-5][j]-3*q)-x*y*.86*u+Math.max(0,-y)*1.4)
   hair.dx[i]=snap(x*([0,8,15,10][j]-4*q)-turn*2*u)
   hair.dy[i]=snap(y*[2,-1,-2,2][j])
  }
  for(const [id,set] of Object.entries(h.parts)){
   const g=set[key]=structuredClone(set.center)
   if(id.startsWith('hair_bangs'))for(let i=0;i<16;i++){
    const j=i>>2, rim=(i%4===0||i%4===3)?1:-1/3
    g.dx[i]=snap(g.dx[i]+x*[0,11,18,11][j]*(1-.9*rim))
    g.dy[i]=snap(g.dy[i]-y*[0,5,4,1][j]*(1-.86*rim))
   }
  }
 }
}
