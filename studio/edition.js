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
function clover(p,x,y,z,r){for(let i=0;i<4;i++){let a=i*Math.PI/2+.38;sphere(p,x+r*Math.cos(a),y+r*Math.sin(a),z,r*.81,r*.82,r*.71,leaf,a)}sphere(p,x,y,z+.046,r*.44,r*.44,.041,yellow)}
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
let portrait;
function glaze(m,r=.28,coat=.4){
 const old=m.material;
 m.material=new T.MeshPhysicalMaterial({color:old.color,side:old.side,roughness:r,clearcoat:coat,clearcoatRoughness:.17,vertexColors:old.vertexColors});old.dispose();return m
}
function faceTexture(face,cat){
 const g=face.geometry,p=g.attributes.position,uv=g.attributes.uv;
 let skinTone=cat?0xffb99f:0xffd1b8;
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
 let a=cat?.235:-.156,X=cat?263:280,Y=cat?172:194,rx=cat?86:97,ry=cat?86:94;
 let u=x*rx,v=-y*ry;
 uv.setXY(i,(X+u*Math.cos(a)-v*Math.sin(a))/540,1-(Y+v*Math.cos(a)+u*Math.sin(a))/540);
 p.setXYZ(i,x*(1+.032*Math.exp(-((y+.42)**2)/.08)),y,z>0?Math.pow(z,.77):z)
 }
 g.computeVertexNormals();
 if(typeof document==='undefined')return;
 const m=face.material;m.map=portrait;m.color.setHex(skinTone);m.roughness=.57;
 m.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 vModel;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvModel=position;');
 s.fragmentShader='varying vec3 vModel;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec3 f=vModel;
 float edge=smoothstep(.35,.62,f.z)*(1.-smoothstep(.73,.91,abs(f.x)))*(1.-smoothstep(.69,.87,-f.y));
 float hair=${cat?'.305':'.235'}+.18*abs(f.x);
 edge*=1.-smoothstep(hair,hair+.08,f.y);
 vec3 ref=texture2D(map,vMapUv).rgb;
 diffuseColor.rgb=mix(diffuseColor.rgb,ref*.71,edge);
 totalEmissiveRadiance+=ref*.375*edge;
 `);
 }
}
function bunny(){
 const pearl=0xfbe2da,rose=0xff808b;
 let blob=(p,x,y,z,a,b,c,col=pearl,r=0)=>glaze(sphere(p,x,y,z,a,b,c,col,r),.315,.32)
 head=part(group,0,.52,0);head.rotation.z=.21;
 blob(head,0,0,.05,1.22,.893,.918);
 for(const j of [-1,1]){
 let ear=part(head,j*.61,1.042,-.094);ear.rotation.z=-j*.28;
 let geo=surface(new T.SphereGeometry(1,72,52),(x,y,z)=>[x*.481,y*.868,z*.397-(z>0?.177*Math.exp(-(x*x*5+y*y*2.8)):0)]);
 let shell=glaze(add(ear,geo,pearl),.3,.33);
 blob(ear,0,.059,.212,.222,.513,.117,rose);
 blob(head,j*.498,.141,.882,.055,.057,.049,0x2b1922);
 blob(head,j*.498-.013,.16,.928,.009,.01,.007,0xffffff);
 let a=[[0,-.112],[.064,-.163],[.21,-.175],[.343,-.138],[.398,-.066],[.365,-.012],[.335,.011]].map(([x,y])=>[x*j,y,.05+.918*Math.sqrt(1-(x/1.22)**2-(y/.893)**2)+.018]);
 curve(head,0x301f25,.029,...a);blob(head,...a.at(-1),.03,.03,.03,0x301f25);
 }
 let body=part(group,.02,-.918,0);body.rotation.z=.21;
 let g=surface(new T.SphereGeometry(1,88,56),(x,y,z)=>[x*1.025*(1-.135*y),y*1.11,z*.89*(1-.11*y)]);
 glaze(add(body,g,pearl),.31,.37);
 blob(body,0,-.44,-.869,.34,.327,.314);
 blob(group,-.975,-.40,0,.298,.59,.29,pearl,1.08);
 blob(group,1.005,-.12,.18,.337,.788,.319,pearl,-.76);
 blob(group,-.829,-1.884,-.224,.36,.588,.39,pearl,-.56);
 let paw=blob(group,.83,-1.51,.572,.417,.595,.484,pearl,-.512);paw.rotation.x=-.39;
 group.scale.setScalar(.96)
}
function hands(p,peace){
 sphere(p,0,0,0,.161,.154,.126,skin);
 if(peace){
 for(let j of [-1,1])sphere(p,j*.084,.167,.016,.052,.181,.061,skin,-j*.39);
 for(let i=0;i<2;i++)sphere(p,.074+i*.083,.038-i*.077,.112,.066,.081,.066,skin,.26);
 sphere(p,-.069,-.003,.13,.053,.121,.054,skin,-1.1)
 }else{
 for(let k=0;k<4;k++){let x=(k-1.5)*.071;sphere(p,x*1.32,.15-.023*Math.abs(k-1.5),.006,.047,.128+.031*Math.sin(k),.051,skin,-x*4.24)}
 sphere(p,.14,.031,0,.069,.14,.072,skin,-.7)
 }
}
function kitty(){
 for(let j of [-1,1]){
 let ear=part(head,j*.99,1.16,-.01);ear.rotation.z=-j*.48;
 for(let i=0;i<3;i++)sphere(ear,j*(i-1)*.09,.02+.035*i,.573,.069,.18,.069,0xffe3d6,j*(.55-.37*i));
 }
 let sleeve=(a,b)=>{let m=sweep(group,0xff7da0,a,1,false);fabric(m);fabric(sphere(group,...b,.249,.104,.245,0xff9cb0,b[0]<0?-.81:-.5))};
 sleeve([[-.31,-.57,.12,.146],[-.632,-.402,.135,.215],[-.944,-.089,.291,.25],[-1.21,.319,.381,.204]],[ -1.216,.303,.379]);
 let wave=part(group,-1.36,.471,.41);wave.rotation.z=.77;hands(wave,false);
 sleeve([[.303,-.571,.14,.156],[.55,-.719,.417,.24],[.671,-.514,.749,.249],[.768,-.256,.926,.185]],[.754,-.274,.921]);
 let peace=part(group,.816,-.099,.98);peace.rotation.z=-.43;hands(peace,true);
 let heart=new T.Shape();heart.moveTo(0,-.202);heart.bezierCurveTo(-.45,.084,-.165,.31,0,.133);heart.bezierCurveTo(.165,.31,.45,.084,0,-.202);
 let mark=add(group,new T.ExtrudeGeometry(heart,{depth:.037,bevelSize:.016,bevelThickness:.018,bevelSegments:5}),0xec184e);mark.position.set(0,-.821,.465)
 let belt=add(group,new T.CylinderGeometry(.574,.614,.138,60),0x322331);belt.scale.z=.9;belt.position.y=-1.137;
 curve(group,0xf9b72d,.027,[-.128,-1.054,.546],[.129,-1.054,.546],[.142,-1.211,.546],[-.129,-1.211,.546],[-.128,-1.054,.546]);
 for(let j of [-1,1]){
 let leg=part(group,j*.267,-1.412,0);leg.rotation.z=j===1?.85:.04;leg.rotation.x=j===1?1.02:-.06;
 sphere(leg,0,-.34,0,.191,.49,.185,skin);
 let foot=part(leg,0,-.756,.055);
 glaze(sphere(foot,0,-.059,.068,.229,.167,.342,0xd9164c),.24,.65);
 sphere(foot,0,-.163,.065,.238,.093,.347,0x71202f);
 sphere(foot,0,.086,-.005,.178,.064,.191,0xe01d55);
 }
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
 glaze(m,o?.285:.216,o?.30:.43);m.name=o?'Ribbon hair':'Jelly hair';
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
function finishHair(cat,hair){
 if(!o){
 sweep(head,hair,[[-.16,1.08,-.47,.04],[.01,.48,-.994,.42],[.021,-.18,-1.075,.44],[-.028,-.978,-1.123,.428],[.104,-1.654,-1.157,.357],[.21,-1.945,-1.074,.165],[.306,-1.975,-1.013,0]],.84);
 }else{
 for(let k=-4;k<=4;k++){
 let a=k*.252;
 const q=(y,r,w,f=1)=>[Math.sin(a*f)*r+.09*Math.sin(3*y),y,-.194-Math.cos(a*f)*r,w];
 let path=cat?[q(1.32,.28,.028,.63),q(.927,.912,.206,.9),q(.29,1.17,.252),q(-.412,1.102,.261),q(-.813,1.047,.224),q(-1.067+.13*Math.sin(3*a),.891,.104),q(-1.173+.13*Math.sin(3*a),.684,.004)]:[q(1.34,.23,.018,.52),q(.942,.818,.195),q(.35,1.12,.23),q(-.291,1.099,.21),q(-.733,.843,.159),q(-1.014,.516,.002)];
 sweep(head,hair,path,.73)
 }
 if(!cat)for(let j of [-1,1]){
 glaze(sphere(head,j*1.207,.789,-.28,.276,.262,.329,0x9acc28),.34,.2);
 sweep(head,hair,[[j*.173,1.29,-.262,.032],[j*.784,1.04,-.644,.154],[j*1.152,.85,-.377,.105],[j*1.33,.73,-.227,0]],.74)
 }
 }
}

function sculpt(){
 if(group){scene.remove(group);group.traverse(a=>{a.geometry?.dispose();a.material?.dispose()})}
 group=part(scene,0,-.22,0);let rabbit=!o&&idx===1,cat=o&&idx===1,hair=o?(cat?0xff729d:0x9b3216):0x114b24,suit=rabbit?white:o?(cat?0xff98ac:0xff6384):0x75972c;
 if(rabbit){bunny();return}head=part(group,0,.69,0);head.scale.setScalar(cat?.923:.916);eyes=[];head.rotation.z=.06;
 sphere(head,0,-.06,.06,rabbit?1.27:1.165,rabbit?.938:1.137,1.04,rabbit?white:skin);
 if(!rabbit){
 glaze(sphere(head,0,.17,-.2,1.34,1.22,1.18,hair),.27,.35);
 locks(o,cat,hair);finishHair(cat,hair);
 }else{
 for(let j of [-1,1]){sphere(head,j*.53,1.18,0,.321,.856,.26,white,-j*.26);sphere(head,j*.564,1.27,.169,.171,.561,.102,0xffa9aa,-j*.26)}
 }
 faceTexture(head.children[0],cat);
 if(!rabbit)for(let j of [-1,1])sphere(head,j*1.117,-.335,.273,.179,.229,.137,skin,j*.36)
 if(!o&&!rabbit){
 for(let j of [-1,1]){
 sphere(group,j*.148,-.485,.391,.165,.103,.071,white,j*.19);
 
 }
 }
 
 if(rabbit)sphere(group,0,-.935,0,.765,.958,.672,white)
 else cloth(group,o&&!cat?0xfff6e8:suit,[[-.299,.199,0],[-.392,.456,.012],[-.603,.515,.009],[-.891,.54,.017],[-1.052,.584,.024],[-1.122,.582,.021],[-1.165,.551,.004],[-1.176,.521,.008]],7);
 if(!rabbit){
 if(!o){fabric(sphere(group,0,-.981,.425,.313,.146,.104,suit));sweep(group,suit,[[-.38,-.56,.305,.092],[-.58,-.427,.014,.207],[0,-.384,-.49,.234],[.58,-.427,.014,.207],[.38,-.56,.305,.092]],1,false);}
 else fabric(sphere(group,0,-.417,-.092,.566,.27,.454,suit));
 if(!o){fabric(sphere(group,0,-.614,-.463,.55,.56,.28,suit));sphere(group,0,-.652,-.65,.476,.405,.12,0x4c791f);
 sphere(group,0,-.492,.306,.226,.336,.155,0xffc621);for(let side of [-1,1])curve(group,white,.029,[side*.061,-.523,.48],[side*.132,-.694,.482],[side*.19,-.91,.486]);}
 
 dress(group,o?suit:ink);
 if(cat){kitty();return}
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
 for(let n=0;n<count;n++){let v=data.charCodeAt(i++)/255;let k=1-Math.min(.71,v*(m.parent===head?.68:.89));col.setXYZ(n,col.getX(n)*Math.pow(k,.82),col.getY(n)*k,col.getZ(n)*Math.pow(k,1.06))}
 g.setAttribute('color',col);m.material.vertexColors=true;
 });if(i!==data.length)throw Error("geometry mismatch")
}
function poseModel(){
 if(!o&&idx===1)return;
 head.rotation.z=o&&idx===1?-.19:.136;
 head.rotation.y=o&&idx===1?-.045:.051;
 if(o&&idx===1)return;
 left.rotation.z=o?-1.25:-.9;left.rotation.x=-.31;
 legs[0].rotation.x=o?-.62:-.39;legs[0].rotation.z=-.36;legs[1].rotation.x=.61;legs[1].rotation.z=.34;
 hand.rotation.x=-.4;hand.rotation.z=o?2.25:2.32;
 if(hand.userData.slime)hand.userData.slime.rotation.set(.33,0,-hand.rotation.z,"ZXY");
}
function draw(t){
 if(!box.open||!group)return;
let pearl=!o&&idx===1;
 keyLight.intensity=pearl?.84:1.21;rimLight.intensity=pearl?1.32:2.83;
 scene.environmentIntensity=pearl?.32:.49;
 group.rotation.order='XYZ';group.rotation.y=spin;group.rotation.x=pitch;
 group.position.y=idx===1&&o?.055:idx===1?-.10:.108;
 gl.render(scene,cam)
}
function size(){if(!pad.clientHeight||!pad.clientWidth)return;let w=pad.clientWidth,h=pad.clientHeight;cam.aspect=w/h;cam.position.z=Math.max(13.3,11.93/cam.aspect)/magnify;cam.position.y=(magnify-1)*1.29;cam.updateProjectionMatrix();gl.setSize(w,h,false)}
function init(){
 gl=new T.WebGLRenderer({antialias:true,alpha:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));scene=new T.Scene();cam=new T.PerspectiveCamera(22,1,.1,40);
 const w=512,h=256,arr=new Float32Array(w*h*4);
 for(let r=0;r<h;r++)for(let q=0;q<w;q++){
 let a=(q/w-.5)*TAU,b=(r/h-.5)*Math.PI,x=Math.cos(a)*Math.cos(b),y=Math.sin(b),z=Math.sin(a)*Math.cos(b);
 let soft=(x0,y0,z0,w,h)=>Math.exp(-Math.pow((x-x0)/w,6)-Math.pow((y-y0)/h,6)-Math.pow((z-z0)/.41,4));
 let l=.27+.18*y+12*soft(-.52,.64,.56,.23,.15)+8*soft(.79,.26,.53,.07,.32),gold=13*soft(.42,.59,-.68,.37,.22)+11*soft(-.79,.14,-.54,.15,.41);
 arr.set([l+gold,l*.94+gold*.68,l*.902+gold*.37,1],(r*w+q)*4)
 }
 let map=new T.DataTexture(arr,w,h,T.RGBAFormat,T.FloatType);map.mapping=T.EquirectangularReflectionMapping;map.needsUpdate=true;
 let pm=new T.PMREMGenerator(gl);scene.environment=pm.fromEquirectangular(map).texture;map.dispose();pm.dispose();
 let sun=keyLight=new T.DirectionalLight(0xffecde,1.29);sun.position.set(-3,5,4);scene.add(sun);scene.add(new T.HemisphereLight(0xfff5ef,0xffd6de,.48));
 let fill=new T.DirectionalLight(0xfff6ef,.68);fill.position.set(2,-1,5);scene.add(fill);let rim=rimLight=new T.DirectionalLight(0xffe0bd,3.7);rim.position.set(3,4,-4);scene.add(rim);let edge=new T.DirectionalLight(0xffdccb,1.26);edge.position.set(-4,1,-3);scene.add(edge);
}
const loft=null,plinth=null,defaultPad=pad,activePad=pad,preview=false;
let angle=0,beat=0;
export function mount(i,ao,im){
 portrait?.dispose();portrait=new T.Texture(im);portrait.colorSpace=T.SRGBColorSpace;portrait.anisotropy=4;portrait.needsUpdate=true;
 idx=i;AO[i]=ao;
 if(!gl){
 init();pad.append(gl.domElement);
 scene.environmentIntensity=.50;
 gl.setPixelRatio(Math.min(2.5,Math.max(1.7,devicePixelRatio)));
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
 cancelAnimationFrame(anim);spin=pitch=0;magnify=1;sculpt();poseModel();baked();size();paint()
}
function paint(){ $('rotateD').value=Math.round((spin===2*Math.PI?360:((spin/Math.PI*180)%360+360)%360));document.querySelector('#figure output').textContent=$('rotateD').value+'°';draw(performance.now()) }
