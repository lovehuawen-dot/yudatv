import * as T from './three.js';
const AO=[];
const $=id=>document.getElementById(id),o=document.documentElement.dataset.studio==='oni',box=$('figure'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let pad=$('turntable'),pose=0,keyLight,rimLight,left,legs=[],magnify=1,gl,scene,cam,group,head,eyes,hand,idx=0,down,spin=-.16,pitch=0,move=0,tick=0,anim=0,last=0;
const ink=0x34172a,white=0xfff3ea,skin=0xffdbbb,pink=0xff6a84,leaf=0x88c717,yellow=0xffbc13;
function sphere(p,x,y,z,w,h,d,c,r=0,rough=.46){
 let m=new T.Mesh(new T.SphereGeometry(1,w>.68?92:w<.055?12:36,w>.68?64:w<.055?8:24),new T.MeshStandardMaterial({color:c,roughness:rough}));m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=r;p.add(m);return m
}
function curve(p,c,w,...points){let m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),20,w,9,false),new T.MeshStandardMaterial({color:c}));p.add(m)}
function part(p,x,y,z){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function clover(p,x,y,z,r){for(let i=0;i<4;i++){let a=i*Math.PI/2+.38;sphere(p,x+r*Math.cos(a),y+r*Math.sin(a),z,r*.93,r*.91,r*.52,leaf,a)}sphere(p,x,y,z+.046,r*.44,r*.44,.041,yellow)}
const TAU=2*Math.PI;
function surface(g,fn){
 let a=g.attributes.position,u=g.attributes.uv;
 for(let i=0;i<a.count;i++)a.setXYZ(i,...fn(a.getX(i),a.getY(i),a.getZ(i),u.getX(i),u.getY(i)));
 g.computeVertexNormals();return g
}
function add(p,g,c,rough=.43){
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:rough,side:T.DoubleSide}));p.add(m);return m
}
function strand(p,c,width,depth,...ps){
 let line=new T.CatmullRomCurve3(ps.map(v=>new T.Vector3(...v)));
 let g=surface(new T.PlaneGeometry(1,1,46,48),(x,y,z,u,v)=>{
 let a=line.getPoint(v),dir=line.getTangent(v),w=Math.pow(Math.max(0,Math.sin(Math.PI*v)),o?.73:.56)*width;
 let perp=new T.Vector3(-dir.y,dir.x,0).normalize(),b=new T.Vector3().crossVectors(dir,perp).normalize();
 a.addScaledVector(perp,w*Math.cos(TAU*u));a.addScaledVector(b,w*depth*Math.sin(TAU*u));return a.toArray()
 });let m=add(p,g,c,.285);
 if(p===head){m.material.dispose();m.material=new T.MeshPhysicalMaterial({color:c,roughness:.29,clearcoat:.44,clearcoatRoughness:.19,side:T.DoubleSide})}
 return m
}
function dress(p,c){
 cloth(p,c,[[-1.025,.444,.01],[-1.19,.566,.051],[-1.425,.753,.077],[-1.639,.858,.092],[-1.666,.852,.092],[-1.665,.809,.092],[-1.43,.666,.069],[-1.29,.09,.005]],11)
}
let knit;
function fabric(m){
 if(!knit){let data=new Uint8Array(128*128);
 for(let i=0;i<data.length;i++){let x=i%128,y=i>>7;data[i]=128+Math.round(75*Math.sin(x*TAU/8+1.36*Math.cos(y*TAU/8))+25*Math.sin(y*TAU/4))}
 knit=new T.DataTexture(data,128,128,T.RedFormat);knit.wrapS=knit.wrapT=T.RepeatWrapping;knit.repeat.set(5,2.6);knit.magFilter=T.LinearFilter;knit.minFilter=T.LinearMipmapLinearFilter;knit.generateMipmaps=true;knit.needsUpdate=true}
 m.material.bumpMap=knit;m.material.bumpScale=.008;m.material.roughness=.83
}
function portraitMap(face,rabbit,cat){
 let g=face.geometry,a=g.attributes.position,uv=g.attributes.uv;
 for(let i=0;i<a.count;i++){
 let x=a.getX(i),y=a.getY(i),z=a.getZ(i);
 uv.setXY(i,z>0?.5+x*.5:(x<0?0:1),z>0?.5+y*.5:(y<0?0:1));
 a.setXYZ(i,x*(1+.045*Math.exp(-((y+.42)**2)/.08)),y,z>0?Math.pow(z,.82):z)
 }
 g.computeVertexNormals()
 if(typeof document==='undefined')return;
 const c=document.createElement('canvas');c.width=c.height=1536;
 const b=c.getContext('2d');b.scale(1.5,1.5);
 b.fillStyle=rabbit?'#fff3ea':'#ffddc2';b.fillRect(0,0,1024,1024);
 b.translate(512,rabbit?495:526);b.lineCap='round';b.lineJoin='round';
 function line(d,color,w=0){let p=new Path2D(d);if(w){b.strokeStyle=color;b.lineWidth=w;b.stroke(p)}else{b.fillStyle=color;b.fill(p)}}
 function spot(x,y,w,h,col){b.fillStyle=col;b.beginPath();b.ellipse(x,y,w,h,0,0,TAU);b.fill()}
 function tint(x,y,w,h,col){b.save();b.translate(x,y);b.scale(w,h);let t=b.createRadialGradient(0,0,0,0,0,1);t.addColorStop(0,col);t.addColorStop(1,'rgba(255,116,98,0)');spot(0,0,1,1,t);b.restore()}
 const cocoa='#39202a';
 for(let j of [-1,1]){
 b.save();b.scale(j,1);
 if(rabbit){
 spot(185,-39,24,27,'#35222a');spot(178,-50,6,6,'white');
 line('M0 62 Q21 122 110 90 Q171 69 129 35',cocoa,19);b.restore();continue
 }
 tint(288,154,163,105,'#ff8775');
 for(let n=0;n<4;n++)line('M'+(249+n*23)+' 138 l-8 40',o?'#ed8875':'#a44b2b',o?3:8)
 b.translate(211,2);b.scale(.952,1.017);
 line('M-98 -184 Q-10 -242 91 -174',cat?'#a02640':'#623721',8)
 if(cat&&j===1){
 line('M-92 45 Q-5 -55 128 23 L162 10 L128 45 L143 61 Q14 5 -92 45',cocoa);line('M-66 0 Q-36 -25 10 -21','#df816f',5);b.restore();continue
 }
 tint(0,-78,155,95,'#f08c71');
 let border='M-124 27 C-126 -130 30 -150 98 -69 C143 -16 131 79 71 104 C-9 136 -114 108 -124 27Z';
 line(border,'#fffaf6');b.save();b.clip(new Path2D(border));
 b.translate(-13,-3);spot(0,13,101,113,cocoa)
 let grad=b.createLinearGradient(0,-98,0,123);
 [cat?['#4d132e','#ba164c','#ff6691','#ffdfad']:o?['#151332','#144d98','#06bffa','#a4fff9']:['#79370e','#d87a04','#ffbd0d','#fff594']][0].forEach((s,k)=>grad.addColorStop(k/3,s))
 spot(0,13,94,106,grad);spot(-6,-8,o?48:31,o?61:65,o?'#18132c':'#853a08')
 for(let k=-2;k<=2;k++)spot(k*27,91-k*k*6,5,9,'#fff4b69c')
 spot(-j*37,-47,30,32,'#fff');spot(-j*70,0,8,8,'#fff')
 b.translate(j*48,20);line('M0 -27 Q4 -3 21 0 Q4 4 0 30 Q-5 4 -21 0 Q-4 -4 0 -27',cat?'#ffed54':'white');b.restore()
 line('M-124 12 C-118 -131 28 -160 108 -87 Q132 -65 163 -85 L140 -42 L175 -46 L143 -7 Q142 54 90 95 C167 -30 9 -198 -124 12',cocoa)
 line('M-95 -94 Q-46 -149 33 -143','#af5648',5);b.restore()
 }
 if(!rabbit){
 tint(0,102,24,20,'#f09872');spot(-3,99,7,5,'#fff3cc')
 let d='M-108 167 C-106 140 102 140 108 167 C111 349 -111 349 -108 167Z'
 line(d,'#8f2931');b.save();b.clip(new Path2D(d));spot(0,288,108,70,'#ff7771');if(o)spot(0,145,85,24,'#fffaf8');b.restore();line(d,'#ab3932',5)
 }
 let m=face.material,t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;m.map=t;m.color.set(0xffffff);m.roughness=.75;m.emissiveMap=t;m.emissive.setScalar(.19)
}
function sweep(p,color,path,ratio=.75,shine=true){
 let line=new T.CatmullRomCurve3(path.map(([x,y,z])=>new T.Vector3(x,y,z))),N=64,U=40;
 let g=surface(new T.PlaneGeometry(1,1,U,N),(x,y,z,u,v)=>{
 let t=v*(path.length-1),i=Math.min(path.length-2,Math.floor(t)),w=t-i;
 let a=path[Math.max(i-1,0)][3],b=path[i][3],c=path[i+1][3],d=path[Math.min(i+2,path.length-1)][3];
 let r=Math.max(.001,b+.5*w*((c-a)+w*((2*a-5*b+4*c-d)+w*(3*b-a-3*c+d))));
 let m=line.getPoint(v),dir=line.getTangent(v),s=new T.Vector3(-dir.y,dir.x,0).normalize(),h=new T.Vector3().crossVectors(dir,s).normalize(),q=u*TAU;
 let fl=shine&&o?1+.023*Math.sin(q*8+v*2):1;
 return m.addScaledVector(s,r*Math.cos(q)*fl).addScaledVector(h,r*ratio*Math.sin(q)*fl).toArray()
 });
 let m=add(p,g,color,shine?(o?.31:.20):.78);
 if(!shine){fabric(m);return m}
 m.name=o?'Ribbon hair':'Jelly hair';
 let uv=g.attributes.uv,col=[];
 for(let i=0;i<uv.count;i++){
 let a=uv.getX(i)*TAU,t=uv.getY(i),k=o?.94+.055*Math.cos(12*a+t)+.031*Math.sin(19*a-t):1;
 col.push(k*(.77+.29*t),k*(.68+.42*t),k*(.73+.28*t))
 }
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));m.material.vertexColors=true;return m
}
function locks(o,cat,c){
 let S=(path,d)=>sweep(head,c,path,d);
 for(let j of [-1,1]){
 let side=(path,d)=>S(path.map(([x,y,z,r])=>[x*j,y,z,r]),d);
 if(!o){
 side([[.06,1.31,.02,.025],[.58,1.03,.57,.366],[.91,.56,.63,.328],[1.09,.09,.59,.245],[1.28,-.27,.49,.203],[1.30,-.43,.47,.05],[1.28,-.44,.47,0]],.94);
 side([[.89,.55,.31,.03],[1.04,.04,.54,.17],[.93,-.43,.64,.132],[.99,-.77,.64,.109],[1.18,-.88,.71,0]]);
 for(let k=0;k<4;k++)side([[.44,1.2,-.27,.04],[.95-.15*k,.39,-.39-.19*k,.466],[1.18-.245*k,-.47,-.39-.17*k,.461],[1.59-.329*k,-1.14,-.41-.18*k,.444],[1.43-.313*k,-1.58-.09*k,-.43-.19*k,.355],[1.11-.29*k,-1.78-.094*k,-.48-.18*k,.196],[.89-.265*k,-1.76-.09*k,-.49-.18*k,0]],1.1)
 }else{
 side([[.06,1.37,.015,.015],[.61,1.12,.62,.34],[1.015,.576,.66,.31],[1.119,-.073,.56,.257],[.939,-.59,.689,.134],[.631,-.714,.82,0]],.83);
 side([[.94,.515,.44,.05],[1.10,-.034,.39,.23],[1.015,-.64,.361,.155],[1.13,-.924,.394,0]]);
 if(cat){
 let ear=part(head,j*.994,1.242,.26);ear.rotation.z=-j*.51;
 for(let k=0;k<2;k++){
 let shape=new T.Shape();shape.moveTo(-.461,-.27);shape.quadraticCurveTo(-.42,.118,-.052,.545);shape.quadraticCurveTo(.06,.67,.15,.495);shape.quadraticCurveTo(.414,.093,.426,-.29);shape.closePath();
 let m=add(ear,new T.ExtrudeGeometry(shape,{depth:.074,bevelThickness:.06,bevelSize:.046,bevelSegments:6}),k?0xffc4c9:c);
 if(k){m.scale.setScalar(.69);m.position.z=.091}}
 for(let k=0;k<3;k++)side([[.72,1,-.29,.02],[1.24,.39,-.19-.228*k,.277],[1.33-.177*k,-.193,-.25-.27*k,.329],[1.52-.25*k,-.603,-.31-.25*k,.22],[1.211-.194*k,-.88,-.31-.23*k,0]])
 }else{
 for(let k=0;k<4;k++)side([[.81,1.04,-.029,.05],[1.24+.058*k,1.025,-.23+.125*k,.247],[1.59-.065*k,.57,-.343+.18*k,.307],[1.67-.098*k,.088,-.344+.21*k,.265],[2.006-.142*k,-.438,-.32+.21*k,.302],[1.958-.179*k,-.936-.057*k,-.29+.206*k,.145],[1.606-.177*k,-1.156-.081*k,-.283+.186*k,0]],1.13)
 clover(head,j*1.177,.955,.666,.187);clover(head,j*1.009,.504,.966,.096)
 }}
 }
 if(!o){
 S([[-.58,1.14,.29,.05],[-.39,1.118,.677,.302],[-.238,.823,.957,.398],[.006,.517,1.047,.365],[.138,.305,1.129,.214],[.171,.203,1.12,.09],[.172,.184,1.102,0]],.88)
 }else if(!cat){
 for(let [x,y,r] of [[-.82,.31,.24],[-.52,.206,.266],[-.219,.168,.271],[.113,.294,.227],[.447,.449,.187]]){
 S([[x*.32,1.38,.099,.01],[x*.69-.136,1.10,.763,r*.83],[x,.68,1.015-x*x*.28,r],[x+.218,y+.143,1.076-x*x*.225,r*.52],[x+.43,y,1.048-x*x*.231,0]],.582)}
 }else for(let x of [-.716,-.37,-.021,.317,.642])S([[x*.45,1.374,.16,.02],[x,1,.826,.235],[x+.035,.55,1.051-x*x*.41,.228],[x+.092,.33+x*x*.39,1.094-x*x*.41,.166],[x+.109,.294+x*x*.39,1.077-x*x*.41,0]],.687)
}
function cloth(p,c,rings,n=12){
 let line=new T.CatmullRomCurve3(rings.map(a=>new T.Vector3(a[0],a[1],a[2])));
 let g=surface(new T.PlaneGeometry(1,1,144,44),(x,y,z,u,v)=>{
 let a=u*TAU,f=line.getPoint(v),r=f.y+f.z*(Math.cos(a*n+.8*v)+.22*Math.cos(a*2*n+1.1*v))+.006*Math.sin(a*5+v*8);
 return [r*Math.sin(a),f.x+f.z*.42*Math.cos(6*a+.4),r*Math.cos(a)*.84]
 });let m=add(p,g,c);m.name='Cotton';fabric(m);return m
}
function sculpt(){
 if(group){group.children[0].children[0].material.map?.dispose();scene.remove(group);group.traverse(a=>{a.geometry?.dispose();a.material?.dispose()})}
 group=part(scene,0,-.22,0);let rabbit=!o&&idx===1,cat=o&&idx===1,hair=o?(cat?0xf8749d:0x98361e):0x216335,suit=rabbit?white:o?(cat?0xf44478:0xf25078):0x75972c;
 head=part(group,0,.69,0);head.scale.setScalar(rabbit?.93:.831);eyes=[];head.rotation.z=.06;
 sphere(head,0,-.06,.06,rabbit?1.27:1.165,rabbit?.938:1.137,1.04,rabbit?white:skin);
 if(!rabbit){
 sphere(head,0,.17,-.2,1.34,1.22,1.18,hair);
 locks(o,cat,hair);
 }else{
 for(let j of [-1,1]){sphere(head,j*.53,1.18,0,.321,.856,.26,white,-j*.26);sphere(head,j*.564,1.27,.169,.171,.561,.102,0xffa9aa,-j*.26)}
 }
 portraitMap(head.children[0],rabbit,cat);
 if(!rabbit)for(let j of [-1,1])sphere(head,j*1.117,-.335,.273,.179,.229,.137,skin,j*.36)
 if(!o&&!rabbit){
 for(let j of [-1,1]){
 sphere(group,j*.148,-.485,.391,.165,.103,.071,white,j*.19);
 
 }
 }
 if(rabbit)sphere(group,0,-1.18,-.456,.263,.25,.251,white)
 if(rabbit)sphere(group,0,-.935,0,.765,.958,.672,white)
 else cloth(group,o&&!cat?0xfff6e8:suit,[[-.299,.199,0],[-.392,.456,.012],[-.603,.515,.009],[-.891,.54,.017],[-1.052,.584,.024],[-1.122,.582,.021],[-1.165,.551,.004],[-1.176,.521,.008]],7);
 if(!rabbit){
 if(!o){sweep(group,suit,[[-.38,-.56,.305,.092],[-.58,-.427,.014,.207],[0,-.384,-.49,.234],[.58,-.427,.014,.207],[.38,-.56,.305,.092]],1,false);}
 else fabric(sphere(group,0,-.417,-.092,.566,.27,.454,suit));
 if(!o){fabric(sphere(group,0,-.614,-.463,.55,.56,.28,suit));sphere(group,0,-.652,-.65,.476,.405,.12,0x4c791f);
 sphere(group,0,-.492,.306,.226,.336,.155,0xffc621);for(let side of [-1,1])curve(group,white,.029,[side*.061,-.523,.48],[side*.132,-.694,.482],[side*.19,-.91,.486]);}
 
 dress(group,o?suit:ink);
 if(cat){
 for(let j of [-1,1])sphere(group,j*.078,-.842,.47,.105,.174,.043,0xb41545,-j*.61);
 let belt=new T.Mesh(new T.CylinderGeometry(.542,.61,.114,40),new T.MeshStandardMaterial({color:ink}));belt.position.y=-1.222;group.add(belt);
 partBuckle();
 function partBuckle(){let m=new T.Mesh(new T.BoxGeometry(.211,.169,.064),new T.MeshStandardMaterial({color:yellow}));m.position.set(0,-1.217,.59);group.add(m)}
 }
 if(o&&!cat){
 for(let j of [-1,1])curve(group,white,.063,[j*.124,-.68,.46],[j*.124,-.87,.475],[j*.124,-1.03,.46]);
 curve(group,white,.061,[-.13,-.86,.48],[0,-.86,.49],[.13,-.86,.48])
 }else if(!o)for(let j of [-1,1])curve(group,white,.023,[j*.12,-.47,.407],[j*.134,-.68,.466],[j*.15,-.883,.49])
 }else sphere(group,0,-.45,0,.58,.13,.45,white);
 for(let j of [-1,1]){
 let arm=part(group,j*.435,-.542,.155);arm.rotation.z=j*(j===1?2.12:.5);if(j===1)hand=arm;else left=arm;
 if(rabbit)sphere(arm,0,-.301,.026,.224,.499,.223,white);
 else{cloth(arm,suit,[[.137,.03,0],[.03,.188,.003],[-.21,.214,.01],[-.39,.258,.012],[-.464,.236,.013],[-.514,.17,.007]],6);
 cloth(arm,suit,[[-.458,.174,.008],[-.472,.206,.008],[-.577,.209,.008],[-.595,.164,.008]],24)}
 if(!rabbit){sphere(arm,-j*.143,-.65,.081,.066,.091,.067,skin,j*.45)}
 if(!rabbit){
 sphere(arm,0,-.682,.021,.156,.151,.128,skin);
 for(let n=0;n<4;n++){let x=(n-1.5)*.069;sphere(arm,x*1.19,-.795+.013*Math.abs(n-1.5),.023,.048,.104+.042*Math.sin((n+.2)*.95),.063,skin,x*3.65)}
 
 }
 let leg=part(group,j*.31,-1.48,0);legs[(j+1)/2]=leg;
 if(rabbit){sphere(leg,0,-.318,.048,.253,.523,.251,white);continue}
 sphere(leg,0,-.239,0,.187,.403,.185,rabbit?white:skin);sphere(leg,0,-.516,0,.208,.217,.21,white);
 sphere(leg,0,-.709,.094,.256,.213,.368,rabbit?white:suit);sphere(leg,0,-.86,.094,.265,.079,.382,white);
 if(!rabbit){for(let n=0;n<3;n++)curve(leg,white,.014,[0-.107,-.611-n*.038,.359+n*.028],[0,-.60-n*.038,.401+n*.021],[0+.107,-.611-n*.038,.359+n*.028])}
 }
 group.scale.setScalar(rabbit?.92:1.01);
 if(!rabbit){
 for(let j of [-1,1]){
 let leg=legs[(j+1)/2];leg.rotation.z=-j*.15;
 if(!o){sphere(leg,0,-.316,0,.211,.351,.21,0x392f39);for(let k=0;k<2;k++)sphere(leg,0,-.31+k*.096,0,.21,.021,.211,0x8abe41)}
 }
 if(!o){
 let slime=part(hand,0,-1.087,.18);hand.userData.slime=slime;
 sphere(slime,0,0,0,.339,.249,.29,0x98ca17,0,.17)
 for(let j of [-1,1]){sphere(slime,.125*j,.017,.271,.029,.04,.017,ink);sphere(slime,.167*j,.074,.251,.041,.023,.018,pink)}
 curve(slime,ink,.014,[-.055,-.016,.292],[0,-.05,.29],[.055,-.016,.292]);sphere(slime,-.101,.145,.235,.051,.027,.018,white)
 }else if(!cat){
 sphere(group,0,-.836,.448,.229,.224,.043,0xffb414)
 for(let m of group.children)if(m.geometry?.type==='TubeGeometry'){m.position.z+=.097;m.material.color.setHex(0xff4167)}
 }
 }
 if(rabbit){
 sphere(group,-.172,-.498,.614,.178,.092,.11,pink,-.31);sphere(group,.172,-.498,.614,.178,.092,.11,pink,.31);sphere(group,0,-.5,.695,.085,.088,.055,0xffb521);
 }
}
function baked(){
 let i=0;const data=atob(AO[idx]);group.traverse(m=>{if(!m.geometry)return;
 let g=m.geometry,count=g.attributes.position.count,col=g.attributes.color||new T.BufferAttribute(new Float32Array(count*3).fill(1),3);
 for(let n=0;n<count;n++){let v=data.charCodeAt(i++)/255;let k=1-Math.min(.71,v*(m.parent===head?.86:.85));col.setXYZ(n,col.getX(n)*Math.pow(k,.82),col.getY(n)*k,col.getZ(n)*Math.pow(k,1.06))}
 g.setAttribute('color',col);m.material.vertexColors=true;
 });if(i!==data.length)throw Error("geometry mismatch")
}
function draw(t){
 if(!box.open)return;
 const elapsed=Math.min(.09,(t-last)/1000);last=t;
 let a=0;
 let mood=activePad===plinth?pose:0;
 if(activePad===plinth&&!down&&!reduced&&t-beat>3400)angle+=elapsed*.22;
 group.rotation.y=spin+angle+.029*Math.sin(a*1.7);group.rotation.x=pitch;
 group.position.y=-.02+Math.sin(a*2)*.042;
 let play=0;
 left.rotation.z=mood===1?-2.25:mood===2?-1.42:o?-1.26:-.85;left.rotation.x=-.44;
 legs[0].rotation.x=mood===2?-.89:o?-.67:-.38;legs[0].rotation.z=mood===2?-.61:-.39;legs[1].rotation.x=.61;legs[1].rotation.z=.35;
 group.rotation.z=mood===1?-.09:mood===2?.12:0;
 group.position.y+=mood===2?.12*Math.abs(Math.sin(a*3)):0;
 
 hand.rotation.x=o?-.41:-.33;hand.rotation.z=(mood===2?1.6:hand.userData.slime?2.25:2.316)+.36*play*Math.sin(a*17);
 if(hand.userData.slime)hand.userData.slime.rotation.set(.33,0,-hand.rotation.z,"ZXY");
 head.rotation.z=.157+.063*Math.sin(a*2)+play*.15;
 eyes.forEach(e=>e.scale.y=(!reduced&&a%4.1>3.96)?.09:1);
 gl.render(scene,cam)
}
function size(){if(!pad.clientHeight||!pad.clientWidth)return;let w=pad.clientWidth,h=pad.clientHeight;cam.aspect=w/h;cam.position.z=Math.max(8.2,7.5/cam.aspect)/magnify;cam.position.y=(magnify-1)*1.24-.045;cam.updateProjectionMatrix();gl.setSize(w,h,false)}
function init(){
 gl=new T.WebGLRenderer({antialias:true,alpha:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));scene=new T.Scene();cam=new T.PerspectiveCamera(38,1,.1,40);
 const w=512,h=256,arr=new Float32Array(w*h*4);
 for(let r=0;r<h;r++)for(let q=0;q<w;q++){
 let a=(q/w-.5)*TAU,b=(r/h-.5)*Math.PI,x=Math.cos(a)*Math.cos(b),y=Math.sin(b),z=Math.sin(a)*Math.cos(b);
 let soft=(x0,y0,z0,w,h)=>Math.exp(-Math.pow((x-x0)/w,6)-Math.pow((y-y0)/h,6)-Math.pow((z-z0)/.41,4));
 let l=.27+.18*y+12*soft(-.52,.64,.56,.23,.15)+8*soft(.79,.26,.53,.07,.32),gold=13*soft(.42,.59,-.68,.37,.22)+11*soft(-.79,.14,-.54,.15,.41);
 arr.set([l+gold,l*.94+gold*.68,l*.902+gold*.37,1],(r*w+q)*4)
 }
 let map=new T.DataTexture(arr,w,h,T.RGBAFormat,T.FloatType);map.mapping=T.EquirectangularReflectionMapping;map.needsUpdate=true;
 let pm=new T.PMREMGenerator(gl);scene.environment=pm.fromEquirectangular(map).texture;map.dispose();pm.dispose();
 let sun=keyLight=new T.DirectionalLight(0xffecd9,1.22);sun.position.set(-3,5,4);scene.add(sun);scene.add(new T.HemisphereLight(0xfff5ef,0xffd6de,.48));
 let fill=new T.DirectionalLight(0xffe8db,.81);fill.position.set(2,-1,5);scene.add(fill);let rim=rimLight=new T.DirectionalLight(0xffdfb9,3.08);rim.position.set(3,4,-4);scene.add(rim);
}
const loft=null,plinth=null,defaultPad=pad,activePad=pad,preview=false;
let angle=0,beat=0;
export function mount(i,ao){
 idx=i;AO[i]=ao;
 if(!gl){
 init();pad.append(gl.domElement);
 scene.environmentIntensity=.57;
 gl.setPixelRatio(Math.min(2.5,Math.max(1.55,devicePixelRatio)));
 new ResizeObserver(()=>{size();paint()}).observe(pad);
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);down=[spin,pitch,e.clientX,e.clientY]};
 pad.onpointermove=e=>{if(down){spin=down[0]+(e.clientX-down[2])*.014;pitch=T.MathUtils.clamp(down[1]+(e.clientY-down[3])*.008,-.6,.5);paint()}};
 pad.onlostpointercapture=()=>down=null;
 pad.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){spin+=(e.key==='ArrowLeft'?-1:1)*Math.PI/8;paint();e.preventDefault()}};
 $('zoomD').onclick=()=>{magnify=magnify===1?1.65:1;size();paint()};
 $('resetD').onclick=()=>{magnify=1;spin=pitch=0;size();paint()};
 $('rotateD').oninput=e=>{spin=e.target.value*Math.PI/180;paint()};
 box.onclose=()=>{cancelAnimationFrame(anim);down=null};
 }
 cancelAnimationFrame(anim);spin=pitch=0;magnify=1;sculpt();baked();size();paint()
}
function paint(){ $('rotateD').value=Math.round(((spin/Math.PI*180)%360+360)%360);draw(performance.now()) }
