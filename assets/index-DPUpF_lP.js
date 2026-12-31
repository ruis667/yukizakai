const Is=(n,e)=>[e-18.5,42.5-n],Du=(n,e,t)=>Math.abs(n-12)<3.62+t&&e>60.9-t&&e<68.28+t,Wl=[[1.4,6.2,6,.144],[9.2,23.6,24,.14],[24.8,28.4,6,.15],[43,48.6,8,.15],[51,56.6,8,.15],[58,61.6,6,.146]],gn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function se(n,e,t){const i=gn((t-n)/(e-n));return i*i*(3-2*i)}const Us=5.42,Cr=63.52;function zl(n,e){const t=se(66.65,75.8,e),i=se(15.85,20.93,n)*(1-se(56,68.9,e)),r=1-se(5.83,9.42,n),s=se(66.55,69.33,e);return 8.4-.79*t+.88*i+(.31-.23*se(65.3,70,e))*r+.059*(s+i)*Math.sin(.82*n+.53*e)}const Fu=[[-3.38,4.6],[3.38,4.6],[-3.42,10.4],[3.42,10.4],[-3.5,16.4],[3.5,16.4],[-3.52,22.4],[3.52,22.4],[-4.5,27.8],[4.5,27.8],[-5.8,32.6],[5.8,32.6]],Bu=[[9.55,43.9],[14.45,49.8],[9.55,55.4],[9.56,60.4]],ql=[[7.88,66.7,.78],[15.12,64.4,.86],[16.3,62.2,.62],[18.08,67.7,.52],[22.3,60.6,.55]],ku=[[7.39,32.94,.79,1.05],[8.39,32.62,.82,1.39],[9.42,32.47,.68,.92],[10.12,32.31,.55,.64],[11.62,32.48,.81,1.29],[12.86,32.69,.93,1.59],[14.64,32.88,1.08,1.12],[15.79,32.67,.78,.74],[17.4,32.75,.92,1.48],[8.78,27.84,1.16,1.18],[10.1,28.32,.97,1.34],[11.6,28.13,1.17,1.12],[13.41,28.22,1.04,1.55],[14.93,28.56,.76,.76],[16.06,28.23,.93,1.69],[17.62,28.08,1.02,1.28],[19.42,27.81,1.05,1.42]],Gu=[[-7.37,32.97,.76,.94],[-8.41,32.67,.82,1.18],[-9.31,32.26,.65,.74],[-9.14,31.67,.49,.51],[-8.99,29.67,.58,.72],[-8.61,28.87,.71,1.17]],no={x:10.1,start:32.14,end:37.86},io={x:5.71,z:28.5,r:.79},nr={u:22.96,t:63.06},Ec={u:nr.u-.13,t:nr.t+3.136},Xl=[[-2.67,-1.48,.72,1.13,.78],[-2.45,-2.19,.48,.74,.53],[2.68,-1.37,.74,1.29,.77],[2.57,-2.18,.49,.77,.51],[-2.66,1.33,.69,1.02,.74],[-2.84,2.11,.62,.84,.6],[2.73,1.51,.68,1.18,.86],[2.88,2.22,.56,.75,.53]],Ko=[-2.1,2.1].map(n=>[...Is(12+n,64),.44]);for(const[n,e,t,,i]of Xl)Ko.push([...Is(12+n,64+e),Math.max(t,i)+.08]);const Hu={woods:[...Fu.map(([n,e])=>[n,e,.39]),...ku,...Gu,[-3.88,33.972,.57],[3.88,33.972,.57],[-2.71,6.57,.343],[2.71,6.57,.343],[-8.48,29.72,.28],[io.x,io.z,io.r],...Bu.map(([n,e])=>[...Is(n,e),.39]),[2.64,7.6,.51],[-2.64,7.6,.51],...Ko],peak:[...ql.concat([[nr.u,nr.t,.364],[Ec.u,Ec.t,.341],[10.47,55.92,.32],[9.89,55.83,.21],[2.09,65.1,1.13],[2.09,68.29,.88],[7.4,73.94,.74],[17.66,74.41,1.08],[19.32,74.53,1.09],[20.67,74.04,.97],[23.62,73.94,.89],[24.23,71.7,1.02],[24.32,68.1,1.21],[24.18,66.6,.74],[23.98,62.3,.73],[24.25,57.03,1.06],[16.23,64.8,.83],[15.98,66.15,.74],[15.65,55.38,.79],[14.7,60.6,.51],[9.01,62.12,.54],[7.73,60.2,1.23],[7.76,57.7,.98],[8.31,55.44,1.08],[10.32,55.18,.5],[13.62,55.15,.66],[16.31,60.55,1.02]]).map(([n,e,t])=>[...Is(n,e),t]),...Ko]},Vu=.27;function Wu(n,e,t){const i=42.5-t,r=e+18.5,s=Math.abs(t-30.5);if(n==="woods"){const o=t>=-2.6&&t<=29.65&&Math.abs(e)<(t<9?4.15:2.92),a=t>=28.62&&t<=33.38&&e>=-8.6&&e<=8.5,l=r<42?1.26+.92*se(36,42,r):1.45+.73*gn((63-r)/4),c=e>=7.9&&r<=64+.46&&s<=l;if(!(o||a||c)||Math.abs(e+6.86)<.47&&Math.abs(t-30.5)<1.67||t>no.start-.44&&t<no.end+.44&&Math.abs(e)>6.8&&Math.abs(e)<no.x+.46)return!1}else{if(Math.abs(i-nr.u)<.61&&Math.abs(r-nr.t-1.68)<1.31)return!1;const o=s<=1.45+gn((r-65)*1.4,0,3)&&r>=64-.46&&r<=70,a=r>=66.1&&r<73.4&&i>7.7&&i<23.5,l=i>17.05&&i<23.5&&r>55.7&&r<69.2,c=i>3.12&&i<=7.94&&r>65.92&&r<71.75+.36*(i-3.12),u=r>=56.03&&r<=64&&s<=1.45+2.02*se(1.95,4.03,64-r),d=r>=56.23&&r<=59.24&&i>=12&&i<=18.4;if(!(o||a||l||c||u||d))return!1}for(const[o,a,l]of Hu[n])if((e-o)**2+(t-a)**2<(l+Vu)**2)return!1;return!0}const zu=5.8,fr=5.35;function qu(n){const e=n.x-45.5,t=Math.max(0,Math.abs(n.s-30.5)-1.45);let r=n.side==="peak"&&(e<-.24-1e-8||t>3.35)?fr:e>0?Math.hypot(e,t*1.96):e;if(n.bypass!==void 0&&r<fr){const c=n.bypass-.24,u=e+(fr-c)*se(-1.65,c,e);r=Math.max(r,Math.min(fr,u))}const s=1-se(.32,r<0?5.95:fr,Math.abs(r)),o=gn(.5+r/zu),a=se(.28,4.6,r),l=se(-2.6,3.95,r);return{fog:s,morning:a,dawn:l,passage:o}}const Xu=""+new URL("pines-BgOTqjMj.mp3",import.meta.url).href,Ku=""+new URL("ridge-CtBvNbh0.mp3",import.meta.url).href,Yu=""+new URL("snow-DWncwGlv.mp3",import.meta.url).href,Zu=""+new URL("stone-Jsl7zuLU.mp3",import.meta.url).href,Ju=""+new URL("air-C30xqagT.mp3",import.meta.url).href,Qu=""+new URL("bird-DWlx6dFc.mp3",import.meta.url).href,ju=""+new URL("shed-D_yp9693.mp3",import.meta.url).href,$u=""+new URL("hoshikagami-BNlAMsWy.mp3",import.meta.url).href,ed=""+new URL("firstlight-CI-SaWHT.mp3",import.meta.url).href,Oc={pines:Xu,ridge:Ku,snow:Yu,stone:Zu,air:Ju,bird:Qu,shed:ju,score:$u,firstlight:ed};function td(n,e){const t=e-.139*((n.x-64+18.5)*.48+(30.5-n.s)*.8772685),i=t+.41*Math.sin(.81*t)+.63*Math.sin(.293*t);return se(.31,.99,Math.cos((i-3.69)*.50670849))*(.89+.11*Math.sin(t*1.132-1.9))+se(.5,1,Math.cos((i-8.6)*.50670849))*(.33+.16*Math.sin(t*.82))}function nd(n,e){const t={};function i(){const b=n.createGain();return b.gain.value=0,b.connect(e),b}const r=i(),s=i(),o=i(),a=i(),l=i(),c=n.createStereoPanner(),u=n.createBiquadFilter();u.type="lowpass",u.Q.value=-3,c.connect(u).connect(s);const d=new Set;let h;async function f(b){if(!d.has(b)){d.add(b);try{const L=await n.decodeAudioData(await(await fetch(Oc[b])).arrayBuffer());if(t[b]=L,b==="pines"||b==="ridge"||b==="score"||b==="firstlight"){const B=n.createBufferSource();B.buffer=L,B.loop=!0,B.connect(b==="pines"?r:b==="ridge"?c:b==="score"?o:a),B.start()}}catch{d.delete(b),console.warn("无法载入音频",b)}}}for(const b of Object.keys(Oc))b!=="score"&&b!=="firstlight"&&f(b);function g(b,L=!1){h=b?L?"firstlight":"score":void 0,h&&f(h)}function v(b,L,B,W,X=0,I,J=0,H=e){const j=t[b];if(!j)return;const ie=n.createBufferSource(),me=n.createGain(),be=n.createStereoPanner();ie.buffer=j,ie.playbackRate.value=B,be.pan.value=W,me.gain.value=L,ie.connect(me).connect(be).connect(H),ie.start(n.currentTime+J,X,I??j.duration-X)}let m=-1,p=-1,O=0;function E(b,L){const B=b.x>20,W=B?b.x+18.5:b.s,X=b.side==="woods"&&Wl.some(([j,ie])=>j>40===B&&W>=j&&W<=ie),I=m;m=(m+1+Math.floor(Math.random()*5))%6,m===p&&(m=(m+(m===(I+5)%6?2:1))%6),p=I;const J=(L?1.15:1)+.1*(Math.random()-.5),H=(L?.328:.303)*(.9+.17*Math.random());v("snow",H*(X?.65:1),J,.125*b.foot,m*.6,.6),X&&v("stone",H*.55,J*.93,.1*b.foot,O++%4*.6,.6,.012)}let y=2.4,w=6,A=12,N=0,R=0,S=0;function _(b,L,B,W,X,I,J=!1){R+=L;const H=n.currentTime,j=se(.1,3.4,W);if(N+=(j-N)*(1-Math.exp(-L/(j>N?2.3:5.4))),R<.04)return;R=0;const{fog:ie,passage:me}=J?{fog:0,passage:1}:qu(b),be=td(b,B),We=se(.45,.95,X),ze=se(0,7,Math.hypot(b.x-46,b.s-37)),Fe=se(.04,.96,me),G=I?.38:1,Y=.48*Math.cos(b.yaw)-.877*Math.sin(b.yaw),le=(ae,ce,Pe=.26)=>ae.setTargetAtTime(ce,H,Pe);if(le(r.gain,(1-Fe)*(.117+.075*be)*(1-.68*ie)*G),le(l.gain,(1-Fe)*(1-ie)*G),le(s.gain,(Fe*(.145+.119*be)*(.65+.35*ze)*(1-.23*We)+ie*.248)*G),le(c.pan,-.33*Y,.17),le(u.frequency,2500+2e3*ze+1400*be-1300*ie),le(a.gain,h==="firstlight"?I?.12:.4:0,I?.24:.54),le(o.gain,h==="score"?I?.12:.4:0,I?.24:.54),H>y&&!I){const ae=.91+.29*N;v("air",.031+.068*N,ae,0,S++%3,1),v("air",.041+.081*N,ae*.8,0,S%3,1,1.18/ae),y=H+4.9-2.12*N+Math.random()*.52}H>w&&Fe<.1&&ie<.1&&(v("bird",.062,.83+.34*Math.random(),Math.random()*1.5-.75,0,void 0,0,l),w=H+32+Math.random()*46),H>A&&Fe<.1&&ie<.1&&be>.41&&(v("shed",.157,.89+.23*Math.random(),Math.random()<.5?-.72:.72,0,void 0,0,l),A=H+19+Math.random()*28)}return{footfall:E,update:_,soundtrack:g}}const id=""+new URL("suzu-CiGTklF7.wav",import.meta.url).href,rd=""+new URL("clap-DkgQwiBp.wav",import.meta.url).href;let Pn,yr,Rr,Yo=!1,Zo=!1,Jo=!1;function sd(n,e,t=!1){Yo=n,Zo=e,Jo=t,Pn&&yr.gain.setTargetAtTime(Yo?0:1,Pn.currentTime,.035),Rr?.soundtrack(Zo,Jo)}function od(){Pn?.state==="running"&&Pn.suspend()}function ad(){if(window.AudioContext){if(!Pn){Pn=new AudioContext;const n=Pn;yr=n.createGain(),yr.gain.value=Yo?0:1,yr.connect(n.destination),Rr=nd(n,yr),Rr.soundtrack(Zo,Jo),fetch(id).then(e=>e.arrayBuffer()).then(e=>n.decodeAudioData(e)).then(e=>{}).catch(()=>{}),fetch(rd).then(e=>e.arrayBuffer()).then(e=>n.decodeAudioData(e)).then(e=>{}).catch(()=>{})}Pn.state==="suspended"&&Pn.resume()}}const{sin:Kt,cos:Ln,hypot:Ai,abs:pt,max:vi}=Math,Pr=[{name:"星見台",side:"peak",x:-15,s:-72.8,yaw:.116,pitch:-.091},{name:"月鏡湖",side:"peak",x:-9,s:-12,yaw:.046,pitch:.002},{name:"天ノ橋",side:"peak",x:46,s:-31,yaw:0,pitch:-.08},{name:"旧天文台",side:"peak",x:30.4,s:24.7,yaw:.005,pitch:.143}];function Za(n,e){return Ai(n,e*1.28)+1.42*Kt(n*.16+e*.098)+.85*Ln(e*.33-n*.13)-32}function ji(n,e){return Ai(n,e*.91)+2.8*Kt(e*.19+n*.1)+2*Ln(n*.27-e*.06)-78}const Er=n=>6.2-1.32*Kt(Math.PI*(n+25)/22);function pn(n,e){const t=Za(n,e),i=ji(n,e),r=Kt(.17*n+.09*e)*1.07+Ln(.19*e-.08*n)*.78+.37*Kt(.41*n+.17*e)+.21*Ln(.56*e-.21*n)+.095*Kt(.94*n+.49*e)+.045*Ln(1.65*e-.52*n);let s=-.35+se(-2,47,t)*(11+r*1.8)+se(-1,7,t)*(.98+.32*r);s+=6*se(12,38,e)*se(6,35,n)*se(0,17,t),s*=1-.78*se(0,27,e-n)*(1-se(5,34,n));const o=pt(n-51-3.2*Kt(.18*e)-1.1*Ln(.48*e)),a=pt(Kt(n*.41+.26*e+Kt(.48*e)))*.67+pt(Ln(1.13*n+.57*e))*.33,l=se(4,13,t)*(1-se(6,21,t))*se(2,20,e)*se(13,29,n);s+=l*(1.6+a*1.5),s+=se(5,24,e)*(1-se(45,66,e))*vi(0,1-o*.066)*(2.2+2.6*a),s*=1-.53*se(31,68,e)*(1-se(5,34,n)),s*=1-.62*se(46,67,e)*se(24,46,n),s=10.5+(s-10.5)*se(9,22,Ai(n+20,e+56)),s=13+(s-13)*se(8,21,Ai(n-41,e-43)),s+=5.1*se(58,76,-e)*(1-se(5,18,pt(n+16)));const c=1-se(3,14,pt(n-36));s+=(13-.26*vi(0,38.4-e)-s)*c*se(7,23,e)*(1-se(38,38.5,e));const u=se(5,24,e)*se(15,29,n)*(1-se(34,42,n))*se(2,18,t)*(1-se(38,43,e)),d=13-.245*vi(0,38-e)-.12*vi(0,35-n);s+=(d+.16*r-s)*u,s+=1.46*se(18,24,e)*(1-se(25,36,e))*(1-se(1,7,pt(n-30.4)));const h=vi(0,pt(e+14)-11);s+=(6.2-s)*(1-se(2,16,Ai(n-46,h))),s-=(17+2*r)*se(36,46,n)*(1-se(5.8+1.6*Kt(.7*n),11,pt(e+14)));const f=n+17.9-.36*(e+56)-2.3*Kt(.29*(e+56));return s-=.084*(1-se(.45,1.14,pt(f)))*se(-61,-57,e)*(1-se(-34,-25,e)),s-(26+r*3)*se(-3,8,i)}const cd=(n,e)=>pt(n-46)<1.55&&e>=-25&&e<=-3,ld=(n,e)=>cd(n,e)?Er(e):vi(0,pn(n,e));function Qo(n,e){return!(ji(n,e)>-3.8||n>36&&pt(e+14)<11&&pt(n-46)>1.15||pt(n-46)<1.72&&pt(n-46)>1.12&&pt(pt(e+14)-11)<.38||Ai(n-41,e-43)<4.85||n>30.9&&n<39&&e>37.8&&e<44.7||pt(n+25)<2.1&&pt(e+56)<2.7||pt(e+56)<.64&&pt(pt(n+18)-2.1)<.62)}function ud(n,e,t,i,r){const s=i*(r?3.45:1.6)/vi(1,Ai(e,t)),o=n.x+s*(e*Kt(n.yaw)+t*Ln(n.yaw)),a=n.s+s*(e*Ln(n.yaw)-t*Kt(n.yaw));Qo(o,n.s)&&(n.x=o),Qo(n.x,a)&&(n.s=a)}const Ja="180",dd=0,bc=1,hd=2,Kl=1,fd=2,Cn=3,si=0,Lt=1,Jt=2,ti=0,$i=1,Ds=2,Tc=3,Ac=4,pd=5,xi=100,md=101,gd=102,vd=103,xd=104,Md=200,Sd=201,_d=202,yd=203,jo=204,$o=205,Ed=206,Od=207,bd=208,Td=209,Ad=210,wd=211,Nd=212,Cd=213,Rd=214,ea=0,ta=1,na=2,ir=3,ia=4,ra=5,sa=6,oa=7,Yl=0,Pd=1,Ld=2,ni=0,Id=1,Ud=2,Dd=3,Fd=4,Bd=5,kd=6,Gd=7,Zl=300,rr=301,sr=302,aa=303,ca=304,Ys=306,Lr=1e3,yi=1001,la=1002,Qt=1003,Hd=1004,$r=1005,on=1006,ro=1007,In=1008,kn=1009,Jl=1010,Ql=1011,Ir=1012,Qa=1013,Ni=1014,hn=1015,qr=1016,ja=1017,$a=1018,Ur=1020,jl=35902,$l=35899,eu=1021,tu=1022,an=1023,Dr=1026,Fr=1027,nu=1028,ec=1029,Zs=1030,tc=1031,nc=1033,As=33776,ws=33777,Ns=33778,Cs=33779,ua=35840,da=35841,ha=35842,fa=35843,pa=36196,ma=37492,ga=37496,va=37808,xa=37809,Ma=37810,Sa=37811,_a=37812,ya=37813,Ea=37814,Oa=37815,ba=37816,Ta=37817,Aa=37818,wa=37819,Na=37820,Ca=37821,Ra=36492,Pa=36494,La=36495,Ia=36283,Ua=36284,Da=36285,Fa=36286,Vd=3200,Wd=3201,zd=0,qd=1,Qn="",nn="srgb",Ci="srgb-linear",Fs="linear",Je="srgb",Li=7680,wc=519,Xd=512,Kd=513,Yd=514,iu=515,Zd=516,Jd=517,Qd=518,jd=519,Nc=35044,Cc="300 es",yn=2e3,Bs=2001;class ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],so=Math.PI/180,Ba=180/Math.PI;function Xr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]).toLowerCase()}function Ve(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function oo(n,e,t){return(1-t)*n+t*e}function pr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const h=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==h||c!==f||u!==g){let m=1-a;const p=l*h+c*f+u*g+d*v,O=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const w=Math.sqrt(E),A=Math.atan2(w,p*O);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}const y=a*O;if(l=l*m+h*y,c=c*m+f*y,u=u*m+g*y,d=d*m+v*y,m===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new F,Rc=new Kr;class De{constructor(e,t,i,r,s,o,a,l,c){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],v=r[0],m=r[3],p=r[6],O=r[1],E=r[4],y=r[7],w=r[2],A=r[5],N=r[8];return s[0]=o*v+a*O+l*w,s[3]=o*m+a*E+l*A,s[6]=o*p+a*y+l*N,s[1]=c*v+u*O+d*w,s[4]=c*m+u*E+d*A,s[7]=c*p+u*y+d*N,s[2]=h*v+f*O+g*w,s[5]=h*m+f*E+g*A,s[8]=h*p+f*y+g*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,g=t*d+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(co.makeScale(e,t)),this}rotate(e){return this.premultiply(co.makeRotation(-e)),this}translate(e,t){return this.premultiply(co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const co=new De;function ru(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function eh(){const n=Br("canvas");return n.style.display="block",n}const Pc={};function kr(n){n in Pc||(Pc[n]=!0,console.warn(n))}function th(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Lc=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nh(){const n={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Je&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?Fs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ci]:{primaries:e,whitePoint:i,transfer:Fs,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:Je,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}const Xe=nh();function Fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ii;class ih{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ii===void 0&&(Ii=Br("canvas")),Ii.width=e.width,Ii.height=e.height;const r=Ii.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ii}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Br("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fn(t[i]/255)*255):t[i]=Fn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rh=0;class ic{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lo(r[o].image)):s.push(lo(r[o]))}else s=lo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function lo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ih.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sh=0;const uo=new F;class Tt extends ar{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,i=yi,r=yi,s=on,o=In,a=an,l=kn,c=Tt.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Xr(),this.name="",this.source=new ic(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Zl;Tt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,i=0,r=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(f+1)/2,w=(p+1)/2,A=(u+h)/4,N=(d+v)/4,R=(g+m)/4;return E>y&&E>w?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=A/i,s=N/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=R/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=N/s,r=R/s),this.set(i,r,s,t),this}let O=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(O)<.001&&(O=1),this.x=(m-g)/O,this.y=(d-v)/O,this.z=(h-u)/O,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oh extends ar{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Tt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ic(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends oh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class su extends Tt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ou extends Tt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cn):cn.fromBufferAttribute(s,o),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),es.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),es.copy(i.boundingBox)),es.applyMatrix4(e.matrixWorld),this.union(es)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),ts.subVectors(this.max,mr),Ui.subVectors(e.a,mr),Di.subVectors(e.b,mr),Fi.subVectors(e.c,mr),Vn.subVectors(Di,Ui),Wn.subVectors(Fi,Di),ci.subVectors(Ui,Fi);let t=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ci.z,ci.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ci.z,0,-ci.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ci.y,ci.x,0];return!ho(t,Ui,Di,Fi,ts)||(t=[1,0,0,0,1,0,0,0,1],!ho(t,Ui,Di,Fi,ts))?!1:(ns.crossVectors(Vn,Wn),t=[ns.x,ns.y,ns.z],ho(t,Ui,Di,Fi,ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new F,new F,new F,new F,new F,new F,new F,new F],cn=new F,es=new cr,Ui=new F,Di=new F,Fi=new F,Vn=new F,Wn=new F,ci=new F,mr=new F,ts=new F,ns=new F,li=new F;function ho(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){li.fromArray(n,s);const a=r.x*Math.abs(li.x)+r.y*Math.abs(li.y)+r.z*Math.abs(li.z),l=e.dot(li),c=t.dot(li),u=i.dot(li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ah=new cr,gr=new F,fo=new F;class Yr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ah.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);const t=gr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(gr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(fo)),this.expandByPoint(gr.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const bn=new F,po=new F,is=new F,zn=new F,mo=new F,rs=new F,go=new F;class rc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){po.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(po);const s=e.distanceTo(t)*.5,o=-this.direction.dot(is),a=zn.dot(this.direction),l=-zn.dot(is),c=zn.lengthSq(),u=Math.abs(1-o*o);let d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=s*u,d>=0)if(h>=-g)if(h<=g){const v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(po).addScaledVector(is,h),f}intersectSphere(e,t){bn.subVectors(e.center,this.origin);const i=bn.dot(this.direction),r=bn.dot(bn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,i,r,s){mo.subVectors(t,e),rs.subVectors(i,e),go.crossVectors(mo,rs);let o=this.direction.dot(go),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zn.subVectors(this.origin,e);const l=a*this.direction.dot(rs.crossVectors(zn,rs));if(l<0)return null;const c=a*this.direction.dot(mo.cross(zn));if(c<0||l+c>o)return null;const u=-a*zn.dot(go);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,r,s,o,a,l,c,u,d,h,f,g,v,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,f,g,v,m)}set(e,t,i,r,s,o,a,l,c,u,d,h,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){const h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ch,e,lh)}lookAt(e,t,i){const r=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),qn.crossVectors(i,zt),qn.lengthSq()===0&&(Math.abs(i.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),qn.crossVectors(i,zt)),qn.normalize(),ss.crossVectors(zt,qn),r[0]=qn.x,r[4]=ss.x,r[8]=zt.x,r[1]=qn.y,r[5]=ss.y,r[9]=zt.y,r[2]=qn.z,r[6]=ss.z,r[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],O=i[3],E=i[7],y=i[11],w=i[15],A=r[0],N=r[4],R=r[8],S=r[12],_=r[1],b=r[5],L=r[9],B=r[13],W=r[2],X=r[6],I=r[10],J=r[14],H=r[3],j=r[7],ie=r[11],me=r[15];return s[0]=o*A+a*_+l*W+c*H,s[4]=o*N+a*b+l*X+c*j,s[8]=o*R+a*L+l*I+c*ie,s[12]=o*S+a*B+l*J+c*me,s[1]=u*A+d*_+h*W+f*H,s[5]=u*N+d*b+h*X+f*j,s[9]=u*R+d*L+h*I+f*ie,s[13]=u*S+d*B+h*J+f*me,s[2]=g*A+v*_+m*W+p*H,s[6]=g*N+v*b+m*X+p*j,s[10]=g*R+v*L+m*I+p*ie,s[14]=g*S+v*B+m*J+p*me,s[3]=O*A+E*_+y*W+w*H,s[7]=O*N+E*b+y*X+w*j,s[11]=O*R+E*L+y*I+w*ie,s[15]=O*S+E*B+y*J+w*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*a*h+i*c*h+r*a*f-i*l*f)+v*(+t*l*f-t*c*h+s*o*h-r*o*f+r*c*u-s*l*u)+m*(+t*c*d-t*a*f-s*o*d+i*o*f+s*a*u-i*c*u)+p*(-r*a*u-t*l*d+t*a*h+r*o*d-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],O=d*m*c-v*h*c+v*l*f-a*m*f-d*l*p+a*h*p,E=g*h*c-u*m*c-g*l*f+o*m*f+u*l*p-o*h*p,y=u*v*c-g*d*c+g*a*f-o*v*f-u*a*p+o*d*p,w=g*d*l-u*v*l-g*a*h+o*v*h+u*a*m-o*d*m,A=t*O+i*E+r*y+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/A;return e[0]=O*N,e[1]=(v*h*s-d*m*s-v*r*f+i*m*f+d*r*p-i*h*p)*N,e[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*N,e[3]=(d*l*s-a*h*s-d*r*c+i*h*c+a*r*f-i*l*f)*N,e[4]=E*N,e[5]=(u*m*s-g*h*s+g*r*f-t*m*f-u*r*p+t*h*p)*N,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*N,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*f+t*l*f)*N,e[8]=y*N,e[9]=(g*d*s-u*v*s-g*i*f+t*v*f+u*i*p-t*d*p)*N,e[10]=(o*v*s-g*a*s+g*i*c-t*v*c-o*i*p+t*a*p)*N,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*f-t*a*f)*N,e[12]=w*N,e[13]=(u*v*r-g*d*r+g*i*h-t*v*h-u*i*m+t*d*m)*N,e[14]=(g*a*r-o*v*r-g*i*l+t*v*l+o*i*m-t*a*m)*N,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*h+t*a*h)*N,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,g=s*d,v=o*u,m=o*d,p=a*d,O=l*c,E=l*u,y=l*d,w=i.x,A=i.y,N=i.z;return r[0]=(1-(v+p))*w,r[1]=(f+y)*w,r[2]=(g-E)*w,r[3]=0,r[4]=(f-y)*A,r[5]=(1-(h+p))*A,r[6]=(m+O)*A,r[7]=0,r[8]=(g+E)*N,r[9]=(m-O)*N,r[10]=(1-(h+v))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Bi.set(r[0],r[1],r[2]).length();const o=Bi.set(r[4],r[5],r[6]).length(),a=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);const c=1/s,u=1/o,d=1/a;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,t.setFromRotationMatrix(ln),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=yn,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===yn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Bs)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=yn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===yn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Bs)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new F,ln=new ct,ch=new F(0,0,0),lh=new F(1,1,1),qn=new F,ss=new F,zt=new F,Uc=new ct,Dc=new Kr;class Gn{constructor(e=0,t=0,i=0,r=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uh=0;const Fc=new F,ki=new Kr,Tn=new ct,os=new F,vr=new F,dh=new F,hh=new Kr,Bc=new F(1,0,0),kc=new F(0,1,0),Gc=new F(0,0,1),Hc={type:"added"},fh={type:"removed"},Gi={type:"childadded",child:null},vo={type:"childremoved",child:null};class It extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new F,t=new Gn,i=new Kr,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new De}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(kc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return Fc.copy(e).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(kc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?os.copy(e):os.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(vr,os,this.up):Tn.lookAt(os,vr,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),ki.setFromRotationMatrix(Tn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fh),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,dh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,hh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}It.DEFAULT_UP=new F(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new F,An=new F,xo=new F,wn=new F,Hi=new F,Vi=new F,Vc=new F,Mo=new F,So=new F,_o=new F,yo=new ot,Eo=new ot,Oo=new ot;class dn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),un.subVectors(e,t),r.cross(un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){un.subVectors(r,t),An.subVectors(i,t),xo.subVectors(e,t);const o=un.dot(un),a=un.dot(An),l=un.dot(xo),c=An.dot(An),u=An.dot(xo),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(o,wn.y),l.addScaledVector(a,wn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return yo.setScalar(0),Eo.setScalar(0),Oo.setScalar(0),yo.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,i),Oo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yo,s.x),o.addScaledVector(Eo,s.y),o.addScaledVector(Oo,s.z),o}static isFrontFacing(e,t,i,r){return un.subVectors(i,t),An.subVectors(e,t),un.cross(An).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),An.subVectors(this.a,this.b),un.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Hi.subVectors(r,i),Vi.subVectors(s,i),Mo.subVectors(e,i);const l=Hi.dot(Mo),c=Vi.dot(Mo);if(l<=0&&c<=0)return t.copy(i);So.subVectors(e,r);const u=Hi.dot(So),d=Vi.dot(So);if(u>=0&&d<=u)return t.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Hi,o);_o.subVectors(e,s);const f=Hi.dot(_o),g=Vi.dot(_o);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Vi,a);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Vc.subVectors(s,r),a=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(Vc,a);const p=1/(m+v+h);return o=v*p,a=h*p,t.copy(i).addScaledVector(Hi,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},as={h:0,s:0,l:0};function bo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Xe.workingColorSpace){if(e=$d(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bo(o,s,e+1/3),this.g=bo(o,s,e),this.b=bo(o,s,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const i=cu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Xe.workingToColorSpace(Nt.copy(this),e),Math.round(Ve(Nt.r*255,0,255))*65536+Math.round(Ve(Nt.g*255,0,255))*256+Math.round(Ve(Nt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Nt.copy(this),t);const i=Nt.r,r=Nt.g,s=Nt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=nn){Xe.workingToColorSpace(Nt.copy(this),e);const t=Nt.r,i=Nt.g,r=Nt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(as);const i=oo(Xn.h,as.h,t),r=oo(Xn.s,as.s,t),s=oo(Xn.l,as.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Ke;Ke.NAMES=cu;let ph=0;class lr extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=$i,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=$o,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jo&&(i.blendSrc=this.blendSrc),this.blendDst!==$o&&(i.blendDst=this.blendDst),this.blendEquation!==xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sc extends lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new F,cs=new Ge;let mh=0;class mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nc,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix3(e),this.setXY(t,cs.x,cs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nc&&(e.usage=this.usage),e}}class gh extends mn{constructor(e,t,i){super(new Uint8Array(e),t,i)}}class lu extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uu extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let vh=0;const tn=new ct,To=new It,Wi=new F,qt=new cr,xr=new cr,yt=new F;class Gt extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?uu:lu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new De().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,i){return tn.makeTranslation(e,t,i),this.applyMatrix4(tn),this}scale(e,t,i){return tn.makeScale(e,t,i),this.applyMatrix4(tn),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(qt.min,xr.min),qt.expandByPoint(yt),yt.addVectors(qt.max,xr.max),qt.expandByPoint(yt)):(qt.expandByPoint(xr.min),qt.expandByPoint(xr.max))}qt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yt.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(e,c),yt.add(Wi)),r=Math.max(r,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;const c=new F,u=new F,d=new F,h=new Ge,f=new Ge,g=new Ge,v=new F,m=new F;function p(R,S,_){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,_),h.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,_),u.sub(c),d.sub(c),f.sub(h),g.sub(h);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(b),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(b),a[R].add(v),a[S].add(v),a[_].add(v),l[R].add(m),l[S].add(m),l[_].add(m))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let R=0,S=O.length;R<S;++R){const _=O[R],b=_.start,L=_.count;for(let B=b,W=b+L;B<W;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new F,y=new F,w=new F,A=new F;function N(R){w.fromBufferAttribute(r,R),A.copy(w);const S=a[R];E.copy(S),E.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(A,S);const b=y.dot(l[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,b)}for(let R=0,S=O.length;R<S;++R){const _=O[R],b=_.start,L=_.count;for(let B=b,W=b+L;B<W;B+=3)N(e.getX(B+0)),N(e.getX(B+1)),N(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new mn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wc=new ct,ui=new rc,ls=new Yr,zc=new F,us=new F,ds=new F,hs=new F,Ao=new F,fs=new F,qc=new F,ps=new F;class bt extends It{constructor(e=new Gt,t=new sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){fs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(Ao.fromBufferAttribute(d,e),o?fs.addScaledVector(Ao,u):fs.addScaledVector(Ao.sub(t),u))}t.add(fs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ls.copy(i.boundingSphere),ls.applyMatrix4(s),ui.copy(e.ray).recast(e.near),!(ls.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ls,zc)===null||ui.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Wc.copy(s).invert(),ui.copy(e.ray).applyMatrix4(Wc),!(i.boundingBox!==null&&ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],O=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=O,w=E;y<w;y+=3){const A=a.getX(y),N=a.getX(y+1),R=a.getX(y+2);r=ms(this,p,e,i,c,u,d,A,N,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const O=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);r=ms(this,o,e,i,c,u,d,O,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],O=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=O,w=E;y<w;y+=3){const A=y,N=y+1,R=y+2;r=ms(this,p,e,i,c,u,d,A,N,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const O=m,E=m+1,y=m+2;r=ms(this,o,e,i,c,u,d,O,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function xh(n,e,t,i,r,s,o,a){let l;if(e.side===Lt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===si,a),l===null)return null;ps.copy(a),ps.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ps);return c<t.near||c>t.far?null:{distance:c,point:ps.clone(),object:n}}function ms(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,us),n.getVertexPosition(l,ds),n.getVertexPosition(c,hs);const u=xh(n,e,t,i,us,ds,hs,qc);if(u){const d=new F;dn.getBarycoord(qc,us,ds,hs,d),r&&(u.uv=dn.getInterpolatedAttribute(r,a,l,c,d,new Ge)),s&&(u.uv1=dn.getInterpolatedAttribute(s,a,l,c,d,new Ge)),o&&(u.normal=dn.getInterpolatedAttribute(o,a,l,c,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new F,materialIndex:0};dn.getNormal(us,ds,hs,h.normal),u.face=h,u.barycoord=d}return u}class ur extends Gt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function g(v,m,p,O,E,y,w,A,N,R,S){const _=y/N,b=w/R,L=y/2,B=w/2,W=A/2,X=N+1,I=R+1;let J=0,H=0;const j=new F;for(let ie=0;ie<I;ie++){const me=ie*b-B;for(let be=0;be<X;be++){const We=be*_-L;j[v]=We*O,j[m]=me*E,j[p]=W,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=A>0?1:-1,u.push(j.x,j.y,j.z),d.push(be/N),d.push(1-ie/R),J+=1}}for(let ie=0;ie<R;ie++)for(let me=0;me<N;me++){const be=h+me+X*ie,We=h+me+X*(ie+1),ze=h+(me+1)+X*(ie+1),Fe=h+(me+1)+X*ie;l.push(be,We,Fe),l.push(We,ze,Fe),H+=6}a.addGroup(f,H,S),f+=H,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function or(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Pt(n){const e={};for(let t=0;t<n.length;t++){const i=or(n[t]);for(const r in i)e[r]=i[r]}return e}function Mh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function du(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Sh={clone:or,merge:Pt};var _h=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xt extends lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_h,this.fragmentShader=yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Mh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hu extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new F,Xc=new Ge,Kc=new Ge;class rn extends hu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Xc,Kc),t.subVectors(Kc,Xc)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(so*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zi=-90,qi=1;class Eh extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new rn(zi,qi,e,t);r.layers=this.layers,this.add(r);const s=new rn(zi,qi,e,t);s.layers=this.layers,this.add(s);const o=new rn(zi,qi,e,t);o.layers=this.layers,this.add(o);const a=new rn(zi,qi,e,t);a.layers=this.layers,this.add(a);const l=new rn(zi,qi,e,t);l.layers=this.layers,this.add(l);const c=new rn(zi,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class fu extends Tt{constructor(e=[],t=rr,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Oh extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ur(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:ti});s.uniforms.tEquirect.value=t;const o=new bt(r,s),a=t.minFilter;return t.minFilter===In&&(t.minFilter=on),new Eh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Or extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bh={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bh)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Or;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ka extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ga extends Tt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Qt,u=Qt,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const No=new F,Th=new F,Ah=new De;class pi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=No.subVectors(i,t).cross(Th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(No),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ah.getNormalMatrix(e),r=this.coplanarPoint(No).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Yr,wh=new Ge(.5,.5),gs=new F;class oc{constructor(e=new pi,t=new pi,i=new pi,r=new pi,s=new pi,o=new pi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],O=s[12],E=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-o,f-u,p-g,w-O).normalize(),r[1].setComponents(c+o,f+u,p+g,w+O).normalize(),r[2].setComponents(c+a,f+d,p+v,w+E).normalize(),r[3].setComponents(c-a,f-d,p-v,w-E).normalize(),i)r[4].setComponents(l,h,m,y).normalize(),r[5].setComponents(c-l,f-h,p-m,w-y).normalize();else if(r[4].setComponents(c-l,f-h,p-m,w-y).normalize(),t===yn)r[5].setComponents(c+l,f+h,p+m,w+y).normalize();else if(t===Bs)r[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);const t=wh.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(gs.x=r.normal.x>0?e.max.x:e.min.x,gs.y=r.normal.y>0?e.max.y:e.min.y,gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nh extends lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ks=new F,Gs=new F,Yc=new ct,Mr=new rc,vs=new Yr,Co=new F,Zc=new F;class Ch extends It{constructor(e=new Gt,t=new Nh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ks.fromBufferAttribute(t,r-1),Gs.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ks.distanceTo(Gs);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(r),vs.radius+=s,e.ray.intersectsSphere(vs)===!1)return;Yc.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(Yc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=u.getX(v),O=u.getX(v+1),E=xs(this,e,Mr,l,p,O,v);E&&t.push(E)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=xs(this,e,Mr,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=xs(this,e,Mr,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=xs(this,e,Mr,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xs(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(ks.fromBufferAttribute(a,r),Gs.fromBufferAttribute(a,s),t.distanceSqToSegment(ks,Gs,Co,Zc)>i)return;Co.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Co);if(!(c<e.near||c>e.far))return{distance:c,point:Zc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Jc=new F,Qc=new F;class Rh extends Ch{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Jc.fromBufferAttribute(t,r),Qc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Jc.distanceTo(Qc);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ph extends lr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jc=new ct,Ha=new rc,Ms=new Yr,Ss=new F;class $c extends It{constructor(e=new Gt,t=new Ph){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere),Ms.applyMatrix4(r),Ms.radius+=s,e.ray.intersectsSphere(Ms)===!1)return;jc.copy(r).invert(),Ha.copy(e.ray).applyMatrix4(jc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,v=f;g<v;g++){const m=c.getX(g);Ss.fromBufferAttribute(d,m),el(Ss,m,l,r,e,t,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,v=f;g<v;g++)Ss.fromBufferAttribute(d,g),el(Ss,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function el(n,e,t,i,r,s,o){const a=Ha.distanceSqToPoint(n);if(a<t){const l=new F;Ha.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class pu extends Tt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ac extends Tt{constructor(e,t,i=Ni,r,s,o,a=Qt,l=Qt,c,u=Dr,d=1){if(u!==Dr&&u!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ic(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mu extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hn extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const O=p*h-o;for(let E=0;E<c;E++){const y=E*d-s;g.push(y,-O,0),v.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let O=0;O<a;O++){const E=O+c*p,y=O+c*(p+1),w=O+1+c*(p+1),A=O+1+c*p;f.push(E,y,A),f.push(y,w,A)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lh extends lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ih extends lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ro={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Uh{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Dh=new Uh;class cc{constructor(e){this.manager=e!==void 0?e:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xi=new WeakMap;class Fh extends cc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ro.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Xi.get(o);d===void 0&&(d=[],Xi.set(o,d)),d.push({onLoad:t,onError:r})}return o}const a=Br("img");function l(){u(),t&&t(this);const d=Xi.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Xi.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Ro.remove(`image:${e}`);const h=Xi.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(d)}Xi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ro.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Bh extends cc{constructor(e){super(e)}load(e,t,i,r){const s=new Tt,o=new Fh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class gu extends hu{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kh extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const tl=new Ge;class Gh{constructor(e=new Ge(1/0,1/0),t=new Ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tl).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}function nl(n,e,t,i){const r=Hh(i);switch(t){case eu:return n*e;case nu:return n*e/r.components*r.byteLength;case ec:return n*e/r.components*r.byteLength;case Zs:return n*e*2/r.components*r.byteLength;case tc:return n*e*2/r.components*r.byteLength;case tu:return n*e*3/r.components*r.byteLength;case an:return n*e*4/r.components*r.byteLength;case nc:return n*e*4/r.components*r.byteLength;case As:case ws:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ns:case Cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case da:case fa:return Math.max(n,16)*Math.max(e,8)/4;case ua:case ha:return Math.max(n,8)*Math.max(e,8)/2;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _a:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ya:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ra:case Pa:case La:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ia:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Da:case Fa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hh(n){switch(n){case kn:case Jl:return{byteLength:1,components:1};case Ir:case Ql:case qr:return{byteLength:2,components:1};case ja:case $a:return{byteLength:2,components:4};case Ni:case Qa:case hn:return{byteLength:4,components:1};case jl:case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ja);function vu(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Vh(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$h=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ff=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",_f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Df=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$f=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,c0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,u0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,d0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,p0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:Wh,alphahash_pars_fragment:zh,alphamap_fragment:qh,alphamap_pars_fragment:Xh,alphatest_fragment:Kh,alphatest_pars_fragment:Yh,aomap_fragment:Zh,aomap_pars_fragment:Jh,batching_pars_vertex:Qh,batching_vertex:jh,begin_vertex:$h,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:rf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:af,clipping_planes_vertex:cf,color_fragment:lf,color_pars_fragment:uf,color_pars_vertex:df,color_vertex:hf,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:vf,emissivemap_fragment:xf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:_f,envmap_fragment:yf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Of,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Df,envmap_vertex:Tf,fog_vertex:Af,fog_pars_vertex:wf,fog_fragment:Nf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Pf,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:If,lights_pars_begin:Uf,lights_toon_fragment:Ff,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Wf,lights_fragment_maps:zf,lights_fragment_end:qf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Zf,map_fragment:Jf,map_pars_fragment:Qf,map_particle_fragment:jf,map_particle_pars_fragment:$f,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:rp,morphtarget_pars_vertex:sp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:vp,packing:xp,premultiplied_alpha_fragment:Mp,project_vertex:Sp,dithering_fragment:_p,dithering_pars_fragment:yp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ap,shadowmask_pars_fragment:wp,skinbase_vertex:Np,skinning_pars_vertex:Cp,skinning_vertex:Rp,skinnormal_vertex:Pp,specularmap_fragment:Lp,specularmap_pars_fragment:Ip,tonemapping_fragment:Up,tonemapping_pars_fragment:Dp,transmission_fragment:Fp,transmission_pars_fragment:Bp,uv_pars_fragment:kp,uv_pars_vertex:Gp,uv_vertex:Hp,worldpos_vertex:Vp,background_vert:Wp,background_frag:zp,backgroundCube_vert:qp,backgroundCube_frag:Xp,cube_vert:Kp,cube_frag:Yp,depth_vert:Zp,depth_frag:Jp,distanceRGBA_vert:Qp,distanceRGBA_frag:jp,equirect_vert:$p,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:r0,meshlambert_vert:s0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:c0,meshnormal_vert:l0,meshnormal_frag:u0,meshphong_vert:d0,meshphong_frag:h0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:v0,points_frag:x0,shadow_vert:M0,shadow_frag:S0,sprite_vert:_0,sprite_frag:y0},ue={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},_n={basic:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Pt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Pt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Pt([ue.points,ue.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Pt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Pt([ue.common,ue.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Pt([ue.sprite,ue.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Pt([ue.common,ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Pt([ue.lights,ue.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};_n.physical={uniforms:Pt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const _s={r:0,b:0,g:0},hi=new Gn,E0=new ct;function O0(n,e,t,i,r,s,o){const a=new Ke(0);let l=s===!0?0:1,c,u,d=null,h=0,f=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function v(E){let y=!1;const w=g(E);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===Ys)?(u===void 0&&(u=new bt(new ur(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:or(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hi.copy(y.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(hi)),u.material.toneMapped=Xe.getTransfer(w.colorSpace)!==Je,(d!==w||h!==w.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=w,h=w.version,f=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new bt(new Hn(2,2),new xt({name:"BackgroundMaterial",uniforms:or(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(w.colorSpace)!==Je,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||h!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=w,h=w.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(_s,du(n)),i.buffers.color.setClear(_s.r,_s.g,_s.b,y,o)}function O(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:v,addToRenderList:m,dispose:O}}function b0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(_,b,L,B,W){let X=!1;const I=d(B,L,b);s!==I&&(s=I,c(s.object)),X=f(_,B,L,W),X&&g(_,B,L,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(_,b,L,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,b,L){const B=L.wireframe===!0;let W=i[_.id];W===void 0&&(W={},i[_.id]=W);let X=W[b.id];X===void 0&&(X={},W[b.id]=X);let I=X[B];return I===void 0&&(I=h(l()),X[B]=I),I}function h(_){const b=[],L=[],B=[];for(let W=0;W<t;W++)b[W]=0,L[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:B,object:_,attributes:{},index:null}}function f(_,b,L,B){const W=s.attributes,X=b.attributes;let I=0;const J=L.getAttributes();for(const H in J)if(J[H].location>=0){const ie=W[H];let me=X[H];if(me===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(me=_.instanceColor)),ie===void 0||ie.attribute!==me||me&&ie.data!==me.data)return!0;I++}return s.attributesNum!==I||s.index!==B}function g(_,b,L,B){const W={},X=b.attributes;let I=0;const J=L.getAttributes();for(const H in J)if(J[H].location>=0){let ie=X[H];ie===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));const me={};me.attribute=ie,ie&&ie.data&&(me.data=ie.data),W[H]=me,I++}s.attributes=W,s.attributesNum=I,s.index=B}function v(){const _=s.newAttributes;for(let b=0,L=_.length;b<L;b++)_[b]=0}function m(_){p(_,0)}function p(_,b){const L=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;L[_]=1,B[_]===0&&(n.enableVertexAttribArray(_),B[_]=1),W[_]!==b&&(n.vertexAttribDivisor(_,b),W[_]=b)}function O(){const _=s.newAttributes,b=s.enabledAttributes;for(let L=0,B=b.length;L<B;L++)b[L]!==_[L]&&(n.disableVertexAttribArray(L),b[L]=0)}function E(_,b,L,B,W,X,I){I===!0?n.vertexAttribIPointer(_,b,L,W,X):n.vertexAttribPointer(_,b,L,B,W,X)}function y(_,b,L,B){v();const W=B.attributes,X=L.getAttributes(),I=b.defaultAttributeValues;for(const J in X){const H=X[J];if(H.location>=0){let j=W[J];if(j===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){const ie=j.normalized,me=j.itemSize,be=e.get(j);if(be===void 0)continue;const We=be.buffer,ze=be.type,Fe=be.bytesPerElement,G=ze===n.INT||ze===n.UNSIGNED_INT||j.gpuType===Qa;if(j.isInterleavedBufferAttribute){const Y=j.data,le=Y.stride,ae=j.offset;if(Y.isInstancedInterleavedBuffer){for(let ce=0;ce<H.locationSize;ce++)p(H.location+ce,Y.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce);n.bindBuffer(n.ARRAY_BUFFER,We);for(let ce=0;ce<H.locationSize;ce++)E(H.location+ce,me/H.locationSize,ze,ie,le*Fe,(ae+me/H.locationSize*ce)*Fe,G)}else{if(j.isInstancedBufferAttribute){for(let Y=0;Y<H.locationSize;Y++)p(H.location+Y,j.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<H.locationSize;Y++)m(H.location+Y);n.bindBuffer(n.ARRAY_BUFFER,We);for(let Y=0;Y<H.locationSize;Y++)E(H.location+Y,me/H.locationSize,ze,ie,me*Fe,me/H.locationSize*Y*Fe,G)}}else if(I!==void 0){const ie=I[J];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(H.location,ie);break;case 3:n.vertexAttrib3fv(H.location,ie);break;case 4:n.vertexAttrib4fv(H.location,ie);break;default:n.vertexAttrib1fv(H.location,ie)}}}}O()}function w(){R();for(const _ in i){const b=i[_];for(const L in b){const B=b[L];for(const W in B)u(B[W].object),delete B[W];delete b[L]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;const b=i[_.id];for(const L in b){const B=b[L];for(const W in B)u(B[W].object),delete B[W];delete b[L]}delete i[_.id]}function N(_){for(const b in i){const L=i[b];if(L[_.id]===void 0)continue;const B=L[_.id];for(const W in B)u(B[W].object),delete B[W];delete L[_.id]}}function R(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:m,disableUnusedAttributes:O}}function T0(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*h[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function A0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(N){return!(N!==an&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){const R=N===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==kn&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==hn&&!R)}function l(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),O=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:O,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:w,maxSamples:A}}function w0(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new pi,a=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const O=s?0:i,E=O*4;let y=p.clippingState||null;l.value=y,y=u(g,h,E,f);for(let w=0;w!==E;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=O}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,O=h.matrixWorldInverse;a.getNormalMatrix(O),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==v;++E,y+=4)o.copy(d[E]).applyMatrix4(O,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function N0(n){let e=new WeakMap;function t(o,a){return a===aa?o.mapping=rr:a===ca&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===aa||a===ca)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Oh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Qi=4,il=[.125,.215,.35,.446,.526,.582],Mi=20,Po=new gu,rl=new Ke;let Lo=null,Io=0,Uo=0,Do=!1;const mi=(1+Math.sqrt(5))/2,Ki=1/mi,sl=[new F(-mi,Ki,0),new F(mi,Ki,0),new F(-Ki,0,mi),new F(Ki,0,mi),new F(0,mi,-Ki),new F(0,mi,Ki),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],C0=new F;class ol{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=C0}=s;Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Io,Uo),this._renderer.xr.enabled=Do,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:qr,format:an,colorSpace:Ci,depthBuffer:!1},r=al(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=al(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(s)),this._blurMaterial=P0(s,e,t)}return r}_compileMaterial(e){const t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Po)}_sceneToCubeUV(e,t,i,r,s){const l=new rn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(rl),d.toneMapping=ni,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new sc({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),m=new bt(new ur,v);let p=!1;const O=e.background;O?O.isColor&&(v.color.copy(O),e.background=null,p=!0):(v.color.copy(rl),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[E],s.y,s.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[E]));const w=this._cubeSize;ys(r,y*w,E>2?w:0,w,w),d.setRenderTarget(r),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=O}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===rr||e.mapping===sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ys(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Po)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=sl[(r-s-1)%sl.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new bt(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Mi;m>Mi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let O=0;for(let N=0;N<Mi;++N){const R=N/v,S=Math.exp(-R*R/2);p.push(S),N===0?O+=S:N<m&&(O+=2*S)}for(let N=0;N<p.length;N++)p[N]=p[N]/O;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-i;const y=this._sizeLods[r],w=3*y*(r>E-Qi?r-E+Qi:0),A=4*(this._cubeSize-y);ys(t,w,A,3*y,2*y),l.setRenderTarget(t),l.render(d,Po)}}function R0(n){const e=[],t=[],i=[];let r=n;const s=n-Qi+1+il.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Qi?l=il[o-n+Qi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,m=2,p=1,O=new Float32Array(v*g*f),E=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){const N=A%3*2/3-1,R=A>2?0:-1,S=[N,R,0,N+2/3,R,0,N+2/3,R+1,0,N,R,0,N+2/3,R+1,0,N,R+1,0];O.set(S,v*g*A),E.set(h,m*g*A);const _=[A,A,A,A,A,A];y.set(_,p*g*A)}const w=new Gt;w.setAttribute("position",new mn(O,v)),w.setAttribute("uv",new mn(E,m)),w.setAttribute("faceIndex",new mn(y,p)),e.push(w),r>Qi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function al(n,e,t){const i=new vn(n,e,t);return i.texture.mapping=Ys,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ys(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function P0(n,e,t){const i=new Float32Array(Mi),r=new F(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function cl(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function ll(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function lc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function L0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===aa||l===ca,u=l===rr||l===sr;if(c||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ol(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new ol(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function I0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&kr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function U0(n,e,t,i){const r={},s=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(d){const h=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const O=f.array;v=f.version;for(let E=0,y=O.length;E<y;E+=3){const w=O[E+0],A=O[E+1],N=O[E+2];h.push(w,A,A,N,N,w)}}else if(g!==void 0){const O=g.array;v=g.version;for(let E=0,y=O.length/3-1;E<y;E+=3){const w=E+0,A=E+1,N=E+2;h.push(w,A,A,N,N,w)}}else return;const m=new(ru(h)?uu:lu)(h,1);m.version=v;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function D0(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,h*o,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(h,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,v,0,g);let p=0;for(let O=0;O<g;O++)p+=f[O]*v[O];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function F0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function B0(n,e,t){const i=new WeakMap,r=new ot;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let S=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],O=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*w*4*d),N=new su(A,y,w,d);N.type=hn,N.needsUpdate=!0;const R=E*4;for(let _=0;_<d;_++){const b=m[_],L=p[_],B=O[_],W=y*w*4*_;for(let X=0;X<b.count;X++){const I=X*R;f===!0&&(r.fromBufferAttribute(b,X),A[W+I+0]=r.x,A[W+I+1]=r.y,A[W+I+2]=r.z,A[W+I+3]=0),g===!0&&(r.fromBufferAttribute(L,X),A[W+I+4]=r.x,A[W+I+5]=r.y,A[W+I+6]=r.z,A[W+I+7]=0),v===!0&&(r.fromBufferAttribute(B,X),A[W+I+8]=r.x,A[W+I+9]=r.y,A[W+I+10]=r.z,A[W+I+11]=B.itemSize===4?r.w:1)}}h={count:d,texture:N,size:new Ge(y,w)},i.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function k0(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const xu=new Tt,ul=new ac(1,1),Mu=new su,Su=new ou,_u=new fu,dl=[],hl=[],fl=new Float32Array(16),pl=new Float32Array(9),ml=new Float32Array(4);function dr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=dl[r];if(s===void 0&&(s=new Float32Array(r),dl[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Js(n,e){let t=hl[e];t===void 0&&(t=new Int32Array(e),hl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function G0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function V0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function W0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function z0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;ml.set(i),n.uniformMatrix2fv(this.addr,!1,ml),St(t,i)}}function q0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;pl.set(i),n.uniformMatrix3fv(this.addr,!1,pl),St(t,i)}}function X0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;fl.set(i),n.uniformMatrix4fv(this.addr,!1,fl),St(t,i)}}function K0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function J0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function Q0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function tm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ul.compareFunction=iu,s=ul):s=xu,t.setTexture2D(e||s,r)}function nm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Su,r)}function im(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_u,r)}function rm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mu,r)}function sm(n){switch(n){case 5126:return G0;case 35664:return H0;case 35665:return V0;case 35666:return W0;case 35674:return z0;case 35675:return q0;case 35676:return X0;case 5124:case 35670:return K0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return j0;case 36295:return $0;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return rm}}function om(n,e){n.uniform1fv(this.addr,e)}function am(n,e){const t=dr(e,this.size,2);n.uniform2fv(this.addr,t)}function cm(n,e){const t=dr(e,this.size,3);n.uniform3fv(this.addr,t)}function lm(n,e){const t=dr(e,this.size,4);n.uniform4fv(this.addr,t)}function um(n,e){const t=dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dm(n,e){const t=dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hm(n,e){const t=dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fm(n,e){n.uniform1iv(this.addr,e)}function pm(n,e){n.uniform2iv(this.addr,e)}function mm(n,e){n.uniform3iv(this.addr,e)}function gm(n,e){n.uniform4iv(this.addr,e)}function vm(n,e){n.uniform1uiv(this.addr,e)}function xm(n,e){n.uniform2uiv(this.addr,e)}function Mm(n,e){n.uniform3uiv(this.addr,e)}function Sm(n,e){n.uniform4uiv(this.addr,e)}function _m(n,e,t){const i=this.cache,r=e.length,s=Js(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||xu,s[o])}function ym(n,e,t){const i=this.cache,r=e.length,s=Js(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Su,s[o])}function Em(n,e,t){const i=this.cache,r=e.length,s=Js(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_u,s[o])}function Om(n,e,t){const i=this.cache,r=e.length,s=Js(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Mu,s[o])}function bm(n){switch(n){case 5126:return om;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return um;case 35675:return dm;case 35676:return hm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return vm;case 36294:return xm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Om}}class Tm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sm(t.type)}}class Am{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bm(t.type)}}class wm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function gl(n,e){n.seq.push(e),n.map[e.id]=e}function Nm(n,e,t){const i=n.name,r=i.length;for(Fo.lastIndex=0;;){const s=Fo.exec(i),o=Fo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){gl(t,c===void 0?new Tm(a,n,e):new Am(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new wm(a),gl(t,d)),t=d}}}class Rs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Nm(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function vl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Cm=37297;let Rm=0;function Pm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const xl=new De;function Lm(n){Xe._getMatrix(xl,Xe.workingColorSpace,n);const e=`mat3( ${xl.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case Fs:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ml(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Pm(n.getShaderSource(e),a)}else return s}function Im(n,e){const t=Lm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Um(n,e){let t;switch(e){case Id:t="Linear";break;case Ud:t="Reinhard";break;case Dd:t="Cineon";break;case Fd:t="ACESFilmic";break;case kd:t="AgX";break;case Gd:t="Neutral";break;case Bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Es=new F;function Dm(){Xe.getLuminanceCoefficients(Es);const n=Es.x.toFixed(4),e=Es.y.toFixed(4),t=Es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Bm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function km(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function br(n){return n!==""}function Sl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _l(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Va(n){return n.replace(Gm,Vm)}const Hm=new Map;function Vm(n,e){let t=ke[e];if(t===void 0){const i=Hm.get(e);if(i!==void 0)t=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Va(t)}const Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(n){return n.replace(Wm,zm)}function zm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function El(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===fd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case sr:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Km(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===sr&&(e="ENVMAP_MODE_REFRACTION"),e}function Ym(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yl:e="ENVMAP_BLENDING_MULTIPLY";break;case Pd:e="ENVMAP_BLENDING_MIX";break;case Ld:e="ENVMAP_BLENDING_ADD";break}return e}function Zm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Jm(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=qm(t),c=Xm(t),u=Km(t),d=Ym(t),h=Zm(t),f=Fm(t),g=Bm(s),v=r.createProgram();let m,p,O=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?ke.tonemapping_pars_fragment:"",t.toneMapping!==ni?Um("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Im("linearToOutputTexel",t.outputColorSpace),Dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),o=Va(o),o=Sl(o,t),o=_l(o,t),a=Va(a),a=Sl(a,t),a=_l(a,t),o=yl(o),a=yl(a),t.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=O+m+o,y=O+p+a,w=vl(r,r.VERTEX_SHADER,E),A=vl(r,r.FRAGMENT_SHADER,y);r.attachShader(v,w),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function N(b){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(w)||"",W=r.getShaderInfoLog(A)||"",X=L.trim(),I=B.trim(),J=W.trim();let H=!0,j=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,w,A);else{const ie=Ml(r,w,"vertex"),me=Ml(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+X+`
`+ie+`
`+me)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(I===""||J==="")&&(j=!1);j&&(b.diagnostics={runnable:H,programLog:X,vertexShader:{log:I,prefix:m},fragmentShader:{log:J,prefix:p}})}r.deleteShader(w),r.deleteShader(A),R=new Rs(r,v),S=km(r,v)}let R;this.getUniforms=function(){return R===void 0&&N(this),R};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Cm)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}let Qm=0;class jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $m(e),t.set(e,i)),i}}class $m{constructor(e){this.id=Qm++,this.code=e,this.usedTimes=0}}function eg(n,e,t,i,r,s,o){const a=new au,l=new jm,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,b,L,B){const W=L.fog,X=B.geometry,I=S.isMeshStandardMaterial?L.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||I),H=J&&J.mapping===Ys?J.image.height:null,j=g[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,me=ie!==void 0?ie.length:0;let be=0;X.morphAttributes.position!==void 0&&(be=1),X.morphAttributes.normal!==void 0&&(be=2),X.morphAttributes.color!==void 0&&(be=3);let We,ze,Fe,G;if(j){const Ye=_n[j];We=Ye.vertexShader,ze=Ye.fragmentShader}else We=S.vertexShader,ze=S.fragmentShader,l.update(S),Fe=l.getVertexShaderID(S),G=l.getFragmentShaderID(S);const Y=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),ae=B.isInstancedMesh===!0,ce=B.isBatchedMesh===!0,Pe=!!S.map,At=!!S.matcap,C=!!J,nt=!!S.aoMap,Ie=!!S.lightMap,Ce=!!S.bumpMap,Me=!!S.normalMap,it=!!S.displacementMap,Se=!!S.emissiveMap,Be=!!S.metalnessMap,_t=!!S.roughnessMap,ft=S.anisotropy>0,T=S.clearcoat>0,x=S.dispersion>0,k=S.iridescence>0,K=S.sheen>0,Q=S.transmission>0,q=ft&&!!S.anisotropyMap,Oe=T&&!!S.clearcoatMap,re=T&&!!S.clearcoatNormalMap,_e=T&&!!S.clearcoatRoughnessMap,ye=k&&!!S.iridescenceMap,te=k&&!!S.iridescenceThicknessMap,fe=K&&!!S.sheenColorMap,Ne=K&&!!S.sheenRoughnessMap,Ee=!!S.specularMap,de=!!S.specularColorMap,Ue=!!S.specularIntensityMap,P=Q&&!!S.transmissionMap,ne=Q&&!!S.thicknessMap,oe=!!S.gradientMap,ge=!!S.alphaMap,$=S.alphaTest>0,Z=!!S.alphaHash,xe=!!S.extensions;let Le=ni;S.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Le=n.toneMapping);const et={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:We,fragmentShader:ze,defines:S.defines,customVertexShaderID:Fe,customFragmentShaderID:G,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ce,batchingColor:ce&&B._colorsTexture!==null,instancing:ae,instancingColor:ae&&B.instanceColor!==null,instancingMorph:ae&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ci,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:At,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:H,aoMap:nt,lightMap:Ie,bumpMap:Ce,normalMap:Me,displacementMap:h&&it,emissiveMap:Se,normalMapObjectSpace:Me&&S.normalMapType===qd,normalMapTangentSpace:Me&&S.normalMapType===zd,metalnessMap:Be,roughnessMap:_t,anisotropy:ft,anisotropyMap:q,clearcoat:T,clearcoatMap:Oe,clearcoatNormalMap:re,clearcoatRoughnessMap:_e,dispersion:x,iridescence:k,iridescenceMap:ye,iridescenceThicknessMap:te,sheen:K,sheenColorMap:fe,sheenRoughnessMap:Ne,specularMap:Ee,specularColorMap:de,specularIntensityMap:Ue,transmission:Q,transmissionMap:P,thicknessMap:ne,gradientMap:oe,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:ge,alphaTest:$,alphaHash:Z,combine:S.combine,mapUv:Pe&&v(S.map.channel),aoMapUv:nt&&v(S.aoMap.channel),lightMapUv:Ie&&v(S.lightMap.channel),bumpMapUv:Ce&&v(S.bumpMap.channel),normalMapUv:Me&&v(S.normalMap.channel),displacementMapUv:it&&v(S.displacementMap.channel),emissiveMapUv:Se&&v(S.emissiveMap.channel),metalnessMapUv:Be&&v(S.metalnessMap.channel),roughnessMapUv:_t&&v(S.roughnessMap.channel),anisotropyMapUv:q&&v(S.anisotropyMap.channel),clearcoatMapUv:Oe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(S.sheenRoughnessMap.channel),specularMapUv:Ee&&v(S.specularMap.channel),specularColorMapUv:de&&v(S.specularColorMap.channel),specularIntensityMapUv:Ue&&v(S.specularIntensityMap.channel),transmissionMapUv:P&&v(S.transmissionMap.channel),thicknessMapUv:ne&&v(S.thicknessMap.channel),alphaMapUv:ge&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Me||ft),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Pe||ge),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:be,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Jt,flipSided:S.side===Lt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function p(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const b in S.defines)_.push(b),_.push(S.defines[b]);return S.isRawShaderMaterial===!1&&(O(_,S),E(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function O(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function E(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const _=g[S.type];let b;if(_){const L=_n[_];b=Sh.clone(L.uniforms)}else b=S.uniforms;return b}function w(S,_){let b;for(let L=0,B=u.length;L<B;L++){const W=u[L];if(W.cacheKey===_){b=W,++b.usedTimes;break}}return b===void 0&&(b=new Jm(n,_,S,s),u.push(b)),b}function A(S){if(--S.usedTimes===0){const _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function N(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:A,releaseShaderCache:N,programs:u,dispose:R}}function tg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ng(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ol(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,f,g,v,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),e++,p}function a(d,h,f,g,v,m){const p=o(d,h,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(d,h,f,g,v,m){const p=o(d,h,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||ng),i.length>1&&i.sort(h||Ol),r.length>1&&r.sort(h||Ol)}function u(){for(let d=e,h=n.length;d<h;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function ig(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new bl,n.set(i,[o])):r>=s.length?(o=new bl,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function rg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ke};break;case"SpotLight":t={position:new F,direction:new F,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function sg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let og=0;function ag(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cg(n){const e=new rg,t=sg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new ct,o=new ct;function a(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,O=0,E=0,y=0,w=0,A=0,N=0;c.sort(ag);for(let S=0,_=c.length;S<_;S++){const b=c[S],L=b.color,B=b.intensity,W=b.distance,X=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=L.r*B,d+=L.g*B,h+=L.b*B;else if(b.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(b.sh.coefficients[I],B);N++}else if(b.isDirectionalLight){const I=e.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const J=b.shadow,H=t.get(b);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=b.shadow.matrix,O++}i.directional[f]=I,f++}else if(b.isSpotLight){const I=e.get(b);I.position.setFromMatrixPosition(b.matrixWorld),I.color.copy(L).multiplyScalar(B),I.distance=W,I.coneCos=Math.cos(b.angle),I.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),I.decay=b.decay,i.spot[v]=I;const J=b.shadow;if(b.map&&(i.spotLightMap[w]=b.map,w++,J.updateMatrices(b),b.castShadow&&A++),i.spotLightMatrix[v]=J.matrix,b.castShadow){const H=t.get(b);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=X,y++}v++}else if(b.isRectAreaLight){const I=e.get(b);I.color.copy(L).multiplyScalar(B),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=I,m++}else if(b.isPointLight){const I=e.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),I.distance=b.distance,I.decay=b.decay,b.castShadow){const J=b.shadow,H=t.get(b);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=b.shadow.matrix,E++}i.point[g]=I,g++}else if(b.isHemisphereLight){const I=e.get(b);I.skyColor.copy(b.color).multiplyScalar(B),I.groundColor.copy(b.groundColor).multiplyScalar(B),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==O||R.numPointShadows!==E||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==N)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=O,i.directionalShadowMap.length=O,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=O,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=N,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=O,R.numPointShadows=E,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=N,i.version=og++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,O=c.length;p<O;p++){const E=c[p];if(E.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(E.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Tl(n){const e=new cg(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function lg(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Tl(n),e.set(r,[a])):s>=o.length?(a=new Tl(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function hg(n,e,t){let i=new oc;const r=new Ge,s=new Ge,o=new ot,a=new Lh({depthPacking:Wd}),l=new Ih,c={},u=t.maxTextureSize,d={[si]:Lt,[Lt]:si,[Jt]:Jt},h=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:ug,fragmentShader:dg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Gt;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new bt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let p=this.type;this.render=function(A,N,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ti),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=p!==Cn&&this.type===Cn,W=p===Cn&&this.type!==Cn;for(let X=0,I=A.length;X<I;X++){const J=A[X],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const j=H.getFrameExtents();if(r.multiply(j),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,H.mapSize.y=s.y)),H.map===null||B===!0||W===!0){const me=this.type!==Cn?{minFilter:Qt,magFilter:Qt}:{};H.map!==null&&H.map.dispose(),H.map=new vn(r.x,r.y,me),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ie=H.getViewportCount();for(let me=0;me<ie;me++){const be=H.getViewport(me);o.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),L.viewport(o),H.updateMatrices(J,me),i=H.getFrustum(),y(N,R,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===Cn&&O(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,_,b)};function O(A,N){const R=e.update(v);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vn(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(N,null,R,h,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(N,null,R,f,v,null)}function E(A,N,R,S){let _=null;const b=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)_=b;else if(_=R.isPointLight===!0?l:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const L=_.uuid,B=N.uuid;let W=c[L];W===void 0&&(W={},c[L]=W);let X=W[B];X===void 0&&(X=_.clone(),W[B]=X,N.addEventListener("dispose",w)),_=X}if(_.visible=N.visible,_.wireframe=N.wireframe,S===Cn?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:d[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=n.properties.get(_);L.light=R}return _}function y(A,N,R,S,_){if(A.visible===!1)return;if(A.layers.test(N.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Cn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const B=e.update(A),W=A.material;if(Array.isArray(W)){const X=B.groups;for(let I=0,J=X.length;I<J;I++){const H=X[I],j=W[H.materialIndex];if(j&&j.visible){const ie=E(A,j,S,_);A.onBeforeShadow(n,A,N,R,B,ie,H),n.renderBufferDirect(R,null,B,ie,A,H),A.onAfterShadow(n,A,N,R,B,ie,H)}}}else if(W.visible){const X=E(A,W,S,_);A.onBeforeShadow(n,A,N,R,B,X,null),n.renderBufferDirect(R,null,B,X,A,null),A.onAfterShadow(n,A,N,R,B,X,null)}}const L=A.children;for(let B=0,W=L.length;B<W;B++)y(L[B],N,R,S,_)}function w(A){A.target.removeEventListener("dispose",w);for(const R in c){const S=c[R],_=A.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const fg={[ea]:ta,[na]:sa,[ia]:oa,[ir]:ra,[ta]:ea,[sa]:na,[oa]:ia,[ra]:ir};function pg(n,e){function t(){let P=!1;const ne=new ot;let oe=null;const ge=new ot(0,0,0,0);return{setMask:function($){oe!==$&&!P&&(n.colorMask($,$,$,$),oe=$)},setLocked:function($){P=$},setClear:function($,Z,xe,Le,et){et===!0&&($*=Le,Z*=Le,xe*=Le),ne.set($,Z,xe,Le),ge.equals(ne)===!1&&(n.clearColor($,Z,xe,Le),ge.copy(ne))},reset:function(){P=!1,oe=null,ge.set(-1,0,0,0)}}}function i(){let P=!1,ne=!1,oe=null,ge=null,$=null;return{setReversed:function(Z){if(ne!==Z){const xe=e.get("EXT_clip_control");Z?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ne=Z;const Le=$;$=null,this.setClear(Le)}},getReversed:function(){return ne},setTest:function(Z){Z?Y(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(Z){oe!==Z&&!P&&(n.depthMask(Z),oe=Z)},setFunc:function(Z){if(ne&&(Z=fg[Z]),ge!==Z){switch(Z){case ea:n.depthFunc(n.NEVER);break;case ta:n.depthFunc(n.ALWAYS);break;case na:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case ia:n.depthFunc(n.EQUAL);break;case ra:n.depthFunc(n.GEQUAL);break;case sa:n.depthFunc(n.GREATER);break;case oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Z}},setLocked:function(Z){P=Z},setClear:function(Z){$!==Z&&(ne&&(Z=1-Z),n.clearDepth(Z),$=Z)},reset:function(){P=!1,oe=null,ge=null,$=null,ne=!1}}}function r(){let P=!1,ne=null,oe=null,ge=null,$=null,Z=null,xe=null,Le=null,et=null;return{setTest:function(Ye){P||(Ye?Y(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(Ye){ne!==Ye&&!P&&(n.stencilMask(Ye),ne=Ye)},setFunc:function(Ye,En,xn){(oe!==Ye||ge!==En||$!==xn)&&(n.stencilFunc(Ye,En,xn),oe=Ye,ge=En,$=xn)},setOp:function(Ye,En,xn){(Z!==Ye||xe!==En||Le!==xn)&&(n.stencilOp(Ye,En,xn),Z=Ye,xe=En,Le=xn)},setLocked:function(Ye){P=Ye},setClear:function(Ye){et!==Ye&&(n.clearStencil(Ye),et=Ye)},reset:function(){P=!1,ne=null,oe=null,ge=null,$=null,Z=null,xe=null,Le=null,et=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,O=null,E=null,y=null,w=null,A=null,N=new Ke(0,0,0),R=0,S=!1,_=null,b=null,L=null,B=null,W=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,J=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=J>=2);let j=null,ie={};const me=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),We=new ot().fromArray(me),ze=new ot().fromArray(be);function Fe(P,ne,oe,ge){const $=new Uint8Array(4),Z=n.createTexture();n.bindTexture(P,Z),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<oe;xe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(ne+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return Z}const G={};G[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(ir),Ce(!1),Me(bc),Y(n.CULL_FACE),nt(ti);function Y(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function le(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function ae(P,ne){return d[P]!==ne?(n.bindFramebuffer(P,ne),d[P]=ne,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ne),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function ce(P,ne){let oe=f,ge=!1;if(P){oe=h.get(ne),oe===void 0&&(oe=[],h.set(ne,oe));const $=P.textures;if(oe.length!==$.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,xe=$.length;Z<xe;Z++)oe[Z]=n.COLOR_ATTACHMENT0+Z;oe.length=$.length,ge=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ge=!0);ge&&n.drawBuffers(oe)}function Pe(P){return g!==P?(n.useProgram(P),g=P,!0):!1}const At={[xi]:n.FUNC_ADD,[md]:n.FUNC_SUBTRACT,[gd]:n.FUNC_REVERSE_SUBTRACT};At[vd]=n.MIN,At[xd]=n.MAX;const C={[Md]:n.ZERO,[Sd]:n.ONE,[_d]:n.SRC_COLOR,[jo]:n.SRC_ALPHA,[Ad]:n.SRC_ALPHA_SATURATE,[bd]:n.DST_COLOR,[Ed]:n.DST_ALPHA,[yd]:n.ONE_MINUS_SRC_COLOR,[$o]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[wd]:n.CONSTANT_COLOR,[Nd]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Rd]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(P,ne,oe,ge,$,Z,xe,Le,et,Ye){if(P===ti){v===!0&&(le(n.BLEND),v=!1);return}if(v===!1&&(Y(n.BLEND),v=!0),P!==pd){if(P!==m||Ye!==S){if((p!==xi||y!==xi)&&(n.blendEquation(n.FUNC_ADD),p=xi,y=xi),Ye)switch(P){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}O=null,E=null,w=null,A=null,N.set(0,0,0),R=0,m=P,S=Ye}return}$=$||ne,Z=Z||oe,xe=xe||ge,(ne!==p||$!==y)&&(n.blendEquationSeparate(At[ne],At[$]),p=ne,y=$),(oe!==O||ge!==E||Z!==w||xe!==A)&&(n.blendFuncSeparate(C[oe],C[ge],C[Z],C[xe]),O=oe,E=ge,w=Z,A=xe),(Le.equals(N)===!1||et!==R)&&(n.blendColor(Le.r,Le.g,Le.b,et),N.copy(Le),R=et),m=P,S=!1}function Ie(P,ne){P.side===Jt?le(n.CULL_FACE):Y(n.CULL_FACE);let oe=P.side===Lt;ne&&(oe=!oe),Ce(oe),P.blending===$i&&P.transparent===!1?nt(ti):nt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const ge=P.stencilWrite;a.setTest(ge),ge&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Se(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(P){_!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),_=P)}function Me(P){P!==dd?(Y(n.CULL_FACE),P!==b&&(P===bc?n.cullFace(n.BACK):P===hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),b=P}function it(P){P!==L&&(I&&n.lineWidth(P),L=P)}function Se(P,ne,oe){P?(Y(n.POLYGON_OFFSET_FILL),(B!==ne||W!==oe)&&(n.polygonOffset(ne,oe),B=ne,W=oe)):le(n.POLYGON_OFFSET_FILL)}function Be(P){P?Y(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function _t(P){P===void 0&&(P=n.TEXTURE0+X-1),j!==P&&(n.activeTexture(P),j=P)}function ft(P,ne,oe){oe===void 0&&(j===null?oe=n.TEXTURE0+X-1:oe=j);let ge=ie[oe];ge===void 0&&(ge={type:void 0,texture:void 0},ie[oe]=ge),(ge.type!==P||ge.texture!==ne)&&(j!==oe&&(n.activeTexture(oe),j=oe),n.bindTexture(P,ne||G[P]),ge.type=P,ge.texture=ne)}function T(){const P=ie[j];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{n.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{n.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function re(){try{n.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{n.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{n.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{n.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(P){We.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),We.copy(P))}function Ne(P){ze.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ze.copy(P))}function Ee(P,ne){let oe=c.get(ne);oe===void 0&&(oe=new WeakMap,c.set(ne,oe));let ge=oe.get(P);ge===void 0&&(ge=n.getUniformBlockIndex(ne,P.name),oe.set(P,ge))}function de(P,ne){const ge=c.get(ne).get(P);l.get(ne)!==ge&&(n.uniformBlockBinding(ne,ge,P.__bindingPointIndex),l.set(ne,ge))}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,ie={},d={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,O=null,E=null,y=null,w=null,A=null,N=new Ke(0,0,0),R=0,S=!1,_=null,b=null,L=null,B=null,W=null,We.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:le,bindFramebuffer:ae,drawBuffers:ce,useProgram:Pe,setBlending:nt,setMaterial:Ie,setFlipSided:Ce,setCullFace:Me,setLineWidth:it,setPolygonOffset:Se,setScissorTest:Be,activeTexture:_t,bindTexture:ft,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:ye,texImage3D:te,updateUBOMapping:Ee,uniformBlockBinding:de,texStorage2D:re,texStorage3D:_e,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Oe,scissor:fe,viewport:Ne,reset:Ue}}function mg(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):Br("canvas")}function v(T,x,k){let K=1;const Q=ft(T);if((Q.width>k||Q.height>k)&&(K=k/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor(K*Q.width),Oe=Math.floor(K*Q.height);d===void 0&&(d=g(q,Oe));const re=x?g(q,Oe):d;return re.width=q,re.height=Oe,re.getContext("2d").drawImage(T,0,0,q,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Oe+")."),re}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function O(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(T,x,k,K,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=x;if(x===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),x===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),x===n.RGBA){const Oe=Q?Fs:Xe.getTransfer(K);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=Oe===Je?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(T,x){let k;return T?x===null||x===Ni||x===Ur?k=n.DEPTH24_STENCIL8:x===hn?k=n.DEPTH32F_STENCIL8:x===Ir&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ni||x===Ur?k=n.DEPTH_COMPONENT24:x===hn?k=n.DEPTH_COMPONENT32F:x===Ir&&(k=n.DEPTH_COMPONENT16),k}function w(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Qt&&T.minFilter!==on?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){const x=T.target;x.removeEventListener("dispose",A),R(x),x.isVideoTexture&&u.delete(x)}function N(T){const x=T.target;x.removeEventListener("dispose",N),_(x)}function R(T){const x=i.get(T);if(x.__webglInit===void 0)return;const k=T.source,K=h.get(k);if(K){const Q=K[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(T),Object.keys(K).length===0&&h.delete(k)}i.remove(T)}function S(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const k=T.source,K=h.get(k);delete K[x.__cacheKey],o.memory.textures--}function _(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let Q=0;Q<x.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=T.textures;for(let K=0,Q=k.length;K<Q;K++){const q=i.get(k[K]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(k[K])}i.remove(T)}let b=0;function L(){b=0}function B(){const T=b;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),b+=1,T}function W(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function X(T,x){const k=i.get(T);if(T.isVideoTexture&&Be(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function I(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){G(k,T,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function J(T,x){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){G(k,T,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function H(T,x){const k=i.get(T);if(T.version>0&&k.__version!==T.version){Y(k,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const j={[Lr]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},ie={[Qt]:n.NEAREST,[Hd]:n.NEAREST_MIPMAP_NEAREST,[$r]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[In]:n.LINEAR_MIPMAP_LINEAR},me={[Xd]:n.NEVER,[jd]:n.ALWAYS,[Kd]:n.LESS,[iu]:n.LEQUAL,[Yd]:n.EQUAL,[Qd]:n.GEQUAL,[Zd]:n.GREATER,[Jd]:n.NOTEQUAL};function be(T,x){if(x.type===hn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===on||x.magFilter===ro||x.magFilter===$r||x.magFilter===In||x.minFilter===on||x.minFilter===ro||x.minFilter===$r||x.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,j[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,j[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,j[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ie[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ie[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Qt||x.minFilter!==$r&&x.minFilter!==In||x.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function We(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));const K=x.source;let Q=h.get(K);Q===void 0&&(Q={},h.set(K,Q));const q=W(x);if(q!==T.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[q].usedTimes++;const Oe=Q[T.__cacheKey];Oe!==void 0&&(Q[T.__cacheKey].usedTimes--,Oe.usedTimes===0&&S(x)),T.__cacheKey=q,T.__webglTexture=Q[q].texture}return k}function ze(T,x,k){return Math.floor(Math.floor(T/k)/x)}function Fe(T,x,k,K){const q=T.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,K,x.data);else{q.sort((te,fe)=>te.start-fe.start);let Oe=0;for(let te=1;te<q.length;te++){const fe=q[Oe],Ne=q[te],Ee=fe.start+fe.count,de=ze(Ne.start,x.width,4),Ue=ze(fe.start,x.width,4);Ne.start<=Ee+1&&de===Ue&&ze(Ne.start+Ne.count-1,x.width,4)===de?fe.count=Math.max(fe.count,Ne.start+Ne.count-fe.start):(++Oe,q[Oe]=Ne)}q.length=Oe+1;const re=n.getParameter(n.UNPACK_ROW_LENGTH),_e=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let te=0,fe=q.length;te<fe;te++){const Ne=q[te],Ee=Math.floor(Ne.start/4),de=Math.ceil(Ne.count/4),Ue=Ee%x.width,P=Math.floor(Ee/x.width),ne=de,oe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,P),t.texSubImage2D(n.TEXTURE_2D,0,Ue,P,ne,oe,k,K,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function G(T,x,k){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);const Q=We(T,x),q=x.source;t.bindTexture(K,T.__webglTexture,n.TEXTURE0+k);const Oe=i.get(q);if(q.version!==Oe.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);const re=Xe.getPrimaries(Xe.workingColorSpace),_e=x.colorSpace===Qn?null:Xe.getPrimaries(x.colorSpace),ye=x.colorSpace===Qn||re===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let te=v(x.image,!1,r.maxTextureSize);te=_t(x,te);const fe=s.convert(x.format,x.colorSpace),Ne=s.convert(x.type);let Ee=E(x.internalFormat,fe,Ne,x.colorSpace,x.isVideoTexture);be(K,x);let de;const Ue=x.mipmaps,P=x.isVideoTexture!==!0,ne=Oe.__version===void 0||Q===!0,oe=q.dataReady,ge=w(x,te);if(x.isDepthTexture)Ee=y(x.format===Fr,x.type),ne&&(P?t.texStorage2D(n.TEXTURE_2D,1,Ee,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Ee,te.width,te.height,0,fe,Ne,null));else if(x.isDataTexture)if(Ue.length>0){P&&ne&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,Ue[0].width,Ue[0].height);for(let $=0,Z=Ue.length;$<Z;$++)de=Ue[$],P?oe&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,de.width,de.height,fe,Ne,de.data):t.texImage2D(n.TEXTURE_2D,$,Ee,de.width,de.height,0,fe,Ne,de.data);x.generateMipmaps=!1}else P?(ne&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,te.width,te.height),oe&&Fe(x,te,fe,Ne)):t.texImage2D(n.TEXTURE_2D,0,Ee,te.width,te.height,0,fe,Ne,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){P&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ee,Ue[0].width,Ue[0].height,te.depth);for(let $=0,Z=Ue.length;$<Z;$++)if(de=Ue[$],x.format!==an)if(fe!==null)if(P){if(oe)if(x.layerUpdates.size>0){const xe=nl(de.width,de.height,x.format,x.type);for(const Le of x.layerUpdates){const et=de.data.subarray(Le*xe/de.data.BYTES_PER_ELEMENT,(Le+1)*xe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Le,de.width,de.height,1,fe,et)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,de.width,de.height,te.depth,fe,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ee,de.width,de.height,te.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,de.width,de.height,te.depth,fe,Ne,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Ee,de.width,de.height,te.depth,0,fe,Ne,de.data)}else{P&&ne&&t.texStorage2D(n.TEXTURE_2D,ge,Ee,Ue[0].width,Ue[0].height);for(let $=0,Z=Ue.length;$<Z;$++)de=Ue[$],x.format!==an?fe!==null?P?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,de.width,de.height,fe,de.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Ee,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?oe&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,de.width,de.height,fe,Ne,de.data):t.texImage2D(n.TEXTURE_2D,$,Ee,de.width,de.height,0,fe,Ne,de.data)}else if(x.isDataArrayTexture)if(P){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ee,te.width,te.height,te.depth),oe)if(x.layerUpdates.size>0){const $=nl(te.width,te.height,x.format,x.type);for(const Z of x.layerUpdates){const xe=te.data.subarray(Z*$/te.data.BYTES_PER_ELEMENT,(Z+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,fe,Ne,xe)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Ne,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,te.width,te.height,te.depth,0,fe,Ne,te.data);else if(x.isData3DTexture)P?(ne&&t.texStorage3D(n.TEXTURE_3D,ge,Ee,te.width,te.height,te.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Ne,te.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,te.width,te.height,te.depth,0,fe,Ne,te.data);else if(x.isFramebufferTexture){if(ne)if(P)t.texStorage2D(n.TEXTURE_2D,ge,Ee,te.width,te.height);else{let $=te.width,Z=te.height;for(let xe=0;xe<ge;xe++)t.texImage2D(n.TEXTURE_2D,xe,Ee,$,Z,0,fe,Ne,null),$>>=1,Z>>=1}}else if(Ue.length>0){if(P&&ne){const $=ft(Ue[0]);t.texStorage2D(n.TEXTURE_2D,ge,Ee,$.width,$.height)}for(let $=0,Z=Ue.length;$<Z;$++)de=Ue[$],P?oe&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,fe,Ne,de):t.texImage2D(n.TEXTURE_2D,$,Ee,fe,Ne,de);x.generateMipmaps=!1}else if(P){if(ne){const $=ft(te);t.texStorage2D(n.TEXTURE_2D,ge,Ee,$.width,$.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ne,te)}else t.texImage2D(n.TEXTURE_2D,0,Ee,fe,Ne,te);m(x)&&p(K),Oe.__version=q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Y(T,x,k){if(x.image.length!==6)return;const K=We(T,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const q=i.get(Q);if(Q.version!==q.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const Oe=Xe.getPrimaries(Xe.workingColorSpace),re=x.colorSpace===Qn?null:Xe.getPrimaries(x.colorSpace),_e=x.colorSpace===Qn||Oe===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const ye=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let Z=0;Z<6;Z++)!ye&&!te?fe[Z]=v(x.image[Z],!0,r.maxCubemapSize):fe[Z]=te?x.image[Z].image:x.image[Z],fe[Z]=_t(x,fe[Z]);const Ne=fe[0],Ee=s.convert(x.format,x.colorSpace),de=s.convert(x.type),Ue=E(x.internalFormat,Ee,de,x.colorSpace),P=x.isVideoTexture!==!0,ne=q.__version===void 0||K===!0,oe=Q.dataReady;let ge=w(x,Ne);be(n.TEXTURE_CUBE_MAP,x);let $;if(ye){P&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ue,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){$=fe[Z].mipmaps;for(let xe=0;xe<$.length;xe++){const Le=$[xe];x.format!==an?Ee!==null?P?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,Le.width,Le.height,Ee,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,Ue,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,Le.width,Le.height,Ee,de,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,Ue,Le.width,Le.height,0,Ee,de,Le.data)}}}else{if($=x.mipmaps,P&&ne){$.length>0&&ge++;const Z=ft(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ue,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){P?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,fe[Z].width,fe[Z].height,Ee,de,fe[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ue,fe[Z].width,fe[Z].height,0,Ee,de,fe[Z].data);for(let xe=0;xe<$.length;xe++){const et=$[xe].image[Z].image;P?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,et.width,et.height,Ee,de,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,Ue,et.width,et.height,0,Ee,de,et.data)}}else{P?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ee,de,fe[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ue,Ee,de,fe[Z]);for(let xe=0;xe<$.length;xe++){const Le=$[xe];P?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,Ee,de,Le.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,Ue,Ee,de,Le.image[Z])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),q.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function le(T,x,k,K,Q,q){const Oe=s.convert(k.format,k.colorSpace),re=s.convert(k.type),_e=E(k.internalFormat,Oe,re,k.colorSpace),ye=i.get(x),te=i.get(k);if(te.__renderTarget=x,!ye.__hasExternalTextures){const fe=Math.max(1,x.width>>q),Ne=Math.max(1,x.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,_e,fe,Ne,x.depth,0,Oe,re,null):t.texImage2D(Q,q,_e,fe,Ne,0,Oe,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Se(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,te.__webglTexture,0,it(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,te.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(T,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const K=x.depthTexture,Q=K&&K.isDepthTexture?K.type:null,q=y(x.stencilBuffer,Q),Oe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=it(x);Se(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,q,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,T)}else{const K=x.textures;for(let Q=0;Q<K.length;Q++){const q=K[Q],Oe=s.convert(q.format,q.colorSpace),re=s.convert(q.type),_e=E(q.internalFormat,Oe,re,q.colorSpace),ye=it(x);k&&Se(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,_e,x.width,x.height):Se(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,_e,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,_e,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const Q=K.__webglTexture,q=it(x);if(x.depthTexture.format===Dr)Se(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(x.depthTexture.format===Fr)Se(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Pe(T){const x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=K}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=T.texture.mipmaps;K&&K.length>0?ce(x.__webglFramebuffer[0],T):ce(x.__webglFramebuffer,T)}else if(k){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),ae(x.__webglDepthbuffer[K],T,!1);else{const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else{const K=T.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ae(x.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function At(T,x,k){const K=i.get(T);x!==void 0&&le(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Pe(T)}function C(T){const x=T.texture,k=i.get(T),K=i.get(x);T.addEventListener("dispose",N);const Q=T.textures,q=T.isWebGLCubeRenderTarget===!0,Oe=Q.length>1;if(Oe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[re]=[];for(let _e=0;_e<x.mipmaps.length;_e++)k.__webglFramebuffer[re][_e]=n.createFramebuffer()}else k.__webglFramebuffer[re]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let re=0;re<x.mipmaps.length;re++)k.__webglFramebuffer[re]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let re=0,_e=Q.length;re<_e;re++){const ye=i.get(Q[re]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Se(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){const _e=Q[re];k.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[re]);const ye=s.convert(_e.format,_e.colorSpace),te=s.convert(_e.type),fe=E(_e.internalFormat,ye,te,_e.colorSpace,T.isXRRenderTarget===!0),Ne=it(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,fe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,k.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),be(n.TEXTURE_CUBE_MAP,x);for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)le(k.__webglFramebuffer[re][_e],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e);else le(k.__webglFramebuffer[re],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let re=0,_e=Q.length;re<_e;re++){const ye=Q[re],te=i.get(ye);let fe=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,te.__webglTexture),be(fe,ye),le(k.__webglFramebuffer,T,ye,n.COLOR_ATTACHMENT0+re,fe,0),m(ye)&&p(fe)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),be(re,x),x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)le(k.__webglFramebuffer[_e],T,x,n.COLOR_ATTACHMENT0,re,_e);else le(k.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,re,0);m(x)&&p(re),t.unbindTexture()}T.depthBuffer&&Pe(T)}function nt(T){const x=T.textures;for(let k=0,K=x.length;k<K;k++){const Q=x[k];if(m(Q)){const q=O(T),Oe=i.get(Q).__webglTexture;t.bindTexture(q,Oe),p(q),t.unbindTexture()}}}const Ie=[],Ce=[];function Me(T){if(T.samples>0){if(Se(T)===!1){const x=T.textures,k=T.width,K=T.height;let Q=n.COLOR_BUFFER_BIT;const q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(T),re=x.length>1;if(re)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const _e=T.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ye]);const te=i.get(x[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,Q,n.NEAREST),l===!0&&(Ie.length=0,Ce.length=0,Ie.push(n.COLOR_ATTACHMENT0+ye),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ie.push(q),Ce.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ce)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ye]);const te=i.get(x[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function it(T){return Math.min(r.maxSamples,T.samples)}function Se(T){const x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Be(T){const x=o.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function _t(T,x){const k=T.colorSpace,K=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Ci&&k!==Qn&&(Xe.getTransfer(k)===Je?(K!==an||Q!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=I,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=At,this.setupRenderTarget=C,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Se}function gg(n,e){function t(i,r=Qn){let s;const o=Xe.getTransfer(r);if(i===kn)return n.UNSIGNED_BYTE;if(i===ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$l)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jl)return n.BYTE;if(i===Ql)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Qa)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===hn)return n.FLOAT;if(i===qr)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===tu)return n.RGB;if(i===an)return n.RGBA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===ec)return n.RED_INTEGER;if(i===Zs)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===As||i===ws||i===Ns||i===Cs)if(o===Je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ws)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ua||i===da||i===ha||i===fa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===da)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pa||i===ma||i===ga)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pa||i===ma)return o===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ga)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===va||i===xa||i===Ma||i===Sa||i===_a||i===ya||i===Ea||i===Oa||i===ba||i===Ta||i===Aa||i===wa||i===Na||i===Ca)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===va)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xa)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ma)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sa)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_a)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ya)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ea)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oa)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ba)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ta)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Aa)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wa)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Na)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ca)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===Pa||i===La)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ra)return o===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===La)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ia||i===Ua||i===Da||i===Fa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ia)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ua)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new xt({vertexShader:vg,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends ar{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Mg,p={},O=t.getContextAttributes();let E=null,y=null;const w=[],A=[],N=new Ge;let R=null;const S=new rn;S.viewport=new ot;const _=new rn;_.viewport=new ot;const b=[S,_],L=new kh;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=w[G];return Y===void 0&&(Y=new wo,w[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=w[G];return Y===void 0&&(Y=new wo,w[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=w[G];return Y===void 0&&(Y=new wo,w[G]=Y),Y.getHandSpace()};function X(G){const Y=A.indexOf(G.inputSource);if(Y===-1)return;const le=w[Y];le!==void 0&&(le.update(G.inputSource,G.frame,c||o),le.dispatchEvent({type:G.type,data:G.inputSource}))}function I(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",J);for(let G=0;G<w.length;G++){const Y=A[G];Y!==null&&(A[G]=null,w[G].disconnect(Y))}B=null,W=null,m.reset();for(const G in p)delete p[G];e.setRenderTarget(E),f=null,h=null,d=null,r=null,y=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",I),r.addEventListener("inputsourceschange",J),O.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(N),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ae=null,ce=null;O.depth&&(ce=O.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=O.stencil?Fr:Dr,ae=O.stencil?Ur:Ni);const Pe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Pe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new vn(h.textureWidth,h.textureHeight,{format:an,type:kn,depthTexture:new ac(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:O.stencil,colorSpace:e.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vn(f.framebufferWidth,f.framebufferHeight,{format:an,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(G){for(let Y=0;Y<G.removed.length;Y++){const le=G.removed[Y],ae=A.indexOf(le);ae>=0&&(A[ae]=null,w[ae].disconnect(le))}for(let Y=0;Y<G.added.length;Y++){const le=G.added[Y];let ae=A.indexOf(le);if(ae===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=A.length){A.push(le),ae=Pe;break}else if(A[Pe]===null){A[Pe]=le,ae=Pe;break}if(ae===-1)break}const ce=w[ae];ce&&ce.connect(le)}}const H=new F,j=new F;function ie(G,Y,le){H.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(le.matrixWorld);const ae=H.distanceTo(j),ce=Y.projectionMatrix.elements,Pe=le.projectionMatrix.elements,At=ce[14]/(ce[10]-1),C=ce[14]/(ce[10]+1),nt=(ce[9]+1)/ce[5],Ie=(ce[9]-1)/ce[5],Ce=(ce[8]-1)/ce[0],Me=(Pe[8]+1)/Pe[0],it=At*Ce,Se=At*Me,Be=ae/(-Ce+Me),_t=Be*-Ce;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(_t),G.translateZ(Be),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ce[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const ft=At+Be,T=C+Be,x=it-_t,k=Se+(ae-_t),K=nt*C/T*ft,Q=Ie*C/T*ft;G.projectionMatrix.makePerspective(x,k,K,Q,ft,T),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function me(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let Y=G.near,le=G.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(le=m.depthFar)),L.near=_.near=S.near=Y,L.far=_.far=S.far=le,(B!==L.near||W!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,W=L.far),L.layers.mask=G.layers.mask|6,S.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;const ae=G.parent,ce=L.cameras;me(L,ae);for(let Pe=0;Pe<ce.length;Pe++)me(ce[Pe],ae);ce.length===2?ie(L,S,_):L.projectionMatrix.copy(S.projectionMatrix),be(G,L,ae)};function be(G,Y,le){le===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ba*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(G){return p[G]};let We=null;function ze(G,Y){if(u=Y.getViewerPose(c||o),g=Y,u!==null){const le=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ae=!1;le.length!==L.cameras.length&&(L.cameras.length=0,ae=!0);for(let C=0;C<le.length;C++){const nt=le[C];let Ie=null;if(f!==null)Ie=f.getViewport(nt);else{const Me=d.getViewSubImage(h,nt);Ie=Me.viewport,C===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let Ce=b[C];Ce===void 0&&(Ce=new rn,Ce.layers.enable(C),Ce.viewport=new ot,b[C]=Ce),Ce.matrix.fromArray(nt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(nt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),C===0&&(L.matrix.copy(Ce.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ae===!0&&L.cameras.push(Ce)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const C=d.getDepthInformation(le[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<le.length;C++){const nt=le[C].camera;if(nt){let Ie=p[nt];Ie||(Ie=new mu,p[nt]=Ie);const Ce=d.getCameraImage(nt);Ie.sourceTexture=Ce}}}}for(let le=0;le<w.length;le++){const ae=A[le],ce=w[le];ae!==null&&ce!==void 0&&ce.update(ae,Y,c||o)}We&&We(G,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}const Fe=new vu;Fe.setAnimationLoop(ze),this.setAnimationLoop=function(G){We=G},this.dispose=function(){}}}const fi=new Gn,_g=new ct;function yg(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,du(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,O,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,O,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Lt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Lt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const O=e.get(p),E=O.envMap,y=O.envMapRotation;E&&(m.envMap.value=E,fi.copy(y),fi.x*=-1,fi.y*=-1,fi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(fi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,O,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*O,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,O){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=O.texture,m.transmissionSamplerSize.value.set(O.width,O.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const O=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(O.matrixWorld),m.nearDistance.value=O.shadow.camera.near,m.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Eg(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(O,E){const y=E.program;i.uniformBlockBinding(O,y)}function c(O,E){let y=r[O.id];y===void 0&&(g(O),y=u(O),r[O.id]=y,O.addEventListener("dispose",m));const w=E.program;i.updateUBOMapping(O,w);const A=e.render.frame;s[O.id]!==A&&(h(O),s[O.id]=A)}function u(O){const E=d();O.__bindingPointIndex=E;const y=n.createBuffer(),w=O.__size,A=O.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function d(){for(let O=0;O<a;O++)if(o.indexOf(O)===-1)return o.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(O){const E=r[O.id],y=O.uniforms,w=O.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,N=y.length;A<N;A++){const R=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,_=R.length;S<_;S++){const b=R[S];if(f(b,A,S,w)===!0){const L=b.__offset,B=Array.isArray(b.value)?b.value:[b.value];let W=0;for(let X=0;X<B.length;X++){const I=B[X],J=v(I);typeof I=="number"||typeof I=="boolean"?(b.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,L+W,b.__data)):I.isMatrix3?(b.__data[0]=I.elements[0],b.__data[1]=I.elements[1],b.__data[2]=I.elements[2],b.__data[3]=0,b.__data[4]=I.elements[3],b.__data[5]=I.elements[4],b.__data[6]=I.elements[5],b.__data[7]=0,b.__data[8]=I.elements[6],b.__data[9]=I.elements[7],b.__data[10]=I.elements[8],b.__data[11]=0):(I.toArray(b.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(O,E,y,w){const A=O.value,N=E+"_"+y;if(w[N]===void 0)return typeof A=="number"||typeof A=="boolean"?w[N]=A:w[N]=A.clone(),!0;{const R=w[N];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[N]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(O){const E=O.uniforms;let y=0;const w=16;for(let N=0,R=E.length;N<R;N++){const S=Array.isArray(E[N])?E[N]:[E[N]];for(let _=0,b=S.length;_<b;_++){const L=S[_],B=Array.isArray(L.value)?L.value:[L.value];for(let W=0,X=B.length;W<X;W++){const I=B[W],J=v(I),H=y%w,j=H%J.boundary,ie=H+j;y+=j,ie!==0&&w-ie<J.storage&&(y+=w-ie),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=J.storage}}}const A=y%w;return A>0&&(y+=w-A),O.__size=y,O.__cache={},this}function v(O){const E={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(E.boundary=4,E.storage=4):O.isVector2?(E.boundary=8,E.storage=8):O.isVector3||O.isColor?(E.boundary=16,E.storage=12):O.isVector4?(E.boundary=16,E.storage=16):O.isMatrix3?(E.boundary=48,E.storage=48):O.isMatrix4?(E.boundary=64,E.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),E}function m(O){const E=O.target;E.removeEventListener("dispose",m);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(const O in r)n.deleteBuffer(r[O]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Og{constructor(e={}){const{canvas:t=eh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const O=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=nn;let A=0,N=0,R=null,S=-1,_=null;const b=new ot,L=new ot;let B=null;const W=new Ke(0);let X=0,I=t.width,J=t.height,H=1,j=null,ie=null;const me=new ot(0,0,I,J),be=new ot(0,0,I,J);let We=!1;const ze=new oc;let Fe=!1,G=!1;const Y=new ct,le=new F,ae=new ot,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function At(){return R===null?H:1}let C=i;function nt(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ja}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",$,!1),C===null){const U="webgl2";if(C=nt(U,M),C===null)throw nt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ie,Ce,Me,it,Se,Be,_t,ft,T,x,k,K,Q,q,Oe,re,_e,ye,te,fe,Ne,Ee,de,Ue;function P(){Ie=new I0(C),Ie.init(),Ee=new gg(C,Ie),Ce=new A0(C,Ie,e,Ee),Me=new pg(C,Ie),Ce.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),it=new F0(C),Se=new tg,Be=new mg(C,Ie,Me,Se,Ce,Ee,it),_t=new N0(y),ft=new L0(y),T=new Vh(C),de=new b0(C,T),x=new U0(C,T,it,de),k=new k0(C,x,T,it),te=new B0(C,Ce,Be),re=new w0(Se),K=new eg(y,_t,ft,Ie,Ce,de,re),Q=new yg(y,Se),q=new ig,Oe=new lg(Ie),ye=new O0(y,_t,ft,Me,k,f,l),_e=new hg(y,k,Ce),Ue=new Eg(C,it,Ce,Me),fe=new T0(C,Ie,it),Ne=new D0(C,Ie,it),it.programs=K.programs,y.capabilities=Ce,y.extensions=Ie,y.properties=Se,y.renderLists=q,y.shadowMap=_e,y.state=Me,y.info=it}P();const ne=new Sg(y,C);this.xr=ne,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=Ie.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ie.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(I,J,!1))},this.getSize=function(M){return M.set(I,J)},this.setSize=function(M,U,V=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=M,J=U,t.width=Math.floor(M*H),t.height=Math.floor(U*H),V===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(I*H,J*H).floor()},this.setDrawingBufferSize=function(M,U,V){I=M,J=U,H=V,t.width=Math.floor(M*V),t.height=Math.floor(U*V),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(b)},this.getViewport=function(M){return M.copy(me)},this.setViewport=function(M,U,V,z){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,U,V,z),Me.viewport(b.copy(me).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(be)},this.setScissor=function(M,U,V,z){M.isVector4?be.set(M.x,M.y,M.z,M.w):be.set(M,U,V,z),Me.scissor(L.copy(be).multiplyScalar(H).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(M){Me.setScissorTest(We=M)},this.setOpaqueSort=function(M){j=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,V=!0){let z=0;if(M){let D=!1;if(R!==null){const ee=R.texture.format;D=ee===nc||ee===tc||ee===ec}if(D){const ee=R.texture.type,he=ee===kn||ee===Ni||ee===Ir||ee===Ur||ee===ja||ee===$a,ve=ye.getClearColor(),pe=ye.getClearAlpha(),we=ve.r,Re=ve.g,Te=ve.b;he?(g[0]=we,g[1]=Re,g[2]=Te,g[3]=pe,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=we,v[1]=Re,v[2]=Te,v[3]=pe,C.clearBufferiv(C.COLOR,0,v))}else z|=C.COLOR_BUFFER_BIT}U&&(z|=C.DEPTH_BUFFER_BIT),V&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",$,!1),ye.dispose(),q.dispose(),Oe.dispose(),Se.dispose(),_t.dispose(),ft.dispose(),k.dispose(),de.dispose(),Ue.dispose(),K.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",xn),ne.removeEventListener("sessionend",vc),oi.stop()};function oe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const M=it.autoReset,U=_e.enabled,V=_e.autoUpdate,z=_e.needsUpdate,D=_e.type;P(),it.autoReset=M,_e.enabled=U,_e.autoUpdate=V,_e.needsUpdate=z,_e.type=D}function $(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Z(M){const U=M.target;U.removeEventListener("dispose",Z),xe(U)}function xe(M){Le(M),Se.remove(M)}function Le(M){const U=Se.get(M).programs;U!==void 0&&(U.forEach(function(V){K.releaseProgram(V)}),M.isShaderMaterial&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,V,z,D,ee){U===null&&(U=ce);const he=D.isMesh&&D.matrixWorld.determinant()<0,ve=Cu(M,U,V,z,D);Me.setMaterial(z,he);let pe=V.index,we=1;if(z.wireframe===!0){if(pe=x.getWireframeAttribute(V),pe===void 0)return;we=2}const Re=V.drawRange,Te=V.attributes.position;let He=Re.start*we,Ze=(Re.start+Re.count)*we;ee!==null&&(He=Math.max(He,ee.start*we),Ze=Math.min(Ze,(ee.start+ee.count)*we)),pe!==null?(He=Math.max(He,0),Ze=Math.min(Ze,pe.count)):Te!=null&&(He=Math.max(He,0),Ze=Math.min(Ze,Te.count));const lt=Ze-He;if(lt<0||lt===1/0)return;de.setup(D,z,ve,V,pe);let tt,je=fe;if(pe!==null&&(tt=T.get(pe),je=Ne,je.setIndex(tt)),D.isMesh)z.wireframe===!0?(Me.setLineWidth(z.wireframeLinewidth*At()),je.setMode(C.LINES)):je.setMode(C.TRIANGLES);else if(D.isLine){let Ae=z.linewidth;Ae===void 0&&(Ae=1),Me.setLineWidth(Ae*At()),D.isLineSegments?je.setMode(C.LINES):D.isLineLoop?je.setMode(C.LINE_LOOP):je.setMode(C.LINE_STRIP)}else D.isPoints?je.setMode(C.POINTS):D.isSprite&&je.setMode(C.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))je.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Ae=D._multiDrawStarts,rt=D._multiDrawCounts,qe=D._multiDrawCount,Vt=pe?T.get(pe).bytesPerElement:1,Pi=Se.get(z).currentProgram.getUniforms();for(let Wt=0;Wt<qe;Wt++)Pi.setValue(C,"_gl_DrawID",Wt),je.render(Ae[Wt]/Vt,rt[Wt])}else if(D.isInstancedMesh)je.renderInstances(He,lt,D.count);else if(V.isInstancedBufferGeometry){const Ae=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,rt=Math.min(V.instanceCount,Ae);je.renderInstances(He,lt,rt)}else je.render(He,lt)};function et(M,U,V){M.transparent===!0&&M.side===Jt&&M.forceSinglePass===!1?(M.side=Lt,M.needsUpdate=!0,jr(M,U,V),M.side=si,M.needsUpdate=!0,jr(M,U,V),M.side=Jt):jr(M,U,V)}this.compile=function(M,U,V=null){V===null&&(V=M),p=Oe.get(V),p.init(U),E.push(p),V.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),M!==V&&M.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const z=new Set;return M.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const ee=D.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){const ve=ee[he];et(ve,V,D),z.add(ve)}else et(ee,V,D),z.add(ee)}),p=E.pop(),z},this.compileAsync=function(M,U,V=null){const z=this.compile(M,U,V);return new Promise(D=>{function ee(){if(z.forEach(function(he){Se.get(he).currentProgram.isReady()&&z.delete(he)}),z.size===0){D(M);return}setTimeout(ee,10)}Ie.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ye=null;function En(M){Ye&&Ye(M)}function xn(){oi.stop()}function vc(){oi.start()}const oi=new vu;oi.setAnimationLoop(En),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(M){Ye=M,ne.setAnimationLoop(M),M===null?oi.stop():oi.start()},ne.addEventListener("sessionstart",xn),ne.addEventListener("sessionend",vc),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,U,R),p=Oe.get(M,E.length),p.init(U),E.push(p),Y.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ze.setFromProjectionMatrix(Y,yn,U.reversedDepth),G=this.localClippingEnabled,Fe=re.init(this.clippingPlanes,G),m=q.get(M,O.length),m.init(),O.push(m),ne.enabled===!0&&ne.isPresenting===!0){const ee=y.xr.getDepthSensingMesh();ee!==null&&eo(ee,U,-1/0,y.sortObjects)}eo(M,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,ie),Pe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Pe&&ye.addToRenderList(m,M),this.info.render.frame++,Fe===!0&&re.beginShadows();const V=p.state.shadowsArray;_e.render(V,M,U),Fe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,D=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ee=U.cameras;if(D.length>0)for(let he=0,ve=ee.length;he<ve;he++){const pe=ee[he];Mc(z,D,M,pe)}Pe&&ye.render(M);for(let he=0,ve=ee.length;he<ve;he++){const pe=ee[he];xc(m,M,pe,pe.viewport)}}else D.length>0&&Mc(z,D,M,U),Pe&&ye.render(M),xc(m,M,U);R!==null&&N===0&&(Be.updateMultisampleRenderTarget(R),Be.updateRenderTargetMipmap(R)),M.isScene===!0&&M.onAfterRender(y,M,U),de.resetDefaultState(),S=-1,_=null,E.pop(),E.length>0?(p=E[E.length-1],Fe===!0&&re.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,O.pop(),O.length>0?m=O[O.length-1]:m=null};function eo(M,U,V,z){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ze.intersectsSprite(M)){z&&ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Y);const he=k.update(M),ve=M.material;ve.visible&&m.push(M,he,ve,V,ae.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ze.intersectsObject(M))){const he=k.update(M),ve=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ae.copy(M.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ae.copy(he.boundingSphere.center)),ae.applyMatrix4(M.matrixWorld).applyMatrix4(Y)),Array.isArray(ve)){const pe=he.groups;for(let we=0,Re=pe.length;we<Re;we++){const Te=pe[we],He=ve[Te.materialIndex];He&&He.visible&&m.push(M,he,He,V,ae.z,Te)}}else ve.visible&&m.push(M,he,ve,V,ae.z,null)}}const ee=M.children;for(let he=0,ve=ee.length;he<ve;he++)eo(ee[he],U,V,z)}function xc(M,U,V,z){const D=M.opaque,ee=M.transmissive,he=M.transparent;p.setupLightsView(V),Fe===!0&&re.setGlobalState(y.clippingPlanes,V),z&&Me.viewport(b.copy(z)),D.length>0&&Qr(D,U,V),ee.length>0&&Qr(ee,U,V),he.length>0&&Qr(he,U,V),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Mc(M,U,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new vn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?qr:kn,minFilter:In,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const ee=p.state.transmissionRenderTarget[z.id],he=z.viewport||b;ee.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);const ve=y.getRenderTarget(),pe=y.getActiveCubeFace(),we=y.getActiveMipmapLevel();y.setRenderTarget(ee),y.getClearColor(W),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Pe&&ye.render(V);const Re=y.toneMapping;y.toneMapping=ni;const Te=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),Fe===!0&&re.setGlobalState(y.clippingPlanes,z),Qr(M,V,z),Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ze=0,lt=U.length;Ze<lt;Ze++){const tt=U[Ze],je=tt.object,Ae=tt.geometry,rt=tt.material,qe=tt.group;if(rt.side===Jt&&je.layers.test(z.layers)){const Vt=rt.side;rt.side=Lt,rt.needsUpdate=!0,Sc(je,V,z,Ae,rt,qe),rt.side=Vt,rt.needsUpdate=!0,He=!0}}He===!0&&(Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee))}y.setRenderTarget(ve,pe,we),y.setClearColor(W,X),Te!==void 0&&(z.viewport=Te),y.toneMapping=Re}function Qr(M,U,V){const z=U.isScene===!0?U.overrideMaterial:null;for(let D=0,ee=M.length;D<ee;D++){const he=M[D],ve=he.object,pe=he.geometry,we=he.group;let Re=he.material;Re.allowOverride===!0&&z!==null&&(Re=z),ve.layers.test(V.layers)&&Sc(ve,U,V,pe,Re,we)}}function Sc(M,U,V,z,D,ee){M.onBeforeRender(y,U,V,z,D,ee),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(y,U,V,z,M,ee),D.transparent===!0&&D.side===Jt&&D.forceSinglePass===!1?(D.side=Lt,D.needsUpdate=!0,y.renderBufferDirect(V,U,z,D,M,ee),D.side=si,D.needsUpdate=!0,y.renderBufferDirect(V,U,z,D,M,ee),D.side=Jt):y.renderBufferDirect(V,U,z,D,M,ee),M.onAfterRender(y,U,V,z,D,ee)}function jr(M,U,V){U.isScene!==!0&&(U=ce);const z=Se.get(M),D=p.state.lights,ee=p.state.shadowsArray,he=D.state.version,ve=K.getParameters(M,D.state,ee,U,V),pe=K.getProgramCacheKey(ve);let we=z.programs;z.environment=M.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(M.isMeshStandardMaterial?ft:_t).get(M.envMap||z.environment),z.envMapRotation=z.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",Z),we=new Map,z.programs=we);let Re=we.get(pe);if(Re!==void 0){if(z.currentProgram===Re&&z.lightsStateVersion===he)return yc(M,ve),Re}else ve.uniforms=K.getUniforms(M),M.onBeforeCompile(ve,y),Re=K.acquireProgram(ve,pe),we.set(pe,Re),z.uniforms=ve.uniforms;const Te=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=re.uniform),yc(M,ve),z.needsLights=Pu(M),z.lightsStateVersion=he,z.needsLights&&(Te.ambientLightColor.value=D.state.ambient,Te.lightProbe.value=D.state.probe,Te.directionalLights.value=D.state.directional,Te.directionalLightShadows.value=D.state.directionalShadow,Te.spotLights.value=D.state.spot,Te.spotLightShadows.value=D.state.spotShadow,Te.rectAreaLights.value=D.state.rectArea,Te.ltc_1.value=D.state.rectAreaLTC1,Te.ltc_2.value=D.state.rectAreaLTC2,Te.pointLights.value=D.state.point,Te.pointLightShadows.value=D.state.pointShadow,Te.hemisphereLights.value=D.state.hemi,Te.directionalShadowMap.value=D.state.directionalShadowMap,Te.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Te.spotShadowMap.value=D.state.spotShadowMap,Te.spotLightMatrix.value=D.state.spotLightMatrix,Te.spotLightMap.value=D.state.spotLightMap,Te.pointShadowMap.value=D.state.pointShadowMap,Te.pointShadowMatrix.value=D.state.pointShadowMatrix),z.currentProgram=Re,z.uniformsList=null,Re}function _c(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Rs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function yc(M,U){const V=Se.get(M);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Cu(M,U,V,z,D){U.isScene!==!0&&(U=ce),Be.resetTextureUnits();const ee=U.fog,he=z.isMeshStandardMaterial?U.environment:null,ve=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ci,pe=(z.isMeshStandardMaterial?ft:_t).get(z.envMap||he),we=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Re=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Te=!!V.morphAttributes.position,He=!!V.morphAttributes.normal,Ze=!!V.morphAttributes.color;let lt=ni;z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(lt=y.toneMapping);const tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,je=tt!==void 0?tt.length:0,Ae=Se.get(z),rt=p.state.lights;if(Fe===!0&&(G===!0||M!==_)){const Rt=M===_&&z.id===S;re.setState(z,M,Rt)}let qe=!1;z.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==rt.state.version||Ae.outputColorSpace!==ve||D.isBatchedMesh&&Ae.batching===!1||!D.isBatchedMesh&&Ae.batching===!0||D.isBatchedMesh&&Ae.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Ae.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Ae.instancing===!1||!D.isInstancedMesh&&Ae.instancing===!0||D.isSkinnedMesh&&Ae.skinning===!1||!D.isSkinnedMesh&&Ae.skinning===!0||D.isInstancedMesh&&Ae.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ae.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ae.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ae.instancingMorph===!1&&D.morphTexture!==null||Ae.envMap!==pe||z.fog===!0&&Ae.fog!==ee||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==re.numPlanes||Ae.numIntersection!==re.numIntersection)||Ae.vertexAlphas!==we||Ae.vertexTangents!==Re||Ae.morphTargets!==Te||Ae.morphNormals!==He||Ae.morphColors!==Ze||Ae.toneMapping!==lt||Ae.morphTargetsCount!==je)&&(qe=!0):(qe=!0,Ae.__version=z.version);let Vt=Ae.currentProgram;qe===!0&&(Vt=jr(z,U,D));let Pi=!1,Wt=!1,hr=!1;const st=Vt.getUniforms(),$t=Ae.uniforms;if(Me.useProgram(Vt.program)&&(Pi=!0,Wt=!0,hr=!0),z.id!==S&&(S=z.id,Wt=!0),Pi||_!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),st.setValue(C,"projectionMatrix",M.projectionMatrix),st.setValue(C,"viewMatrix",M.matrixWorldInverse);const Dt=st.map.cameraPosition;Dt!==void 0&&Dt.setValue(C,le.setFromMatrixPosition(M.matrixWorld)),Ce.logarithmicDepthBuffer&&st.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&st.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,Wt=!0,hr=!0)}if(D.isSkinnedMesh){st.setOptional(C,D,"bindMatrix"),st.setOptional(C,D,"bindMatrixInverse");const Rt=D.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),st.setValue(C,"boneTexture",Rt.boneTexture,Be))}D.isBatchedMesh&&(st.setOptional(C,D,"batchingTexture"),st.setValue(C,"batchingTexture",D._matricesTexture,Be),st.setOptional(C,D,"batchingIdTexture"),st.setValue(C,"batchingIdTexture",D._indirectTexture,Be),st.setOptional(C,D,"batchingColorTexture"),D._colorsTexture!==null&&st.setValue(C,"batchingColorTexture",D._colorsTexture,Be));const en=V.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&te.update(D,V,Vt),(Wt||Ae.receiveShadow!==D.receiveShadow)&&(Ae.receiveShadow=D.receiveShadow,st.setValue(C,"receiveShadow",D.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&($t.envMap.value=pe,$t.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&($t.envMapIntensity.value=U.environmentIntensity),Wt&&(st.setValue(C,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&Ru($t,hr),ee&&z.fog===!0&&Q.refreshFogUniforms($t,ee),Q.refreshMaterialUniforms($t,z,H,J,p.state.transmissionRenderTarget[M.id]),Rs.upload(C,_c(Ae),$t,Be)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Rs.upload(C,_c(Ae),$t,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&st.setValue(C,"center",D.center),st.setValue(C,"modelViewMatrix",D.modelViewMatrix),st.setValue(C,"normalMatrix",D.normalMatrix),st.setValue(C,"modelMatrix",D.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Rt=z.uniformsGroups;for(let Dt=0,to=Rt.length;Dt<to;Dt++){const ai=Rt[Dt];Ue.update(ai,Vt),Ue.bind(ai,Vt)}}return Vt}function Ru(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Pu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(M,U,V){const z=Se.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Se.get(M.texture).__webglTexture=U,Se.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const V=Se.get(M);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const Lu=C.createFramebuffer();this.setRenderTarget=function(M,U=0,V=0){R=M,A=U,N=V;let z=!0,D=null,ee=!1,he=!1;if(M){const pe=Se.get(M);if(pe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(pe.__webglFramebuffer===void 0)Be.setupRenderTarget(M);else if(pe.__hasExternalTextures)Be.rebindTextures(M,Se.get(M.texture).__webglTexture,Se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Te=M.depthTexture;if(pe.__boundDepthTexture!==Te){if(Te!==null&&Se.has(Te)&&(M.width!==Te.image.width||M.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(M)}}const we=M.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(he=!0);const Re=Se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?D=Re[U][V]:D=Re[U],ee=!0):M.samples>0&&Be.useMultisampledRTT(M)===!1?D=Se.get(M).__webglMultisampledFramebuffer:Array.isArray(Re)?D=Re[V]:D=Re,b.copy(M.viewport),L.copy(M.scissor),B=M.scissorTest}else b.copy(me).multiplyScalar(H).floor(),L.copy(be).multiplyScalar(H).floor(),B=We;if(V!==0&&(D=Lu),Me.bindFramebuffer(C.FRAMEBUFFER,D)&&z&&Me.drawBuffers(M,D),Me.viewport(b),Me.scissor(L),Me.setScissorTest(B),ee){const pe=Se.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,V)}else if(he){const pe=U;for(let we=0;we<M.textures.length;we++){const Re=Se.get(M.textures[we]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+we,Re.__webglTexture,V,pe)}}else if(M!==null&&V!==0){const pe=Se.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pe.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(M,U,V,z,D,ee,he,ve=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe){Me.bindFramebuffer(C.FRAMEBUFFER,pe);try{const we=M.textures[ve],Re=we.format,Te=we.type;if(!Ce.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-z&&V>=0&&V<=M.height-D&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ve),C.readPixels(U,V,z,D,Ee.convert(Re),Ee.convert(Te),ee))}finally{const we=R!==null?Se.get(R).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,U,V,z,D,ee,he,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe)if(U>=0&&U<=M.width-z&&V>=0&&V<=M.height-D){Me.bindFramebuffer(C.FRAMEBUFFER,pe);const we=M.textures[ve],Re=we.format,Te=we.type;if(!Ce.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,He),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ve),C.readPixels(U,V,z,D,Ee.convert(Re),Ee.convert(Te),0);const Ze=R!==null?Se.get(R).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,Ze);const lt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await th(C,lt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,He),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(He),C.deleteSync(lt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,V=0){const z=Math.pow(2,-V),D=Math.floor(M.image.width*z),ee=Math.floor(M.image.height*z),he=U!==null?U.x:0,ve=U!==null?U.y:0;Be.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,he,ve,D,ee),Me.unbindTexture()};const Iu=C.createFramebuffer(),Uu=C.createFramebuffer();this.copyTextureToTexture=function(M,U,V=null,z=null,D=0,ee=null){ee===null&&(D!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=D,D=0):ee=0);let he,ve,pe,we,Re,Te,He,Ze,lt;const tt=M.isCompressedTexture?M.mipmaps[ee]:M.image;if(V!==null)he=V.max.x-V.min.x,ve=V.max.y-V.min.y,pe=V.isBox3?V.max.z-V.min.z:1,we=V.min.x,Re=V.min.y,Te=V.isBox3?V.min.z:0;else{const en=Math.pow(2,-D);he=Math.floor(tt.width*en),ve=Math.floor(tt.height*en),M.isDataArrayTexture?pe=tt.depth:M.isData3DTexture?pe=Math.floor(tt.depth*en):pe=1,we=0,Re=0,Te=0}z!==null?(He=z.x,Ze=z.y,lt=z.z):(He=0,Ze=0,lt=0);const je=Ee.convert(U.format),Ae=Ee.convert(U.type);let rt;U.isData3DTexture?(Be.setTexture3D(U,0),rt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),rt=C.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),rt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);const qe=C.getParameter(C.UNPACK_ROW_LENGTH),Vt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Pi=C.getParameter(C.UNPACK_SKIP_PIXELS),Wt=C.getParameter(C.UNPACK_SKIP_ROWS),hr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,tt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,we),C.pixelStorei(C.UNPACK_SKIP_ROWS,Re),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Te);const st=M.isDataArrayTexture||M.isData3DTexture,$t=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const en=Se.get(M),Rt=Se.get(U),Dt=Se.get(en.__renderTarget),to=Se.get(Rt.__renderTarget);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Dt.__webglFramebuffer),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,to.__webglFramebuffer);for(let ai=0;ai<pe;ai++)st&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Se.get(M).__webglTexture,D,Te+ai),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Se.get(U).__webglTexture,ee,lt+ai)),C.blitFramebuffer(we,Re,he,ve,He,Ze,he,ve,C.DEPTH_BUFFER_BIT,C.NEAREST);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(D!==0||M.isRenderTargetTexture||Se.has(M)){const en=Se.get(M),Rt=Se.get(U);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Iu),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Uu);for(let Dt=0;Dt<pe;Dt++)st?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,en.__webglTexture,D,Te+Dt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,en.__webglTexture,D),$t?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Rt.__webglTexture,ee,lt+Dt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rt.__webglTexture,ee),D!==0?C.blitFramebuffer(we,Re,he,ve,He,Ze,he,ve,C.COLOR_BUFFER_BIT,C.NEAREST):$t?C.copyTexSubImage3D(rt,ee,He,Ze,lt+Dt,we,Re,he,ve):C.copyTexSubImage2D(rt,ee,He,Ze,we,Re,he,ve);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $t?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(rt,ee,He,Ze,lt,he,ve,pe,je,Ae,tt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(rt,ee,He,Ze,lt,he,ve,pe,je,tt.data):C.texSubImage3D(rt,ee,He,Ze,lt,he,ve,pe,je,Ae,tt):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,He,Ze,he,ve,je,Ae,tt.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,He,Ze,tt.width,tt.height,je,tt.data):C.texSubImage2D(C.TEXTURE_2D,ee,He,Ze,he,ve,je,Ae,tt);C.pixelStorei(C.UNPACK_ROW_LENGTH,qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Vt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,hr),ee===0&&U.generateMipmaps&&C.generateMipmap(rt),Me.unbindTexture()},this.initRenderTarget=function(M){Se.get(M).__webglFramebuffer===void 0&&Be.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Be.setTextureCube(M,0):M.isData3DTexture?Be.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Be.setTexture2DArray(M,0):Be.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){A=0,N=0,R=null,Me.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const bg=`
const vec2 lee=vec2(.48,.8772685);
const vec2 acrossWind=vec2(lee.y,-lee.x);
float windTime(vec2 xz,float t){
  return t-.139*dot(xz-vec2(${64-18.5},-${30.5}),lee);
}
float snowTravel(float t){
  return 2.21*t+2.08*sin((t-3.15)*.50670849)+.19*sin(1.16*t);
}
float gust(float t){
  float phase=t+.41*sin(.81*t)+.63*sin(.293*t);
  float pulse=cos((phase-3.69)*.50670849);
  float wake=cos((phase-8.6)*.50670849);
  return smoothstep(.31,.99,pulse)*(.89+.11*sin(t*1.132-1.9))
        +smoothstep(.5,1.,wake)*(.33+.16*sin(t*.82));
}
`;function yu(n,e,t,i,r){const s=Math.sign(e);function o(u,d,h){return[e+s*u*r,t-d*r,i+h*r]}function a(u,d,h,f,g){const v=n.pos.length;n.quad(u,d,h,f,0,g);for(let m=v;m<n.pos.length;m+=3){const p=m/3*4;n.col[p]=128+Math.round((n.pos[m]-e)*320),n.col[p+1]=Math.round((t-n.pos[m+1])*420),n.col[p+2]=128+Math.round((-n.pos[m+2]-i)*850)}}const l=u=>o(u*.063-.083,u*.125+.036,u*.01),c=u=>o(u*.063+.046,u*.125,u*.01);for(let u=0;u<4;u++){const d=o(u*.063+.049,u*.125+.157,.049+u*.01),h=o(u*.063+.171,u*.125+.12,.049+u*.01);a(l(u),c(u),h,d,24),u<3&&a(d,h,c(u+1),l(u+1),25)}}function Eu(n,e){for(let t=e+3;t<n.col.length;t+=4)n.col[t]===7?n.col[t]=27:(n.col[t]===16||n.col[t]===17)&&(n.col[t]=28)}const Tg=45,Ou=90,Gr=640;function Al(n,e){for(const[t,i,r]of Wl){if(t>40!==e||n<t||n>i)continue;const s=(i-t)/r,o=t+Math.round((n-t)/s)*s,a=s/2-.224;return o+gn((n-o)*.68,-a,a)}return n}class Ag{canStand;constructor(e=Wu){this.canStand=e}records=[];revision=0;phase=.73;foot=-1;sequence=0;resetStride(){this.phase=.73,this.foot=-1,this.sequence=0}clear(){this.records.length=0,this.revision++,this.resetStride()}expire(e){let t=0;for(;t<this.records.length&&e-this.records[t].born>=Ou;)t++;t&&(this.records.splice(0,t),this.revision++)}travel(e,t,i,r,s){const o=i.x-e,a=i.s-t,l=Math.hypot(o,a);if(l<1e-7)return;const c=Math.sin(i.yaw),u=Math.cos(i.yaw),d=gn((o*c+a*u)/l,-1,1),h=gn((o*u-a*c)/l,-1,1),f=(.86+.1*Math.max(d,0)+.04*Math.max(-d,0))*(r?1.375:1),g=l/f;for(this.phase+=g;this.phase>=1;){this.phase--;const v=1-this.phase/g,m=this.foot,p=e+o*v,O=t+a*v,E=this.sequence++,y=m*(.065+.042*Math.abs(d)+.012*Math.sin(E*2.41));let w=p+u*y,A=O-c*y;i.side==="woods"&&(w>20?w=Al(w+18.5,!0)-18.5:A=Al(A,!1)),this.canStand(i.side,w,A)||(this.canStand(i.side,w,O)?A=O:this.canStand(i.side,p,A)?w=p:(w=p,A=O));const N=i.yaw+h*(.29+.59*d)+m*.069+.046*Math.sin(E*1.79);this.records.length===Gr&&this.records.shift(),this.records.push({x:w,s:A,yaw:N,foot:m,born:s,side:i.side}),this.foot=-m,this.revision++}}}const Hr=.24,Hs=.42;function wg(){const i=new Uint8Array(114688),r=new Float32Array(28672),{abs:s,min:o,max:a,sin:l,cos:c,hypot:u}=Math,d=(f,g,v,m,p)=>(f=s(f)-v+p,g=s(g)-m+p,u(a(f,0),a(g,0))+o(0,a(f,g))-p);for(let f=0;f<224;f++)for(let g=0;g<128;g++){const v=((g+.5)/128-.5)*Hr,m=((f+.5)/224-.5)*Hs,p=g+f*128,O=.55*l(256*v+74*m)*c(184*m-43*v)+.28*l(555*v-695*m)+.17*c(1194*v+853*m),E=v+.013*se(.064,.16,m)-.011*(1-se(-.02,.06,m)),y=d(E,m-.065,.071-.013*se(.04,-.03,m),.094,.052),w=d(v-.003,m+.106,.059,.052,.026),A=d(v-.015,m+.036,.038,.064,.028),N=o(y,w,A)+O*.0059,R=1-se(-.016,.012,N),S=1-se(-.012,.014,o(y,w)),_=(1-se(.001,.023,s(N-.011)))*(.77+.23*O),b=s(E),L=c((m-.39*b*(m<-.045?-1:1))*189),W=(se(-.16,.59,L)*(1-se(.03,.037,b))+se(.04,.045,b)*se(-.36,.31,l(163*m+1.9*b)))*S*(1-se(-.011,-.004,o(y,w)));r[p]=.0105*_-(.0112+.011*S+.0048*W+.0014*O)*R,i[4*p+3]=Math.round(255*R*(.118+.14*S+.119*W+.026*O))}for(let f=0;f<28672;f++){if(f<256||f>=28416){i.fill(128,4*f,4*f+3);continue}const g=v=>(r[f+v]-r[f-v])*128/(4*Hr);i[4*f]=Math.round(128+64*gn(g(2),-2,1.98)),i[4*f+1]=Math.round(128+64*gn(g(256),-2,1.98)),i[4*f+2]=Math.round(128+4e3*r[f])}const h=new Ga(i,128,224);return h.magFilter=on,h.minFilter=In,h.generateMipmaps=!0,h.needsUpdate=!0,h}const Bo=368,wl=368,Tr=2,Wa=92,za=92;function Ng(n){const e=new Float32Array(Bo*wl*2),t=new Float32Array(Gr*9*4),i=new Map,r=new Ga(e,Bo,wl,Zs,hn),s=new Ga(t,Gr,9,an,hn),o={trackGrid:{value:r},trackData:{value:s},trackBoot:{value:wg()},trackTime:{value:0},hasTracks:{value:!1}};let a=-1,l;function c(u,d){if(o.trackTime.value=u,a===n.revision&&l===d)return;a=n.revision,l=d,e.fill(0),i.clear();for(const[f,{x:g,s:v,yaw:m,side:p}]of n.records.entries()){if(p!==d&&(Math.abs(g+18.5-64)>1.95||Math.abs(v-30.5)>1.55))continue;const O=Math.abs(Math.sin(m)),E=Math.abs(Math.cos(m)),y=(E*Hr+O*Hs)*.5,w=(O*Hr+E*Hs)*.5,A=Math.floor((g+Wa-y)*Tr),N=Math.floor((g+Wa+y)*Tr),R=Math.floor((v+za-w)*Tr),S=Math.floor((v+za+w)*Tr);for(let _=R;_<=S;_++)for(let b=A;b<=N;b++){const L=b+Bo*_,B=i.get(L);B?B.push(f):i.set(L,[f])}}let h=0;for(const[f,g]of i){e[2*f]=h;for(const v of g){const{x:m,s:p,yaw:O,born:E,foot:y}=n.records[v],w=h++*4;t[w]=m,t[w+1]=p,t[w+2]=O,t[w+3]=y*(1+E)}e[2*f+1]=h}o.hasTracks.value=h>0,r.needsUpdate=s.needsUpdate=!0}return{uniforms:o,sync:c}}const Cg=`
uniform sampler2D trackGrid,trackData,trackBoot;
uniform float trackTime;
uniform bool hasTracks;
// xy = world slope in (x,s), z = displacement, w = ambient occlusion.
vec4 impression(vec3 pos,float level){
  vec4 result=vec4(0.);
  if(!hasTracks)return result;
  vec2 p=vec2(pos.x,-pos.z);
  ivec2 tile=ivec2(floor((p+vec2(${Wa}.,${za}.))*${Tr}.));
  if(any(lessThan(tile,ivec2(0)))||any(greaterThanEqual(tile,textureSize(trackGrid,0))))return result;
  ivec2 span=ivec2(texelFetch(trackGrid,tile,0).rg);
  for(int j=span.y-1;j>=span.x;j--){
    vec4 stepData=texelFetch(trackData,ivec2(j%${Gr},j/${Gr}),0);
    vec2 delta=p-stepData.xy;
    vec2 f=vec2(sin(stepData.z),cos(stepData.z)),r=vec2(f.y,-f.x)*sign(stepData.w);
    vec2 uv=.5+vec2(dot(delta,r),dot(delta,f))/vec2(${Hr},${Hs});
    if(any(greaterThan(abs(uv-.5),vec2(.5))))continue;
    float fill=smoothstep(${Tg}.,${Ou}.,trackTime+1.-abs(stepData.w));
    vec4 snow=textureLod(trackBoot,uv,min(3.6,level+fill*2.3));
    vec3 field=(snow.rgb*255.-128.)/vec3(64.,64.,4000.);
    float pressure=.94+.075*sin(dot(stepData.xy,vec2(7.2,3.5)));
    vec4 mark=vec4(r*field.x+f*field.y,field.z,snow.a)*(1.-fill)*pressure;
    // Repeated contacts compact the same snow without stacking dark decals.
    if(mark.w+abs(mark.z)*9.>result.w+abs(result.z)*9.)result=mark;
  }
  return result;
}
`,Rg=Cg+`
vec2 readSnow(vec3 pos,float d,inout vec3 n){
  if(n.y<.22||!hasTracks)return vec2(0.);
  vec4 field=impression(pos,log2(max(1.,d*.89)));
  if(field.w>0.){
    // Loose clumps catch first in the shallow parts of the impression.
    float powder=noise(pos.xz*47.)-.5;
    field.w*=1.+.29*powder;
  }
  // Project the local tread gradient onto the slope. Vertical snow
  // skirts should not repeat the sole stamped on top of the step.
  float support=smoothstep(.26,.75,n.y);
  vec3 grad=vec3(-field.x,0.,field.y);
  n=normalize(n+(grad-dot(grad,n)*n)*(.61*support));
  field.zw*=support;
  return field.zw;
}
vec3 pressedSnow(vec3 colour,vec2 mark){
  return colour*(1.-vec3(1.06,.97,.84)*mark.y)+vec3(.84,.91,1.)*max(0.,mark.x)*6.5;
}
`,Pg=.071,Lg=.071,uc=`
uniform float clearing;
uniform vec3 lightDir;
float eastward(vec3 d){return max(0.,dot(d,lightDir));}
// Direct illumination ends as the lower limb meets the ridgeline.
// The high atmosphere retains scattered light after the summit goes dark.
float solarDisc(){return smoothstep(-.021,.024,lightDir.y);}
float transmission(){
  float wisps=.55*sin(clock*.126+.52)+.29*sin(clock*.239)+.16*cos(clock*.471);
  return (.761+.223*clearing+.061*wisps)*solarDisc();
}
vec3 horizonLight(vec3 d){
  float sun=eastward(d),warm=sun*sun;
  vec3 day=mix(vec3(.801,.58,.685),vec3(.962,.431,.234),warm)
    +vec3(.168,.174,.071)*pow(sun,32.)*transmission();
  day=mix(day,vec3(.655,.803,.954),skyWeights.x*.82);
  float west=pow(sun,3.);
  day=mix(day,mix(vec3(.556,.531,.739),vec3(1.,.574,.236),west),skyWeights.y);
  vec3 evening=mix(vec3(.322,.367,.593),vec3(1.,.436,.248),west);
  vec3 night=mix(vec3(.204,.296,.487),vec3(.361,.307,.446),.14+.47*warm);
  return mix(day,mix(evening,night,skyWeights.w),skyWeights.z);
}
`,dc=`
vec2 highCloud(vec3 d){
  vec2 p=d.xz/(.172+max(d.y,0.));
  vec2 u=vec2(p.x*1.28+p.y*.26,p.y*.643-p.x*.153);
  vec2 wind=vec2(-.0043,.0017)*clock;
  float warp=fbm(u*2.6+wind);
  u+=.24*vec2(warp,fbm(2.1*u+wind+.49));
  float anvil=fbm(u*vec2(3.,1.32)+wind+warp*1.13);
  float fringe=fbm(u*vec2(11.,4.8)+wind*2.56+anvil*1.9);
  return vec2(.68*anvil+.32*fringe,fringe);
}
float cirrusBand(float h){
  return smoothstep(.011,.117,h)*(1.-smoothstep(.28,.69,h));
}
float cirrusOpacity(float f,float band){return smoothstep(.439,.638,f)*band;}
`,Ig=uc+dc+`
uniform sampler2D cloudView,slits;
uniform float cloudWeight;
uniform vec3 galacticPole;
// Galactic latitude comes from the dated pole. Fine diffuse structure
// is painted with directional noise. Resolved stars are a separate pass.
vec3 starCloud(vec3 d){
  float latitude=dot(d,galacticPole);
  float width=abs(latitude);
  if(width>.485)return vec3(0.);
  vec3 side=normalize(cross(galacticPole,vec3(0.,1.,0.)));
  vec2 p=vec2(atan(dot(d,side),d.y+.083),latitude);
  vec2 u=p*vec2(7.4,9.1);
  float field=fbm(u+vec2(1.2,3.4));
  vec2 shift=vec2(field,fbm(u*1.72+2.81))-.48;
  float lace=fbm(3.5*u+shift*3.7);
  float dust=fbm(u*13.+shift*7.);
  float cloud=.58*field+.3*lace+.12*dust;
  float lane=latitude+.177*shift.x+.086*(lace-.5);
  float band=exp(-16.*lane*lane);
  float narrow=exp(-65.*lane*lane);
  float cut=1.-.66*exp(-516.*lane*lane)*smoothstep(.39,.61,dust*.32+.68*lace);
  float knots=pow(max(0.,cloud-.175),1.77)*3.;
  vec3 core=mix(vec3(.148,.237,.354),vec3(.371,.267,.374),smoothstep(.32,.69,field));
  float filaments=fbm(38.*u+11.*shift);
  float dustRift=exp(-950.*pow(abs(lane+.042+.068*(dust-.5)),2.));
  float halo=exp(-31.*latitude*latitude)*(.28+.72*lace);
  core*=1.22+.75*(filaments-.38);
  return (core*narrow*knots*cut+vec3(.077,.122,.213)*band*cloud
    +vec3(.048,.054,.083)*halo)*(.99-.48*dustRift)
    *(1.-smoothstep(.32,.48,width))*smoothstep(.006,.25,d.y);
}
uniform vec2 cloudPixel;

vec3 summitSky(vec3 d){
  vec4 veil=texture2D(cloudView,gl_FragCoord.xy*cloudPixel);
  if(veil.a>.999)return veil.rgb;
  float h=max(0.,d.y),sun=eastward(d),r=length(d-lightDir),light=transmission();
  float lobe=pow(sun,8.);
  vec3 col=mix(vec3(.12,.287,.575),vec3(.658,.601,.775),exp(-3.79*h));
  col=mix(col,horizonLight(d),exp(-h*7.51));
  col+=vec3(.134,.097,.04)*exp(-4.5*r)*light;
  col=mix(col,mix(vec3(.078,.316,.642),horizonLight(d),exp(-4.6*h)),skyWeights.x*.74);
  col=mix(col,mix(vec3(.114,.108,.364),horizonLight(d),exp(-3.78*h)),skyWeights.y*.89);
  float duskWeight=skyWeights.y;
  float sunset=duskWeight*(1.-skyWeights.z);
  float west=pow(sun,4.);
  float east=max(0.,-dot(d,lightDir));
  float sinking=smoothstep(.427,.639,solarTime);
  // The pink counterglow climbs ahead of the cool shadow in the east.
  float shoulder=h-(.058+.187*sinking);
  float belt=exp(-68.*shoulder*shoulder)*east*east;
  col=mix(col,vec3(.997,.572,.576),belt*sunset*.77);
  col+=vec3(.209,.139,.035)*west*exp(-10.*h)*sunset;
  float cover=0.;
  if(h>.011&&h<.69){
    vec2 pattern=highCloud(d);
    float f=pattern.x;
    float band=cirrusBand(h);
    cover=cirrusOpacity(f,band);
    float edge=smoothstep(.413,.538,f)*(1.-smoothstep(.542,.672,f));
    vec3 cirrus=mix(vec3(.996,.644,.52),vec3(.328,.358,.595),smoothstep(.462,.668,f));
    cirrus+=vec3(.259,.141,.028)*lobe*light;
    cirrus=mix(cirrus,vec3(.824,.863,.944),skyWeights.x*.75);
    // Thin cloud catches the last grazing light longer than dense folds.
    float ember=(1.-smoothstep(.471,.696,f))*(.74+.46*pattern.y);
    vec3 cloudShade=mix(vec3(.269,.283,.528),vec3(.584,.308,.442),west);
    cloudShade+=mix(vec3(.566,.254,.059),vec3(.734,.419,.087),west)*ember;
    cirrus=mix(cirrus,cloudShade,duskWeight*.95);
    col=mix(col,cirrus,cover*.84);
    col+=vec3(.208,.107,.032)*lobe*edge*band*light;
    col+=vec3(.308,.121,.036)*edge*band*sunset*(.19+west)*(.43+pattern.y);
    col+=vec3(.12,.083,.05)*sun*sun*smoothstep(.42,.56,pattern.y)*exp(-8.*h)*band;
  }
  if(r<.97&&r>.006){
    vec3 side=normalize(cross(lightDir,vec3(0.,1.,0.)));
    vec2 a=vec2(dot(d,side),dot(d,cross(side,lightDir)));
    float angle=atan(a.y,a.x)/6.28318530718+.5;
    float path=texture2D(slits,vec2(angle,.5)).r;
    float shaft=(path-.44)*smoothstep(.014,.142,r)*(1.-smoothstep(.25,.97,r));
    col+=vec3(.26,.165,.085)*shaft*(1.-.66*cover)*light*smoothstep(.016,.094,h);
  }
  // Fade from a gold aureole to peach at the horizon, keeping the disk
  // distinct from the haze even after the high cloud has thinned.
  col+=vec3(.318,.22,.059)*exp(-9.7*r)*light;
  col+=vec3(.537,.422,.146)*exp(-26.*r)*light+vec3(.52,.48,.224)*exp(-69.*r);
  col+=vec3(.107,.069,.034)*exp(-abs(d.y-lightDir.y)*81.-r*5.3);
  col=mix(col,vec3(1.,.998,.928),1.-smoothstep(.0137,.0157,r));
  if(skyWeights.z>0.){
    float n=skyWeights.w;
    vec3 zenith=mix(vec3(.036,.066,.206),vec3(.011,.024,.076),n);
    vec3 after=mix(vec3(.162,.215,.435)+vec3(.218,.008,.011)*west,vec3(.038,.121,.255),n);
    vec3 dusk=mix(zenith,after,exp(-2.39*h));
    dusk=mix(dusk,horizonLight(d),exp(-9.62*h));
    dusk+=vec3(.111,.128,.108)*west*(1.-n)*exp(-4.1*h);
    dusk+=vec3(.23,.049,.045)*belt*(1.-n);
    dusk+=starCloud(d)*smoothstep(.0,.87,n);
    vec3 vapor=mix(vec3(.156,.18,.365)+vec3(.333,.091,.036)*west
       +vec3(.203,.074,.036)*(1.-cover)*(.44+west),
       vec3(.085,.139,.256)+vec3(.074,.072,.099)*exp(-7.7*h),n);
    dusk=mix(dusk,vapor,cover*(.86-.22*n));
    col=mix(col,dusk,skyWeights.z);
  }
  return col*(1.-veil.a)+veil.rgb;
}
`,Ri=bg+`
uniform float dawn, morning, mist, clock, solarTime;
uniform vec4 skyWeights;
uniform vec3 haze;
float hash(vec2 p) {
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
            mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 float f=0.;
 mat2 m=mat2(1.66,1.23,-1.23,1.66);
 f+=.5*noise(p); p=m*p;
 f+=.25*noise(p); p=m*p;
 f+=.125*noise(p); p=m*p;
 f+=.0625*noise(p); p=m*p;
 return f;
}
// The same local veil of windblown powder masks distant lamps and solids.
float veil(float x){
 float crossing=abs(smoothstep(9.,23.,cameraPosition.x)-smoothstep(9.,23.,x));
 float drift=smoothstep(.05,.86,crossing);
 // Hold the silhouettes behind the crest until their light can fade in.
 float crest=smoothstep(19.,23.,x)*(1.-smoothstep(12.4,20.6,cameraPosition.x));
 return max(drift,crest)*(1.-dawn)*(1.-smoothstep(.04,.4,mist));
}
vec3 woodlandHaze(vec3 direction){
  float wisps=fbm(direction.xy*vec2(4.,9.)+direction.z*vec2(.7,1.7)+clock*vec2(.058,.012));
  return haze+vec3(.17,.18,.21)*(wisps-.46)+.055*direction.y;
}
// Wind and diffused sunrise use one angular field across the distant sky,
// terrain, leaves and shared lintel. A turn moves the light across the frame.
vec3 windMist(vec3 dir){
 // Sample the same moving curtain from the trees, rocks and sky. A
 // world-space offset makes the snow slide past, even during a turn.
 vec3 at=cameraPosition-vec3(45.5,10.05,-30.5)+dir*3.4;
 float wind=gust(windTime(at.xz,clock));
 vec2 uv=vec2(dot(at.xz,lee)*.74,at.y*2.08+dot(at.xz,acrossWind)*.42);
 uv.x-=snowTravel(clock)*.74;
 uv.y+=1.22*noise(uv*.69+vec2(.19*clock,0.))-.5;
 float w=fbm(uv);
 float sun=max(0.,dot(dir,normalize(vec3(1.,.087,.071))))*smoothstep(.04,.52,dawn);
 float glow=pow(sun,9.)*smoothstep(.28,.84,dawn);
 vec3 light=mix(vec3(-.066,-.044,-.017),vec3(.111,.039,-.044),glow);
 light+=vec3(.071,.044,.007)*pow(sun,70.);
 // A little warm reflected light in the snow blowing under the lintel.
 light+=wind*vec3(.058,.034,.019)*smoothstep(.15,.79,w)*(1.-.42*glow);
 vec3 powder=light+vec3(.20,.184,.18)*(w-.5);
 return mix(powder,vec3(.092,.135,.214)*(w-.48)+vec3(.011,.022,.042)*wind,skyWeights.z);
}
// Soft, staggered rows of distant cedars, seen only through blowing snow.
// Whole numbers of trees around the circle keep the azimuth seam closed.
float cedarBank(float az,float h,float count,float seed){
 float coord=az*count+seed;
 float id=mod(floor(coord),count);
 float r=hash(vec2(id,seed));
 float top=.071+.143*r;
 float y=h/top;
 float x=abs(fract(coord)-.5+.1*(r-.5)+.041*y);
 float b=noise(vec2(id+seed,y*13.));
 float width=(1.-y)*(.31+.33*b)+.055*sin(41.*y+id);
 return (1.-smoothstep(width-.095,width+.11,x))*(1.-smoothstep(.87,1.07,y));
}
// All rays that leave the bank end in the same colour, including rays
// through gaps in branches. The far shrine must not paint its own haze
// over the wind field a second time.
vec3 bankLight(vec3 ray){
 // Keep the horizon legible from under the lintel. A distant blue
 // ridge catches the eastern light, with a darker treeline to the west.
 vec2 bearing=ray.xz*inversesqrt(max(.0001,dot(ray.xz,ray.xz)));
 float east=smoothstep(-.75,.85,bearing.x);
 float h=ray.y;
 float ridges=noise(bearing*8.3)*.102+noise(bearing*22.)*.04-.063;
 float sky=smoothstep(.018,.68,h);
 float rim=exp(-abs(h-.069)*5.8);
 float edge=smoothstep(-.32,-.052,h);
 // Broken crags interrupt the far ridge. Keep the light field broad
 // so fine lifting snow does not pick up vertical streaks from the skyline.
 float crag=.038*(noise(bearing*47.)-.5)+.019*(noise(bearing*136.)-.5);
 float farHill=.127*noise(bearing*5.86+9.)+.053*noise(bearing*21.72)-.046;
 float farRock=1.-smoothstep(-.012,.023,h-farHill-.46*crag);
 float rock=1.-smoothstep(-.007,.013,h-ridges-crag);
 rock=.61*rock+.39*farRock;
 float silhouette=rock;
 if(east<.999&&h>-.32&&h<.36){
   float az=atan(bearing.y,bearing.x)/6.2831853+.5;
   float tips=cedarBank(az,h-ridges+.018,124.,5.7);
   float nearRow=cedarBank(az,h-ridges+.09,79.,17.3);
   silhouette=mix(rock,.35*rock+.27*tips+.39*nearRow,1.-east);
 }
 float slope=silhouette*edge;
 float air=1.-min(1.,slope);
 vec3 light=mix(vec3(.072,.106,.183),vec3(.233,.131,.057),east);
 vec3 relief=light*air*rim-vec3(.15,.136,.111)*slope
             -vec3(.224,.165,.086)*sky+vec3(.061,.067,.082)*smoothstep(.13,.76,-h);
 float sun=length(ray-vec3(.994,.072,.071));
 relief+=vec3(.273,.157,.054)*air*exp(-6.9*sun);
 relief+=vec3(.062,.055,.059)*rock*east*smoothstep(-.09,.087,h+crag);
 relief=mix(relief,vec3(.072,.113,.182)*air*rim-vec3(.072,.087,.112)*slope
             -vec3(.124,.15,.202)*sky,skyWeights.z);
 return haze+(windMist(ray)*.79+relief)*mist;
}
vec3 distantMist(vec3 colour,vec3 ray){
 if(mist<=.015)return colour;
 return mix(colour,bankLight(ray),smoothstep(.035,.58,mist));
}
float airy(float d){
 float path=max(d-1.72,0.);
 float farPath=max(path-4.,0.);
 float taper=path*.244*inversesqrt(1.+.0048*farPath*farPath);
 float depth=d*mix(.025,.017,dawn)+mist*taper;
 return 1.-exp(-depth*depth);
}
// Air between the viewer and a non-shared object. The denser part of
// the bank hides the far side first. Keep a softer shoulder for the lamp.
float gateCover(float d){
 float range=smoothstep(1.7,11.,d);
 return smoothstep(.66-.46*range,.998-.414*range,mist);
}
`,Ug=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
 gl_Position=p.xyww;
}`,Dg=Ri+Ig+`
varying vec3 ray;

void main(){
 vec3 dir=normalize(ray);
 float grain=.0036*(hash(gl_FragCoord.xy)-.5);
 if(cloudWeight>=1.){
   vec3 night=summitSky(dir);
   // A short, tapering streak at infinity. The lake sees the same instant.
   float age=mod(clock+13.,19.);
   if(age<1.48 && dir.z<-.35){
     float id=floor((clock+13.)/19.);
     float t=min(age/.91,1.);
     vec2 head=vec2(-.79+.9*hash(vec2(id,7.)),.58+.36*hash(vec2(4.,id)));
     vec2 axis=normalize(vec2(1.,-.47-.53*hash(vec2(id,2.))));
     vec2 v=dir.xy/(-dir.z)-head-.41*t*axis;
     float tail=-dot(v,axis),side=abs(dot(v,vec2(axis.y,-axis.x)));
     float line=exp(-side*760.)*exp(-max(0.,tail)*14.)*smoothstep(-.002,0.,tail);
     float spark=exp(-length(v)*408.)*(1.-smoothstep(.69,.93,age));
     night+=vec3(.75,.865,1.)*(line+.88*spark)*smoothstep(0.,.18,age)*(1.-smoothstep(.71,1.48,age));
   }
   gl_FragColor=vec4(night+grain,1.);
   return;
 }
 vec3 d=vec3(dir.z,dir.y,-dir.x);float el=d.y;
 vec3 sun=normalize(vec3(.071,.071,-1.));
 float radius=length(d-sun);
 float horizon=exp(-abs(el)*4.8);
 vec3 night=mix(vec3(.043,.086,.188),vec3(.39,.545,.747),horizon);
 vec3 day=mix(vec3(.175,.414,.732),vec3(.655,.727,.87),exp(-max(el,0.)*2.25));
 day=mix(day,vec3(1.,.604,.386),horizon);
 day+=vec3(.35,.22,.12)*exp(-4.*radius);
 vec3 c=mix(night,day,dawn);
 float opening=dawn*smoothstep(14.,23.,cameraPosition.x)*(1.-morning)*(1.-mist)*(1.-skyWeights.z);
 float aureole=opening*exp(-5.63*radius)*(1.-.72*dawn);
 c+=vec3(.713,.313,.108)*aureole;
 if(el<.19){
   vec2 q=d.xz*vec2(32.,32.);
   for(int i=0;i<3;i++){
     float t=float(i);
     float y=.006-.033*t+(.105+.021*t)*(fbm(q*.41+16.7*t)-.42)+.022*sin(d.x*16.+t*1.7);
     vec3 col=mix(vec3(.11,.16,.255),mix(vec3(.786,.553,.526),vec3(.272,.296,.451),t*.43),dawn);
     col+=dawn*vec3(.32,.186,.09)*exp(-radius*3.);
     c=mix(c,col,smoothstep(0.,.003,y-el));
   }
 }
 c+=vec3(.164,.112,.083)*opening*exp(-10.*radius);
 float drift=fbm(d.xy*vec2(5.,12.)+d.z*vec2(1.,3.)+clock*vec2(-.075,.015));
 float bank=1.-smoothstep(-.02,.18,el+.09*(drift-.5));
 c=mix(c,vec3(.85,.707,.7)+.18*(drift-.5),bank*dawn*(1.-morning));
 // Thin, high cloud streaks stay above the dark silhouettes of the mountain ridge.
 if(opening>.001&&el>.028){
   vec2 p=vec2(d.x*5.8+clock*.013,el*47.+.82*d.x);
   float ribbon=smoothstep(.41,.72,fbm(p)+.084*drift);
   float high=opening*smoothstep(.028,.089,el)*(1.-smoothstep(.211,.416,el));
   c=mix(c,vec3(.978,.527,.376),ribbon*high*.465);
   c-=vec3(.075,.098,.055)*high*exp(-2.91*radius);
 }
 vec3 summit=vec3(0.);
 if(cloudWeight>0.){
   summit=summitSky(dir);
   c=mix(c,summit,cloudWeight);
 }
 float farVeil=veil(cameraPosition.x+normalize(ray).x*46.)*smoothstep(.16,.85,abs(normalize(ray).x));
 if(farVeil>.001)c=mix(c,woodlandHaze(normalize(ray)),farVeil);
 if(mist>.001||cloudWeight>0.){
   vec3 bank=bankLight(dir);
   c=mix(c,bank,smoothstep(0.,.59,mist));
   if(cloudWeight>0.)c=mix(c,mix(bank,summit,cloudWeight),skyWeights.z);
 }
 gl_FragColor=vec4(c+grain,1.);
}`,Fg=""+new URL("atlas0-BZrh32Ff.png",import.meta.url).href,Bg=""+new URL("atlas1-DcutcndX.png",import.meta.url).href,kg=""+new URL("atlas2-Bfzq3gDo.png",import.meta.url).href,Gg=[["飞马座",113881,0,[[677,113881,113963,1067,677],[113881,112158,109352]]],["仙王座",106032,0,[[109857,105199,106032,116727,112724,110991,109857],[106032,112724]]],["三角座",8796,0,[[8796,10064,10670,8796]]],["天兔座",25985,0,[[28910,28103,27288,25985,25606,24305,24845,24327],[24845,25985]]],["狮子座",50583,0,[[49669,49583,50583,50335,48455,47908,46146],[50583,54872,57632,54879,49669],[54872,54879]]],["巨蟹座",42806,0,[[43103,42806,42911,44066],[42911,40526]]]],Hg={猎户座:[["Bellatrix",26207,"Betelgeuse",29038,29426,28691],["Alnilam",26235,26241],["Bellatrix",22797],[22845,22509,22449,22549,22797,23123]],"大熊座 · 北斗":[[58001,57399,54539,50801,50372],[53910,48319,46733,41704],[48319,46853,44127,44471,45860]],白羊座:[[9884,13209]],金牛座:[[20205,18724]]};function Vg(n){const e=new Bh,t=[Fg,Bg,kg].map(h=>({url:h,uniform:{value:null}})),i=[[225,233,492],[250,245,478],[280,245,367],[249,238,478],[248,246,506],[255,244,505],[256,248,505],[248,256,504],[268,257,506],[251,245,481],[253,234,506],[269,235,393],[262,251,493],[250,249,499],[258,242,458],[253,237,496],[252,235,497],[258,245,489]],r={value:0},s=[],o=[],a=["Orion","Canis Major","Canis Minor","Gemini","Taurus","Auriga","Perseus","Cassiopeia","Andromeda","Aries","Ursa Major","Ursa Minor","Pegasus","Cepheus","Triangulum","Lepus","Leo","Cancer"];let l=-1;const c=new F;function u(h,f){h.getWorldDirection(c);let g=-1,v=.884;for(const[m,p]of s.entries()){const O=c.dot(p)+(m===l?.005:0);O>v&&(g=m,v=O)}l=g;for(const[m,p]of o.entries())p.value+=((m===l?1:0)-p.value)*(1-Math.exp(-f*6))}function d(h,f,g){for(const[v,,,m]of[...f,...Gg]){const p=m.concat(Hg[v]??[]),O=[...new Set(p.flat())].map(g),E=O.reduce((ae,ce)=>ae.add(ce),new F).normalize(),y={value:0};o.push(y);const w=E.clone().cross(new F(0,1,0)).normalize(),A=w.clone().cross(E),N=ae=>new Ge(ae.dot(w),-ae.dot(A)).divideScalar(ae.dot(E)),R=new Gh().setFromPoints(O.map(N)),S=R.getCenter(new Ge),_=R.getSize(new Ge),b=E.clone().addScaledVector(w,S.x).addScaledVector(A,-S.y).normalize();s.push(b);const L=Math.max(.49,Math.max(_.x,_.y)*1.44),B=Math.min(1,.73/L,(b.y-.065)*2.1/L),W=ae=>N(ae).sub(S).multiplyScalar(768/L).addScalar(384),X=document.createElement("canvas");X.width=X.height=768;const I=X.getContext("2d");I.fillStyle="black",I.fillRect(0,0,768,768),I.globalCompositeOperation="lighter",I.lineJoin=I.lineCap="round";const J=s.length-1,[H,j,ie]=i[J],me=new ot(J%3*512+H,Math.floor(J%6/3)*512+j,ie,B);I.save(),I.translate(384,384-19*B),I.scale(5.7*B,5.7*B),I.translate(-50,-50),I.lineWidth=.23,I.strokeStyle="#810000";for(let ae=0;ae<4;ae++){const ce=ae*Math.PI/2;I.beginPath(),I.arc(50,50,50,ce+.16,ce+1.31),I.stroke(),I.beginPath(),I.arc(50,50,47.8,ce+.49,ce+1.06),I.stroke(),I.save(),I.translate(50,50),I.rotate(ce),I.fillStyle="#ce0000",I.fill(new Path2D("M0 -54L1 -50 4 -49 1 -48 0 -44 -1 -48 -4 -49 -1 -50Z"));for(let Pe=0;Pe<9;Pe++)I.rotate(Math.PI/20),I.fillRect(-.11,-51.6,.22,Pe===4?2.75:.78);I.restore()}I.restore();const be=Math.min(7,1.38/L);I.lineWidth=be,I.strokeStyle="#00db00",I.shadowColor="#00a100",I.shadowBlur=7;for(const ae of p){I.beginPath();for(const ce of ae){const Pe=W(g(ce));I.lineTo(Pe.x,Pe.y)}I.stroke()}for(const ae of O){const{x:ce,y:Pe}=W(ae);I.fillStyle="#00ff00",I.beginPath(),I.arc(ce,Pe,be*1.65,0,2*Math.PI),I.fill(),I.lineWidth=be*.44,I.strokeStyle="#009d00",I.beginPath(),I.arc(ce,Pe,be*3.65,0,2*Math.PI),I.stroke()}I.shadowBlur=0;const We=22/L,ze=384+311*B;I.font="500 "+We+'px "Microsoft YaHei",sans-serif',I.textAlign="center",I.fillStyle="#0000ff",I.fillText(v,384,ze,636),I.font=Math.round(We*.61)+"px Georgia, serif",I.fillText(a[s.length-1].toUpperCase().split("").join(" "),384,ze+We*.91,680);const Fe=new pu(X),G=new Hn(L,L),Y=G.attributes.position;for(let ae=0;ae<Y.count;ae++){const ce=E.clone().addScaledVector(w,Y.getX(ae)+S.x).addScaledVector(A,Y.getY(ae)-S.y);Y.setXYZ(ae,ce.x,ce.y,ce.z)}const le=new bt(G,new xt({uniforms:{sheet:t[Math.floor(J/6)].uniform,frame:{value:me},art:{value:Fe},clock:n,began:r,highlight:y,aim:{value:b}},transparent:!0,depthWrite:!1,side:Jt,vertexShader:`varying vec2 st;varying float elevation;
          void main(){
            st=uv;elevation=position.y;
            vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
            gl_Position=clip.xyww;
          }`,fragmentShader:`uniform sampler2D art,sheet;uniform vec4 frame;uniform float clock,began,highlight;uniform vec3 aim;
          varying vec2 st;varying float elevation;
          void main(){
            vec3 plate=texture2D(art,st).rgb;
            float t=clock-began;
            float link=smoothstep(.0,.24,t-st.x*.67);
            float glow=smoothstep(.65,1.74,t+.21*st.y);
            float aimWeight=-(mat3(viewMatrix)*aim).z;
            vec2 local=(vec2(st.x,1.-st.y)*768.-vec2(384.,384.-19.*frame.w))/(565.*frame.w);
            vec2 uv=(frame.xy+local*frame.z)/vec2(1536.,1024.);
            float printValue=texture2D(sheet,vec2(uv.x,1.-uv.y)).r;
            float engraving=smoothstep(.035,.93,printValue)*step(max(abs(local.x),abs(local.y)),.5);
            float line=plate.g*link*(.50+.34*highlight);
            float ink=(engraving+.55*plate.r)*glow*(highlight+.055*smoothstep(.72,.91,aimWeight)*(1.-highlight));
            vec3 c=vec3(.55,.78,1.)*ink*.82+vec3(1.,.78,.39)*line+vec3(.87,.91,1.)*plate.b*glow*highlight;
            gl_FragColor=vec4(c*smoothstep(.0,.055,elevation),1.);
          }`,blending:Ds}));le.frustumCulled=!1,le.renderOrder=4,h.add(le)}}return{draw:d,centers:s,update:u,reveal(){for(const h of t)h.uniform.value??=e.load(h.url);r.value=n.value}}}const Wg=[.803961892,-.050942368,-.592494854],zg={jupiter:[105.472282,58.626861],saturn:[261.143228,7.136732]},qg={Sirius:[0,32349,6.752205972,-16.724966564],Capella:[2,24608,5.278202444,45.994900162],Rigel:[3,24436,5.242298911,-8.201644052],Procyon:[4,37279,7.65468587,5.217506477],Betelgeuse:[5,27989,5.919542295,7.407141586],Aldebaran:[6,21421,4.598708589,16.507930736],Pollux:[8,37826,7.754935056,28.025866492],Deneb:[9,102098,20.69053307,45.280349216],HIP33579:[11,33579,6.97709845,-28.972067429],Castor:[12,36850,7.57651677,31.887203726],Bellatrix:[13,25336,5.418846753,6.349605902],HIP25428:[14,25428,5.438210792,28.606189293],Alnilam:[15,26311,5.603559719,-1.20192767],Alnitak:[16,26727,5.679314926,-1.94255362],HIP62956:[17,62956,12.900568299,55.959755946],HIP15863:[18,15863,3.405396043,49.860991784],HIP54061:[19,54061,11.062015912,61.750777921],HIP34444:[20,34444,7.139855519,-26.393175903],HIP67301:[21,67301,13.79226429,49.313152403],HIP28360:[22,28360,5.99211055,44.947426632],HIP31681:[23,31681,6.628526974,16.398767747],Polaris:[24,11767,2.531410981,89.264024046],HIP30324:[25,30324,6.37832725,-17.955921401],HIP9884:[28,9884,2.119655305,23.461368166],HIP5447:[30,5447,1.162298206,35.619745871],HIP72607:[31,72607,14.845047946,74.155591184],Saiph:[32,27366,5.795941759,-9.669613684],HIP677:[33,677,.139865903,29.089252846],HIP14576:[34,14576,3.136149527,40.95563758],HIP9640:[35,9640,2.065012112,42.329357035],HIP4427:[37,4427,.945168298,60.716712357],HIP65378:[39,65378,13.398848774,54.925202729],HIP3179:[40,3179,.67516006,56.537098208],Mintaka:[41,25930,5.533445806,-.299087948],HIP746:[42,746,.153379386,59.148474428],HIP53910:[43,53910,11.030748154,56.382671153],HIP58001:[44,58001,11.8972558,53.694840757],HIP35904:[46,35904,7.40158192,-29.303055806],HIP8903:[52,8903,1.910717709,20.807247691],HIP28380:[53,28380,5.995376496,37.212052337],HIP6686:[55,6686,1.430504846,60.234924876],HIP23015:[56,23015,4.949896092,33.165955839],HIP18246:[64,18246,3.902202505,31.883568788],Alcyone:[66,17702,3.791420227,24.104825043],HIP30343:[67,30343,6.382702683,22.512798764],HIP36188:[69,36188,7.452487488,8.289036765],HIP18532:[71,18532,3.964237942,40.010040895],HIP14328:[72,14328,3.079942406,53.50640968],HIP26451:[76,26451,5.627414236,21.142418457],HIP75097:[79,75097,15.345455101,71.834143938],HIP17358:[81,17358,3.71543311,47.787247582],HIP33977:[83,33977,7.050408177,-23.833260029],HIP32246:[86,32246,6.73219884,25.131031303],HIP3092:[101,3092,.655526842,30.860423026],HIP29655:[104,29655,6.247928347,22.5067249],HIP59774:[105,59774,12.25717781,57.032673515],HIP14354:[106,14354,3.086349706,38.839502539],HIP32362:[110,32362,6.754767007,12.894209519],HIP8886:[111,8886,1.906618783,63.669965971],HIP20894:[116,20894,4.477759497,15.870692034],HIP35550:[132,35550,7.335373261,21.982263846],HIP20889:[137,20889,4.47699777,19.180164922],HIP37740:[142,37740,7.740781108,24.397586031],HIP35350:[144,35350,7.301526805,16.540108745],HIP33018:[148,33018,6.879814453,33.960909046],HIP20205:[158,20205,4.329946753,15.627469342],HIP20455:[182,20455,4.382301516,17.542305305],HIP13268:[183,13268,2.844959317,55.895396429],HIP36046:[188,36046,7.428712859,27.79746904],HIP4436:[210,4436,.945979177,38.49961144],HIP8832:[212,8832,1.892210599,19.293134883],HIP34088:[246,34088,7.068478053,20.570290053],HIP34045:[268,34045,7.062636594,-15.633367046],HIP82080:[294,82080,16.766227047,82.037295793],HIP77055:[331,77055,15.734344796,77.794474909],HIP85822:[359,85822,17.537003396,86.586850543],HIP3881:[451,3881,.830248515,41.078780385],HIP79822:[730,79822,16.291614668,75.757195516],HIP113963:[48,113963,23.079378545,15.204956023],HIP113881:[45,113881,23.063003666,28.083784786],HIP1067:[63,1067,.220600349,15.183536373],HIP112158:[73,112158,22.716711319,30.22105606],HIP109352:[1525,109352,22.153754419,33.171860418],HIP105199:[47,105199,21.309787072,62.585922296],HIP106032:[99,106032,21.477680264,70.560779173],HIP116727:[98,116727,23.655709973,77.633196312],HIP112724:[130,112724,22.827940979,66.199505345],HIP109857:[287,109857,22.250966515,57.043948815],HIP110991:[259,110991,22.48619817,58.415223689],HIP8796:[120,8796,1.884702668,29.577137951],HIP10064:[78,10064,2.159145607,34.987013844],HIP10670:[251,10670,2.288599086,33.846814674],HIP25606:[61,25606,5.470753405,-20.760062742],HIP24305:[103,24305,5.215550939,-16.205584721],HIP24845:[334,24845,5.326255766,-13.1768223],HIP24327:[368,24327,5.220515951,-12.941300552],HIP25985:[51,25985,5.545505657,-17.822277856],HIP27288:[140,27288,5.782587594,-14.821958539],HIP28103:[168,28103,5.940060988,-14.166694011],HIP28910:[530,28910,6.102581577,-14.93515877],HIP49669:[10,49669,10.139409012,11.96724253],HIP50583:[27,50583,10.333032383,19.840382716],HIP54872:[50,54872,11.235211821,20.52277317],HIP57632:[36,57632,11.817414262,14.571236655],HIP54879:[107,54879,11.237305468,15.428995655],HIP50335:[121,50335,10.27818143,23.417258175],HIP48455:[213,48455,9.879281901,26.006553583],HIP47908:[77,47908,9.764163704,23.774185749],HIP46146:[418,46146,9.410889265,26.181976224],HIP49583:[126,49583,10.122208023,16.762660165],HIP43103:[252,43103,8.778272614,28.759579965],HIP42806:[519,42806,8.721375564,21.468216976],HIP42911:[224,42911,8.744741318,18.152655797],HIP40526:[136,40526,8.275233129,9.185192954],HIP44066:[313,44066,8.974804432,11.857489556],HIP26207:[115,26207,5.585632496,9.93414454],HIP28691:[933,28691,6.057607026,19.690414176],HIP29038:[390,29038,6.12620347,14.768318735],HIP29426:[406,29426,6.198998209,14.20861861],HIP26235:[751,26235,5.589695814,-5.416049146],HIP26241:[59,26241,5.590552101,-5.909905487],HIP22549:[161,22549,4.853432245,5.605111453],HIP22797:[167,22797,4.90419369,2.440673664],HIP23123:[417,23123,4.975805233,1.713958616],HIP22449:[96,22449,4.830894233,6.961360086],HIP22509:[361,22509,4.843533575,8.89994755],HIP22845:[505,22845,4.914943643,10.149904077],HIP57399:[162,57399,11.767415657,47.779611294],HIP54539:[80,54539,11.16101983,44.49828887],HIP50801:[85,50801,10.372103168,41.499762758],HIP50372:[122,50372,10.284839947,42.914056444],HIP48319:[187,48319,9.849590887,59.037636893],HIP46733:[157,46733,9.525567528,63.062055367],HIP41704:[109,41704,8.504298526,60.717389434],HIP44127:[90,44127,8.98650971,48.040268678],HIP46853:[94,46853,9.546978203,51.673424242],HIP44471:[143,44471,9.060400488,47.156124182],HIP45860:[91,45860,9.350794747,34.392668952],HIP18724:[118,18724,4.011333973,12.490260309],HIP13209:[150,13209,2.83309853,27.259663321]},Xg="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LIDzkudkbohFFOePTfkZn+dO+Q+zDOeNzJpgrefO/n+/WeeZGQAcVeeRa8svHOdTqYEkgueKooK2vedPxFA4VueRG0YzFueR1nPRtOeil+MiOucztzwO7+eTlmnKD+cnzWCfluehzJs+B+edqSvLGOdUsNA7xOcqGotTIudkmRSspeePiuYVFOcln41vK+c3GltDgOeictXrDudcNQSFNOeQwARWWedxw3iiZeeWoV0zKeektRM/kedN+tIpfud3+XhCFudjqdWTCueVYxWm4uegAh4jbOeibdnIpefND37Xn+e2bGLPleeQRoE4feezE0V6nudjhE+gUOe5Gkzniec/Oj/bXOeGON7rTedJRDuQFedHH4xYUOe3FGqeZ+c319cVOeeQjUcxAueqUXREAeecHGpVWudBe/PBeuduME4TU+eG5BRjZedX27iJgOe+fR4daeefN6BPbeeZBAx9jOew+nT/MeePiDvuYOeX09L8eudiOKPBIedKwEqjb+e9uwy5YeenvIjPs+dkvuurSeeWnxMcS+dHXA+FUueXNQl8JOeZ/HErIueEAPu6FudkNUMiaucuErQjjedS2NhBxee1yFaRFOdHpWjPaeeiqljf2ueVN520NOdTIGGjbOcyamKtcee3IxYpT+dTRdzpFOfAfLHDl+excOdYZedm6m41seey2HMRmucj4K5lIeeTc4CcyOehtZOmz+dl8lLpX+dUKt8WpueGJcDmaeeOFlgJkedAcMQ6Oec2KOLkgOctZ2bRB+dXmOclKuc6s44MOefEyg1LSeem+7ukZed+xWo/yedTudUchueOSqadiucvGFW9i+fGv9BkGueEHSfYXOdgg3cZLuePEcixtue3nKK0JufKqIYrkudKCJ+qpOeiFKu4heeus0hnEedMNbNYNec6/w3F0OeNnWtcG+coBFmte+easnPxAecqKWJqgec4do5lQedQafW7POdOaoxikedChVx3FOde7TyPKudYcHE4YucnEefvR+fKZuY/gedbUNk6BOcwT78rXOeP9mlRl+ezHeo0EecylOFWCueimzzJJeegkeszQeeJbk+dH+e8X/C+kedVkHTHNefHigE2kOc+UNF70OdrtILxpeciKcONeedWah5MnueEZcXQrudei7MFteeeum2Sd+eOPTKboeczzuxeY+c74+exfOeFyVe0O+dIf+RDiucy4gsnGeeZdW18U+dk+undX+dE+Hf0POeQ5bBZQueZSU12YudyZBhUwedZU88Whucpn31hs+dSsza5JOeI9W8KVuchrjKwyueTrlVEwOcx8NMVJedFOzxcD+eR+nObKOdO5l1HseeZib9ajudAWyPNa+eOVfi6GOe5zcE8n+dzHIDxvOeuDTYukueLWr/6ROeEFmbhlOeEFgz2LOddLSJlR+dbkLomHeegssG4M+hQ9KqZbOiYLbO7TOiPLfcWVOi8BsEIuuiT4R8AseiSrv6uKuiJ4SsGiehefX2gNuhvOjPiD+hfmZUrJOiryo3pWuigHmoVgOgic2syFegoSAnbguiDHXsNSehVEpEUOuiM2uRgTeg0ChPlHuiutMeAB+hezgZPV+h1bu6CBuiO99gFEOhQ5ztGs+g8xNwgI+jF4NWlDug8KY2AWeilG/aESeg/CiSqtOgcBO70FujD1sCsFOiaL1da2uhJXVjUkehPneSlbeg0vw80B+hZJB+cTuiiU2GhfuhgUvK4R+hpNRoW5ei5y+Radejj1IheouhBEgoZp+iQ5bZ58OiX7Z+FaOi3RzMQYehYpNS7VehQBEMKKuiWB1/STOhVOIftveg9bDg7WeiV8tVI3OhApQx3QOiSLhRa4uhdlLpxD+hk4xOTv+hVv4KUIug/noYoUehZDtNOe+gyANVMfOhVdtnnn+hFIM5nbOhoVMwPH+hlmTrMZOhqkOLyeegtlOoOXehIV03KXuhoNes8fOg5xtZnAOhcs1CmJ+idEMx9wOhowf6Vo+gyQN2WlOiWTyYonui9Wz+YVei7G8blY+iTYPU2e+hOe1KDoOhToTtaM+hnrFG8AOhpYLaES+hcyoAaDuiR+klucOi2VJrl6+g1mzVhi+h0LmcUGujI6U9LeOhqNk4tnehOYGkIGugoMbDNjOhhCho5GuiP0dYHYeilavNM2+iXSqmubOjB5C82CehbyhpG4+gvS+s6JehP+hEr2OipBUhDn+h6xdIEougs2eSFOehD3/k9POjKg9OwcugtX4tim+gqDFUaTuiPWfjjHeiDa/6EUuiJpnMdkehji27yJehYWgRCMOhsTeYLVOipWXPP0+izS5aZXuibMfKpIuiQXvl9vug7JGA4DOiSMlEnMehPtvDMjOiXEuipc+hk426MlOivQ4ZRX+gka2zjreiFrNE5Xuiqt93EFOjVG2f/EeiVsVHAa+gvQU01d+gpEYAvEOiQOFqNteiZyPLALuh+XoMATuifAscZoOisqPSNYuiFjQu2Lehdpc4/o+heplIfZugumIWKmuiUu9Tfxug7WNYdhegxvjA84Oh+eOAAFOiG2CVwq+g64F4wZ+iK/BOceuhLSNgRk+gupc1ekOjFMURIxehMplkeXuhgVU6bYuiYS4S7fegnrUNSkeiW0fD6pOiGUua9F+gqklEEMegztGc4ROjCw22FAegmZu3HGugthySxU+g/dJ4bh+iNBTMZDuieuEhePehf2tgFLug/TW5KUeghwXSnfeg2DWn/C+h+tukScugwnycHMuhloGu4SujBu7AHdegyvZ6tMui3ejUNOehG5MYLfOhWdZ2WUehhg7oqJeiisYeBgugui2qrE+iWW5g9SOipXxhNP+hT8NU0J+jIW04gjuhL5QNSXOhhI4WpHugx3OUzKOgnlb+Mk+idC2kIE+hGtiirr+i4f5OKNOhHHmRvt+gxS8DlFejCDso/aei8hd04wOgzuZsHBei2nOCXjuhnGeC9oejKYMx/pehC6u8tVuiP1zaT5OhHTKyIGehZD10BSOhinG68nOgseUqtmOhWlfSbOug/qCTYrOhAJHGed+io8KtxmOiRNd8Ycug1ivXGROiaQc6FUehCAnAWKuiqngY8NOhV7Hftaeiw2sxbwehRXAYYUeiKmuKkR+hDW9CAueg1xa73VOhZk2Q1ROhMhXDPEOgzd08/EOjCKkAAiOi00Y0DCuhmNjE0hOg1c1ipMOhhz41rleiVyKt6vOg1BbbkC+h87XLvg+jApcmGUOg/5/fOnuiSB5VElug5pbaU4+i9mnfGbegpSqHnZeiVkneFz+jMiXhWyOg7jFOaM+hMed9US+iXF0krfugnahn9keiL4QfWCOiqqy4ZxuitzSRBUehkOHyvdehV7ntkfOgocVrkeuhrxnRITOipLZjUhuiXRRalLeiMsvj+ROi2Uvrk5ehBGnV/RegxrJzPG+idzObDwuii/1TIG+hTbxnzh+iL2apIb+iH7h7TteiaU+n0dehrnJV7deiEUF/4ZeiY83eMIOhcdGdl0OguqsL+LOhMYGAI2+i2J8OWXehdOc1pLOgoWmWpAeg+02GrPOjsm6YMiOiWBeeVBOgmteNaJOiNdeRANOg8zs3tgOg1ymYZROixfHOE7OhMmmkTV+g08vfJYug6DlwMqOhMP0KttuiUtO1yPuhKtBKoheiPfHYqauhixWczgOg0LVe+G+hU9ggrCeg2us9JMehYbS8gn+hkTpF6hujIimZ2eOgppFiInug6jNFhquhtJxoMduhPg7I4wuhxFczRauhkfEsqo+g4sQcFWehSlwhcDei59yBNFugtkh1ZIejGU25bB+im0sxmLeiRJKYWTuiP5PjLIeiPbHDDPegvnxt+NOiBLB3HI+iUg5MeVuifPOAsv+g40uXKueiubnIutuhD39ireui27ySgV+i5tdjfueidqGRenuh8l2sreuhHe1uNVehv40CIBOg78cqhyOhXzQASC+hggOdaBOhU6k5AeuiEdJa2VehZYh6rK+iOnumoZOiUDk7N0OhXQeU5ZeiatvZIreiQRWydjeizOGa2luhflgD0o+hWm0eTEeidIdFBQOg73f3ND+hgpxj8OeijNPVOhehQgWZbWOhYOEkheOinRViMTeiopkuie+h+0FZ/t+ifYfoxgeikmkbpreibA3NoC+guhNKh3ujLeET0OuivymUVkegvNwAzjeg1N/ABVehD6coRo+jO5e0BT+hKX9ms8+hb/7fQaOhBPTw3DehXNeuBB+gnD/pKaOg662GWuegnlEsLTeg9k454BuiJRP6nJ+jF5l6fyehPWu2DMOhaVmlprOgluOYokejXDc4nnuiKokUxWeiL2FUdKOhpGd5/CegwK7LkG+iHs2X2TegtbUJjueiEvw7JDOiP1fiGOOiMCiOBZuiJfOKPqOh09FKDOOiW019tFOjzVrKHl+jO0k7JAuiNm/FbEOjGDBDI7ugwR5d2h+jBNuSsOuiawxORJuh74Xl/fOi9rdTAH+ijhwLSrehipjvfe+iIQn/1cOiRcWbkdegmOO+ivOg7YD2WQ+ipWIlxyOhh0MWByOhe4dJtQ+iWAQrseOhi+GVtAOhfBHpoNuiHZlsuOeiPHXE/CuiIZEkhb+ibji/CV+iTmKo3bOhS1pJPouiffeC0DOiSpnIRpegynWs7x+g1873AP+iezvqiTOimC8kV2uiTm9KnMuie6Wq3T+ikQ4QnGuhYEgXWTOjGh/Uzduik9pIZZ+iTKxKVT+hkriqSFeiSo+IbuOgw1alNw+hiV7VSaehK7luvwOiT4GmDluiMUqWaJuiTouQyP+hYixDqc+iatV4yMugujOLYnOia/+XBhuguXxTzUuhj7ljwqOjBT2LyjOhdKpWsQuhvZDMUyOgsh+DxSOivxyEuw+he/mMTTOhn1J8fgehGxmVomeg98DNtKOiYjajAAei45NS1B+go3EHojeiPhB12DOjK8oi25Oh6tdsC+uhCpOaJ5+hrqU3IiehWPuRqL+i2xu+NmOg9PsWwyOiDAAVAZuh8IiLxhegtDgurMug7ShxTUuiyCk73cOjBi8k0veho5dOTD+jE8qO2n+g9LHAaQOgzJ2Z0EuiDwt5MSuhu47I+qeiUZS8v1+ik7228BujCfxA/nOh9C97XU+mjlt07e+k5noDPjOljvEs6g+lMHVjro+kkDDRnzulvMKXoHOlIeFLOjelXiW16D+lBbklOgOmgKlGmFems7iwjZ+lYCdibAOkrSh4EsOlMn2lpROke4r365ekxivRymOmJQfp3nOmxe3+fquk5DjY3mOmQQ+j8f+mh6dyygelTJZvJt+miqBYKM+nCrgo1UumgNdq3C+mE/oZUcelXbGdfFOljC0OfW+lXycwbjOlBnfZJYOmtty7XIelGOLOPA+leRqEeGemYlF2RV+lIj4U7UemR+nMADOmbbjeENOljxw6UK+li0O08HOk22e2OxOl9d2x8g+mOA15cfOlHCPg8iullE8vrvOnTCv+3VelWRiWrXuldvOKmcOmDRXkF2elFKmxsOOkf87UzSumZ3TdXnenKley/+ek63pD3FOmN8uYGU+lN6CkixOlikm6ShumUqaV1Wuk0K3eFjum2lU1MqemaDckce+mNc1KxWumcoavEKOmUNnbggOkmCdaaw+mkb5hgK+lXItkQIunDrVVJzunf6rV2Wel9SecGOulFvxTZf+lGcXVUF+lCAsASj+mS8pphuOleFO+CVelRrnN1SOm3DgS3quk5FX23D+lCQQEigek4QE8WjOnEUHI1FOkqFQqaE+mUu25rAOkuuPE2E+mRvizsoOkf3gKBXOlWU60MbemUtDtmcOmVU+94c+kx6xIcnumtzSKUEOlaO4/FPOk2Gf3pBumUp+cfGOkwqhs51Okqtx0b1ulENFO1WumTzqieYemsBmcKYuklkqecl+lYLSZjF+lVL0SPXOnHknjVOekuhGHgEOktVr/WiOlMTgOWS+l6lwrKt+mxFYGPw+lkxP9+xuljvfUvW+lF+iZMTOm0F79kFula6lLaSek/+4quhOkut1g7dOk9j712IOmaedpRgOnIi+mAfulEymg4xenC2WkSgOmcM9MJlemzbCp9AumC5OXAXOnKTjxcLunA6wPUY+lFCR15AumcSX3aceknxe41h+kwhv35dOm91AqiWOlYQePFZOlE7RXO8elcfesBTek+OnXEJunR69YfDOmtXGcEH+kh+6CvMuldoGvVQOm3jX0VOOl+M9eQbekqUFH+X+mqZNMEBulUcwt8O+mZ4XfzYek6rNf/Zuk3kf9edemLX0mIQulPDb0+julUIF9Knum8/R0HvukwEuiKiumipQxrcOmcrUeyOOmOXW0BtulJmBirTelGF2y9gukos8u6k+k+0AdcgemSWVHISumGUulvE+lPxHw2sOltvv8VRuk+xcXVA+mtRk5nVOlaI0rCjOm40aw+nOljQbrmI+m1EURqC+lwMexcmOmhZXbFWumCXPEKbumTTFJhqek5g1ZSsek4Wh29x+llCmiGy+ktFUZBQ+nB812bjem08XSyQukxOx4BCum932OMPOmdzM31HOm8QUMZg+mUqN3B/elaUlBHqOm1q7SnZumsiVqDZelPsFckG+k6xrPftumhq0ZhCulBzkOYMumJ0a9JAulVFUkVTOkqHG3ozOmt2e7NMOlIbOI5MunOQT9XBOmbOc3ex+lSk1XnBumUDLcnB+mOaEXDGemQ4ef3BulJan+rBemee+psO+lJyfs87ek9U7XQSOmtJxYq5emOl5cdd+ld2YNFZemlc5wMtem0t/uyG+mr/UH8MelcJrlkVekqpvNZZulTNgfXLumPLfxYHOlY7teuf+ktWzNeIemCuYKBIulCor4Swum9doaSyumgVTqbEelaq+xzpuk+buXaB+kmCUnGq+k3dXnjG+lEVCqZOOmH0TqyMOla5a+oPOlUSFd5YOmGuzlF5emk4mUpBukqYwzWGulIm9wpxemWhDNWLOmHyx7yR+lVHgnNY+lj0Ui4HunItfVHpOmIinLbJumQhnVlWelUKW1OWOko0J+8RumbC4H3cOnIPsbyfelpibLOsump6J+1bemMwuuzR+lBBeiXJekttgwUTumMSz0xWOmQY/a3XukvJFXWZ+nCdqnQA+lURR5zRulYKVKKVel5mpHfb+nI9PLRDemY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xsZrAOtLDpy2o+uX9uJeOus/oovpR+tibOObV+uqncPaGuteYHRqGOsigFISTeu6f+FujOtGWlbJAeugz3yBEetYFnWbSes4gdNaNeuKaqUof+tN5l/Zauu8Xl6nAeuQsGgMleu+dupRXesuZsGZSOuox1FvXOtg6w6sQ+uCpXBntuuxaip5AOuTF+0bDetkbni6dOuB1JcMjuvGX/xooesyWS8lZuuq9vS/5+vXg8K0AutbbudQU+uqTqy5v+tXd1KZlesngt2qi+u/1SKi9etBGenOB+stCCbTHOuS3pG7Puuh4r/MwOvid1qdA+ulX9nipeuXqpaWO+tCLdpQjutr1NviJOuiTGy0EOsqevFWG+vDmO+7XeuVKtTEKusujF/7cOtfEr0tE+udJ0h0bus0/Ew1LeuUjTdKzuuOwpHvQOuIc6uLAetqXdwueOuVfVKliOuJL25FBevSYEq2beusNGNBMOtQ2ODGg+siGAXjk+tUgw+ySOty+fX3F+uUi2BNYuuvjK7sLutESdrJNetnYYsnvOt20NUzR+utSFpGx+uPmpgVFuu8KNNlGutPSAHLJes5sBFEruvFkOwDa+uoUluedeskMSIpmeto8KtiqevRRkf5POuuPr4XM+tYfCLOuuubxHUoDuuaiCCCSOunSCp7COuG1G4+Westsu/gSeuPTFYeDetLWxiYdetND35BSOs0lc3FdetUN2aWAOtaGertMutjKIZiBuutF0N0YOs3GK+om+t17swfGOvLFW7JNetK5Ba+Juuyg4V+OuuXwpMMwuthBtyPLetZcUfQcuu5ZtyUBesq65sL7OsyCrcMquudon1LY+uSVWK4F+skVHtdGOtem2elQesteHPaquuTVLK9NutZM10hL+s5XXx5tetCEmJ2h+tw2ys/K+tOA8thd+tjwOWOIOs7QK9eMOue3dD7Vetox5n4MetD/qUZQuuy4ivvwetAXeJSeutTbG5SEuul2+IEDeskBKK6GOuQuXbWCOuTmUeSNetisRO3FuuJbd5uIuueGjEyG+tOjLV0yus7anSBV+ukPOrEVetIHR3xKutCWJBPAOvLC+iWOutH6GoAdeuUA7cGH+uI52osNeumvTsLUOuImExdM+tt92iDautzIEwquutOSLIIWOu8fEhHlutTR13MyOtP44MZyOvMVWh2I+tGyAXZEeudWMD/sutYQY11jOuM2GUdWetZsHYun+uNOdgcfuufGOBFk+uP8sSoYutsElylC+uNgfxjP+ubt9iiv+sx5l9mwuspzmsCmuuMdDsuS+uQ9GHOA+ubhm/nBesxnu+UT+svEn/jXetEnXDiL+srIyWQwOuSv4EkVOtT2fD0OOsooDWgBOuyisY1D+tGE2WCEOs3HX9BT+uvbhR7tOs0skalBOtlA/rzJOs373FjpesxhuWXPutev1FWAes6WccNYOu+nzEvheuzuFCaDetfFU5c0+tWwOt1GOuVKrPpHeubddmlAetnkeWiROuu9GlxveuYpt+9TuvFAo3vVetKvmCINeuQF3/QautmkLAdbevTNEnRIutS4Df0S+u7j2TTaOskslRfd+tUADJ1o+tMV4GNC+uLG2Rlses0PA7Cs+uH/uhpneuCpGAyYOu0twaHfetl/0luQOuYbXPjFes+vX/wr+tb0j7yi+yoWtbeo+yE42eB5uxqeEuHi+yXqwv2UeyVi9HzIuybuc/4n+y7SaPaSexNAZwwJezFPalgpex5Wi6SP+xZFlvCpeyrU+XbBeyGBFJOY+xYcV7aVuwxGJWYgeyhE2M4BexLYr9e5OzBcuAiS+wl0AMhbOxc/v3KX+w4qNL3QOxHEn2ZAuw7tv0yQuyXhDNdUOxb4lNQKOyq/fmac+w8j/es6OwvQtxAXOw9iduDVewqEn7ohuxLYyUIkuxRFaP0duxcZWHGHeyHeFi3fOwmjMq9qOyTF67/C+xfMFkJ5OxspJp3p+w1gUofAuxXTegoUexm3euQmuw3ZHnlbOyikjmpQOyhvzvk1Owz3A0Qc+y2CmyoI+yTGGmqOOy0y1hhHOyNH8DRCuyInBC8UOxRy5mbhOyULfuw4exUtzWdhOxmhVK5ruxHN3sUuuw+xwBnjOyUBiF/1OyDIGuyFewqVbIVK+yszBingeyO/IQ1gew2NFUZv+xYRCiiD+xK850L9OxN1BotsuyIp3Y6PuyMUG1VHOxYdtr0FezCMaUFo+xJoA2ff+zCJ8kUKexOK+XudexJbAgDM+zBHNkBWey4+eopAOyIPmHgbOyQhE2NYOyLUtlMjOxVyPgeBezBons+pezH/C41jeyN0sN5qOw+gHFIuOyVhg2rqeybZNtVEeyNrNdqmuxl18+qH+y/lB2GMeyQFJEES+yLzRb2fuyoNV8cRuxM7veFU+wynWB6bewv4GZPD+wlMDz7G+xGJSpSYuyV3sHDW+xRYoUvn+y5tX/mhexibobrR+yVY/NiP+w8VYSPhOws2wwYdOxL33fDDuzHgPvNN+yFNVePU+xn9Q67EOyV5t94I+wqJ+h52exFCLKrHuzCbtXAf+yiqQ/ZcuxcMMFR0+wzFS4yf+xWUih6E+wxeNT4Juw260EZz+zI5XcDI+xAbE37Suw33xOhFOxZdwQ5kOxig2yJb+xVojbhFOyCs+9LoOxeSayfWexrvukyVexOjGPTd+yt1XpcoOwqsSOj8+w35h6x1Ow8XOkPNOw2rO29EezD3I8LjuyHs2iuFOwjG+JsRuxI/9+a2+xGNyAqpuyfnL1yR+xi6rEeJ+xlNVFHsewkQgORCexDoORwjuxJmOBzR+y4z/CXVOw8u+Y6GOwqcdF1iOxPun7SfexRsERseexJ40mFOuw0YUAFL+yLMQKZPuzBXSEyPuyJds09HuyZaQ3DheyWp77xL+xLT6bbNOym+djkN+yW/xB/a+yP4d93MexcHHsoSOyhqFHNlezCBUroheye+lqkVexfjjYfNuyWuGLZnOw6UmpQBuxIwHvDyeyQcjfpGezHPXx+IOxnHk3GDeyguonoOexGF1XeP+yRN4RKLOyhbVIqpexvLTnSQuxV0E8Bzew2Y3R2NuxXRihYaexT6iQZRey8ZlGzvuxVtI6jXOyoYlRkHOyK4ywZcuyzSSsDc+xKudoBTeyOZFO8HuxhFLePXOxOrAb2l+x4nuK+euzWfA59D+y2Wwq3VOyfOukcWOyXa8613+xOWb+bjOxyILeMiuxLR9+cM+w+XmAJluwoAq19rewrpmWXjOww5H5wbuxzc9RdXexOnf4OUewl8lJ8B+w6l1hDaOx0qJqODOxiPfocWeyVsQ1FsOxDDU/kEeyzDtFpuOzJ99MDsOw7I3jpPey3q3/6JOyYRG/iPeyKxnIZlOzUzNqfj+wwqODSauxIBowYIOxBO7IXaOxpxZ9dGexOiPuqIuyIXwrfMexN8Of2juw3BYFFpuyZyeBEc+ymeew6kOw+pulESuyGMYBID+xLJK/dz+w8TYDRieyZ+qjQE+zJrpyN2+w+lzZnIuyZrr8vGuzGBRMrieycX6NrmOwzI74TLexCnCB0Wuw8s8Jemew/Mq5TTuxAxMPdTuyJs18bluyQI9GTROw3eIRl4ux7uVyVNew803KgkexBNfgTGuxaOJhcnexVbOC/EuxdXiRJkOxqgBwMT+xbTSwsnuxM7XXVC+yasEJoG+xPk+JSdew6Ig2VMuxfRfAyMew+r+sxQOw3qlrUN+yMwkSiduypM96PE+xHbzR0E+yL3ikrMOy07QqMX+xbntIkWOxcALLaauyxvmvsReywp9uvBOwzpmjUvey7z2VmTew1ePTXXuxGAFX5Key+XOTUQ+wpnWPBduzhHWfmY+wlY/IRDuyLQMDaYezCYjmZg+ypkFaJn+y463HRDOzK72T3KuyiclVNJexUMRxwd+yyGejcP+xDJ05gQey33q/yLuxjTMtNK+xbR9wYCOycTPK1a+wui8QuNeyvD7zpKuyNGf1en+yYxlFhpuyYl2TgMOyq+WtbBOwlsGl2E+w89PmbeuyNtt9YkOwpDtOFMew+qN3WneyG43KWT+wktBbVw+xCXRfzauyQcW/kkexb++YxmeyhVguHEOxigonAOeybwu2hOuwzbn2jD+wlMneaOOwvEPtpCOyPQ4Yavew8rrYtwewzz0B1OuxKB6hkiuwz/zDuZ+xYLUcrm+ynXquPcOyJYhW6HeyQYlPye+wz7jteeOxOPw3MeuzBhMttHeyW6Ffucuw5HnL7w+yRqeEGX+w8n+mYV+xPnOxjG+wmEf6Sm+ySZPLGlOyNB0X2QOxJEiHmcuyFxituEeyJDeAajewsSnUKROxeJ1S9O+xiTIn9Pex0WpB2V+xCp+XsDuyjjeyZB+xtaFi1cOyptXlPYOyTNtj5Yey+kr6OHey3CNfgdey/zg5fEOxaj21UU+ymDgyYJeyZ5+t4N+w/mtY/W+xG1mVohuwoRDCQtuyNuMdUJ+yKhfznjuw7C4hkN+xTA+0DHOxhqHM2HOyXEQI1CeysFNa1v+yPBu9TUOyVJdvdguzF+Xfgg+ycxOZRE+xcX00yIOzHpJDqLeyFNnL0HewqGUGkjuy6Pc6aBeyCZirxPOxUVbYPduyKZcUlPuxnXfqQXexx9ttVOuyILl8LWuyiNL7tFuyscZ59Auwzm3qBE+yqrNyeZ+zHtHK3bexMRNp5Guxkm7/4e+yLiIIYFew8CL94M+yDm7UnjOw/g4HptOwsEOOVKuxL3c3+QezEH8mre+zQvE4+pewlAx2+bux6WCmwhuzBFDq2ruya2kWt4uxjAiX0C+xWzfZ8COyQiMAwpuwxHBMCk+zAcDJS8uzYGBTQCeyyM3F9IuyNFAfQIuw74F7pRuyLLuJB4Ox5ted6ruzZlTmADuyieSkKOOyNY3D3SuygID5YQeyGS+q7cOxI5tdYk+xe0HS6Peyc2OS8TexSu3EyBexRVRJIUexzqa1lAexctImFRuxgE3dGtOw2NAKvUexGobfJluyOwV45FuwxVZPCVuxukk1/VexwtfXkNuw2GZoBs+zjaHvDwewyiOR5EuyVJdTsReyOn0FRpuywiAysBuxMDu4Dq+yMc2kDV+wsAzH1zuw135c7UOycHOkSBOyVyKRoMuxpPmPZBewiz/VvBuwjhT0UuuyGxIeW5uw4D2QNyOw4q+U1UOxRl9Y9I+w3OX2/W+xBsp+U4+xBhv7eYuw5QuJIROxIt31aOexCud7cxOwwqYiKAuy3tbw80OxD00hTF+xWUO7KoeyZ/wUGLOxaJoQJeeyQjTLWb+xZ14Ou+OywDTQulOyI3M+KFew0kZ1EnuxMxxxGWOwz4cHDM+xQMlX+W+1/NSa5eO1aIrgPo+1XT3nXLO1diMHgPe0/4+m2qe1N4bbTLO1QLVDhAu2IQF4yjO0s7Wqqf+0osaFqh+1cdOZAPu0qiGY7O+1E9Ay2ve22JzOhae2bLHC0u+13H/MUXO3MTmBWQe2U7uykU+1rxvZMLu2IJlmpNu03qVBKOO2C+3m9B+09IKK8de2NMMHRme1TxTATiO3Ou1IpVO1p2Hqkuu1SdWeJku0ndsZcNO0s4licCe2agtNcCO2u4W7qou1rKvdzSe2AHEny8u2STluWb+1Q3+R7o+0uX55UEu10QkfQFO2jqaBxEe2hBOCvWu2K05cfE+2jhtTdMu06QuArzO2qXQLIWO2Prowmeu08pNh5Ae1ZSMS/yu08cQnI0e21JACoMe2ZpIvdh+2LauQMFu0ocbu4k+2+DFR3nu0vBwcQN+2bu/ROsu03KkO4Tu2b8YzZaO2VoOacI+24juGWG+1ewJVesu1T2MfmqO2WzGtdNu1Ay26NHu0vGE1xFO2MGenLKO2w5JfJzO1NynByRu2mpKsMpO3GMpB7s+1Ex+WQt+09RR7hS+2Cbm1NEO1XY1cQHO0tuCj6kO1Xv6ekce1A52NTEe2f4iKBIu16qRc3QO2PdE+cQ+1ZjFA8P+05Mvn+S+2Dprm2pe2QqO7Vme1R/T4Tqe2dQlhNb+1QxQc5wu2LMTpa2e1UdGyjUO0kBcYqJ+1K19Daou0ch+um3O1bTxHbr+2IbFvdOu3D/w8/cu1hEJVdue2+TpoCye1kgv69eu00eonkW+2hBHI+AO0r0OJ8Be1VfwYnqe2m3txgm+0wvOCuG+09okIw5u1VFdEigO2TJIW6YO2NWGkfIu06qPs/VO1iasxNE+1sNOdrm+1VNFOqXO1OBWYLG+0vNdZffe0oTYrBk+2mqG46U+1G2OgokO3NQp2RBO3H6H7vru2WnbKKte1JJe8KBe2xXmtbn+0rZZKMCO1MuoJkbe01Oncfme0sd134Xu1dVkdQxe0uEx+jwO2SFKw4RO2h2G/3Qe0z6OvPFu054u9GZ+2MQ2d3su0p4ic9Gu1YMbFnAe1cfsnPMe1S0hB2CO1Uc9lPX+1jn+rUPe2La5h2h+2b5ejTX+14ewH1ou1xwX53Qu1clYBTnu1Rv4Dafe1X2pQsC+1IC8svp+1RMFUZZe3H/OOLcO0z03kbnu1GJ9LpZO1ieM5XX+25DLOCTO16DgdxTe1ZCYuVZO2H8E2ynu2TW1HNEO2PtgVpQ+2BGHdBt+0nBVGRCO2TwOFAMO1h79JHBO2NjdFlLu0+iwqWbO2Y8LdPXu1v4/aFJu0w+Wf/Ae0q1xW5p+2PAdBR4+2FxULnse0odeLFKO1QhuxCmO2gCndhnO0nrmnXPe0fg0IWsO2LdCn3B+0/sowHiu1NI0r6au1fdiGi5u0wvnu1Hu2mJZpzo+1fDFp6PO1GBD5vf+0v8EJYeO08Z+mTA+10oRP81+0x2+97Ju1ApjzPvO2TrXAUHO1JzxuQs+0yvTxqu+3CAAciUe204tSBXe2/986QSu1VhttiMe0qaNTzAu02GGGXie1LjCtowO2irGL1hO2Q6ALMBO2bgkhDuO2HjoakR+1JAe1UEu0sxJ8ej+2bJP23A+1lXDD5iu08ql6SmO0tNarFt+1e11qG3u3Lwu2PGu04HkgvYe2jxb5uie2GZXRQae1h3XV/Ve2LWW+5oO0wqRcZEe2TSyb1ie02blzYJO3Lmyioxe1p8QFvYe21M3LfP+2V6mq9ge0ppm09cO04InVEVe09ajz8ce1v53OQJe00dW0iXu1dNvFlFu2ga667Tu2S/9aLMe2O6uF3ae1CBFxtuu1bruDEi+2IFbmpNu2HghtGHO2RK+u14u0/KJ0qTu1A3VKDMe2oJ9f7jO20j/tMu+1Ok29kgO0szQPwhu2JbmwIku0opSTlTO03gC7e1u0tEukWT+3MJMkaEO1YyQwziO2kuRgLQ+2srRKfaO2a3d/3vu06qhoQRe27kdP+Su1jEjsknu1k1uIFGO0wHN8Pne1a83w2xu0+JBCMuu1n726dge0mV2gpqO2Q5jAkNe1YZlseEe0kq5+uw+1TDmgwHu0nVqvTLe1mdl31SO0ymk80eu3DAsz+BO2hQnLYX+1oDXFtY+16PpcRSu1/gBxva+1msiiHV+1QCcK3Je1mA8WyTu3EVSxBF+2B5KyjIu2IPxW4e+1ZhO+4Wu1LwIIBD+25Ko3gzu28JAZnl+1cpGEKU+3Cq2yhE+1BFRUJLO15YFsbBe3Kj050Mu22rmVIQ+003VODY+1B9eRLy+2gQG93Zu0pVenUI+04r+z2qO02h5yYeu1hOCnhDu2M/XsNX+1Ar3phje1G2GUT7e3/iIH/V+1a9Lfolu2oltHyPO1iCVED2e1MNEkQI+1Ubd3whO0/SKbXIu3HsLNBUO2bXWvWIu3MVNBRFe2Qk+R2Je3AXouNHe3SpdXdzO1mli3ryu3JxFqLtO0xyAR5be1jzmvjIu1CkWc4QO2J7RKxG+25buO1BO0m/4KvpO2lsiMZZ+2JXdjKc+1ykLRhVe1PQV7geO1NhGdCBu05BVe2s+2IFTwJWu2ManbRR+0sMCOkGe2LCbCZzO2Swe/7ee0yMGwVJu2TC9aEB+1C1rUlHe2I697uK+01OewYP+1G8gh9K+2gZXO0su0iJzcate2MSdmsH+1RHBoh1u0onp3Yl+1f3iV1EO2RD9bSfO22j6UKFO2e7NfODu0qg9hGbO2X68QSUe3Gsx4wH+1htoQcDe13HdQ1kO0uWzvuC+3I5+/yJu1Vquk9q+38HciOne1qZOUwme1GeUPYd+0+fK+nle2ZPtEpK+3SAlepQu2aINGAlu2DQHendO2wNALNQe26NJHRPe2fzuTam+1rvU35gu2S+mh4FO0lHkysAu1UuHyMt+0vlwCyy+01fDCTVO1yVthucu1cOxDoa+2qLmFMPu0wAIBmHe1b0jHN6e3T6j1HH+1Z0eBOJO2Th/fkVe3/XBC9o+1Bzu2ZW+1s1mAvi+1IHIv/he2FTvENzO3NUm18MO0kd6RKV+2M6mLSeu08k/iwl+1F3xCi1O2TO93wB+1RoYIqWe1oMZDc5e20hQaWa+0/DyjIS+2/L5Hjt+1kqFywJu3Jy9kDd+2XTPJOA+25BkHNg+1VHmnLTe1D/28PGO06BHvNAe2TqTQ84+2nkFQyQu2x9lTJBu06Nq/miO1u0IU7NO2nzGpOY+2sxyojO+28JqoZPe1Hmjcgye1NiXQ/Du0i1YQ0tO1E6iVq3e1hCINAN+2Elv3ipu2j0fm9i+2QwGWLie2QfuPPRe2lUpElnu0676mdX+2OgduNMu2LPvHIUe1qLlRBlu1HSiJ/r+1NVHKSz+1ey2XZSu0nT2KeXe0pViONBu2LCxQKOO211ZH5Z+24ljJDgu2hhwE8Ke0yPHF4QO2K0fpFqu1bVSWIgO0e6py3T+1WbsQ3qu1Otyn7y+1PpgBGQu2VuZDVG+3JYj2Bku24J7DSqe2idt25gO0/qhwTlO12j1Ao2e2klBzqAu11bNghJu1KMmtLeu0xpHwdUu089kwx9O010VsUGO1P9vMPdO08G8neEe2cwYnvmu1lj7SkH+2i5iVgm+0smFhKVO2NUY6SYe249SzoBu1RioZ9nO1aihuWFu3JF9WCEu1JIPjjUu06w7lNGu1P5g7rJ+1NlHvbiO1lxmpUG+3BKjPsp+3CviXdIO05WXiPG+0p1HUvQu0lBmjgre0pK+5lWe2GVlY7He1Htd4aXO0sgMi0VO2fblahd+1q96eITu2rBkvFGO1w6M2vle01enPDT+1bxseHhO2YZhFyNu1cAPVsgO1ETWfbG+00vtqTRe1h7uTRH+00OCk61u2l5oAao+0mJNdPIO3AOcdPQO1rIAOB1O1BOewKJu4ko0o0iO5iYcXBTe6GTq9HPu5lYz9bJ+5GLPol6+4nDSpf+O4s33qdwe5kh8Fin+5lUf7fwe6WAUDHnu6HVunlLO5dJY/HBu5FodONAu5IJRsBSe5d/BWuDe5MLgtz1+41IqjAC+5FbL4EwO6cHyrwp+6PVA3hVO6Y+wbLXe6ISOdXFe4liuolEe4w2g0M2e6vH3g9me4k8kQ5Fu6VW9l8we4TkKLkP+5aC6y8y+6PX/tbNe6DI/ofKe4yq1JUZu4zJtJhYO6LrkqsKe5SvPIxTu46BSPUWO5kdZq+Ou6PwIZgxO5/LgL+Y+4uIJJsfO6dxZLdqO5tnO1PG+6X9u9vSu4yYd+AHu4+LVeSj+5bNcSyhO4vM1/11+6RHJgCFu5hVAUkLe48OAFvce6Vddmtvu7MANvLve6nRlnaAu4921IB3O5S+ot1gO4xU3LNAu5xe28/Iu4tjm6/K+5fBQ0Mfu6QNqMVue5sj1d9Q+7IFFhRn+5dUQswDe44pz5eWe5CqE6ZMO5dVu7Xje6ewR6jIu5mW+bUHe48kGG6he569qcUG+5dDtcoMu6z14NIR+6Qn2xanO6cM/r9Ze6YAsevB+6wPjQ2Iu6S+sAnC+60QA1cTu5l12lOYO5kiER61u5X6OG6Qu5nWetwUu5zs2sTnO4mruWzPO57mVeYNe49kzLKI+5PnoOOGO47w4n+mu5kEvNJJ+5QddaZa+7HPfUTZO5x1OE9B+6myhj/uu5hN/TVX+6A45HzCe6Pt0/fQ+6Zhm8rWO5UVX+7QO4ZZy/hn+6/Yd6xvu4z4Ej0Fu4/oAh0RO6dwX3zg+7K28nXR+6YWc2OCu5bJuNyeO6y3+Mtmu48eNIXfu6ICIe+Ae5TR8472u5IP4Rn5+5CmOGHW+6VDaPbA+65UhXrL+4315eFM+5/hRjove45o2h/hu5ls0hoWe4s+ov7Je5mp4+zT+6R+88nz+6OXUKtBO5VAmXlkO4uTpm01e5CEtyTCO6PywlMY+6KRR3OUu5cgpW/2O5ltMEYzu4523CpWe7Ljpqn3u6v8oSAVe5QitN1v+5OLP9yU+5zVs3LRu6OtMsYQu6KYQ4Ife5WqOl7KO5WqAfRi+6QURzBz+4zOOmk5+5MuvTdWO41k83AMu5BA9eVGe6MLOO1Re6pWoSJQO5Lxc1Hg+4mJF2Ume50rzYyGe5WndOgr+6eeGFaiu6ka+6+le5kL85O8+6Ka/4QQO5nY+xACe5QbXlvBu5tDoarhu5olXR4Tu5SkvRlVe6KMmIBhe5Nwbnjpu5VUx4otu6XPm5QmO5Vc+C5uO48rf6MRu5T8lLrIO631cvIT+5dnfLvDe6wWT28ue5IErDfWu5BTUfIQ+6IcopnCO5LvniHG+4/x+9FHe5aNs3Lde44D5REhO5WHxkXNO7D2vGhAO7F8ZVqvO6M18Fbg+6qhTz/Hu6obli6Be6+wgDeJ+5O4HZxYO5xpGt/y+44VgxDP+4yztlTYu5HLSGPcu6xN7ncRO613bo4J+5eUta8GO5xeEMW6O6Hdcuii+5NehIzh+6SAmGUIO4ikCvuBu594SwUAe451Ic6xO5riIUMrO5Ob5z/ke6a4QaMf+46KGwGH+62zC0g7e4zfHqDU+60hEJdP+5yNSCgb+5Tg0PdO+5fVOevku5l7RoEOO5QxZXSXu5pfon23O5gDCeIGe5jPY92iu7Da2j9Ju5QCdJxSu43nOouFO5a873vTe6sxpZcbe5X74I9le45VfcPiu42L6lKk+5cx2SIOu4kTNH0R+4rVR3XO+68k6KmM+5oy8Dghu5U7gpXO+6U6+0/rO6LIfQu8u6C5cLXoO6yJIPwwu5pVH0qcO5LUH7+Ku6awX67A+6HPJc3sO6TDqCueO5gce5uoO41Ikaki+49DjIJo+6g532Op+5F9IFVru6GB+znJe45M0/GB+5sff435e48RAC6qO6xqwpBLu5wDlidru5bKg8Apu6G6+SmFu4kPSgEAe6efh4Cue43BghbOe49In1rhO5TGuFWHu7QUECrRO6YK2zZRe5CRM6/gu5jc+1nkO5iYvrnoe6QcgiVBu7F7V/moe4iM+lehe5cCK3Fj+49zQKOtO6TgXx+fe40Edlzxu60qZhJge5CLtiXGe6sY4pCZu69+NeeZe7FBc3OV+6Jl3qolO4iizLOae7CkQ/4c+6NIEOFD+5RVKwSq+5rvzqjWe6LlP94lu552wlO4+4vn/qLQu7FTcfh4O5HYQWoH+6uj/hEg+6iamWySO6/glYRwO6FrEuhyO6jE/O8Re5UKvxEB+67sdoNcO4mgublAu7RzC33ru7M87rqq+6JnG0BCe5mNYK3XO40aX0kCO5LDwclw+43JjD6cu6Sj1t5B+6cjS19PO6Fxarkbu69zOiYQO6LtkVEme6MiNrEyu7dUNRoP+6Rd69cxO4811C/Ne6g/lNofe4nvt+Cbe5dQWfwKO5suGt0iu6WefD9kO6QU4b6ae7JnmXrpO5KZF6rUu7SCLpy2+5CnNqcau5qZGp5D+660bpAse6NuV1qwe4qPq/Bju6XFXOKxe4u73pxTu5RHWr/2O7k1HbQku5KYgcaVO6YHSItN+5WUu9kTe5XHJ36qO6Gk+GFce6hgvfhE+64ElFleO5pStJEfe5QTYRFU+5Z7B6f0O4rU8UgBO5jrFUGY+4uKgOzLe5kEIxXSu5h4x07l+4v+qeeQ+6SC/OsXe5ZWXWmTu5e90Arie6K7OQQVu44F2dUAu4uAIuKLu5AZ1YrS+4zlGYjA+68sOk1fe5mJ83EXu5bIDYuiu6g6dH8U+5AW+TLAe4vDn942u5GFgEJze5VcwCNle4tln/NBO6OWuYfBe5bX8B9xO6MVDFhSe6KSv90Fu6ymeKSWu4nzrS7ve6hSSUaaO6OJuG5Iu6J+N1gGe6P1gpiNe5UtPoiYu6AkuUjBu40iw2/H+485zKZG+66MpVT6e5QljwY5O6pcOqcBu6P8phsEe6ZovT+Ne5TcsU7hO40QoRwYu7FtaTrbO5Q5BMoJO6KL+8vg+5mILLjrO5LJ3tXFu5G7c7dqe4r0JXzHe6+ZC2H6e6g2ouP3u5WBlzvL+7FPdfxuu480CijN+57nIyOOu6o5ZTIhO6XejFomO6RR1+eOu4kGVifWu7JvfuVPe5NLoQ7Qe6Kje1nC+5CfVhozO5QgZU0P+6Pfhl3Su6qt/wsM+5VLrn3Tu7DjRW5he6cjPbPY+6DSqL7A+659V7vIu54wO0PWO5biy9yFe6JW+oOkO6d8eOpRe4202XRJO5jBSQCn+6m5tscXu4r2ZGQL+6fBMoomO5MCc/nXu7HXtBWYO48s49Lfu6mgvnIY+5xK9PZ2+5efmvjCu4m1vjnKO40G+VAE+40muZDLO4yKdICdu4/Q+VGX+6ADAEDO+5Yt7K3Ou7Hh4GLAO6USRIru+5NrgwJre6SctLRTu6YgYh7m+5CneUIIO4p33gkn+4j+wgv0e6RWDqEHO6H892beu5ufssPbe6G7tr0Q+5BieGGEO4zrUabme6aR2DFVu5y2e0ZR+4uzFFHLu6KHY8/w+5nHI1rt+5DIi4xq+5bDcyFfO68tBUIC+5Ym3wRY+5hkHdsxu4wBdt0vO40zOFLCO4sJxr8pu6+QkYyq+55udZXEe48wywTA+5Jua7MYO6JV0K2EO6W0xMjdu48n3o5i+6zyHcSwe4s/Y/YnO6OLprexe5vd4ZcF+5qSWUoW+5XiuB5q+42bLpOLu7Ll8XsDO7DrtPeQe7PflTREe47egdhZu6eWdr3xe7LwH30QO5TrqH2au5YWWYehu4jmOpiLe4uqZjHQe5EV+s4ju7N9Exlru70QomGWu5k01G2qu5Ik/AnA+6FElP0CO6Em9krcO5b1eLnPO5IWeFOIe6OiTApwu5jm73yNO5MydgciO47aGnnZO4nwm1hTO5cOmKFle4uYw+1Fe4qaOdsEe4oK4D4Z+69kTe8Pu6csN/8de404F2koe4oUmp2ae6STdYMVO4wIVCXue5/SWbXdu6WoYmddu5Hduieou6TVmwqOe5lI2Nabe5a2NJQmO6xmEv3wu6DAcvVG+5RnBeAp+5QkYpqZe6oRcn9Au5ZiR/dLe684K3Nl+7QMSHVx+7O+pq/Re6Lv5aDK+58BWQxne44Alzece6L+0rpy+4rXnUEHe62MG9wYe6ZbGoxhO5D29hAg+6tkGzvDu5d2csAtu6NYGvfEu68Gm20Bu6P0ByaoO5BEPfEGO61uQ3rVu6LauruQ+6e7HDWY+4nBm77d+7M/vTPAu6NSGf7J+5amV81Te6b5jAuDO6WvphhUe5P3Peqh+6XGizNou6LmPLiJu7Lx5meO+5cEMZOqe6DEgNjfu5cmWrkCu4lP96mNe420WIbNe40LcBCBO5Ohx9Xm+4+Y4XobO5itmgFpu4sn+e4HO5IW4k3J+6gB2CxOe6XOBPsVe5SkJH1Ie5D8pIeL+6xkGeRDe42j+LxcO4vwUange6SQozbQO6XmIn3G+6iv8zcdu5EG40pSu6KaAuCvu5X0tMSKe5D3QlrSe6h5+zyD+5KwgF1eO5dQNsQAO6o71g6Qe6mFumWfe66yEprau5NHCLWRO5GoyKLju6PkXmMR+5jldpxXO48OKF58u5ILwyNw+5EyD2+fu5qVOM7fu43xzxRdu6hRuZPNu5jGdywM+5F1HHPwe4yQno1T+5drReZC+5gpTOvLO6F9tjxUO5mpOynqO6BUPVllO44qTJsde65aFsW7+7V/Xlwju48FAfjx+5per1XBu58ySdBfO5lTYr4C+5bWy5DPO5SfNTKH+41VsrZMu6bancEx+4wJ819T+5V0wBiOO7DH6hsou46qtpzd+6uCYHxG+53d6i5UO5DF305YO6cdeSQKO4n4e9sde41JFZzBu6eM9EYPe5bT8EtG+6dUZckde47RFCZE+6bXX6PU+6Q3SpFXu5L/37ORu6TEmzC9O7nb+tUdu5i+OL7de4w1zIsSO6I8LCVae8tLQO+3u8ymHhWou8k/uMmSe8sCeh/Ae+G9GVW1e+aAvnqdO/HLIRuOe+dZGVIx+871xm1A++4sc4DVO+up9wLY+9Lfg+fCO9VtZlzMO9MpZf4Iu9OU80+pu9E1vBe9e+YhxOrR++g/SYDBe9QMcvXPu88vSZ2C++ZqRIeP+9VvwdsV++hj7z+ou9ibbWtI++9wuXBb+81wA5RVe9caKNigO+xxJiRR+9YHD68Ge+PCC8eOO9k0EBvA+9f+yRoRO9E7az9De9fdQT8D++RCt96Wu8xGSRrMu/BxdG+bu+pWTVCSO8760RFJu9sBzUuP++WvhM7Z++YziVWV+9HhUq7L+9o+xJcc+9VlVaqCe8wlTZjWu9B01MCEe9eVMx4M++fcenZsu/f4/+KUe9l7iHegO+GiE9gOu9EDMeNIO9gYQw7de+JMBtNe++RqUuAPu+NNtIAPe9PkiU/c++L4FYbTO/BgkkVZ+85w7iITu+VufADSe/DlopOCe/G1PtXH+936a0cOe+NjlVOaO+zyE0Of++QZ+q3fu9UxjdAlO+rx+Tbwu859t8lGe9RrsJpae9WJhbMje93kTxNr+87l2QPT++c/mhNK+8pDlJWhO+R4V4zWe9dIqu+Me928kzkju+2M97BCu+IR55ysu+Xp+t4OO887E1Zg++et1ZUlO8xheZUg+8t+p6kBu+S9L76jO+OT4n3Je8/PPIQtu8xJorPJO9MwogjD+9ks2YWRu92cvnMN+9V+W8fNO809WaQee8otmQNee9NovSbIu+PGF9Rle8wT1HeqO+YoNb6hu8oV4ebEe+9aeKEFe9f4qra0e9iDW6qI+9nNlz3h++OCXScKu8l8XIxO+8uC1wuuO820mbsmO8xNmxKfO8qYEphze/G4awEZe+GY+3uNu+WUNTzL++ognjGNu9J0my7te8p/SKd1e9GXF8px+8w/fZKP+8xCXHQdu+uFJRjvO+V1mPApu9GcdXQMO9DVAezV++Kla9rB++k6gvjRO+bfIAgHO+HyuxoL+82GYnL0O/Slr/jmu+tysrXo++8m9JvEu+qXAsXJ+9VyBDDEO8jiL/2Ku+2+dbiou9AO8P7nu+iQt//Ze+EftfSLO9YwOvblO/BIcrSIe+OKtVUqe8wZKSGWu+HQWYnOe/HsbO2Te9Shd9/Tu87xs56FO+VY4OSLu+Q8pbBKe9dwrcSH+9jaIIbtu8uYQY9PO87812ZYe9QM22KBu86czyliO+Y0vlDdu8+tVt4K+9FOku5nu88lhz4kO9XEYD8I+9T9NLblO9Xx2CdX+8oWua3Le+0iNkwyO86mWcbAO/CXOImNO9mLrzTp+98j83DCO+OlLosh+9mQMMfB+/Mui82tO+F5BH4eu+81if0i+9nnCVDf++fPRBXmO9HQtQig++MYVlCFO89kMOrGO+u6Aetcu8uhm781O88dH0VWe+ReG6s6u9LdXwUhO8vuHlZuu9eW312LO96csiGT++aBSq+Be9ZY3mAm+9FZLBeS+9N7kyOrO+zdW9cF+8oc0gIRO9J03CzGe+Vy07gIu9OcdIGPu9LIvpzUe8uoXyIFO+NMvHdbe9FiKNBf+9lx9zoWe88eFDCHu+aNe7Tqu9CMpm2fe9Mg7kTD+9G2Mj1UO/CVQ84p+854mpiYe8wSOCtVu9XJNx+re8yFsDmrO9mf+TGN+8w7S9TVe+KHpILO++5sahQYe9y17wkTO+ZcCY/Je+WjxRlTu824Z+e0O9juyceWe9brvdSPO+ScBXyuu9i1xZnZu+5dkQCIe+l/cjCVe9mN4Y9QO9XW25BbO9MvyENXO9DKBvmZ+/DmeAXje8vzTl1A+9aWs3/O+9lC+KIKe8rAw9Rsu9HiG82ae+nzhlzv+9SqnMbKO+P+XLRXe/JFjk3Fu9bJi7Z1u+LnWhdnu9NhzIkM+9h6AGHJu93WNVFvO9oW98tI+86jLzCdu9M43FIbu8vv9dQIO9THOjoLe88Ct3Xgu+UY2ceGu9bWpGxW+9EA/lSzO9BT8m0Be9P3cJQnO+kK8lKku+VmYpUye9YdgweHO+X5dy9B++qVql0xO9vZ9J10u9Cz4qWI++xWYa3H++G5vRPMu9GDXRYPu+/pmtkje8mKGfwo+85qIx8Ae9bR/wml+87hFMhzO+0RWx/i+8yrAxDX++p7+XNcO+p5G9He+9iEQ/fuO+6AWIZpu+HfcW0vu9dSjUREe9lGbL9Ye+2XvSPfO/a28Y/hu/GUeNYMO8p/iHPY+9sjUdJHe9+luQLXO9AJdmETu8+Sw66Zu9BFHVWIu+muaswBu+n7Cr+Ge+H0VJC2u8muQ5vwe/Tbf/rOO9DCbNbMO98RjULRu9ncTsnL++S4an3OO9MNPnHYO+dGMFp4e9MuEjiHu+pUSw04O+RSXR5eO8tLnbkYO+b+yCkLe82Adt7Vu8wMP4/FO+WFdqaDO+tpZd3ae9ZKufpSO/Yk4ZsZ++YXPqQYe8z05WUL+9d1eSkpu+MT2rZV++OZdONb+9e6v5iJe9GB9fHc+/EnGxTTe+tl8bzTe9rTALfSu+TXHesYe/Ap3lsPe+DB0yWLO+WbFDcIO80Ua+AKe/EdW0SSu8u5m8OKu8442JD2e+5ftGbXO+JxBYm3+8+RR+kfe85SxFfee+aL+a4W+9GpfwaZe+DW0tHSe8m/w6jeO9dsCZBdu9Mt2Hngu9ZK8Mn3+9NGrRh2O/AM01fSO9R7VhZI+9EBB1ffO+a/YcQFu9FeCr6ue9OgRWGou9W/24ZGO9xAyc9Fu+Z8qpHAO+r88JiRe9cTCQPEO9l5Aa0IO+9SprXB+9XFXy+Z+9rgabfQe9bV1cCKu9Kgl4UEe9FL9oMeO/Ff6YXJO9xHTIKeO9ZmFcBOu9VybZGRu9eZxt4qe8wbtNHHu9M/ODjYO9dEOeho+9xift0YO81Mblyoe+2MFIxXO9pFuWZKe+UGKn8tO/Sz+zdJO9VnxhJDO9TqFt4QO9LNKwYL+8/q2KuDu+GfOTgJO82ZNDzeO9hCGFjGe8xR/D8eu+RG0hQmu8+RxQzNe+4MxUKEu9Ee+DTpu88UeZ+Fu/XuT5bgu9AMMbAlu+5b1P6Ye+mEGNMIe+gXWN9Ou/DYWm8G+/NcgTAWu9WNtGjle9t4PBtOe+4ooJUdO80P+BlyO+dqDvHnO9NKZfHI+9hczgPn++dzMJmM+9aT8J8au9P/Q8bIfBr9/GPafBfKmNCN/At6mLURPC75MIETvBTsQTLB/DL5QLALvDHQ9y8yvA12ufuPPBdGmiyq/Ajdl4ovfCjt9+scPAsAh5EUPDJ1ubHGPA0w4KhDPCBY9WYXPCMRGloF/BDdWyxCfAqkm0yA/ApiCQvm/CMENwrHvCPWnnWKfCNLzXRqPBPD1gMS/CqnPr0KvBhef8Ex/CJ7YAfX/CUJtp+jPBXmuuohfCOhwyeYvBZb4fEUfCJDY8vq/BVl4U+GvAii5T0vvBos2E1J/C0WVxiQPAs9/mrJvBpf1TDVfCX01BFWvA8mwouh/BbaQNJcfDGjF2iZvBoqK4Ei/COO7pNF/DI8rQEGPCWS6/+AfCmaHYCRvBZEOUrTPDM5e6l2fBeD5Xd0/BvJUJdcvBgxm4YDfAq7Ue2DPAse7lJcvCYOxb1RvBBEK9ymvCNaMBtTvCVdqIUQvDITxUEZ/CR2dsNP/CkmHRvF/AryyY1ZPCRPa7EHvBgN1j8t/CowgTeg/A3c4V/CPB6XZnHN/CeMG7iFPBZL9JOL/Au30+WRPCx9XrFCPBXwOwCE/BEJ7npdvBO1xFeNvCahf0XPvBoFtBThvAqunqUHvAjok8lGvCr8Qc0UvCNF+jaoPA9Q9JzCPA5ydniMvBeE88umfBPdmubXvCd4bvvbfBTRJNeQfBm9fHXWPBaOkJaYPCSqlx9DvCOLEJNYvCQqdbCePBVzUZ+WfCpzMlsUfCFpEHTP/Bo8mztTfCLcHS1BvA33NnyPPCD+80rkPBWeywU7/BNcWn7QvAenPqRQ/BNbiDIF/CZxGZi4/BjyvSRnPCnl/9JWPBQf77PNPBU/362CPCCJn9fEvC2TrWVdPCLlxLHofAuuGxjM/AfEHgDo/AmuXxcA/A3jlNdqfAyOv5PpPBWMMSTo/B/EFLkbvCY6Ur3gfBd8+KNPPA02oSRxPA03aKNOfDKrF/zPfA0Vb5tJ/CNvPShWvDPspfcH/Bhnw1XMfBtkVSGZvAuX6t8ffCUAvHOVPA/jtLeqPBv+rc/GvCRKupJavDNea/SSfCEb3ZhvPAmmnPmAfArXlNcJPCs4UtIPPCEpx/8efCT22MIafBGun1hoPCgdOIZNvCf871QNPBNmt1gXfCPTdWNIPA79eVaLvBK+fSZr/DvA+/sPfAuBzBKwfCNCdNIJPBfuXkEavBoG8vaL/BK11+9ePBx03fC0PCUWH52BfCI2n3sCvC2tO5RJ/A9U6VsAvBM8OT5ePBMJUMavPCtrGwPUvAlSW7CQvAidnBxJvArvigPEvDA5TVeVfA+8FD0NfDIMRxdfvCRasTWYfBcremxefBL4z9+ZvCaOZX6lPDJIfa6UfBUgmVLg/C/8SDzafBj2+dVDPBpkaVqdfBRe9z8JPBmKZe4dvBTy7dmZvC/FnL+MPBOkCFvw/BMI3y/DPAiTPL6L/C3SxxY3vA/VnBxq/CsrGqGbvA9cdb5m/BcmApEFfCznT01cPBEsCD+aPCXt2ijx/BdWE+VDfDFsE9mDPA8X7NLTvBN9EyAoPAzGF92bvCY6Mb2qfCEWH9QfPAvbZRdtvBfeSQwXfBpPP8iAfCksvZYkvBMgpUmYPA1ymsVbPCgzRo1wvCsrGptf/A0oyVwWPBl/G+MBPA1hdqELvAlEDAJgvBTSFUBN/Cco1MYSvB20haRhvDAm7XlZfBX0wtmo/BYV2n0gfA+nFT6xPCMaHBGWvCPsqQrg/BWpbjwPPBfiLExrPCQreQkMvBO8t4fIfApn+2ZpvAyfeadlvCdbRLVmvBWmWLhDfBFp1ctPPB0LvIfYvBNpa0gMfA5YGEZG/CRLfnpYfCJBQl/qvBjHrhSbvCZKCt4SfCM1r1yLfBq/ZU7H/CSNe2Nl/BhP9FgB/CdZWoTHPAlyGEkFfAmc2VKFfAzaljuT/BGCGaAD/AyTkiLe/DANlLwWfCHmSCD0PCMiDMJ1PBqx4TxkfA7aYH+sPAq44D1l/CJRkVrAvCJby5TMfCSWlvQY/COvOHWBPBf1BOVWvCg0QL8GvCJkTh0J/Co39WAuPA3JNhNuPAzJWV1uPCq3nK3W/CfhPFAJvDLN2Qju/CVhjFSGfBqMOkLIfAr6qDq8PDBC0tefvBgygNMb/AzrJNXa/BVfedVL/A2qMKpa/BRPcRDJfBAIZ6Qp/CT55F0a/Casol1FvCmqEWCkvCT8EHIlvCN7MUtQvCN0oEgOPCbVgt8J/BqSNgnQPBJ7bPVDvDA/291d/Cl8KyFUPCJIG0LnfAskgGqJfCX4DIyLfCOQPZ6YPB64W0Nf/AqgDFvKvBnMWC60fCRchqVSvDA/zcsD/CkdpVUOfBnhJBwGPBcxN+8cfA5ef65e/A9VIxPifCmpjIOLfCJxXDTWPA+jzwMGfCXyuB4c/BrjOVRFvBfYdGb7/BogUKn3/CYrXOjbvBL+DiwLfBaxhJRZfCotuDsA/BTFzavQvCdOHahE/A5+5IcIvBR/9hxs/BA9scaU/CLLh09YPCToUK5FvBdvgvrZvCZz214X/DUrJwTCPDHbukCh/A4AKnBWPCNmctCY/BandKDQfBXo63zrvBBv+yLQ/AykeVcb/BFgHmdLvBRiHZgYvCZbGuVy/BVviSVZfBUOuoJLvA2uxqOvfBuj3C1tvByhXo4LfAwxj+ExvBqisGSV/BpODvFSPBkYrWnA/CVYsqKZ/CT7qg1EfC0LWe4d/Amql7WmPBdV2JwefAiYl8Yk/BgxmafcPAotwzj2PB87OdaA/BBTv7lMvBz3KCWmfBW0QgljPCGXJwRvvA5g/ogl/AzmeG+1fCL8Hf3ivAkLOt2EvAxc2f62vBgon2dDPC8XuJTV/BkvhbApfBT1T6Vt/CRFfugR/BXgGZdWPBpenOc8fBG5iBbFPAz+B+dFfCJZv7VRPBXa9ythvBJoW+fFPApazxjZfCq43mgdPDCfX5aA/A2lnwkYPBVsLxdBvCOOVoXE/C0aVSNMPC8aasnIfBW3aOzGfCce4v5RPBku+ewKPAtszCks/CJtZw4UvB9zMe7rfCjTcsAK/CE2/p4CPCuqThcc/DG28o+yvA2jJ+7n/C4WrU1RfBdfyvxfvBa/NqMSfC1gTn9dPC/nMctFPBQwgl1iPAwOfZgHfDG6946lfCb8oBl5vBt3n7+rvDINtu7ZPCrFaWMq/DfbEehbvC7GDMnifBDVFsVbvAngMb3EfBad/xTTfA9GlV9QfBg7EUxcPCcMbPfc/CGMNhEHvBegupESfC44lPAUfBHb2OnSfA7n7ReUvA/8soCe/BQQlpwNfCuZb7tAfBs9NXHlvCgf+QjBvAmDunQjfA5UmftBfAnx0EWmfBljzRpgPBXcU85bvBeTjETn/CsL2LyNvCTPPTXofA3YNciy/CbLtN+m/Bpv5EGdPCZZha4DPCw3OYYnvA+ZeEON/A5xpeiJ/BRLgwVK/CjX4KRNvB5",gi={pole:Wg,planets:zg,anchors:qg,stars:Xg},Nl=Math.PI/180,bu=.78;function ko(n,e){const t=n*Nl+bu,i=e*Nl;return new F(Math.sin(t)*Math.cos(i),Math.sin(i),-Math.cos(t)*Math.cos(i))}const Kg=Ri+dc+`
  attribute vec3 photometry;
  uniform float cloudWeight,pixels;
  uniform vec3 lightDir;
  varying vec3 chroma;
  varying vec4 energy;
  void main(){
    vec3 dir=position;
    vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*dir,1.);
    gl_Position=clip.xyww;
    float mag=photometry.x,ci=photometry.y;
    float height=max(dir.y,0.);
    // Low western stars emerge later through the lingering solar glow.
    float west=max(0.,dot(dir,lightDir));
    float delay=.09*west*west*(1.-smoothstep(.04,.67,height));
    float rise=.542+max(mag,0.)*.036+delay;
    float light=smoothstep(rise,min(.996,rise+.179),solarTime)*cloudWeight;
    if(clip.w<.001||light<.001||abs(clip.x)>clip.w*1.1||abs(clip.y)>clip.w*1.1){
      gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
    }
    float cover=0.;
    if(height<.69){
      float f=highCloud(dir).x;
      cover=cirrusOpacity(f,cirrusBand(height));
    }
    float airmass=smoothstep(.008,.153,height);
    // Compress the catalogue's range for a display. Most of the contrast
    // comes from intensity, with only a small change in apparent diameter.
    float power=exp2(-.57*(mag-2.72));
    float bright=1.-smoothstep(-.8,4.1,mag);
    float scale=clamp(pixels/990.,.8,2.15);
    float core=max(.69/scale,.785+.235*bright);
    float radius=ceil((3.+bright*10.)*scale);
    gl_PointSize=2.*radius;
    float seed=photometry.z;
    float flicker=seed>0.?(.077+.112*(1.-airmass))*
      (sin(clock*(1.64+fract(seed)*2.77)+seed)+.36*cos(clock*6.4+seed*3.)):0.;
    float alpha=1.21*light*(1.-cover*.985)*airmass*(1.+flicker);
    alpha*=mix(.61,1.,smoothstep(.0,.43,height));
    // Extinction through thin cloud and air affects faint stars first.
    alpha*=mix(1.,smoothstep(.07,.67,height)*(1.-.82*cover),smoothstep(4.,7.2,mag)*.31);
    chroma=mix(vec3(.597,.754,1.),vec3(1.,.943,.851),smoothstep(-.22,.7,ci));
    chroma=mix(chroma,vec3(1.,.529,.296),smoothstep(.61,1.87,ci));
    energy=vec4(radius/scale,core,alpha,power);
  }`,Yg=`
  uniform sampler2D cloudView;
  uniform vec2 cloudPixel;
  varying vec3 chroma;
  varying vec4 energy;
  void main(){
    vec2 d=(gl_PointCoord-.5)*2.*energy.x;
    float rr=dot(d,d);
    float power=energy.w;
    float bright=smoothstep(.8,3.8,power);
    float star=exp(-rr/(energy.y*energy.y))*min(2.05,power);
    // A small soft wing for the brightest stars, without diffraction spikes.
    float glow=(.112*exp(-.22*rr)+.026*exp(-.041*rr))*bright;
    float clear=1.-texture2D(cloudView,gl_FragCoord.xy*cloudPixel).a;
    gl_FragColor=vec4((star*mix(chroma,vec3(1.),.42*bright)+glow*chroma)*energy.z*clear,1.);
  }`;function Zg(n,e){const t=Uint8Array.from(atob(gi.stars),m=>m.charCodeAt(0)),i=new DataView(t.buffer),r=[],s=[];for(let m=0;m<t.length;m+=6){const p=i.getUint16(m,!0)*360/65535,O=i.getUint16(m+2,!0)*90/65535;r.push(...ko(p,O).toArray()),s.push(t[m+4]/25-2,t[m+5]/94-.5,1+m*.61803399)}for(const[m,p]of[[gi.planets.jupiter,-2.66],[gi.planets.saturn,1.04]])r.push(...ko(m[0],m[1]).toArray()),s.push(p,.72,-1);const o=new Gt;o.setAttribute("position",new kt(r,3)),o.setAttribute("photometry",new kt(s,3));const a=new $c(o,new xt({uniforms:n,vertexShader:Kg,fragmentShader:Yg,depthWrite:!1,transparent:!0,blending:Ds}));a.frustumCulled=!1,a.renderOrder=2;const l=new Or;l.visible=!1;const c=m=>new F().fromArray(r,3*gi.anchors[typeof m=="number"?`HIP${m}`:m][0]);function u(m,p,O){const E=[];for(const w of m)for(let A=1;A<w.length;A++){const N=c(w[A-1]),R=c(w[A]),S=Math.min(.12,.0026/N.distanceTo(R));E.push(N.clone().lerp(R,S),R.clone().lerp(N,S))}const y=new Rh(new Gt().setFromPoints(E),new xt({uniforms:{ink:{value:new Ke(p)},alpha:{value:O}},vertexShader:"void main(){vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:"uniform vec3 ink;uniform float alpha;void main(){gl_FragColor=vec4(ink,alpha);}",transparent:!0,depthWrite:!1}));y.frustumCulled=!1,y.renderOrder=3,l.add(y)}u([["Sirius","Procyon","Betelgeuse","Sirius"]],16768913,.48);const d=[["猎户座","Alnilam",-2,[["Betelgeuse","Bellatrix","Mintaka","Rigel","Saiph","Alnitak","Betelgeuse"],["Alnitak","Alnilam","Mintaka"]]],["大犬座",33977,-2,[[30324,"Sirius",34045,33977,34444,35904],[34444,33579,33977,"Sirius"]]],["小犬座",36188,1.4,[[36188,"Procyon"]]],["双子座",35550,-2,[["Castor",36046,32246,30343,29655],[32246,31681],["Pollux",37740,35550,34088,32362],[34088,35350],[35550,36046,33018]]],["金牛座",20205,-1.8,[[26451,"Aldebaran",20894,20205,20455,20889,25428]]],["御夫座",28360,1.7,[["Capella",28360,28380,25428,23015,"Capella"]]],["英仙座",15863,1.8,[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]]],["仙后座",4427,1.8,[[746,3179,4427,6686,8886]]],["仙女座",5447,-1.8,[[677,3092,5447,9640],[5447,4436,3881]]],["白羊座",9884,1.6,[[8832,8903,9884]]],["大熊座 · 北斗",59774,1.9,[[67301,65378,62956,59774,54061,53910,58001,59774]]],["小熊座",82080,1.7,[["Polaris",85822,82080,77055,72607,75097,79822,77055]]]];e?e(l,d,c):u(d.flatMap(m=>m[3]),10606335,.32);const h=[...new Set(d.flatMap(m=>m[3].flat()))].map(c),f=new $c(new Gt().setFromPoints(h),new xt({uniforms:{pixels:n.pixels},vertexShader:`uniform float pixels;
      void main(){
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
        gl_PointSize=clamp(pixels*.004,3.,6.);
      }`,fragmentShader:`void main(){
      float a=1.-smoothstep(.04,.5,length(gl_PointCoord-.5));
      gl_FragColor=vec4(.8,.91,1.,a*.77);
    }`,transparent:!0,depthWrite:!1}));f.frustumCulled=!1,f.renderOrder=3,e||l.add(f);const g={猎户座:1,大犬座:-1,小熊座:-1,"大熊座 · 北斗":-1.5,天狼星:1,南河三:-1,木星:1,仙后座:-1};function v(m,p,O,E){const y=document.createElement("canvas");y.width=384,y.height=96;const w=y.getContext("2d");w.font='500 41px "Microsoft YaHei", sans-serif',w.textAlign="center",w.shadowColor="#061025",w.shadowBlur=9,w.fillStyle=O?"#ffdfa6":"#bce7ff",w.fillText(p,192,64);const A=new bt(new Hn(1,1),new xt({uniforms:{pin:{value:m},caption:{value:new pu(y)},shift:{value:new Ge((g[p]??0)*.03,E*.021)},pixels:n.pixels},vertexShader:`uniform vec3 pin;uniform vec2 shift;uniform float pixels;
        varying vec2 st;
        void main(){
          vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*pin,1.);
          vec2 edge=vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);
          float scale=clamp(1700./pixels,1.45,2.6);
          p.xy+=p.w*edge*scale*(position.xy*vec2(.126,.0315)+shift);
          st=uv;gl_Position=p.xyww;
        }`,fragmentShader:`uniform sampler2D caption;varying vec2 st;
        void main(){gl_FragColor=texture2D(caption,st);}`,transparent:!0,depthWrite:!1}));A.frustumCulled=!1,A.renderOrder=4,l.add(A)}if(!e)for(const[m,p,O]of d)v(c(p),m,!1,O);return v(c("Sirius"),"天狼星",!0,-1),v(c("Betelgeuse"),"参宿四",!0,1),v(c("Procyon"),"南河三",!0,1),v(c("Rigel"),"参宿七",!1,-1),v(c("Polaris"),"北极星",!1,1),v(c("Aldebaran"),"毕宿五",!1,1),v(c("Capella"),"五车二",!1,1),v(ko(gi.planets.jupiter[0],gi.planets.jupiter[1]),"木星",!1,1),{field:a,guide:l}}const Jg=new F().fromArray(gi.pole).applyAxisAngle(new F(0,1,0),-bu),Qg=16;function jg(){const n={value:0},e={value:new F},t={value:new Ge},i=new ot,r={solarTime:n,lightDir:e,skyWeights:{value:i},bellSwing:t};let s=0;const o=Math.atan(Lg),a=Math.atan(Pg*Math.cos(o));function l(h){n.value=Math.min(1,Math.max(0,h));const f=n.value,g=se(0,.52,f),v=o+(2.684-o)*g,m=a+.487*Math.sin(Math.PI*g)-.238*se(.352,.702,f);e.value.set(Math.cos(v)*Math.cos(m),Math.sin(m),Math.sin(v)*Math.cos(m)),i.set(Math.sin(Math.PI*g),se(.336,.57,f)*(1-se(.57,.858,f)),se(.473,.716,f),se(.607,.974,f))}function c(h){if(h<0||h>5){t.value.set(0,0);return}const f=Math.exp(-.88*h)*se(0,.147,h);t.value.set(.226*f*Math.sin(8.27*h),.129*f*Math.sin(5.67*h))}function u(h){s=h,l(h)}function d(h){const f=h/(s?Qg:8);l(n.value+Math.sign(s-n.value)*Math.min(f,Math.abs(s-n.value)))}return l(0),{uniforms:r,seek:l,ring:c,set:u,advance:d,toggle(){s=1-s},morning(){s=0},get value(){return n.value},get changing(){return n.value!==s},get toNight(){return s===1}}}const $g=Math.PI*2;function Ut(n){let e=n|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}const Sr=(n,e,t)=>[n[0]+t*e[0],n[1]+t*e[1],n[2]+t*e[2]],Cl=(n,e)=>[n[1]*e[2]-e[1]*n[2],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Rl=n=>{const e=Math.hypot(...n)||1;return[n[0]/e,n[1]/e,n[2]/e]};class Vs{pos=[];col=[];idx=[];lamps=[];v(e,t,i=0){return this.pos.push(e[0],e[1],-e[2]),this.col.push(t>>16&255,t>>8&255,t&255,i),this.pos.length/3-1}tri(e,t,i,r,s=0){this.idx.push(this.v(e,r,s),this.v(t,r,s),this.v(i,r,s))}quad(e,t,i,r,s,o=0){const a=this.v(e,s,o);this.v(t,s,o),this.v(i,s,o),this.v(r,s,o),this.idx.push(a,a+1,a+2,a,a+2,a+3)}box(e,t,i,r,s,o,a,l=0){const c=this.pos.length/3;for(const u of[-1,1])for(const d of[-1,1])for(const h of[-1,1])this.v([e+h*r/2,t+d*s/2,i+u*o/2],a,l);for(const u of[0,1,3,0,3,2,4,6,7,4,7,5,0,2,6,0,6,4,1,5,7,1,7,3,2,3,7,2,7,6,0,4,5,0,5,1])this.idx.push(c+u)}tube(e,t,i,r,s=7,o=i,a=0,l=0){const c=Rl(Sr(t,e,-1)),u=Rl(Cl(c,Math.abs(c[2])<.95?[0,0,1]:[0,1,0])),d=Cl(u,c),h=this.pos.length/3;for(let f=0;f<s;f++){const g=f*$g/s+l,v=Sr(Sr([0,0,0],u,Math.cos(g)),d,Math.sin(g));this.v(Sr(e,v,i),r,a),this.v(Sr(t,v,o),r,a)}for(let f=0;f<s;f++){const g=h+f*2,v=h+(f+1)%s*2;this.idx.push(g,v,v+1,g,v+1,g+1),f>0&&f<s-1&&this.idx.push(h,g,v,h+1,v+1,g+1)}}lathe(e,t,i,r,s=8,o=0){for(let a=1;a<r.length;a++){const[l,c]=r[a-1],[u,d,h,f]=r[a];this.tube([e,t+l,i],[e,t+u,i],c,h,s,d,f||0,o)}}grid(e,t,i,r,s=0){const o=this.pos.length/3;for(let a=0;a<=t;a++)for(let l=0;l<=e;l++){const c=this.v(i(l/e,a/t),r,s);if(l*a){const u=c-e-1;this.idx.push(c-1,c,u,u,u-1,c-1)}}return o}mesh(e){const t=new Gt;return t.setAttribute("position",new kt(this.pos,3)),t.setAttribute("base",new gh(this.col,4,!0)),t.setIndex(this.idx),new bt(t,e)}}const Qe=15003135,ii=2368311;function e1(){const r=Ut(459371),s=new Float32Array(2097152),o=new Float32Array(2097152),a=new Float32Array(2097152);function l(h,f){const g=Float32Array.from({length:h**3},r),v=new Uint16Array(129),m=new Float32Array(128);for(let O=0;O<128;O++){const E=h*O/128,y=E-Math.floor(E);v[O]=Math.floor(E),m[O]=y*y*(3-2*y)}const p=new Float32Array(h+1);for(let O=0;O<128;O++)for(let E=0;E<128;E++){const y=v[O]*h*h,w=(v[O]+1)%h*h*h,A=v[E]*h,N=(v[E]+1)%h*h,R=m[E],S=m[O];for(let b=0;b<h;b++){const L=g[y+A+b]*(1-R)+g[y+N+b]*R,B=g[w+A+b]*(1-R)+g[w+N+b]*R;p[b]=L+(B-L)*S}p[h]=p[0];const _=O*16384+E*128;for(let b=0;b<128;b++){const L=v[b];s[_+b]+=f*(p[L]+(p[L+1]-p[L])*m[b])}}}function c(h,f){const g=128/h,v=g*1.04,m=1/(v*v);a.fill(1);for(let p=0;p<h;p++)for(let O=0;O<h;O++)for(let E=0;E<h;E++){const y=(E+r())*g,w=(O+r())*g,A=(p+r())*g;for(let N=Math.ceil(A-v);N<=A+v;N++){const R=(N-A)*(N-A);for(let S=Math.ceil(w-v);S<=w+v;S++){const _=(S-w)*(S-w)+R;if(_>v*v)continue;const b=(N&127)*16384+(S&127)*128;for(let L=Math.ceil(y-v);L<=y+v;L++){const B=b+(L&127),W=((L-y)*(L-y)+_)*m;a[B]>W&&(a[B]=W)}}}}for(let p=0;p<2097152;p++)o[p]+=f*(1-Math.sqrt(a[p]))}l(5,.51),l(10,.27),l(21,.15),l(44,.07),c(8,.59),c(16,.28),c(33,.13);const u=new Uint8Array(2097152*2);for(let h=0;h<2097152;h++)u[h*2]=Math.round(255*s[h]),u[h*2+1]=Math.round(255*o[h]);const d=new ou(u,128,128,128);return d.format=Zs,d.wrapS=d.wrapT=d.wrapR=Lr,d.minFilter=In,d.magFilter=on,d.generateMipmaps=!0,d.needsUpdate=!0,d}const Pl=`
varying vec3 direction;
void main(){
  vec2 d=position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  direction=(vec4(d,-1.,0.)*viewMatrix).xyz;
  gl_Position=vec4(position.xy,0.,1.);
}`,t1=Ri+uc+dc+`
void main(){
  float angle=(gl_FragCoord.x/512.-.5)*6.28318530718;
  vec3 delta=vec3(0.,sin(angle),cos(angle));
  float sum=0.;
  for(int i=0;i<12;i++){
    float r=.021+.0125*float(i);
    vec3 side=normalize(cross(lightDir,vec3(0.,1.,0.)));
    vec3 p=normalize(lightDir+(side*delta.z+cross(side,lightDir)*delta.y)*r);
    vec2 cloud=highCloud(p);
    sum+=smoothstep(.386,.592,cloud.x)*(.65+.55*cloud.y);
  }
  float gap=1.-smoothstep(.193,.634,sum/12.);
  gl_FragColor=vec4(gap,0.,0.,1.);
}
`,n1=Ri+uc+`
uniform highp sampler3D weatherField;
varying vec3 direction;

vec2 field(vec3 p,float lod){return textureLod(weatherField,p,lod).rg-.5;}
vec3 rotateField(vec3 p){return vec3(.8*p.x+.6*p.z,p.y,.8*p.z-.6*p.x);}

// Distances and heights are in metres relative to the summit. Layers of
// remote rock intersect the view at different depths. A mountain cuts off
// the march behind it, never the cloud moving between it and the viewer.
vec4 mountains(vec3 eye,vec3 d,out float limit){
  float sun=eastward(d);
  limit=3100.;
  float below=1.-smoothstep(-.035,.003,d.y);
  vec3 haze=mix(horizonLight(d),vec3(.554,.515,.677)+vec3(.36,.047,-.156)*pow(sun,6.),below);
  haze=mix(haze,horizonLight(d)*.83,skyWeights.z);
  vec4 bg=vec4(haze*below,below);
  if(d.y<-.32)return bg;
  for(int i=0;i<3;i++){
    float k=float(i);
    float radius=i==0?2880.:(i==1?1250.:570.);
    vec2 heading=normalize(d.xz);
    float projected=dot(eye.xz,heading);
    float dist=(sqrt(radius*radius-dot(eye.xz,eye.xz)+projected*projected)-projected)/length(d.xz);
    vec2 q=(eye.xz+dist*d.xz)/radius;
    float spread=fbm(q*3.18+19.38*k);
    float spine=fbm(q*12.6-13.27*k);
    float tooth=fbm(q*42.31+13.7*k);
    float ridge=(spread-.474)*(.113+.117*k)+(.052+.021*k)*(spine-.47)
       +.018*(tooth-.5)+.002*noise(q*154.)-.018-.052*k-.012*k*k;
    ridge-=(.013+.022*k)*pow(sun,13.);
    if(i==1){
      ridge+=.023+.041*exp(-45.*(q.y+.227)*(q.y+.227))+.024*exp(-59.*(q.y-.34)*(q.y-.34));
    }
    if(i==2){
      float saddle=q.y+.38;
      float rise=q.y-.56;
      ridge+=.022-.037*pow(sun,22.)+.071*exp(-34.*saddle*saddle)+.041*exp(-41.*rise*rise);
    }
    // A snow-striped volcanic summit above the rolling inversion.
    float peak=length(q-vec2(-.31,-.951));
    float alpine=.084*exp(-10.1*peak)+.009*spine+.004*tooth;
    if(i==1&&peak<.37)ridge=mix(max(ridge,alpine-.017),ridge,smoothstep(.15,.37,peak));
    float h=ridge-(eye.y+d.y*dist)/radius;
    float cover=smoothstep(-.00091,.00091,h);
    vec3 shade=mix(vec3(.642,.519,.626),vec3(.238,.251,.404),k*.48);
    shade+=vec3(.235,.067,.007)*pow(sun,4.)+vec3(.043,.006,-.031)*pow(sun,32.);
    float gully=fbm(q*49.+vec2(d.y*37.,d.y*19.));
    float slope=fbm(q*vec2(27.,46.)+vec2(31.,47.)*h+gully*.42);
    shade+=vec3(.141,.098,.067)*(slope-.5)*(.19+k)+vec3(.17,.117,.089)*smoothstep(.57,.84,gully)*exp(-63.*max(0.,h));
    shade=mix(shade,haze,.48*(1.-exp(-max(0.,h)*13.)));
    shade=mix(shade,shade*vec3(.8,1.16,1.25),skyWeights.x*.8);
    shade=mix(shade,vec3(.351,.319,.511)+.052*gully+vec3(.155,.018,.015)*pow(sun,5.)-.076*k,skyWeights.y);
    vec3 dark=mix(vec3(.128,.153,.274),vec3(.031,.056,.137),k*.5);
    shade=mix(shade,dark+vec3(.031,.038,.064)*(gully-.32)
      +vec3(.075,.084,.153)*(1.-skyWeights.w)+vec3(.135,.041,.021)*pow(sun,4.)*(1.-skyWeights.w),skyWeights.z);
    float face=abs(q.x+.31);
    float flute=fbm(q*141.+vec2(sign(q.x+.31)*(-108.),-16.)*h+.64*slope+.54*tooth);
    flute+=.29*(noise(q*418.+face*5.+31.*h)-.5);
    float cap=(1.-smoothstep(.0,.061,max(0.,h)))*smoothstep(.38,.62,.63*flute+.37*slope);
    shade+=skyWeights.w*(vec3(.235,.268,.32)*cap+.036*(tooth-.4));
    shade=mix(shade,vec3(.155,.221,.343),skyWeights.w*(.17+.4*exp(-k*2.)));
    bg=mix(bg,vec4(shade,1.),cover);
    if(cover>0.)limit=mix(limit,dist,cover);
  }
  return bg;
}

// Low frequencies describe the broad swells. Two faster, rotated octaves
// cut small cavities and curls into the outer skin. The altitude term
// makes the deck close up below the shadowed troughs.
float body(vec3 p,float lod){
  vec2 mainForm=field(p/359.,lod);
  float mass=field(rotateField(p)/973.+.146,lod).r;
  return .81*mainForm.r+.762*mainForm.g+.655*mass-(p.y+105.)*.0077;
}
float density(vec3 p,float lod){
  float form=body(p,lod);
  if(form<-.19)return form;
  vec3 q=rotateField(p);
  vec2 fine=field(q/114.+vec3(-.0017,.00146,.0012)*clock,lod+.54);
  vec2 ice=field(p.zxy/33.+vec3(-.0022,.0033,-.001)*clock,lod+1.32);
  return form+.369*fine.g+.119*fine.r+.158*ice.g+.074*ice.r;
}
float occupied(float f){return smoothstep(-.023,.134,f);}
float insolation(vec3 p,float f,float lod){
  vec3 dir=normalize(mix(lightDir,vec3(-.79,.41,-.46),skyWeights.z));
  float n=density(p+dir*3.9,lod);
  float depth=occupied(n)*.53
    +occupied(body(p+dir*13.,lod))*.91
    +occupied(body(p+dir*33.,lod+.4))*1.33
    +occupied(body(p+dir*74.,lod+.8))*1.86
    +occupied(body(p+dir*147.,lod+1.1))*2.1;
  return exp(-depth)*(.89+clamp(4.96*(f-n),-.672,.714));
}

vec4 deck(vec3 eye,vec3 d,vec4 bg,float limit){
  float down=-d.y;
  if(down<.004)return bg;
  float forward=eastward(d),lobe=pow(forward,9.),glow=pow(forward,53.);
  float end=min(limit,(eye.y+168.)/down);
  float start=max(0.,(eye.y+22.)/down);
  if(end<=start)return bg;
  vec3 wind=vec3(lee.x,0.,lee.y)*1.36*clock;
  float sunlight=transmission();
  vec3 base=vec3(.165,.208,.381)+vec3(.074,.007,.029)*lobe;
  vec3 top=vec3(.496,.524,.732)+vec3(.161,.016,-.082)*lobe;
  vec3 distant=vec3(.62,.564,.701)+vec3(.164,.007,-.097)*lobe+vec3(.215,.067,-.143)*glow;
  float dusk=skyWeights.y,night=skyWeights.z,late=skyWeights.w;
  float west=forward*forward;
  base=mix(base,vec3(.153,.168,.337)+vec3(.083,.008,.027)*west,dusk);
  top=mix(top,vec3(.508,.466,.659)+vec3(.221,-.025,-.13)*west,dusk);
  distant=mix(distant,horizonLight(d)*.83,max(dusk,night));
  base=mix(base,mix(vec3(.091,.107,.234),vec3(.068,.098,.177),late),night);
  top=mix(top,mix(vec3(.319,.323,.523),vec3(.224,.303,.454),late),night);
  vec3 directColor=mix(vec3(1.,.571,.24),vec3(.893,.96,1.),skyWeights.x);
  directColor=mix(directColor,vec3(1.,.437,.216),dusk);
  vec3 light=directColor*(.573+.472*lobe+.417*glow)*sunlight;
  // A layer of warm light retreats to the highest billows as the sun sets.
  float retreat=smoothstep(.438,.572,solarTime);
  vec3 alpenglow=vec3(.41,.17,.055)*dusk*(1.-night)*(.55+.45*west);
  vec3 fill=vec3(.13,.191,.281)*night;
  vec3 skylobe=mix(vec3(.123,.15,.195),vec3(.048,.078,.152),night);
  vec3 lining=mix(vec3(.994,.804,.583),vec3(.631,.79,1.),skyWeights.x);
  lining*=sunlight*(.049+.28*lobe+.18*glow);
  vec3 shadeTone=mix(vec3(.111,.089,.071),vec3(.044,.053,.073),night);
  // Concentric sample shells in eye space. Unlike planes parallel to the
  // deck, they don't slice a mountain's shadow into horizontal stripes.
  const float ring=1.016;
  vec3 radiance=vec3(0.);
  float through=1.;
  float t=pow(ring,floor(log(start+46.)/log(ring)))-46.;
  for(int i=0;i<130;i++){
    if(t>=end||through<.003)break;
    float stepLen=min((ring-1.)*(t+46.),end-t);
    float dist=t+stepLen*.5;
    vec3 p=eye+d*dist-wind;
    float lod=clamp(log2(max(1.,dist*.0041)),0.,3.3);
    float f=density(p,lod);
    float optical=occupied(f)*smoothstep(25.,44.,-p.y);
    if(optical>.0004){
      float direct=insolation(p,f,lod);
      float height=smoothstep(-154.,-42.,p.y-.37*f*74.);
      // Broad overhangs occlude the sky. Near-field density gradients
      // carve finer rolls into the lit rim without a screen-space filter.
      float overhead=body(p+vec3(0.,23.,0.),lod+.36);
      float above=density(p+vec3(0.,5.,0.),lod);
      float open=1.-smoothstep(-.245,.123,overhead);
      float lift=smoothstep(-.068,.147,f-above);
      vec3 bounce=mix(base,top,height*.91);
      bounce+=skylobe*(open*lift-.26)-shadeTone*(1.-open)*(.63+.37*height);
      float edge=1.-smoothstep(-.06,.14,f);
      vec3 skylight=fill*(.45+.55*height)*direct;
      float cap=smoothstep(.36,.92,height-.22*retreat+.14*edge);
      bounce+=alpenglow*cap*(.44+.66*open);
      bounce+=lining*edge*open*(.29+.71*lift)*(.38+.62*direct);
      vec3 c=bounce+light*direct*(.856+.639*edge);
      c+=night*vec3(.058,.067,.083)*(open*lift+.42*direct-.25);
      c+=vec3(.148,.054,.017)*glow*(1.-night)+skylight;
      c+=vec3(.231,.124,.018)*glow*edge*sunlight;
      c+=vec3(.116,.043,.006)*height*sunlight*(.42+.58*lobe);
      c=mix(c,distant,1.-exp(-dist*(.00036+.00036*smoothstep(420.,1820.,dist))));
      vec3 hot=max(vec3(0.),c-.787);
      c=min(c,vec3(.787))+.246*(1.-exp(-4.07*hot));
      float a=1.-exp(-optical*.28*stepLen);
      radiance+=through*c*a;
      through*=1.-a;
    }
    t+=stepLen;
  }
  return vec4(radiance+bg.rgb*through,1.-through*(1.-bg.a));
}

// Frayed sheets of spindrift well below the brink move across the denser
// layer. Their opacity remains low enough to see the moving cloud tops.
vec3 raggedFog(vec3 eye,vec3 d,vec3 color,float limit){
  float down=-d.y;
  if(down<.036)return color;
  float light=pow(eastward(d),7.);
  vec3 glow=mix(vec3(.776,.779,.927),vec3(.987,.777,.693),light);
  glow=mix(glow,vec3(.177,.243,.384),skyWeights.z);
  float veil=0.;
  for(int i=0;i<10;i++){
    float t=(eye.y+11.+float(i)*3.15)/down;
    if(t>min(limit,294.))break;
    vec3 p=eye+d*t-vec3(lee.x,0.,lee.y)*1.86*clock;
    vec2 w=field(p*vec3(.0056,.015,.0081),0.);
    vec2 fibre=field(rotateField(p)*vec3(.019,.051,.027)+.002*clock,0.);
    float eddy=w.r+.42*w.g+.38*fibre.r+.25*fibre.g;
    float layer=1.-abs(4.65-float(i))*.209;
    veil+=smoothstep(.134,.326,eddy)*layer*smoothstep(27.,73.,t)*(1.-smoothstep(193.,294.,t));
  }
  return mix(color,glow,(1.-exp(-.152*veil))*smoothstep(.036,.118,down));
}
void main(){
  vec3 d=normalize(direction);
  if(d.y>.127){gl_FragColor=vec4(0.);return;}
  vec3 eye=vec3(cameraPosition.x,max(-9.,cameraPosition.y-11.),cameraPosition.z);
  float limit;
  vec4 bg=mountains(eye,d,limit);
  vec4 color=deck(eye,d,bg,limit);
  color.rgb=raggedFog(eye,d,color.rgb,limit);
  gl_FragColor=color;
}`;function i1(n,e,t,i){const r=e1(),s=new vn(2,2,{depthBuffer:!1}),o=new Ge,a=new vn(512,1,{depthBuffer:!1,wrapS:Lr}),l={cloudView:{value:s.texture},cloudPixel:{value:o},slits:{value:a.texture}},c=new ka,u=new bt(new Hn(2,2),new xt({uniforms:{...i,clock:e,clearing:t,weatherField:{value:r}},vertexShader:Pl,fragmentShader:n1,depthTest:!1,depthWrite:!1}));u.frustumCulled=!1,c.add(u);const d=new ka,h=new bt(u.geometry,new xt({uniforms:{...i,clock:e,clearing:t},vertexShader:Pl,fragmentShader:t1,depthTest:!1,depthWrite:!1}));h.frustumCulled=!1,d.add(h);function f(v,m){o.set(1/v,1/m);const p=Math.min(.78,Math.sqrt(870400/(v*m)));s.setSize(Math.max(1,Math.round(v*p)),Math.max(1,Math.round(m*p)))}function g(v,m=!0){const p=n.getRenderTarget();try{m&&(n.setRenderTarget(a),n.render(d,v)),n.setRenderTarget(s),n.render(c,v)}finally{n.setRenderTarget(p)}}return{uniforms:l,resize:f,draw:g}}function r1(n){const e=Ut(6425),t=[],i=[],r=[];for(let a=0;a<135;a++){const l=e()*Math.PI*2,c=34+e()*39,u=c*Math.cos(l),d=c*Math.sin(l);if(Za(u,d)<6||ji(u,d)>-6||u>28&&d<48&&d>-32||u<-11&&u>-31&&d<-46)continue;const h=t.length/3,f=6+9*e(),g=.37+e()*1.15,v=pn(u+f*.46,d-f*.195)-pn(u-f*.46,d+f*.195);if(!(Math.abs(v)>.34*f))for(let m=0;m<=5;m++)for(let p=0;p<=24;p++){const O=p/24,E=m/5,y=f*(O-.5),w=u+y*.92+.46*E,A=d-y*.39;t.push(w,pn(w,A)+E*g-.085,-A),i.push(O,E,a);const N=h+m*25+p;p*m&&r.push(N-26,N-25,N,N,N-1,N-26)}}const s=new Gt;s.setAttribute("position",new kt(t,3)),s.setAttribute("sheet",new kt(i,3)),s.setIndex(r);const o=new bt(s,new xt({transparent:!0,depthWrite:!1,side:Jt,uniforms:{clock:n},vertexShader:`
      attribute vec3 sheet;
      varying vec3 drift;
      varying float distanceToEye;
      void main(){
        drift=sheet;
        distanceToEye=length(position-cameraPosition);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:Ri+`
      varying vec3 drift;
      varying float distanceToEye;
      void main(){
        float u=drift.x,v=drift.y,t=clock*.39+drift.z*17.3;
        vec2 q=vec2(u*4.-t*1.7,v*1.46+drift.z*5.);
        float curl=fbm(q+vec2(.14*t,.39*noise(q*1.73)));
        float streak=noise(q*vec2(1.6,6.)+curl*1.4);
        float edge=sin(3.14159*u)*smoothstep(.0,.22,v)*(1.-smoothstep(.21,.94,v));
        float gust=smoothstep(.32,.86,noise(vec2(t*.59,drift.z)));
        float w=smoothstep(.24,.86,curl*.82+streak*.35-.21*v);
        gl_FragColor=vec4(.586,.694,.905,.39*edge*gust*w*smoothstep(1.,7.,distanceToEye));
      }`}));return o.renderOrder=5,o}const{sin:Un,cos:ri,PI:Vr}=Math,Ps=2*Vr,Zt=13933384,jn=3425346,Ar=3416874,Ei=10971199,Si=7684138,Tu={z:1.714,y:1.151,halfWidth:.508,halfDepth:.238};function Au(n,e,t,i){const r=(s,o,a,l,c)=>n.tube([0,e,t+s*i],[0,e,t+(s+a)*i],i*o,l,36,i*o,c);r(0,1,.12,jn,6),r(.11,.966,.046,Zt,13),r(.154,.89,.05,ii,6),r(.2,.154,.128,Zt,13);for(let s=0;s<6;s++){const o=s*Vr/3,a=(l,c)=>[i*(l*Un(o)+c*ri(o)),e+i*(l*ri(o)-c*Un(o)),t+.24*i];n.tube(a(.08,0),a(.67,0),.054*i,Zt,8,.155*i,13);for(const l of[-1,1])n.tube(a(.28,0),a(.61,.332*l),.056*i,Zt,6,.033*i,13)}}function s1(n,e,t){const r=a=>(...l)=>{for(let c=1;c<l.length;c++){const[u,d,h]=l[c-1],[f,g,v]=l[c],m=(p,O)=>[a+(50-p)*.00175,t+(50-O)*.00175,e];n.tube(m(u,d),m(f,g),h*.00175,15052370,8,v*.00175,13)}},s=r(.274);s([12,19,2],[50,18,3],[83,16,4]),s([19,31,2],[75,29,3.6]),s([5,44,2],[51,43,3],[94,40,4]),s([53,3,5.6],[46,25,4],[36,43,4.6],[22,58,4],[2,70,.6]),s([60,34,2],[75,52,4],[96,63,5.4]),s([30,59,2],[69,57,3.9]),s([18,75,2],[81,73,4.2]),s([50,49,5.2],[50,92,4],[49,98,.7]);const o=r(-.274);o([25,5,5.4],[16,19,3.6],[8,28,2]),o([4,22,1.1],[13,30,4.3],[18,38,3]),o([36,19,4.8],[22,39,3.4],[10,53,2]),o([4,54,4.3],[37,49,2.7]),o([30,39,1.4],[40,56,4.1]),o([22,53,4.7],[22,91,3.6],[21,97,.6]),o([11,63,4.2],[7,78,3],[2,86,.7]),o([30,62,1.6],[39,79,4.3]),o([47,23,4.6],[48,89,3.6],[47,94,.7]),o([48,26,2.4],[91,23,4.1],[91,87,4.5],[88,92,4.7],[77,85,.7]),o([70,4,5],[68,36,4.4],[64,53,3.3],[51,69,.8]),o([68,44,1.6],[79,56,3.4],[84,67,4.2])}function o1(n){const{y:e,z:t,halfWidth:i,halfDepth:r}=Tu;n.box(0,e-.296,t,2*i,.029,2*r,1249049);for(const o of[-1,1])n.box(0,e-.159,t+o*r,2*i+.018,.265,.018,2693920,4),n.box(o*i,e-.159,t,.018,.265,2*r,2694173,4);const s=[[.014,-.078],[.014,-.028],[.009,-.019],[-.012,-.019],[-.016,-.026],[-.017,-.078]];for(let o=0;o<7;o++){const a=(l,c)=>{const[u,d]=s[c%s.length];return[l*i,e+d,t+(o-3)*r*2/7+u-d*.21]};for(const[l,c]of[6765351,12088898,o%2?12420432:11630669,Ei,5387050,Ar].entries())n.quad(a(-1,l),a(1,l),a(1,l+1),a(-1,l+1),c,4)}for(const o of[-1,1]){n.box(0,e-.056,t+o*(r+.042),2*i,.056,.084,Si,4),n.box(o*(i+.048),e-.056,t,.096,.056,2*r+.168,Si,4),n.box(0,e-.014,t+o*(r+.042),2*i,.028,.085,Ei,4),n.box(o*(i+.048),e-.014,t,.096,.028,2*r+.17,Ei,4),n.box(0,e-.067,t+o*(r+.085),2*i,.006,.003,Zt,13);for(const a of[-1,1]){const l=o*(i+.048),c=t+a*(r+.042);n.box(l,e-.041,c,.103,.093,.093,jn,6),n.box(l-o*.064,e-.042,c+a*.043,.037,.084,.007,jn,6),n.tube([l,e+.002,c],[l,e+.01,c],.012,Zt,12,.007,13);for(const u of[l,l-o*.063])n.tube([u,e-.042,c+a*.044],[u,e-.042,c+a*.053],.011,Zt,10,.008,13)}}}function Yt(n,e,t,i,r,s,o,a){n.grid(32,13,(l,c)=>{const u=l*Ps,d=c*Vr,h=Un(d)*(1+.086*ri(3*u+a)+.057*Un(7*u-a)),f=ri(d)*(c>.5?.63:1)+.117*h*Un(4*u+a);return[e+r*h*ri(u),t+o*f,i+s*h*Un(u)]},Qe,9)}function a1(n){const{z:e,y:t}=Tu,i=e+.261,r=t-.274;for(const s of[-1,1]){const o=s*.447;for(const a of[-1,1]){const l=e+a*.164,c=a>0?.321:.464;n.box(o,c+.024,l,.157,.056,.15,5590871,5),n.box(o,(c+.709)/2,l,.103,.709-c,.112,Si,3),n.box(o,c+.073,l,.121,.069,.124,jn,6),n.box(o,c+.106,l,.124,.01,.127,Zt,13)}n.box(o,.586,e,.066,.064,.42,Ar,4)}n.box(0,.574,e+.163,.844,.049,.043,Si,4),n.box(0,.659,e,1.134,.071,.592,Si,4),n.box(0,.691,e,1.123,.018,.579,Ei,4),n.box(0,.708,e,1.084,.031,.545,Ar,4);for(const s of[-1,1])n.box(0,1.044,e+s*.262,1.112,.057,.048,Ar,4),n.box(s*.532,1.044,e,.048,.057,.476,Ar,4);for(const s of[-1,1]){n.box(0,r,e+s*.247,1.047,.336,.028,8668710,4),n.box(.51*s,r,e,.032,.335,.496,Si,4);for(const o of[-1,1]){n.box(0,r+o*.139,e+s*.269,.98,.025,.019,Ei,4),n.box(.532*s,r+o*.139,e,.018,.025,.454,Ei,4),n.box(0,r+o*.124,e+s*.264,.926,.006,.007,Zt,13),n.box(s*.496,r,e+o*.231,.094,.352,.093,Si,3),n.box(s*.456,r,e+o*.267,.021,.298,.022,Ei,3);for(const a of[-1,1]){const l=r+.128*a;n.box(s*.503,l,e+o*.24,.098,.105,.093,jn,6),n.box(s*.425,l+a*.027,e+o*.281,.074,.051,.011,jn,6);for(const c of[.421,.503])n.tube([c*s,l+.025*a,e+o*.285],[c*s,l+.025*a,e+o*.295],.012,Zt,10,.006,13);n.tube([s*.55,l,e+o*.238],[s*.561,l,e+o*.238],.012,Zt,10,.008,13)}}for(const o of[-1,1]){const a=e+o*.077;n.tube([s*.525,r+.035,a],[s*.545,r+.035,a],.034,jn,16,.031,6),n.tube([s*.54,r+.035,a],[s*.572,r+.035,a],.013,Zt,10,.012,13)}n.grid(30,8,(o,a)=>{const l=o*Ps,c=.009*Un(Ps*a);return[s*(.564+.009*ri(a*Ps)),r-.005+(.042+c)*Un(l),e+(.094+c)*ri(l)]},jn,6)}Au(n,r,i-.002,.105),s1(n,i+.002,r);for(const s of[.711,1.039])for(let o=-8;o<=8;o++)for(const a of[.016,.023]){const l=c=>[o*.051+a*ri(c),s-.008+a*Un(c),e+(s<1?.277:.288)];for(let c=0;c<7;c++)n.tube(l(c*Vr/7),l((c+1)*Vr/7),.0015,Zt,4,.0015,13)}o1(n),Yt(n,.556,t,e-.038,.068,.296,.071,.7),Yt(n,-.555,t,e-.086,.064,.239,.058,4),Yt(n,.251,t,e-.283,.347,.05,.054,1),Yt(n,-.329,t,e-.268,.241,.048,.033,5),Yt(n,-.439,t,e+.28,.166,.058,.048,2),Yt(n,.445,t,e+.277,.136,.05,.03,4),Yt(n,-.556,t,e+.126,.029,.045,.021,2),Yt(n,.308,t,e+.291,.051,.024,.018,5)}const c1=[5.38,11.6,17.6,23.6,26.6],l1=[26.92,31.88,36.96,40.84],Go=(n,e)=>n.map(t=>"abs("+e+"-"+t.toFixed(3)+")").reduce((t,i)=>"min("+t+","+i+")");`${Go(l1,"p.x")}${Go(c1,"a.y")}${Go([29.38,29.79,31.48],"a.y")}`;const{sin:Ws,cos:zs,PI:Wr}=Math,qs=Wr*2,Ll=3747897,Il=16235876,u1=14296603;function Ho(n,e,t,i,r,s,o,a=Qe,l=9,c=12){n.grid(c,Math.max(5,c/2),(u,d)=>{const h=Ws(Wr*d);return[e+r*h*zs(u*qs),t-s*zs(Wr*d),i+o*h*Ws(u*qs)]},a,l)}function d1(n,e,t,i,r,s=!1){const o=n.grid(e,t,r,s?255:0,i);for(let a=0;a<=t;a++)for(let l=0;l<=e;l++){const c=4*(o+l+a*(e+1));n.col[c]=Math.round(l/e*255),n.col[c+1]=Math.round(a/t*255)}}function h1(n,e,t,i,r,s){const o=t-s-r*1.37;n.tube([e,t,i],[e,o+r*1.28,i],.012,Ll,6,.012,6),d1(n,28,42,34,(a,l)=>{const c=r*(.647+.35*Ws(Wr*l)**.63+.018*zs(38*Wr*l));return[e+c*Ws(qs*a),o+r*2.4*(l-.5),i+c*zs(qs*a)]});for(const a of[-1,1]){const l=o+a*r*1.24;n.lathe(e,l,i,[[-.09*r,.69*r],[.09*r,.69*r,Ll,6],[.114*r,.72*r,Il,13]],20)}n.tube([e,o-r*1.3,i],[e,o-r*1.62,i],r*.06,Il,8,r*.043,13),n.tube([e,o-r*1.59,i],[e,o-r*2.12,i],r*.063,u1,10,r*.16,32)}const{sin:Jn,cos:Zn,PI:f1,abs:Ul,pow:p1}=Math,Yn=2*f1,Vo=(n,e)=>.45*Jn(2.16*n+.4*e)+.31*Jn(4.57*e+1.58*n)+.24*Zn(9.15*n-6.42*e);function qa(n,e,t,i,r,s,o){const a=[[0,-.038],[-.9,-.058],[-1.05,-.028],[-1.09,.19],[-1.03,.57],[-.85,.83],[-.44,.98],[0,1.04],[.48,.98],[.86,.8],[1,.54],[1.07,.17],[1,-.04],[0,-.038]],l=(c,u)=>{const[d,h]=a[Math.round(u*(a.length-1))],f=(2*c-1)*i,g=1-.23*se(.982,1,Ul(2*c-1)),v=Vo(f*1.22,d),m=Vo(f*7.1,d*3.78),p=h>0?h*s*g:h;return[f+.034*d*d*Math.sign(f)*se(.91,1,Ul(f/i)),e+o(f)+p+s*(.19*v+.066*m)-.055*p1(Math.max(0,Vo(f*3.4,d)),2)*(1-h),t+d*r*(1+.056*v+.022*m)]};n.grid(176,a.length-1,l,Qe,9);for(const c of[0,1])for(let u=0;u<a.length-1;u++)n.tri(l(c,u/(a.length-1)),l(c,(u+1)/(a.length-1)),[i*(c*2-1),e+o(i)+s*.26,t],Qe,9)}function m1(n,e,t,i=16){const r=n.col.length,s=Ut(7442),o=l=>e+3.29+.115*l*l,a=(l,c,u)=>[l,o(l)+u*Jn(c),t-.39+u*Zn(c)];for(let l=0;l<3;l++){const c=(u,d)=>{const h=-2.565+u*.019,f=h*14.5+l*Yn/3,g=a(h,f,.065),v=d*Yn/6-h*41;return d>=0&&(g[1]+=.067*Jn(v),g[2]+=.067*Zn(v)),g};for(let u=0;u<270;u++){n.tube(c(u,-1),c(u+1,-1),.071,[12486472,11763779,14857841][l],8,.071,7);for(let d=0;d<6;d++)n.tube(c(u,d),c(u+1,d),.009,d%2?16175505:13673319,3,.008,7)}}for(const l of[-1,1])for(let c=-3;c<=3;c++){const u=2.45*l,d=o(u)+c*.039;n.grid(40,5,(h,f)=>[u+Zn(h*Yn)*(.341+.021*Zn(f*Yn)),d+.021*Jn(f*Yn),t+Jn(h*Yn)*(.367+.021*Zn(f*Yn))],12749134,7)}for(const l of[-1.31,0,1.31]){const c=o(l),u=t-.396;n.tube([l,c,u],[l,c-.24,u],.067,12486985,12,.055,7),n.lathe(l,c,u,[[-.255,.072],[-.225,.106,14791018,7],[-.17,.115,12026694,7],[-.112,.062,14724711,7]],14);for(let d=0;d<130;d++){const h=s()*Yn,f=Math.sqrt(s()),g=.036+f*.155,v=[14659943,12552257,15122304,11565376][d%4];if(n.tube([l+.045*f*Zn(h),c-.223,u+.045*f*Jn(h)],[l+g*Zn(h)+.03,c-.575-.052*s(),u+g*Jn(h)],.011,v,4,.009,7),i===17)for(let m=n.col.length-1;m>=n.col.length-32;m-=8)n.col[m]=26}}for(const l of[-1.94,-.66,.66,1.94]){const c=o(l),u=l<0?-.042:.02;if(n.tube([l,c+.087,t-.49],[l,c-.155,t-.49],.023,Qe,5,.02,16),i===17)yu(n,l,c-.112,t-.497,1);else for(let d=0;d<4;d++){const h=l+u*d,f=c-.109-d*.121,g=t-.51-.027*d;n.quad([h-.106,f-.08,g],[h+.041,f+.014,g],[h+.14,f-.11,g-.035],[h-.019,f-.2,g-.035],Qe,i)}}i===17&&Eu(n,r)}const{sin:_r,cos:Os,max:Wo,min:g1,PI:bs}=Math;function sn(n,e,t,i,r,s,o,a,l=!0,c=!1){const u=e()*2*bs,d=(e()-.5)*.61,h=(e()-.5)*.71,f=s>.73?31:s>.34?17:s>.14?9:6,g=Array.from({length:f},(A,N)=>{const R=N*2*bs/f+u,S=(.91+.124*Os(3*R+u)+.077*_r(5*R-2*u)+.134*(e()-.5))/(Os(R)**4+_r(R)**4)**.2;return{x:S*Os(R),s:S*_r(R),crest:.82+.12*Os(R*2+u)+.104*e(),joint:e()**3*.32}}),v=(A,N,R,S=0)=>{const{x:_,s:b,crest:L,joint:B}=g[A%f],W=R*(1-B*(1-.64*N));return[t+s*(_*W+d*N),i+o*(N*(L+h*_)-.17*R*b)+S,r+a*(b*W+.14*N)]},m=[4472914,5722459,4868176,4078408,6575705][Math.floor(5*e())],p=s>.27?[[-1,.86],[.06,1],[.39,1.01],[.76,.89],[.917,.692],[.975,.42]]:[[-.94,.86],[.37,1],[.94,.6]],O=[t+d*s,i+o,r+.14*a];let E=[];for(const[A,N]of p){const R=g.map((S,_)=>v(_,A+.12*(e()-.5),N*(.9+.15*e())));if(c&&!E.length){const S=[t-d*s,i-o,r-.14*a];for(let _=0;_<f;_++)n.tri(R[(_+1)%f],R[_],S,m,5)}if(E.length)for(let S=0;S<f;S++){const _=(S+1)%f;n.quad(E[S],E[_],R[_],R[S],m,5)}E=R}for(let A=0;A<f;A++)n.tri(E[A],E[(A+1)%f],O,m,5);if(!l)return;const y=g1(.117,.16*o),w=[[0,1.02],[.26,1.027],[.48,1.014],[.64,.976],[.73,.946],[.765,.913],[.74,.859],[.5,.684]];n.grid(f,w.length-1,(A,N)=>{const R=Math.round(A*f),[S,_]=w[Math.round(N*(w.length-1))],{x:b,s:L}=g[R%f],B=.091*Wo(0,_r(A*bs*8+2*b))**2+.093*Wo(0,-L),W=v(R,_-B*S*S,S+.123*S*(-L+b*.65+.31*_r(A*20*bs)),y*(1.07-.49*S*S));return W[1]+=(i+o+y-W[1])*Wo(0,1-1.56*S),W},Qe,9)}const{sin:Yi,cos:Zi,PI:Ls}=Math,v1=2*Ls,Ts=9986883,Ji=4864305,Nn=13802324,Dl=8616305;function x1(n=!1){const e=new Vs,t=Ut(29144),i=l=>.425*(l/4.49)**4,r=(l,c,u,d,h,f,g)=>{e.tube([l,c,u],[l,c,u+g*.036],d,h,32,d,f)};for(const l of[-1,1]){const c=2.64*l,u=d=>[c-l*d*.046,d,0];e.lathe(c,0,0,[[-.37,.618],[.162,.579,Dl,5],[.27,.506,Dl,5],[.294,.44,Ji,6]],16,Ls/16),e.tube(u(.26),u(5.53),.369,Ts,52,.311,3),e.tube(u(.27),u(.979),.375,ii,44,.368,6);for(const d of[.321,.405,.937,1.012,5.015,5.074]){const h=d>4?.359:.391;e.tube(u(d-.021),u(d+.021),h,Ji,44,h,6);for(let f=0;f<12&&d===.937;f++){const g=f*Ls/6;e.tube([u(d)[0]+.364*Zi(g),d,.364*Yi(g)],[u(d)[0]+.401*Zi(g),d,.401*Yi(g)],.027,Nn,7,.02,13)}}e.grid(56,8,(d,h)=>{const f=d*v1,g=.36+.22*h;return[c+Zi(f)*g,.206+.174*Zi(h*1.65)+.022*Yi(7*f),Yi(f)*g]},Qe,9),e.box(l*2.93,4.434,0,.448,.135,.449,7489842,4),e.box(l*3.704,4.171,0,.135,.44,.458,Ji,6),e.box(l*3.629,4.171,0,.026,.42,.439,Nn,13);for(const d of[-1,1])r(3.695*l,4.171,d*.219,.043,Nn,13,d);e.lathe(l*2.405,5.006,0,[[0,.346],[.094,.48,Ji,6],[.16,.498,7686969,4]],16)}e.box(0,4.174,0,7.46,.395,.401,Ts,4),qa(e,0,0,3.748,.23,.104,()=>4.374),e.box(0,4.768,0,.441,.815,.384,Ts,3);for(const l of[-1,1]){e.box(0,4.778,l*.224,.766,.849,.107,Ji,6),e.box(0,4.778,l*.286,.716,.804,.04,Nn,13),e.box(0,4.778,l*.308,.66,.752,.032,2634037,6),r(0,4.773,l*.322,.258,Nn,13,l),r(0,4.773,l*.341,.236,ii,6,l);for(let c=0;c<6;c++){const u=c*Ls/3,d=(h,f,g)=>[Yi(u)*h+Zi(u)*f,4.773+Zi(u)*h-Yi(u)*f,l*g];e.tube(d(.027,0,.388),d(.172,0,.388),.015,Nn,6,.049,13);for(const h of[-1,1])e.tube(d(.073,0,.387),d(.149,.081*h,.387),.012,Nn,6,.008,13)}r(0,4.773,l*.383,.041,Nn,13,l);for(const c of[-1,1])for(const u of[-1,1])r(c*.277,4.773+u*.324,l*.314,.019,Nn,13,l)}for(const[l,c,u,d,h,f]of[[4.217,5.124,.323,.62,Ts,4],[4.31,5.443,.057,.73,Ji,6],[4.39,5.497,.041,.831,11433537,13],[4.49,5.535,.143,.935,ii,6]]){const g=(v,m,p)=>[v*l,c+i(v*l)+m*u,p*d*.5];for(let v=0;v<64;v++){const m=v/32-1,p=m+1/32;for(const O of[-1,1]){const E=O>0?1:0;e.quad(g(m,0,O),g(m,1,O),g(p,1,O),g(p,0,O),h,f),e.quad(g(m,E,-1),g(m,E,1),g(p,E,1),g(p,E,-1),h,f),v===0&&e.quad(g(O,0,-1),g(O,0,1),g(O,1,1),g(O,1,-1),h,f)}}}qa(e,0,0,4.52,.518,.367,l=>5.671+i(l));for(const l of[-1,1])for(let c=0;c<96;c++){const u=t()*8.86-4.43,d=5.683+i(u),h=(.426+t()*.061)*l;e.tube([u,d+.058,h],[u+.011,d-.032-.322*t()**3,h],.013+.016*t(),12768738,6,.002,16)}m1(e,0,0,17);const s=64-18.5;for(let l=0;l<e.pos.length;l+=3)e.pos[l]*=2.1/2.64,e.pos[l+1]=8.4+e.pos[l+1]*2.1/2.64,e.pos[l+2]=e.pos[l+2]*2.1/2.64-s;if(n)return e;const o=Ut(17634);for(const[l,c,u]of ql)Du(l,c,u)&&sn(e,o,l-12,8.4,c-18.5,u,1.27*u,.932*u);for(const l of[-1,1])for(let c=0;c<26;c++){const u=.181+.536*t(),d=(2.55+u+1.17*t())*l,h=s+(t()-.5)*4.37,f=(.63+1.13*t())*u;sn(e,o,d,8.4+.016,h,u,f,u*(.69+.6*t()),c%3!==1),sn(e,o,d+.323*u,8.4,h+.72*u,u*.64,f*.64,u*.61,c%4===2)}const a=Ut(386);for(const[l,c,u,d,h]of Xl)sn(e,a,l,8.4-.07,s+c,u,d,h),sn(e,a,l*.81,8.4-.05,s+c*.9,u*.43,d*.5,h*.61);return e}const{sin:Oi,cos:ei,PI:Xa}=Math,Fl=2*Xa,Bl=11762747,zo=11741723,wr=14986320;function M1(n){const e=n.col.length,t=s=>2.198+.126*s*s,i=1.082;for(let s=0;s<3;s++)n.grid(272,8,(o,a)=>{const l=(2*o-1)*1.016,c=Fl*(s/3+12*o),u=Fl*a-25*o;return[l,t(l)+.016*Oi(c)+.016*Oi(u),i+.016*ei(c)+.016*ei(u)]},[Bl,14199392,9658419][s],7);const r=Ut(610);for(const s of[-1,1]){const o=s*.984;n.tube([o,t(o),1.045],[o,t(o),1.124],.043,4665639,12,.035,6),n.tube([o,t(o),1.12],[o,t(o),1.141],.024,wr,10,.013,13);const a=.513*s,l=t(a);n.lathe(a,l,i,[[-.082,.026],[-.063,.04,15320715,7],[-.035,.03,Bl,7],[0,.02,14063704,7]],12);for(let c=0;c<44;c++){const u=c*2.4,d=.036+.028*r();n.tube([a+.022*Oi(u),l-.071,i+.022*ei(u)],[a+.016+d*Oi(u),l-.186-r()*.031,i+d*ei(u)],.005,c%2?15846786:13276760,4,.004,7);for(let h=n.col.length-1;h>=n.col.length-32;h-=8)n.col[h]=26}for(const c of[.247,.768]){const u=s*c,d=t(u);n.box(u,d-.033,i+.03,.022,.113,.005,Qe,17),n.box(u,d+.022,i+.012,.022,.005,.043,Qe,17),yu(n,u,d-.058,i+.031,.437)}}Eu(n,e)}function S1(n){for(const e of[-1,1]){const t=e>0,i=t?-.09:.064,r=1.068*e,s=t?1.183:1.163,o=(h,f,g=0)=>[r-.001*(h*ei(i)-f*Oi(i)),s+.001*(h*Oi(i)+f*ei(i)),1.168+.001*(g-.055*f-.091*e*h)],a=[[-155,-165],[155,-165],[155,-18],[0,44],[-155,-18]],l=14722912;for(let h=0;h<5;h++){const[f,g]=a[h],[v,m]=a[(h+1)%5];n.quad(o(f,g,-16),o(v,m,-16),o(v,m),o(f,g),9785643,4);for(const O of[-16,0])n.tri(o(f,g,O),o(v,m,O),o(0,-65,O),l,4);const p=(O,E)=>o(.937*O,.907*E-6,1);n.tri(p(f,g),p(v,m),o(0,-65,1),t?16042891:1517377,t?4:0)}const c=(h,f,g,v,m,p)=>n.tube(o(h,f,v),o(h,f,v+1),g*.001,m,32,g*.001,p);if(t)c(-76,-49,33,3,12461079,0);else{for(let h=0;h<24;h++){const f=(m,p)=>o(86+32*ei(m)-p*21*ei(m),-43+32*Oi(m),3),g=Xa*(h/24-.5),v=Xa*((h+1)/24-.5);n.quad(f(g,0),f(v,0),f(v,1),f(g,1),wr,13)}for(const[h,f,g]of[[-91,-48,10],[-45,-21,6],[-62,-58,4],[128,-62,5],[44,-26,4]])for(const v of[-1,1])n.tri(o(h-g*.62,f,3),o(h+g*.62,f,3),o(h,f+g*v,3),16768404,13)}const u=[[-139,-121],[-90,-102],[-52,-79],[-19,-43],[-9,-46],[6,-44],[19,-45],[54,-77],[88,-96],[140,-120]];for(let h=1;h<u.length;h++){const[f,g]=u[h-1],[v,m]=u[h];n.quad(o(f,-134,5),o(f,g,5),o(v,m,5),o(v,-134,5),t?2438472:4612227)}const d=[[-52,-79],[-25,-68],[-33,-84],[-9,-67],[-2,-77],[12,-62],[18,-73],[24,-67],[54,-77]];for(let h=1;h<d.length;h++){const[f,g]=d[h-1],[v,m]=d[h];n.tri(o(f,g,7),o(0,-45,7),o(v,m,7),Qe,17)}for(const[h,f,g]of[[-64,-115,76],[91,-101,46],[17,-133,119],[-101,-90,27]])n.quad(o(h-g,f,8),o(h,f+3,8),o(h+g,f,8),o(h,f-3,8),t?16772560:wr,t?17:13);c(0,0,14,2,5582114,6),c(0,0,10,4,wr,13),c(0,0,7,6,2758678,0),n.tube([r,1.327,1.122],[r,1.327,1.177],.011,3548447,12,.012,6),n.tube([r,1.327,1.171],[r,1.327,1.187],.019,wr,12,.01,13);for(const h of[-1,1]){const f=[r+h*.012,1.327,1.158],g=[r+h*.021,s+.052,1.181];n.tube(f,g,.0045,zo,6,.004,7),n.tube(g,o(0,0,9),.004,zo,6,.0045,7),n.tube(f,[r,1.34,1.158],.0045,zo,6,.004,7)}}}const Et=8539958,Dn=12419668,Ct=5782067,fn=4215637,ut=14000215,{sin:ht,cos:dt,PI:Nr,abs:bi}=Math,mt=Nr*2;function _1(n){const e=Ut(33772),t=(i,r)=>2.56+.936*Math.max(0,1-bi(i))**1.58+.116*bi(r)**4;for(const i of[-1,1]){const r=(s,o,a=0)=>[i*1.74*s,t(s,o)+a,1.49*o];for(const[s,o,a,l]of[[-.17,-.069,Ct,4],[-.069,.011,fn,6],[.011,.036,Dn,4],[.036,.11,ii,6]]){n.grid(22,24,(c,u)=>r(c,2*u-1,s),a,l),n.grid(3,28,(c,u)=>r(1,u*2-1,s+(o-s)*c),a,l);for(const c of[-1,1])n.grid(33,1,(u,d)=>r(u,c,s+(o-s)*d),a,l)}for(let s=-9;s<=9;s++){const o=s/9.93;for(let a=0;a<6;a++){const l=.47+.532*a/6,c=l+.532/6;n.tube(r(l,o,-.19),r(c,o,-.19),.057,Et,4,.057,4,Nr/4)}n.box(i*1.748,t(1,o)-.19,o*1.49,.016,.064,.063,Dn,6)}for(const s of[-1,1]){for(const[o,a,l,c]of[[-.25,-.19,Dn,4],[-.19,-.043,Et,4],[-.045,-.026,ut,13],[-.03,.079,fn,6]]){const u=s*1.525;n.grid(32,2,(d,h)=>[i*1.765*d,t(d,s)+o+h*(a-o),u],l,c);for(const d of[o,a])n.grid(32,1,(h,f)=>[i*1.765*h,t(h,s)+d,s*(1.485+.04*f)],l,c)}for(const o of[.06,.46,.96]){const a=t(o,s)-.106;n.tube([i*o*1.765,a,s*1.518],[i*o*1.765,a,s*1.544],.024,ut,10,.017,13)}}n.grid(48,78,(s,o)=>{const a=o*2-1,l=se(.912,1,s),c=se(.932,1,bi(a)),u=s*1.124-.074*l-.03*l*l,d=a*(1.084-.066*c),h=.043*ht(13*u+8*d)+.041*ht(11*d-6*u)+.019*dt(24*d+21*u)+.007*ht(129*d+20*u),f=t(Math.min(1,u),d)+.316+.069*u+h-.321*l*l-.252*c*c;return[i*u*1.74,f,d*1.49]},Qe,9);for(let s=0;s<103;s++){const o=e()*2-1,a=i*(1.743+e()*.052),l=o*1.49,c=t(1,o)+.08;n.tube([a,c+.047,l],[a,c-.033-.243*e()**4,l],.011+.013*e(),12244460,5,.002,16)}}n.box(0,3.758,0,.264,.294,3.33,fn,6);for(let i=0;i<5;i++){const r=(i-2)*.53;n.tube([-.48,3.929,r],[.48,3.929,r],.085,Et,16,.085,4);for(const s of[-1,1])n.tube([s*.448,3.929,r],[s*.496,3.929,r],.089,ut,16,.086,13);qa(n,4.005,r,.47,.09,.059,()=>0)}for(const i of[-1,1]){const r=i*1.14;for(const s of[-1,1]){const o=a=>[s*(a-.51),a+3.37,r+.064*s];n.tube(o(0),o(.982),.096,Et,4,.084,4,Nr/4),n.tube(o(.887),o(.999),.089,fn,4,.09,6,Nr/4),n.tube(o(.969),o(.975),.092,ut,4,.092,13,Nr/4)}n.box(0,3.51,1.395*i,.23,.526,.174,Ct,3),n.box(0,3.263,1.462*i,.636,.136,.152,Dn,4),n.box(0,3.806,i*1.667,.26,.226,.033,ii,6);for(let s=0;s<8;s++){const o=mt*s/8;n.tube([0,3.804,1.697*i],[.082*dt(o),3.804+.082*ht(o),1.698*i],.008,ut,6,.018,13)}}}function y1(n){const e=Ut(766),t=1.236,i=9589801,r=12198938;n.box(0,2.613,1.239,.139,.131,.393,Ct,4),n.box(0,2.606,1.417,.151,.139,.049,fn,6),n.tube([0,2.604,1.431],[0,2.604,1.454],.029,ut,12,.013,13);for(let o=0;o<2;o++)n.grid(24,8,(a,l)=>{const c=a*mt,u=l*mt,d=.045+.011*ht(u);return[o?d*dt(c):.011*dt(u),2.518-.063*o+d*ht(c),t+(o?.011*dt(u):d*dt(c))]},o?ut:fn,o?13:6);const s=[[.048,.025,ii,6],[.083,.09,ii,6],[.009,.106,i,6],[0,.114,i,6],[.004,.128,ut,13],[.016,.138,ut,13],[.029,.138,i,6],[.033,.13,ut,13],[.037,.125,ut,13],[.053,.115,fn,6],[.06,.117,ut,13],[.07,.111,i,6],[.146,.107,12815433,13],[.155,.111,i,6],[.16,.109,ut,13],[.183,.096,ut,13],[.206,.071,ut,13],[.218,.038,i,6],[.218,0,ut,13]];for(let o=1;o<s.length;o++){const[a,l]=s[o-1],[c,u,d,h]=s[o];n.grid(40,1,(f,g)=>{const v=mt*f,m=g?u:l;return[m*ht(v),2.203+(g?c:a),t+m*dt(v)]},d,h)}for(let o=0;o<12;o++){const a=o*mt/12,l=(c,u)=>[c*ht(a),u,t+c*dt(a)];n.tube(l(.105,2.308),l(.112,2.308),.015,i,8,.015,6),n.tube(l(.111,2.308),l(.12,2.308),.011,ut,8,.006,13)}n.lathe(0,2.182,t,[[0,.042],[.033,.05,fn,6],[.044,.048,ut,13],[.087,.03,Ct,6]],20);for(let o=0;o<3;o++)n.grid(127,18,(a,l)=>{const c=mt*o/3+27*a,u=mt*l-21*a,d=.016+.0014*dt(6*mt*l);return[.019*dt(c)+d*dt(u),2.211-.688*a,t+.019*ht(c)+d*ht(u)]},[10492691,16771264,13708830][o],7);n.lathe(0,1.436,t,[[0,.041],[.024,.057,r,7],[.048,.058,r,7],[.057,.061,i,6],[.067,.06,ut,13],[.072,.05,i,6],[.104,.041,r,7],[.112,.042,ut,13]],22);for(let o=0;o<4;o++)n.grid(24,6,(a,l)=>{const c=.046+.003*o+.006*ht(mt*l);return[c*ht(mt*a),1.449+.009*o+.006*dt(mt*l),t+c*dt(mt*a)]},o%2?11608596:r,7);for(let o=0;o<106;o++){const a=o*2.4,l=Math.sqrt(e()),c=.084*l,u=[l*.039*dt(a),1.448,t+l*.039*ht(a)],d=[c*dt(a)+.013,1.262-.039*e(),t+c*ht(a)];n.tube(u,d,.007,[14792311,11235133,16767644,13734996][o%4],4,.005,7)}}function E1(n){const e=new Vs,t=Ut(391);for(let a=0;a<3;a++)for(let l=-2;l<=2;l++){const c=l*.61;e.box(c,a*.207+.034,0,.601,.222,2.36+.12*t(),a===1?6706785:7497579,5)}e.box(0,.559,1.117,2.84,.106,.143,Ct,4);for(let a=0;a<4;a++){const l=1.238+a*.291,c=.614-.143*a,u=1.39+.059*a;e.box(0,c-.128,l,u,.242,.374,8023666,5),e.grid(54,19,(d,h)=>{const f=2*d-1,g=2*h-1,v=Math.max(bi(f),bi(g)),m=se(.796,1,v),p=.009*dt(8*f+4*g+a)+.004*ht(24*f-6*g),O=a===1||a===2?1-se(.063,.147,Math.hypot(bi(f*u/2)-.447,l+g*.184-1.55-(a-1)*.328)):0,E=.031+p+.058*f**4-.029*O;return[f*u*(.52-.023*m),c+E*(1-m)-.025*m,l+(.203-.019*m)*g]},Qe,9)}const i=Ut(46711);for(const a of[-1,1]){sn(e,i,a*1.163,.116,1.48,.378,.344,.29,!1),sn(e,i,a*.97,.063,1.861,.212,.228,.163,!1),Yt(e,a*1.108,.316,1.442,.409,.349,.182,2.4*a),Yt(e,a*.917,.186,1.676,.236,.302,.162,1.52*a),Yt(e,a*.865,.171,1.288,.237,.332,.341,2.24*a);for(let l=0;l<15;l++){const c=.024+i()**2*.074,u=a*(.826+i()*.52),d=1.79+.44*i();sn(e,i,u,.081,d,c,c*1.03,c*.74,!1)}}e.box(0,.684,0,2.793,.169,2.32,Ct,4);for(let a=0;a<14;a++)e.box(0,.803,(a-6.5)*.166,2.861,.086,.162,Et,4);e.box(0,1.79,-.093,1.857,1.94,1.767,Ct,3);for(const a of[-1,1]){e.box(.424*a,1.713,.808,.784,1.306,.043,16756549,12);for(let l=-3;l<=3;l++)e.box(.424*a+l*.12,1.703,.846,.018,1.212,.04,Ct,3);for(let l=0;l<=9;l++)e.box(a*.424,1.241+.113*l,.861,.786,.018,.045,Ct,4);e.box(a*.424,1.044,.873,.796,.365,.054,Et,3);for(let l=-2;l<=2;l++)e.box(a*.424+l*.142,1.037,.907,.136,.276,.03,Ct,3);for(const l of[0,1])e.box(a*(.036+.755*l),1.596,.901,.067,1.514,.076,Et,3);for(const l of[.876,1.218,2.31])e.box(a*.416,l,.919,.798,.062,.057,Dn,4);for(let l=-5;l<=5;l++){const c=l*.161-.093;e.box(.949*a,1.62,c,.055,1.682,.156,l%2?Et:Ct,3),a>0&&e.box(l*.169,1.62,-1.01,.161,1.682,.079,l%2?Ct:Et,3)}for(const l of[.944,1.27,2.23,2.405,2.511])e.box(a*1.01,l,-.09,.142,.093,2.14,Et,4),l>2.3&&e.box(0,l,a*1.029,2.516,.115,.173,Et,4);for(const l of[-1,1]){const c=1.008*a,u=l*.968;e.box(c,1.597,u,.179,1.811,.184,Dn,3);for(const d of[.929,2.19])e.box(c,d,u,.199,.108,.197,fn,6);for(let d=0;d<3;d++)e.box(c,2.332+.101*d,u,.316+d*.182,.089,.293+.126*d,d%2?Ct:Dn,4);e.box(c*1.31,.877,1.062*l,.114,1.048,.123,Ct,3),e.box(c*1.31,1.421,1.062*l,.144,.091,.139,fn,6),e.grid(16,7,(d,h)=>{const f=.106*ht(2.31*h);return[c*1.31+f*dt(d*mt),1.463+.063*dt(2.31*h)+.009*ht(d*mt*3)*h,1.062*l+f*ht(d*mt)]},Qe,9),e.box(a*.813,.897,1.091*l,.103,1.04,.107,Et,3);for(const d of[1.025,1.323])e.box(a*1.073,d,1.078*l,.619,.088,.092,Et,4);for(let d=0;d<3;d++)e.box(a*(1.318-.521*d),2.73,1.028*l,.122,.184,.244,Et,4)}for(const l of[1.025,1.323])e.box(a*1.313,l,0,.1,.089,2.447,Et,4);for(const[l,c,u]of[[1.31,1.356,.068],[1.272,.831,.172]])e.grid(18,46,(d,h)=>{const f=2*h-1,g=1-se(.82,1,bi(f)),v=u*g,m=.01*dt(h*23+a)+.005*ht(29*h-5*d);return[a*l+v*dt(d*mt),c+g*(u*.46+.036)*ht(d*mt)+m-.012*(1-g),2.284*(h-.5)]},Qe,9);Yt(e,a*.813,1.417,1.091,.081,.081,.051,3*a),Yt(e,a*1.173,1.362,1.078,.19,.055,.047,2+a),e.tri([-1.107,2.423,a*.987],[1.107,2.423,a*.987],[0,3.427,a*.987],Ct,3),e.box(0,2.652,a*1.078,1.834,.147,.193,Et,4),e.box(0,2.911,a*1.065,.18,.618,.193,Dn,3);for(const l of[-1,1])e.tube([0,2.71,a*1.146],[.74*l,3.024,a*1.146],.058,Et,4,.069,4)}_1(e),Au(e,2.971,1.185,.157);for(const a of[-1,1]){for(let l=0;l<5;l++){const c=.94+l*.079;e.tube([a*.067,c,.954],[a*.067,c,.961],.009,ut,8,.007,13)}e.tube([a*.064,1.177,.952],[a*.064,1.177,.978],.041,fn,16,.041,6),e.grid(23,6,(l,c)=>{const u=.048+.008*ht(mt*c);return[a*.064+u*dt(mt*l),1.138+u*ht(mt*l),.984+.008*dt(mt*c)]},ut,13)}for(const a of[-1,1])e.box(a*1.19,2.37,1.185,.464,.062,.063,Ct,4),h1(e,a*1.357,2.37,1.185,.168,.114);M1(e),S1(e),O1(e),a1(e);const r=e.col.length;y1(e);for(let a=r+3;a<e.col.length;a+=4)e.col[a]+=40;const s=zl(Us,Cr),o=n.pos.length/3;for(let a=0;a<e.pos.length;a+=3)n.pos.push(e.pos[a]+Us,e.pos[a+1]+s,e.pos[a+2]-Cr);for(const a of e.col)n.col.push(a);for(const a of e.idx)n.idx.push(a+o)}function O1(n){for(const e of[-1,1]){const t=.493*e,i=1.09;n.box(t,.961,i,.192,.238,.165,Et,4),n.box(t,1.093,i,.342,.033,.293,Dn,4),n.box(t,1.113,i,.287,.012,.297,16773854,17),n.quad([t-.14,1.119,i+.149],[t+.14,1.119,i+.149],[t+.083,1.03,i+.175],[t-.083,1.03,i+.175],16774636,17);for(const r of[-1,1])n.tube([t+r*.138,1.118,i+.15],[t+r*.081,1.03,i+.176],.008,12527894,5,.008,14);for(const r of[-1,1]){const s=(o,a)=>[t+r*(.046+.181*o)+a*.32,1.126+.066*o*o+.28*a,i+.082+.052*o+a];for(let o=0;o<9;o++){const a=o/9;n.tube(s(a,0),s(a+1/9,0),.004,5534539,5,.003);for(const l of[-1,1]){const c=.049*l*(1-.63*a);n.tri(s(a,0),s(a+.17,c),s(a+.117,0),l>0?4159309:7050842)}}for(let o=0;o<3;o++){const a=1.106-.047*o,l=t+r*(.1+o*.014),c=i+.151+o*.018;n.quad([l-.02,a,c],[l+.02,a,c],[l+.025,a-.056,c+.016],[l-.015,a-.043,c+.016],o%2?13772054:Qe,o%2?14:17)}}Ho(n,t,1.163,i,.146,.056,.134,16772305,17,24),Ho(n,t,1.241,i,.109,.052,.105,16774363,17,24),Ho(n,t,1.329,i,.054,.049,.052,16089365,0,16),n.tube([t,1.364,i],[t+.011*e,1.398,i],.005,5521450,6,.004);for(const r of[-1,1]){const s=[t+.064*e,1.418+.029*r,i+.021*r];n.tri([t,1.383,i],s,[t+.144*e,1.384,i+.017],r<0?4089395:7832380)}}}const{sin:Xt,cos:_i,PI:Bt,abs:kl}=Math,$n=6846347,Ot=3159621,vt=7491651,Gl=16759922;function b1(n){const r=(c,u,d)=>[41+d*Xt(c),13+u,43-d*_i(c)];n.lathe(41,13,43,[[-1,4.7],[.46,4.7,6775920,5],[.64,4.42,Ot],[4.26,4.42,6775920,5],[4.35,4.66,Ot],[4.69,4.66,$n],[4.76,4.55,Qe,9]],64);for(let c=0;c<10;c++)for(let u=0;u<46;u++){const d=(u+.5*(c%2))*2*Bt/46,h=d+.133,f=.66+c*.36,g=4.44+.033*Xt(u+c*2),v=[7367530,5525850,9143424,6579313,5789544][(u*7+c*13+u*c)%5],m=g+.052+.034*Xt(u*7.3+c*2.4),p=[r(d,f,4.4),r(h,f,4.4),r(h,f+.353,4.4),r(d,f+.353,4.4)],O=[r(d+.003,f+.023,m),r(h-.003,f+.023,m),r(h-.004,f+.323,m),r(d+.004,f+.323,m)];n.quad(O[0],O[1],O[2],O[3],v,5);for(let E=0;E<4;E++){const y=(E+1)%4;n.quad(p[E],p[y],O[y],O[E],E===2&&Xt(u*5+c)>.76?Qe:v,E===2&&Xt(u*5+c)>.76?9:5)}}const o=(c,u,d=4.54)=>r(c,4.7+d*Xt(u),d*_i(u)),a=.21;for(let c=0;c<32;c++){const u=a+c*(Bt*2-2*a)/32;n.grid(5,23,(d,h)=>o(u+d*(Bt*2-2*a)/32,h*Bt/2),c%3?$n:5924731,72);for(let d=0;d<16;d++)n.tube(o(u,d*Bt/32),o(u,(d+1)*Bt/32),.045,Ot,6)}for(let c=0;c<128;c++){const u=c*Bt/64;n.tube(r(u,4.51,4.62),r(u,4.51,4.704),.035,Ot,6),c%4===0&&(n.tube(r(u,4.51,4.66),r(u,4.51,4.74),.072,$n,8),n.tube(r(u,4.4,4.63),r(u,4.62,4.63),.059,Ot,6))}for(const c of[.095,.49,.94])for(let u=0;u<96;u++){const d=a+u*(2*Bt-2*a)/96;n.tube(o(d,c),o(d+(2*Bt-2*a)/96,c),.022,Ot,5)}n.grid(12,18,(c,u)=>o((c*2-1)*a,u*Bt/2,4.37),395541);for(const c of[-1,1])for(let u=0;u<20;u++)n.tube(o(c*a,u*Bt/40),o(c*a,(u+1)*Bt/40),.09,$n,8);n.tube([40.7,17.5,42.4],[40.7,19.2,38.75],.36,Ot,20,.44),n.box(35,13+1.36,41.3,7.4,3.2,5.56,3351839,8);for(let c=0;c<15;c++)n.box(35,13+.096+.19*c,38.48,7.42,.166,.088,c%3?vt:6439732,8);for(let c=0;c<15;c++)n.box(31.27,13+.096+.19*c,41.3,.096,.168,5.6,c%4?vt:5717552,8);for(const c of[31.31,33.71,35.88,38.55])n.box(c,14.39,38.39,.14,2.93,.17,3745309,8);for(const c of[32.68,34.76,36.98]){const u=c>36;n.box(c,13+(u?1.14:1.55),38.43,1.42,u?2.36:1.35,.13,Ot),n.box(c,13+1.56,38.354,1.17,1.05,.04,Gl,12);for(const d of[-1,0,1])n.box(c+d*.31,13+1.56,38.32,.045,1.07,.055,vt);n.box(c,13+1.54,38.32,1.19,.066,.055,vt);for(const d of[1.23,1.86])n.box(c,13+d,38.32,1.21,.029,.056,vt);n.box(c,13+2.22,38.29,1.55,.1,.22,vt,8),u||(n.box(c,13+.893,38.27,1.6,.14,.36,vt,8),n.box(c,13+.978,38.22,1.54,.067,.27,Qe,9))}for(const c of[-1,1]){const u=(h,f,g)=>[30.68+8.86*h,17.12-f*1.21+g,41.32+c*f*3.41];n.grid(2,2,(h,f)=>u(h,f,0),Ot),n.grid(52,22,(h,f)=>u(h,f,.14+.041*Xt(16*h+f)+.027*_i(44*h-5*f)),Qe,9),n.grid(52,2,(h,f)=>u(h,1,f*.2-.07),Qe,9);const d=Ut(169+c);for(let h=0;h<62;h++){const f=30.7+8.8*d(),g=41.32+c*3.38,v=.052+.47*d()**3;n.tube([f,15.99,g],[f+.006,15.96-v,g],.014+.052*v,12769279,6,.002,72)}for(let h=0;h<13;h++)n.box(30.93+.66*h,15.84,41.32+c*3.06,.102,.195,.58,vt,8);n.tube(u(0,0,-.09),u(0,1,-.09),.126,vt,6),n.box(35.1,15.892,41.32+c*3.39,8.91,.193,.144,vt,8),n.tri([31.28,13+2.8,41.32+c*3.13],[31.28,13+4.15,41.32],[31.28,13+2.8,41.32],vt,8)}for(let c=0;c<4;c++){const u=38.16-.42*c;n.box(36.98,12.87-.093*c,u,2.04,.18,.43,6775920,5),n.box(36.98,12.97-.093*c,u,2.06,.055,.43,Qe,9)}for(const c of[36.26,37.7])n.box(c,14.28,38.23,.13,2.76,.19,vt,8),n.tube([c,14.96,38.2],[c,15.77,37.43],.065,vt,6);n.box(36.98,15.8,37.95,2.36,.15,1.29,vt,8),n.box(36.98,15.89,37.95,2.41,.087,1.31,Qe,9);for(let c=0;c<4;c++){const u=23+3.72*c,d=35.5-.51*(37-u)-.5*Xt(u*.49),h=pn(d,u);n.tube([d,h-.22,u],[d,h+.82,u],.086,vt,9),n.tube([d,h+.82,u],[d,h+.91,u],.091,Qe,9,.072,9),n.tube([d,h+.59,u],[d,h+.69,u],.09,12273712,9)}const l=Ut(893);for(let c=0;c<42;c++){const u=25+l()*12,d=39.3+l()*5.2-(37-u)*.27,h=.116+.63*l()**3;sn(n,l,d,pn(d,u)-.33*h,u,h,h*(.58+l()*.48),.69*h,h>.27)}for(let c=0;c<7;c++)n.box(36.98,13.14+c*.14,38.31,1.18,.126,.085,vt,8);n.box(37.39,14,38.22,.084,.17,.11,12227417),n.lathe(36.98,15.53,38.1,[[-.176,.081],[-.12,.144,Ot],[.12,.115,Gl,12],[.145,.211,Ot],[.22,.06,$n],[.31,.038,Ot]],12);for(let c=0;c<6;c++){const u=c*Bt/3;n.tube([36.98+.142*Xt(u),15.41,38.1+.142*_i(u)],[36.98+.122*Xt(u),15.65,38.1+.122*_i(u)],.011,Ot,5)}}function T1(n){for(let e=0;e<88;e++){const t=-25+.25*(e+.5),i=Er(t);n.box(46,i-.1,t,2.84,.17,.242,vt,8),n.box(46,i-.018,t,2.81,.036,.235,Qe,9)}for(const e of[-1,1]){const t=46+e*1.33;for(const r of[-25,-3]){n.box(t,7.65,r,.26,4.6,.32,vt,8),n.box(t,9.99,r,.31,.126,.36,Qe,9);for(const c of[6.39,7.23,9.51]){n.box(t,c,r,.303,.193,.36,Ot,6);for(const u of[-1,1])n.tube([t,c,r],[t,c,r+u*.207],.047,$n,8)}for(let c=0;c<7;c++)n.box(t,8.97+.058*c,r,.29,.05,.352,9860437,8);const o=r+(r===-25?-1:1)*3.56,a=t+.42*e,l=pn(a,o);n.tube([t,9.63,r],[a,l+.15,o],.038,Ot,8),n.lathe(a,l,o,[[-.32,.192],[.13,.16,7367525,5],[.19,.142,Ot],[.205,.09,Qe,9]],8),n.tube([a,l+.15,o],[a,l+.27,o],.061,$n,6)}const i=(r,s)=>[t,Er(r)+1.07+(s?2.38*((r+14)/11)**2:0),r];for(let r=0;r<44;r++){const s=-25+r*.5;for(const l of[!0,!1])n.tube(i(s,l),i(s+.5,l),l?.048:.062,l?Ot:vt,7);const o=i(s,!1),a=i(s+.5,!1);o[1]+=.058,a[1]+=.058,r%13!==0&&n.tube(o,a,.036,Qe,6,.034,9),r%4===0&&n.box(t,Er(s)+.995,s,.164,.238,.096,Ot),r%2===0&&n.tube([t,Er(s)-.18,s],i(s,!0),.027,$n,5)}}}function A1(){const n=new Vs,e=x1(!0),t=new Vs;E1(t);const i=(o,a,l,c)=>{for(let u=0;u<o.pos.length;u+=3)o.pos[u]+=a,o.pos[u+1]+=l,o.pos[u+2]-=c};i(e,-18,10.5-8.4,-120+18.5);for(let o=2;o<t.pos.length;o+=3)t.pos[o]=-2*Cr-t.pos[o];i(t,-25-Us,10.5-zl(Us,Cr),-56-Cr),b1(n),T1(n);const r=Ut(3492);for(const[o,a,l]of[[-21,-58,.72],[-27,-54,.85],[-17,-62,.43],[-8,-57,.55],[-23,-50,.56],[-11,-43,.36],[28,29,.47],[31.6,35.3,.36],[42,-31,.47]])for(let c=0;c<17;c++){const u=c*2.4,d=l*(.09+.78*r()**2),h=o+l*_i(u)*r()*2.65,f=a+l*Xt(u)*r()*1.82;sn(n,r,h,pn(h,f)-.26*d,f,d,d*(.49+.41*r()),d*.76,d>.25)}const s=Ut(705);for(const o of[-1,1])for(let a=0;a<57;a++){const l=38+29*s();if(kl(l-46)<2)continue;const c=-14+o*(10.66-s()*.92),u=.48+1.06*s();sn(n,s,l,pn(l,c)-.53,c,u,u*1.24,u*1.06,!0)}for(let o=0;o<520;o++){const a=s()*Bt*2,l=31+46*s(),c=l*_i(a),u=l*Xt(a);if(ji(c,u)>-2||Za(c,u)<3||kl(c-46)<4||u>25&&c>25||u<-44&&c<0||ji(c,u)<-11&&Xt(.21*c+.16*u)<.8)continue;const d=.17+(ji(c,u)<-5?.45:1.12)*s()**3;sn(n,s,c,pn(c,u)-d*.34,u,d,d*(.5+.64*s()),.7*d,d>.45)}return[n,e,t]}const Hl=`
attribute vec4 base;
varying vec3 p,n;
varying vec4 tint;
void main(){
  p=position;n=normal;tint=base;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,w1=Ri+Rg+`
varying vec3 p,n;
varying vec4 tint;
uniform bool terrain;
uniform mat4 lunarMatrix;
uniform sampler2D lunarDepth;
uniform vec3 moon;
float moonlight(vec3 world,vec3 normal){
  vec3 uv=(lunarMatrix*vec4(world+normal*.052,1.)).xyz*.5+.5;
  vec2 extent=vec2(textureSize(lunarDepth,0));
  vec2 samplePos=uv.xy*extent-.5;
  vec2 phase=fract(samplePos);
  float sum=0.;
  // Interpolate the comparisons, not the depths at a silhouette.
  for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){
    vec2 offset=vec2(float(i),float(j));
    vec2 weight=min(vec2(1.),2.-abs(offset-phase));
    vec2 tap=(floor(samplePos)+offset+.5)/extent;
    float z=texture2D(lunarDepth,tap).r;
    sum+=weight.x*weight.y*smoothstep(-.00018,.00013,z-uv.z+.00021);
  }
  return sum/9.;
}
void main(){
  if(p.y<0. && length(p.xz)<36.)discard;
  vec3 eye=cameraPosition-p;
  float dist=length(eye);
  vec3 N=terrain?normalize(n):normalize(cross(dFdx(p),dFdy(p)));
  float k=floor(tint.a*255.+.5);
  bool white=terrain||k==9.||k==1.||k==19.||all(greaterThan(tint.rgb,vec3(.82,.85,.9)));
  vec2 marks=terrain?readSnow(p,dist,N):vec2(0.);
  vec3 light=moon;
  float lit=dot(N,light)>.0?moonlight(p,N):0.;
  float diffuse=max(0.,dot(N,light))*lit;
  vec2 q=p.xz+p.y*vec2(.71,.34);
  if(!terrain)q=vec2(p.x+.59*p.z,p.y+.17*p.z);
  float vein=fbm(q*1.28);
  float grain=(noise(q*62.)-.5)*(1.-smoothstep(3.,22.,dist));
  vec3 color;
  if(white){
    vec2 wind=mat2(.86,-.51,.51,.86)*p.xz;
    float sweep=fbm(wind*vec2(.25,1.45)+vein*.63);
    float ribbon=noise(wind*vec2(.59,11.)+3.4*sweep);
    float wave=(sweep-.45)*.086+(ribbon-.5)*.037*(1.-smoothstep(6.,36.,dist));
    color=vec3(.134,.182,.292)+vec3(.413,.469,.57)*diffuse;
    color+=.028*lit+wave+.03*grain;
    vec2 strata=vec2(dot(p.xz,vec2(.62,.77)),p.y+.17*q.x+.43*vein);
    float fault=fbm(strata*vec2(1.8,5.4));
    float bare=terrain?smoothstep(.14,.49,1.-N.y+.26*(vein-.51)+.46*(fault-.48)):0.;
    vec3 basalt=vec3(.061,.082,.132)*(.41+fault+vein*.28+diffuse);
    color=mix(color,basalt,bare);
    float path=abs(p.x+17.9+.36*(p.z-56.)+2.3*sin(.29*(p.z-56.))+.43*(vein-.5));
    float printBed=1.-smoothstep(.57,1.28,path+.54*(vein-.5));
    if(terrain){
      float slopePath=smoothstep(25.,34.,p.z)*(1.-smoothstep(57.,61.,p.z));
      float edge=exp(-13.*abs(path-.92+wave));
      color+=slopePath*(.079*edge-.049*printBed+.103*printBed*(fault-.51));
      float gust=fbm(wind*vec2(.36,1.82)-vec2(clock*.57,0.));
      color+=.037*smoothstep(.51,.79,gust)*lit;
    }
    color=pressedSnow(color,marks);
    color+=.23*pow(max(0.,grain*2.),18.)*(1.-smoothstep(2.,14.,dist));
  }else{
    color=tint.rgb*vec3(.4,.5,.74)*(.45+1.09*diffuse+.37*vein);
    if(k==3.||k==4.)color*=.79+.46*noise(vec2((p.x+p.z)*66.,p.y*3.+vein));
    if(k==5.)color*=.59+.84*fbm(q*vec2(5.,16.));
    if(k==8.)color*=.73+.41*noise(vec2(p.y*3.+vein,(p.x+p.z)*46.+vein*4.));
    if(k==72.){
      float weather=fbm(vec2(q.x*7.,q.y*1.17)+vein*3.);
      float fresnel=pow(1.-clamp(dot(normalize(eye),N),0.,1.),3.);
      color+=vec3(.157,.203,.264)*(weather*weather+fresnel*.89)*(.31+lit);
    }
    if(k==72.)color+=vec3(.55,.64,.73)*pow(max(0.,dot(reflect(-light,N),normalize(eye))),24.);
    if(k==24.||k==25.)color=vec3(.67,.756,.89)*(k==24.?.93:.62);
    if(k==34.)color=vec3(.91,.32,.094)*(.74+.26*sin(100.*p.y));
    if(k==12.||k==35.)color=vec3(1.,.724,.399)*(p.x>28.&&p.y<15.23?.47+.22*vein:1.);
  }
  float glow=exp(-.37*length(p-vec3(37.,15.,-38.)))+.87*exp(-.52*length(p-vec3(-25.,12.,57.)));
  color+=vec3(.436,.197,.058)*glow;
  if(!terrain&&k!=12.&&k!=35.)color*=.88+.22*noise(q*15.);
  if(terrain){
    float approach=abs(p.x-36.98+.51*max(0.,p.z+37.)-.5*sin(p.z*.49));
    float bed=(1.-smoothstep(.55,1.34,approach+.56*(vein-.5)))*smoothstep(9.,26.,-p.z)*(1.-smoothstep(37.,39.,-p.z));
    color*=1.-.28*bed;
    color+=.065*bed*(vein-.47);
    float drift=abs(approach-.97+.36*(vein-.5));
    color+=.057*exp(-9.*drift)*smoothstep(12.,21.,-p.z)*(1.-smoothstep(37.,39.,-p.z));
  }
  float shade=exp(-.36*length(p.xz-vec2(-25.,56.)))+.68*exp(-.98*length(vec2(abs(p.x+18.)-2.1,p.z-56.)));
  if(terrain){
    float footing=abs(length(p.xz-vec2(41.,-43.))-4.6);
    shade+=.52*exp(-2.7*footing);
    shade+=.45*exp(-2.*abs(p.z+38.5))*(1.-smoothstep(3.4,4.8,abs(p.x-35.)));
    color*=1.-min(.75,.82*shade);
  }
  gl_FragColor=vec4(mix(color,vec3(.135,.196,.318),smoothstep(16.,175.,dist)*.66),1.);
}`,N1=Ri+`
uniform sampler2D mirrorMap;
uniform vec2 cloudPixel;
varying vec3 p;
float seam(vec2 q){
  vec2 tile=floor(q),uv=fract(q);
  float a=9.,b=9.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 t=vec2(i,j);
    vec2 d=t+.13+.74*vec2(hash(tile+t),hash(tile+t+13.7))-uv;
    float r=dot(d,d);
    b=min(b,max(a,r));a=min(a,r);
  }
  return sqrt(b)-sqrt(a);
}
void main(){
  vec2 q=p.xz;
  float f=fbm(q*.64);
  float shore=smoothstep(19.,34.,length(q*vec2(1.,1.28)));
  float frost=smoothstep(.61,.92,f+.28*shore+.095*noise(q*18.));
  float nearIce=1.-smoothstep(4.,16.,length(p-cameraPosition));
  vec2 refractDir=normalize(p-cameraPosition).xz;
  float air=0.;
  for(int i=1;i<=3;i++){
    float layer=float(i);
    vec2 cell=(q+refractDir*.066*layer)*(3.4+layer);
    float seed=hash(floor(cell));
    vec2 offset=fract(cell)-.2-.58*vec2(seed,hash(floor(cell)+.57));
    float radius=.012+.067*seed*seed;
    float bubble=length(offset*vec2(1.,1.22))/radius;
    air+=smoothstep(.79,.95,seed)*(.74*exp(-26.*abs(bubble-1.))+.24*(1.-smoothstep(.75,1.,bubble)));
  }
  float crack=seam(q*.112+.04*f+.0047*noise(q*18.));
  float width=max(.0014,fwidth(crack)*.65);
  float line=1.-smoothstep(0.,width,crack);
  float hair=abs(sin(.64*q.x+.95*q.y+.13*noise(q*2.)+.025*noise(q*21.)+f));
  line+=.54*(1.-smoothstep(0.,max(.004,fwidth(hair)),hair))*(1.-smoothstep(.015,.14,crack));
  vec2 uv=gl_FragCoord.xy*cloudPixel;
  vec3 sky=texture2D(mirrorMap,vec2(uv.x,1.-uv.y)).rgb;
  vec3 c=sky*vec3(.84,.88,.93)+vec3(.006,.014,.028);
  c+=vec3(.36,.58,.79)*(.23*frost+.33*line*f+.011*noise(q*33.)+.49*air*nearIce);
  gl_FragColor=vec4(c,1.);
}`;function C1(n,e){const t=new Og({canvas:n,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Ci;const i=new rn(65,1,.045,370),r=i.clone(),s=new ka,o=jg(),a=Ng(e);o.set(1);const l={value:0},c={value:1},u={value:1},d=i1(t,l,c,o.uniforms),h={...o.uniforms,...d.uniforms,...a.uniforms,clock:l,clearing:c,pixels:u,galacticPole:{value:Jg},cloudWeight:{value:1},mist:{value:0},morning:{value:1},dawn:{value:0},haze:{value:new Ke}},f=Vg(l),g=Zg(h,f.draw),v=new bt(new ur(2,2,2),new xt({vertexShader:Ug,fragmentShader:Dg,side:Lt,depthWrite:!1,uniforms:h}));v.frustumCulled=!1,v.renderOrder=1;const m=new F(-.79,.41,-.46).normalize(),p=new gu(-95,95,95,-95,1,285);p.position.copy(m).multiplyScalar(140),p.lookAt(0,0,0),p.updateMatrixWorld();const O=Math.min(4096,t.capabilities.maxTextureSize),E=new vn(O,O,{depthTexture:new ac(O,O)}),y=new ct().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),w=G=>new xt({vertexShader:Hl,fragmentShader:w1,uniforms:{...h,moon:{value:m},lunarDepth:{value:E.depthTexture},lunarMatrix:{value:y},terrain:{value:G}},side:Jt}),A=new Hn(182,182,490,490).rotateX(-Math.PI/2),N=A.attributes.position;for(let G=0;G<N.count;G++)N.setY(G,pn(N.getX(G),-N.getZ(G)));A.computeVertexNormals();const R=w(!0);Object.assign(R.defaultAttributeValues,{base:[1,1,1,1]}),s.add(new bt(A,R));const S=w(!1);for(const G of A1())s.add(G.mesh(S));const _=new sc({side:Jt,colorWrite:!1});function b(){s.overrideMaterial=_,t.setRenderTarget(E),t.render(s,p),t.setRenderTarget(null),s.overrideMaterial=null}b(),s.add(v,g.field,g.guide);const L=new vn(1,1),B=new bt(new Hn(72,60).rotateX(-Math.PI/2),new xt({vertexShader:Hl,fragmentShader:N1,uniforms:{...h,mirrorMap:{value:L.texture}}})),W=r1(l);s.add(B,W),n.addEventListener("webglcontextrestored",()=>{s.remove(B,W,v,g.field,g.guide),b(),s.add(B,W,v,g.field,g.guide)});const X=new URLSearchParams(location.search).get("quality")==="full";let I=X?1:.8;function J(){L.setSize(Math.max(1,Math.round(n.width*I)),Math.max(1,Math.round(n.height*I)))}let H=0,j=0;function ie(G){if(X||G<=0||G>100)return;H=G>21?H+G:0,j=G<17.5?j+G:0;const Y=H>2e3?.6:j>8e3?.8:I;Y!==I&&(I=Y,H=j=0,J())}function me(){const G=n.clientWidth,Y=n.clientHeight;!G||!Y||(t.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2304e3/(G*Y)))),t.setSize(G,Y,!1),i.aspect=G/Y,i.updateProjectionMatrix(),u.value=n.height,J(),d.resize(n.width,n.height))}me(),window.addEventListener("resize",me);const be=new oc,We=new ct,ze=new cr(new F(-36,-.1,-30),new F(36,.1,30));function Fe(G,Y,le){l.value+=Y,a.sync(le,"peak"),i.position.set(G.x,ld(G.x,G.s)+1.65,-G.s),i.rotation.set(G.pitch,-G.yaw,0,"YXZ"),i.updateMatrixWorld(),g.guide.visible&&f.update(i,Y),be.setFromProjectionMatrix(We.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));const ae=be.intersectsBox(ze);if(ae){const ce=g.guide.visible;B.visible=g.guide.visible=!1,r.copy(i),r.position.y*=-1,r.rotation.set(-G.pitch,-G.yaw,0,"YXZ"),d.draw(r),u.value=L.height,d.uniforms.cloudPixel.value.set(1/L.width,1/L.height),t.setRenderTarget(L),t.render(s,r),t.setRenderTarget(null),u.value=n.height,d.uniforms.cloudPixel.value.set(1/n.width,1/n.height),g.guide.visible=ce,B.visible=!0}d.draw(i,!ae),t.render(s,i)}return{adapt:ie,draw:Fe,renderer:t,centers:f.centers,get elapsed(){return l.value},get guide(){return g.guide.visible},toggleGuide(){return g.guide.visible||f.reveal(),g.guide.visible=!g.guide.visible},clearGuide(){g.guide.visible=!1}}}const at=n=>document.getElementById(n),jt=at("world"),Qs=document.querySelector("dialog"),js=new Set,$s=document.body,zr=at("status"),$e={...Pr[0]},Rn=new Ag((n,e,t)=>Qo(e,t));let Sn,Ht=!1,Zr=!1,qo=!1,hc=!1,wu=0,wi,Xo=-1,Ka=0,Ya=0,Vl=0;const R1=Pr.map(({name:n},e)=>{const t=document.createElement("button");return t.title=e+1+" · "+n,t.setAttribute("aria-label",t.title),t.onclick=()=>Xs(e),at("marks").append(t),t});function fc(n){wu=n,R1.forEach((e,t)=>e.classList.toggle("selected",n===t)),at("place").textContent=Pr[n].name,at("current").textContent="0"+(n+1)}function Bn(n){at("cue").textContent=n,at("cue").classList.add("show"),clearTimeout(Vl),Vl=window.setTimeout(()=>at("cue").classList.remove("show"),3800)}function Xs(n){wi=void 0,hc||(at("verb").textContent="开始漫游"),Rn.resetStride(),delete $e.bypass,Object.assign($e,Pr[n]),fc(n),Ht&&Bn(Pr[n].name)}fc(0);function Jr(){od(),js.clear(),Ht=!1,Zr=!1,document.pointerLockElement&&document.exitPointerLock(),$s.classList.remove("playing","clean"),at("verb").textContent=hc?"继续漫游":"开始漫游"}function pc(n){if(!Qs.open){if(ad(),Ht=!0,hc=!0,$s.classList.add("playing"),jt.focus({preventScroll:!0}),n&&jt.requestPointerLock)try{jt.requestPointerLock()?.catch(()=>Bn("拖动环视　·　方向键亦可转向"))}catch{Bn("拖动环视　·　方向键亦可转向")}Bn("WASD 移动　·　C 星座　·　1–4 观察点　·　Esc 暂停")}}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===jt?(qo=!0,Ht||document.exitPointerLock()):qo&&(qo=!1,Jr())});document.addEventListener("pointerlockerror",()=>Bn("拖动环视　·　方向键亦可转向"));at("enter").onclick=()=>pc(!0);jt.addEventListener("pointerdown",n=>{Ht||pc(n.pointerType==="mouse"),Ka=n.clientX,Ya=n.clientY,Zr=!0,jt.setPointerCapture(n.pointerId)});window.addEventListener("pointerup",()=>Zr=!1);window.addEventListener("pointercancel",()=>Zr=!1);function mc(n,e){(n||e)&&(wi=void 0),$e.yaw+=n,$e.pitch=gn($e.pitch-e,-1.38,1.46)}document.addEventListener("mousemove",n=>{Ht&&document.pointerLockElement===jt&&mc(.002*n.movementX,.002*n.movementY)});jt.addEventListener("pointermove",n=>{Ht&&Zr&&!document.pointerLockElement&&mc(.004*(n.clientX-Ka),.004*(n.clientY-Ya)),Ka=n.clientX,Ya=n.clientY});const Nu=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await $s.requestFullscreen()}catch{Bn("请使用浏览器全屏模式")}};let tr=!1,Ti=!0,Ks=!1;function gc(){sd(tr,Ti,Ks);for(const[n,e,t]of[["audio",!tr,"声音 V"],["music",Ti,"配乐 M"]]){const i=at(n);i.setAttribute("aria-pressed",String(e)),i.title=t+(e?" · 已开启":" · 已关闭"),i.setAttribute("aria-label",t)}}at("audio").onclick=()=>{tr=!tr,gc(),Ht&&Bn(tr?"已静音":"声音已开启")};at("music").onclick=()=>{Ti=!Ti,Ti&&(tr=!1),gc(),Ht&&Bn(Ti?Ks?"配乐　·　初光":"配乐　·　星のさざ波":"配乐关闭")};gc();at("full").onclick=Nu;at("help").onclick=()=>{Jr(),Qs.showModal()};at("close").onclick=()=>Qs.close();window.addEventListener("blur",()=>{Ht&&Jr()});window.addEventListener("keyup",n=>js.delete(n.code));window.addEventListener("keydown",n=>{if(Qs.open||n.altKey||n.ctrlKey||n.metaKey||n.repeat)return;const e=n.code;if(e==="Escape"){Jr();return}if(e==="KeyH"){$s.classList.toggle("clean");return}if(e==="KeyP"){at("stats").hidden=!at("stats").hidden;return}if(e==="KeyM"&&n.shiftKey){Ks=!Ks,Ti=!1,at("music").click();return}if(e==="KeyM"||e==="KeyV"){at(e==="KeyM"?"music":"audio").click();return}if(e==="KeyF"){Nu();return}if(e==="Slash"){at("help").click();return}if(e==="KeyN"&&Sn){Sn.guide||Sn.toggleGuide(),Xo=(Xo+1)%Sn.centers.length;const t=Sn.centers[Xo],i=Math.atan2(t.x,-t.z)-$e.yaw;wi={yaw:$e.yaw+Math.atan2(Math.sin(i),Math.cos(i)),pitch:Math.asin(t.y)};return}if(e==="KeyC"&&Sn){wi=void 0;const t=Sn.toggleGuide();Ht&&Bn(t?"18 星座图鉴　·　N 下一座":"星座指引已关闭");return}if(e==="KeyR"){Sn?.clearGuide(),Rn.clear(),Xs(0);return}if(/^Digit[1-4]$/.test(e)){Xs(+e.slice(-1)-1);return}/^(Key[WASD]|Arrow)/.test(e)&&(n.preventDefault(),Ht||pc(!1)),js.add(e)});const Mn=n=>Number(js.has(n));async function P1(){const n=Sn=C1(jt,Rn),{renderer:e}=Sn;let t=performance.now(),i=0,r=0,s=0,o=0;const a=[],l=new URLSearchParams(location.search).has("qa");l&&Object.assign(window,{walkTest:{pose:$e,sample:a,jump:Xs,renderer:e,trail:Rn,get elapsed(){return n.elapsed},get guide(){return n.guide}}});function c(u){const d=Math.max(0,u-t);t=u;const h=gn(d*.001,0,.08),f=u*.001;Rn.expire(f);let g=0;if(Ht){mc((Mn("ArrowRight")-Mn("ArrowLeft"))*h*1.58,(Mn("ArrowDown")-Mn("ArrowUp"))*h*1.24);const{x:v,s:m}=$e,p=!!(Mn("ShiftLeft")||Mn("ShiftRight"));ud($e,Mn("KeyW")-Mn("KeyS"),Mn("KeyD")-Mn("KeyA"),h,p),g=Math.hypot(v-$e.x,m-$e.s);const O=Rn.revision;Rn.travel(v,m,$e,p,f),Rn.revision!==O&&Rr?.footfall(Rn.records.at(-1),p);const E=$e.x>36&&$e.s<1?2:$e.s>21&&$e.x>17?3:$e.s<-38?0:1;E!==wu&&fc(E)}if(wi){const v=1-Math.exp(-h*5);$e.yaw+=(wi.yaw-$e.yaw)*v,$e.pitch+=(wi.pitch-$e.pitch)*v}if(n.draw($e,h,f),Ht&&Rr?.update($e,h,f,g/Math.max(.001,h),1,!1,!0),l&&(a.push(d),a.length>900&&a.shift()),zr.textContent==="正在进入雪見山…"&&(zr.textContent=""),s+=d,o++,s>490){n.adapt(s/o),r=s/o,i=1e3/r,o=s=0;const v=e.info.render;at("stats").textContent=Math.round(i)+" FPS   "+r.toFixed(1)+` ms
`+jt.width+" × "+jt.height+"   "+v.calls+" draws   "+Math.round(v.triangles/1e3)+`k tris
`+$e.side.toUpperCase()+"   x "+$e.x.toFixed(1)+"   s "+$e.s.toFixed(1)}requestAnimationFrame(c)}requestAnimationFrame(c)}jt.addEventListener("webglcontextlost",n=>{n.preventDefault(),Jr(),zr.textContent="图形设备连接中断，正在等待恢复…"});jt.addEventListener("webglcontextrestored",()=>{zr.textContent=""});P1().catch(n=>{zr.textContent="无法启动 3D 场景。请用开启硬件加速的 Chrome 或 Edge 打开。",console.error(n)});
