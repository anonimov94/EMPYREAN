/*
MIT License

Copyright (c) 2026 WheelMadness community

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

ISC License

Copyright (c) 2016, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
*/
!function(e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define([],e):("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).earcut=e()}(function(){return function r(x,i,u){function f(n,e){if(!i[n]){if(!x[n]){var t="function"==typeof require&&require;if(!e&&t)return t(n,!0);if(o)return o(n,!0);throw(e=new Error("Cannot find module '"+n+"'")).code="MODULE_NOT_FOUND",e}t=i[n]={exports:{}},x[n][0].call(t.exports,function(e){return f(x[n][1][e]||e)},t,t.exports,r,x,i,u)}return i[n].exports}for(var o="function"==typeof require&&require,e=0;e<u.length;e++)f(u[e]);return f}({1:[function(e,n,t){"use strict";function r(e,n,t){t=t||2;var r,x,i,u,f,o=n&&n.length,v=o?n[0]*t:e.length,p=s(e,0,v,t,!0),y=[];if(p&&p.next!==p.prev){if(o&&(p=function(e,n,t,r){var x,i,u,f,o=[];for(x=0,i=n.length;x<i;x++)f=n[x]*r,u=x<i-1?n[x+1]*r:e.length,(f=s(e,f,u,r,!1))===f.next&&(f.steiner=!0),o.push(function(e){var n=e,t=e;for(;(n.x<t.x||n.x===t.x&&n.y<t.y)&&(t=n),n=n.next,n!==e;);return t}(f));for(o.sort(c),x=0;x<o.length;x++)t=function(e,n){var t=function(e,n){var t,r=n,x=e.x,i=e.y,u=-1/0;do{if(i<=r.y&&i>=r.next.y&&r.next.y!==r.y){var f=r.x+(i-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(f<=x&&u<f&&(u=f,t=r.x<r.next.x?r:r.next,f===x))return t}}while(r=r.next,r!==n);if(!t)return null;var o,v=t,p=t.x,y=t.y,a=1/0;r=t;for(;x>=r.x&&r.x>=p&&x!==r.x&&D(i<y?x:u,i,p,y,i<y?u:x,i,r.x,r.y)&&(o=Math.abs(i-r.y)/(x-r.x),_(r,e)&&(o<a||o===a&&(r.x>t.x||r.x===t.x&&function(e,n){return E(e.prev,e,n.prev)<0&&E(n.next,e,e.next)<0}(t,r)))&&(t=r,a=o)),r=r.next,r!==v;);return t}(e,n);if(!t)return n;n=j(t,e);return q(n,n.next),q(t,t.next)}(o[x],t);return t}(e,n,p,t)),e.length>80*t){for(var a=r=e[0],l=x=e[1],h=t;h<v;h+=t)(i=e[h])<a&&(a=i),(u=e[h+1])<l&&(l=u),r<i&&(r=i),x<u&&(x=u);f=0!==(f=Math.max(r-a,x-l))?32767/f:0}O(p,y,t,a,l,f,0)}return y}function s(e,n,t,r,x){var i,u;if(x===0<d(e,n,t,r))for(i=n;i<t;i+=r)u=f(i,e[i],e[i+1],u);else for(i=t-r;n<=i;i-=r)u=f(i,e[i],e[i+1],u);return u&&N(u,u.next)&&(C(u),u=u.next),u}function q(e,n){if(!e)return e;n=n||e;var t,r=e;do{if(t=!1,r.steiner||!N(r,r.next)&&0!==E(r.prev,r,r.next))r=r.next;else{if(C(r),(r=n=r.prev)===r.next)break;t=!0}}while(t||r!==n);return n}function O(e,n,t,r,x,i,u){if(e){if(!u&&i){for(var f=e,o=r,v=x,p=i,y=f;0===y.z&&(y.z=k(y.x,y.y,o,v,p)),y.prevZ=y.prev,y.nextZ=y.next,(y=y.next)!==f;);y.prevZ.nextZ=null,y.prevZ=null;var a,l,h,s,c,d,Z,g,w=y,M=1;do{for(l=w,c=w=null,d=0;l;){for(d++,h=l,a=Z=0;a<M&&(Z++,h=h.nextZ);a++);for(g=M;0<Z||0<g&&h;)0!==Z&&(0===g||!h||l.z<=h.z)?(l=(s=l).nextZ,Z--):(h=(s=h).nextZ,g--),c?c.nextZ=s:w=s,s.prevZ=c,c=s;l=h}}while(c.nextZ=null,M*=2,1<d)}for(var b,m,z=e;e.prev!==e.next;)if(b=e.prev,m=e.next,i?function(e,n,t,r){var x=e.prev,i=e,u=e.next;if(0<=E(x,i,u))return;var f=x.x,o=i.x,v=u.x,p=x.y,y=i.y,a=u.y,l=f<o?f<v?f:v:o<v?o:v,h=p<y?p<a?p:a:y<a?y:a,s=o<f?v<f?f:v:v<o?o:v,c=y<p?a<p?p:a:a<y?y:a,d=k(l,h,n,t,r),Z=k(s,c,n,t,r),g=e.prevZ,w=e.nextZ;for(;g&&g.z>=d&&w&&w.z<=Z;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;if(g=g.prevZ,w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}for(;g&&g.z>=d;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;g=g.prevZ}for(;w&&w.z<=Z;){if(w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}return 1}(e,r,x,i):function(e){var n=e.prev,t=e,e=e.next;if(0<=E(n,t,e))return;var r=n.x,x=t.x,i=e.x,u=n.y,f=t.y,o=e.y,v=r<x?r<i?r:i:x<i?x:i,p=u<f?u<o?u:o:f<o?f:o,y=x<r?i<r?r:i:i<x?x:i,a=f<u?o<u?u:o:o<f?f:o,l=e.next;for(;l!==n;){if(l.x>=v&&l.x<=y&&l.y>=p&&l.y<=a&&D(r,u,x,f,i,o,l.x,l.y)&&0<=E(l.prev,l,l.next))return;l=l.next}return 1}(e))n.push(b.i/t|0),n.push(e.i/t|0),n.push(m.i/t|0),C(e),e=m.next,z=m.next;else if((e=m)===z){u?1===u?O(e=function(e,n,t){var r=e;do{var x=r.prev,i=r.next.next}while(!N(x,i)&&U(x,r,r.next,i)&&_(x,i)&&_(i,x)&&(n.push(x.i/t|0),n.push(r.i/t|0),n.push(i.i/t|0),C(r),C(r.next),r=e=i),r=r.next,r!==e);return q(r)}(q(e),n,t),n,t,r,x,i,2):2===u&&function(e,n,t,r,x,i){var u=e;do{for(var f,o=u.next.next;o!==u.prev;){if(u.i!==o.i&&function(e,n){return e.next.i!==n.i&&e.prev.i!==n.i&&!function(e,n){var t=e;do{if(t.i!==e.i&&t.next.i!==e.i&&t.i!==n.i&&t.next.i!==n.i&&U(t,t.next,e,n))return 1}while(t=t.next,t!==e);return}(e,n)&&(_(e,n)&&_(n,e)&&function(e,n){var t=e,r=!1,x=(e.x+n.x)/2,i=(e.y+n.y)/2;for(;t.y>i!=t.next.y>i&&t.next.y!==t.y&&x<(t.next.x-t.x)*(i-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next,t!==e;);return r}(e,n)&&(E(e.prev,e,n.prev)||E(e,n.prev,n))||N(e,n)&&0<E(e.prev,e,e.next)&&0<E(n.prev,n,n.next))}(u,o))return f=j(u,o),u=q(u,u.next),f=q(f,f.next),O(u,n,t,r,x,i,0),O(f,n,t,r,x,i,0);o=o.next}}while(u=u.next,u!==e)}(e,n,t,r,x,i):O(q(e),n,t,r,x,i,1);break}}}function c(e,n){return e.x-n.x}function k(e,n,t,r,x){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-t)*x|0)|e<<8))|e<<4))|e<<2))|e<<1))|(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-r)*x|0)|n<<8))|n<<4))|n<<2))|n<<1))<<1}function D(e,n,t,r,x,i,u,f){return(e-u)*(i-f)<=(x-u)*(n-f)&&(t-u)*(n-f)<=(e-u)*(r-f)&&(x-u)*(r-f)<=(t-u)*(i-f)}function E(e,n,t){return(n.y-e.y)*(t.x-n.x)-(n.x-e.x)*(t.y-n.y)}function N(e,n){return e.x===n.x&&e.y===n.y}function U(e,n,t,r){var x=v(E(e,n,t)),i=v(E(e,n,r)),u=v(E(t,r,e)),f=v(E(t,r,n));return x!==i&&u!==f||(0===x&&o(e,t,n)||(0===i&&o(e,r,n)||(0===u&&o(t,e,r)||!(0!==f||!o(t,n,r)))))}function o(e,n,t){return n.x<=Math.max(e.x,t.x)&&n.x>=Math.min(e.x,t.x)&&n.y<=Math.max(e.y,t.y)&&n.y>=Math.min(e.y,t.y)}function v(e){return 0<e?1:e<0?-1:0}function _(e,n){return E(e.prev,e,e.next)<0?0<=E(e,n,e.next)&&0<=E(e,e.prev,n):E(e,n,e.prev)<0||E(e,e.next,n)<0}function j(e,n){var t=new u(e.i,e.x,e.y),r=new u(n.i,n.x,n.y),x=e.next,i=n.prev;return(e.next=n).prev=e,(t.next=x).prev=t,(r.next=t).prev=r,(i.next=r).prev=i,r}function f(e,n,t,r){e=new u(e,n,t);return r?(e.next=r.next,(e.prev=r).next.prev=e,r.next=e):(e.prev=e).next=e,e}function C(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function u(e,n,t){this.i=e,this.x=n,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d(e,n,t,r){for(var x=0,i=n,u=t-r;i<t;i+=r)x+=(e[u]-e[i])*(e[i+1]+e[u+1]),u=i;return x}n.exports=r,(n.exports.default=r).deviation=function(e,n,t,r){var x=n&&n.length,i=x?n[0]*t:e.length,u=Math.abs(d(e,0,i,t));if(x)for(var f=0,o=n.length;f<o;f++){var v=n[f]*t,p=f<o-1?n[f+1]*t:e.length;u-=Math.abs(d(e,v,p,t))}for(var y=0,f=0;f<r.length;f+=3){var a=r[f]*t,l=r[f+1]*t,h=r[f+2]*t;y+=Math.abs((e[a]-e[h])*(e[1+l]-e[1+a])-(e[a]-e[l])*(e[1+h]-e[1+a]))}return 0===u&&0===y?0:Math.abs((y-u)/u)},r.flatten=function(e){for(var n=e[0][0].length,t={vertices:[],holes:[],dimensions:n},r=0,x=0;x<e.length;x++){for(var i=0;i<e[x].length;i++)for(var u=0;u<n;u++)t.vertices.push(e[x][i][u]);0<x&&(r+=e[x-1].length,t.holes.push(r))}return t}},{}]},{},[1])(1)});

;
// wheelgen.js - generator felgi w JavaScript. Port 1:1 z addon/wheelgen.h (ta sama metoda co w Blenderze i w dodatku do gry):
// obrot profilu (beben, pierscien), piasta z otworami budowana wprost w siatce, prety przeciagane po sciezce o przekroju N bokow.
// Jednostki: milimetry. Os kola = Y (po transformacji), srodek kola na wysokosci RF (jak w Blenderze).
(function (root) {
  'use strict';
  const PI = Math.PI;

  // Wartosci domyslne wszystkich ustawien (= pola struct Params w wheelgen.h).
  function defaults() {
    return {
      wzor: 0,
      typ: 0,
      rc_srednica: 52, rc_szer: 26, rc_et: 0, rc_grub: 1.6, rc_studnia: 2.5, rc_rant: 1.5, rc_siedz: 5,
      rc_hex: 12, rc_hex_luz: 0.15, rc_hex_gleb: 6, rc_os: 5, rc_naboj_r: 10, rc_naboj_grub: 9, rc_tarcza_grub: 3,
      srednica_cale: 19, szerokosc_j: 8, et: 35, grubosc: 4.4, studnia_gleb: 17.8, rant_wys: 17.3,
      otwor: 66.7, piasta_srednica: 168, piasta_grub: 16, piasta_wkles: 6, pcd: 112, liczba_srub: 5,
      srub_otwor: 14.2, srub_stozek: 21.6, srub_gleb: 6.4,
      pret_szer: 28, pret_gleb: 20, pret_boki: 4, pret_obrot: 0, pret_r0: 78, n_pretow: 12,
      skret: 67, pret_rozstaw: 10, pret_z: 2, pret_wypuk: 3,
      pierscien: true, pierscien_szer: 80, pierscien_grub: 25,
      sruby_typ: 0, sruby_liczba: 30, sruby_m: 8, sruby_poz: 50, sruby_wyst: 100, sruby_kat0: 0, sruby_grupa: 1, sruby_grupa_kat: 5,
      gra_rozmiar: true, gra_opona: 100,
      auto_zaw: 0, auto_zaw_p: 0, auto_zaw_t: 0, auto_kolo_p: 0, auto_kolo_t: 0, auto_felga_t: 0, auto_szer_p: 0, auto_szer_t: 0, auto_opona_szer: 0, auto_wys_p: 0, auto_wys_t: 0, auto_camber_p: 0, auto_camber_t: 0, auto_osadz_p: 0, auto_osadz_t: 0,
      segmenty: 144, np: 40,
      prety: true, pret_d1: 0,
      pret_szer2: 0, pret_gleb2: 0, pret_concave: 0, pret_faza: 0, pret_rowek: 0, pret_rowek_gl: 4, pret_podzial: 40,
      grad_g0: 100, grad_g1: 100, grad_g2: 100, grad_g3: 100, grad_g4: 100, grad_s0: 100, grad_s1: 100, grad_s2: 100, grad_s3: 100, grad_s4: 100, piasta_stozek: 0, piasta_tyl: 0,
      srodek_wsun: 0, concave_ksz: 1.5, tarcza_concave: 0, faldy: 0, faldy_wys: 8, faldy_szer: 12, faldy_szer2: 50, faldy_kat0: 0,
      pret_grupa: 1, pret_grupa_kat: 10, pret_grupa_typ: 0, zeb_skret: 0,
      zeb_liczba: 0, zeb_kat0: 36, zeb_od: 25, zeb_do: 60, zeb_szer: 14, zeb_szer2: 8, zeb_wys: 6, zeb_wys2: 4, zeb_gleb: 6, nakretki: 0, nakretki_wys: 6, srub_kat0: 0,
      stopnie: 0, stopien_wys: 4, dekielek: 0, dekielek_sr: 0, dekielek_wys: 6, dekielek_nakr: 62, dekielek_zaokr: 4, dekielek_wypuk: 2, dekielek_faza: 3, dekielek_zbiez: 8, dekielek_logo: 40, dekielek_logo_gl: 5, dekielek_ile: 0, dekielek_ozdoba: true, dekielek_skret: 35, dekielek_obrot: 0, dk1_obw_sr: 0, dk1_wgl: 0, dk1_guz_sr: 0, dk1_guz_wys: 0, dk1_faza: 2.5, dk2_boki: 6, dk2_sr: 0, dk2_kryza: 3, dk2_faza: 2.5, dk2_otw_sr: 0, dk2_wgl: 0, dk3_ile: 0, dk3_rozp: 0, dk3_szer: 0, dk3_koniec: 0, dk3_nasada_sr: 0, dk3_korpus_sr: 0, dk3_czub_sr: 0, dk5_ksztalt: 0, dk5_ile: 0, dk5_rzedy: 1, dk5_przes: true, dk5_obrot_kom: 0, dk5_od_sr: 0, dk5_do_sr: 0, dk5_zebro: 0, dk5_sciana: 0, dk5_zaokr_kom: 0, dk5_gleb: 0, dk5_rowek: 0, dk5_rzad: true, dk5_fala: true, dk5_fala_gl: 0, dk5_fala_ile: 0, dk5_kol_sr: 0, dk5_walek: 0, dk5_sruby: 0, dk5_sruby_sr: 0, dk5_sruby_m: 0, dk5_nakr_sr: 0, dk5_boki: 6, dk5_nakr_obrot: 0, dk5_pier: 0, dk5_kryzka: 0, dk5_srodek: 0, dk5_gwint: 3, dk5_plak_wys: 0, dk5_jakosc: 1, dk6_ile: 0, dk6_sr: 0, dk6_gleb: 0, dk6_szer: 0, dk6_pin: 0, dk6_pin_kat: 0, dk7_sr: 0, dk7_pasy: 0, dk7_pas_grub: 2, dk7_pas_wyst: 1, dk8_ile: 0, dk8_rs_sr: 0, dk8_m: 0, dk8_zeb_szer: 0, dk8_zeb_wys: 2, dk8_zeb_do_sr: 0, dk9_ile: 0, dk9_od_sr: 0, dk9_do_sr: 0, dk9_szer: 0, dk9_wys_konc: 0, dk9_obw: 0, dk9_obw_wys: 0, dk9_kop_sr: 0, beadlock: false, beadlock_szer: 26, beadlock_sruby: 24, dk6_kolki: true,
      turbo: false, tf_wewn: true, tf_nak_sr: 0, tf_l_poza: 0, tf_misa_sr: 0, tf_misa_gl: 60, tf_wciecie: 0, tf_wciecie_kat: 135, tf_pierscien_sr: 0, tf_gr_pola: 3, tf_t1_powt: 1, tf_t2_powt: 1, tf_sr: 0, tf_grub: 1.5, tf_stozek: 0, tf_z: 2, tf_otwor: 0, tf_ile: 20, tf_l_od_sr: 0, tf_l_do_sr: 0, tf_l_wys: 22, tf_l_wys2: 22, tf_l_kat: 18, tf_l_luk: 0, tf_l_ksztalt: 1, tf_stopka: 10, tf_mocow: 0, tf_nity: 3, tf_nit_sr: 5, tf_sruby: 10, tf_sruby_sr: 0,
      tf_kolor_tarczy: '#e8e9ec', tf_kolor_lop: '#c9ccd2', tf_kolor_nit: '#8d929b',
      tf_gr_wzor: 0, tf_gr_rzut: 0, tf_gr_ile: 24, tf_gr_rzedy: 3, tf_gr_linia: 3, tf_gr_od_sr: 0, tf_gr_do_sr: 0, tf_gr_obrot: 0, tf_gr_x: 0, tf_gr_y: 0, tf_gr_skala: 100, tf_kolor_wzor: '#17181c', tf_kolor_akcent: '#c8102e',
      tf_t1: '', tf_t1_czc: 0, tf_t1_roz: 28, tf_t1_sr: 0, tf_t1_kat: 0, tf_t1_odstep: 2, tf_t1_odwr: false, tf_t1_kolor: '#17181c',
      tf_t2: '', tf_t2_czc: 0, tf_t2_roz: 20, tf_t2_sr: 0, tf_t2_kat: 180, tf_t2_odstep: 2, tf_t2_odwr: true, tf_t2_kolor: '#c8102e',
      tarcza: false, tarcza_grub: 8, tarcza_z: 8, tarcza_r0: 75, tarcza_d1: 0,
      ...cutDefaults('wa', { on: false, ksztalt: 0, a: 50, b: 30, liczba: 10, r: 150 }),
      ...cutDefaults('wb', { on: false, ksztalt: 0, a: 16, b: 16, liczba: 20, r: 190 }),
    };
  }

  // Ustawienie wyjsciowe "Stance" (zapisane przez uzytkownika w grze 2026-12-22): od niego startuje kreator i do niego wraca "Od nowa".
  // defaults() zostaje bez zmian, bo na nim opieraja sie gotowe wzory i pliki z brakujacymi kluczami. To samo w wheelgen.h: wyjsciowe().
  function start() {
    return Object.assign(defaults(), { n_pretow: 5, piasta_grub: 42, srub_gleb: 18, piasta_stozek: 14, pret_z: 12, grad_g0: 150, grad_g1: 120, grad_s0: 115, grad_s1: 103, pierscien_szer: 64, srednica_cale: 22, szerokosc_j: 12.5, et: 65, studnia_gleb: 13, rant_wys: 12, gra_opona: 74, auto_kolo_p: -5, auto_kolo_t: 45, auto_opona_szer: -20, auto_wys_t: 34, auto_camber_p: -3, auto_camber_t: -3 });
  }

  // Parametry jednego zestawu wyciec (prefiks wa_ / wb_).
  function cutDefaults(pre, o) {
    const d = {
      on: false, cel: 0, ksztalt: 0, a: 30, b: 20, boki: 6, zaokr: 6, gladkosc: 32, obrot: 0,
      szyk: 0, wiaz: 0, liczba: 10, r: 140, kat0: 0, rzedy: 1, odstep: 30, odstep2: 30, przes: 0, ramka: 0, ramka_wys: 3, skos: 0,
    };
    Object.assign(d, o);
    const out = {};
    for (const k of Object.keys(d)) out[pre + '_' + k] = d[k];
    return out;
  }

  // ---- wektory -------------------------------------------------------------------------------------
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const vlen = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => { const l = vlen(a); return l > 1e-12 ? mul(a, 1 / l) : [0, 0, 0]; };

  // ---- siatka --------------------------------------------------------------------------------------
  class Mesh {
    constructor(weld) { this.weld = weld; this.p = []; this.f = []; this.map = new Map(); }
    v(x, y, z) {
      if (!this.weld) { this.p.push([x, y, z]); return this.p.length - 1; }
      const q = (a) => { const s = a * 1000; const r = s < 0 ? -Math.round(-s) : Math.round(s); return (r + 1048576) & 0x1FFFFF; };
      const k = q(x) + ' ' + q(y) + ' ' + q(z);
      const g = this.map.get(k);
      if (g !== undefined) return g;
      this.p.push([x, y, z]);
      const id = this.p.length - 1;
      this.map.set(k, id);
      return id;
    }
    tri(a, b, c) { if (a === b || b === c || a === c) return; this.f.push(a, b, c); }
    quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  }

  // Ujednolica orientacje trojkatow i obraca skladowe tak, zeby objetosc byla dodatnia (normalne na zewnatrz).
  function orient(m) {
    const rep = { openEdges: 0, nonManifold: 0, components: 0, flipped: 0 };
    const f = m.f, nt = f.length / 3;
    const em = new Map();
    const ekey = (a, b) => Math.min(a, b) * 67108864 + Math.max(a, b);
    for (let t = 0; t < nt; ++t)
      for (let e = 0; e < 3; ++e) {
        const a = f[3 * t + e], b = f[3 * t + (e + 1) % 3];
        const k = ekey(a, b);
        let l = em.get(k);
        if (!l) { l = []; em.set(k, l); }
        l.push(t, a < b ? 1 : -1);
      }
    for (const l of em.values()) {
      if (l.length === 2) ++rep.openEdges; else if (l.length > 4) ++rep.nonManifold;
    }
    const flip = new Int8Array(nt), seen = new Int8Array(nt);
    for (let s = 0; s < nt; ++s) {
      if (seen[s]) continue;
      ++rep.components;
      const stack = [s], comp = [];
      seen[s] = 1;
      while (stack.length) {
        const t = stack.pop();
        comp.push(t);
        for (let e = 0; e < 3; ++e) {
          const a = f[3 * t + e], b = f[3 * t + (e + 1) % 3];
          const l = em.get(ekey(a, b));
          if (l.length !== 4) continue;
          let dt = 0;
          for (let i = 0; i < 4; i += 2) if (l[i] === t) dt = l[i + 1];
          const actT = flip[t] ? -dt : dt;
          for (let i = 0; i < 4; i += 2) {
            const u = l[i];
            if (u === t || seen[u]) continue;
            flip[u] = l[i + 1] === actT ? 1 : 0;
            seen[u] = 1;
            stack.push(u);
          }
        }
      }
      let vol = 0;
      for (const t of comp) {
        const p0 = m.p[f[3 * t]];
        let p1 = m.p[f[3 * t + 1]], p2 = m.p[f[3 * t + 2]];
        if (flip[t]) { const w = p1; p1 = p2; p2 = w; }
        vol += dot(p0, cross(p1, p2)) / 6.0;
      }
      if (vol < 0) { for (const t of comp) flip[t] ^= 1; ++rep.flipped; }
    }
    for (let t = 0; t < nt; ++t) if (flip[t]) { const w = f[3 * t + 1]; f[3 * t + 1] = f[3 * t + 2]; f[3 * t + 2] = w; }
    return rep;
  }

  // Wierzcholki per naroznik z wygladzaniem do kata creaseDeg (jak Edge Split 35 st. w Blenderze).
  function finalize(m, creaseDeg, scale) {
    creaseDeg = creaseDeg === undefined ? 35 : creaseDeg;
    scale = scale === undefined ? 1 : scale;
    const f = m.f, nt = f.length / 3, nv = m.p.length;
    const fn = new Array(nt), fu = new Array(nt);
    const adj = new Array(nv);
    for (let i = 0; i < nv; ++i) adj[i] = [];
    for (let t = 0; t < nt; ++t) {
      const a = m.p[f[3 * t]], b = m.p[f[3 * t + 1]], c = m.p[f[3 * t + 2]];
      fn[t] = cross(sub(b, a), sub(c, a));
      fu[t] = unit(fn[t]);
      for (let e = 0; e < 3; ++e) adj[f[3 * t + e]].push(t);
    }
    const cc = Math.cos(creaseDeg * PI / 180);
    const pos = new Float32Array(nt * 9), nrm = new Float32Array(nt * 9);
    let o = 0;
    for (let t = 0; t < nt; ++t)
      for (let e = 0; e < 3; ++e) {
        const vi = f[3 * t + e];
        let n = [0, 0, 0];
        for (const g of adj[vi]) if (dot(fu[t], fu[g]) > cc) n = add(n, fn[g]);
        n = unit(n);
        if (vlen(n) < 0.5) n = fu[t];
        const p = m.p[vi];
        pos[o] = p[0] * scale; pos[o + 1] = p[1] * scale; pos[o + 2] = p[2] * scale;
        nrm[o] = n[0]; nrm[o + 1] = n[1]; nrm[o + 2] = n[2];
        o += 3;
      }
    return { pos, nrm, count: nt * 3 };
  }

  // ---- budowanie -----------------------------------------------------------------------------------
  // Obraca zamkniety profil (r, z) dookola osi kola: tak powstaje beben i pierscien.
  function revolve(m, prof, segm) {
    const n = prof.length;
    const ring = [];
    for (let i = 0; i < n; ++i) {
      const r = new Array(segm);
      for (let k = 0; k < segm; ++k) {
        const a = 2 * PI * k / segm;
        r[k] = m.v(prof[i][0] * Math.cos(a), prof[i][0] * Math.sin(a), prof[i][1]);
      }
      ring.push(r);
    }
    for (let i = 0; i < n; ++i) {
      const j = (i + 1) % n;
      for (let k = 0; k < segm; ++k) {
        const k2 = (k + 1) % segm;
        m.quad(ring[i][k], ring[i][k2], ring[j][k2], ring[j][k]);
      }
    }
  }

  // Kierunek prostopadly do odcinka pq.
  function nrm2(p, q) {
    const dr = q[0] - p[0], dz = q[1] - p[1];
    let l = Math.hypot(dr, dz);
    if (l < 1e-12) l = 1;
    return [dz / l, -dr / l];
  }

  // Odsuwa linie profilu o d: daje grubosc scianki.
  function offsetLoop(pts, d) {
    const n = pts.length, out = [];
    for (let i = 0; i < n; ++i) {
      const a = pts[Math.max(i - 1, 0)], b = pts[i], c = pts[Math.min(i + 1, n - 1)];
      const n1 = i > 0 ? nrm2(a, b) : nrm2(b, c);
      const n2 = i < n - 1 ? nrm2(b, c) : nrm2(a, b);
      let nx = n1[0] + n2[0], nz = n1[1] + n2[1];
      let l = Math.hypot(nx, nz);
      if (l < 1e-12) l = 1;
      nx /= l; nz /= l;
      const k = Math.max(0.5, nx * n1[0] + nz * n1[1]);
      out.push([b[0] - nx * d / k, b[1] - nz * d / k]);
    }
    return out;
  }

  // Polokragle zakonczenie scianki miedzy punktami a i b, wypukle w strone t.
  function capArc(a, b, t, mm) {
    mm = mm || 6;
    const cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2;
    const hx = (a[0] - b[0]) / 2, hz = (a[1] - b[1]) / 2;
    const rad = Math.hypot(hx, hz);
    const out = [];
    for (let k = 1; k < mm; ++k) {
      const f = PI * k / mm;
      out.push([cx + hx * Math.cos(f) + t[0] * rad * Math.sin(f), cz + hz * Math.cos(f) + t[1] * rad * Math.sin(f)]);
    }
    return out;
  }

  // Promien obreczy na wysokosci z (wzdluz osi).
  function rOut(H, z) {  // H: (z, r)
    z = Math.abs(z);
    if (z >= H[H.length - 1][0]) return H[H.length - 1][1];
    for (let i = 0; i + 1 < H.length; ++i)
      if (H[i][0] <= z && z <= H[i + 1][0]) {
        const d = H[i + 1][0] - H[i][0];
        const t = d > 0 ? (z - H[i][0]) / d : 0;
        return H[i][1] + (H[i + 1][1] - H[i][1]) * t;
      }
    return H[0][1];
  }

  // Przekroj ramienia: n bokow, szerokosc w, glebokosc h, obrot rot.
  function profil(n, w, h, rot) {
    const pts = [];
    const c = Math.cos(PI / n);
    for (let j = 0; j < n; ++j) {
      const a = 2 * PI * j / n + PI / n;
      let x, y;
      if (n === 4) { x = Math.cos(a) / c * w / 2; y = Math.sin(a) / c * h / 2; }
      else { x = Math.cos(a) * w / 2; y = Math.sin(a) * h / 2; }
      pts.push([x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot)]);
    }
    return pts;
  }

  // Ramka przekroju w kazdym punkcie sciezki: s = w poprzek ramienia (poziomo), u = w glab.
  function ramki(path) {
    const np = path.length, Z = [0, 0, 1], out = [];
    for (let i = 0; i < np; ++i) {
      const t = unit(sub(path[Math.min(i + 1, np - 1)], path[Math.max(i - 1, 0)]));
      let s = cross(Z, t);
      if (vlen(s) < 1e-6) s = [1, 0, 0];
      s = unit(s);
      out.push({ s, u: unit(cross(t, s)) });
    }
    return out;
  }

  // Tor ramienia: punkty, ramka przekroju, odleglosc od poczatku (len), skala szerokosci (kx) i wysokosc punktu przekroju wys(i, y) w kazdym punkcie.
  // koniec(q, P, l) dosuwa punkt ramienia do sciany obreczy; null = bez poprawki.
  function torProsty(path) {
    const len = [0];
    for (let i = 1; i < path.length; ++i) len.push(len[i - 1] + vlen(sub(path[i], path[i - 1])));
    const jeden = path.map(() => 1);
    return { path, fr: ramki(path), len, kx: jeden, wys: (i, y) => y, koniec: null };
  }

  // Przeciaga przekroj po torze: tak powstaje pelne ramie. czapka = trojkaty zamykajace konce (przekroj z rowkiem nie jest wypukly).
  function sweep(m, T, prof, czapka) {
    const path = T.path, np = path.length, n = prof.length;
    const rings = [];
    for (let i = 0; i < np; ++i) {
      const s = T.fr[i].s, u = T.fr[i].u;
      const r = new Array(n);
      for (let j = 0; j < n; ++j) {
        let q = add(add(path[i], mul(s, prof[j][0] * T.kx[i])), mul(u, T.wys(i, prof[j][1])));
        if (T.koniec) q = T.koniec(q, path[i], T.len[i]);
        r[j] = m.v(q[0], q[1], q[2]);
      }
      rings.push(r);
    }
    for (let i = 0; i + 1 < np; ++i)
      for (let j = 0; j < n; ++j) {
        const j2 = (j + 1) % n;
        m.quad(rings[i][j], rings[i][j2], rings[i + 1][j2], rings[i + 1][j]);
      }
    if (czapka) for (let j = 0; j < czapka.length; j += 3) {
      const a = czapka[j], b = czapka[j + 1], c = czapka[j + 2];
      m.tri(rings[0][a], rings[0][c], rings[0][b]);
      m.tri(rings[np - 1][a], rings[np - 1][b], rings[np - 1][c]);
    }
    else for (let j = 1; j + 1 < n; ++j) {
      m.tri(rings[0][0], rings[0][j + 1], rings[0][j]);
      m.tri(rings[np - 1][0], rings[np - 1][j], rings[np - 1][j + 1]);
    }
  }

  // Srodkowa linia ramienia od piasty (R0, Z0) do obreczy (R1, Z1), ze skretem i wybrzuszeniem.
  function sciezka(a0, znak, R0, R1, Z0, Z1, skret, bulge, np) {
    const pts = [];
    for (let k = 0; k <= np; ++k) {
      const t = k / np;
      const r = R0 + (R1 - R0) * t, a = a0 + znak * skret * t;
      const z = Z0 + (Z1 - Z0) * t + bulge * Math.sin(PI * t);
      pts.push([r * Math.cos(a), r * Math.sin(a), z]);
    }
    return pts;
  }

  // ---- nowe ramiona: zwezane, concave, z faza i rowkiem, w ksztalcie Y ---------------------------------
  // Przekroj ramienia o szerokosci w: { q: wielokat, front: glebokosc fazy / rowka, czapka: trojkaty na konce ramienia z rowkiem, bez rowka null }. Prostokat bez obrotu moze miec sfazowane przednie krawedzie i rowek.
  // Faza jest nieco stromsza niz 45 stopni, zeby krawedz zostala ostra takze na mocno wygietym ramieniu.
  function przekroj(p, w, hMin, rowek) {
    const n = Math.max(3, p.pret_boki | 0), h = p.pret_gleb;
    if (n === 4 && p.pret_obrot === 0) {
      let c = Math.min(p.pret_faza, w * 0.3, hMin * 0.4); if (!(c > 0.05)) c = 0;
      const g = Math.min(Math.min(rowek, 80) / 100 * w / 2, w / 2 - c - w * 0.05), d = Math.min(p.pret_rowek_gl, hMin * 0.6), r = g > 0.05 && d > 0.05, y = h / 2;
      const q = [[-w / 2, -y], [w / 2, -y], [w / 2, y - c * 1.2]]; let czapka = null;
      if (c > 0) q.push([w / 2 - c, y]);
      if (r) { const f = g - Math.min(d * 0.5, g * 0.4); q.push([g, y], [f, y - d], [-f, y - d], [-g, y]);
        const i = q.length - 3, k = i + (c > 0 ? 4 : 3);   // i = prawy dol rowka, k = ostatni punkt; po bokach rowka wachlarze z jego rogow
        czapka = [i + 1, 0, 1, i + 1, 1, i]; for (let j = 1; j + 1 < i; ++j) czapka.push(i, j, j + 1); for (let j = i + 2; j < k; ++j) czapka.push(i + 1, j, j + 1); czapka.push(i + 1, k, 0); }
      if (c > 0) q.push([-w / 2 + c, y]);
      q.push([-w / 2, y - c * 1.2]);
      return { q, front: Math.max(c * 1.2, r ? d : 0), czapka };
    }
    return { q: profil(n, w, h, p.pret_obrot * PI / 180), front: -1, czapka: null };
  }
  // Gradient: 5 wartosci w % na drodze od piasty (t = 0) do obreczy (t = 1), miedzy nimi plynna krzywa, ktora nie wychodzi poza sasiednie wartosci.
  function gradient(p, co) {
    const y = [0, 1, 2, 3, 4].map((i) => { const v = p['grad_' + co + i]; return Math.max(0.1, Math.min(4, (v === undefined ? 100 : v) / 100)); }), d = [], m = [];
    for (let i = 0; i < 4; ++i) d.push(y[i + 1] - y[i]);
    for (let i = 0; i < 5; ++i) { const a = d[Math.max(0, i - 1)], b = d[Math.min(3, i)]; m.push(a * b > 0 ? 2 * a * b / (a + b) : 0); }
    return (t) => {
      const x = Math.max(0, Math.min(4, t * 4)), i = Math.min(3, Math.floor(x)), s = x - i, u = 1 - s;
      return y[i] + d[i] * s * s * (3 - 2 * s) + m[i] * s * u * u - m[i + 1] * s * s * u;
    };
  }
  const maGradient = (p) => [0, 1, 2, 3, 4].some((i) => p['grad_g' + i] !== 100 || p['grad_s' + i] !== 100);
  // Czy ustawienia uzywaja czegos, czego nie umie stare, proste ramie. Gdy nie, siatka zostaje dokladnie taka jak dawniej.
  function noweRamiona(p) {
    return !!p._hex || p.wzor > 2 || (p.pret_grupa > 1 && (p.pret_grupa_typ | 0) === 1) || maGradient(p) || p.pret_szer2 > 0 || p.pret_gleb2 > 0 || p.pret_concave !== 0 || ((p.pret_boki | 0) === 4 && p.pret_obrot === 0 && (p.pret_faza > 0 || p.pret_rowek > 0));
  }

  // Wymiary wspolne dla wszystkich ramion felgi. Z0 = srodek przekroju przy piascie, hw = polowa szerokosci obreczy.
  function geoRamion(p, Z0, hw) {
    const h0 = p.pret_gleb, hk = p.pret_gleb2 > 0 ? p.pret_gleb2 : h0, w0 = p.pret_szer, y = p.wzor > 2, gg = gradient(p, 'g'), sz = gradient(p, 's');
    const h = (t) => (h0 + (hk - h0) * t) * gg(t), h1 = h(1);   // glebokosc w miejscu t; przod zostaje, zmienia sie tyl
    let hMin = Math.min(h(0), h1); for (let i = 1; i < 8; ++i) hMin = Math.min(hMin, h(i / 8));
    const przod = Z0 + h0 / 2, koniec = przod + 1;   // front przy piascie i przy obreczy (bez concave)
    let C = p.pret_concave;                          // concave: front przy obreczy nie wychodzi poza rant, tyl nie wychodzi z drugiej strony
    if (C > 0) C = Math.max(0, Math.min(C, hw - 3 - koniec)); else C = Math.min(0, Math.max(C, h1 - hw + 3 - koniec));
    const g = { y, h, sz, hMin, wyg: wygiecie(p), h0, h1, w0, przod, C, wyp: p.pret_wypuk, skret: p.skret * PI / 180, tp: 0, wa: w0, wb: p.pret_szer2 > 0 ? p.pret_szer2 : w0, lat0: [0, 0], lat1: 0, Z1: koniec + C - h1 / 2 };
    if (y) { g.tp = Math.max(0, Math.min(90, p.pret_podzial)) / 100; g.wa = w0 * 0.55; g.wb = p.pret_szer2 > 0 ? p.pret_szer2 : w0 * 0.6; }
    return g;
  }
  // Przebieg wygiecia od piasty (t = 0) do obreczy (t = 1): im wiekszy wykladnik, tym dluzej ramie albo tarcza jest prosta.
  const wygiecie = (p) => { const k = Math.max(0.5, Math.min(12, p.concave_ksz)); return k === 1.5 ? (t) => t * Math.sqrt(t) : (t) => Math.pow(t, k); };
  const skos = (tg) => Math.min(2.5, Math.sqrt(1 + tg * tg));   // o ile szersze jest ramie mierzone w poprzek promienia
  // Poczatek obu ramion pary dobrany tak, zeby ich zewnetrzne krawedzie wychodzily rowno z krawedzi pnia.
  function rozwidlenie(g) {
    const dR = g.R1 - g.R0, r = g.R0 + dR * g.tp, tp = r * g.skret / dR, w0 = g.w0 * g.sz(g.tp), wa = g.wa * g.sz(g.tp);
    for (const s of [0, 1]) {
      let l = (w0 - wa) / 2;
      for (let k = 0; k < 8; ++k) l = (w0 * skos(tp) - wa * skos(tp + (s ? 1 : -1) * ((g.lat1 - l) / (dR * (1 - g.tp)) - l / r))) / 2;
      g.lat0[s] = l;
    }
  }
  // Odchylenie ramienia pary (para = -1 / 1) od osi szprychy Y w miejscu t (0 = piasta, 1 = obrecz): [kat, pochodna kata po t].
  function katPary(g, t, para) {
    const r = g.R0 + (g.R1 - g.R0) * t, l0 = g.lat0[para > 0 ? 1 : 0], k = t >= g.tp ? (g.lat1 - l0) / (1 - g.tp) : 0, lat = l0 + k * (t - g.tp);
    return [lat / r, (k * r - lat * (g.R1 - g.R0)) / (r * r)];
  }
  // Ramie odsuniete w bok o lat mm od promienia: [kat na promieniu r, nachylenie r * pochodna kata]. Dzieki asin biegnie dokladnie rownolegle.
  const wBok = (lat, r) => { const x = Math.max(-0.95, Math.min(0.95, lat / r)); return [Math.asin(x), -x / Math.sqrt(1 - x * x)]; };
  // Tor od t0 do t1. zn = kierunek skretu, para = 0 cala szprycha albo pien Y, -1 / 1 = lewe / prawe ramie Y, front = glebokosc fazy / rowka przekroju.
  // lat = stale odsuniecie w bok (mm), gdy ramiona w grupie biegna rownolegle.
  // Przekroj stoi zawsze prostopadle do promienia, wiec fronty krzyzujacych sie ramion leza na tej samej wysokosci.
  function torNowy(g, a0, zn, para, t0, t1, n, front, lat) {
    const T = { path: [], fr: [], len: [], kx: [], wys: null, koniec: g.koniec }, H = [], K = [], ref = para ? g.wa : g.w0;
    for (let k = 0; k <= n; ++k) {
      const t = t0 + (t1 - t0) * k / n, r = g.R0 + (g.R1 - g.R0) * t, kp = para ? katPary(g, t, para) : [0, 0], od = lat ? wBok(lat, r) : [0, 0];
      const a = a0 + zn * g.skret * t + para * kp[0] + od[0], h = g.h(t);
      const w = (!g.y ? g.w0 + (g.wb - g.w0) * t : para ? g.wa + (g.wb - g.wa) * (t - g.tp) / (1 - g.tp) : g.w0) * g.sz(t);
      const z = g.przod + t + g.C * g.wyg(t) + g.wyp * Math.sin(PI * t) - h / 2;
      T.path.push([r * Math.cos(a), r * Math.sin(a), z]);
      T.fr.push({ s: [-Math.sin(a), Math.cos(a), 0], u: [0, 0, 1] });
      T.len.push(r - g.R0); T.kx.push(w / ref * skos(r * (zn * g.skret + para * kp[1]) / (g.R1 - g.R0) + od[1]));
      H.push(h); K.push(front > 0 ? Math.min(w / ref, h * 0.6 / front) : 1);
    }
    // Faza i rowek maleja razem z szerokoscia (ten sam kat), a tyl ramienia idzie za glebokoscia. Inne przekroje sa po prostu splaszczane.
    T.wys = front < 0 ? (i, y) => y * H[i] / g.h0 : (i, y) => (y <= -g.h0 / 2 + 1e-9 ? -H[i] / 2 : H[i] / 2 - (g.h0 / 2 - y) * K[i]);
    return T;
  }

  // Skorygowane wymiary piasty (skrajne wartosci suwakow przyciete tak, by gniazda srub sie miescily).
  function wymiaryPiasty(p) {
    const ET = p.et;
    const N = Math.max(3, p.liczba_srub);
    let hr = p.srub_otwor / 2;
    let cr = Math.max(p.srub_stozek / 2, hr + 0.5, 1);
    // Skrajne wartosci: PCD podnoszony tak, by gniazda sie miescily (miedzy soba i wokol otworu srodkowego).
    const rb = Math.max(p.pcd / 2, (cr + 1.5) / Math.sin(PI / N), cr + 13);
    hr = Math.max(Math.min(hr, cr - 0.5), 0.5);
    const rb0 = Math.max(10, Math.min(p.otwor / 2, rb - cr - 3));
    const Rh = Math.max(p.piasta_srednica / 2, rb + cr + 11, rb0 + 20);
    const Rin = Rh - 8;
    const T = p.piasta_grub;
    const C = Math.min(p.piasta_wkles, Math.max(0, T - 3)), st = Math.max(0, p.piasta_stozek || 0);   // C < 0: srodek grubszy niz brzeg
    // Stozek gniazda nie moze wyjsc poza grubosc piasty (kat 60 stopni): ogranicz promien gniazda.
    cr = Math.max(Math.min(cr, hr + Math.max(0, T - Math.max(0, C) - 3) * Math.tan(30 * PI / 180)), hr + 0.3);
    const zfront = (r) => {
      let u = (r - rb0) / Math.max(Rin - rb0, 1);
      u = Math.max(0, Math.min(1, u));
      return ET + T - C * (1 - u * u);
    };
    return { ET, N, hr, cr, rb, rb0, Rh, Rin, T, C, st, zfront };
  }

  // Piasta: front i tyl jako siatka z otworami (kliny wokol srub), sciany otworow (stozek + walec), otwor srodkowy i obrzeze.
  function buildHub(m, p) {
    const { ET, N, hr, cr, rb, rb0, Rh, Rin, T, st, zfront } = wymiaryPiasty(p);
    const EB = ET - Math.max(0, p.piasta_tyl || 0);   // tyl piasty: piasta_tyl dodaje material w strone auta, front zostaje
    const Ma = Math.max(4, Math.floor(p.segmenty / N));
    const Ms = Math.max(3, Math.floor((Rin - rb0) / 6));
    const K = 4;
    const hw = PI / N;
    const frontRow = new Array(N), backRow = new Array(N);

    const wedge = (i, front, rO, rHole, useDir) => {
      const a0 = 2 * PI * i / N;
      const Px = rb * Math.cos(a0), Py = rb * Math.sin(a0);
      const B = [];
      for (let k = 0; k < Ma; ++k) B.push([a0 - hw + 2 * hw * k / Ma, rO]);
      // Wspolna krawedz dwoch klinow liczona w obu tak samo (ten sam kat i promien), inaczej zaokraglenie moze ja rozerwac.
      const kr = (d, j) => [PI * ((2 * i + d + 2 * N) % (2 * N)) / N, rO - (rO - rb0) * j / (Ms + 1)];
      for (let j = 0; j <= Ms + 1; ++j) B.push(kr(1, j));
      for (let k = 1; k < Ma; ++k) B.push([a0 + hw - 2 * hw * k / Ma, rb0]);
      for (let j = Ms + 1; j > 0; --j) B.push(kr(-1, j));
      const M = B.length;
      const ids = [];
      for (let s = 0; s <= K; ++s) ids.push(new Array(M));
      const dirs = new Array(M);
      for (let k = 0; k < M; ++k) {
        const bx = B[k][1] * Math.cos(B[k][0]), by = B[k][1] * Math.sin(B[k][0]);
        let dx = bx - Px, dy = by - Py;
        const dl = Math.hypot(dx, dy);
        dx /= dl; dy /= dl;
        if (useDir) { dx = useDir[k][0]; dy = useDir[k][1]; }
        dirs[k] = [dx, dy];
        const hx = Px + rHole * dx, hy = Py + rHole * dy;
        for (let s = 0; s <= K; ++s) {
          const t = s / K;
          const x = s === K ? bx : hx + (bx - hx) * t, y = s === K ? by : hy + (by - hy) * t;
          const z = front ? zfront(Math.hypot(x, y)) : EB;
          ids[s][k] = m.v(x, y, z);
        }
      }
      for (let s = 0; s < K; ++s)
        for (let k = 0; k < M; ++k) {
          const k2 = (k + 1) % M;
          m.quad(ids[s][k], ids[s + 1][k], ids[s + 1][k2], ids[s][k2]);
        }
      return { ids: ids[0], dir: dirs };
    };

    for (let i = 0; i < N; ++i) {
      frontRow[i] = wedge(i, true, Rin, cr, null);
      backRow[i] = wedge(i, false, Rh + st - 4, hr, frontRow[i].dir);
    }

    // sciany otworow
    const dz = (cr - hr) / Math.tan(30 * PI / 180);
    const zfp = zfront(rb);
    const d = Math.max(dz, Math.min(p.srub_gleb, zfp - ET - 1.5));
    for (let i = 0; i < N; ++i) {
      const a0 = 2 * PI * i / N;
      const Px = rb * Math.cos(a0), Py = rb * Math.sin(a0);
      let minF = 1e9;
      for (const id of frontRow[i].ids) minF = Math.min(minF, m.p[id][2]);
      let zc = Math.min(zfp - d + dz, minF - 0.3);
      const zt2 = Math.max(ET + 1, zc - dz);
      zc = Math.max(zc, zt2 + 0.2);
      const M = frontRow[i].ids.length;
      const rB = new Array(M), rC = new Array(M);
      for (let k = 0; k < M; ++k) {
        const dd = frontRow[i].dir[k];
        rB[k] = m.v(Px + cr * dd[0], Py + cr * dd[1], zc);
        rC[k] = m.v(Px + hr * dd[0], Py + hr * dd[1], zt2);
      }
      for (let k = 0; k < M; ++k) {
        const k2 = (k + 1) % M;
        m.quad(frontRow[i].ids[k], rB[k], rB[k2], frontRow[i].ids[k2]);
        m.quad(rB[k], rC[k], rC[k2], rB[k2]);
        m.quad(rC[k], backRow[i].ids[k], backRow[i].ids[k2], rC[k2]);
      }
    }

    // obrzeze (zewnetrzne) i otwor srodkowy
    const NM = N * Ma;
    const za = T * 0.62, zb = Math.min(4, T * 0.3), chZ = [[Rin, ET + T], [Rh, ET + za]];
    if (st > 0) for (let i = 1; i < 6; ++i) chZ.push([Rh + st * i * i / 36, ET + za + (zb - za) * i / 6]);   // lagodne rozszerzenie do tylu
    chZ.push([Rh + st, ET + zb]);
    if (EB < ET) chZ.push([Rh + st, EB + zb]);
    chZ.push([Rh + st - 4, EB]);
    const band = chZ.map(() => []);
    const boreT = new Array(NM), boreB = new Array(NM);
    for (let j = 0; j < NM; ++j) {
      const th = 2 * PI / NM * j - hw;
      for (let q = 0; q < chZ.length; ++q) band[q][j] = m.v(chZ[q][0] * Math.cos(th), chZ[q][0] * Math.sin(th), chZ[q][1]);
      boreT[j] = m.v(rb0 * Math.cos(th), rb0 * Math.sin(th), zfront(rb0));
      boreB[j] = m.v(rb0 * Math.cos(th), rb0 * Math.sin(th), EB);
    }
    for (let j = 0; j < NM; ++j) {
      const j2 = (j + 1) % NM;
      for (let q = 0; q + 1 < chZ.length; ++q) m.quad(band[q][j], band[q][j2], band[q + 1][j2], band[q + 1][j]);
      m.quad(boreT[j], boreT[j2], boreB[j2], boreB[j]);
    }
  }


  // ---- tarcza z wycieciami ---------------------------------------------------------------------------
  // Ksztalt wyciecia w ukladzie lokalnym: os x = kierunek promienia (na zewnatrz), os y = styczna. Wynik: lista [x,y].
  function ksztaltPoly(c, Rc) {
    const a = Math.max(0.5, c.a), b = Math.max(0.5, c.b);
    const gl = Math.max(6, Math.min(720, c.gladkosc | 0));
    const n = Math.max(3, Math.min(640, c.boki | 0));
    const out = [];
    switch (c.ksztalt | 0) {
      case 0: for (let i = 0; i < gl; ++i) { const t = 2 * PI * i / gl; out.push([Math.cos(t) * a / 2, Math.sin(t) * a / 2]); } break;
      case 1: for (let i = 0; i < gl; ++i) { const t = 2 * PI * i / gl; out.push([Math.cos(t) * a / 2, Math.sin(t) * b / 2]); } break;
      case 2: out.push([-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]); break;
      case 3: {
        const rc = Math.max(0.2, Math.min(c.zaokr, a / 2 - 0.1, b / 2 - 0.1));
        const seg = Math.max(3, Math.floor(gl / 4));
        const cs = [[a / 2 - rc, b / 2 - rc, 0], [-a / 2 + rc, b / 2 - rc, PI / 2], [-a / 2 + rc, -b / 2 + rc, PI], [a / 2 - rc, -b / 2 + rc, 1.5 * PI]];
        for (const [cx, cy, a0] of cs)
          for (let i = 0; i <= seg; ++i) { const t = a0 + (PI / 2) * i / seg; out.push([cx + rc * Math.cos(t), cy + rc * Math.sin(t)]); }
        break;
      }
      case 4: out.push([a / 2, 0], [0, b / 2], [-a / 2, 0], [0, -b / 2]); break;
      case 5: out.push([a / 2, 0], [-a / 2, b / 2], [-a / 2, -b / 2]); break;
      case 6: for (let i = 0; i < n; ++i) { const t = 2 * PI * i / n; out.push([Math.cos(t) * a / 2, Math.sin(t) * b / 2]); } break;
      case 7: {
        const ri = Math.min(b, a - 0.2) / 2;
        for (let i = 0; i < 2 * n; ++i) { const t = PI * i / n, r = i % 2 ? ri : a / 2; out.push([Math.cos(t) * r, Math.sin(t) * r]); }
        break;
      }
      case 8: {
        const r = Math.min(b, a - 0.2) / 2, cx = -a / 2 + r, d = a / 2 - cx;
        const al = Math.acos(Math.min(1, r / d));
        out.push([a / 2, 0]);
        const m = Math.max(6, gl);
        for (let i = 0; i <= m; ++i) { const t = al + (2 * PI - 2 * al) * i / m; out.push([cx + r * Math.cos(t), r * Math.sin(t)]); }
        break;
      }
      case 9: {  // szczelina luku: dlugosc a (mm) wzdluz okregu o promieniu Rc, szerokosc b
        const w2 = Math.max(0.3, Math.min(b / 2, Rc - 1));
        const th = Math.min(PI * 0.9, a / Rc) / 2;
        const na = Math.max(3, Math.floor(gl / 2)), nc = Math.max(4, Math.floor(gl / 4));
        const P = (r, t) => [r * Math.cos(t) - Rc, r * Math.sin(t)];
        for (let i = 0; i <= na; ++i) out.push(P(Rc + w2, -th + 2 * th * i / na));
        for (let j = 1; j < nc; ++j) { const t = th + PI * j / nc; out.push([Rc * Math.cos(th) + w2 * Math.cos(t) - Rc, Rc * Math.sin(th) + w2 * Math.sin(t)]); }
        for (let i = 0; i <= na; ++i) out.push(P(Rc - w2, th - 2 * th * i / na));
        for (let j = 1; j < nc; ++j) { const t = -th + PI + PI * j / nc; out.push([Rc * Math.cos(th) + w2 * Math.cos(t) - Rc, -Rc * Math.sin(th) + w2 * Math.sin(t)]); }
        break;
      }
      case 10: {  // okno: wycinek pierscienia z zaokraglonymi rogami, dlugosc a (mm) wzdluz okregu o promieniu Rc, wysokosc b wzdluz promienia
        const am = Math.min(a, Rc * PI * 1.8), rc = Math.max(0.2, Math.min(c.zaokr, am / 2 - 0.1, b / 2 - 0.1)), seg = Math.max(3, Math.floor(gl / 4)), na = Math.max(3, Math.floor(gl / 4));
        const sk = (c.skos || 0) * PI / 180;   // skos: zewnetrzny brzeg obrocony wzgledem wewnetrznego, boki okna ida wtedy po spirali
        const P = (v, u) => { const r = Math.max(1, Rc + v), t = u / Rc + sk * v / b; out.push([r * Math.cos(t) - Rc, r * Math.sin(t)]); };
        const X = b / 2 - rc, Y = am / 2 - rc, luk = (cx, cy, a0) => { for (let i = 0; i <= seg; ++i) { const t = a0 + (PI / 2) * i / seg; P(cx + rc * Math.cos(t), cy + rc * Math.sin(t)); } };
        const bok = (u, v0, v1) => { if (sk !== 0) for (let i = 1; i < na; ++i) P(v0 + (v1 - v0) * i / na, u); };
        luk(X, Y, 0); bok(am / 2, X, -X); luk(-X, Y, PI / 2);
        for (let i = 1; i < na; ++i) P(-b / 2, Y - 2 * Y * i / na);
        luk(-X, -Y, PI); bok(-am / 2, -X, X); luk(X, -Y, 1.5 * PI);
        for (let i = 1; i < na; ++i) P(b / 2, -Y + 2 * Y * i / na);
        break;
      }
      default: break;
    }
    return out;
  }

  // Srodki wyciec: [{x, y, ex, ey, rc}] (ex,ey = kierunek lokalnej osi x).
  function srodkiWyciec(p, pre) {
    const g = (k) => p[pre + '_' + k];
    const out = [];
    const lim = 4000;
    let n = Math.max(1, g('liczba') | 0);
    const rz = Math.max(1, g('rzedy') | 0);
    const kat0 = g('kat0') * PI / 180, przes = g('przes') * PI / 180;
    const Nb = Math.max(2, p.n_pretow | 0);
    let base = [0];
    const w = g('wiaz') | 0;
    if (g('szyk') !== 1 && w > 0) {
      n = Nb;
      if (w === 2) base = [PI / Nb];
      else if (w === 3) { n = 2 * Nb; base = [0]; }
    }
    if (g('szyk') === 1) {  // siatka prostokatna: kolumny = liczba, rzedy = rzedy, srodek w (0,0), obrot calosci = kat0
      const nx = Math.min(n, 400), ny = Math.min(rz, 400), dx = g('odstep2'), dy = g('odstep');
      const ca = Math.cos(kat0), sa = Math.sin(kat0);
      for (let j = 0; j < ny; ++j) for (let i = 0; i < nx; ++i) {
        const lx = (i - (nx - 1) / 2) * dx, ly = (j - (ny - 1) / 2) * dy;
        out.push({ x: lx * ca - ly * sa, y: lx * sa + ly * ca, ex: ca, ey: sa, rc: Math.hypot(lx, ly) });
        if (out.length >= lim) return out;
      }
      return out;
    }
    const R0 = g('r'), od = g('odstep');
    const pushAt = (rad, ang) => { out.push({ x: rad * Math.cos(ang), y: rad * Math.sin(ang), ex: Math.cos(ang), ey: Math.sin(ang), rc: rad }); };
    if (g('szyk') === 2) {  // spirala: liczba punktow na zwoj, rzedy = zwoje
      const tot = Math.min(n * rz, lim);
      for (let i = 0; i < tot; ++i) pushAt(R0 + od * i / n, kat0 + 2 * PI * i / n);
      return out;
    }
    for (let r = 0; r < rz; ++r)
      for (let k = 0; k < n; ++k) {
        let ang = kat0 + 2 * PI * k / n + r * przes;
        if (w === 3 && g('szyk') === 0) { ang = kat0 + 2 * PI * Math.floor(k / 2) / Nb + (k % 2 ? 0.5 : -0.5) * (p.pret_rozstaw * PI / 180) + r * przes; }
        else if (w > 0) ang += base[0];
        pushAt(R0 + r * od, ang);
        if (out.length >= lim) return out;
      }
    return out;
  }

  function segDist(a, b, c, d) {  // minimalny dystans miedzy odcinkami ab i cd (0 gdy sie przecinaja)
    const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const d1 = o(c, d, a), d2 = o(c, d, b), d3 = o(a, b, c), d4 = o(a, b, d);
    if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return 0;
    const ps = (p, q, r) => {
      const vx = r[0] - q[0], vy = r[1] - q[1], l2 = vx * vx + vy * vy;
      let t = l2 > 0 ? ((p[0] - q[0]) * vx + (p[1] - q[1]) * vy) / l2 : 0;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(p[0] - q[0] - t * vx, p[1] - q[1] - t * vy);
    };
    return Math.min(ps(a, c, d), ps(b, c, d), ps(c, a, b), ps(d, a, b));
  }
  // Czy punkt lezy w wielokacie.
  function inPoly(pt, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function polyBlisko(A, B, gap) {  // czy wielokaty zachodza na siebie lub sa blizej niz gap
    for (let i = 0; i < A.pts.length; ++i) {
      const a1 = A.pts[i], a2 = A.pts[(i + 1) % A.pts.length];
      for (let j = 0; j < B.pts.length; ++j)
        if (segDist(a1, a2, B.pts[j], B.pts[(j + 1) % B.pts.length]) < gap) return true;
    }
    return inPoly(A.pts[0], B.pts) || inPoly(B.pts[0], A.pts);
  }

  // Tarcza (plaski dysk miedzy piasta a obreczą) z wycieciami. Triangulacja przez earcut, sciany otworow jako pasy.

  // ---- tryb RC (model RC: felga o srednicy w mm, naped na szesciokat) --------------------------------
  // Parametry rc_* sa mapowane na te same pola co felga samochodowa, a piasta (sruby) jest zastapiona naboja z kieszenia szesciokatna.
  function rcMap(p) {
    const q = Object.assign({}, p);
    q._rc = true; q.sruby_typ = 0;
    q.srednica_cale = p.rc_srednica / 25.4; q.szerokosc_j = p.rc_szer / 25.4; q.et = p.rc_et;
    q.grubosc = p.rc_grub; q.studnia_gleb = p.rc_studnia; q.rant_wys = p.rc_rant;
    q.tarcza_grub = p.rc_tarcza_grub; q.tarcza_z = 0; q.tarcza_r0 = Math.max(1, rcBossR(p)); q.tarcza_d1 = 0;
    return q;
  }
  // Dowolny wzor samochodowy z piasta hex (typ 2): felge budujemy w skali auta, z piasta i obrecza RC powiekszonymi K razy, a gotowa siatke
  // zmniejszamy K razy. Dzieki temu wszystkie narzedzia dzialaja jak zawsze, a wymiary rc_* wychodza co do setnej milimetra.
  function hexMap(p0) {
    const K = p0.srednica_cale * 25.4 / Math.max(5, p0.rc_srednica), f = Math.fround;
    const c = { srednica_cale: p0.srednica_cale, szerokosc_j: f(p0.rc_szer * K / 25.4), studnia_gleb: f(p0.rc_studnia * K), grubosc: f(p0.rc_grub * K) };
    const q = Object.assign(dopasuj(p0, c), c), kz = q.szerokosc_j / p0.szerokosc_j, hw = q.szerokosc_j * 12.7;
    q._hex = K; q.nakretki = 0; q.dekielek = 0; q.turbo = false; q.srub_kat0 = 0; q.rant_wys = f(p0.rc_rant * K);
    if (p0.tarcza_d1 > 0) q.tarcza_d1 = f(p0.tarcza_d1 * (hwRC(c) / hwRC(p0)));
    // Najcienszy wydruk: ramie 1,2 x 2 mm, tarcza 1,6 mm. Przod zostaje na miejscu, material dochodzi z tylu.
    q.pret_szer = f(Math.max(p0.pret_szer, 1.2 * K)); if (q.pret_szer2 > 0) q.pret_szer2 = f(Math.max(q.pret_szer2, 1.2 * K));
    q.pret_gleb = f(Math.max(p0.pret_gleb, 2 * K)); if (p0.pret_gleb2 > 0) q.pret_gleb2 = f(Math.max(p0.pret_gleb2, 2 * K)); q.pret_z = f(p0.pret_z - (q.pret_gleb - p0.pret_gleb));
    q.tarcza_grub = f(Math.max(p0.tarcza_grub, 1.6 * K)); q.tarcza_z = f(p0.tarcza_z - (q.tarcza_grub - p0.tarcza_grub) / 2);
    // Srodek felgi: tam gdzie w aucie (z cofnieciem), ale kieszen hex nie wystaje za obrecz.
    let et = p0.et * kz; if (q.srodek_wsun > 0) et = Math.min(et, Math.max(et - q.srodek_wsun, 2 - hw)); q.srodek_wsun = 0;
    q.et = 0; const w = wymiaryHex(q);
    q.et = f(Math.max(Math.min(et + p0.rc_et * K, hw - w.T), -hw - w.zb));
    // Nic nie moze wejsc w kieszen ani pod nakretke osi.
    const rMin = Math.min(w.rh + 0.6 * K, w.Rh - 1); q._zebR0 = Math.max(w.rn, rMin);
    q.pret_r0 = f(Math.max(rMin, Math.min(q.pret_r0, w.Rh - 1))); q.tarcza_r0 = f(Math.max(rMin, Math.min(q.tarcza_r0, w.Rh - 1)));
    return q;
  }
  const hwRC = (q) => q.srednica_cale * 12.7 - q.studnia_gleb - q.grubosc;   // promien wewnatrz studni obreczy
  // Wymiary piasty hex w skali auta: ksztalt jak piasta samochodowa, w srodku kieszen (rh), otwor osi (ro) i plaskie miejsce na nakretke (rn).
  function wymiaryHex(p) {
    const K = p._hex, w = wymiaryPiasty(p), af = Math.max(1, p.rc_hex + p.rc_hex_luz), rh = af / 2 / Math.cos(PI / 6) * K, ro = Math.max(0.4, Math.min(p.rc_os / 2, af / 2 - 0.8)) * K;
    const Rh = Math.max(w.Rh, rh + 1.5 * K), Rin = Rh - 8, rb0 = Math.min(w.rb0, Rin - 4), rn = Math.max(ro + 1, Math.min(5 * K, Rin - 2));
    const zf = (r) => { const u = Math.max(0, Math.min(1, (r - rb0) / (Rin - rb0))); return p.et + w.T - w.C * (1 - u * u); };
    const zt = zf(rn), zb = Math.min(zt - Math.max(3, p.rc_naboj_grub) * K, p.et - 2), zs = zb + Math.min(Math.max(0.5, p.rc_hex_gleb) * K, zt - zb - 1.2 * K);
    return { K, T: w.T, st: w.st, rh, ro, Rh, Rin, rn, zf, zt, zb, zs };
  }
  // Piasta hex dla wzorow samochodowych. Jedna zamknieta powloka: przod i bok obrotowe, z tylu kieszen szesciokatna, na wylot otwor osi.
  function buildHexHub(m, p) {
    const { T, st, rh, ro, Rh, Rin, rn, zf, zt, zb, zs } = wymiaryHex(p), ET = p.et, ns = Math.max(24, Math.min(360, p.segmenty | 0));
    const prof = [[ro, zt], [rn, zt]]; for (let i = 1; i <= 6; ++i) { const r = rn + (Rin - rn) * i / 6; prof.push([r, zf(r)]); }
    const za = T * 0.62, z4 = Math.min(4, T * 0.3); prof.push([Rh, ET + za]);
    if (st > 0) for (let i = 1; i < 6; ++i) prof.push([Rh + st * i * i / 36, ET + za + (z4 - za) * i / 6]);
    prof.push([Rh + st, ET + z4], [Rh + st, zb + 1], [Rh + st - 1, zb]);
    const kr = prof.map((q) => naZ(m, kolo(0, 0, q[0], 0, ns), q[1]));
    for (let i = 0; i + 1 < kr.length; ++i) sciana(m, kr[i], kr[i + 1]);
    const hex = kolo(0, 0, rh, PI / 6, 6), os = kolo(0, 0, ro, 0, ns);
    plaskie(m, kolo(0, 0, Rh + st - 1, 0, ns), hex, zb); sciana(m, naZ(m, hex, zb), naZ(m, hex, zs)); plaskie(m, hex, os, zs); sciana(m, naZ(m, os, zs), kr[0]);
  }
  // Plaska powierzchnia na wysokosci z: petla zewnetrzna minus otwor.
  function plaskie(m, outer, hole, z) {
    const earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null), pts = outer.concat(hole), data = [];
    for (const q of pts) data.push(q[0], q[1]);
    const tri = earcut(data, [outer.length], 2), id = naZ(m, pts, z);
    for (let i = 0; i < tri.length; i += 3) m.tri(id[tri[i]], id[tri[i + 1]], id[tri[i + 2]]);
  }

  // Promien naboju RC: musi zmiescic kieszen szesciokatna i scianke.
  function rcBossR(p) { return Math.max(p.rc_naboj_r, ((p.rc_hex + p.rc_hex_luz) / 2) / Math.cos(PI / 6) + 1.5, 2); }

  // Naboj: walec z kieszenia szesciokatna (od strony auta, rc_hex_gleb) i otworem osi (rc_os) w plycie od strony zewnetrznej. Jedna zamknieta powloka.
  function buildRcHub(m, p) {
    const earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const g = Math.max(0.5, p.rc_tarcza_grub);
    const zt = p.rc_et + g / 2;
    const zb = zt - Math.max(3, p.rc_naboj_grub);
    const R = rcBossR(p);
    const af = Math.max(1, p.rc_hex + p.rc_hex_luz);
    const Rh = af / 2 / Math.cos(PI / 6);
    const r5 = Math.max(0.4, Math.min(p.rc_os / 2, af / 2 - 0.8));
    const zs = zb + Math.min(Math.max(0.5, p.rc_hex_gleb), zt - zb - 1.2);
    const ns = Math.max(24, Math.min(360, p.segmenty | 0));
    const circ = (r) => { const o = []; for (let i = 0; i < ns; ++i) { const t = 2 * PI * i / ns; o.push([r * Math.cos(t), r * Math.sin(t)]); } return o; };
    const hex = []; for (let i = 0; i < 6; ++i) { const t = PI / 6 + PI / 3 * i; hex.push([Rh * Math.cos(t), Rh * Math.sin(t)]); }
    const cR = circ(R), c5 = circ(r5);
    const ids = (pts, z) => pts.map((q) => m.v(q[0], q[1], z));
    const face = (outer, hole, z) => {
      const data = []; for (const q of outer) data.push(q[0], q[1]); for (const q of hole) data.push(q[0], q[1]);
      const tri = earcut(data, [outer.length], 2);
      const id = ids(outer.concat(hole), z);
      for (let i = 0; i < tri.length; i += 3) m.tri(id[tri[i]], id[tri[i + 1]], id[tri[i + 2]]);
    };
    const wall = (pts, z0, z1) => {
      const a = ids(pts, z0), b = ids(pts, z1);
      for (let i = 0; i < pts.length; ++i) { const j = (i + 1) % pts.length; m.quad(a[i], a[j], b[j], b[i]); }
    };
    face(cR, hex, zb);      // spod: okrag z szesciokatnym otworem
    face(hex, c5, zs);      // dno kieszeni: szesciokat z otworem osi
    face(cR, c5, zt);       // gora: okrag z otworem osi
    wall(cR, zb, zt); wall(hex, zb, zs); wall(c5, zs, zt);
  }

  // Zmiany ustawien po wlaczeniu trybu RC (felga 52 mm, 12 mm hex, 25 mm szerokosci wg popularnych kol RC do driftu).
  function rcPatch() {
    return Object.assign({ typ: 1, prety: false, pierscien: false, tarcza: true, wzor: 1, n_pretow: 5, skret: 0,
      pret_szer: 5, pret_gleb: 3, pret_boki: 4, pret_obrot: 0, pret_r0: 8, pret_z: -1.5, pret_wypuk: 0, pret_rozstaw: 10, pret_d1: 0, np: 16, segmenty: 96 },
      cutDefaults('wa', { on: false, ksztalt: 0, a: 6, b: 4, liczba: 5, r: 16.5, gladkosc: 24, zaokr: 1 }),
      cutDefaults('wb', { on: false, ksztalt: 0, a: 3, b: 3, liczba: 10, r: 19, gladkosc: 16, zaokr: 0.5 }));
  }

  // Gdzie dziala zestaw wyciec: cel 0 = auto (tarcza, a gdy jej nie ma - ramiona), 1 = tylko tarcza, 2 = tylko ramiona, 3 = tarcza i ramiona.
  function wycinaTu(p, pre, gdzie) {
    if (!p[pre + '_on']) return false;
    const c = p[pre + '_cel'] | 0;
    if (gdzie === 'tarcza') return !!p.tarcza && c !== 2;
    return !!p.prety && (c === 2 || c === 3 || (c === 0 && !p.tarcza));
  }

  // Ramiona w grupie: polozenie ramion jednej grupy wzgledem jej srodka, [kat w radianach, odsuniecie w bok w mm]. Razem najwyzej 360 ramion.
  // Promieniscie: kazde ramie obrocone o kat. Rownolegle: odstep w mm taki, jaki ten kat daje przy obreczy (R1), i wszedzie taki sam.
  function grupaRamion(p, R1) {
    const N = Math.max(2, p.n_pretow | 0), n = Math.max(1, Math.min(6, p.pret_grupa | 0 || 1, Math.floor(360 / N))), o = [];
    for (let i = 0; i < n; ++i) { const d = (i - (n - 1) / 2) * p.pret_grupa_kat * PI / 180; o.push((p.pret_grupa_typ | 0) === 1 ? [0, d * R1] : [d, 0]); }
    return o;
  }
  // Srodki wyciec na ramionach: przy powiazaniu z ramionami ida za ich skretem i ustawiaja sie wzdluz ramienia. geo = {R0, R1, skret}.
  function srodkiNaRamionach(p, pre, geo) {
    const g = (k) => p[pre + '_' + k], w = g('wiaz') | 0;
    if ((g('szyk') | 0) !== 0 || w === 0) return srodkiWyciec(p, pre);
    const out = [], Nb = Math.max(2, p.n_pretow | 0), rz = Math.max(1, g('rzedy') | 0);
    const kat0 = g('kat0') * PI / 180, przes = g('przes') * PI / 180, roz = p.pret_rozstaw * PI / 180;
    let fam;  // [znak skretu, przesuniecie kata, ramie pary Y]
    if (w === 2) fam = [[p.wzor === 0 ? 0 : 1, PI / Nb]];
    else if (geo.y) fam = [[1, 0, -1], [1, 0, 1]];
    else if (p.wzor === 0) fam = [[1, 0], [-1, 0]];
    else if (p.wzor === 2 || w === 3) fam = [[1, -0.5 * roz], [1, 0.5 * roz]];
    else fam = [[1, 0]];
    if (w !== 2) { const gr = grupaRamion(p, geo.R1); if (gr.length > 1) fam = gr.flatMap(([d, lat]) => fam.map(([zn, off, para]) => [zn, off + d, para, lat])); }
    for (let r = 0; r < rz; ++r) {
      const rad = g('r') + r * g('odstep'), dr = Math.max(1e-6, geo.R1 - geo.R0), t = (rad - geo.R0) / dr;
      for (let k = 0; k < Nb; ++k) for (const [zn, off, para, lat = 0] of fam) {
        if (para && w === 1 && t < geo.tp && para < 0) continue;   // w pniu Y jeden otwor, w ramionach po jednym na kazde
        const kp = para && !(w === 1 && t < geo.tp) ? katPary(geo, t, para) : null, od = lat ? wBok(lat, rad) : [0, 0];
        const ang = kat0 + 2 * PI * k / Nb + off + zn * geo.skret * t + r * przes + (kp ? para * kp[0] : 0) + od[0], dir = ang + Math.atan(rad * (zn * geo.skret + (kp ? para * kp[1] : 0)) / dr + od[1]);
        out.push({ x: rad * Math.cos(ang), y: rad * Math.sin(ang), ex: Math.cos(dir), ey: Math.sin(dir), rc: Math.abs(rad) });
        if (out.length >= 4000) return out;
      }
    }
    return out;
  }

  // Wielokaty wyciec (rzut na plaszczyzne kola), bez nachodzacych na siebie. Dla tarczy tylko te miedzy rin i rout.
  function zbierzWyciecia(p, gdzie, rin, rout, geo, info) {
    const accepted = [], grid = new Map(), cell = 30, gap = 0.6;
    const cellsOf = (bb) => { const o = []; for (let ix = Math.floor(bb[0] / cell); ix <= Math.floor(bb[2] / cell); ++ix) for (let iy = Math.floor(bb[1] / cell); iy <= Math.floor(bb[3] / cell); ++iy) o.push(ix + ',' + iy); return o; };
    for (const pre of ['wa', 'wb']) {
      if (!wycinaTu(p, pre, gdzie)) continue;
      const c = { ksztalt: p[pre + '_ksztalt'], a: p[pre + '_a'], b: p[pre + '_b'], boki: p[pre + '_boki'], zaokr: p[pre + '_zaokr'], gladkosc: p[pre + '_gladkosc'], skos: p[pre + '_skos'] };
      const rot = p[pre + '_obrot'] * PI / 180, cr = Math.cos(rot), sr = Math.sin(rot);
      for (const ce of geo ? srodkiNaRamionach(p, pre, geo) : srodkiWyciec(p, pre)) {
        if (accepted.length >= 3000) break;
        const loc = ksztaltPoly(c, Math.max(1, ce.rc));
        if (loc.length < 3) continue;
        const pts = loc.map(([x, y]) => {
          const xr = x * cr - y * sr, yr = x * sr + y * cr;
          return [ce.x + xr * ce.ex - yr * ce.ey, ce.y + xr * ce.ey + yr * ce.ex];
        });
        let ok = true;  // w granicach tarczy (z zapasem), takze wzdluz krawedzi
        for (let i = 0; i < pts.length && ok && !geo; ++i) {
          const a = pts[i], b = pts[(i + 1) % pts.length];
          for (const t of [0, 0.25, 0.5, 0.75]) {
            const r = Math.hypot(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
            if (r < rin + 1.2 || r > rout - 1.2) { ok = false; break; }
          }
        }
        if (ok && !geo && inPoly([0, 0], pts)) ok = false;   // otwor dookola calego srodka felgi
        if (!ok) { ++info.poza; continue; }
        const bb = [1e9, 1e9, -1e9, -1e9];
        for (const q of pts) { bb[0] = Math.min(bb[0], q[0]); bb[1] = Math.min(bb[1], q[1]); bb[2] = Math.max(bb[2], q[0]); bb[3] = Math.max(bb[3], q[1]); }
        const cand = new Set();
        for (const k of cellsOf([bb[0] - gap, bb[1] - gap, bb[2] + gap, bb[3] + gap])) { const l = grid.get(k); if (l) for (const o of l) cand.add(o); }
        const me = { pts, bb, uzyte: false, pre };
        let hit = false;
        for (const o of cand) {
          if (o.bb[0] > bb[2] + gap || o.bb[2] < bb[0] - gap || o.bb[1] > bb[3] + gap || o.bb[3] < bb[1] - gap) continue;
          if (polyBlisko(me, o, gap)) { hit = true; break; }
        }
        if (hit) { ++info.zachodza; continue; }
        accepted.push(me);
        for (const k of cellsOf(bb)) { let l = grid.get(k); if (!l) { l = []; grid.set(k, l); } l.push(me); }
      }
    }
    return accepted;
  }

  // ---- wyciecia w ramionach ----------------------------------------------------------------------------
  // Ramie rozwijamy na plasko: l = dlugosc wzdluz ramienia, x = w poprzek. W tym ukladzie ramie to prostokat, a gora i dol to wysokosci
  // hi(x), lo(x) wypuklego przekroju. Prostokat dzielimy na pola (przekroje x zalamania), od kazdego pola odejmujemy ksztalty (Weiler-Atherton,
  // takze wychodzace poza krawedz), triangulujemy i zwijamy z powrotem. Gora i dol maja te same trojkaty, wiec siatka jest zamknieta.
  const area2 = (q) => { let s = 0; for (let i = 0, j = q.length - 1; i < q.length; j = i++) s += q[j][0] * q[i][1] - q[i][0] * q[j][1]; return s / 2; };

  // Pole [l0,l1]x[x0,x1] minus rozlaczne wielokaty -> [{outer, holes}] albo null (przypadek zdegenerowany).
  function odejmij(l0, l1, x0, x1, polys) {
    const C = [[l0, x0], [l1, x0], [l1, x1], [l0, x1]], W = l1 - l0, Hh = x1 - x0;
    const base = [0, W, W + Hh, 2 * W + Hh], per = 2 * (W + Hh);
    const holes = [], xs = [];
    for (let pi = 0; pi < polys.length; ++pi) {
      const q = polys[pi], n = q.length, mine = [];
      for (let e = 0; e < n; ++e) {
        const a = q[e], b = q[(e + 1) % n], g = [b[0] - a[0], b[1] - a[1]];
        for (let k = 0; k < 4; ++k) {
          const ax = k % 2, val = [x0, l1, x1, l0][k], hor = ax === 0;   // k: 0 dol, 1 prawa, 2 gora, 3 lewa
          const da = (hor ? a[1] : a[0]) - val, db = (hor ? b[1] : b[0]) - val;
          if ((da > 0) === (db > 0)) continue;
          const t = da / (da - db), pt = hor ? [a[0] + g[0] * t, val] : [val, a[1] + g[1] * t];
          const along = hor ? pt[0] - l0 : pt[1] - x0;
          if (along < 0 || along > (hor ? W : Hh)) continue;
          const s = base[k] + (k === 0 || k === 1 ? along : (hor ? W : Hh) - along);
          const d = [[1, 0], [0, 1], [-1, 0], [0, -1]][k];
          mine.push({ pi, e, t, pt, s, wchodzi: g[0] * d[1] - g[1] * d[0] > 0, uz: false });
        }
      }
      if (!mine.length) {
        if (q[0][0] > l0 && q[0][0] < l1 && q[0][1] > x0 && q[0][1] < x1) holes.push(q);
        else if (inPoly(C[0], q)) return [];
        continue;
      }
      if (mine.length % 2) return null;
      mine.sort((u, v) => u.e - v.e || u.t - v.t);
      mine.forEach((c, i) => { c.i = i; c.lista = mine; });
      xs.push(...mine);
    }
    const outers = [];
    if (!xs.length) outers.push(C);
    else {
      xs.sort((u, v) => u.s - v.s);
      xs.forEach((c, i) => { c.r = i; });
      for (const st of xs) {
        if (st.wchodzi || st.uz) continue;
        const o = [];
        let c = st;
        for (let guard = 0; guard <= xs.length; ++guard) {
          c.uz = true; o.push(c.pt);
          const nx = xs[(c.r + 1) % xs.length];           // wzdluz prostokata do nastepnego przeciecia
          if (!nx.wchodzi) return null;
          let end = nx.s; if (end <= c.s) end += per;
          for (let k = 0; k < 8; ++k) { const cs = base[k % 4] + (k > 3 ? per : 0); if (cs > c.s && cs < end) o.push(C[k % 4]); }
          o.push(nx.pt);
          const q = polys[nx.pi], n = q.length, pv = nx.lista[(nx.i + nx.lista.length - 1) % nx.lista.length];  // po ksztalcie wstecz
          if (pv.wchodzi) return null;
          let e = nx.e, cnt = ((nx.e - pv.e) % n + n) % n;
          if (cnt === 0 && pv.t > nx.t) cnt = n;
          for (; cnt > 0; --cnt) { o.push(q[e]); e = (e + n - 1) % n; }
          c = pv;
          if (c === st) break;
          if (c.uz) return null;
        }
        if (c !== st) return null;
        outers.push(o);
      }
    }
    const res = outers.map((outer) => ({ outer, holes: [] }));
    for (const h of holes) for (const r of res) if (inPoly(h[0], r.outer)) { r.holes.push(h); break; }
    return res;
  }

  // Zwraca false, gdy ramienia nie dotyka zadne wyciecie albo ksztaltu nie da sie bezpiecznie wyciac (wtedy budujemy zwykle ramie).
  function wytnijRamie(m, T, prof, cuts) {
    const path = T.path, fr = T.fr, len = T.len, np = path.length, earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const eps = 1e-6;
    let x0 = 1e9, x1 = -1e9;
    for (const q of prof) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); }
    const hwid = Math.max(-x0, x1) * Math.max(...T.kx), bb = [1e9, 1e9, -1e9, -1e9];
    for (let i = 0; i < np; ++i) {
      bb[0] = Math.min(bb[0], path[i][0] - hwid); bb[1] = Math.min(bb[1], path[i][1] - hwid); bb[2] = Math.max(bb[2], path[i][0] + hwid); bb[3] = Math.max(bb[3], path[i][1] + hwid);
    }
    const l0 = len[0], L = len[np - 1];
    // skala szerokosci w miejscu l: wyciecia liczymy w szerokosci przekroju wzorcowego
    const skala = (l) => { let i = 0; while (i + 2 < np && l > len[i + 1]) ++i; const t = Math.max(0, Math.min(1, (l - len[i]) / Math.max(1e-12, len[i + 1] - len[i]))); return T.kx[i] + (T.kx[i + 1] - T.kx[i]) * t; };
    const br = prof.map((q) => q[0]).sort((a, b) => a - b).filter((q, i, l) => !i || q - l[i - 1] > eps);
    const plasko = (q) => {  // punkt plaszczyzny kola -> [l, x]
      let best = null;
      for (let i = 0; i + 1 < np; ++i) {
        const A = path[i], B = path[i + 1], s0 = fr[i].s, s1 = fr[i + 1].s;
        const dx = B[0] - A[0], dy = B[1] - A[1], wx = q[0] - A[0], wy = q[1] - A[1], ex = s1[0] - s0[0], ey = s1[1] - s0[1];
        const a = -(dx * ey - dy * ex), b = wx * ey - wy * ex - (dx * s0[1] - dy * s0[0]), c = wx * s0[1] - wy * s0[0];
        const roots = [];
        if (Math.abs(a) < 1e-9 * (Math.abs(b) + 1e-30)) roots.push(-c / b);
        else { const D = b * b - 4 * a * c; if (D >= 0) { const r = Math.sqrt(D), k = -0.5 * (b + (b < 0 ? -r : r)); roots.push(k / a, c / k); } }
        if (i === 0) { const t = c / (dx * s0[1] - dy * s0[0]); if (t < 0) roots.push(t); }
        if (i === np - 2) { const t = 1 + ((q[0] - B[0]) * s1[1] - (q[1] - B[1]) * s1[0]) / (dx * s1[1] - dy * s1[0]); if (t > 1) roots.push(t); }
        for (const t of roots) {
          if (!isFinite(t) || (t < 0 && i > 0) || (t > 1 && i < np - 2)) continue;
          const u = Math.max(0, Math.min(1, t)), sx = s0[0] + ex * u, sy = s0[1] + ey * u;
          const x = ((wx - dx * t) * sx + (wy - dy * t) * sy) / (sx * sx + sy * sy);
          if (!best || Math.abs(x) < Math.abs(best[1])) best = [len[i] + (len[i + 1] - len[i]) * t, x];
        }
      }
      return best;
    };
    const polys = [], src = [];
    for (const c of cuts) {
      if (c.bb[0] > bb[2] || c.bb[2] < bb[0] || c.bb[1] > bb[3] || c.bb[3] < bb[1]) continue;
      const f = [], g = [], n = c.pts.length, krok = Math.max(1, (L - l0) / (np - 1));
      let ok = true, near = false;
      for (let i = 0; i < n && ok; ++i) {
        const a = c.pts[i], b = c.pts[(i + 1) % n], k = Math.max(1, Math.min(64, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / krok)));
        for (let j = 0; j < k; ++j) {
          const q = plasko([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]);
          if (!q) { ok = false; break; }
          g.push([q[0], q[1]]); q[1] /= skala(q[0]);
          for (const v of br) if (Math.abs(q[1] - v) < 2e-4) q[1] = v + 3e-4;   // unikaj dokladnego trafienia w linie podzialu
          for (const v of len) if (Math.abs(q[0] - v) < 2e-4) q[0] = v + 3e-4;
          f.push(q);
        }
      }
      if (!ok) continue;
      const fb = [1e9, 1e9, -1e9, -1e9];
      for (const q of f) { fb[0] = Math.min(fb[0], q[0]); fb[1] = Math.min(fb[1], q[1]); fb[2] = Math.max(fb[2], q[0]); fb[3] = Math.max(fb[3], q[1]); }
      near = fb[0] < L && fb[2] > l0 && fb[1] < x1 && fb[3] > x0;
      if (!near) continue;
      const ar = area2(g), a0 = Math.abs(area2(c.pts));
      if (Math.abs(ar) < a0 * 0.4 || Math.abs(ar) > a0 * 2.5) continue;  // ksztalt "zawiniety" na ostrym luku
      if (ar < 0) f.reverse();
      polys.push(f); src.push(c);
    }
    if (!polys.length) return false;   // zaden otwor nie trafia w to ramie
    // Gdy ksztalty stykaja sie w punkcie (siatka nie bylaby poprawna), odrzucamy ostatni i probujemy jeszcze raz.
    let V, tri, bok;
    // Najpierw proba z przesunieciem o kilka mikronow (przeciecie trafilo dokladnie w rog pola).
    for (let proba = 0; !triangulujPola(); ++proba) {
      if (proba % 4 === 3) { polys.pop(); src.pop(); if (!polys.length) return false; }
      else for (const f of polys) for (const q of f) { q[0] += 0.0013; q[1] += 0.0017; }
    }
    function triangulujPola() {
      V = []; tri = [];
      const klucz = new Map(), id = (q) => { const k = q[0] + ' ' + q[1]; let g = klucz.get(k); if (g === undefined) { g = V.length; V.push(q); klucz.set(k, g); } return g; };
      const pb = polys.map((f) => { const b = [1e9, 1e9, -1e9, -1e9]; for (const q of f) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); } return b; });
      for (let i = 0; i + 1 < np; ++i) for (let k = 0; k + 1 < br.length; ++k) {
        const a0 = len[i], a1 = len[i + 1], b0 = br[k], b1 = br[k + 1];
        const tu = polys.filter((f, q) => pb[q][0] < a1 && pb[q][2] > a0 && pb[q][1] < b1 && pb[q][3] > b0);
        const reg = tu.length ? odejmij(a0, a1, b0, b1, tu) : [{ outer: [[a0, b0], [a1, b0], [a1, b1], [a0, b1]], holes: [] }];
        if (!reg) return false;
        for (const r of reg) {
          const data = [], hi = [], loc = [];
          let want = area2(r.outer), got = 0;
          for (const q of r.outer) { data.push(q[0], q[1]); loc.push(q); }
          for (const h of r.holes) { hi.push(data.length / 2); want -= Math.abs(area2(h)); for (const q of h) { data.push(q[0], q[1]); loc.push(q); } }
          const t = earcut(data, hi, 2);
          for (let e = 0; e < t.length; e += 3) {
            const a = loc[t[e]], b = loc[t[e + 1]], c = loc[t[e + 2]], s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
            got += Math.abs(s) / 2;
            if (s > 0) tri.push(id(a), id(b), id(c)); else tri.push(id(a), id(c), id(b));
          }
          if (Math.abs(got - want) > 0.01 * want + 1e-6) return false;
        }
      }
      // brzeg = krawedzie uzyte raz; kazdy wierzcholek brzegu musi miec dokladnie jedno wyjscie
      bok = new Map();
      const wyj = new Set();
      for (let e = 0; e < tri.length; e += 3) for (let k = 0; k < 3; ++k) {
        const a = tri[e + k], b = tri[e + (k + 1) % 3], r = b * 4194304 + a, w = a * 4194304 + b;
        if (bok.has(w)) return false;
        if (bok.has(r)) bok.delete(r); else bok.set(w, [a, b]);
      }
      for (const [a] of bok.values()) { if (wyj.has(a)) return false; wyj.add(a); }
      return true;
    }
    // hi(x), lo(x) wypuklego przekroju
    const n = prof.length;
    const hl = (x) => {
      let lo = 1e9, hi = -1e9;
      x = Math.max(x0, Math.min(x1, x));
      for (let j = 0; j < n; ++j) {
        const a = prof[j], b = prof[(j + 1) % n], mn = Math.min(a[0], b[0]), mx = Math.max(a[0], b[0]);
        if (x < mn - eps || x > mx + eps) continue;
        if (mx - mn < eps) { lo = Math.min(lo, a[1], b[1]); hi = Math.max(hi, a[1], b[1]); }
        else { const y = a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      }
      return [lo, hi];
    };
    const top = new Array(V.length), bot = new Array(V.length);
    const put = (vi) => {
      if (top[vi] !== undefined) return;
      const [l, x] = V[vi];
      let i = 0; while (i + 2 < np && l > len[i + 1]) ++i;
      const t = Math.max(0, Math.min(1, (l - len[i]) / Math.max(1e-12, len[i + 1] - len[i])));
      const mix = (a, b) => add(a, mul(sub(b, a), t)), P = mix(path[i], path[i + 1]), S = mix(fr[i].s, fr[i + 1].s), U = mix(fr[i].u, fr[i + 1].u);
      const kx = T.kx[i] + (T.kx[i + 1] - T.kx[i]) * t, wy = (y) => { const a = T.wys(i, y); return a + (T.wys(i + 1, y) - a) * t; };
      const [lo, hi] = hl(x), at = (y) => { let q = add(add(P, mul(S, x * kx)), mul(U, wy(y))); if (T.koniec) q = T.koniec(q, P, l); return m.v(q[0], q[1], q[2]); };
      top[vi] = at(hi); bot[vi] = hi - lo < 1e-5 ? top[vi] : at(lo);
    };
    for (let i = 0; i < tri.length; i += 3) {
      const v = [tri[i], tri[i + 1], tri[i + 2]];
      v.forEach(put);
      m.tri(top[v[0]], top[v[1]], top[v[2]]); m.tri(bot[v[0]], bot[v[2]], bot[v[1]]);
    }
    for (const [a, b] of bok.values()) m.quad(top[a], bot[a], bot[b], top[b]);
    for (const c of src) c.uzyte = true;
    return true;
  }

  // ---- sruba imbusowa: leb z faza i gniazdem szesciokatnym ----------------------------------------------
  const kolo = (cx, cy, r, a, n) => { const o = []; for (let i = 0; i < n; ++i) { const t = a + 2 * PI * i / n; o.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } return o; };
  const naZ = (m, pts, z) => pts.map((q) => m.v(q[0], q[1], z));
  const sciana = (m, a, b) => { for (let i = 0; i < a.length; ++i) { const j = (i + 1) % a.length; m.quad(a[i], a[j], b[j], b[i]); } };
  const wachlarz = (m, a) => { for (let i = 1; i + 1 < a.length; ++i) m.tri(a[0], a[i], a[i + 1]); };
  // M = rozmiar gwintu, sk = zmniejszenie, rh = promien lba, z0..z1 = od spodu do czola, zg = dno gniazda.
  function imbus(m, cx, cy, a, M, sk, rh, z0, z1, zg, ns) {
    const ear = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const ch = 0.1 * M * sk, s6 = 0.8 * M * sk / 2 / Math.cos(PI / 6);
    const duze = kolo(cx, cy, rh, a, ns), male = kolo(cx, cy, rh - ch, a, ns), hex = kolo(cx, cy, s6, a, 6);
    const d0 = naZ(m, duze, z0), d1 = naZ(m, duze, z1 - ch), t1 = naZ(m, male, z1), h1 = naZ(m, hex, z1), h0 = naZ(m, hex, zg);
    wachlarz(m, d0); sciana(m, d0, d1); sciana(m, d1, t1);
    const data = []; for (const q of male) data.push(q[0], q[1]); for (const q of hex) data.push(q[0], q[1]);
    const t = ear(data, [ns], 2), id = t1.concat(h1);
    for (let i = 0; i < t.length; i += 3) m.tri(id[t[i]], id[t[i + 1]], id[t[i + 2]]);
    sciana(m, h1, h0); wachlarz(m, h0);
  }

  // ---- sruby skladanej felgi --------------------------------------------------------------------------
  // Sruby imbusowe z lbem walcowym (proporcje ISO 4762: leb 1.5 M x M, gniazdo 0.8 M) na czole pierscienia; dla wersji trzyczesciowej
  // dodatkowo nakretki i konce gwintu z tylu. Kazda sruba to osobna zamknieta bryla lekko wpuszczona w pierscien.
  // Stopnie rantu od ramion (zOd) do krawedzi: [{ r = promien wewnetrzny, a, b = od ktorej do ktorej wysokosci }]. Najglebszy jest najwezszy, brak miejsca = [].
  function stopnieRantu(p, H, GR, zOd, hw) {
    const n = Math.min(8, p.stopnie | 0), D = hw - zOd, rs = rOut(H, hw) - GR, out = [];
    if (p._rc || n < 1 || !(D > 2 + 2 * n)) return out;
    const h = Math.max(0.3, Math.min(p.stopien_wys, rs * 0.35 / n));
    for (let k = 0; k < n; ++k) {
      const a = zOd + D * k / n, b = zOd + D * (k + 1) / n;
      let r = rs; for (let i = 0; i <= 8; ++i) r = Math.min(r, rOut(H, a + (b - a) * i / 8) - GR);
      out.push({ r: r - (n - k) * h, a, b, sk: Math.min(h * 0.4, D / n * 0.3) });
    }
    return out;
  }
  function buildBolts(m, p, H, GR, za, zb, hw) {
    const M = Math.max(1, p.sruby_m), typ = p.sruby_typ | 0, ns = Math.max(8, p._sruby_seg || 20);
    const wys = Math.max(0.15, Math.min(1, p.sruby_wyst / 100)) * M;
    let zew = 1e9;
    for (let k = 0; k <= 4; ++k) zew = Math.min(zew, rOut(H, zb + wys * k / 4));
    zew -= GR;
    for (const s of stopnieRantu(p, H, GR, zb - 1, hw)) if (s.a < zb + wys) zew = Math.min(zew, s.r - 0.3);   // sruby zostaja przed rantem
    const wew = rOut(H, zb) - GR - p.pierscien_grub, miejsce = zew - wew;
    if (!(miejsce > 3)) return 0;
    const rh = Math.min(0.75 * M, miejsce / 2 - 0.4), sk = rh / (0.75 * M);   // za duza sruba jest zmniejszana do szerokosci czola
    const rb = wew + rh + 0.4 + (miejsce - 2 * rh - 0.8) * Math.max(0, Math.min(100, p.sruby_poz)) / 100;
    const gr = Math.max(1, Math.min(6, p.sruby_grupa | 0)), minKat = 2 * Math.asin(Math.min(1, (rh + 0.25) / rb));
    const kg = Math.max(minKat, p.sruby_grupa_kat * PI / 180);
    const grup = Math.max(1, Math.min(Math.round(Math.max(1, p.sruby_liczba) / gr), Math.floor(2 * PI / ((gr - 1) * kg + minKat) + 1e-9)));
    let ile = 0;
    for (let g = 0; g < grup; ++g) for (let k = 0; k < gr; ++k) {
      const a = p.sruby_kat0 * PI / 180 + 2 * PI * g / grup + (k - (gr - 1) / 2) * kg, cx = rb * Math.cos(a), cy = rb * Math.sin(a);
      const z0 = zb - Math.min(1, (zb - za) / 4), z1 = zb + wys, zg = z1 - Math.max(0.3, Math.min(0.5 * M, wys * 0.7));
      imbus(m, cx, cy, a, M, sk, rh, z0, z1, zg, ns);
      if (typ === 2) {  // tyl: nakretka szesciokatna i koniec gwintu
        const lo = rOut(H, za) - GR - p.pierscien_grub, hi = rOut(H, za) - GR, rn = 1.6 * M * sk / 2 / Math.cos(PI / 6);
        const r2 = Math.max(lo + rn, Math.min(hi - rn * 0.9, rb)), bx = r2 * Math.cos(a), by = r2 * Math.sin(a), nz = za - 0.8 * M * sk;
        const n0 = naZ(m, kolo(bx, by, rn, a, 6), za + 0.5), n1 = naZ(m, kolo(bx, by, rn, a, 6), nz);
        wachlarz(m, n0); sciana(m, n0, n1); wachlarz(m, n1);
        const g0 = naZ(m, kolo(bx, by, M * sk / 2, a, Math.max(8, ns >> 1)), nz + 0.5), g1 = naZ(m, kolo(bx, by, M * sk / 2, a, Math.max(8, ns >> 1)), nz - 0.3 * M * sk);
        wachlarz(m, g0); sciana(m, g0, g1); wachlarz(m, g1);
      }
      ++ile;
    }
    return ile;
  }

  // ---- dodatki: rant schodkowy, dekielek, beadlock ---------------------------------------------------------
  // Bryla obrotowa zamknieta na osi: prof = [r, z] od spodu do gory, na koncu srodek na wysokosci zSr. segm = 6 daje szesciokat.
  function bryla(m, prof, zSr, segm, kat0) {
    const ring = prof.map((q) => naZ(m, kolo(0, 0, q[0], kat0, segm), q[1]));
    wachlarz(m, ring[0]);
    for (let i = 0; i + 1 < ring.length; ++i) sciana(m, ring[i], ring[i + 1]);
    const o = m.v(0, 0, zSr), g = ring[ring.length - 1];
    for (let i = 0; i < segm; ++i) m.tri(o, g[i], g[(i + 1) % segm]);
  }
  // Schody po wewnetrznej stronie obreczy, od ramion (zOd) do rantu. Najglebszy stopien jest najwezszy.
  function buildRant(m, p, H, GR, zOd, hw, segm) {
    const st = stopnieRantu(p, H, GR, zOd, hw), D = hw - zOd, zew = [], wew = [];
    if (!st.length) return false;
    const k0 = Math.max(6, Math.floor(D / 4));
    for (let i = 0; i <= k0; ++i) { const z = zOd + D * i / k0; zew.push([rOut(H, z) - GR * 0.5, z]); }
    for (const s of st) wew.push([s.r, s.a], [s.r, s.b - s.sk]);
    revolve(m, zew.concat(wew.reverse()), segm);
    return true;
  }
  // ---- dekielki: wymiary ------------------------------------------------------------------------------------
  // Wszystkie wymiary w mm (srednice jako srednice). 0 w ustawieniach = "auto": wartosc z proporcji dekielka.
  // Zwraca wartosci, ktorych uzyje generator; kreator pokazuje je przy suwakach ustawionych na auto.
  function wymiaryDekielka(p) {
    const { cr, rb, rb0, Rin, zfront } = wymiaryPiasty(p), typ = p.dekielek | 0;
    const max = typ > 2 ? Rin - 1 : rb - cr - 1, dom = typ <= 4 ? rb0 + 4 : typ === 7 ? Math.max(rb0 + 8, rb - cr * 0.5) : max;
    const R = Math.max(rb0 + 1, Math.min(max, p.dekielek_sr > 0 ? p.dekielek_sr / 2 : dom)), wys = Math.max(1, p.dekielek_wys);
    const e = { dekielek_sr: 2 * R };
    const a = (k, v) => { e[k] = p[k] > 0 ? p[k] : v; return e[k]; };
    const nakr = 2 * R * Math.max(30, Math.min(100, p.dekielek_nakr)) / 100;
    if (typ === 1) {
      const g = a('dk1_wgl', Math.min(2.5, wys * 0.4));
      a('dk1_obw_sr', 1.68 * R); a('dk1_guz_sr', R); a('dk1_guz_wys', 0.15 * g);
    } else if (typ === 2) {
      const sr = a('dk2_sr', 1.56 * R), k = Math.min(p.dk2_kryza, wys * 0.4), c = Math.max(0.2, Math.min(p.dk2_faza, (Math.max(1, wys - k)) * 0.4, sr * 0.15));
      a('dk2_otw_sr', 0.55 * sr); a('dk2_wgl', c);
    } else if (typ === 3 || typ === 4) {
      a('dk3_ile', typ === 3 ? 3 : 2); a('dk3_rozp', 2.64 * R); a('dk3_szer', 0.8 * R); a('dk3_koniec', 0.5 * R);
      a('dk3_nasada_sr', 0.4 * R); a('dk3_korpus_sr', 1.24 * R); a('dk3_czub_sr', R);
    } else if (typ === 5) {
      const n = Math.max(3, Math.min(72, a('dk5_ile', p.dekielek_ile > 0 ? p.dekielek_ile : 20) | 0));
      e.dk5_ile = n;
      const D = a('dk5_gleb', Math.max(1.2, R * 0.055)), kol = a('dk5_kol_sr', 1.43 * R);
      const od = a('dk5_od_sr', kol + 0.034 * R), ddo = a('dk5_do_sr', 1.9 * R), pitch = (od + ddo) / 2 * PI / n;
      a('dk5_zebro', Math.max(0.4, Math.min(0.03 * R, pitch * 0.2))); a('dk5_sciana', 0.05 * R); a('dk5_zaokr_kom', 0.013 * R);
      a('dk5_rowek', 0.4 * D); a('dk5_walek', 1.05 * D); a('dk5_fala_gl', 0.038 * R); a('dk5_fala_ile', n);
      const nsr = a('dk5_nakr_sr', nakr);
      a('dk5_pier', 0.09 * nsr); a('dk5_kryzka', 1.2); a('dk5_plak_wys', Math.max(1, p.dekielek_logo * 0.08));
      a('dk5_sruby_sr', kol - 0.14 * R); a('dk5_sruby_m', Math.max(2.5, 0.07 * R));
    } else if (typ === 6) {
      // z kolkami nakretka z kolnierzem miesci sie wewnatrz okregu srub, tak zeby kolki bylo widac
      const { hr } = wymiaryPiasty(p), n = Math.max(3, a('dk6_ile', p.dekielek_ile > 0 ? p.dekielek_ile : 6) | 0), sr = a('dk6_sr', p.dk6_kolki ? Math.max(30, Math.min(nakr, 2 * (rb - hr - 2) / 1.16)) : nakr);
      e.dk6_ile = n;
      a('dk6_gleb', 0.065 * sr); a('dk6_szer', 0.36 * PI * sr / n); a('dk6_pin', 2 * Math.max(1.5, 0.035 * sr));
    } else if (typ === 7) {
      a('dk7_sr', 1.72 * R);
    } else if (typ === 8) {
      a('dk8_ile', p.dekielek_ile > 0 ? Math.max(3, p.dekielek_ile) : 8); a('dk8_rs_sr', 1.52 * R);
      const M = a('dk8_m', Math.max(3, Math.min(8, R * 0.09)));
      a('dk8_zeb_szer', 0.9 * M); a('dk8_zeb_do_sr', 1.8 * R);
    } else if (typ === 9) {
      const n = Math.max(3, a('dk9_ile', p.dekielek_ile > 0 ? p.dekielek_ile : 14) | 0), r1 = a('dk9_do_sr', 1.92 * R) / 2;
      e.dk9_ile = n;
      a('dk9_od_sr', 0.84 * R); a('dk9_szer', PI * r1 / n); a('dk9_wys_konc', 0.35 * wys); a('dk9_obw', 0.07 * R); a('dk9_obw_wys', Math.max(2, 0.3 * wys)); a('dk9_kop_sr', 0.92 * R);
    }
    return { typ, R, rb0, wys, zfront, e };
  }
  // ---- dekielki: narzedzia ----------------------------------------------------------------------------------
  // Promien wielokata foremnego o zaokraglonych rogach w kierunku th (rog na kacie 0, R = promien ostrego rogu, rc = promien rogu).
  function rogi(R, n, rc) {
    const h = PI / n, ap = R * Math.cos(h), c = Math.max(0, Math.min(rc, ap * 0.9)), d = (ap - c) / Math.cos(h), ft = Math.atan2(c * Math.sin(h), d + c * Math.cos(h));
    return (th) => {
      let f = th % (2 * h); if (f < 0) f += 2 * h; if (f > h) f = 2 * h - f;
      if (f >= ft) return ap / Math.cos(h - f);
      const s = d * Math.sin(f);
      return d * Math.cos(f) + Math.sqrt(Math.max(0, c * c - s * s));
    };
  }
  // Korpus dekielka: obrys f(th) w N punktach, scianka z0..h z faza i zwezeniem, wyoblone czolo i gniazdo na logo w srodku.
  function korpus(m, N, a0, f, o) {
    const th = [], r = []; let mn = 1e9;
    for (let i = 0; i < N; ++i) { th.push(a0 + 2 * PI * i / N); r.push(f(2 * PI * i / N)); mn = Math.min(mn, r[i]); }
    const s = 1 - o.zbiez / 100, faza = Math.max(0, Math.min(o.faza, o.h - o.z0 - 1.5, mn * s * 0.25));
    const wyp = Math.max(o.wyp, -(o.h - o.z0 - 2)), zt = o.h + wyp;
    const ri = Math.max(0.5, Math.min(Math.max(o.logo / 2, mn * 0.12), mn * s * 0.8 - faza));
    const pierscien = (rr, z) => naZ(m, th.map((a, i) => [rr(i) * Math.cos(a), rr(i) * Math.sin(a)]), z);
    let prev = pierscien((i) => r[i], o.z0); wachlarz(m, prev);
    const dalej = (nast) => { sciana(m, prev, nast); prev = nast; };
    dalej(pierscien((i) => r[i], o.h - faza));
    dalej(pierscien((i) => r[i] * s - faza, o.h));
    for (let k = 1; k <= 6; ++k) { const u = k / 6, v = 1 - (1 - u) * (1 - u); dalej(pierscien((i) => (1 - u) * (r[i] * s - faza) + u * ri, o.h + wyp * v)); }
    let dno = zt;
    if (o.logo > 0) { dno = Math.max(o.z0 + 1, zt - o.logoGl); dalej(pierscien(() => ri, dno)); }
    const c = m.v(0, 0, dno);
    for (let i = 0; i < N; ++i) m.tri(c, prev[i], prev[(i + 1) % N]);
    // wysokosc czola na promieniu x (dla srub i zeber)
    const czolo = (x) => { const zew = mn * s - faza, u = Math.max(0, Math.min(1, (zew - x) / Math.max(zew - ri, 0.01))); return o.h + wyp * (1 - (1 - u) * (1 - u)); };
    return { ri, zt, faza, czolo };
  }
  // Pierscien o dowolnym obrysie: a = obrys zewnetrzny, b = wewnetrzny (tyle samo punktow).
  function wieniec(m, a, b, z0, z1) {
    const a0 = naZ(m, a, z0), a1 = naZ(m, a, z1), b1 = naZ(m, b, z1), b0 = naZ(m, b, z0);
    sciana(m, a0, a1); sciana(m, a1, b1); sciana(m, b1, b0); sciana(m, b0, a0);
  }
  // Listwa od promienia r0 do r1 (zebro, lopatka): kat a0 + skret * s, szerokosc w(s), spod zb(s), wierzch zt(s).
  function listwa(m, a0, r0, r1, k, skret, w, zb, zt) {
    const ring = [];
    for (let j = 0; j <= k; ++j) {
      const s = j / k, r = r0 + (r1 - r0) * s, a = a0 + skret * s, C = Math.cos(a), S = Math.sin(a), d = w(s) / 2, z0 = zb(s), z1 = zt(s);
      ring.push([[-d, z0], [d, z0], [d, z1], [-d, z1]].map((q) => m.v(r * C - q[0] * S, r * S + q[0] * C, q[1])));
    }
    for (let j = 0; j < k; ++j) sciana(m, ring[j], ring[j + 1]);
    wachlarz(m, ring[0].slice().reverse()); wachlarz(m, ring[k]);
  }
  // Maly walec poza srodkiem kola (leb zawleczki).
  function bryla2(m, x, y, r, z0, z1, ns) {
    const q = kolo(x, y, r, 0, ns), a = naZ(m, q, z0), b = naZ(m, q, z1);
    wachlarz(m, a.slice().reverse()); sciana(m, a, b); wachlarz(m, b);
  }
  // ---- dekielek 5: wieniec z komorek i nakretka --------------------------------------------------------------
  // Glebokosc wielokata wypuklego (wierzcholki przeciwnie do ruchu wskazowek) w punkcie (u, v): > 0 w srodku.
  // Miekkie minimum o promieniu k zaokragla narozniki.
  function wewnatrz(w, u, v, k) {
    const d = []; let mn = 1e9;
    for (let i = 0; i < w.length; ++i) {
      const a = w[i], b = w[(i + 1) % w.length], x = b[0] - a[0], y = b[1] - a[1];
      const q = (x * (v - a[1]) - y * (u - a[0])) / Math.max(Math.sqrt(x * x + y * y), 1e-6);
      d.push(q); mn = Math.min(mn, q);
    }
    let suma = 0;
    for (const q of d) suma += Math.exp(-(q - mn) / k);
    return mn - k * Math.log(suma);
  }
  const gladko = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // Obrys komorki: rzad od promienia a do b, polowa szerokosci na promieniu x to hw(x). Ksztalty: 0 pieciokat, 1 szesciokat,
  // 3 romb, 4 czworokat, 5 lza, 6 szczelina (2 = kolo, liczone osobno).
  function komorka(ksztalt, a, b, hw) {
    const h = b - a, c = (a + b) / 2;
    if (ksztalt === 1) { const g = b - 0.25 * h, d = a + 0.25 * h; return [[0, b], [-hw(g), g], [-hw(d), d], [0, a], [hw(d), d], [hw(g), g]]; }
    if (ksztalt === 3) return [[0, b], [-hw(c), c], [0, a], [hw(c), c]];
    if (ksztalt === 4) return [[hw(b), b], [-hw(b), b], [-hw(a), a], [hw(a), a]];
    if (ksztalt === 5) { const g = b - 0.3 * h; return [[0, a], [hw(g), g], [0.6 * hw(b), b], [-0.6 * hw(b), b], [-hw(g), g]]; }
    if (ksztalt === 6) { const w = 0.35 * hw(a); return [[w, b], [-w, b], [-w, a], [w, a]]; }
    const g = b - 0.31 * h;
    return [[0, b], [-hw(g), g], [-hw(a), a], [hw(a), a], [hw(g), g]];
  }
  // Wieniec: jedna rzezbiona powierzchnia. z0 = spod, top = grzbiety zeber.
  function wieniecKomorki(m, p, R, z0, top, e) {
    const n = e.dk5_ile, S = 2 * PI / n, tg = Math.tan(S / 2), D = Math.min(e.dk5_gleb, R * 0.25), rows = Math.max(1, Math.min(4, p.dk5_rzedy | 0));
    const rk = Math.max(0.3 * R, Math.min(0.85 * R, e.dk5_kol_sr / 2));
    const fala = p.dk5_fala ? Math.min(e.dk5_fala_gl, 0.15 * R) : 0, fn = Math.max(3, e.dk5_fala_ile | 0);
    const rdo = Math.max(rk + 2.5, Math.min(R - 0.5, e.dk5_do_sr / 2)), rod = Math.max(rk + 0.3, Math.min(rdo - 2, e.dk5_od_sr / 2));
    const zebro = e.dk5_zebro, sc = Math.max(0.3, e.dk5_sciana), k = Math.max(0.05, e.dk5_zaokr_kom), rowek = Math.min(e.dk5_rowek, D);
    const h = (rdo - rod) / rows, obr = p.dk5_obrot_kom * PI / 180, ksztalt = p.dk5_ksztalt | 0;
    const rzedy = [];
    for (let j = 0; j < rows; ++j) {
      const a = rod + j * h + (j ? zebro / 2 : 0), b = rod + (j + 1) * h - (j < rows - 1 ? zebro / 2 : 0), c = (a + b) / 2;
      const hw = (x) => x * tg - zebro / 2;
      if (hw(a) < 0.15 || b - a < 0.4) continue;
      rzedy.push({ c, off: p.dk5_przes && j % 2 ? S / 2 : 0, w: ksztalt === 2 ? null : komorka(ksztalt, a, b, hw), r: Math.min((b - a) / 2, hw(c)) });
    }
    const P = (x) => x * tg;
    const brzeg = [[0, rdo - 0.043 * R], [0.4 * P(rdo), rdo], [0.62 * P(rdo + 0.11 * R), rdo + 0.11 * R], [-0.62 * P(rdo + 0.11 * R), rdo + 0.11 * R], [-0.4 * P(rdo), rdo]];
    const wys = (r, th) => {
      if (r < rk) {   // kolnierz: dno, walek, przejscie do zeber
        const walek = gladko(rk - 0.075 * R, rk - 0.04 * R, r) * (1 - gladko(rk - 0.02 * R, rk, r));
        return top - 0.8 * D + 0.8 * D * gladko(rk - 0.015 * R, rk, r) + e.dk5_walek * walek;
      }
      if (!p.dekielek_ozdoba) return top;
      let d = -1e9;
      for (const q of rzedy) {
        const f = th - q.off - S * Math.floor((th - q.off) / S + 0.5);
        let u = r * Math.sin(f), v = r * Math.cos(f);
        if (obr !== 0) { const C = Math.cos(obr), Sn = Math.sin(obr), x = u, y = v - q.c; u = x * C + y * Sn; v = q.c - x * Sn + y * C; }
        d = Math.max(d, q.w ? wewnatrz(q.w, u, v, k) : q.r - Math.sqrt(u * u + (v - q.c) * (v - q.c)));
      }
      if (p.dk5_rzad) {
        const f = th - S * (Math.floor(th / S) + 0.5);
        d = Math.max(d, wewnatrz(brzeg, r * Math.sin(f), r * Math.cos(f), k));
      }
      if (d >= 0) return top - D * gladko(-0.24 * sc, 0.76 * sc, d);
      return top - rowek * gladko(0.16 * sc, 0.4 * sc, -d);
    };
    const gest = p.dk5_jakosc === 0 ? 0.65 : p.dk5_jakosc === 2 ? 1.3 : 1;
    const NA = n * Math.max(6, Math.ceil(Math.max(480, Math.min(1200, n * 40)) * gest / n)), NR = Math.round(Math.max(60, Math.min(130, 46 + 26 * rows)) * gest);
    const r0 = Math.max(0.15 * R, rk - 0.155 * R), rmax = (th) => R - fala * (1 - Math.abs(Math.cos(th * fn / 2 + PI / 4)));
    const ring = [], zs = [];
    for (let j = 0; j <= NR; ++j) {
      const q = [], qz = [];
      for (let i = 0; i < NA; ++i) {
        const th = 2 * PI * i / NA, r = r0 + (rmax(th) - r0) * j / NR;
        const z = j === NR ? top - D * 0.9 : wys(r, th);
        q.push(m.v(r * Math.cos(th), r * Math.sin(th), z)); qz.push(z);
      }
      ring.push(q); zs.push(qz);
    }
    const c = m.v(0, 0, top - D * 0.8);
    for (let i = 0; i < NA; ++i) m.tri(c, ring[0][i], ring[0][(i + 1) % NA]);
    for (let j = 0; j < NR; ++j) for (let i = 0; i < NA; ++i) {   // przekatna wzdluz zebra, bez schodkow
      const l = (i + 1) % NA, a = ring[j][i], b = ring[j + 1][i], c2 = ring[j + 1][l], d = ring[j][l];
      if (Math.abs(zs[j][i] - zs[j + 1][l]) <= Math.abs(zs[j + 1][i] - zs[j][l]) + 1e-9) { m.tri(a, b, c2); m.tri(a, c2, d); }
      else { m.tri(a, b, d); m.tri(b, c2, d); }
    }
    const spod = [];
    for (let i = 0; i < NA; ++i) { const th = 2 * PI * i / NA, r = rmax(th); spod.push(m.v(r * Math.cos(th), r * Math.sin(th), z0)); }
    sciana(m, ring[NR], spod);
    const o = m.v(0, 0, z0);
    for (let i = 0; i < NA; ++i) m.tri(o, spod[(i + 1) % NA], spod[i]);
    // wysokosc powierzchni (dla srub)
    return (r, th) => wys(r, th);
  }
  // Nakretka: obrys wielokata, faza mocniejsza na rogach, czolo z kolnierzykiem, srodek: 0 gniazdo na logo, 1 otwor z gwintem, 2 plakietka.
  function nakretkaKomorki(m, p, z0, h0, e) {
    const boki = Math.max(3, Math.min(16, p.dk5_boki | 0)), N = boki * Math.max(8, Math.ceil(96 / boki)), Rn = e.dk5_nakr_sr / 2;
    const f = rogi(Rn, boki, p.dekielek_zaokr), th = [], r = [], kat = p.dk5_nakr_obrot * PI / 180;
    let ap = 1e9;
    for (let i = 0; i < N; ++i) { const a = 2 * PI * i / N; th.push(a + kat); r.push(f(a)); ap = Math.min(ap, r[i]); }
    const s = 1 - p.dekielek_zbiez / 100, h = Math.max(h0, z0 + 3), faza = Math.max(0.4, Math.min(p.dekielek_faza, ap * s * 0.25, (h - z0 - 1) * 0.8));
    const rc = ap * s - faza * 0.4, wyp = Math.max(p.dekielek_wypuk, -(h - z0 - 2)), zt = h + wyp;
    const srodek = p.dk5_srodek | 0;
    const ri = Math.max(0.5, Math.min(Math.max(p.dekielek_logo / 2, ap * 0.2), rc * 0.82));
    const rk = ri + Math.max(0.4, Math.min(e.dk5_pier, (rc - ri) * 0.9)), lip = Math.max(0.2, Math.min(e.dk5_kryzka, (rk - ri) * 0.5));
    const pierscien = (rr, z) => { const q = []; for (let i = 0; i < N; ++i) q.push(m.v(rr(i) * Math.cos(th[i]), rr(i) * Math.sin(th[i]), z(i))); return q; };
    let prev = pierscien((i) => r[i], () => z0); wachlarz(m, prev);
    const dalej = (q) => { sciana(m, prev, q); prev = q; };
    const kolem = (rr, z) => dalej(pierscien(() => rr, () => z));
    const bok = (i) => Math.max(z0 + 0.5, h - Math.max(faza * 0.3, (r[i] * s - rc) * 0.75));
    dalej(pierscien((i) => r[i] * s, bok));
    kolem(rc, h);
    for (let j = 1; j <= 5; ++j) { const u = j / 5, v = 1 - (1 - u) * (1 - u); kolem((1 - u) * rc + u * rk, h + wyp * v); }
    kolem(rk - lip * 0.5, zt + lip);
    kolem(ri + lip * 0.3, zt + lip);
    let dno = zt, zc = zt;
    if (srodek === 1) {   // otwor do samego spodu, na scianie zwoje gwintu
      dno = z0 + 1; zc = dno;
      kolem(ri, zt);
      const zwoje = Math.max(0, Math.min(8, p.dk5_gwint | 0)), gl = zt - dno, rw = ri * 0.9;
      for (let j = 0; j < zwoje; ++j) { const za = zt - gl * (j + 0.35) / (zwoje + 0.5), skok = gl / (zwoje + 0.5) * 0.3; kolem(ri, za + skok); kolem(rw, za); kolem(ri, za - skok); }
      kolem(ri * 0.82, dno);
    } else if (srodek === 2 && p.dekielek_logo > 0) {   // wypukla plakietka w plytkim rowku
      const zp = Math.max(z0 + 1, zt - Math.min(p.dekielek_logo_gl, 1.5));
      kolem(ri, zt); kolem(ri, zp); kolem(ri * 0.93, zp);
      for (let j = 1; j <= 6; ++j) { const u = j / 6; kolem(ri * 0.93 * Math.cos(u * PI / 2 * 0.94), zp + e.dk5_plak_wys * Math.sin(u * PI / 2)); }
      zc = zp + e.dk5_plak_wys * 1.02;
    } else if (p.dekielek_logo > 0) { dno = Math.max(z0 + 1, zt - p.dekielek_logo_gl); zc = dno; kolem(ri, zt); kolem(ri, dno); }
    else kolem(ri, zt);
    const c = m.v(0, 0, zc);
    for (let i = 0; i < N; ++i) m.tri(c, prev[i], prev[(i + 1) % N]);
  }
  // ---- dekielki: wszystkie typy ------------------------------------------------------------------------------
  // Obrot calego dekielka i zapamietanie, ktore trojkaty do niego naleza (podglad w dwoch kolorach, eksport samego dekielka).
  function buildDekielek(m, p, segm) {
    const od = m.p.length, f0 = m.f.length, nakr = ksztaltDekielka(m, p, segm);
    if (p.dekielek_obrot) {
      const a = p.dekielek_obrot * PI / 180, c = Math.cos(a), s = Math.sin(a);
      for (let i = od; i < m.p.length; ++i) { const q = m.p[i], x = q[0], y = q[1]; q[0] = x * c - y * s; q[1] = x * s + y * c; }
    }
    return { od: f0, nakr: nakr === undefined ? m.f.length : nakr, koniec: m.f.length };
  }
  // 1 okragly, 2 kolnierz z nakretka (nigdy nie wchodza na gniazda srub), 3 / 4 nakretka motylkowa, 5 komorki z nakretka,
  // 6 centerlock, 7 wysoki walec, 8 plaski na sruby, 9 turbofan. Zwraca miejsce w m.f, od ktorego zaczyna sie nakretka / srodek.
  function ksztaltDekielka(m, p, segm) {
    const { typ, R, rb0, wys, zfront, e } = wymiaryDekielka(p);
    const zr = zfront(R), z0 = Math.min(zfront(rb0), zr) - 3;
    if (typ <= 4) {
      const ns = Math.max(24, Math.min(96, segm));
      if (typ > 2) {
        const z1 = zr + wys * 0.25, z2 = zr + Math.max(3, wys), c = Math.min(3, (z2 - z1) * 0.3);
        const szyja = Math.min(e.dk3_korpus_sr / 2, R - 1.5), czub = Math.max(c + 0.5, Math.min(e.dk3_czub_sr / 2, szyja - 0.5));
        bryla(m, [[R, z0], [R, z1 - 1], [R - 1, z1], [szyja, z1 + (z2 - z1) * 0.35], [czub, z2 - c], [czub - c, z2]], z2 - c * 0.5, ns, 0);
        const skrz = m.f.length, r0 = e.dk3_nasada_sr / 2;
        skrzydelka(m, Math.max(2, Math.min(8, e.dk3_ile | 0)), r0, Math.max(r0 + 2, e.dk3_rozp / 2), z1 + (z2 - z1) * 0.1, z2 - c * 0.6, e.dk3_szer, e.dk3_koniec);
        return skrz;
      }
      if (typ === 2) {
        const k = Math.min(p.dk2_kryza, wys * 0.4), z1 = zr + k, z2 = Math.max(z1 + 1, zr + wys), boki = Math.max(3, Math.min(16, p.dk2_boki | 0));
        const rn = Math.min(e.dk2_sr / 2, R - 0.5), c = Math.max(0.2, Math.min(p.dk2_faza, (z2 - z1) * 0.4, rn * 0.3));
        const ri = Math.max(1, Math.min(e.dk2_otw_sr / 2, rn - c - 0.5)), g = Math.min(e.dk2_wgl, z2 - z0 - 1);
        bryla(m, [[R, z0], [R, z1 - k * 0.4], [R - k * 0.4, z1]], z1, ns, 0);
        const nakretka = m.f.length;
        bryla(m, [[rn, z1 - 0.5], [rn, z2 - c], [rn - c, z2], [ri, z2], [ri * (10 / 11), z2 - g]], z2 - g, boki, PI / boki);
        return nakretka;
      }
      const z1 = zr + wys, c = Math.max(0.2, Math.min(p.dk1_faza, wys * 0.4)), g = Math.min(e.dk1_wgl, wys + 1.5);
      const ro = Math.min(e.dk1_obw_sr / 2, R - c - 0.01 * R), rs = Math.max(0.5, Math.min(e.dk1_guz_sr / 2, ro - 0.06 * R));
      bryla(m, [[R, z0], [R, z1 - c], [R - c, z1], [ro, z1], [ro - 0.04 * R, z1 - g], [rs, z1 - g * 0.55]], z1 - g * 0.55 + e.dk1_guz_wys, ns, 0);
      return undefined;
    }
    const zp = Math.max(zr, zfront(rb0)) + 2, ns = Math.max(48, Math.min(96, segm)), ozd = !!p.dekielek_ozdoba;
    const o = (z, h, zbiez, logo) => ({ z0: z, h, zbiez, faza: p.dekielek_faza, wyp: p.dekielek_wypuk, logo: logo === undefined ? p.dekielek_logo : logo, logoGl: p.dekielek_logo_gl });
    const plyta = () => bryla(m, [[R, z0], [R, zp - 1], [R - Math.min(1, R * 0.2), zp]], zp, ns, 0);
    if (typ === 5) {
      const D = Math.min(e.dk5_gleb, R * 0.25), top = zp + D, pow = wieniecKomorki(m, p, R, z0, top, e);
      const sruby = Math.max(0, Math.min(72, p.dk5_sruby | 0)), nakretka = [];
      if (sruby > 0) {
        const M = e.dk5_sruby_m, rh = 0.75 * M, rs = Math.max(rh + 1, Math.min(R - rh - 0.5, e.dk5_sruby_sr / 2));
        const ile = Math.min(sruby, Math.floor(PI / Math.asin(Math.min(1, (rh + 0.3) / rs))));
        for (let i = 0; i < ile; ++i) {
          const a = 2 * PI * (i + 0.5) / ile, z = Math.max(pow(rs, a), top - D);
          imbus(m, rs * Math.cos(a), rs * Math.sin(a), a, M, 1, rh, z - 2, z + 0.55 * M, z + 0.16 * M, 16);
        }
      }
      nakretka.push(m.f.length);
      nakretkaKomorki(m, p, top - D * 1.6, top - D * 0.8 + wys, e);
      return nakretka[0];
    }
    if (typ === 6) {   // bez plyty pod spodem: nakretka siedzi wprost na piascie, obok widac kolki napedowe
      const Rn = Math.min(e.dk6_sr / 2, R / 1.16), a = zfront(rb0), b = zfront(Rn * 1.16);
      const nakretka = m.f.length;
      centerlock(m, p, Math.min(a, b) - 2, Math.max(a, b) + Math.max(6, wys), Rn, e, ozd);
      return nakretka;
    }
    if (typ === 7) {
      plyta();
      const nakretka = m.f.length, rw = Math.min(e.dk7_sr / 2, R), k = korpus(m, ns, 0, () => rw, o(zp - 0.5, zp + wys, p.dekielek_zbiez)), pion = wys - k.faza;
      const pas = p.dk7_pas_grub, ile = Math.max(0, Math.min(p.dk7_pasy | 0, Math.floor(pion / (pas + 0.5))));
      for (let i = 0; i < ile; ++i) {
        const zz = zp + pion * (i + 1) / (ile + 1) - pas / 2;
        wieniec(m, kolo(0, 0, rw + p.dk7_pas_wyst, 0, ns), kolo(0, 0, rw - 0.5, 0, ns), zz, zz + pas);
      }
      return nakretka;
    }
    if (typ === 8) {
      const k = korpus(m, ns, 0, () => R, o(z0, Math.max(z0 + 2, zr + wys), 0));
      const nakretka = m.f.length, n = Math.max(3, Math.min(48, e.dk8_ile | 0)), M = e.dk8_m, rh = 0.75 * M, rs = Math.max(rh + 1, Math.min(R - rh - 0.5, e.dk8_rs_sr / 2));
      const ileSrub = Math.min(n, Math.floor(PI / Math.asin(Math.min(1, (rh + 0.5) / rs))));
      for (let i = 0; i < ileSrub; ++i) {
        const a = 2 * PI * i / ileSrub, z = k.czolo(rs);
        imbus(m, rs * Math.cos(a), rs * Math.sin(a), a, M, 1, rh, z - 2, z + 0.55 * M, z + 0.16 * M, 16);
        const od = k.ri + 2, doR = Math.min(e.dk8_zeb_do_sr / 2, R - 0.5);
        if (ozd && doR - od > 4) listwa(m, a + PI / ileSrub, od, doR, 8, 0, () => e.dk8_zeb_szer, (s) => k.czolo(od + (doR - od) * s) - 2, (s) => k.czolo(od + (doR - od) * s) + p.dk8_zeb_wys);
      }
      return nakretka;
    }
    plyta();   // turbofan: tarcza, lopatki i srodkowa kopulka
    const n = Math.max(3, Math.min(60, e.dk9_ile)), r1 = Math.min(e.dk9_do_sr / 2, R), r0 = Math.max(1, Math.min(e.dk9_od_sr / 2, r1 - 3)), skret = p.dekielek_skret * PI / 180;
    const konc = Math.min(e.dk9_wys_konc, wys * 2);
    for (let i = 0; i < n; ++i) listwa(m, 2 * PI * i / n, r0, r1, 12, skret,
      (s) => Math.max(0.4, e.dk9_szer * (r0 + (r1 - r0) * s) / r1), () => zp - 0.5, (s) => zp + wys + (konc - wys) * s);
    if (ozd) wieniec(m, kolo(0, 0, R, 0, ns), kolo(0, 0, R - Math.min(e.dk9_obw, R * 0.4), 0, ns), zp - 0.5, zp + e.dk9_obw_wys);
    const nakretka = m.f.length;
    korpus(m, ns, 0, () => Math.min(e.dk9_kop_sr / 2, R), o(zp - 0.5, zp + wys, p.dekielek_zbiez));
    return nakretka;
  }
  // Skrzydelka nakretki motylkowej: n lap od promienia r0 do r1, zwezanych od w0 do w1, z zaokraglonym koncem lekko podniesionym do przodu.
  function skrzydelka(m, n, r0, r1, z0, z1, w0, w1) {
    const k = 14, D = z1 - z0;
    for (let i = 0; i < n; ++i) {
      const a = PI / 2 + 2 * PI * i / n, C = Math.cos(a), S = Math.sin(a), ring = [];
      for (let j = 0; j <= k; ++j) {
        const s = Math.sin(PI / 2 * j / k), e = Math.max(0, (s - 0.6) / 0.4), w = (w0 + (w1 - w0) * s) * Math.sqrt(1 - 0.97 * e * e), r = r0 + (r1 - r0) * s, zt = z1 + D * 0.35 * s * s, zb = z0 + D * 0.55 * s, c = Math.min(w * 0.3, (zt - zb) * 0.35);
        ring.push([[-w / 2, zb + c], [-w / 2 + c, zb], [w / 2 - c, zb], [w / 2, zb + c], [w / 2, zt - c], [w / 2 - c, zt], [-w / 2 + c, zt], [-w / 2, zt - c]].map((q) => m.v(r * C - q[0] * S, r * S + q[0] * C, q[1])));
      }
      for (let j = 0; j < k; ++j) sciana(m, ring[j], ring[j + 1]);
      wachlarz(m, ring[0].slice().reverse()); wachlarz(m, ring[k]);
    }
  }
  // Beadlock: gruby pierscien przykrecony do zewnetrznego rantu. Zwraca liczbe srub.
  function buildBeadlock(m, ms, p, H, GR, hw, RF, segm) {
    const rs = rOut(H, hw) - GR, Ro = RF - 0.5, Ri = Math.max(RF * 0.5, Math.min(Ro - 6, RF - Math.max(6, p.beadlock_szer)));
    const zt = hw - 2, zp = hw + 7.4 + GR / 2 + 2.5, c = 2.5, w = Ro - Ri;
    const tyl = [[Math.max(Ri + 1, Math.min(rs + GR * 0.5, Ro - 2)), zt], [Ro, hw + 6]];
    revolve(m, [[Ri, zt], ...tyl, [Ro, zp - c], [Ro - c, zp], [Ri + c, zp], [Ri, zp - c]], segm);
    const M = Math.min(8, (w - 5) / 1.8), rh = 0.75 * M, rb = (Ro + Ri) / 2, ns = Math.max(8, p._sruby_seg || 20);
    if (!(M > 1.5) || (p.beadlock_sruby | 0) < 1) return 0;
    const n = Math.min(p.beadlock_sruby | 0, Math.floor(PI / Math.asin(Math.min(1, (rh + 0.5) / rb)))), wys = 0.55 * M;
    for (let i = 0; i < n; ++i) { const a = 2 * PI * i / n; imbus(ms, rb * Math.cos(a), rb * Math.sin(a), a, M, 1, rh, zp - 1, zp + wys, zp + wys * 0.3, ns); }
    return n;
  }

  // Plaska tarcza miedzy piasta a obrecza, z otworami.
  // Wymiary tarczy: zt / zb = przod i tyl przy piascie, C = wygiecie przy obreczy, dz(r) = o ile wyzej lezy tarcza na promieniu r.
  function wymiaryTarczy(p, H, GR, hw) {
    const zc = p.et + p.tarcza_z, half = Math.max(0.25, p.tarcza_grub / 2), zt = zc + half, zb = zc - half, rin = p.tarcza_r0, wyg = wygiecie(p);
    let C = p.tarcza_concave;
    if (C > 0) C = Math.max(0, Math.min(C, hw - 3 - zt)); else C = Math.min(0, Math.max(C, 3 - hw - zb));
    const rout = p.tarcza_d1 > 0 ? p.tarcza_d1 / 2 : Math.min(rOut(H, zt + C), rOut(H, zb + C)) - GR * 0.5;
    return { zt, zb, rin, rout, C, dz: (r) => (C === 0 ? 0 : C * wyg(Math.max(0, Math.min(1, (r - rin) / Math.max(1, rout - rin))))) };
  }
  // Dzieli trojkaty plaskiej siatki S = { p, t } tam, gdzie war(punkt) zmienia znak. par(A, B, fa, fb) = miejsce podzialu krawedzi AB (0..1) albo -1.
  // Krawedz wspolna dla dwoch trojkatow jest dzielona raz, wiec siatka zostaje szczelna.
  function tnijSiatke(S, war, par) {
    const f = Float64Array.from(S.p, war), nowe = new Map(), t = S.t, ileT = t.length;
    const srodek = (i, j) => {
      const a = Math.min(i, j), b = Math.max(i, j);
      if (!((f[a] > 0.02 && f[b] < -0.02) || (f[a] < -0.02 && f[b] > 0.02))) return -1;
      const k = a * 4194304 + b; let g = nowe.get(k);
      if (g === undefined) {
        const A = S.p[a], B = S.p[b], s = par(A, B, f[a], f[b]), d = Math.hypot(B[0] - A[0], B[1] - A[1]); g = -1;
        if (s * d > 0.02 && (1 - s) * d > 0.02) { g = S.p.length; S.p.push([A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s]); }
        nowe.set(k, g);
      }
      return g;
    };
    for (let i = 0; i < ileT; i += 3) {
      let a = t[i], b = t[i + 1], c = t[i + 2];
      if (!((f[a] > 0.02 || f[b] > 0.02 || f[c] > 0.02) && (f[a] < -0.02 || f[b] < -0.02 || f[c] < -0.02))) continue;
      let ab = srodek(a, b), bc = srodek(b, c), ca = srodek(c, a);
      const ile = (ab >= 0) + (bc >= 0) + (ca >= 0);
      if (!ile) continue;
      for (let k = 0; k < 2 && !(ab >= 0 && (ile === 1 || ca >= 0)); ++k) { [a, b, c] = [b, c, a]; [ab, bc, ca] = [bc, ca, ab]; }   // przeciety bok ab (przy dwoch: ab i ca)
      t[i] = a; t[i + 1] = ab; t[i + 2] = ile === 1 ? c : ca;   // pierwszy kawalek zostaje na miejscu trojkata, reszta idzie na koniec
      if (ile === 1) t.push(ab, b, c);
      else if (ile === 2) t.push(ab, b, c, ab, c, ca);
      else t.push(b, bc, ab, c, ca, bc, ab, bc, ca);
    }
  }
  // Zamienia przekatne pol tak, zeby trojkaty byly jak najmniej wydluzone (warunek Delaunaya). Brzegi i krawedzie stale(A, B) zostaja.
  function wyrownajSiatke(S, stala) {
    const p = S.p, t = S.t, n = t.length, kr = new Map(), opp = new Int32Array(n).fill(-1), kol = [];
    const nast = (e) => (e % 3 === 2 ? e - 2 : e + 1), pop = (e) => (e % 3 === 0 ? e + 2 : e - 1), klucz = (a, b) => Math.min(a, b) * 4194304 + Math.max(a, b);
    // opp = ta sama krawedz w sasiednim trojkacie, -1 = brzeg
    for (let e = 0; e < n; ++e) { const k = klucz(t[e], t[nast(e)]), o = kr.get(k); if (o === undefined) kr.set(k, e); else if (opp[o] < 0 && t[o] === t[nast(e)]) { opp[o] = e; opp[e] = o; kol.push(o); } }
    const kat = (o, a, b) => { const x = p[a][0] - p[o][0], y = p[a][1] - p[o][1], u = p[b][0] - p[o][0], v = p[b][1] - p[o][1], m = Math.hypot(x, y) * Math.hypot(u, v); return [(x * u + y * v) / m, Math.abs(x * v - y * u) / m]; };
    const lacz = (e, o) => { opp[e] = o; if (o >= 0) opp[o] = e; };
    for (let ile = 0; kol.length && ile < 20 * n;) {
      const e = kol.pop(), o = opp[e]; if (o < 0) continue;
      const a = t[e], b = t[nast(e)], c = t[pop(e)], d = t[pop(o)], [c1, s1] = kat(c, a, b), [c2, s2] = kat(d, a, b);
      if (!(s1 * c2 + c1 * s2 < -1e-7) || kr.has(klucz(c, d)) || (stala && stala(p[a], p[b]))) continue;
      const bc = opp[nast(e)], ca = opp[pop(e)], ad = opp[nast(o)], db = opp[pop(o)], T = e - e % 3, U = o - o % 3;
      t[T] = a; t[T + 1] = d; t[T + 2] = c; t[U] = d; t[U + 1] = b; t[U + 2] = c;   // a b c + b a d -> a d c + d b c
      lacz(T, ad); lacz(T + 1, U + 2); lacz(T + 2, ca); lacz(U, db); lacz(U + 1, bc);
      kr.delete(klucz(a, b)); kr.set(klucz(c, d), T + 1); kol.push(T, T + 2, U, U + 1); ++ile;
    }
  }
  // Linia prosta A x + B y = D, tylko po stronie kierunku (c, s) od srodka felgi.
  const tnijLinia = (S, A, B, D, c, s) => tnijSiatke(S, (q) => A * q[0] + B * q[1] - D, (P, Q, fa, fb) => { const t = fa / (fa - fb), x = P[0] + (Q[0] - P[0]) * t, y = P[1] + (Q[1] - P[1]) * t; return x * c + y * s > 0 ? t : -1; });
  // Promien od srodka felgi pod katem a. Tnie tylko krawedzie szersze niz 4 stopnie, waskie pola sa juz dosc male.
  const tnijPromieniem = (S, a) => { const c = Math.cos(a), s = Math.sin(a); tnijSiatke(S, (q) => q[1] * c - q[0] * s, (P, Q, fa, fb) => {
    const t = fa / (fa - fb), x = P[0] + (Q[0] - P[0]) * t, y = P[1] + (Q[1] - P[1]) * t, w = Math.abs(P[0] * Q[1] - P[1] * Q[0]), d = P[0] * Q[0] + P[1] * Q[1];
    return x * c + y * s > 0 && (d <= 0 || w > 0.07 * d) ? t : -1;
  }); };
  // Dzieli siatke okregami o promieniach R (rosnaco), wszystkimi naraz: kazdy trojkat staje sie pasem pol miedzy okregami.
  function tnijOkregami(S, R) {
    const f = S.p.map((q) => Math.hypot(q[0], q[1])), kr = new Map(), t = [];
    const punkty = (i, j) => {   // punkty podzialu krawedzi, od mniejszego promienia
      const a = Math.min(i, j), b = Math.max(i, j), k = a * 4194304 + b; let l = kr.get(k);
      if (l) return l;
      l = []; const A = S.p[a], B = S.p[b], dx = B[0] - A[0], dy = B[1] - A[1], u = dx * dx + dy * dy, v = A[0] * dx + A[1] * dy, od = Math.min(f[a], f[b]) + 0.02, doo = Math.max(f[a], f[b]) - 0.02;
      for (const r of R) if (r > od && r < doo) {
        const d = Math.sqrt(Math.max(0, v * v - u * (A[0] * A[0] + A[1] * A[1] - r * r))), s = (f[a] < f[b] ? -v + d : -v - d) / u;
        l.push(S.p.length); S.p.push([A[0] + dx * s, A[1] + dy * s]); f.push(r);
      }
      kr.set(k, l); return l;
    };
    for (let i = 0; i < S.t.length; i += 3) {
      let a = S.t[i], b = S.t[i + 1], c = S.t[i + 2];
      for (let k = 0; k < 2 && !(f[a] <= f[b] && f[a] <= f[c]); ++k) [a, b, c] = [b, c, a];   // a = najblizej srodka
      const P = f[b] <= f[c] ? [a, ...punkty(a, b), b, ...punkty(b, c), c] : [a, ...punkty(a, b), b], L = f[b] <= f[c] ? [a, ...punkty(a, c), c] : [a, ...punkty(a, c), c, ...punkty(c, b), b];
      let x = 0, y = 0;
      while (x + 1 < P.length || y + 1 < L.length) {
        const prawy = y + 1 >= L.length || (x + 1 < P.length && f[P[x + 1]] <= f[L[y + 1]]), n = prawy ? P[x + 1] : L[y + 1];
        if (L[y] !== P[x] && n !== L[y] && n !== P[x]) t.push(L[y], P[x], n);
        if (prawy) ++x; else ++y;
      }
    }
    S.t = t;
  }
  // Przetloczenia: ostre grzbiety (wys > 0) albo rowki (wys < 0) od piasty do obreczy, z lagodnymi bokami. h(x, y) = zmiana wysokosci.
  function przetloczenia(p, w) {
    const n = Math.max(0, Math.min(36, p.faldy | 0)), wys = p.faldy_wys, D = w.rout - w.rin, kier = [];
    const sp = n > 2 ? Math.tan(PI / n) : 1e9, s0 = Math.max(0.5, Math.min(p.faldy_szer / 2, w.rin * sp)), s1 = Math.max(0.5, Math.min(p.faldy_szer2 / 2, w.rout * sp));   // sasiednie nie nachodza na siebie
    if (wys !== 0) for (let i = 0; i < n; ++i) { const a = p.faldy_kat0 * PI / 180 + 2 * PI * i / n; kier.push([Math.cos(a), Math.sin(a)]); }
    const tnij = (S) => {
      for (const [c, s] of kier) {
        tnijLinia(S, -s, c, 0, c, s);
        for (const u of [1 / 3, 2 / 3, 1]) for (const zn of [1, -1]) { const m = zn * u * (s1 - s0) / D; tnijLinia(S, -s - m * c, c - m * s, zn * u * s0 - m * w.rin, c, s); }
      }
    };
    // krawedz lezaca na linii ciecia: musi zostac, bo na niej lamie sie powierzchnia
    const stala = (A, B) => {
      for (const [c, s] of kier) {
        const la = A[0] * c + A[1] * s, lb = B[0] * c + B[1] * s, sa = s0 + (s1 - s0) * (la - w.rin) / D, sb = s0 + (s1 - s0) * (lb - w.rin) / D; if (!(la > 0 && lb > 0 && sa > 0.1 && sb > 0.1)) continue;
        const ya = A[1] * c - A[0] * s, yb = B[1] * c - B[0] * s;
        for (let i = -3; i <= 3; ++i) if (Math.abs(ya - sa * i / 3) < 0.05 && Math.abs(yb - sb * i / 3) < 0.05) return true;
      }
      return false;
    };
    const h = (x, y) => {
      let m = 0;
      for (const [c, s] of kier) { const l = x * c + y * s, sz = s0 + (s1 - s0) * (l - w.rin) / D; if (l > 0 && sz > 0.1) m = Math.max(m, 1 - Math.abs(y * c - x * s) / sz); }
      return wys * m * m;
    };
    return { kier, tnij, stala, h: kier.length ? h : () => 0 };
  }
  // Obwodka otworu: osobny zaokraglony walek dookola krawedzi, front(x, y) = wysokosc przodu tarczy.
  function obwodka(m, pts, szer, wys, front, wgl) {
    const n = pts.length, zn = area2(pts) > 0 ? 1 : -1, prof = [[-0.8, -wgl], [-0.8, wys * 0.6], [szer * 0.3, wys], [szer * 0.65, wys], [szer, wys * 0.2], [szer, -wgl]], ring = prof.map(() => []);
    for (let i = 0; i < n; ++i) {
      const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], n1 = nrm2(a, b), n2 = nrm2(b, c); let x = n1[0] + n2[0], y = n1[1] + n2[1]; const l = Math.hypot(x, y);
      if (l > 1e-9) { const k = zn / l / Math.max(0.5, l / 2); x *= k; y *= k; } else { x = zn * n1[0]; y = zn * n1[1]; }
      prof.forEach((q, j) => { const X = b[0] + x * q[0], Y = b[1] + y * q[0]; ring[j].push(m.v(X, Y, front(X, Y) + q[1])); });
    }
    for (let j = 0; j < prof.length; ++j) sciana(m, ring[j], ring[(j + 1) % prof.length]);
  }
  // Zeberka: zwezane listwy lezace na tarczy (albo na wysokosci ramion). od / do = % drogi od osi kola do sciany obreczy, przod(r) = powierzchnia, na ktorej leza.
  function buildZeberka(m, p, H, GR, skret, np, R0, R1, przod) {
    const n = Math.min(60, p.zeb_liczba | 0), Rw = rOut(H, przod(1e9)) - GR * 0.6, a = Math.max(0, Math.min(p.zeb_od, p.zeb_do)) / 100, b = Math.min(1, Math.max(p.zeb_od, p.zeb_do, a * 100 + 1) / 100), k = Math.max(6, Math.round(np / 2));
    const r0 = Math.max(p._zebR0 || 4, Rw * a), r1 = Math.max(r0 + 1, Rw * b), odwr = p.zeb_od > p.zeb_do, mix = (x, y, s) => (odwr ? y + (x - y) * s : x + (y - x) * s);
    const przekr = (s) => {   // 6 punktow przekroju: [w bok, wysokosc]
      const r = r0 + (r1 - r0) * s, w = Math.max(0.4, mix(p.zeb_szer, p.zeb_szer2, s)), z1 = przod(r) + mix(p.zeb_wys, p.zeb_wys2, s), z0 = Math.min(z1 - 1, przod(r) - Math.max(0, p.zeb_gleb)), c = Math.min(w * 0.3, (z1 - z0) * 0.5);
      return [[-w / 2, z0], [w / 2, z0], [w / 2, z1 - c], [w / 2 - c, z1], [-w / 2 + c, z1], [-w / 2, z1 - c]];
    };
    const kon = przekr(1).map((q) => { if (b < 0.999) return r1; const R = rOut(H, q[1]) - GR * 0.6; return Math.max(r0 + 1, Math.sqrt(Math.max(1, R * R - q[0] * q[0]))); });   // przy 100% kazdy punkt konca siedzi w scianie obreczy
    for (let i = 0; i < n; ++i) {
      const a0 = p.zeb_kat0 * PI / 180 + 2 * PI * i / n, ring = [];
      for (let j = 0; j <= k; ++j) {
        const s = j / k;
        ring.push(przekr(s).map((q, e) => { const r = r0 + (kon[e] - r0) * s, t = a0 + (p.zeb_skret || 0) * PI / 180 * s + skret * Math.max(0, Math.min(1, (r0 + (r1 - r0) * s - R0) / (R1 - R0))), C = Math.cos(t), S = Math.sin(t); return m.v(r * C - q[0] * S, r * S + q[0] * C, q[1]); }));
      }
      for (let j = 0; j < k; ++j) sciana(m, ring[j], ring[j + 1]);
      wachlarz(m, ring[0].slice().reverse()); wachlarz(m, ring[k]);
    }
  }
  // Nakretki kola: 1 = szesciokatne, 2 = zaokraglone. Siedza w gniazdach srub, wys = ile wystaja przed piaste.
  function buildNakretki(m, p) {
    const { ET, N, hr, cr, rb, zfront } = wymiaryPiasty(p), zf = zfront(rb), z1 = zf + Math.max(-2, p.nakretki_wys), z0 = Math.max(ET + 1.2, zf - Math.max((cr - hr) / Math.tan(30 * PI / 180), Math.min(p.srub_gleb, zf - ET - 1.5))), D = z1 - z0;
    if (!(D > 1)) return;
    const okr = (p.nakretki | 0) === 2, R = (okr ? 0.86 : 0.94) * cr, c = Math.min(R * 0.28, D * 0.3);
    for (let i = 0; i < N; ++i) {
      const od = m.p.length, a = 2 * PI * i / N;
      if (okr) bryla(m, [[R, z0], [R, z1 - Math.min(R * 0.9, D * 0.6)], [R * 0.9, z1 - Math.min(R * 0.5, D * 0.33)], [R * 0.62, z1 - Math.min(R * 0.17, D * 0.11)]], z1, 16, 0);
      else bryla(m, [[R, z0], [R, z1 - c], [R - c, z1]], z1, 6, PI / 6);
      for (let j = od; j < m.p.length; ++j) { m.p[j][0] += rb * Math.cos(a); m.p[j][1] += rb * Math.sin(a); }
    }
  }
  const obroc = (m, kat) => { const c = Math.cos(kat), s = Math.sin(kat); for (const q of m.p) { const x = q[0], y = q[1]; q[0] = x * c - y * s; q[1] = x * s + y * c; } };

  // Gdy wierzcholki kilku otworow leza na jednej prostej, earcut gubi trojkat o zerowym polu: zostaje dluga krawedz przechodzaca przez cudzy
  // wierzcholek i siatka nie jest zamknieta. Trojkat z taka krawedzia dzielimy w tym wierzcholku.
  function zszyjSzczeliny(data, tri, rings) {
    const N = data.length / 2, nast = new Int32Array(N);
    for (const [s0, e0] of rings) for (let i = s0; i < e0; ++i) nast[i] = i + 1 < e0 ? i + 1 : s0;
    for (let proba = 0; proba < 100; ++proba) {
      const kr = new Set(), wolne = [], ruszone = new Set();   // wolne = [trojkat, bok]: krawedzie bez pary, ktore nie sa brzegiem
      for (let i = 0; i < tri.length; i += 3) for (let k = 0; k < 3; ++k) kr.add(tri[i + k] * N + tri[i + (k + 1) % 3]);
      for (let i = 0; i < tri.length; i += 3) for (let k = 0; k < 3; ++k) { const a = tri[i + k], b = tri[i + (k + 1) % 3]; if (!kr.has(b * N + a) && nast[a] !== b && nast[b] !== a) wolne.push([i, k]); }
      const pocz = wolne.map(([i, k]) => tri[i + k]);
      for (const [i, k] of wolne) {
        if (ruszone.has(i)) continue;
        const a = tri[i + k], b = tri[i + (k + 1) % 3], c = tri[i + (k + 2) % 3], ax = data[2 * a], ay = data[2 * a + 1], dx = data[2 * b] - ax, dy = data[2 * b + 1] - ay, l2 = dx * dx + dy * dy;
        for (const v of pocz) {
          if (v === a || v === b || v === c) continue;
          const x = data[2 * v] - ax, y = data[2 * v + 1] - ay, s = x * dx + y * dy;
          if (!(s > 0 && s < l2 && Math.abs(x * dy - y * dx) < 1e-7 * Math.sqrt(l2))) continue;
          tri[i] = a; tri[i + 1] = v; tri[i + 2] = c; tri.push(v, b, c); ruszone.add(i); break;
        }
      }
      if (!ruszone.size) return;
    }
  }

  function buildDisc(m, p, H, GR, hw, me) {
    const info = { placed: 0, poza: 0, zachodza: 0, aktywna: false };
    const w = wymiaryTarczy(p, H, GR, hw), { zt, zb, rin, rout } = w;
    if (!(rout - rin > 8)) return info;
    info.aktywna = true;
    const ns = Math.max(24, Math.min(1440, p.segmenty | 0));
    const earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const data = [];
    const rings = [];  // [start, end) w indeksach wierzcholkow
    const addRing = (pts) => { const s = data.length / 2; for (const q of pts) data.push(q[0], q[1]); rings.push([s, data.length / 2]); };
    const circ = (r, rev) => { const o = []; for (let i = 0; i < ns; ++i) { const t = 2 * PI * i / ns; o.push([r * Math.cos(t), r * Math.sin(t)]); } return rev ? o.reverse() : o; };
    addRing(circ(rout, false));
    addRing(circ(rin, true));

    const accepted = zbierzWyciecia(p, 'tarcza', rin, rout, null, info);
    for (const c of accepted) addRing(c.pts);
    info.placed = accepted.length;

    const holeIdx = rings.slice(1).map((r) => r[0]);
    const tri = earcut(data, holeIdx, 2);
    zszyjSzczeliny(data, tri, rings);
    const fa = przetloczenia(p, w), front = (x, y) => zt + w.dz(Math.hypot(x, y)) + fa.h(x, y);
    for (const c of accepted) if (p[c.pre + '_ramka'] > 0) obwodka(me, c.pts, p[c.pre + '_ramka'], Math.max(0.2, p[c.pre + '_ramka_wys']), front, Math.min(1.5, (zt - zb) / 2));
    if (w.C !== 0 || fa.kier.length) {   // wygieta tarcza: siatka pocieta na male pola, kazdy punkt na swojej wysokosci
      const S = { p: [], t: tri.slice() }; for (let i = 0; i < data.length; i += 2) S.p.push([data[i], data[i + 1]]);
      wyrownajSiatke(S);
      if (w.C !== 0) for (let i = 0; i < 60; ++i) tnijPromieniem(S, 2 * PI * i / 60);
      if (fa.kier.length) { fa.tnij(S); wyrownajSiatke(S, fa.stala); }
      if (w.C !== 0) { const n = Math.max(5, Math.min(40, Math.round((rout - rin) / 8))); tnijOkregami(S, Array.from({ length: n - 1 }, (_, i) => rin + (rout - rin) * (i + 1) / n)); wyrownajSiatke(S, fa.stala); }
      // punkty bez zgrzewania: po cieciu dwa rozne moga lezec blizej niz 0,001 mm
      const pkt = (x, y, z) => m.p.push([x, y, z]) - 1, g = S.p.map((q) => { const z = front(q[0], q[1]); return [pkt(q[0], q[1], z), pkt(q[0], q[1], z - (zt - zb))]; }), brzeg = new Map(), N = S.p.length;
      for (let i = 0; i < S.t.length; i += 3) {
        const T = [S.t[i], S.t[i + 1], S.t[i + 2]];
        m.tri(g[T[0]][0], g[T[1]][0], g[T[2]][0]); m.tri(g[T[0]][1], g[T[2]][1], g[T[1]][1]);
        for (let k = 0; k < 3; ++k) { const a = T[k], b = T[(k + 1) % 3]; if (!brzeg.delete(b * N + a)) brzeg.set(a * N + b, [a, b]); }
      }
      for (const [a, b] of brzeg.values()) m.quad(g[a][0], g[a][1], g[b][1], g[b][0]);
      return info;
    }
    const nvert = data.length / 2;
    const top = new Array(nvert), bot = new Array(nvert);
    for (let i = 0; i < nvert; ++i) { top[i] = m.v(data[2 * i], data[2 * i + 1], zt); bot[i] = m.v(data[2 * i], data[2 * i + 1], zb); }
    for (let i = 0; i < tri.length; i += 3) {
      m.tri(top[tri[i]], top[tri[i + 1]], top[tri[i + 2]]);
      m.tri(bot[tri[i]], bot[tri[i + 2]], bot[tri[i + 1]]);
    }
    for (const [s0, e0] of rings)
      for (let i = s0; i < e0; ++i) { const j = i + 1 < e0 ? i + 1 : s0; m.quad(top[i], top[j], bot[j], bot[i]); }
    return info;
  }

  // ---- centerlock: kolnierz ze stozkowym siedzeniem, nakretka ze zlobkami, otwor, koniec wrzeciona z gwintem i pierscien zabezpieczajacy ----
  function centerlock(m, p, z0, top, Rn, e, ozd) {
    const n = Math.max(3, Math.min(36, e.dk6_ile | 0)), N = n * Math.max(12, Math.ceil(144 / n)), H = top - z0;
    const gl = Math.min(e.dk6_gleb, Rn * 0.2), pol = Math.max(0.06, Math.min(0.4, e.dk6_szer / (2 * PI * Rn / n) / 2));
    const zlobki = (s) => (a) => { let x = a * n / (2 * PI); x -= Math.floor(x); const u = (x - 0.5) / pol; return Rn * s - (Math.abs(u) < 1 ? gl * Math.sqrt(1 - u * u) : 0); };
    const ring = (f, z) => { const q = []; for (let i = 0; i < N; ++i) { const a = 2 * PI * i / N, r = typeof f === 'function' ? f(a) : f; q.push(m.v(r * Math.cos(a), r * Math.sin(a), z)); } return q; };
    let prev = ring(Rn * 1.16, z0); wachlarz(m, prev);
    const dalej = (f, z) => { const q = ring(f, z); sciana(m, prev, q); prev = q; };
    const faza = Math.max(0.6, Math.min(p.dekielek_faza, H * 0.2, Rn * 0.08));
    dalej(Rn * 1.16, z0 + H * 0.14); dalej(Rn * 1.05, z0 + H * 0.24); dalej(Rn * 0.95, z0 + H * 0.24); dalej(Rn * 0.95, z0 + H * 0.3);
    dalej(zlobki(0.96), z0 + H * 0.34); dalej(zlobki(1), z0 + H * 0.34 + faza * 0.5); dalej(zlobki(1), top - faza); dalej(zlobki(0.93), top);
    const rf = Math.max(Rn * 0.3, Rn - gl - faza), ri = Math.max(Rn * 0.25, Math.min(p.dekielek_logo > 0 ? p.dekielek_logo / 2 : Rn * 0.55, rf - 2)), rs = ri * 0.68;
    const dno = z0 + H * 0.3, czub = Math.max(dno + 1, top - H * 0.16), c = Math.min(1.5, (rf - ri) * 0.5, H * 0.1);
    const wyp = Math.max(p.dekielek_wypuk, -H * 0.12), zt = top + wyp;   // wyoblone czolo miedzy zlobkami a otworem
    for (let j = 0; j <= 5; ++j) { const u = j / 5; dalej((1 - u) * rf + u * (ri + c), top + wyp * u * (2 - u)); }
    dalej(ri, zt - c); dalej(ri, dno); dalej(rs, dno);
    const skok = (czub - dno) / 6;
    for (let i = 1; i <= 4; ++i) { const z = dno + skok * i; dalej(rs, z); dalej(rs * 0.92, z + skok * 0.3); dalej(rs, z + skok * 0.6); }
    dalej(rs, czub - 0.8); dalej(rs - 0.8, czub); dalej(rs * 0.35, czub); dalej(rs * 0.25, czub - Math.min(3, H * 0.15));
    const s = m.v(0, 0, czub - Math.min(3, H * 0.15));
    for (let i = 0; i < N; ++i) m.tri(s, prev[i], prev[(i + 1) % N]);
    if (ozd) {   // drut zabezpieczajacy w otworze, z przerwa i dwoma uchami
      const rz = Math.max(0.5, Math.min(e.dk6_pin / 2, (ri - rs) * 0.3)), R = ri - rz * 0.6, z = Math.max(dno + rz, zt - c - rz * 1.6), kat = PI / 2 + p.dk6_pin_kat * PI / 180, K = 72, przerwa = 0.28;
      const tor = [[R - rz * 3.2, kat + przerwa * 1.4]];
      for (let i = 0; i <= K; ++i) tor.push([R, kat + przerwa + (2 * PI - 2 * przerwa) * i / K]);
      tor.push([R - rz * 3.2, kat - przerwa * 1.4]);
      const rury = tor.map((q) => [[-rz, -rz], [rz, -rz], [rz, rz], [-rz, rz]].map(([dr, dz]) => m.v((q[0] + dr) * Math.cos(q[1]), (q[0] + dr) * Math.sin(q[1]), z + dz)));
      for (let i = 0; i + 1 < rury.length; ++i) sciana(m, rury[i], rury[i + 1]);
      wachlarz(m, rury[0].slice().reverse()); wachlarz(m, rury[rury.length - 1]);
    }
  }
  // Kolki napedowe centerlocka: stozkowe czopy w otworach srub piasty.
  function buildKolki(m, p) {
    const { N, hr, rb, zfront } = wymiaryPiasty(p), zf = zfront(rb), r = hr * 0.95;
    for (let i = 0; i < N; ++i) {
      const od = m.p.length, a = 2 * PI * i / N + p.srub_kat0 * PI / 180;
      bryla(m, [[r, zf - 6], [r, zf + 3], [r * 0.55, zf + 10], [r * 0.2, zf + 11.5]], zf + 11.5, 24, 0);
      for (let j = od; j < m.p.length; ++j) { m.p[j][0] += rb * Math.cos(a); m.p[j][1] += rb * Math.sin(a); }
    }
  }
  // ---- turbofan: tarcza na felge, lopatki z blachy zagiete pod 90 st. (ze stopka), nity albo zgrzewy, sruby mocujace ----
  // Wymiary tarczy; 0 w ustawieniach = auto. otw = promien elementu, ktory przechodzi przez srodek (dekielek), baza = najdalszy punkt felgi pod tarcza.
  function wymiaryTurbo(p, otw, baza, podLopatkami) {
    const RB = p.srednica_cale * 25.4 / 2, g = Math.max(0.3, p.tf_grub), sk = Math.max(2, p.tf_stopka);
    const Rz = Math.max(60, p.tf_sr > 0 ? p.tf_sr / 2 : RB - 2), R = Math.max(60, Rz - Math.max(0, p.tf_l_poza));   // Rz = konce lopatek, R = tarcza
    const r0 = Math.max(10, Math.min(R - 30, p.tf_otwor > 0 ? p.tf_otwor / 2 : otw > 0 ? otw + 3 : 65));
    // lopatki w srodku: tarcza nie moze zejsc nizej niz wysokosc lopatek nad tym, co pod nimi jest
    // stozek ujemny (do srodka): pod lopatkami tarcza lezy o `spad` nizej niz przy brzegu
    const rm = p.tf_misa_sr > 0 ? Math.min(R - 15, p.tf_misa_sr / 2) : 0, H = p.tf_stozek || 0;
    const spad = Math.max(0, -H) * Math.max(0, Math.min(1, (R - Math.max(r0 + 2, rm > r0 * 1.15 + 4 ? rm : 0, p.tf_l_od_sr > 0 ? p.tf_l_od_sr / 2 : R * 0.7)) / (R - r0)));
    const wewn = !!p.tf_wewn, zapas = wewn && p.tf_ile > 0 && podLopatkami > -1e8 ? podLopatkami + Math.max(p.tf_l_wys, p.tf_l_wys2, g + 0.5) + 2 + spad : -1e9;
    // w srodku tarcza nie wychodzi przed rant: gdy brakuje miejsca, lopatki sa krotsze (hmax)
    const rant = wewn ? Math.max(p.szerokosc_j * 25.4 / 2 - g - 2 - Math.max(0, p.tf_stozek), podLopatkami + 7 + spad) : 1e9, zb = Math.min(Math.max(baza + p.tf_z, zapas), rant), hmax = wewn && podLopatkami > -1e8 ? Math.max(g + 0.5, zb - podLopatkami - 2 - spad) : 1e9, stozek = (r) => zb + g + H * Math.max(0, Math.min(1, (R - r) / (R - r0)));
    // misa w srodku: dno z mocowaniem, prawie pionowa sciana i zaokraglone przejscie w plaskie czolo (proporcje z modelu CAD)
    const gl = rm > r0 * 1.15 + 4 ? Math.max(0, Math.min(p.tf_misa_gl, zb - baza - 1)) : 0, c = Math.min(10, gl / 3);
    const misa = [];   // [promien, glebokosc] rosnaco po promieniu
    if (gl > 0.5) { const a = Math.max(r0 + 2, rm * 0.84), b = Math.max(a + 1, rm * 0.91); misa.push([r0, gl], [a, gl], [b, c], [Math.max(b + 0.5, rm * 0.95), c * 0.35], [rm, 0]); }
    const dno = (r) => { if (!misa.length || r >= rm) return 0; for (let i = 1; i < misa.length; ++i) if (r <= misa[i][0]) { const [r1, d1] = misa[i - 1], [r2, d2] = misa[i]; return d1 + (d2 - d1) * Math.max(0, (r - r1) / (r2 - r1)); } return 0; };
    const zf = (r) => stozek(r) - dno(r);
    const zewn = wewn ? Math.min(Rz, RB - p.grubosc - 2) : Rz;   // w srodku lopatki musza zmiescic sie w obreczy
    const r2 = Math.max(r0 + 10, Math.min(p.tf_l_do_sr > 0 ? p.tf_l_do_sr / 2 : zewn - (p.tf_l_poza > 0 ? 0.7 : sk + g + 1), zewn - (p.tf_l_poza > 0 ? 0.6 : sk + g)));
    const r1 = Math.max(r0 + 2, misa.length ? rm : 0, Math.min(p.tf_l_od_sr > 0 ? p.tf_l_od_sr / 2 : R * 0.7, r2 - 8));
    const rs = Math.max(r0 + 8, Math.min(R - 8, p.tf_sruby_sr > 0 ? p.tf_sruby_sr / 2 : (r0 + r1) / 2));
    return { R, r0, r1, r2: Math.max(r2, r1 + 8), rs, g, sk, H, zb, zf, stozek, misa, rm: misa.length ? rm : 0, wewn, hmax };
  }
  function buildTurbo(P, p, otw, baza, podLopatkami) {
    const w = wymiaryTurbo(p, otw, baza, podLopatkami), { R, r0, r1, r2, g, sk, H, zf, wewn } = w, otwory = [], segm = Math.max(48, Math.min(360, p.segmenty | 0));
    // profil: czolo od otworu do brzegu; spod to czolo przesuniete o grubosc (na scianie misy takze w bok, zeby nie zrobila sie cienka)
    const rr = []; if (w.misa.length) for (const q of w.misa) rr.push(q[0]); else rr.push(r0);
    const od = rr[rr.length - 1]; for (let i = 1; i <= 12; ++i) rr.push(od + (R - od) * i / 12);
    const czolo0 = rr.map((r) => [r, zf(r)]), spod = czolo0.map(([r, z], i) => [i && i < w.misa.length ? r + g : r, z - g]);
    const wc = Math.max(0, Math.min(p.tf_wciecie / 2, (R - Math.max(od, r0) - 6))), wa = p.tf_wciecie_kat * PI / 180;
    // wciecie na zawor: polkole w brzegu tarczy; bliżej srodka promienie zostaja, zewnetrzne sa sciskane do nowego brzegu
    const brzeg = (a) => { const d = Math.atan2(Math.sin(a - wa), Math.cos(a - wa)), y = R * Math.sin(d); return Math.cos(d) > 0 && Math.abs(y) < wc ? R * Math.cos(d) - Math.sqrt(wc * wc - y * y) : R; };
    const katy = []; for (let k = 0; k < segm; ++k) katy.push(2 * PI * k / segm);
    if (wc > 0) { const pol = Math.asin(Math.min(1, wc / R)); for (let k = -24; k <= 24; ++k) katy.push(((wa + pol * Math.sin(k / 48 * PI)) % (2 * PI) + 2 * PI) % (2 * PI)); katy.sort((a, b) => a - b); }
    const A = katy.filter((a, i) => !i || a - katy[i - 1] > 1e-4), pr = spod.concat(czolo0.slice().reverse());
    const pierscien = pr.map(([r, z]) => A.map((a) => { const rb = wc > 0 && r > od ? od + (r - od) * (brzeg(a) - od) / (R - od) : r; return P.fan.v(rb * Math.cos(a), rb * Math.sin(a), z); }));
    for (let i = 0; i < pr.length; ++i) for (let k = 0; k < A.length; ++k) { const j = (i + 1) % pr.length, k2 = (k + 1) % A.length; P.fan.quad(pierscien[i][k], pierscien[i][k2], pierscien[j][k2], pierscien[j][k]); }
    // pierscien ze srubami wokol nakretki centralnej
    const po = Math.min(p.tf_pierscien_sr / 2, w.rm > 0 ? w.misa[1][0] : R - 10), pi = Math.max(r0, po - 24);
    if (po - pi > 8) {
      const z = zf((pi + po) / 2), rsr = (pi + po) / 2;
      revolve(P.rivets, [[pi, z - 0.3], [po, z - 0.3], [po, z + 5], [po - 1, z + 6], [pi + 1, z + 6], [pi, z + 5]], segm);
      for (let i = 0; i < 6; ++i) { const a = 2 * PI * (i + 0.25) / 6; imbus(P.rivets, rsr * Math.cos(a), rsr * Math.sin(a), a, Math.min(8, (po - pi) * 0.4), 1, Math.min(6, (po - pi) * 0.35), z + 5.6, z + 10, z + 7.5, 24); }
    }
    const nach = H / (R - r0);   // spadek stozka: normalna tarczy odchyla sie na zewnatrz
    const n = Math.max(0, Math.min(60, p.tf_ile | 0)), K = 16, kat = p.tf_l_kat * PI / 180, luk = p.tf_l_luk * PI / 180, F = g + sk;
    const rn = Math.max(0.6, Math.min(p.tf_nit_sr / 2, sk / 2 - 0.3)), nity = Math.max(1, Math.min(6, p.tf_nity | 0)), mocow = p.tf_mocow | 0;
    const wysokosc = (s) => {
      const h = p.tf_l_wys + (p.tf_l_wys2 - p.tf_l_wys) * s, k = p.tf_l_ksztalt | 0;
      const s1 = 1 - Math.min(0.5, 20 / Math.max(1, r2 - r1));   // ksztalt 3: pelna wysokosc i sciety koniec
      return Math.min(w.hmax, Math.max(g + 0.5, k === 3 ? (s <= s1 ? p.tf_l_wys : p.tf_l_wys + (p.tf_l_wys2 - p.tf_l_wys) * (s - s1) / (1 - s1)) : k === 1 ? h * Math.min(1, 0.3 + 0.75 * Math.sin(PI * (0.08 + 0.84 * s))) : k === 2 ? h * (0.2 + 0.8 * Math.pow(s, 0.7)) : h));
    };
    for (let i = 0; i < n; ++i) {
      const a0 = 2 * PI * i / n;
      const tor = (s) => { const r = r1 + (r2 - r1) * s, a = a0 + kat * s + luk * Math.sin(PI * s); return [r * Math.cos(a), r * Math.sin(a)]; };
      const punkt = (s, u) => { const q = tor(s), a = tor(s - 0.001), b = tor(s + 0.001), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [q[0] - dy / l * u, q[1] + dx / l * u]; };
      // v liczone od powierzchni, na ktorej lezy stopka: czolo tarczy albo (wewn) jej spod, wtedy w przeciwna strone
      const naTarczy = (q, v) => { const r = Math.hypot(q[0], q[1]) || 1, d = Math.hypot(nach, 1), s = wewn ? -1 : 1, poza = s * v * nach / d / r; return [q[0] * (1 + poza), q[1] * (1 + poza), w.stozek(r) - (wewn ? g : 0) + s * v / d]; };
      const pierscienie = [];
      for (let j = 0; j <= K; ++j) {
        const s = j / K, h = wysokosc(s);
        pierscienie.push([[0, -0.1], [F, -0.1], [F, g], [g, g], [g, h], [0, h]].map(([u, v]) => { const q = naTarczy(punkt(s, u), v); return P.vanes.v(q[0], q[1], q[2]); }));
      }
      for (let j = 0; j < K; ++j) sciana(P.vanes, pierscienie[j], pierscienie[j + 1]);
      wachlarz(P.vanes, pierscienie[0].slice().reverse()); wachlarz(P.vanes, pierscienie[K]);
      if (mocow === 2) continue;
      for (let k = 0; k < nity; ++k) {
        const q = punkt((k + 0.5) / nity, g + sk / 2), czolo = zf(Math.hypot(q[0], q[1]));
        // leb: profil wokol z = 0, potem na stopke (s = kierunek od powierzchni); nit na wylot ma tez plaski leb po drugiej stronie tarczy
        const leb = (z0, s, wys) => {
          const od = P.rivets.p.length;
          if (mocow === 1) bryla(P.rivets, [[rn * 1.2, -0.3], [rn * 1.1, 0.15], [rn * 0.7, 0.3]], 0.15, 16, 0);
          else bryla(P.rivets, [[rn, -0.3], [rn, rn * 0.3], [rn * 0.75, rn * 0.62], [rn * 0.35, rn * 0.78]], rn * 0.82, 16, 0);
          for (let j = od; j < P.rivets.p.length; ++j) { const v = P.rivets.p[j]; v[0] += q[0]; v[1] += q[1]; v[2] = z0 + s * wys * v[2]; }
        };
        if (wewn) { leb(czolo - 2 * g, -1, 1); if (mocow === 0) leb(czolo, 1, 0.5); } else leb(czolo + g, 1, 1);
        if (mocow === 0) otwory.push([q[0], q[1], rn + 0.2]);
      }
    }
    const ile = Math.max(0, Math.min(40, p.tf_sruby | 0));
    for (let i = 0; i < ile; ++i) {
      const a = 2 * PI * (i + 0.5) / ile, z = zf(w.rs);
      imbus(P.rivets, w.rs * Math.cos(a), w.rs * Math.sin(a), a, 6, 1, 5, z - 0.6, z + 3, z + 0.8, 24);
    }
    P.turbo = { R, r0, r1, r2, rs: w.rs, rm: w.rm, otwory, wciecie: wc > 0 ? [R * Math.cos(wa), R * Math.sin(wa), wc] : null };
  }

  // GLOWNA FUNKCJA: ustawienia -> gotowa felga. Kolejno beben, piasta, ramiona, pierscien, tarcza, sruby; na koncu kontrola siatek i ustawienie osi.
  function build(p0) {
    let p = p0.typ === 1 ? rcMap(p0) : p0.typ === 2 ? hexMap(p0) : p0;
    const P = { barrel: new Mesh(true), hub: new Mesh(true), bars: new Mesh(false), ring: new Mesh(true), disc: new Mesh(true), extra: new Mesh(false), bolts: new Mesh(false), fan: new Mesh(false), vanes: new Mesh(false), rivets: new Mesh(false), RF: 0, sruby: 0, srubyBead: 0, cuts: { placed: 0, poza: 0, zachodza: 0, aktywna: false } };
    const RB = p.srednica_cale * 25.4 / 2;
    const hw = p.szerokosc_j * 25.4 / 2;
    // Gleboki rant: caly srodek (piasta, ramiona, tarcza) cofniety w glab obreczy. Polozenie kola na aucie liczy sie dalej z ET.
    if (!p._rc && p.srodek_wsun > 0) p = Object.assign({}, p, { et: Math.fround(Math.min(p.et, Math.max(p.et - p.srodek_wsun, 2 - hw))) });
    const GR = p.grubosc;
    const WELL = RB - p.studnia_gleb;
    const f = p.rant_wys / 17.3;
    const rb_end = RB + (hw - 80) * Math.tan(5 * PI / 180);
    let H;
    if (p._rc || p._hex) {  // profil obreczy RC pod opone (1/10 on-road): siedzisko stopki (srednica nominalna), studnia centralna, kolnierz
      const k = p._hex || 1;                                                             // wymiary w mm modelu RC razy skala budowania
      const lip = Math.max(0.3 * k, p.rant_wys), fl = Math.min(0.8 * k, hw * 0.1);          // wysokosc i grubosc kolnierza
      const seat = Math.min(Math.max(1, p.rc_siedz || 5) * k, hw * 0.45);               // szerokosc siedziska stopki
      const ramp = Math.min(Math.max(0.8 * k, p.studnia_gleb * 2.7), Math.max(0.8 * k, hw - seat - k)); // zbieg ~20 st. do studni
      const zs = hw - fl - seat;                                                     // poczatek siedziska od srodka
      H = [[0, WELL], [Math.max(0.1 * k, zs - ramp), WELL], [zs, RB], [hw - fl, RB], [hw - fl + 0.25 * k, RB + lip], [hw, RB + lip]];
    } else H = [[0, WELL], [40, WELL], [50, WELL + 1.5], [58, WELL + 8.5], [64, RB - 3.2], [67, RB - 0.7],
      [69.5, RB + 0.8], [74, RB + 0.8], [77.5, RB + 0.1], [80, RB], [hw, rb_end],
      [hw + 0.4, rb_end + 0.91 * f], [hw + 1.4, rb_end + 4.81 * f], [hw + 3.0, rb_end + 9.01 * f],
      [hw + 4.8, rb_end + 12.61 * f], [hw + 6.4, rb_end + 14.81 * f], [hw + 7.4, rb_end + 15.41 * f]];
    P.RF = H[H.length - 1][1];
    const segm = Math.max(24, p.segmenty | 0);

    // beben
    const full = [];
    for (let i = H.length - 1; i >= 1; --i) full.push([H[i][1], -H[i][0]]);
    for (const h of H) full.push([h[1], h[0]]);
    const inner = offsetLoop(full, GR);
    const unit2 = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1]; let l = Math.hypot(dx, dz); if (l < 1e-12) l = 1; return [dx / l, dz / l]; };
    const te = unit2(full[full.length - 2], full[full.length - 1]);
    const ts = unit2(full[1], full[0]);
    const poly = full.slice();
    for (const q of capArc(full[full.length - 1], inner[inner.length - 1], te)) poly.push(q);
    for (let i = inner.length - 1; i >= 0; --i) poly.push(inner[i]);
    for (const q of capArc(inner[0], full[0], ts)) poly.push(q);
    revolve(P.barrel, poly, segm);

    // piasta
    if (p._rc) buildRcHub(P.hub, p0); else if (p._hex) buildHexHub(P.hub, p); else buildHub(P.hub, p);
    if (!p._rc && p.nakretki > 0) buildNakretki(P.bolts, p);
    if (!p._rc && p.srub_kat0 !== 0) { obroc(P.hub, p.srub_kat0 * PI / 180); obroc(P.bolts, p.srub_kat0 * PI / 180); }

    // prety
    const ET = p.et;
    const R0 = p.pret_r0;
    const nowe = noweRamiona(p), Z0 = ET + p.pret_gleb / 2 + p.pret_z, g = nowe ? geoRamion(p, Z0, hw) : null, wt = wymiaryTarczy(p, H, GR, hw), Z1 = !p.prety && p.tarcza && wt.C !== 0 ? (wt.zt + wt.zb) / 2 + wt.C : nowe ? g.Z1 : Z0 + 1;
    const za = Math.max(Z1 - p.pierscien_szer / 2, -hw), zb = Math.min(Z1 + p.pierscien_szer / 2, hw), jestPierscien = p.pierscien && zb - za > 2;
    let R1 = p.pierscien ? rOut(H, Z1) - GR - p.pierscien_grub * 0.5 : rOut(H, Z1) - GR * 0.6;
    R1 = p.pret_d1 > 0 ? Math.max(p.pret_d1 / 2, R0 + 2) : Math.max(R1, R0 + (p._rc ? 4 : 20));
    const skret = p.skret * PI / 180;
    const N = Math.max(2, p.n_pretow | 0);
    const np = Math.max(2, p.np | 0);
    const caly = nowe ? przekroj(p, g.w0, g.hMin, g.y ? 0 : p.pret_rowek) : { q: profil(Math.max(3, p.pret_boki | 0), p.pret_szer, p.pret_gleb, p.pret_obrot * PI / 180), front: 0, czapka: null };
    const polowa = nowe && g.y ? przekroj(p, g.wa, g.hMin, p.pret_rowek) : null;   // ramie pary Y; rowek maja tylko one, pien jest gladki
    if (nowe) {
      g.R0 = R0; g.R1 = R1;
      if (g.y) { g.lat1 = R1 * ((p.wzor === 4 ? PI / N : 0) + p.pret_rozstaw * PI / 360); rozwidlenie(g); }
      // Koniec ramienia siega do srodka sciany obreczy albo pierscienia na kazdej wysokosci z, takze gdy obrecz sie tam rozszerza.
      if (!(p.pret_d1 > 0)) g.koniec = (q, S, l) => {
        const t = l / (R1 - R0), r = Math.hypot(q[0], q[1]), zk = Z1 + (q[2] - S[2]) * g.h1 / g.h(t);   // na tej wysokosci punkt dojdzie do sciany
        const cel = rOut(H, zk) - (jestPierscien && zk > za && zk < zb ? GR + p.pierscien_grub * 0.5 : GR * 0.6);
        const k = 1 + t * t * (cel * Math.hypot(S[0], S[1]) / (R1 * Math.max(1e-6, r)) - 1);
        return [q[0] * k, q[1] * k, q[2]];
      };
    }
    const cinf = { placed: 0, poza: 0, zachodza: 0 };
    const naRam = zbierzWyciecia(p, 'ramiona', 0, 0, nowe ? g : { R0, R1, skret }, cinf);
    const zTorem = (T, s) => { if (!naRam.length || !wytnijRamie(P.bars, T, s.q, naRam)) sweep(P.bars, T, s.q, s.czapka); };
    const ramie = (a0, zn, lat) => zTorem(nowe ? torNowy(g, a0, zn, 0, 0, 1, np, caly.front, lat) : torProsty(sciezka(a0, zn, R0, R1, Z0, Z1, skret, p.pret_wypuk, np)), caly);
    for (let i = 0; i < N && p.prety; ++i) for (const [dg, lat] of grupaRamion(p, R1)) {
      const a0 = 2 * PI * i / N + dg;
      if (p.wzor > 2) {   // Y: pien, a z niego dwa ramiona; pien konczy sie troche dalej, wiec ich poczatek jest w nim schowany
        const te = Math.min(0.97, g.tp + 0.03);
        if (g.tp > 0) zTorem(torNowy(g, a0, 1, 0, 0, te, Math.max(2, Math.round(np * te)), caly.front, lat), caly);
        for (const s of [-1, 1]) zTorem(torNowy(g, a0, 1, s, g.tp, 1, Math.max(3, Math.round(np * (1 - g.tp))), polowa.front, lat), polowa);
      } else if (p.wzor === 0) { ramie(a0, 1, lat); ramie(a0, -1, lat); }
      else if (p.wzor === 2) for (const off of [-0.5, 0.5]) ramie(a0 + off * p.pret_rozstaw * PI / 180, 1, lat);
      else ramie(a0, 1, lat);
    }

    // pierscien
    if (p.pierscien) {
      if (zb - za > 2) {
        const n = Math.max(6, Math.floor((zb - za) / 2 + 1e-4));
        const ze = [], we = [];
        for (let i = 0; i <= n; ++i) {
          const z = za + (zb - za) * i / n;
          ze.push([rOut(H, z) - GR * 0.5, z]);
          we.push([rOut(H, z) - GR - p.pierscien_grub, z]);
        }
        const loop = ze.slice();
        for (let i = we.length - 1; i >= 0; --i) loop.push(we[i]);
        revolve(P.ring, loop, segm);
        if ((p.sruby_typ | 0) > 0) P.sruby = buildBolts(P.bolts, p, H, GR, za, zb, hw);
      }
    }

    // rant schodkowy, dekielek, beadlock (tylko felga samochodowa)
    if (!p._rc) {
      const front = jestPierscien ? zb : p.prety ? Z1 + (nowe ? g.h1 : p.pret_gleb) / 2 : ET + p.tarcza_z + p.tarcza_grub / 2 + wt.C;
      if (p.stopnie > 0) buildRant(P.extra, p, H, GR, front - 1, hw, segm);
      if (p.dekielek > 0) P.dk = buildDekielek(P.extra, p, segm);
      if (p.dekielek === 6 && p.dk6_kolki) buildKolki(P.bolts, p);
      if (p.beadlock) P.srubyBead = buildBeadlock(P.extra, P.bolts, p, H, GR, p._hex ? hw - 7.4 : hw, P.RF, segm);   // rant auta wystaje 7,4 mm za hw, rant RC konczy sie na hw
    }

    // zeberka na tarczy albo na wysokosci ramion
    if (!p._rc && p.zeb_liczba > 0) buildZeberka(P.extra, p, H, GR, p.tarcza ? 0 : skret, np, R0, R1, (r) => {
      if (p.tarcza) return wt.zt + wt.dz(r);
      const t = Math.max(0, Math.min(1, (r - R0) / (R1 - R0))), s = Z0 + p.pret_gleb / 2 + t + p.pret_wypuk * Math.sin(PI * t); return nowe ? s + g.C * g.wyg(t) : s;
    });
    // tarcza z wycieciami
    if (p.tarcza) P.cuts = buildDisc(P.disc, p, H, GR, hw, P.extra);
    if (naRam.length || cinf.zachodza) {
      for (const c of naRam) if (c.uzyte) ++P.cuts.placed; else ++P.cuts.poza;
      P.cuts.zachodza += cinf.zachodza; P.cuts.aktywna = true;
    }

    if (!p._rc && !p._hex && p.turbo) {
      const { R, r1, r2, sk, g } = wymiaryTurbo(p, 0, 0, -1e9);
      let baza = -1e9, otw = 0;
      for (const mm of [P.hub, P.bars, P.ring, P.disc]) for (const q of mm.p) if (q[2] > baza && Math.hypot(q[0], q[1]) <= R) baza = q[2];
      if (P.dk) for (let i = P.dk.od; i < P.dk.koniec; ++i) { const q = P.extra.p[P.extra.f[i]]; otw = Math.max(otw, Math.hypot(q[0], q[1])); }
      if (p.tf_stozek < 0) {   // wklesla tarcza: odstep liczony osobno na kazdym promieniu; to, co w otworze, przechodzi na wylot
        const { r0 } = wymiaryTurbo(p, otw, 0, -1e9);
        const pod = [];   // [wysokosc, udzial glebokosci stozka na tym promieniu]
        for (const mm of [P.hub, P.bars, P.ring, P.disc]) for (const q of mm.p) { const r = Math.hypot(q[0], q[1]); if (r >= r0 - 1 && r <= R) pod.push([q[2], Math.min(1, (R - r) / (R - r0))]); }
        // w srodku felgi brzeg tarczy nie wyjdzie przed rant, wiec glebokosc jest ograniczona do tego, co sie zmiesci
        let d = -p.tf_stozek;
        if (p.tf_wewn) for (const [z, u] of pod) if (u > 0.01) d = Math.min(d, Math.max(0, (hw - Math.max(0.3, p.tf_grub) - 2 - Math.max(0, p.tf_z) - z) / u));
        p = Object.assign({}, p, { tf_stozek: -d });
        baza = -1e9;
        for (const [z, u] of pod) baza = Math.max(baza, z + d * u);
      }
      // najwyzszy punkt w pasie lopatek (po trojkatach, bo duze pola moga nie miec tam wierzcholka)
      let pas = -1e9;
      for (const mm of [P.hub, P.bars, P.ring, P.disc, P.bolts]) for (let i = 0; i < mm.f.length; i += 3) {
        const t = [mm.p[mm.f[i]], mm.p[mm.f[i + 1]], mm.p[mm.f[i + 2]]], r = t.map((q) => Math.hypot(q[0], q[1]));
        if (Math.max(...r) >= r1 - 5 && Math.min(...r) <= r2 + sk + g) pas = Math.max(pas, t[0][2], t[1][2], t[2][2]);
      }
      buildTurbo(P, p, otw, baza, pas);
    }
    // orientacja + transformacja (os kola = Y, srodek na wysokosci RF) jak w Blenderze
    P.rBarrel = orient(P.barrel); P.rHub = orient(P.hub); P.rBars = orient(P.bars); P.rRing = orient(P.ring); P.rDisc = orient(P.disc); P.rExtra = orient(P.extra); P.rBolts = orient(P.bolts);
    P.rFan = orient(P.fan); P.rVanes = orient(P.vanes); P.rRivets = orient(P.rivets);
    for (const mm of [P.barrel, P.hub, P.bars, P.ring, P.disc, P.extra, P.bolts, P.fan, P.vanes, P.rivets])
      for (const q of mm.p) { const x = q[0], y = q[1], z = q[2]; q[0] = x; q[1] = -z; q[2] = y + P.RF; }
    if (p._hex) {   // z powrotem do prawdziwych milimetrow modelu RC
      const s = 1 / p._hex; P.RF *= s;
      for (const mm of [P.barrel, P.hub, P.bars, P.ring, P.disc, P.extra, P.bolts, P.fan, P.vanes, P.rivets]) for (const q of mm.p) { q[0] *= s; q[1] *= s; q[2] *= s; }
    }
    return P;
  }

  const PART_NAMES = [['barrel', 'Rim_Barrel'], ['hub', 'Hub'], ['bars', 'Spokes'], ['ring', 'Ring'], ['disc', 'Disc'], ['extra', 'Details'], ['bolts', 'Bolts'], ['fan', 'Fan_Disc'], ['vanes', 'Fan_Blades'], ['rivets', 'Fan_Rivets']];

  // Podsumowanie siatki: trojkaty, otwarte krawedzie, zle krawedzie (dwie ostatnie liczby musza byc 0).
  function stats(P) {
    let tris = 0, open = 0, nm = 0;
    for (const [k] of PART_NAMES) {
      tris += P[k].f.length / 3;
    }
    for (const r of [P.rBarrel, P.rHub, P.rBars, P.rRing, P.rDisc, P.rExtra, P.rBolts, P.rFan, P.rVanes, P.rRivets]) { open += r.openEdges; nm += r.nonManifold; }
    return { tris, open, nonManifold: nm };
  }

  // Dopasowuje gotowy wzor o do obreczy auta c: okna i ramiona rosna z promieniem miejsca miedzy piasta a obrecza, glebokosci z szerokoscia obreczy.
  // Wymiary zaokraglone do 0,5 mm, piasta zostaje bez zmian. Dotyczy wzorow z polem skaluj. To samo w wheelgen.h.
  function dopasuj(o, c) {
    const p = Object.assign({}, o), z = (x) => Math.floor(x * 2 + 0.5) / 2, Rh = 80, sc = (q) => q.srednica_cale * 12.7 - q.studnia_gleb - q.grubosc, k = Math.max(0.3, Math.min(3, (sc(c) - Rh) / (sc(o) - Rh))), kz = Math.max(0.3, Math.min(2, c.szerokosc_j / o.szerokosc_j)), kr = sc(c) / sc(o);
    for (const w of ['wa_', 'wb_']) {
      const r = o[w + 'r'], n = Rh + (r - Rh) * k, ks = n / r, wzdluz = o[w + 'ksztalt'] > 8 ? 'b' : 'a', wpoprzek = o[w + 'ksztalt'] > 8 ? 'a' : 'b';   // wymiar wzdluz promienia i w poprzek
      p[w + 'r'] = z(n); p[w + wzdluz] = z(o[w + wzdluz] * k); p[w + wpoprzek] = z(o[w + wpoprzek] * ks); p[w + 'zaokr'] = z(o[w + 'zaokr'] * Math.min(k, ks)); p[w + 'odstep'] = z(o[w + 'odstep'] * k);
    }
    for (const x of ['pret_szer2', 'faldy_szer2', 'pierscien_grub']) p[x] = z(o[x] * kr);
    for (const x of ['srodek_wsun', 'pret_concave', 'tarcza_concave', 'pierscien_szer']) p[x] = z(o[x] * kz);
    return p;
  }

  // Gotowe wzory. Kolejnosc musi byc taka sama jak PRESETY w params.js i presety() w wheelgen.h.
  function presety() {
    const mk = (nazwa, fn, skaluj) => { const p = defaults(); fn(p); return { nazwa, p, skaluj: !!skaluj }; };
    return [
      mk('Diamenty lata 90', (p) => { p.wzor = 0; p.n_pretow = 18; p.skret = 40; p.pret_szer = 14; p.pret_gleb = 20; p.pret_boki = 4; p.piasta_wkles = 4; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 52; }),
      mk('Gruba siatka', (p) => { p.wzor = 0; p.n_pretow = 12; p.skret = 67; p.pret_szer = 28; p.pret_gleb = 20; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 112; p.grad_s1 = 103; p.pierscien_szer = 52; }),
      mk('Siatka z okraglych pretow', (p) => { p.wzor = 0; p.n_pretow = 14; p.skret = 50; p.pret_szer = 10; p.pret_gleb = 10; p.pret_boki = 24; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 20; p.grad_g0 = 160; p.grad_g1 = 120; p.grad_s0 = 150; p.grad_s1 = 115; p.pierscien_szer = 44; }),
      mk('5 szprych', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 40; p.pret_gleb = 24; p.piasta_wkles = 8; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 56; }),
      mk('10 szprych cienkich', (p) => { p.wzor = 1; p.n_pretow = 10; p.skret = 8; p.pret_szer = 16; p.pret_gleb = 18; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 17; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; p.pierscien_szer = 50; }),
      mk('Podwojne szprychy 5x2', (p) => { p.wzor = 2; p.n_pretow = 5; p.skret = 10; p.pret_szer = 20; p.pret_gleb = 20; p.pret_rozstaw = 16; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 115; p.grad_s1 = 103; p.pierscien_szer = 52; }),
      mk('Turbina', (p) => { p.wzor = 1; p.n_pretow = 9; p.skret = 60; p.pret_szer = 26; p.pret_gleb = 14; p.piasta_wkles = 10; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 18; p.grad_g0 = 180; p.grad_g1 = 130; p.grad_s0 = 112; p.grad_s1 = 103; p.pierscien_szer = 48; }),
      mk('Concave 6 szprych', (p) => { p.wzor = 1; p.n_pretow = 6; p.skret = 0; p.pret_szer = 30; p.pret_gleb = 26; p.piasta_wkles = 20; p.piasta_grub = 46; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 56; }),
      mk('Tarcza: 10 okrągłych otworów', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 50; p.wa_liczba = 10; p.wa_r = 150; p.piasta_wkles = 8; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: dwa rzędy otworów', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_a = 34; p.wa_liczba = 10; p.wa_r = 118; p.wb_on = true; p.wb_a = 34; p.wb_liczba = 20; p.wb_r = 182; p.wb_kat0 = 0; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: gwiazdy', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 7; p.wa_boki = 5; p.wa_a = 60; p.wa_b = 26; p.wa_liczba = 7; p.wa_r = 150; p.wa_obrot = 0; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: szczeliny łukowe', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 9; p.wa_a = 50; p.wa_b = 14; p.wa_liczba = 12; p.wa_r = 125; p.wb_on = true; p.wb_ksztalt = 9; p.wb_a = 50; p.wb_b = 14; p.wb_liczba = 16; p.wb_r = 175; p.wb_kat0 = 11.25; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: łzy między szprychami', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 30; p.pret_gleb = 26; p.piasta_wkles = 8; p.tarcza = true; p.tarcza_grub = 8; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 84; p.wa_b = 56; p.wa_wiaz = 2; p.wa_r = 150; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 12; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.tarcza_z = 10; p.pierscien_szer = 60; }),
      mk('Tarcza: siatka otworów', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 16; p.wa_szyk = 1; p.wa_liczba = 9; p.wa_rzedy = 9; p.wa_odstep = 26; p.wa_odstep2 = 26; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: spirala', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 26; p.wa_b = 14; p.wa_zaokr = 6; p.wa_szyk = 2; p.wa_liczba = 14; p.wa_rzedy = 2; p.wa_r = 110; p.wa_odstep = 66; p.wa_obrot = 30; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('RC 52 mm: pełna tarcza, hex 12', (p) => { Object.assign(p, rcPatch()); }),
      mk('RC 52 mm: 5 okrągłych otworów', (p) => { Object.assign(p, rcPatch()); p.wa_on = true; }),
      mk('RC 52 mm: 2 rzędy otworów', (p) => { Object.assign(p, rcPatch()); p.wa_on = true; p.wb_on = true; p.wa_a = 3.6; p.wa_liczba = 6; p.wa_r = 14.5; p.wb_a = 3.6; p.wb_b = 3.6; p.wb_liczba = 12; p.wb_r = 19.5; p.wb_kat0 = 15; }),
      mk('RC 52 mm: 5 szprych (drift)', (p) => { Object.assign(p, rcPatch()); p.tarcza = false; p.prety = true; p.pret_szer = 5; p.pret_gleb = 3; }),
      mk('RC 52 mm: 7 szprych cienkich', (p) => { Object.assign(p, rcPatch()); p.tarcza = false; p.prety = true; p.n_pretow = 7; p.pret_szer = 2.6; p.pret_gleb = 3; p.skret = 10; }),
      mk('RC 52 mm: turbina', (p) => { Object.assign(p, rcPatch()); p.tarcza = false; p.prety = true; p.n_pretow = 9; p.pret_szer = 4; p.pret_gleb = 2.4; p.skret = 60; p.pret_z = -1.2; }),
      mk('RC 52 mm: łzy między szprychami', (p) => { Object.assign(p, rcPatch()); p.prety = true; p.n_pretow = 5; p.pret_szer = 3; p.pret_gleb = 3; p.pret_z = 0; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 7; p.wa_b = 5; p.wa_wiaz = 2; p.wa_r = 16.5; }),
      mk('RC 52 mm: gwiazdy', (p) => { Object.assign(p, rcPatch()); p.wa_on = true; p.wa_ksztalt = 7; p.wa_boki = 5; p.wa_a = 7; p.wa_b = 3; p.wa_liczba = 5; p.wa_r = 17; }),
      mk('Dwuczęściowa: 5 szprych, 30 śrub', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 40; p.pret_gleb = 24; p.piasta_wkles = 8; p.sruby_typ = 1; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 56; }),
      mk('Trzyczęściowa: siatka, 40 śrub', (p) => { p.wzor = 0; p.n_pretow = 14; p.skret = 45; p.pret_szer = 12; p.pret_gleb = 18; p.piasta_wkles = 6; p.sruby_typ = 2; p.sruby_liczba = 40; p.sruby_m = 7; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; p.pierscien_szer = 52; }),
      mk('Nawiercane szprychy', (p) => { p.wzor = 1; p.n_pretow = 6; p.skret = 0; p.pret_szer = 42; p.pret_gleb = 20; p.wa_on = true; p.wa_a = 22; p.wa_wiaz = 1; p.wa_r = 112; p.wa_rzedy = 3; p.wa_odstep = 32; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 125; p.grad_s1 = 104; p.pierscien_szer = 52; }),
      mk('Szprychy ze szczelinami', (p) => { p.wzor = 1; p.n_pretow = 7; p.skret = 12; p.pret_szer = 38; p.pret_gleb = 20; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 80; p.wa_b = 14; p.wa_zaokr = 7; p.wa_wiaz = 1; p.wa_r = 145; p.sruby_typ = 1; p.sruby_liczba = 35; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 125; p.grad_s1 = 104; p.pierscien_szer = 52; }),
      mk('Skręcana krata, 3 części', (p) => { p.wzor = 0; p.n_pretow = 16; p.skret = 34; p.pret_szer = 13; p.pret_szer2 = 10; p.pret_gleb = 22; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_concave = 6; p.piasta_grub = 42; p.pierscien_szer = 44; p.pierscien_grub = 20; p.sruby_typ = 2; p.sruby_liczba = 32; p.sruby_m = 7; p.stopnie = 1; p.stopien_wys = 5; p.dekielek = 2; p.dekielek_wys = 18; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 12; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; }),
      mk('Siatka Y, 2 części', (p) => { p.wzor = 4; p.n_pretow = 10; p.skret = 0; p.pret_szer = 24; p.pret_szer2 = 11; p.pret_podzial = 42; p.pret_rozstaw = 14; p.pret_gleb = 24; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_concave = 10; p.pret_wypuk = 0; p.piasta_grub = 42; p.pierscien_szer = 36; p.pierscien_grub = 17; p.sruby_typ = 1; p.sruby_liczba = 30; p.sruby_m = 7; p.stopnie = 1; p.stopien_wys = 5; p.dekielek = 1; p.dekielek_wys = 8; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 10; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; }),
      mk('Kuta szóstka', (p) => { p.wzor = 1; p.n_pretow = 6; p.skret = 0; p.pret_szer = 46; p.pret_szer2 = 40; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 5; p.pret_concave = 16; p.pret_wypuk = 0; p.piasta_grub = 46; p.piasta_wkles = 8; p.srub_gleb = 20; p.pierscien = false; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 115; p.grad_s0 = 135; p.grad_s1 = 108; }),
      mk('Głęboki rant, 5 ramion', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 58; p.pret_szer2 = 44; p.pret_gleb = 26; p.pret_gleb2 = 20; p.pret_faza = 7; p.pret_wypuk = 5; p.pret_z = 4; p.piasta_grub = 38; p.pierscien_szer = 30; p.pierscien_grub = 25; p.sruby_typ = 1; p.sruby_liczba = 40; p.sruby_m = 7; p.stopnie = 3; p.stopien_wys = 4; p.dekielek = 1; p.dekielek_wys = 8; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 150; p.grad_g1 = 118; p.grad_s0 = 120; p.grad_s1 = 104; }),
      mk('Lekkie pary, 6 x 2', (p) => { p.wzor = 3; p.n_pretow = 6; p.skret = 0; p.pret_podzial = 0; p.pret_szer = 40; p.pret_szer2 = 16; p.pret_rozstaw = 27; p.pret_gleb = 26; p.pret_gleb2 = 18; p.pret_faza = 3; p.pret_concave = 14; p.pret_wypuk = 0; p.piasta_grub = 44; p.piasta_wkles = 8; p.pierscien = false; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 112; p.grad_s1 = 104; }),
      mk('Rajdowa, 12 ramion', (p) => { p.wzor = 1; p.n_pretow = 12; p.skret = 0; p.pret_szer = 18; p.pret_szer2 = 28; p.pret_gleb = 20; p.pret_faza = 3; p.pret_wypuk = 0; p.piasta_grub = 42; p.pierscien_szer = 34; p.pierscien_grub = 12; p.dekielek = 1; p.dekielek_wys = 5; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; }),
      mk('Głęboki concave, 5 ramion Y', (p) => { p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_podzial = 35; p.pret_szer = 44; p.pret_szer2 = 22; p.pret_rozstaw = 42; p.pret_gleb = 30; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_rowek = 45; p.pret_rowek_gl = 5; p.pret_concave = 60; p.pret_wypuk = 0; p.pret_z = 4; p.piasta_grub = 38; p.piasta_wkles = 8; p.srub_gleb = 18; p.pierscien = false; p.dekielek = 1; p.dekielek_wys = 4; p.piasta_stozek = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 135; p.grad_s1 = 108; }),
      mk('20 cienkich ramion', (p) => { p.wzor = 1; p.n_pretow = 20; p.skret = 0; p.pret_szer = 13; p.pret_szer2 = 10; p.pret_gleb = 26; p.pret_gleb2 = 14; p.pret_faza = 3; p.pret_concave = 24; p.pret_wypuk = 0; p.piasta_grub = 44; p.pierscien = false; p.dekielek = 1; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 140; p.grad_s1 = 106; }),
      mk('Turbina, szerokie łopaty', (p) => { p.wzor = 1; p.n_pretow = 10; p.skret = 38; p.pret_szer = 20; p.pret_szer2 = 40; p.pret_gleb = 22; p.pret_gleb2 = 14; p.pret_faza = 3; p.pret_concave = 16; p.pret_wypuk = 0; p.piasta_grub = 42; p.pierscien = false; p.dekielek = 1; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 170; p.grad_g1 = 125; p.grad_s0 = 130; p.grad_s1 = 105; }),
      mk('Muscle, 5 ramion', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 62; p.pret_szer2 = 34; p.pret_gleb = 32; p.pret_gleb2 = 24; p.pret_faza = 9; p.pret_wypuk = 12; p.pret_z = 0; p.piasta_grub = 38; p.pierscien = false; p.stopnie = 1; p.stopien_wys = 12; p.dekielek = 1; p.dekielek_sr = 86; p.dekielek_wys = 16; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 140; p.grad_g1 = 115; p.grad_s0 = 118; p.grad_s1 = 104; }),
      mk('Aero, tarcza ze szczelinami', (p) => { p.prety = false; p.tarcza = true; p.tarcza_grub = 10; p.tarcza_z = 24; p.piasta_grub = 40; p.pierscien_szer = 30; p.pierscien_grub = 12; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 62; p.wa_b = 22; p.wa_liczba = 16; p.wa_r = 165; p.wa_obrot = 35; p.stopnie = 1; p.stopien_wys = 4; p.dekielek = 1; p.dekielek_wys = 5; p.srub_gleb = 18; p.piasta_stozek = 14; }),
      mk('Terenowa z beadlockiem', (p) => { p.wzor = 1; p.n_pretow = 8; p.skret = 0; p.pret_szer = 42; p.pret_szer2 = 36; p.pret_gleb = 28; p.pret_gleb2 = 24; p.pret_faza = 6; p.pret_wypuk = 0; p.piasta_grub = 46; p.pierscien_szer = 26; p.pierscien_grub = 14; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 34; p.wa_b = 14; p.wa_zaokr = 7; p.wa_wiaz = 1; p.wa_r = 172; p.beadlock = true; p.beadlock_szer = 30; p.dekielek = 1; p.dekielek_sr = 84; p.dekielek_wys = 14; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 118; p.grad_s0 = 125; p.grad_s1 = 104; }),
      mk('Szerokie pióra z kolcami', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.prety = false; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.tarcza = true; p.tarcza_grub = 14; p.tarcza_z = 34; p.tarcza_concave = 60; p.concave_ksz = 3; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 140; p.wa_b = 156; p.wa_r = 171; p.wa_zaokr = 24; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 9; p.wa_ramka_wys = 5; p.zeb_liczba = 5; p.zeb_kat0 = 36; p.zeb_od = 74; p.zeb_do = 100; p.zeb_szer = 1; p.zeb_szer2 = 20; p.zeb_wys = 0; p.zeb_wys2 = 12; p.zeb_gleb = 8; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Gwiazda z nerkami', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_r0 = 36; p.pret_szer = 32; p.pret_szer2 = 26; p.pret_gleb = 22; p.pret_z = 32; p.pret_wypuk = 0; p.pret_faza = 8; p.pret_concave = 60; p.concave_ksz = 5; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.srub_kat0 = 36; p.tarcza = true; p.tarcza_grub = 10; p.tarcza_z = 36; p.tarcza_concave = 60; p.wa_on = true; p.wa_ksztalt = 9; p.wa_a = 112; p.wa_b = 68; p.wa_r = 194; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 9; p.wa_ramka_wys = 6; p.zeb_liczba = 5; p.zeb_kat0 = 36; p.zeb_od = 29; p.zeb_do = 52; p.zeb_szer = 18; p.zeb_szer2 = 11; p.zeb_wys = 7; p.zeb_wys2 = 5; p.zeb_gleb = 3; p.nakretki = 2; p.nakretki_wys = 12; p.dekielek = 1; p.dekielek_wys = 16; }, true),
      mk('Pięć okien z przetłoczeniami', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.prety = false; p.pierscien = false; p.srodek_wsun = 70; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 16; p.piasta_stozek = 14; p.srub_kat0 = 36; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 37; p.tarcza_concave = 55; p.concave_ksz = 3; p.faldy = 5; p.faldy_wys = -14; p.faldy_szer = 8; p.faldy_szer2 = 100; p.faldy_kat0 = 0; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 112; p.wa_b = 66; p.wa_r = 190; p.wa_zaokr = 16; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 8; p.wa_ramka_wys = 6; p.nakretki = 1; p.nakretki_wys = 0; p.dekielek = 1; p.dekielek_wys = 12; }, true),
      mk('Ostre widełki, głęboki rant', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_podzial = 28; p.pret_rozstaw = 36; p.pret_szer = 52; p.pret_szer2 = 16; p.pret_gleb = 30; p.pret_gleb2 = 18; p.pret_z = 10; p.pret_wypuk = 0; p.pret_faza = 6; p.pret_concave = 35; p.concave_ksz = 4; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 130; p.grad_g1 = 110; p.grad_s0 = 125; p.grad_s1 = 105; p.pierscien_szer = 26; p.pierscien_grub = 22; p.sruby_typ = 1; p.sruby_liczba = 20; p.sruby_m = 6; p.sruby_grupa = 2; p.sruby_grupa_kat = 9; p.nakretki = 1; p.nakretki_wys = 6; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Klasyczna gwiazda, głęboki rant', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 52; p.pret_szer2 = 42; p.pret_gleb = 22; p.pret_z = 20; p.pret_wypuk = 0; p.pret_faza = 6; p.pret_concave = 50; p.concave_ksz = 5; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 20; p.piasta_stozek = 8; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 22; p.tarcza_concave = 50; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 136; p.wa_b = 118; p.wa_r = 186; p.wa_zaokr = 18; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.dekielek = 1; p.dekielek_sr = 84; p.dekielek_wys = 10; }, true),
      mk('Łuki i grzbiety', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_r0 = 50; p.pret_podzial = 62; p.pret_rozstaw = 20; p.pret_szer = 16; p.pret_szer2 = 10; p.pret_gleb = 20; p.pret_z = 28; p.pret_wypuk = 0; p.pret_faza = 5; p.pret_concave = 70; p.concave_ksz = 3; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.srub_kat0 = 36; p.tarcza = true; p.tarcza_grub = 14; p.tarcza_z = 30; p.tarcza_concave = 70; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 170; p.wa_b = 140; p.wa_r = 170; p.wa_obrot = 180; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 11; p.wa_ramka_wys = 7; p.wb_on = true; p.wb_ksztalt = 5; p.wb_a = 30; p.wb_b = 26; p.wb_r = 226; p.wb_liczba = 5; p.wb_kat0 = 0; p.wb_obrot = 180; p.dekielek = 1; p.dekielek_wys = 12; }, true),
      mk('Stożkowe ramiona', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_r0 = 60; p.pret_boki = 24; p.pret_szer = 24; p.pret_szer2 = 88; p.pret_gleb = 28; p.pret_gleb2 = 56; p.pret_z = 8; p.pret_wypuk = 0; p.pret_concave = 10; p.pierscien_szer = 44; p.pierscien_grub = 42; p.srodek_wsun = 75; p.piasta_grub = 34; p.piasta_wkles = -10; p.srub_gleb = 10; p.piasta_stozek = 0; p.srub_kat0 = 36; p.nakretki = 2; p.nakretki_wys = 18; }, true),
      mk('Rozdwojone ramiona, głęboki rant', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_podzial = 16; p.pret_rozstaw = 29; p.pret_szer = 54; p.pret_szer2 = 24; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_z = 12; p.pret_wypuk = 0; p.pret_faza = 4; p.pret_rowek = 36; p.pret_rowek_gl = 5; p.pret_concave = 45; p.concave_ksz = 4; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 130; p.grad_g1 = 110; p.grad_s0 = 120; p.grad_s1 = 105; p.nakretki = 1; p.nakretki_wys = 4; p.dekielek = 1; p.dekielek_wys = 5; }, true),
      mk('Lata 90: 3 szerokie ramiona', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 26; p.tarcza_z = 27; p.tarcza_concave = 28; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 212; p.wa_b = 104; p.wa_r = 146; p.wa_zaokr = 34; p.wa_liczba = 3; p.wa_kat0 = 60; p.wa_ramka = 6; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Lata 90: równoległe pary, głęboki rant', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.pret_grupa = 2; p.pret_grupa_typ = 1; p.pret_grupa_kat = 13; p.skret = 0; p.pret_szer = 32; p.pret_szer2 = 28; p.pret_gleb = 28; p.pret_gleb2 = 22; p.pret_faza = 4; p.pret_z = 10; p.pret_wypuk = 0; p.pret_concave = 0; p.srodek_wsun = 32; p.pierscien_szer = 30; p.pierscien_grub = 16; p.sruby_typ = 1; p.sruby_liczba = 30; p.sruby_m = 7; p.dekielek = 1; p.dekielek_wys = 4; }, true),
      mk('Lata 90: 20 ramion po cztery', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.pret_grupa = 4; p.pret_grupa_kat = 14; p.skret = 0; p.pret_szer = 13; p.pret_szer2 = 14; p.pret_gleb = 26; p.pret_gleb2 = 20; p.pret_faza = 4; p.pret_z = 14; p.pret_wypuk = 0; p.pret_concave = 6; p.srodek_wsun = 20; p.pierscien_szer = 32; p.pierscien_grub = 12; p.dekielek = 1; p.dekielek_sr = 80; p.dekielek_wys = 7; }, true),
      mk('Lata 90: równoległe trójki', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.pret_grupa = 3; p.pret_grupa_typ = 1; p.pret_grupa_kat = 7; p.skret = 0; p.pret_szer = 15; p.pret_szer2 = 14; p.pret_gleb = 30; p.pret_gleb2 = 20; p.pret_faza = 3; p.pret_z = 8; p.pret_wypuk = 0; p.pret_concave = 26; p.srodek_wsun = 15; p.pierscien = false; p.dekielek = 1; p.dekielek_wys = 5; }, true),
      mk('Lata 90: monoblok, 5 małych okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 18; p.tarcza_z = 32; p.tarcza_concave = -14; p.concave_ksz = 2.5; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 84; p.wa_b = 40; p.wa_r = 170; p.wa_zaokr = 15; p.wa_liczba = 5; p.wa_kat0 = 36; p.piasta_wkles = 0; p.dekielek = 1; p.dekielek_sr = 78; p.dekielek_wys = 3; }, true),
      mk('Lata 90: piła', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 20; p.tarcza_z = 28; p.tarcza_concave = 30; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 34; p.wa_b = 78; p.wa_r = 158; p.wa_zaokr = 8; p.wa_liczba = 16; p.wa_skos = 32; p.piasta_wkles = 6; p.dekielek = 1; p.dekielek_wys = 8; }, true),
      mk('Lata 90: turbowentylator', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 34; p.tarcza_concave = 26; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 20; p.wa_b = 34; p.wa_r = 178; p.wa_zaokr = 5; p.wa_liczba = 30; p.wa_skos = 10; p.zeb_liczba = 30; p.zeb_kat0 = 0; p.zeb_od = 45; p.zeb_do = 98; p.zeb_szer = 4; p.zeb_szer2 = 7; p.zeb_wys = 5; p.zeb_wys2 = 12; p.zeb_gleb = 6; p.zeb_skret = 26; p.piasta_wkles = 0; p.dekielek = 2; p.dekielek_wys = 22; }, true),
      mk('Lata 90: 100 drutów, nakrętka motylkowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 0; p.n_pretow = 50; p.skret = 38; p.pret_r0 = 50; p.pret_szer = 5; p.pret_gleb = 5; p.pret_boki = 8; p.pret_z = 24; p.pret_wypuk = 0; p.pierscien_szer = 16; p.pierscien_grub = 5; p.srodek_wsun = 20; p.dekielek = 3; p.dekielek_sr = 128; p.dekielek_wys = 34; }, true),
      mk('Lata 90: wyścigowa, 5 szerokich okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 29; p.tarcza_concave = 34; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 126; p.wa_b = 98; p.wa_r = 148; p.wa_zaokr = 30; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 7; p.wa_ramka_wys = 4; p.piasta_wkles = 5; p.dekielek = 1; }, true),
      mk('Lata 90: 5 rur, głęboki rant', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pret_z = 18; p.tarcza = true; p.tarcza_grub = 12; p.tarcza_z = 28; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 82; p.wa_r = 145; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 9; p.wa_ramka_wys = 18; p.wa_gladkosc = 64; p.srodek_wsun = 45; p.pierscien_szer = 22; p.pierscien_grub = 14; p.sruby_typ = 1; p.sruby_liczba = 40; p.sruby_m = 6; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Lata 90: wir, 6 zakręconych okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 26; p.tarcza_z = 27; p.tarcza_concave = 30; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 108; p.wa_b = 100; p.wa_r = 147; p.wa_zaokr = 10; p.wa_liczba = 6; p.wa_skos = 48; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_sr = 80; p.dekielek_wys = 10; }, true),
      mk('Lata 90: duże i małe koła', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 18; p.tarcza_z = 30; p.tarcza_concave = 20; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 84; p.wa_r = 152; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 6; p.wa_ramka_wys = 4; p.wa_gladkosc = 64; p.wb_on = true; p.wb_ksztalt = 0; p.wb_a = 38; p.wb_r = 178; p.wb_liczba = 5; p.wb_kat0 = 0; p.wb_ramka = 4; p.wb_ramka_wys = 3; p.dekielek = 1; }, true),
      mk('Lata 90: 5 zakręconych ramion', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.skret = 16; p.pret_szer = 54; p.pret_szer2 = 66; p.pret_gleb = 32; p.pret_gleb2 = 28; p.pret_faza = 10; p.pret_z = 10; p.pret_wypuk = 10; p.pret_concave = 12; p.pierscien = false; p.grad_s0 = 142; p.grad_s1 = 112; p.dekielek = 1; p.dekielek_wys = 5; }, true),
      mk('Lata 90: rajdowa, 8 ramion V', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 3; p.n_pretow = 8; p.skret = 0; p.pret_podzial = 0; p.pret_rozstaw = 22; p.pret_szer = 30; p.pret_szer2 = 14; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 3; p.pret_z = 12; p.pret_wypuk = 0; p.pret_concave = 14; p.pierscien_szer = 26; p.pierscien_grub = 8; p.dekielek = 1; }, true),
      mk('Lata 90: drag, nawiercana tarcza', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 34; p.tarcza_concave = -8; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 28; p.wa_r = 148; p.wa_liczba = 15; p.srodek_wsun = 40; p.pierscien_szer = 14; p.pierscien_grub = 22; p.sruby_typ = 1; p.sruby_liczba = 45; p.sruby_m = 5; p.wb_on = true; p.wb_a = 12; p.wb_r = 112; p.wb_liczba = 15; p.wb_kat0 = 12; p.dekielek = 1; p.dekielek_wys = 12; }, true),
      mk('Lata 90: 7 owali', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 20; p.tarcza_z = 30; p.tarcza_concave = 24; p.wa_on = true; p.wa_ksztalt = 1; p.wa_a = 96; p.wa_b = 64; p.wa_r = 148; p.wa_liczba = 7; p.wa_ramka = 7; p.wa_ramka_wys = 5; p.wa_gladkosc = 64; p.dekielek = 1; }, true),
      mk('Lata 90: 16 żyletek', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 16; p.skret = 26; p.pret_szer = 9; p.pret_szer2 = 14; p.pret_gleb = 56; p.pret_gleb2 = 30; p.pret_faza = 3; p.pret_z = -8; p.pret_wypuk = 0; p.pret_concave = 40; p.concave_ksz = 2; p.pierscien = false; p.dekielek = 1; p.dekielek_sr = 80; p.dekielek_wys = 8; }, true),
      mk('Lata 90: grube i cienkie ramiona, trzyczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 46; p.pret_szer2 = 36; p.pret_gleb = 28; p.pret_gleb2 = 22; p.pret_faza = 5; p.pret_rowek = 40; p.pret_rowek_gl = 6; p.pret_z = 12; p.pret_wypuk = 0; p.zeb_liczba = 5; p.zeb_kat0 = 36; p.zeb_od = 26; p.zeb_do = 100; p.zeb_szer = 26; p.zeb_szer2 = 10; p.zeb_wys = -8; p.zeb_wys2 = -4; p.zeb_gleb = 18; p.srodek_wsun = 35; p.pierscien_szer = 26; p.pierscien_grub = 16; p.sruby_typ = 2; p.sruby_liczba = 40; p.sruby_m = 6; p.dekielek = 1; }, true),
      mk('Lata 90: terenowa, 8 okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 16; p.tarcza_z = 32; p.tarcza_concave = 0; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 78; p.wa_b = 62; p.wa_r = 156; p.wa_zaokr = 22; p.wa_liczba = 8; p.wa_ramka = 6; p.wa_ramka_wys = 5; p.srodek_wsun = 40; p.dekielek = 1; p.dekielek_sr = 88; p.dekielek_wys = 40; }, true),
      mk('Lata 90: podwójna siatka, dwuczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 0; p.n_pretow = 10; p.pret_grupa = 2; p.pret_grupa_kat = 7; p.skret = 54; p.pret_szer = 11; p.pret_szer2 = 9; p.pret_gleb = 24; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_z = 12; p.pret_wypuk = 0; p.pret_concave = 8; p.srodek_wsun = 20; p.pierscien_szer = 28; p.pierscien_grub = 14; p.sruby_typ = 1; p.sruby_liczba = 35; p.sruby_m = 6; p.dekielek = 2; p.dekielek_wys = 16; }, true),
      mk('3 ramiona: aero, grube', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 28; p.tarcza_z = 26; p.tarcza_concave = 8; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 3; p.wa_ramka = 0; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 190; p.wa_b = 92; p.wa_r = 148; p.wa_zaokr = 44; p.wa_kat0 = 60; p.dekielek_sr = 90; }, true),
      mk('3 ramiona: sportowe łopaty', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 6; p.dekielek_wys = 16; p.pret_szer = 92; p.pret_szer2 = 66; p.pret_gleb = 34; p.pret_gleb2 = 26; p.pret_faza = 12; p.pret_concave = 18; p.pierscien = false; }, true),
      mk('3 ramiona: podwójne', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 2; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_rozstaw = 18; p.pret_szer = 34; p.pret_szer2 = 30; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 5; p.pret_concave = 14; p.pierscien_szer = 32; p.pierscien_grub = 12; }, true),
      mk('3 ramiona: szerokie Y', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 3; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_podzial = 45; p.pret_rozstaw = 42; p.pret_szer = 56; p.pret_szer2 = 30; p.pret_gleb = 30; p.pret_gleb2 = 20; p.pret_faza = 6; p.pret_concave = 16; p.pierscien_szer = 30; p.pierscien_grub = 10; }, true),
      mk('3 ramiona: śmigło', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 48; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 2; p.dekielek_wys = 14; p.pret_szer = 84; p.pret_szer2 = 48; p.pret_gleb = 26; p.pret_gleb2 = 18; p.pret_faza = 8; p.pret_concave = 22; p.pierscien = false; }, true),
      mk('3 ramiona: nawiercane', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_szer = 86; p.pret_szer2 = 78; p.pret_gleb = 24; p.pret_faza = 6; p.wa_on = true; p.wa_a = 30; p.wa_wiaz = 1; p.wa_r = 112; p.wa_rzedy = 3; p.wa_odstep = 40; p.pierscien_szer = 40; p.pierscien_grub = 14; }, true),
      mk('3 ramiona: skośne okna', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 20; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 3; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 170; p.wa_b = 100; p.wa_r = 146; p.wa_zaokr = 26; p.wa_skos = 38; }, true),
      mk('3 ramiona: wachlarz, głęboki rant', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_szer = 40; p.pret_szer2 = 130; p.pret_gleb = 34; p.pret_gleb2 = 20; p.pret_faza = 8; p.sruby_typ = 1; p.sruby_liczba = 30; p.sruby_m = 7; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('3 ramiona: wyścigowe, trzyczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 5; p.dekielek_wys = 16; p.pret_szer = 68; p.pret_szer2 = 52; p.pret_gleb = 34; p.pret_gleb2 = 24; p.pret_faza = 10; p.pret_rowek = 30; p.pret_rowek_gl = 7; p.sruby_typ = 2; p.sruby_liczba = 36; p.sruby_m = 7; p.stopnie = 2; p.stopien_wys = 5; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('3 ramiona: trzy duże koła', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 10; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 3; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 0; p.wa_a = 112; p.wa_r = 138; p.wa_kat0 = 60; p.wb_on = true; p.wb_ksztalt = 0; p.wb_a = 26; p.wb_liczba = 3; p.wb_r = 178; }, true),
      mk('4 ramiona: klasyczne, trzyczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 2; p.dekielek_wys = 14; p.pret_szer = 58; p.pret_szer2 = 50; p.pret_gleb = 32; p.pret_gleb2 = 24; p.pret_faza = 10; p.sruby_typ = 2; p.sruby_liczba = 32; p.sruby_m = 7; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('4 ramiona: koniczyna', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 14; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 4; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 0; p.wa_a = 98; p.wa_r = 142; p.wa_kat0 = 45; }, true),
      mk('4 ramiona: podwójne', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 2; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_rozstaw = 15; p.pret_szer = 26; p.pret_szer2 = 24; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 4; p.pret_concave = 14; p.pierscien_szer = 30; p.pierscien_grub = 12; }, true),
      mk('4 ramiona: Y', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 3; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_podzial = 42; p.pret_rozstaw = 34; p.pret_szer = 46; p.pret_szer2 = 24; p.pret_gleb = 30; p.pret_gleb2 = 20; p.pret_faza = 5; p.pret_concave = 18; p.pierscien_szer = 28; p.pierscien_grub = 10; }, true),
      mk('4 ramiona: rajdowy krzyż', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 8; p.dekielek = 1; p.dekielek_wys = 10; p.pret_szer = 86; p.pret_szer2 = 62; p.pret_gleb = 30; p.pret_gleb2 = 26; p.pret_faza = 8; p.pierscien = false; p.dekielek_sr = 96; }, true),
      mk('4 ramiona: retro okna', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 20; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 4; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 118; p.wa_b = 96; p.wa_r = 146; p.wa_zaokr = 24; p.wa_kat0 = 45; }, true),
      mk('4 ramiona: ze szczelinami', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_szer = 72; p.pret_szer2 = 64; p.pret_gleb = 24; p.pret_faza = 6; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 86; p.wa_b = 18; p.wa_zaokr = 9; p.wa_wiaz = 1; p.wa_r = 136; p.sruby_typ = 1; p.sruby_liczba = 32; p.pierscien_szer = 44; p.pierscien_grub = 16; }, true),
      mk('4 ramiona: pary równoległe', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 6; p.dekielek_wys = 16; p.pret_grupa = 2; p.pret_grupa_typ = 1; p.pret_grupa_kat = 15; p.pret_szer = 30; p.pret_szer2 = 28; p.pret_gleb = 30; p.pret_gleb2 = 22; p.pret_faza = 5; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('4 ramiona: zakręcone', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 30; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 2; p.dekielek_wys = 12; p.pret_szer = 56; p.pret_szer2 = 72; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 9; p.pret_concave = 16; p.pierscien = false; }, true),
      mk('4 ramiona: slot mag', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 16; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 4; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 96; p.wa_b = 70; p.wa_r = 146; p.wa_zaokr = 30; p.wa_kat0 = 45; p.wb_on = true; p.wb_ksztalt = 0; p.wb_a = 24; p.wb_liczba = 4; p.wb_r = 166; p.wb_kat0 = 0; p.sruby_typ = 0; }, true),
    ];
  }


  // Zamienia czesci w gotowe bufory (pozycje/normalne per naroznik) - do podgladu 3D i eksportu.
  function toBuffers(P, scale) {
    const out = {};
    for (const [k, name] of PART_NAMES) { out[k] = finalize(P[k], 35, scale); out[k].name = name; }
    return out;
  }

  // OBJ (jednostki: scale * mm; domyslnie metry) - jeden obiekt na czesc, jak w dodatku do gry.
  function exportObj(P, scale) {
    scale = scale === undefined ? 0.001 : scale;
    const chunks = [];
    let base = 1;
    for (const [k, name] of PART_NAMES) {
      const o = finalize(P[k], 35, scale);
      if (!o.count) continue;
      chunks.push('o ' + name + '\n');
      let s = '';
      for (let i = 0; i < o.pos.length; i += 3) s += 'v ' + o.pos[i].toFixed(4) + ' ' + o.pos[i + 1].toFixed(4) + ' ' + o.pos[i + 2].toFixed(4) + '\n';
      chunks.push(s); s = '';
      for (let i = 0; i < o.nrm.length; i += 3) s += 'vn ' + o.nrm[i].toFixed(4) + ' ' + o.nrm[i + 1].toFixed(4) + ' ' + o.nrm[i + 2].toFixed(4) + '\n';
      chunks.push(s); s = '';
      for (let i = 0; i < o.count; i += 3) {
        const a = i + base, b = i + 1 + base, c = i + 2 + base;
        s += 'f ' + a + '//' + a + ' ' + b + '//' + b + ' ' + c + '//' + c + '\n';
        if (s.length > 1 << 20) { chunks.push(s); s = ''; }
      }
      chunks.push(s);
      base += o.count;
    }
    return chunks;
  }

  // Binarny STL (wszystkie czesci razem).
  function exportStl(P, scale) {
    scale = scale === undefined ? 0.001 : scale;
    const parts = PART_NAMES.map(([k]) => finalize(P[k], 35, scale));
    let nt = 0;
    for (const o of parts) nt += o.count / 3;
    const buf = new ArrayBuffer(84 + nt * 50);
    const dv = new DataView(buf);
    dv.setUint32(80, nt, true);
    let off = 84;
    for (const o of parts)
      for (let t = 0; t < o.count; t += 3) {
        const a = [o.pos[3 * t], o.pos[3 * t + 1], o.pos[3 * t + 2]], b = [o.pos[3 * t + 3], o.pos[3 * t + 4], o.pos[3 * t + 5]], c = [o.pos[3 * t + 6], o.pos[3 * t + 7], o.pos[3 * t + 8]];
        const n = unit(cross(sub(b, a), sub(c, a)));
        for (const v of [n, a, b, c]) for (let i = 0; i < 3; ++i) { dv.setFloat32(off, v[i], true); off += 4; }
        dv.setUint16(off, 0, true); off += 2;
      }
    return buf;
  }

  // Binarny STL samego dekielka (do druku 3D), w mm. null, gdy felga nie ma dekielka.
  function exportStlTurbo(P, scale) {
    if (!P.fan.f.length) return null;
    const pusta = new Mesh(false), czesci = {};
    for (const [k] of PART_NAMES) czesci[k] = pusta;
    for (const k of ['fan', 'vanes', 'rivets']) czesci[k] = P[k];
    return exportStl(czesci, scale === undefined ? 1 : scale);
  }
  function exportStlDekielek(P, scale) {
    if (!P.dk) return null;
    const pusta = new Mesh(false), czesci = {};
    for (const [k] of PART_NAMES) czesci[k] = pusta;
    czesci.extra = { p: P.extra.p, f: P.extra.f.slice(P.dk.od, P.dk.koniec) };
    return exportStl(czesci, scale === undefined ? 1 : scale);
  }

  root.WheelGen = { start, dopasuj, hexMap, rcPatch, defaults, build, stats, presety, toBuffers, exportObj, exportStl, exportStlDekielek, exportStlTurbo, wymiaryDekielka, wymiaryTurbo };
})(typeof window !== 'undefined' ? window : globalThis);

;
// turbofan.js - grafika na tarczy turbofanu jako SVG w milimetrach: ten sam rysunek widac w podgladzie i pobiera sie jako naklejke 1:1.
(function (root) {
  'use strict';
  const PI = Math.PI;
  const WZORY = [['None', 'Brak'], ['Hex mosaic', 'Mozaika z sześciokątów'], ['Cross-spoke mesh (RS style)', 'Siatka szprych (styl RS)'], ['Twin spokes', 'Podwójne szprychy'], ['Star', 'Gwiazda'], ['Chequered flag', 'Szachownica'], ['Triangle mosaic', 'Mozaika z trójkątów'], ['Racing stripes', 'Pasy wyścigowe'], ['Endurance lattice with panels', 'Kratownica wyścigowa z polami']];
  // [nazwa EN, nazwa PL, rodzina, styl]
  const CZCIONKI = [['Heavy', 'Gruba', "'Arial Black', Arial, sans-serif", ''], ['Impact', 'Impact', "Impact, 'Arial Narrow', sans-serif", ''], ['Race italic', 'Wyścigowa pochyła', "'Arial Black', Arial, sans-serif", 'italic'], ['Technical', 'Techniczna', "Bahnschrift, 'DIN Alternate', sans-serif", ''], ['Monospace', 'Maszynowa', "Consolas, 'Courier New', monospace", ''], ['Serif', 'Szeryfowa', "Georgia, 'Times New Roman', serif", ''], ['Script', 'Odręczna', "'Segoe Script', 'Brush Script MT', cursive", ''], ['My font file', 'Moja czcionka (z pliku)', "wmFont, sans-serif", '']];
  const liczba = (v) => (Math.round(v * 100) / 100).toFixed(2);
  const kolor = (v, zapas) => (/^#[0-9a-f]{6}$/i.test(v) ? v : zapas);
  const esc = (t) => String(t).slice(0, 60).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Promien naklejki: domyslnie cala tarcza, mniejsza na zyczenie (tf_nak_sr).
  const promien = (p, geo) => (p.tf_nak_sr > 0 ? Math.max(geo.r0 + 5, Math.min(geo.R, p.tf_nak_sr / 2)) : geo.R);
  // lopatki na zewnatrz zaslaniaja brzeg tarczy, wiec napis 1 trafia domyslnie przed nie
  const wolne = (p, geo) => (p.tf_ile > 0 && !p.tf_wewn ? Math.min(promien(p, geo), geo.r1) : promien(p, geo));
  // Pas, w ktorym lezy wzor (promienie w mm).
  function pas(p, geo) {
    const R = promien(p, geo), a = Math.max(0, Math.min(R - 6, p.tf_gr_od_sr > 0 ? p.tf_gr_od_sr / 2 : geo.r0 + 4));
    return [a, Math.max(a + 5, Math.min(R, p.tf_gr_do_sr > 0 ? p.tf_gr_do_sr / 2 : R - 3))];
  }
  const polar = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];   // kat od gory, zgodnie z zegarem; os y w SVG idzie w dol
  const punkty = (w) => w.map((q) => liczba(q[0]) + ',' + liczba(q[1])).join(' ');
  const wielokat = (w, fill) => '<polygon points="' + punkty(w) + '" fill="' + fill + '"/>';
  // Rzutowanie plaskiego motywu: 0 = z przodu (x, y w mm), 1 = po okregu (u -> kat, v -> promien), jak rzut cylindryczny w Blenderze.
  function rzutuj(w, rzut, ra, rb) {
    const out = [];
    for (let i = 0; i < w.length; ++i) {
      const a = w[i], b = w[(i + 1) % w.length];
      for (let k = 0; k < (rzut ? 8 : 1); ++k) { const t = k / 8, u = a[0] + (b[0] - a[0]) * t, v = a[1] + (b[1] - a[1]) * t; out.push(rzut ? polar(ra + (rb - ra) * v, 2 * PI * u) : [u, v]); }
    }
    return out;
  }
  // Linia od (r1, kat1) do (r2, kat2): z przodu prosta, po okregu wygieta razem z katem.
  function linia(r1, a1, r2, a2, rzut, szer, fill) {
    const out = [];
    if (rzut) for (let k = 0; k <= 16; ++k) out.push(polar(r1 + (r2 - r1) * k / 16, a1 + (a2 - a1) * k / 16)); else out.push(polar(r1, a1), polar(r2, a2));
    return '<polyline points="' + punkty(out) + '" fill="none" stroke="' + fill + '" stroke-width="' + liczba(szer) + '" stroke-linecap="round"/>';
  }
  function wzor(p, geo) {
    const typ = p.tf_gr_wzor | 0; if (!typ) return '';
    let [ra, rb] = pas(p, geo); if (geo.rm > 0 && !(p.tf_gr_od_sr > 0)) ra = Math.min(rb - 5, geo.rm + 4);
    const rzut = p.tf_gr_rzut | 0, n = Math.max(3, Math.min(96, p.tf_gr_ile | 0)), rz = Math.max(1, Math.min(12, p.tf_gr_rzedy | 0));
    const c = kolor(p.tf_kolor_wzor, '#17181c'), ak = kolor(p.tf_kolor_akcent, '#c8102e'), lw = Math.max(0.3, p.tf_gr_linia), o = [];
    const S = 2 * PI / n;
    if (typ === 2) {   // kazda szprycha krzyzuje sie z dwiema sasiednimi; obwodki z akcentem i srubki na wiencu
      for (let i = 0; i < n; ++i) for (const s of [-1, 1]) o.push(linia(ra, i * S, rb, i * S + s * S * 1.5, rzut, lw, c));
      for (const [r, f, w] of [[ra, c, lw * 1.6], [rb, c, lw * 2], [rb + lw * 1.4, ak, lw * 0.6]]) o.push('<circle r="' + liczba(r) + '" fill="none" stroke="' + f + '" stroke-width="' + liczba(w) + '"/>');
      for (let i = 0; i < n; ++i) { const q = polar(rb, (i + 0.5) * S); o.push('<circle cx="' + liczba(q[0]) + '" cy="' + liczba(q[1]) + '" r="' + liczba(lw * 0.55) + '" fill="' + ak + '"/>'); }
    } else if (typ === 3) {
      const d = S * 0.16;
      for (let i = 0; i < n; ++i) for (const s of [-1, 1]) {
        const a = i * S + s * d, w0 = lw / ra || 0, w1 = lw * 1.7 / rb, sk = rzut ? S * 0.6 : 0;
        o.push(wielokat([polar(ra, a - Math.min(w0, d * 0.8)), polar(rb, a + sk - w1), polar(rb, a + sk + w1), polar(ra, a + Math.min(w0, d * 0.8))], s < 0 ? c : ak));
      }
    } else if (typ === 8) {   // gesta kratownica: szprychy skrecone w obie strony, w K miejscach pelne pola z zebatym brzegiem
      const d = rb - ra;
      for (let i = 0; i < n; ++i) for (const s of [-1, 1]) for (const k of [1.6, 3.2]) o.push(linia(ra, i * S, k > 2 ? rb : ra + d * 0.62, i * S + s * S * (k > 2 ? k : k + 0.4), 1, lw, c));
      for (const [r, gr] of [[ra, 1.8], [ra + d * 0.3, 0.8], [rb, 2.2]]) o.push('<circle r="' + liczba(r) + '" fill="none" stroke="' + c + '" stroke-width="' + liczba(lw * gr) + '"/>');
      const K = Math.max(0, Math.min(6, p.tf_gr_pola | 0));
      for (let j = 0; j < K; ++j) {
        const a = (j + 0.5) * 2 * PI / K, pol = Math.min(0.5, PI / K * 0.55), w = [];
        for (let i = 0; i <= 6; ++i) w.push(polar(ra + d * (i % 2 ? 0.36 : 0.26), a - pol * 0.6 + pol * 1.2 * i / 6));
        w.push(polar(ra + d * 0.62, a + pol * 0.75), polar(rb, a + pol));
        for (let i = 5; i >= 1; --i) w.push(polar(rb, a - pol + 2 * pol * i / 6));
        w.push(polar(rb, a - pol), polar(ra + d * 0.62, a - pol * 0.75));
        o.push('<polygon points="' + punkty(w) + '" fill="' + kolor(p.tf_kolor_tarczy, '#e8e9ec') + '" stroke="' + c + '" stroke-width="' + liczba(lw) + '" stroke-linejoin="round"/>');
      }
    } else if (typ === 4) {
      const w = []; for (let i = 0; i < 2 * n; ++i) w.push(polar(i % 2 ? ra + (rb - ra) * 0.3 : rb, i * S / 2 + (rzut && i % 2 ? S / 2 : 0)));
      o.push(wielokat(w, c));
    } else if (typ === 7) {
      if (rzut) for (let j = 0; j < rz; ++j) o.push('<circle r="' + liczba(ra + (rb - ra) * (j + 0.5) / rz) + '" fill="none" stroke="' + (j % 2 ? ak : c) + '" stroke-width="' + liczba(Math.min(lw * 2, (rb - ra) / rz * 0.8)) + '"/>');
      else for (const [x, s, f] of [[0, 8, c], [-7, 2.5, ak], [7, 2.5, ak]]) o.push(wielokat([[x * lw - s * lw / 2, -rb], [x * lw + s * lw / 2, -rb], [x * lw + s * lw / 2, rb], [x * lw - s * lw / 2, rb]], f));
    } else {   // kafelki: siatka w (u, v); po okregu n kolumn i rz rzedow, z przodu kwadratowe pola n na srednicy
      const kol = n, h = rzut ? 1 / rz : 2 * rb / n, szer = rzut ? 1 / kol : h, x0 = rzut ? 0 : -rb, y0 = rzut ? 0 : -rb, wier = rzut ? rz : n;
      const luz = rzut ? Math.min(0.2, lw / (PI * (ra + rb))  * kol) : Math.min(0.2, lw / h);
      for (let j = 0; j < wier; ++j) for (let i = 0; i < kol; ++i) {
        const x = x0 + i * szer, y = y0 + j * h, los = ((i * 73856093) ^ (j * 19349663)) >>> 0;
        const kaf = (w, f) => { const sx = w.reduce((a, q) => a + q[0], 0) / w.length, sy = w.reduce((a, q) => a + q[1], 0) / w.length; o.push(wielokat(rzutuj(w.map((q) => [sx + (q[0] - sx) * (1 - luz), sy + (q[1] - sy) * (1 - luz)]), rzut, ra, rb), f)); };
        if (typ === 5) { if ((i + j) % 2 === 0) o.push(wielokat(rzutuj([[x, y], [x + szer, y], [x + szer, y + h], [x, y + h]], rzut, ra, rb), c)); }
        else if (typ === 6) { kaf([[x, y], [x + szer, y], [x, y + h]], los % 5 === 0 ? ak : c); if (los % 3) kaf([[x + szer, y], [x + szer, y + h], [x, y + h]], los % 7 === 0 ? ak : c); }
        else { const dx = j % 2 ? szer / 2 : 0; kaf([[0.5, -0.16], [1, 0.17], [1, 0.83], [0.5, 1.16], [0, 0.83], [0, 0.17]].map((q) => [x + dx + q[0] * szer, y + q[1] * h]), los % 6 === 0 ? ak : c); }
      }
    }
    const kolo = (r) => 'M' + liczba(-r) + ' 0a' + liczba(r) + ' ' + liczba(r) + ' 0 1 0 ' + liczba(2 * r) + ' 0a' + liczba(r) + ' ' + liczba(r) + ' 0 1 0 ' + liczba(-2 * r) + ' 0Z';
    const R = promien(p, geo), zew = typ === 2 ? Math.min(R, rb + lw * 2) : rb, wew = typ === 2 ? Math.max(0, ra - lw) : ra;
    return '<clipPath id="pas"><path clip-rule="evenodd" d="' + kolo(zew) + kolo(wew) + '"/></clipPath><g clip-path="url(#pas)"><g class="wzor" transform="translate(' + liczba(p.tf_gr_x) + ' ' + liczba(-p.tf_gr_y) + ') rotate(' + liczba(p.tf_gr_obrot) + ') scale(' + liczba(p.tf_gr_skala / 100) + ')">' + o.join('') + '</g></g>';
  }
  // Napis po okregu: srodek napisu pod katem tf_tN_kat (od gory, zgodnie z zegarem); "odwrocony" biegnie przeciwnie, do czytania na dole.
  function napis(p, geo, i) {
    const k = 'tf_t' + i, t = String(p[k] || '').trim(); if (!t) return '';
    const roz = Math.max(3, p[k + '_roz']), r = Math.max(5, p[k + '_sr'] > 0 ? p[k + '_sr'] / 2 : i === 1 || (p.tf_t1 && p.tf_t1_powt > 1 && p.tf_t2_powt > 1) ? wolne(p, geo) - roz * 0.9 :   // powtarzane napisy 1 i 2 leza na jednym okregu, na przemian
       (geo.rm > 0 ? geo.rm : geo.r0) + roz * 0.9);
    const f = CZCIONKI[p[k + '_czc'] | 0] || CZCIONKI[0], s = p[k + '_odwr'] ? 0 : 1;
    const razy = Math.max(1, Math.min(8, p[k + '_powt'] | 0));
    const jeden = (id, obrot) => '<path id="' + id + '" fill="none" d="M0 ' + liczba(r) + 'A' + liczba(r) + ' ' + liczba(r) + ' 0 1 ' + s + ' 0 ' + liczba(-r) + 'A' + liczba(r) + ' ' + liczba(r) + ' 0 1 ' + s + ' 0 ' + liczba(r) + '" transform="rotate(' + liczba(obrot) + ')"/>' +
      '<text font-family="' + f[2] + '"' + (f[3] ? ' font-style="' + f[3] + '"' : '') + ' font-size="' + liczba(roz) + '" letter-spacing="' + liczba(p[k + '_odstep']) + '" fill="' + kolor(p[k + '_kolor'], '#17181c') + '" stroke="' + kolor(p.tf_kolor_tarczy, '#e8e9ec') + '" stroke-width="' + liczba(roz * 0.22) + '" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" dominant-baseline="central"><textPath href="#' + id + '" startOffset="50%">' + esc(t) + '</textPath></text>';
    let out = ''; for (let j = 0; j < razy; ++j) out += jeden('luk' + i + (j ? '_' + j : ''), p[k + '_kat'] + 360 * j / razy);
    return out;
  }
  // geo = { R, r0, r1, rs } z WheelGen.build(p).turbo. o.czcionka = data: URL wlasnego pliku czcionki, o.linie = false bez linii ciecia.
  function svg(p, geo, o) {
    o = o || {};
    const R = promien(p, geo), D = liczba(2 * R), tlo = kolor(p.tf_kolor_tarczy, '#e8e9ec');
    const czc = o.czcionka && /^data:[\w/+.-]*;base64,[A-Za-z0-9+/=]+$/.test(o.czcionka) ? '<style>@font-face{font-family:wmFont;src:url(' + o.czcionka + ')}</style>' : '';
    let ciecie = '';
    if (o.linie !== false) {
      const kolko = (x, y, r) => '<circle cx="' + liczba(x) + '" cy="' + liczba(y) + '" r="' + liczba(r) + '" fill="none" stroke="#ff00ff" stroke-width="0.25"/>';
      ciecie = kolko(0, 0, R - 0.125) + kolko(0, 0, geo.rm > 0 ? geo.rm : geo.r0);
      if (geo.wciecie) ciecie += kolko(geo.wciecie[0], -geo.wciecie[1], geo.wciecie[2]);
      for (const q of geo.otwory || []) if (Math.hypot(q[0], q[1]) + q[2] < R) ciecie += kolko(q[0], -q[1], q[2]).replace('<circle', '<circle class="otwor"');
      if (geo.rs + 5 < R && geo.rs - 5 > (geo.rm || 0)) for (let i = 0; i < (p.tf_sruby | 0); ++i) { const q = polar(geo.rs, PI / 2 - 2 * PI * (i + 0.5) / (p.tf_sruby | 0)); ciecie += kolko(q[0], q[1], 5.2); }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + D + 'mm" height="' + D + 'mm" viewBox="' + liczba(-R) + ' ' + liczba(-R) + ' ' + D + ' ' + D + '">' + czc +
      '<circle r="' + liczba(R) + '" fill="' + tlo + '"/>' + wzor(p, geo) + napis(p, geo, 1) + napis(p, geo, 2) + ciecie + '</svg>';
  }
  root.Turbofan = { svg, promien, WZORY, CZCIONKI };
})(typeof window !== 'undefined' ? window : globalThis);

;
// params.js - JEDYNA tabela nazw parametrow (angielski / polski), podpowiedzi i zakresow kreatora w przegladarce.
// Z niej powstaja: panel w przegladarce (app.js), docs/PARAMETRY.md + docs/PARAMETERS.md i addon/etykiety.h (menu w grze).
// Po zmianie uruchom: node tools/gen_params_doc.js
// Pozycja: k = klucz, en/pl = nazwa, he/hp = podpowiedz, u = jednostka ('in' = cale), r = [min, max, krok, miejsca po przecinku],
//          t = 'bool' | 'sel' (o = opcje [en, pl]), w = warunek widocznosci w przegladarce.
(function (root) {
  'use strict';
  const S = (k, en, pl, he, hp, u, r, w) => ({ k, en, pl, he, hp, u, r, w });
  const B = (k, en, pl, he, hp, w) => ({ k, en, pl, he, hp, t: 'bool', w });
  const L = (k, en, pl, he, hp, o, w) => ({ k, en, pl, he, hp, t: 'sel', o, w });
  const C = (k, en, pl, w) => ({ k, en, pl, he: '', hp: '', t: 'color', w });
  const X = (k, en, pl, w) => ({ k, en, pl, he: '', hp: '', t: 'text', w });
  // turbofan: warunki widocznosci, nazwy wzorow i czcionek (te same co w turbofan.js) i suwaki jednego napisu
  const fan = (P) => P.turbo, vanes = (P) => P.turbo && P.tf_ile > 0, art = (P) => P.turbo && P.tf_gr_wzor > 0;
  const WZORY = [['None', 'Brak'], ['Hex mosaic', 'Mozaika z sześciokątów'], ['Cross-spoke mesh (RS style)', 'Siatka szprych (styl RS)'], ['Twin spokes', 'Podwójne szprychy'], ['Star', 'Gwiazda'], ['Chequered flag', 'Szachownica'], ['Triangle mosaic', 'Mozaika z trójkątów'], ['Racing stripes', 'Pasy wyścigowe'], ['Endurance lattice with panels', 'Kratownica wyścigowa z polami']];
  const CZCIONKI = [['Heavy', 'Gruba'], ['Impact', 'Impact'], ['Race italic', 'Wyścigowa pochyła'], ['Technical', 'Techniczna'], ['Monospace', 'Maszynowa'], ['Serif', 'Szeryfowa'], ['Script', 'Odręczna'], ['My font file', 'Moja czcionka (z pliku)']];
  function napis(i) {
    const k = 'tf_t' + i, en = 'Text ' + i + ': ', pl = 'Napis ' + i + ': ', on = (P) => P.turbo && !!P[k];
    return [
      X(k, en + 'letters around the circle', pl + 'litery po okręgu', fan),
      L(k + '_czc', en + 'font', pl + 'czcionka', '', '', CZCIONKI, on),
      S(k + '_roz', en + 'letter height', pl + 'wysokość liter', '', '', 'mm', [3, 80, 0.5, 1], on),
      S(k + '_sr', en + 'circle diameter (0 = auto)', pl + 'średnica okręgu (0 = auto)', '', '', 'mm', [0, 700, 1, 0], on),
      S(k + '_powt', en + 'repeats around', pl + 'powtórzenia po okręgu', '', '', '', [1, 8, 1, 0], on),
      S(k + '_kat', en + 'position', pl + 'położenie', '', '', '°', [-180, 180, 1, 0], on),
      S(k + '_odstep', en + 'letter spacing', pl + 'odstęp liter', '', '', 'mm', [-3, 30, 0.5, 1], on),
      B(k + '_odwr', en + 'readable at the bottom', pl + 'do czytania na dole', '', '', on),
      C(k + '_kolor', en + 'colour', pl + 'kolor', on),
    ];
  }

  function cut(x) {
    const k = (n) => x + '_' + n, on = (P) => P[k('on')], also = (f) => (P) => on(P) && f(P);
    return [
      B(k('on'), 'Cut these holes', 'Wycinaj te otwory', 'Turns this set of holes on. They are cut into the disc, or straight into the spokes when there is no disc.', 'Włącza ten zestaw otworów. Są wycinane w tarczy, a gdy tarczy nie ma – prosto w ramionach.'),
      L(k('cel'), 'Where to cut', 'Gdzie wycinać', 'Auto cuts the disc if it is on, otherwise the spokes.', 'Automatycznie: w tarczy, jeśli jest włączona, a jeśli nie – w ramionach.',
        [['Auto', 'Automatycznie'], ['Disc only', 'Tylko tarcza'], ['Spokes only', 'Tylko ramiona'], ['Disc and spokes', 'Tarcza i ramiona']], on),
      L(k('ksztalt'), 'Hole shape', 'Kształt otworu', 'Shape of a single hole.', 'Kształt pojedynczego otworu.',
        [['Circle', 'Koło'], ['Ellipse', 'Elipsa'], ['Rectangle', 'Prostokąt'], ['Rounded rectangle', 'Prostokąt zaokrąglony'], ['Diamond', 'Romb'], ['Triangle', 'Trójkąt'], ['Polygon', 'Wielokąt'], ['Star', 'Gwiazda'], ['Teardrop', 'Łza'], ['Curved slot', 'Szczelina po łuku'], ['Rounded window', 'Zaokrąglone okno']], on),
      S(k('a'), 'Hole length (or diameter)', 'Długość otworu (lub średnica)', 'Size from the hub towards the rim. For a circle this is the diameter, for a curved slot or a window the length along the circle.', 'Wymiar od piasty w stronę obręczy. Dla koła to średnica, dla szczeliny i okna – długość wzdłuż okręgu.', 'mm', [0.5, 400, 1, 1], on),
      S(k('b'), 'Hole width', 'Szerokość otworu', 'Size across. For a star: diameter of the inner points. For a curved slot or a window: size from the hub towards the rim.', 'Wymiar w poprzek. Dla gwiazdy: średnica wewnętrznych wierzchołków. Dla szczeliny i okna: wymiar od piasty w stronę obręczy.', 'mm', [0.5, 400, 1, 1], also((P) => ![0].includes(P[k('ksztalt')]))),
      S(k('boki'), 'Number of corners / points', 'Liczba rogów / ramion gwiazdy', 'Used by the polygon and the star.', 'Dotyczy wielokąta i gwiazdy.', '', [3, 32, 1, 0], also((P) => [6, 7].includes(P[k('ksztalt')]))),
      S(k('zaokr'), 'Corner radius', 'Promień zaokrąglenia rogów', 'Used by the rounded rectangle and the window.', 'Dotyczy prostokąta zaokrąglonego i okna.', 'mm', [0, 200, 0.5, 1], also((P) => [3, 10].includes(P[k('ksztalt')]))),
      S(k('skos'), 'Swirl the window', 'Skos okna', 'Turns the outer edge of the window against the inner one. Makes sawblade and swirl wheels.', 'Obraca zewnętrzny brzeg okna względem wewnętrznego. Tak powstają felgi typu piła i wir.', '°', [-90, 90, 1, 0], also((P) => P[k('ksztalt')] === 10)),
      S(k('obrot'), 'Rotate each hole', 'Obrót każdego otworu', 'Turns every hole around its own centre.', 'Obraca każdy otwór wokół jego środka.', '°', [-360, 360, 1, 0], also((P) => P[k('ksztalt')] !== 0)),
      L(k('szyk'), 'Hole layout', 'Rozmieszczenie otworów', 'How the holes are spread over the wheel.', 'Jak otwory są rozłożone na feldze.', [['Circles around the centre', 'Okręgi wokół środka'], ['Rectangular grid', 'Prostokątna siatka'], ['Spiral', 'Spirala']], on),
      L(k('wiaz'), 'Match holes to spokes', 'Dopasuj otwory do ramion', 'Places the holes on or between the spokes and follows their twist.', 'Ustawia otwory na ramionach albo między nimi i idzie za ich skrętem.',
        [['No, use the number of holes', 'Nie, użyj liczby otworów'], ['On every spoke', 'Na każdym ramieniu'], ['Between the spokes', 'Między ramionami'], ['Two per spoke', 'Po dwa na ramię']], also((P) => P[k('szyk')] === 0)),
      S(k('liczba'), 'Number of holes', 'Liczba otworów', 'Per circle. In a grid: number of columns. In a spiral: holes per turn.', 'Na jednym okręgu. W siatce: liczba kolumn. W spirali: liczba na zwój.', '', [1, 120, 1, 0], also((P) => P[k('szyk')] !== 0 || P[k('wiaz')] === 0)),
      S(k('r'), 'Distance from wheel centre', 'Odległość od środka felgi', 'Radius of the first circle of holes.', 'Promień pierwszego okręgu otworów.', 'mm', [3, 450, 1, 0], also((P) => P[k('szyk')] !== 1)),
      S(k('kat0'), 'Turn the whole layout', 'Obrót całego układu', 'Rotates all holes together around the wheel centre.', 'Obraca wszystkie otwory razem wokół środka felgi.', '°', [-360, 360, 0.5, 1], on),
      S(k('rzedy'), 'Number of rows', 'Liczba rzędów', 'More circles of holes. In a spiral: number of turns.', 'Kolejne okręgi otworów. W spirali: liczba zwojów.', '', [1, 30, 1, 0], on),
      S(k('odstep'), 'Distance between rows', 'Odstęp między rzędami', 'Minus puts the next rows closer to the hub.', 'Wartość ujemna: kolejne rzędy bliżej piasty.', 'mm', [-300, 300, 1, 0], also((P) => P[k('rzedy')] > 1)),
      S(k('odstep2'), 'Distance between columns', 'Odstęp między kolumnami', 'Used by the rectangular grid.', 'Dotyczy prostokątnej siatki.', 'mm', [1, 300, 1, 0], also((P) => P[k('szyk')] === 1)),
      S(k('przes'), 'Shift each next row', 'Przesunięcie kolejnych rzędów', 'Staggers the rows by this angle.', 'Przestawia kolejne rzędy o ten kąt.', '°', [-360, 360, 0.5, 1], also((P) => P[k('rzedy')] > 1 && P[k('szyk')] === 0)),
      S(k('ramka'), 'Raised frame width (0 = none)', 'Szerokość obwódki (0 = brak)', 'A rounded frame around every hole in the disc.', 'Zaokrąglona obwódka dookoła każdego otworu w tarczy.', 'mm', [0, 40, 0.5, 1], also((P) => P.tarcza && P[k('cel')] !== 2)),
      S(k('ramka_wys'), 'Raised frame height', 'Wysokość obwódki', 'How far the frame stands out from the disc.', 'O ile obwódka wystaje ponad tarczę.', 'mm', [0.5, 40, 0.5, 1], also((P) => P.tarcza && P[k('cel')] !== 2 && P[k('ramka')] > 0)),
      S(k('gladkosc'), 'Edge smoothness', 'Gładkość krawędzi', 'Points around a curved hole. More looks smoother but makes a heavier mesh.', 'Liczba punktów na obwodzie. Więcej = gładszy otwór, ale cięższa siatka.', '', [6, 180, 2, 0], on),
    ];
  }

  const auto = (P) => P.typ !== 2;   // z piasta hex te wymiary biora sie z grupy "Felga RC"
  const fold = (P) => P.tarcza && P.faldy > 0, rib = (P) => P.zeb_liczba > 0, disc = (P) => P.tarcza, ring = (P) => P.pierscien, bolts = (P) => P.pierscien && P.sruby_typ > 0, prosty = (P) => P.pret_boki === 4 && P.pret_obrot === 0;
  const GROUPS = [
    { id: 'typ', en: 'Wheel type', pl: 'Rodzaj felgi', items: [
      L('typ', 'Made for', 'Przeznaczenie', 'With the hex hub any car design becomes a real 1:10 RC wheel: 52 mm, 12 mm hex, ready for 3D printing.', 'Z piastą hex każdy wzór samochodowy staje się prawdziwą felgą RC 1:10: 52 mm, hex 12 mm, gotową do druku 3D.', [['Car', 'Samochód'], ['RC model, simple wheel', 'Model RC, prosta felga'], ['Hex hub: any design as RC 1:10', 'Piasta hex: dowolny wzór jako RC 1:10']]),
    ] },
    { id: 'rc', en: 'RC wheel', pl: 'Felga RC', typ: [1, 2], items: [
      S('rc_srednica', 'Wheel diameter', 'Średnica felgi', 'Where the tyre sits. 1:10 sizes: 52 mm touring and drift, 48.3 mm (1.9″) and 55.9 mm (2.2″) crawler.', 'W miejscu osadzenia opony. Rozmiary 1:10: 52 mm touring i drift, 48,3 mm (1,9″) i 55,9 mm (2,2″) crawler.', 'mm', [20, 120, 0.5, 1]),
      S('rc_szer', 'Wheel width', 'Szerokość felgi', '26 mm is typical.', 'Typowo 26 mm.', 'mm', [8, 60, 0.5, 1]),
      S('rc_et', 'Offset', 'Odsadzenie (offset)', 'Moves the mounting face away from the middle of the rim.', 'Odsuwa powierzchnię montażu od środka obręczy.', 'mm', [-10, 15, 0.5, 1]),
      S('rc_grub', 'Rim wall thickness', 'Grubość ścianki obręczy', '', '', 'mm', [0.6, 4, 0.1, 1]),
      S('rc_studnia', 'Centre groove depth', 'Głębokość rowka w środku obręczy', 'The lower middle part that lets you fit the tyre.', 'Zagłębienie na środku, które ułatwia założenie opony.', 'mm', [0.5, 6, 0.1, 1]),
      S('rc_rant', 'Edge lip height', 'Wysokość krawędzi trzymającej oponę', '', '', 'mm', [0.3, 4, 0.1, 1]),
      S('rc_siedz', 'Tyre seat width', 'Szerokość miejsca pod oponę', '', '', 'mm', [1, 12, 0.5, 1]),
      S('rc_hex', 'Hex drive size', 'Rozmiar napędu hex', 'Across the flats, 12 mm is standard.', 'Mierzone między płaskimi bokami, standard to 12 mm.', 'mm', [4, 24, 0.1, 1]),
      S('rc_hex_luz', 'Hex clearance (3D printing)', 'Luz hexa (druk 3D)', 'Extra room so the printed wheel fits the hub.', 'Zapas, żeby wydrukowana felga weszła na napęd.', 'mm', [0, 1, 0.05, 2]),
      S('rc_hex_gleb', 'Hex pocket depth', 'Głębokość gniazda hex', '', '', 'mm', [1, 14, 0.5, 1]),
      S('rc_os', 'Axle hole', 'Otwór na oś', '', '', 'mm', [1, 10, 0.1, 1]),
      S('rc_naboj_r', 'Hub radius', 'Promień piasty', '', '', 'mm', [4, 20, 0.5, 1], (P) => P.typ !== 2),
      S('rc_naboj_grub', 'Hub thickness', 'Grubość piasty', '', '', 'mm', [3, 20, 0.5, 1]),
      S('rc_tarcza_grub', 'Front disc thickness', 'Grubość przedniej tarczy', '', '', 'mm', [0.6, 8, 0.1, 1], (P) => P.typ !== 2),
    ] },
    { id: 'obrecz', en: 'Rim size and lip', pl: 'Obręcz i rant', typ: [0, 2], items: [
      S('srednica_cale', 'Rim diameter', 'Średnica obręczy', 'The "19" in a 19-inch wheel.', 'Czyli „19” w feldze 19-calowej.', 'in', [10, 36, 0.5, 1], auto),
      S('szerokosc_j', 'Rim width', 'Szerokość obręczy', 'The "8J" on a wheel means 8 inches.', 'Oznaczenie „8J” na feldze to 8 cali.', 'in', [4, 21, 0.5, 1], auto),
      S('et', 'Offset (ET)', 'Odsadzenie (ET)', 'Lower ET = deeper spokes, and in the game the wheel sits further out.', 'Mniejsze ET = ramiona głębiej w feldze, a w grze koło wystaje dalej na zewnątrz.', 'mm', [-150, 300, 1, 0], auto),
      S('grubosc', 'Rim wall thickness', 'Grubość ścianki obręczy', '', '', 'mm', [1, 60, 0.5, 1], auto),
      S('studnia_gleb', 'Centre groove depth', 'Głębokość rowka w środku obręczy', 'The lower middle part of the rim that lets you fit the tyre.', 'Zagłębienie na środku obręczy, które umożliwia założenie opony.', 'mm', [3, 60, 0.5, 1], auto),
      S('rant_wys', 'Outer lip height', 'Wysokość krawędzi (rantu)', 'The edge that holds the tyre.', 'Krawędź, która trzyma oponę.', 'mm', [4, 45, 0.5, 1], auto),
      S('srodek_wsun', 'Deep lip (push the centre in)', 'Głęboki rant (wsunięcie środka)', 'Moves the hub, spokes and disc deeper into the rim. The wheel stays in the same place on the car. A very deep centre may go into the brakes.', 'Cofa piastę, ramiona i tarczę w głąb obręczy. Koło zostaje na aucie w tym samym miejscu. Bardzo głęboki środek może wejść w hamulce.', 'mm', [0, 250, 1, 0]),
      S('stopnie', 'Steps inside the lip', 'Schodki na rancie', 'Steps between the spokes and the lip, like on deep split wheels. 0 = smooth.', 'Stopnie między ramionami a krawędzią, jak w głębokich felgach skręcanych. 0 = gładko.', '', [0, 8, 1, 0]),
      S('stopien_wys', 'Step height', 'Wysokość schodka', 'How much each step narrows the opening.', 'O ile każdy schodek zwęża wnętrze felgi.', 'mm', [0.5, 40, 0.5, 1], (P) => P.stopnie > 0),
      B('beadlock', 'Beadlock ring', 'Pierścień beadlock', 'A ring bolted to the lip, like on off-road wheels.', 'Pierścień przykręcony do krawędzi, jak w felgach terenowych.'),
      S('beadlock_szer', 'Beadlock width', 'Szerokość beadlocka', 'Seen from the front.', 'Patrząc od przodu.', 'mm', [6, 90, 1, 0], (P) => P.beadlock),
      S('beadlock_sruby', 'Beadlock bolts', 'Śruby beadlocka', 'Reduced automatically if they would touch. 0 = no bolts.', 'Liczba zmniejsza się sama, gdyby się stykały. 0 = bez śrub.', '', [0, 60, 1, 0], (P) => P.beadlock),
    ] },
    { id: 'ramiona', en: 'Spokes: layout', pl: 'Ramiona: układ', items: [
      B('prety', 'Show spokes', 'Pokaż ramiona', 'Turn off for a wheel made only of the disc.', 'Wyłącz, jeśli felga ma być samą tarczą.'),
      L('wzor', 'Spoke style', 'Styl ramion', 'Mesh: two sets of spokes crossing each other. Y: each spoke splits into two arms.', 'Siatka: dwa zestawy ramion, które się krzyżują. Y: ramię rozdziela się na dwie odnogi.', [['Mesh (crossed)', 'Siatka (krzyżowane)'], ['Single spokes', 'Pojedyncze'], ['Double spokes', 'Podwójne'], ['Y spokes', 'Ramiona Y'], ['Y mesh', 'Siatka Y']], (P) => P.prety),
      S('n_pretow', 'Number of spokes', 'Liczba ramion', 'Mesh: number in each of the two sets. Double: number of pairs.', 'Siatka: liczba w każdym z dwóch zestawów. Podwójne: liczba par.', '', [2, 180, 1, 0], (P) => P.prety),
      S('skret', 'Twist', 'Skręt ramion', 'How far a spoke turns between the hub and the rim. 0 = straight.', 'O ile ramię skręca między piastą a obręczą. 0 = proste.', '°', [-540, 540, 1, 0], (P) => P.prety),
      S('pret_grupa', 'Spokes in a group', 'Ramiona w grupie', '1 = evenly spaced, 2 = pairs, 4 = fours. The number of spokes then means the number of groups.', '1 = równo rozłożone, 2 = pary, 4 = czwórki. Liczba ramion oznacza wtedy liczbę grup.', '', [1, 6, 1, 0], (P) => P.prety),
      S('pret_grupa_kat', 'Spoke spacing in a group', 'Odstęp ramion w grupie', 'Angle between neighbouring spokes of a group, measured at the rim.', 'Kąt między sąsiednimi ramionami grupy, mierzony przy obręczy.', '°', [1, 60, 0.5, 1], (P) => P.prety && P.pret_grupa > 1),
      L('pret_grupa_typ', 'Direction in a group', 'Kierunek ramion w grupie', 'Parallel: the gap stays the same from the hub to the rim.', 'Równolegle: odstęp jest taki sam od piasty do obręczy.', [['From the centre', 'Od środka'], ['Parallel', 'Równolegle']], (P) => P.prety && P.pret_grupa > 1),
      S('pret_rozstaw', 'Gap inside a pair', 'Rozstaw w parze', 'Angle between the two spokes of a pair or the two arms of a Y. Y mesh: how far the arms reach past the neighbouring ones.', 'Kąt między dwoma ramionami w parze albo odnogami Y. Siatka Y: o ile odnogi sięgają za odnogi sąsiadów.', '°', [0, 90, 1, 0], (P) => P.prety && P.wzor >= 2),
      S('pret_podzial', 'Where the Y splits', 'Miejsce podziału Y', '0 = right at the hub (V shape), more = closer to the rim.', '0 = od razu przy piaście (kształt V), więcej = bliżej obręczy.', '%', [0, 90, 1, 0], (P) => P.prety && P.wzor > 2),
      S('pret_r0', 'Spoke start (from centre)', 'Początek ramion (od środka)', 'Distance from the wheel centre where the spokes begin.', 'W jakiej odległości od środka felgi zaczynają się ramiona.', 'mm', [4, 300, 1, 0], (P) => P.prety),
      S('pret_d1', 'Spoke end diameter (0 = up to the rim)', 'Średnica końca ramion (0 = do obręczy)', 'Use it to make spokes that stop earlier.', 'Pozwala skrócić ramiona.', 'mm', [0, 900, 1, 0], (P) => P.prety),
      S('pret_z', 'Move spokes in / out', 'Wysunięcie ramion', 'Plus moves the spokes towards the front.', 'Wartość dodatnia wysuwa ramiona do przodu.', 'mm', [-75, 150, 1, 0], (P) => P.prety),
      S('pret_wypuk', 'Spoke arch', 'Wygięcie ramion', 'Bends the middle of the spoke outwards, minus bends it inwards.', 'Wygina środek ramienia na zewnątrz, wartość ujemna – do środka.', 'mm', [-90, 150, 1, 0], (P) => P.prety),
      S('pret_concave', 'Concave', 'Wklęsłość (concave)', 'Moves the spokes forward at the rim, so the centre sits deeper. They never stick out past the lip.', 'Wysuwa ramiona do przodu przy obręczy, więc środek jest głębiej. Nigdy nie wystają poza krawędź felgi.', 'mm', [-60, 150, 1, 0], (P) => P.prety),
      S('concave_ksz', 'Where the concave bends', 'Miejsce wygięcia (concave)', 'Works for spokes and for a curved disc. 1 = an even slope, more = flat for longer and bent only near the rim.', 'Działa na ramiona i na wygiętą tarczę. 1 = równy spadek, więcej = dłużej płasko, a wygięcie dopiero przy obręczy.', '', [1, 8, 0.1, 1], (P) => P.prety || P.tarcza),
    ] },
    { id: 'przekroj', en: 'Spokes: thickness', pl: 'Ramiona: grubość', items: [
      S('pret_szer', 'Spoke width', 'Szerokość ramienia', 'Seen from the front.', 'Patrząc na felgę od przodu.', 'mm', [1, 225, 1, 0]),
      S('pret_gleb', 'Spoke depth', 'Głębokość ramienia', 'From front to back.', 'Od przodu do tyłu.', 'mm', [1, 225, 1, 0]),
      S('pret_szer2', 'Width at the rim (0 = same)', 'Szerokość przy obręczy (0 = ta sama)', 'Makes the spoke narrower or wider towards the rim. Y: width of each arm, 0 = automatic.', 'Zwęża albo poszerza ramię w stronę obręczy. Y: szerokość każdej odnogi, 0 = automatycznie.', 'mm', [0, 225, 1, 0]),
      S('pret_gleb2', 'Depth at the rim (0 = same)', 'Głębokość przy obręczy (0 = ta sama)', 'The front stays in place, only the back of the spoke changes.', 'Przód zostaje na miejscu, zmienia się tylko tył ramienia.', 'mm', [0, 225, 1, 0]),
      S('pret_faza', 'Cut front edges', 'Ścięte krawędzie', 'Bevels the front edges, like on forged wheels. For square spokes that are not rolled.', 'Ścina przednie krawędzie pod kątem, jak w felgach kutych. Dla kwadratowych, nieobróconych ramion.', 'mm', [0, 40, 0.5, 1], prosty),
      S('pret_rowek', 'Groove width (0 = none)', 'Szerokość rowka (0 = brak)', 'Share of the spoke width. In the Y styles only the arms have a groove.', 'Część szerokości ramienia. W stylach Y rowek mają tylko odnogi.', '%', [0, 80, 1, 0], prosty),
      S('pret_rowek_gl', 'Groove depth', 'Głębokość rowka', '', '', 'mm', [0.5, 60, 0.5, 1], (P) => prosty(P) && P.pret_rowek > 0),
      S('pret_boki', 'Spoke edges (4 = square, 24 = round)', 'Liczba krawędzi (4 = kwadrat, 24 = okrągłe)', 'Number of sides of the spoke cross-section.', 'Liczba boków przekroju ramienia.', '', [3, 96, 1, 0]),
      S('pret_obrot', 'Roll the spoke', 'Obrót ramienia wokół osi', '45° shows the edge of a square spoke at the front.', 'Przy 45° kwadratowe ramię ma krawędź z przodu.', '°', [-270, 270, 5, 0]),
    ] },
    { id: 'gradient', en: 'Spokes: gradient from hub to rim', pl: 'Ramiona: gradient od piasty do obręczy', items: [
      S('grad_g0', 'Thickness at the hub', 'Grubość przy piaście', 'Per cent of the spoke depth. 100 = no change. The front stays in place, the back moves.', 'Procent głębokości ramienia. 100 = bez zmian. Przód zostaje na miejscu, zmienia się tył.', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_g1', 'Thickness at 1/4 of the way', 'Grubość w 1/4 drogi', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_g2', 'Thickness halfway', 'Grubość w połowie drogi', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_g3', 'Thickness at 3/4 of the way', 'Grubość w 3/4 drogi', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_g4', 'Thickness at the rim', 'Grubość przy obręczy', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_s0', 'Width at the hub', 'Szerokość przy piaście', 'Per cent of the spoke width. 100 = no change.', 'Procent szerokości ramienia. 100 = bez zmian.', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_s1', 'Width at 1/4 of the way', 'Szerokość w 1/4 drogi', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_s2', 'Width halfway', 'Szerokość w połowie drogi', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_s3', 'Width at 3/4 of the way', 'Szerokość w 3/4 drogi', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
      S('grad_s4', 'Width at the rim', 'Szerokość przy obręczy', '', '', '%', [10, 300, 1, 0], (P) => P.prety),
    ] },
    { id: 'piasta', en: 'Hub and lug nuts', pl: 'Piasta i śruby koła', typ: [0, 2], items: [
      S('piasta_srednica', 'Hub diameter', 'Średnica piasty', 'The centre plate the spokes grow from.', 'Środkowa płyta, z której wychodzą ramiona.', 'mm', [60, 390, 1, 0]),
      S('piasta_grub', 'Hub thickness', 'Grubość piasty', 'From the mounting face to the front.', 'Od strony auta do przodu piasty.', 'mm', [3, 120, 1, 0]),
      S('piasta_tyl', 'Hub thickness towards the car', 'Grubość piasty w stronę auta', 'Adds material behind the mounting face; the front stays put. On a real car it works like a spacer: the wheel sits further out.', 'Dokłada materiał za powierzchnią montażu; przód zostaje w miejscu. Na prawdziwym aucie działa jak dystans: koło wystaje dalej.', 'mm', [0, 80, 1, 0], (P) => P.typ === 0),
      S('piasta_wkles', 'Hub dish (concave)', 'Wklęsłość piasty (concave)', 'Plus: the middle of the hub is thinner than its edge. Minus: the middle is thicker.', 'Plus: środek piasty jest cieńszy niż brzeg. Minus: środek jest grubszy.', 'mm', [-60, 90, 1, 0]),
      S('piasta_stozek', 'Hub flare towards the back', 'Rozszerzenie piasty do tyłu', 'The hub gets smoothly wider towards the car, under the spokes.', 'Piasta płynnie poszerza się w stronę auta, pod ramionami.', 'mm', [0, 60, 1, 0]),
      S('otwor', 'Centre hole', 'Otwór w środku', '', '', 'mm', [20, 180, 0.1, 1], auto),
      S('liczba_srub', 'Number of lug nuts', 'Liczba śrub koła', '', '', '', [3, 15, 1, 0], auto),
      S('pcd', 'Lug nut circle (PCD)', 'Rozstaw śrub koła (PCD)', 'Diameter of the circle of lug nuts, e.g. 112 in 5x112.', 'Średnica okręgu śrub, np. 112 w oznaczeniu 5x112.', 'mm', [50, 300, 1, 0], auto),
      S('srub_otwor', 'Lug hole size', 'Otwór na śrubę koła', '', '', 'mm', [4, 45, 0.1, 1], auto),
      S('srub_stozek', 'Lug seat size', 'Gniazdo śruby koła', 'The wider cone around the lug hole.', 'Szerszy stożek wokół otworu.', 'mm', [8, 60, 0.1, 1], auto),
      S('srub_gleb', 'Lug seat depth', 'Głębokość gniazda śruby', '', '', 'mm', [1, 90, 0.5, 1], auto),
      S('srub_kat0', 'Turn the lug nuts', 'Obrót śrub koła', 'Turns the hub with the lug holes, e.g. 36° puts 5 lug nuts between 5 spokes.', 'Obraca piastę z otworami na śruby, np. 36° ustawia 5 śrub między 5 ramionami.', '°', [-180, 180, 1, 0], auto),
      L('nakretki', 'Lug nuts on the wheel', 'Nakrętki koła', 'Puts nuts into the lug seats.', 'Wkłada nakrętki w gniazda śrub koła.', [['None', 'Brak'], ['Hex', 'Sześciokątne'], ['Rounded', 'Zaokrąglone']], auto),
      S('nakretki_wys', 'Lug nut height', 'Wysokość nakrętek', 'How far they stand out from the hub.', 'O ile wystają ponad piastę.', 'mm', [0, 60, 1, 0], (P) => auto(P) && P.nakretki > 0),
    ] },
    { id: 'pierscien', en: 'Ring behind the lip', pl: 'Pierścień przy obręczy', typ: [0, 2], items: [
      B('pierscien', 'Show ring', 'Pokaż pierścień', 'Joins the spoke ends with the rim. The assembly bolts sit on it.', 'Łączy końce ramion z obręczą. Na nim siedzą śruby skręcanej felgi.'),
      S('pierscien_szer', 'Ring depth', 'Głębokość pierścienia', 'From front to back.', 'Od przodu do tyłu.', 'mm', [1, 450, 1, 0], ring),
      S('pierscien_grub', 'Ring face width', 'Szerokość czoła pierścienia', 'Seen from the front. Wider gives more room for bolts.', 'Patrząc od przodu. Szerszy daje więcej miejsca na śruby.', 'mm', [0.5, 150, 1, 0], ring),
    ] },
    { id: 'sruby', en: 'Assembly bolts (2 / 3-piece look)', pl: 'Śruby imbusowe (felga skręcana)', typ: [0, 2], items: [
      L('sruby_typ', 'Wheel build', 'Budowa felgi', 'Adds socket-head bolts on the front of the ring, like on split wheels.', 'Dodaje śruby imbusowe na czole pierścienia, jak w felgach skręcanych.', [['One-piece (no bolts)', 'Jednoczęściowa (bez śrub)'], ['Two-piece (bolts in front)', 'Dwuczęściowa (śruby z przodu)'], ['Three-piece (bolts + nuts behind)', 'Trzyczęściowa (śruby + nakrętki z tyłu)']], ring),
      S('sruby_liczba', 'Number of bolts', 'Liczba śrub', 'Reduced automatically if they would touch.', 'Zmniejszana automatycznie, gdyby się stykały.', '', [3, 90, 1, 0], bolts),
      S('sruby_m', 'Bolt size (M)', 'Rozmiar śruby (M)', 'M8 has a 12 mm head. Too big bolts shrink to fit the ring.', 'M8 ma łeb 12 mm. Za duże śruby zmniejszają się do szerokości pierścienia.', 'mm', [3, 16, 0.5, 1], bolts),
      S('sruby_poz', 'Position across the ring', 'Położenie na pierścieniu', '0 = inner edge, 100 = next to the rim.', '0 = przy wewnętrznej krawędzi, 100 = przy obręczy.', '%', [0, 100, 1, 0], bolts),
      S('sruby_wyst', 'Head height', 'Wysokość łba', 'Lower values look like bolts sunk into the ring.', 'Mniejsza wartość = śruby jakby wpuszczone w pierścień.', '%', [15, 100, 5, 0], bolts),
      S('sruby_kat0', 'Turn the bolts', 'Obrót okręgu śrub', '', '', '°', [-180, 180, 0.5, 1], bolts),
      S('sruby_grupa', 'Bolts in a group', 'Śruby w grupie', '2 = pairs, 3 = triples, 1 = evenly spaced.', '2 = pary, 3 = trójki, 1 = równo rozłożone.', '', [1, 6, 1, 0], bolts),
      S('sruby_grupa_kat', 'Spacing inside a group', 'Odstęp w grupie', '', '', '°', [1, 30, 0.5, 1], (P) => bolts(P) && P.sruby_grupa > 1),
    ] },
    { id: 'dekielek', en: 'Centre cap', pl: 'Dekielek (kołpak środkowy)', typ: [0, 2], items: [
      // starsze ustawienia zapisanych wzorow: dzialaja jako wartosc automatyczna, nie maja suwakow
      S('dekielek_nakr', 'Nut size in older designs', 'Wielkość nakrętki w starszych wzorach', '', '', '%', [30, 100, 1, 0], () => false),
      S('dekielek_ile', 'Number of elements in older designs', 'Liczba elementów w starszych wzorach', '', '', '', [0, 40, 1, 0], () => false),
      L('dekielek', 'Centre cap', 'Dekielek', 'Covers the centre hole. A large spinner nut also covers the lug nuts.', 'Zasłania otwór w środku. Duża nakrętka motylkowa zasłania też śruby koła.', [['None', 'Brak'], ['Round', 'Okrągły'], ['With a hex nut', 'Z nakrętką'], ['Spinner nut, 3 wings', 'Motylkowa, 3 skrzydełka'], ['Spinner nut, 2 wings', 'Motylkowa, 2 skrzydełka'], ['RS hex nut', 'Sześciokąt RS'], ['Centerlock', 'Centerlock'], ['Tall JDM cap', 'Wysoki JDM'], ['Flat bolted cap', 'Płaski na śruby'], ['Turbofan', 'Turbofan']], auto),
      { ...S('dekielek_sr', 'Cap diameter', 'Średnica dekielka', '', '', 'mm', [20, 260, 1, 0], (P) => auto(P) && P.dekielek > 0), autoMm: true },
      S('dekielek_wys', 'Cap / nut height', 'Wysokość dekielka (nakrętki)', '', '', 'mm', [1, 60, 0.5, 1], (P) => auto(P) && P.dekielek > 0),
      { ...S('dk1_obw_sr', 'Flat ring: inner diameter', 'Średnica wewnętrzna obwódki', '', '', 'mm', [5, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 1), autoMm: true },
      { ...S('dk1_wgl', 'Recess depth', 'Głębokość wgłębienia', '', '', 'mm', [0.5, 30, 0.5, 1], (P) => auto(P) && P.dekielek === 1), autoMm: true },
      { ...S('dk1_guz_sr', 'Middle button diameter', 'Średnica środkowego guzika', '', '', 'mm', [2, 230, 0.5, 1], (P) => auto(P) && P.dekielek === 1), autoMm: true },
      { ...S('dk1_guz_wys', 'Middle button bulge', 'Wybrzuszenie guzika', '', '', 'mm', [-10, 30, 0.5, 1], (P) => auto(P) && P.dekielek === 1), autoMm: true },
      S('dk1_faza', 'Edge chamfer', 'Faza na krawędzi', '', '', 'mm', [0.2, 12, 0.1, 1], (P) => auto(P) && P.dekielek === 1),
      S('dk2_boki', 'Nut sides', 'Liczba boków nakrętki', '', '', '', [3, 16, 1, 0], (P) => auto(P) && P.dekielek === 2),
      { ...S('dk2_sr', 'Nut diameter', 'Średnica nakrętki', 'Measured corner to corner.', 'Mierzona po rogach.', 'mm', [10, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 2), autoMm: true },
      S('dk2_kryza', 'Base flange height', 'Wysokość kołnierza', '', '', 'mm', [0.5, 15, 0.5, 1], (P) => auto(P) && P.dekielek === 2),
      S('dk2_faza', 'Nut chamfer', 'Faza nakrętki', '', '', 'mm', [0.2, 10, 0.1, 1], (P) => auto(P) && P.dekielek === 2),
      { ...S('dk2_otw_sr', 'Hole diameter', 'Średnica otworu', '', '', 'mm', [2, 200, 0.5, 1], (P) => auto(P) && P.dekielek === 2), autoMm: true },
      { ...S('dk2_wgl', 'Hole depth', 'Głębokość otworu', '', '', 'mm', [0.5, 30, 0.5, 1], (P) => auto(P) && P.dekielek === 2), autoMm: true },
      { ...S('dk3_ile', 'Number of wings', 'Liczba skrzydełek', '', '', '', [2, 8, 1, 0], (P) => auto(P) && (P.dekielek === 3 || P.dekielek === 4)), autoMm: true },
      { ...S('dk3_rozp', 'Wingspan diameter', 'Rozpiętość skrzydełek (średnica)', '', '', 'mm', [20, 420, 1, 0], (P) => auto(P) && (P.dekielek === 3 || P.dekielek === 4)), autoMm: true },
      { ...S('dk3_szer', 'Wing width at the root', 'Szerokość skrzydełka u nasady', '', '', 'mm', [4, 160, 0.5, 1], (P) => auto(P) && (P.dekielek === 3 || P.dekielek === 4)), autoMm: true },
      { ...S('dk3_koniec', 'Wing width at the tip', 'Szerokość skrzydełka na końcu', '', '', 'mm', [3, 140, 0.5, 1], (P) => auto(P) && (P.dekielek === 3 || P.dekielek === 4)), autoMm: true },
      { ...S('dk3_nasada_sr', 'Wings start at diameter', 'Średnica, od której rosną skrzydełka', '', '', 'mm', [2, 150, 0.5, 1], (P) => auto(P) && (P.dekielek === 3 || P.dekielek === 4)), autoMm: true },
      { ...S('dk3_korpus_sr', 'Body neck diameter', 'Średnica szyjki korpusu', '', '', 'mm', [8, 240, 0.5, 1], (P) => auto(P) && (P.dekielek === 3 || P.dekielek === 4)), autoMm: true },
      { ...S('dk3_czub_sr', 'Tip diameter', 'Średnica czubka', '', '', 'mm', [6, 220, 0.5, 1], (P) => auto(P) && (P.dekielek === 3 || P.dekielek === 4)), autoMm: true },
      L('dk5_ksztalt', 'Cell shape', 'Kształt komórek', '', '', [['Pentagon (classic)', 'Pięciokąt (klasyk)'], ['Hexagon', 'Sześciokąt'], ['Circle', 'Koło'], ['Diamond', 'Romb'], ['Square', 'Czworokąt'], ['Drop', 'Łza'], ['Slot', 'Szczelina']], (P) => auto(P) && P.dekielek === 5),
      { ...S('dk5_ile', 'Number of cells around', 'Liczba komórek dookoła', '', '', '', [3, 72, 1, 0], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      S('dk5_rzedy', 'Rows of cells', 'Liczba rzędów komórek', '', '', '', [1, 4, 1, 0], (P) => auto(P) && P.dekielek === 5),
      B('dk5_przes', 'Stagger every other row', 'Co drugi rząd przesunięty', '', '', (P) => auto(P) && P.dekielek === 5 && P.dk5_rzedy > 1),
      S('dk5_obrot_kom', 'Turn each cell', 'Obrót każdej komórki', '', '', '°', [-180, 180, 1, 0], (P) => auto(P) && P.dekielek === 5),
      { ...S('dk5_od_sr', 'Cells start at diameter', 'Średnica początku komórek', '', '', 'mm', [20, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_do_sr', 'Cells end at diameter', 'Średnica końca komórek', '', '', 'mm', [25, 250, 0.5, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_zebro', 'Wall between cells', 'Grubość żebra między komórkami', '', '', 'mm', [0.2, 12, 0.1, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_sciana', 'Width of the sloped wall', 'Szerokość skosu ścianki', '', '', 'mm', [0.3, 15, 0.1, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_zaokr_kom', 'Cell corner radius', 'Promień narożników komórek', '', '', 'mm', [0.05, 8, 0.05, 2], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_gleb', 'Cell depth', 'Głębokość komórek', '', '', 'mm', [0.4, 18, 0.2, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_rowek', 'Groove between walls', 'Rowek między ściankami', '', '', 'mm', [0.05, 10, 0.05, 2], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      B('dk5_rzad', 'Half cells at the edge', 'Ucięte komórki przy brzegu', '', '', (P) => auto(P) && P.dekielek === 5),
      B('dk5_fala', 'Wavy outer edge', 'Falowany brzeg', '', '', (P) => auto(P) && P.dekielek === 5),
      { ...S('dk5_fala_gl', 'Wave depth', 'Głębokość fali', '', '', 'mm', [0.2, 18, 0.2, 1], (P) => auto(P) && P.dekielek === 5 && P.dk5_fala), autoMm: true },
      { ...S('dk5_fala_ile', 'Number of waves', 'Liczba fal', '', '', '', [3, 72, 1, 0], (P) => auto(P) && P.dekielek === 5 && P.dk5_fala), autoMm: true },
      { ...S('dk5_kol_sr', 'Inner collar diameter', 'Średnica kołnierza w środku', '', '', 'mm', [20, 220, 0.5, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_walek', 'Collar bead height', 'Wysokość wałka kołnierza', '', '', 'mm', [0.1, 15, 0.1, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      S('dk5_sruby', 'Rivet screws on the collar', 'Śrubki na kołnierzu', '', '', '', [0, 72, 1, 0], (P) => auto(P) && P.dekielek === 5),
      { ...S('dk5_sruby_sr', 'Screw circle diameter', 'Średnica okręgu śrubek', '', '', 'mm', [15, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 5 && P.dk5_sruby > 0), autoMm: true },
      { ...S('dk5_sruby_m', 'Screw size M', 'Rozmiar śrubek M', '', '', 'mm', [1.5, 12, 0.5, 1], (P) => auto(P) && P.dekielek === 5 && P.dk5_sruby > 0), autoMm: true },
      { ...S('dk5_nakr_sr', 'Nut diameter', 'Średnica nakrętki', 'Measured corner to corner.', 'Mierzona po rogach.', 'mm', [10, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      S('dk5_boki', 'Nut sides', 'Liczba boków nakrętki', '', '', '', [3, 16, 1, 0], (P) => auto(P) && P.dekielek === 5),
      S('dk5_nakr_obrot', 'Turn the nut', 'Obrót nakrętki', '', '', '°', [-180, 180, 1, 0], (P) => auto(P) && P.dekielek === 5),
      { ...S('dk5_pier', 'Flat ring on the nut face', 'Szerokość płaskiego pierścienia na czole', '', '', 'mm', [0.4, 40, 0.2, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      { ...S('dk5_kryzka', 'Raised lip around the middle', 'Wysokość kołnierzyka wokół środka', '', '', 'mm', [0.2, 8, 0.1, 1], (P) => auto(P) && P.dekielek === 5), autoMm: true },
      L('dk5_srodek', 'Middle of the nut', 'Środek nakrętki', '', '', [['Logo socket', 'Gniazdo na logo'], ['Open hole with thread', 'Otwór z gwintem'], ['Domed badge', 'Wypukła plakietka']], (P) => auto(P) && P.dekielek === 5),
      S('dk5_gwint', 'Thread turns', 'Liczba zwojów gwintu', '', '', '', [0, 8, 1, 0], (P) => auto(P) && P.dekielek === 5 && P.dk5_srodek === 1),
      { ...S('dk5_plak_wys', 'Badge dome height', 'Wypukłość plakietki', '', '', 'mm', [0.2, 25, 0.2, 1], (P) => auto(P) && P.dekielek === 5 && P.dk5_srodek === 2), autoMm: true },
      L('dk5_jakosc', 'Cap detail level', 'Dokładność siatki dekielka', '', '', [['Light', 'Lekka'], ['Normal', 'Normalna'], ['Fine (for printing)', 'Gęsta (do druku)']], (P) => auto(P) && P.dekielek === 5),
      { ...S('dk6_ile', 'Number of flutes', 'Liczba żłobków', '', '', '', [3, 36, 1, 0], (P) => auto(P) && P.dekielek === 6), autoMm: true },
      { ...S('dk6_sr', 'Nut diameter', 'Średnica nakrętki', '', '', 'mm', [10, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 6), autoMm: true },
      { ...S('dk6_gleb', 'Flute depth', 'Głębokość żłobków', '', '', 'mm', [0.5, 40, 0.5, 1], (P) => auto(P) && P.dekielek === 6), autoMm: true },
      { ...S('dk6_szer', 'Flute width', 'Szerokość żłobków', '', '', 'mm', [1, 120, 0.5, 1], (P) => auto(P) && P.dekielek === 6), autoMm: true },
      { ...S('dk6_pin', 'Locking wire thickness', 'Grubość drutu zabezpieczającego', '', '', 'mm', [1, 18, 0.5, 1], (P) => auto(P) && P.dekielek === 6 && P.dekielek_ozdoba), autoMm: true },
      S('dk6_pin_kat', 'Locking wire gap angle', 'Obrót przerwy drutu', '', '', '°', [-180, 180, 1, 0], (P) => auto(P) && P.dekielek === 6 && P.dekielek_ozdoba),
      B('dk6_kolki', 'Drive pins in the bolt holes', 'Kołki napędowe w otworach śrub', 'A centre-lock wheel is driven by pins, not held by lug nuts.', 'Felga centerlock jest napędzana kołkami, nie trzyma się na śrubach.', (P) => auto(P) && P.dekielek === 6),
      { ...S('dk7_sr', 'Barrel diameter', 'Średnica walca', '', '', 'mm', [10, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 7), autoMm: true },
      S('dk7_pasy', 'Number of bands', 'Liczba pierścieni na walcu', '', '', '', [0, 6, 1, 0], (P) => auto(P) && P.dekielek === 7),
      S('dk7_pas_grub', 'Band thickness', 'Grubość pierścieni', '', '', 'mm', [0.5, 8, 0.5, 1], (P) => auto(P) && P.dekielek === 7 && P.dk7_pasy > 0),
      S('dk7_pas_wyst', 'Band protrusion', 'Wystawanie pierścieni', '', '', 'mm', [0.3, 6, 0.1, 1], (P) => auto(P) && P.dekielek === 7 && P.dk7_pasy > 0),
      { ...S('dk8_ile', 'Number of screws', 'Liczba śrub', '', '', '', [3, 48, 1, 0], (P) => auto(P) && P.dekielek === 8), autoMm: true },
      { ...S('dk8_rs_sr', 'Screw circle diameter', 'Średnica okręgu śrub', '', '', 'mm', [15, 240, 0.5, 1], (P) => auto(P) && P.dekielek === 8), autoMm: true },
      { ...S('dk8_m', 'Screw size M', 'Rozmiar śrub M', '', '', 'mm', [2, 12, 0.5, 1], (P) => auto(P) && P.dekielek === 8), autoMm: true },
      { ...S('dk8_zeb_szer', 'Rib width', 'Szerokość żeber', '', '', 'mm', [0.5, 30, 0.5, 1], (P) => auto(P) && P.dekielek === 8 && P.dekielek_ozdoba), autoMm: true },
      S('dk8_zeb_wys', 'Rib height', 'Wysokość żeber', '', '', 'mm', [0.3, 10, 0.1, 1], (P) => auto(P) && P.dekielek === 8 && P.dekielek_ozdoba),
      { ...S('dk8_zeb_do_sr', 'Ribs end at diameter', 'Średnica końca żeber', '', '', 'mm', [20, 250, 0.5, 1], (P) => auto(P) && P.dekielek === 8 && P.dekielek_ozdoba), autoMm: true },
      { ...S('dk9_ile', 'Number of blades', 'Liczba łopatek', '', '', '', [3, 60, 1, 0], (P) => auto(P) && P.dekielek === 9), autoMm: true },
      { ...S('dk9_od_sr', 'Blades start at diameter', 'Średnica początku łopatek', '', '', 'mm', [5, 220, 0.5, 1], (P) => auto(P) && P.dekielek === 9), autoMm: true },
      { ...S('dk9_do_sr', 'Blades end at diameter', 'Średnica końca łopatek', '', '', 'mm', [20, 250, 0.5, 1], (P) => auto(P) && P.dekielek === 9), autoMm: true },
      { ...S('dk9_szer', 'Blade width at the edge', 'Szerokość łopatki przy brzegu', '', '', 'mm', [0.5, 60, 0.5, 1], (P) => auto(P) && P.dekielek === 9), autoMm: true },
      { ...S('dk9_wys_konc', 'Blade height at the edge', 'Wysokość łopatek przy brzegu', '', '', 'mm', [0.5, 60, 0.5, 1], (P) => auto(P) && P.dekielek === 9), autoMm: true },
      { ...S('dk9_obw', 'Outer ring width', 'Szerokość obwódki', '', '', 'mm', [0.5, 40, 0.5, 1], (P) => auto(P) && P.dekielek === 9 && P.dekielek_ozdoba), autoMm: true },
      { ...S('dk9_obw_wys', 'Outer ring height', 'Wysokość obwódki', '', '', 'mm', [0.5, 40, 0.5, 1], (P) => auto(P) && P.dekielek === 9 && P.dekielek_ozdoba), autoMm: true },
      { ...S('dk9_kop_sr', 'Centre dome diameter', 'Średnica środkowej kopułki', '', '', 'mm', [8, 220, 0.5, 1], (P) => auto(P) && P.dekielek === 9), autoMm: true },
      S('dekielek_zaokr', 'Nut corner radius', 'Promień narożników nakrętki', '', '', 'mm', [0, 30, 0.5, 1], (P) => auto(P) && (P.dekielek === 5 || P.dekielek === 6)),
      S('dekielek_faza', 'Edge chamfer', 'Faza na krawędzi', '', '', 'mm', [0, 15, 0.5, 1], (P) => auto(P) && P.dekielek > 4),
      S('dekielek_wypuk', 'Face dome', 'Wyoblenie czoła', 'Positive: domed. Negative: dished.', 'Plus: wypukłe. Minus: wklęsłe.', 'mm', [-15, 30, 0.5, 1], (P) => auto(P) && P.dekielek > 4),
      S('dekielek_zbiez', 'Taper', 'Zbieżność (stożek)', '', '', '%', [0, 40, 1, 0], (P) => auto(P) && (P.dekielek === 5 || P.dekielek === 7 || P.dekielek === 9)),
      S('dekielek_skret', 'Blade twist', 'Skręt łopatek', '', '', '°', [-90, 90, 1, 0], (P) => auto(P) && P.dekielek === 9),
      S('dekielek_logo', 'Logo diameter (0 = none)', 'Średnica logo (0 = brak)', '', '', 'mm', [0, 150, 1, 0], (P) => auto(P) && P.dekielek > 4),
      S('dekielek_logo_gl', 'Logo socket depth', 'Głębokość gniazda na logo', '', '', 'mm', [0.5, 12, 0.5, 1], (P) => auto(P) && P.dekielek > 4 && P.dekielek_logo > 0 && (P.dekielek !== 5 || P.dk5_srodek !== 1)),
      B('dekielek_ozdoba', 'Details: lattice / wire / ribs / outer ring', 'Ozdoby: plaster / drut / żebra / obwódka', '', '', (P) => auto(P) && (P.dekielek === 5 || P.dekielek === 6 || P.dekielek === 8 || P.dekielek === 9)),
      S('dekielek_obrot', 'Turn the whole cap', 'Obrót całego dekielka', '', '', '°', [-180, 180, 1, 0], (P) => auto(P) && P.dekielek > 0),
    ] },
    { id: 'turbofan', en: 'Turbofan (fan cover)', pl: 'Turbofan (tarcza z łopatkami)', typ: [0], closed: true, items: [
      B('turbo', 'Add a turbofan', 'Załóż turbofan', 'A separate disc over the wheel face with bent sheet-metal blades. Works with any wheel and centre cap.', 'Osobna tarcza na froncie felgi z łopatkami z blachy. Działa z każdą felgą i dekielkiem.'),
      { ...S('tf_sr', 'Disc diameter', 'Średnica tarczy', '0 = automatic, fits the rim.', '0 = automatycznie, pod obręcz.', 'mm', [0, 700, 1, 0], fan) },
      B('tf_wewn', 'Blades inside the wheel', 'Łopatki wewnątrz felgi', 'Blades sit behind the disc and move air. The disc moves out as far as they need, but never past the rim lip; then the blades get shorter.', 'Łopatki są za tarczą i poruszają powietrze. Tarcza odsuwa się na tyle, ile trzeba, ale nie przed rant; wtedy łopatki są krótsze.', fan),
      S('tf_grub', 'Sheet thickness', 'Grubość blachy tarczy', '', '', 'mm', [0.5, 6, 0.1, 1], fan),
      S('tf_stozek', 'Cone (0 = flat, minus = inward)', 'Stożek (0 = płasko, minus = do środka)', 'Plus: the middle of the disc sticks out. Minus: it sinks into the wheel. A sticker can only be downloaded for a flat disc.', 'Plus: środek tarczy wystaje. Minus: wpada w głąb felgi. Naklejkę można pobrać tylko dla płaskiej tarczy.', 'mm', [-80, 80, 1, 0], fan),
      S('tf_z', 'Move disc in / out', 'Odsunięcie tarczy od felgi', '', '', 'mm', [-40, 80, 1, 0], fan),
      S('tf_otwor', 'Centre hole (0 = automatic)', 'Otwór w środku (0 = auto)', '', '', 'mm', [0, 500, 1, 0], fan),
      S('tf_misa_sr', 'Centre dish diameter (0 = none)', 'Misa w środku, średnica (0 = brak)', 'The disc drops into a cup around the centre nut.', 'Tarcza schodzi w głąb wokół nakrętki.', 'mm', [0, 400, 1, 0], fan),
      S('tf_misa_gl', 'Centre dish depth', 'Głębokość misy', 'It goes only as deep as there is room in front of the wheel face.', 'Schodzi tylko tak głęboko, ile jest miejsca przed frontem felgi.', 'mm', [5, 160, 1, 0], (P) => fan(P) && P.tf_misa_sr > 0),
      S('tf_pierscien_sr', 'Bolted ring around the nut (0 = none)', 'Pierścień ze śrubami wokół nakrętki (0 = brak)', '', '', 'mm', [0, 400, 1, 0], fan),
      S('tf_wciecie', 'Valve notch diameter (0 = none)', 'Wcięcie na zawór, średnica (0 = brak)', '', '', 'mm', [0, 120, 1, 0], fan),
      S('tf_wciecie_kat', 'Valve notch position', 'Położenie wcięcia', '', '', '°', [0, 360, 1, 0], (P) => fan(P) && P.tf_wciecie > 0),
      S('tf_l_poza', 'Blades stick out past the disc', 'Łopatki wystają za tarczę', 'The disc gets smaller, the blades keep their length.', 'Tarcza się zmniejsza, łopatki zostają.', 'mm', [0, 80, 1, 0], vanes),
      S('tf_ile', 'Number of blades', 'Liczba łopatek', '', '', '', [0, 60, 1, 0], fan),
      S('tf_l_od_sr', 'Blades start at diameter (0 = auto)', 'Początek łopatek, średnica (0 = auto)', '', '', 'mm', [0, 640, 1, 0], vanes),
      S('tf_l_do_sr', 'Blades end at diameter (0 = auto)', 'Koniec łopatek, średnica (0 = auto)', '', '', 'mm', [0, 700, 1, 0], vanes),
      L('tf_l_ksztalt', 'Blade shape', 'Kształt łopatki', '', '', [['Straight', 'Prosta'], ['Rounded ends', 'Zaokrąglone końce'], ['Rising fin', 'Płetwa rosnąca na zewnątrz'], ['Deep with cut tip', 'Głęboka ze ściętym końcem']], vanes),
      S('tf_l_wys', 'Blade height inside', 'Wysokość łopatki od środka', '', '', 'mm', [2, 120, 0.5, 1], vanes),
      S('tf_l_wys2', 'Blade height outside', 'Wysokość łopatki na zewnątrz', '', '', 'mm', [2, 120, 0.5, 1], vanes),
      S('tf_l_kat', 'Blade angle', 'Skos łopatek', 'Minus mirrors the fan for the other side of the car.', 'Minus daje lustrzany wentylator na drugą stronę auta.', '°', [-80, 80, 1, 0], vanes),
      S('tf_l_luk', 'Blade curve', 'Wygięcie łopatek w łuk', '', '', '°', [-40, 40, 1, 0], vanes),
      S('tf_stopka', 'Foot flange width', 'Szerokość stopki łopatki', 'The part bent at 90° that lies on the disc.', 'Zagięta pod 90° część, która leży na tarczy.', 'mm', [2, 30, 0.5, 1], vanes),
      L('tf_mocow', 'Blade fixing', 'Mocowanie łopatek', '', '', [['Rivets', 'Nity'], ['Spot welds', 'Zgrzewy'], ['Hidden', 'Niewidoczne']], vanes),
      S('tf_nity', 'Rivets / welds per blade', 'Nity / zgrzewy na łopatkę', '', '', '', [1, 6, 1, 0], (P) => vanes(P) && P.tf_mocow !== 2),
      S('tf_nit_sr', 'Rivet diameter', 'Średnica nitu', '', '', 'mm', [2, 14, 0.5, 1], (P) => vanes(P) && P.tf_mocow !== 2),
      S('tf_sruby', 'Mounting screws', 'Śruby mocujące tarczę', '', '', '', [0, 40, 1, 0], fan),
      S('tf_sruby_sr', 'Screw circle diameter (0 = auto)', 'Okrąg śrub, średnica (0 = auto)', '', '', 'mm', [0, 640, 1, 0], (P) => fan(P) && P.tf_sruby > 0),
      C('tf_kolor_tarczy', 'Disc colour', 'Kolor tarczy', fan),
      C('tf_kolor_lop', 'Blade colour', 'Kolor łopatek', vanes),
      C('tf_kolor_nit', 'Rivet and screw colour', 'Kolor nitów i śrub', fan),
      S('tf_nak_sr', 'Sticker diameter (0 = whole disc)', 'Średnica naklejki (0 = cała tarcza)', '', '', 'mm', [0, 700, 1, 0], fan),
      L('tf_gr_wzor', 'Pattern on the disc', 'Wzór na tarczy', '', '', WZORY, fan),
      L('tf_gr_rzut', 'Projection', 'Rzutowanie', 'Front: flat, straight onto the disc. Around: the pattern bends along the circle.', 'Z przodu: płasko na tarczę. Po okręgu: wzór wygina się wzdłuż koła.', [['From the front (planar)', 'Z przodu (płaskie)'], ['Around the circle (polar)', 'Po okręgu (cylindryczne)']], art),
      S('tf_gr_ile', 'Repeats / spokes', 'Liczba powtórzeń / szprych', '', '', '', [3, 96, 1, 0], art),
      S('tf_gr_rzedy', 'Rows', 'Liczba rzędów', '', '', '', [1, 12, 1, 0], (P) => art(P) && P.tf_gr_rzut === 1 && [1, 5, 6, 7].includes(P.tf_gr_wzor)),
      S('tf_gr_linia', 'Line width / gap', 'Grubość linii / odstęp', '', '', 'mm', [0.5, 30, 0.5, 1], art),
      S('tf_gr_od_sr', 'Pattern from diameter (0 = auto)', 'Wzór od średnicy (0 = auto)', '', '', 'mm', [0, 700, 1, 0], art),
      S('tf_gr_do_sr', 'Pattern to diameter (0 = auto)', 'Wzór do średnicy (0 = auto)', '', '', 'mm', [0, 700, 1, 0], art),
      S('tf_gr_obrot', 'Pattern rotation', 'Obrót wzoru', '', '', '°', [-180, 180, 1, 0], art),
      S('tf_gr_x', 'Pattern position X', 'Położenie wzoru X', '', '', 'mm', [-200, 200, 1, 0], art),
      S('tf_gr_y', 'Pattern position Y', 'Położenie wzoru Y', '', '', 'mm', [-200, 200, 1, 0], art),
      S('tf_gr_skala', 'Pattern scale', 'Skala wzoru', '', '', '%', [20, 300, 1, 0], art),
      S('tf_gr_pola', 'Blank panels in the lattice', 'Pełne pola w kratownicy', '', '', '', [0, 6, 1, 0], (P) => art(P) && P.tf_gr_wzor === 8),
      C('tf_kolor_wzor', 'Pattern colour', 'Kolor wzoru', art),
      C('tf_kolor_akcent', 'Accent colour', 'Kolor akcentu', art),
      ...napis(1), ...napis(2),
    ] },
    { id: 'tarcza', en: 'Disc (solid face)', pl: 'Tarcza (pełny front)', closed: true, items: [
      B('tarcza', 'Show disc', 'Pokaż tarczę', 'A plate between the hub and the rim, flat or curved. Holes can be cut in it.', 'Płyta między piastą a obręczą, płaska albo wygięta. Można w niej wycinać otwory.'),
      S('tarcza_grub', 'Disc thickness', 'Grubość tarczy', '', '', 'mm', [0.5, 40, 0.5, 1], (P) => disc(P) && P.typ !== 1),
      S('tarcza_z', 'Move disc in / out', 'Wysunięcie tarczy', 'Plus moves the disc towards the front.', 'Wartość dodatnia wysuwa tarczę do przodu.', 'mm', [-50, 100, 1, 0], (P) => disc(P) && P.typ !== 1),
      S('tarcza_r0', 'Disc start (from centre)', 'Początek tarczy (od środka)', '', '', 'mm', [2, 300, 1, 0], (P) => disc(P) && P.typ !== 1),
      S('tarcza_d1', 'Disc diameter (0 = up to the rim)', 'Średnica tarczy (0 = do obręczy)', '', '', 'mm', [0, 900, 1, 0], (P) => disc(P) && P.typ !== 1),
      S('tarcza_concave', 'Curved disc (concave)', 'Wygięcie tarczy (concave)', 'Moves the disc forward at the rim, so it becomes a bowl. It never sticks out past the lip.', 'Wysuwa tarczę do przodu przy obręczy, więc robi się z niej misa. Nigdy nie wystaje poza krawędź felgi.', 'mm', [-60, 150, 1, 0], disc),
      S('faldy', 'Creases in the disc (0 = none)', 'Przetłoczenia tarczy (0 = brak)', 'Sharp lines from the hub to the rim, like in pressed metal.', 'Ostre linie od piasty do obręczy, jak w tłoczonej blasze.', '', [0, 36, 1, 0], disc),
      S('faldy_wys', 'Crease height', 'Wysokość przetłoczenia', 'Plus = a ridge, minus = a groove.', 'Plus = grzbiet, minus = rowek.', 'mm', [-40, 40, 0.5, 1], fold),
      S('faldy_szer', 'Crease width at the hub', 'Szerokość przetłoczenia przy piaście', '', '', 'mm', [1, 150, 1, 0], fold),
      S('faldy_szer2', 'Crease width at the rim', 'Szerokość przetłoczenia przy obręczy', '', '', 'mm', [1, 300, 1, 0], fold),
      S('faldy_kat0', 'Turn the creases', 'Obrót przetłoczeń', '', '', '°', [-180, 180, 0.5, 1], fold),
    ] },
    { id: 'zebra', en: 'Ribs and spikes', pl: 'Żeberka i kolce', typ: [0, 2], closed: true, items: [
      S('zeb_liczba', 'Number of ribs (0 = none)', 'Liczba żeberek (0 = brak)', 'Extra narrow bars that lie on the disc, or level with the spokes when there is no disc.', 'Dodatkowe wąskie listwy na tarczy, a gdy jej nie ma – na wysokości ramion.', '', [0, 60, 1, 0]),
      S('zeb_kat0', 'Turn the ribs', 'Obrót żeberek', 'E.g. 36° puts 5 ribs between 5 spokes.', 'Np. 36° ustawia 5 żeberek między 5 ramionami.', '°', [-180, 180, 0.5, 1], rib),
      S('zeb_od', 'Rib start', 'Początek żeberka', '0 = wheel centre, 100 = rim.', '0 = środek felgi, 100 = obręcz.', '%', [0, 100, 1, 0], rib),
      S('zeb_do', 'Rib end', 'Koniec żeberka', '0 = wheel centre, 100 = rim.', '0 = środek felgi, 100 = obręcz.', '%', [0, 100, 1, 0], rib),
      S('zeb_skret', 'Rib twist', 'Skręt żeberek', 'How far a rib turns between its start and its end. 0 = straight.', 'O ile żeberko skręca między początkiem a końcem. 0 = proste.', '°', [-180, 180, 1, 0], rib),
      S('zeb_szer', 'Width at the start', 'Szerokość na początku', 'A small width makes a spike.', 'Mała szerokość daje ostry kolec.', 'mm', [0.5, 150, 0.5, 1], rib),
      S('zeb_szer2', 'Width at the end', 'Szerokość na końcu', '', '', 'mm', [0.5, 150, 0.5, 1], rib),
      S('zeb_wys', 'Height at the start', 'Wysokość na początku', 'Above the disc or the front of the spokes.', 'Ponad tarczą albo przodem ramion.', 'mm', [-30, 60, 0.5, 1], rib),
      S('zeb_wys2', 'Height at the end', 'Wysokość na końcu', '', '', 'mm', [-30, 60, 0.5, 1], rib),
      S('zeb_gleb', 'Rib depth', 'Głębokość żeberka', 'How far it reaches back. Matters where it crosses a hole.', 'Jak daleko sięga do tyłu. Widać to tam, gdzie przechodzi nad otworem.', 'mm', [0, 80, 1, 0], rib),
    ] },
    { id: 'wa', en: 'Holes – set A', pl: 'Otwory – zestaw A', items: cut('wa') },
    { id: 'wb', en: 'Holes – set B', pl: 'Otwory – zestaw B', closed: true, items: cut('wb') },
    // Kategorie jak w grze (sloty WHEEL_SIZE, WHEEL_RIM_SIZE, WHEEL_WIDTH, WHEEL_SPACING, WHEEL_CAMBER, WHEEL_RIM_OFFSET), ale z dowolna wartoscia. Dziala tylko w grze.
    { id: 'gra', en: 'On the car: size', pl: 'Na aucie: rozmiar', typ: [0, 2], items: [
      B('gra_rozmiar', 'Use my sizes on the car', 'Użyj moich rozmiarów na aucie', 'On: diameter, width, ET and the exact sizes on the car work in the game. Off: the wheel keeps the size the car came with.', 'Włączone: średnica, szerokość, ET i dokładne wymiary na aucie działają w grze. Wyłączone: felga ma fabryczny rozmiar auta.'),
      S('gra_opona', 'Whole wheel size (with tyre)', 'Rozmiar całego koła (z oponą)', '100 = the tyre height the car came with. The tyre grows by itself if the rim would not fit.', '100 = fabryczna wysokość opony. Opona sama rośnie, gdy felga by się nie zmieściła.', '%', [50, 250, 1, 0], (P) => P.gra_rozmiar),
      S('auto_kolo_p', 'Front wheel height', 'Wysokość kół z przodu', 'Adds to the height of the front wheels, tyre included.', 'Dodaje do wysokości przednich kół, razem z oponą.', 'mm', [-200, 600, 5, 0], (P) => P.gra_rozmiar),
      S('auto_kolo_t', 'Rear wheel height', 'Wysokość kół z tyłu', 'Adds to the height of the rear wheels, tyre included.', 'Dodaje do wysokości tylnych kół, razem z oponą.', 'mm', [-200, 600, 5, 0], (P) => P.gra_rozmiar),
      S('auto_felga_t', 'Rear rim bigger by', 'Tylna felga większa o', 'For a staggered set: 19 in front and 1 here gives 20 at the back.', 'Różne felgi przód/tył: 19 z przodu i 1 tutaj daje 20 z tyłu.', 'in', [-6, 6, 0.5, 1], (P) => P.gra_rozmiar),
    ] },
    { id: 'auto_szer', en: 'On the car: width', pl: 'Na aucie: szerokość', typ: [0, 2], items: [
      S('auto_szer_p', 'Extra width, front', 'Dodatkowa szerokość, przód', 'Added to the rim width from the designer.', 'Dodawana do szerokości felgi z kreatora.', 'mm', [-150, 500, 5, 0], (P) => P.gra_rozmiar),
      S('auto_szer_t', 'Extra width, rear', 'Dodatkowa szerokość, tył', 'Added to the rim width from the designer.', 'Dodawana do szerokości felgi z kreatora.', 'mm', [-150, 500, 5, 0], (P) => P.gra_rozmiar),
      S('auto_opona_szer', 'Tyre wider than the rim by', 'Opona szersza od felgi o', 'Below 0 = stretched tyre on a wide rim.', 'Poniżej 0 = opona naciągnięta na szeroką felgę.', 'mm', [-150, 300, 5, 0], (P) => P.gra_rozmiar),
      S('auto_osadz_p', 'Rim position in the tyre, front', 'Położenie felgi w oponie, przód', 'Moves only the rim along the axle, the tyre stays.', 'Przesuwa samą felgę wzdłuż osi, opona zostaje.', 'mm', [-120, 120, 1, 0], (P) => P.gra_rozmiar),
      S('auto_osadz_t', 'Rim position in the tyre, rear', 'Położenie felgi w oponie, tył', 'Moves only the rim along the axle, the tyre stays.', 'Przesuwa samą felgę wzdłuż osi, opona zostaje.', 'mm', [-120, 120, 1, 0], (P) => P.gra_rozmiar)
    ] },
    { id: 'zaw', en: 'Suspension', pl: 'Zawieszenie', typ: [0, 2], items: [
      S('auto_zaw', 'Ride height, whole car', 'Wysokość całego auta', 'Below 0 = lower, above 0 = higher. Works without your wheel too. 0 = the way the car came.', 'Poniżej 0 = niżej, powyżej 0 = wyżej. Działa też bez Twojej felgi. 0 = fabrycznie.', 'cm', [-30, 30, 1, 0]),
      S('auto_zaw_p', 'Ride height, front', 'Wysokość z przodu', 'Added to the whole-car height, front axle only.', 'Dodaje się do wysokości całego auta, tylko przednia oś.', 'cm', [-30, 30, 1, 0]),
      S('auto_zaw_t', 'Ride height, rear', 'Wysokość z tyłu', 'Added to the whole-car height, rear axle only.', 'Dodaje się do wysokości całego auta, tylko tylna oś.', 'cm', [-30, 30, 1, 0]),
      S('auto_wys_p', 'Push front wheels out', 'Wysuń przednie koła', 'Like wheel spacers. The offset (ET) works too: 35 is the standard position, a lower ET pushes the wheel out.', 'Jak dystanse. Działa też ET: 35 to pozycja fabryczna, mniejsze ET wysuwa koło.', 'mm', [-100, 400, 1, 0], (P) => P.gra_rozmiar),
      S('auto_wys_t', 'Push rear wheels out', 'Wysuń tylne koła', 'Like wheel spacers.', 'Jak dystanse.', 'mm', [-100, 400, 1, 0], (P) => P.gra_rozmiar),
      S('auto_camber_p', 'Front camber (minus = top in)', 'Pochylenie przednich kół (minus = góra do środka)', 'Below 0 the top of the wheel leans in (stance look). 0 = the way the car came.', 'Poniżej 0 góra koła chowa się do środka (stance). 0 = fabrycznie.', '°', [-30, 30, 0.5, 1], (P) => P.gra_rozmiar),
      S('auto_camber_t', 'Rear camber (minus = top in)', 'Pochylenie tylnych kół (minus = góra do środka)', 'Below 0 the top of the wheel leans in (stance look). 0 = the way the car came.', 'Poniżej 0 góra koła chowa się do środka (stance). 0 = fabrycznie.', '°', [-30, 30, 0.5, 1], (P) => P.gra_rozmiar)
    ] },
    { id: 'jakosc', en: 'Mesh quality', pl: 'Jakość siatki', closed: true, items: [
      S('segmenty', 'Circle smoothness', 'Gładkość okręgów', 'More = rounder rim, heavier model.', 'Więcej = bardziej okrągła obręcz, cięższy model.', '', [24, 540, 12, 0]),
      S('np', 'Spoke smoothness', 'Gładkość ramion', 'More = smoother curved spokes.', 'Więcej = gładsze wygięte ramiona.', '', [8, 180, 2, 0]),
    ] },
  ];
  // Nazwy presetow wbudowanych: ta sama kolejnosc co presety() w wheelgen.js i wheelgen.h.
  const PRESETY = [['90s diamond mesh', 'Diamenty lata 90'], ['Chunky mesh', 'Gruba siatka'], ['Round wire mesh', 'Siatka z okrągłych prętów'], ['5 spokes', '5 ramion'], ['10 thin spokes', '10 cienkich ramion'],
    ['5 double spokes', '5 podwójnych ramion'], ['Turbine', 'Turbina'], ['Concave 6 spokes', 'Wklęsła, 6 ramion'], ['Disc: 10 round holes', 'Tarcza: 10 okrągłych otworów'], ['Disc: two rows of holes', 'Tarcza: dwa rzędy otworów'],
    ['Disc: stars', 'Tarcza: gwiazdy'], ['Disc: curved slots', 'Tarcza: szczeliny po łuku'], ['Disc: teardrops between spokes', 'Tarcza: łzy między ramionami'], ['Disc: grid of holes', 'Tarcza: siatka otworów'], ['Disc: spiral', 'Tarcza: spirala'],
    ['RC 52 mm: solid disc, 12 mm hex', 'RC 52 mm: pełna tarcza, hex 12'], ['RC 52 mm: 5 round holes', 'RC 52 mm: 5 okrągłych otworów'], ['RC 52 mm: 2 rows of holes', 'RC 52 mm: 2 rzędy otworów'], ['RC 52 mm: 5 spokes (drift)', 'RC 52 mm: 5 ramion (drift)'],
    ['RC 52 mm: 7 thin spokes', 'RC 52 mm: 7 cienkich ramion'], ['RC 52 mm: turbine', 'RC 52 mm: turbina'], ['RC 52 mm: teardrops between spokes', 'RC 52 mm: łzy między ramionami'], ['RC 52 mm: stars', 'RC 52 mm: gwiazdy'],
    ['Two-piece: 5 spokes, 30 bolts', 'Dwuczęściowa: 5 ramion, 30 śrub'], ['Three-piece: mesh, 40 bolts', 'Trzyczęściowa: siatka, 40 śrub'], ['Drilled spokes', 'Nawiercane ramiona'], ['Slotted spokes, two-piece', 'Ramiona ze szczelinami, dwuczęściowa'],
    ['Bolted lattice, three-piece', 'Krata skręcana, trzyczęściowa'], ['Y mesh, two-piece', 'Siatka Y, dwuczęściowa'], ['Forged six', 'Kuta szóstka'], ['Deep dish, 5 spokes', 'Głęboki rant, 5 ramion'], ['Light pairs, 6 x 2', 'Lekkie pary, 6 x 2'], ['Rally, 12 spokes', 'Rajdowa, 12 ramion'],
    ['Deep concave, 5 Y spokes', 'Głęboki concave, 5 ramion Y'], ['20 thin spokes, concave', '20 cienkich ramion, wklęsła'], ['Turbine, wide blades', 'Turbina, szerokie łopaty'], ['Muscle, 5 spokes', 'Muscle, 5 ramion'], ['Aero disc with slots', 'Aero, tarcza ze szczelinami'], ['Off-road with beadlock', 'Terenowa z beadlockiem'],
    ['Wide blades with spikes', 'Szerokie pióra z kolcami'], ['Star over kidney windows', 'Gwiazda z nerkami'], ['Five windows with creases', 'Pięć okien z przetłoczeniami'], ['Sharp forks, deep lip', 'Ostre widełki, głęboki rant'],
    ['Classic star, deep lip', 'Klasyczna gwiazda, głęboki rant'], ['Arches and ridges', 'Łuki i grzbiety'], ['Cone spokes', 'Stożkowe ramiona'], ['Split spokes, deep lip', 'Rozdwojone ramiona, głęboki rant'],
    ['90s: 3 wide spokes', 'Lata 90: 3 szerokie ramiona'], ['90s: parallel pairs, deep lip', 'Lata 90: równoległe pary, głęboki rant'], ['90s: 20 spokes in fours', 'Lata 90: 20 ramion po cztery'], ['90s: parallel triples', 'Lata 90: równoległe trójki'], ['90s: monoblock, 5 small windows', 'Lata 90: monoblok, 5 małych okien'],
    ['90s: sawblade', 'Lata 90: piła'], ['90s: turbofan', 'Lata 90: turbowentylator'], ['90s: 100 wires, spinner nut', 'Lata 90: 100 drutów, nakrętka motylkowa'], ['90s: racing cup, 5 wide windows', 'Lata 90: wyścigowa, 5 szerokich okien'], ['90s: 5 tubes, deep lip', 'Lata 90: 5 rur, głęboki rant'],
    ['90s: billet swirl', 'Lata 90: wir, 6 zakręconych okien'], ['90s: big and small circles', 'Lata 90: duże i małe koła'], ['90s: 5 curved spokes', 'Lata 90: 5 zakręconych ramion'], ['90s: rally, 8 V spokes', 'Lata 90: rajdowa, 8 ramion V'], ['90s: drag strip, drilled disc', 'Lata 90: drag, nawiercana tarcza'],
    ['90s: 7 ovals', 'Lata 90: 7 owali'], ['90s: 16 razor blades', 'Lata 90: 16 żyletek'], ['90s: thick and thin spokes, three-piece', 'Lata 90: grube i cienkie ramiona, trzyczęściowa'], ['90s: off-road, 8 windows', 'Lata 90: terenowa, 8 okien'], ['90s: double mesh, two-piece', 'Lata 90: podwójna siatka, dwuczęściowa'],
    ['3-spoke: aero sedan', '3 ramiona: aero, grube'],
    ['3-spoke: tri-blade sports', '3 ramiona: sportowe łopaty'],
    ['3-spoke: twin spokes', '3 ramiona: podwójne'],
    ['3-spoke: wide Y', '3 ramiona: szerokie Y'],
    ['3-spoke: propeller', '3 ramiona: śmigło'],
    ['3-spoke: drilled', '3 ramiona: nawiercane'],
    ['3-spoke: swirl windows', '3 ramiona: skośne okna'],
    ['3-spoke: fan, deep lip', '3 ramiona: wachlarz, głęboki rant'],
    ['3-spoke: three-piece racer', '3 ramiona: wyścigowe, trzyczęściowa'],
    ['3-spoke: three big circles', '3 ramiona: trzy duże koła'],
    ['4-spoke: classic three-piece', '4 ramiona: klasyczne, trzyczęściowa'],
    ['4-spoke: clover disc', '4 ramiona: koniczyna'],
    ['4-spoke: twin spokes', '4 ramiona: podwójne'],
    ['4-spoke: Y spokes', '4 ramiona: Y'],
    ['4-spoke: rally cross', '4 ramiona: rajdowy krzyż'],
    ['4-spoke: retro windows', '4 ramiona: retro okna'],
    ['4-spoke: slotted spokes', '4 ramiona: ze szczelinami'],
    ['4-spoke: parallel pairs', '4 ramiona: pary równoległe'],
    ['4-spoke: curved blades', '4 ramiona: zakręcone'],
    ['4-spoke: slot mag', '4 ramiona: slot mag']];
  root.FELGI_PARAMS = { GROUPS, PRESETY };
})(typeof window !== 'undefined' ? window : globalThis);

;
// WheelMadness web/app.js · 06019ab1 · MIT (LICENSE). Extracted cap and turbofan presets.
(function(root) {
  const START5 = { dekielek: 5, dekielek_wys: 22, dekielek_nakr: 60, dekielek_zaokr: 2, dekielek_wypuk: 0, dekielek_faza: 5, dekielek_zbiez: 0, dekielek_logo: 62, dekielek_logo_gl: 9 };
  const STYLE = [
    ['RS classic', 'RS klasyk', START5],
    ['Fine honeycomb', 'Drobny plaster', { ...START5, dk5_ile: 34, dk5_rzedy: 2 }],
    ['Hex mesh', 'Siatka sześciokątów', { ...START5, dk5_ksztalt: 1, dk5_ile: 36, dk5_rzedy: 2, dk5_zebro: 1.2, dk5_zaokr_kom: 0.3, dk5_sciana: 1.8, dk5_od_sr: 109, dk5_do_sr: 146, dk5_fala: false, dk5_rzad: false }],
    ['Race slots', 'Wyścigowe szczeliny', { ...START5, dk5_ksztalt: 6, dk5_ile: 40, dk5_rzad: false, dk5_fala: false, dk5_boki: 12, dk5_sruby: 20 }],
    ['Circles', 'Koła', { ...START5, dk5_ksztalt: 2, dk5_ile: 18, dk5_rzad: false, dk5_fala_ile: 18, dk5_boki: 8, dk5_srodek: 2 }],
    ['Diamonds', 'Diamenty', { ...START5, dk5_ksztalt: 3, dk5_ile: 30, dk5_rzedy: 2, dk5_zebro: 1.2, dk5_zaokr_kom: 0.2 }],
    ['Petals', 'Płatki', { ...START5, dk5_ksztalt: 5, dk5_ile: 10, dk5_zebro: 4, dk5_zaokr_kom: 3.5, dk5_sciana: 3, dk5_od_sr: 112, dk5_do_sr: 144, dk5_rzad: false, dk5_fala_gl: 8, dk5_srodek: 2, dekielek_wys: 18 }],
    ['Three-piece, threaded', 'Trzyczęściowy z gwintem', { ...START5, dk5_sruby: 30, dk5_srodek: 1, dk5_gwint: 5, dk5_ile: 24, dekielek_logo: 56, dekielek_wys: 26 }],
    ['Centerlock', 'Centerlock', { dekielek: 6, dekielek_wys: 34, dk6_ile: 6, dk6_gleb: 8, dk6_pin: 4, dekielek_faza: 4, dekielek_wypuk: 0, dekielek_logo: 46 }],
    ['Spinner, 3 wings', 'Motylkowa, 3 skrzydełka', { dekielek: 3, dekielek_wys: 30 }],
    ['JDM with bands', 'JDM z pierścieniami', { dekielek: 7, dekielek_wys: 34, dk7_pasy: 3, dekielek_zbiez: 12, dekielek_wypuk: 6, dekielek_logo: 40 }],
    ['Turbofan', 'Turbofan', { dekielek: 9, dekielek_wys: 18, dk9_ile: 24, dekielek_skret: -55, dekielek_logo: 30 }],
    ['Five screws', 'Pięć śrub', { dekielek: 8, dekielek_wys: 10, dk8_ile: 5, dk8_m: 11, dk8_zeb_szer: 18, dk8_zeb_wys: 4.5, dekielek_logo: 52, dekielek_faza: 4, dekielek_wypuk: 3 }],
    ['Smooth octagon', 'Gładki ośmiokąt', { ...START5, dekielek_ozdoba: false, dk5_boki: 8, dk5_rzad: false, dk5_fala: false, dk5_sruby: 8, dk5_sruby_m: 8 }],
  ];
  const STYLE_TF = [
    ['Endurance 1:1', 'Wyścigowy 1:1', { tf_wewn: true, tf_sr: 0, tf_l_poza: 10, tf_misa_sr: 196, tf_misa_gl: 112, tf_wciecie: 50, tf_pierscien_sr: 180, tf_otwor: 135, tf_ile: 36, tf_l_ksztalt: 3, tf_l_wys: 95, tf_l_wys2: 60, tf_l_kat: 0, tf_l_luk: 0, tf_stopka: 2, tf_grub: 3, tf_mocow: 2, tf_sruby: 5, tf_sruby_sr: 148, tf_stozek: 0,
      tf_gr_wzor: 8, tf_gr_ile: 24, tf_gr_linia: 4, tf_gr_pola: 3, tf_kolor_tarczy: '#1b1c20', tf_kolor_wzor: '#c9a24a', tf_kolor_lop: '#8d929b', tf_kolor_nit: '#c9ccd2' }],
    ['Ring lettering', 'Napisy po okręgu', { tf_wewn: true, tf_l_poza: 45, tf_wciecie: 55, tf_ile: 36, tf_l_ksztalt: 3, tf_l_wys: 40, tf_l_wys2: 22, tf_l_kat: 14, tf_stopka: 3, tf_mocow: 2, tf_gr_wzor: 0, tf_kolor_tarczy: '#f1efe8', tf_kolor_lop: '#e8e4d6', tf_t1: 'RIM LAB', tf_t1_powt: 2, tf_t1_roz: 34, tf_t1_kolor: '#c8102e', tf_t2: 'ENDURANCE', tf_t2_powt: 2, tf_t2_kat: 90, tf_t2_roz: 34, tf_t2_kolor: '#c8102e' }],
    ['Race, plain', 'Wyścigowy, gładki', {}],
    ['RS mesh', 'Siatka RS', { tf_gr_wzor: 2, tf_gr_ile: 20, tf_gr_linia: 4, tf_kolor_tarczy: '#d9b45a', tf_kolor_wzor: '#f2f2f2', tf_kolor_akcent: '#17181c', tf_kolor_lop: '#e8e9ec', tf_l_od_sr: 340 }],
    ['Twin spokes', 'Podwójne szprychy', { tf_gr_wzor: 3, tf_gr_ile: 7, tf_gr_linia: 7, tf_kolor_tarczy: '#17181c', tf_kolor_wzor: '#e8e9ec', tf_kolor_akcent: '#c8102e', tf_kolor_lop: '#17181c' }],
    ['Hex mosaic', 'Mozaika', { tf_gr_wzor: 1, tf_gr_rzut: 1, tf_gr_ile: 36, tf_gr_rzedy: 5, tf_gr_linia: 2, tf_kolor_tarczy: '#101418', tf_kolor_wzor: '#2b6cb0', tf_kolor_akcent: '#7dd3fc', tf_ile: 24, tf_l_ksztalt: 2 }],
    ['Chequered', 'Szachownica', { tf_gr_wzor: 5, tf_gr_rzut: 1, tf_gr_ile: 40, tf_gr_rzedy: 3, tf_t1: 'ENDURANCE', tf_t1_czc: 2, tf_t1_sr: 190 }],
    ['Cone aero', 'Stożek aero', { tf_stozek: 35, tf_ile: 36, tf_l_wys: 8, tf_l_wys2: 20, tf_l_kat: 45, tf_l_ksztalt: 2, tf_mocow: 1, tf_kolor_tarczy: '#2a2d33', tf_kolor_lop: '#c8102e' }],
  ];
  root.WheelStyles={caps:STYLE,fans:STYLE_TF};
})(globalThis);

;
// WheelMadness-Designer · baza/spis.json · 33f1483f · MIT (LICENSE)
globalThis.WheelCatalog = {"wersja":1,"felgi":[
{"id":"10-thin-spokes","nazwa":{"en":"10 thin spokes","pl":"10 cienkich ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":40,"srub_gleb":18,"pret_szer":16,"pret_gleb":18,"n_pretow":10,"skret":8,"pret_z":17,"pierscien_szer":50,"grad_g0":160,"grad_g1":125,"grad_s0":140,"grad_s1":108,"piasta_stozek":14}},
{"id":"20-thin-spokes-concave","nazwa":{"en":"20 thin spokes, concave","pl":"20 cienkich ramion, wklęsła"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":44,"srub_gleb":18,"pret_szer":13,"pret_gleb":26,"n_pretow":20,"skret":0,"pret_z":14,"pret_wypuk":0,"pierscien":false,"pret_szer2":10,"pret_gleb2":14,"pret_concave":24,"pret_faza":3,"grad_g0":150,"grad_g1":120,"grad_s0":140,"grad_s1":106,"piasta_stozek":14,"dekielek":1}},
{"id":"3-spoke-aero-sedan","nazwa":{"en":"3-spoke: aero sedan","pl":"3 ramiona: aero, grube"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":8,"dekielek":1,"dekielek_sr":90,"tarcza":true,"tarcza_grub":28,"tarcza_z":26,"wa_on":true,"wa_ksztalt":10,"wa_a":190,"wa_b":92,"wa_zaokr":44,"wa_liczba":3,"wa_r":148,"wa_kat0":60}},
{"id":"3-spoke-drilled","nazwa":{"en":"3-spoke: drilled","pl":"3 ramiona: nawiercane"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":86,"pret_gleb":24,"n_pretow":3,"skret":0,"pret_z":10,"pret_wypuk":4,"pierscien_szer":40,"pierscien_grub":14,"pret_szer2":78,"pret_faza":6,"piasta_stozek":14,"dekielek":1,"wa_on":true,"wa_a":30,"wa_wiaz":1,"wa_r":112,"wa_rzedy":3,"wa_odstep":40}},
{"id":"3-spoke-fan-deep-lip","nazwa":{"en":"3-spoke: fan, deep lip","pl":"3 ramiona: wachlarz, głęboki rant"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":40,"pret_gleb":34,"n_pretow":3,"skret":0,"pret_z":10,"pret_wypuk":4,"pierscien_szer":30,"pierscien_grub":16,"sruby_typ":1,"sruby_m":7,"pret_szer2":130,"pret_gleb2":20,"pret_faza":8,"piasta_stozek":14,"srodek_wsun":35,"dekielek":1}},
{"id":"3-spoke-propeller","nazwa":{"en":"3-spoke: propeller","pl":"3 ramiona: śmigło"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":84,"pret_gleb":26,"n_pretow":3,"skret":48,"pret_z":10,"pret_wypuk":4,"pierscien":false,"pret_szer2":48,"pret_gleb2":18,"pret_concave":22,"pret_faza":8,"piasta_stozek":14,"dekielek":2,"dekielek_wys":14}},
{"id":"3-spoke-swirl-windows","nazwa":{"en":"3-spoke: swirl windows","pl":"3 ramiona: skośne okna"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":20,"dekielek":1,"tarcza":true,"tarcza_grub":22,"tarcza_z":26,"wa_on":true,"wa_ksztalt":10,"wa_a":170,"wa_b":100,"wa_zaokr":26,"wa_liczba":3,"wa_r":146,"wa_ramka":5,"wa_skos":38}},
{"id":"3-spoke-three-big-circles","nazwa":{"en":"3-spoke: three big circles","pl":"3 ramiona: trzy duże koła"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":10,"dekielek":1,"tarcza":true,"tarcza_grub":22,"tarcza_z":26,"wa_on":true,"wa_a":112,"wa_liczba":3,"wa_r":138,"wa_kat0":60,"wa_ramka":5,"wb_on":true,"wb_a":26,"wb_liczba":3,"wb_r":178}},
{"id":"3-spoke-three-piece-racer","nazwa":{"en":"3-spoke: three-piece racer","pl":"3 ramiona: wyścigowe, trzyczęściowa"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":68,"pret_gleb":34,"n_pretow":3,"skret":0,"pret_z":10,"pret_wypuk":4,"pierscien_szer":30,"pierscien_grub":16,"sruby_typ":2,"sruby_liczba":36,"sruby_m":7,"pret_szer2":52,"pret_gleb2":24,"pret_faza":10,"pret_rowek":30,"pret_rowek_gl":7,"piasta_stozek":14,"srodek_wsun":35,"stopnie":2,"stopien_wys":5,"dekielek":5,"dekielek_wys":16}},
{"id":"3-spoke-tri-blade-sports","nazwa":{"en":"3-spoke: tri-blade sports","pl":"3 ramiona: sportowe łopaty"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":92,"pret_gleb":34,"n_pretow":3,"skret":0,"pret_z":10,"pret_wypuk":4,"pierscien":false,"pret_szer2":66,"pret_gleb2":26,"pret_concave":18,"pret_faza":12,"piasta_stozek":14,"dekielek":6,"dekielek_wys":16}},
{"id":"3-spoke-twin-spokes","nazwa":{"en":"3-spoke: twin spokes","pl":"3 ramiona: podwójne"},"autor":"WheelMadness","tagi":[],"p":{"wzor":2,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":34,"pret_gleb":28,"n_pretow":3,"skret":0,"pret_rozstaw":18,"pret_z":10,"pret_wypuk":4,"pierscien_szer":32,"pierscien_grub":12,"pret_szer2":30,"pret_gleb2":20,"pret_concave":14,"pret_faza":5,"piasta_stozek":14,"dekielek":1}},
{"id":"3-spoke-wide-y","nazwa":{"en":"3-spoke: wide Y","pl":"3 ramiona: szerokie Y"},"autor":"WheelMadness","tagi":[],"p":{"wzor":3,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":56,"pret_gleb":30,"n_pretow":3,"skret":0,"pret_rozstaw":42,"pret_z":10,"pret_wypuk":4,"pierscien_szer":30,"pierscien_grub":10,"pret_szer2":30,"pret_gleb2":20,"pret_concave":16,"pret_faza":6,"pret_podzial":45,"piasta_stozek":14,"dekielek":1}},
{"id":"4-spoke-classic-three-piece","nazwa":{"en":"4-spoke: classic three-piece","pl":"4 ramiona: klasyczne, trzyczęściowa"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":58,"pret_gleb":32,"n_pretow":4,"skret":0,"pret_z":10,"pret_wypuk":4,"pierscien_szer":30,"pierscien_grub":16,"sruby_typ":2,"sruby_liczba":32,"sruby_m":7,"pret_szer2":50,"pret_gleb2":24,"pret_faza":10,"piasta_stozek":14,"srodek_wsun":35,"dekielek":2,"dekielek_wys":14}},
{"id":"4-spoke-clover-disc","nazwa":{"en":"4-spoke: clover disc","pl":"4 ramiona: koniczyna"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":14,"dekielek":1,"tarcza":true,"tarcza_grub":22,"tarcza_z":26,"wa_on":true,"wa_a":98,"wa_liczba":4,"wa_r":142,"wa_kat0":45,"wa_ramka":5}},
{"id":"4-spoke-curved-blades","nazwa":{"en":"4-spoke: curved blades","pl":"4 ramiona: zakręcone"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":56,"pret_gleb":28,"n_pretow":4,"skret":30,"pret_z":10,"pret_wypuk":4,"pierscien":false,"pret_szer2":72,"pret_gleb2":20,"pret_concave":16,"pret_faza":9,"piasta_stozek":14,"dekielek":2,"dekielek_wys":12}},
{"id":"4-spoke-parallel-pairs","nazwa":{"en":"4-spoke: parallel pairs","pl":"4 ramiona: pary równoległe"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":30,"pret_gleb":30,"n_pretow":4,"skret":0,"pret_z":10,"pret_wypuk":4,"pierscien_szer":30,"pierscien_grub":16,"pret_szer2":28,"pret_gleb2":22,"pret_faza":5,"piasta_stozek":14,"srodek_wsun":35,"pret_grupa":2,"pret_grupa_kat":15,"pret_grupa_typ":1,"dekielek":6,"dekielek_wys":16}},
{"id":"4-spoke-rally-cross","nazwa":{"en":"4-spoke: rally cross","pl":"4 ramiona: rajdowy krzyż"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":86,"pret_gleb":30,"n_pretow":4,"skret":0,"pret_z":10,"pret_wypuk":8,"pierscien":false,"pret_szer2":62,"pret_gleb2":26,"pret_faza":8,"piasta_stozek":14,"dekielek":1,"dekielek_sr":96,"dekielek_wys":10}},
{"id":"4-spoke-retro-windows","nazwa":{"en":"4-spoke: retro windows","pl":"4 ramiona: retro okna"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":20,"dekielek":1,"tarcza":true,"tarcza_grub":22,"tarcza_z":26,"wa_on":true,"wa_ksztalt":10,"wa_a":118,"wa_b":96,"wa_zaokr":24,"wa_liczba":4,"wa_r":146,"wa_kat0":45,"wa_ramka":5}},
{"id":"4-spoke-slot-mag","nazwa":{"en":"4-spoke: slot mag","pl":"4 ramiona: slot mag"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":16,"dekielek":1,"tarcza":true,"tarcza_grub":22,"tarcza_z":26,"wa_on":true,"wa_ksztalt":10,"wa_a":96,"wa_b":70,"wa_zaokr":30,"wa_liczba":4,"wa_r":146,"wa_kat0":45,"wa_ramka":5,"wb_on":true,"wb_a":24,"wb_liczba":4,"wb_r":166}},
{"id":"4-spoke-slotted-spokes","nazwa":{"en":"4-spoke: slotted spokes","pl":"4 ramiona: ze szczelinami"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":72,"pret_gleb":24,"n_pretow":4,"skret":0,"pret_z":10,"pret_wypuk":4,"pierscien_szer":44,"pierscien_grub":16,"sruby_typ":1,"sruby_liczba":32,"pret_szer2":64,"pret_faza":6,"piasta_stozek":14,"dekielek":1,"wa_on":true,"wa_ksztalt":3,"wa_a":86,"wa_b":18,"wa_zaokr":9,"wa_wiaz":1,"wa_r":136}},
{"id":"4-spoke-twin-spokes","nazwa":{"en":"4-spoke: twin spokes","pl":"4 ramiona: podwójne"},"autor":"WheelMadness","tagi":[],"p":{"wzor":2,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":26,"pret_gleb":28,"n_pretow":4,"skret":0,"pret_rozstaw":15,"pret_z":10,"pret_wypuk":4,"pierscien_szer":30,"pierscien_grub":12,"pret_szer2":24,"pret_gleb2":20,"pret_concave":14,"pret_faza":4,"piasta_stozek":14,"dekielek":1}},
{"id":"4-spoke-y-spokes","nazwa":{"en":"4-spoke: Y spokes","pl":"4 ramiona: Y"},"autor":"WheelMadness","tagi":[],"p":{"wzor":3,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":46,"pret_gleb":30,"n_pretow":4,"skret":0,"pret_rozstaw":34,"pret_z":10,"pret_wypuk":4,"pierscien_szer":28,"pierscien_grub":10,"pret_szer2":24,"pret_gleb2":20,"pret_concave":18,"pret_faza":5,"pret_podzial":42,"piasta_stozek":14,"dekielek":1}},
{"id":"5-double-spokes","nazwa":{"en":"5 double spokes","pl":"5 podwójnych ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":2,"piasta_grub":40,"srub_gleb":18,"pret_szer":20,"n_pretow":5,"skret":10,"pret_rozstaw":16,"pret_z":16,"pierscien_szer":52,"grad_g0":150,"grad_g1":120,"grad_s0":115,"grad_s1":103,"piasta_stozek":14}},
{"id":"5-spokes","nazwa":{"en":"5 spokes","pl":"5 ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":42,"piasta_wkles":8,"srub_gleb":18,"pret_szer":40,"pret_gleb":24,"n_pretow":5,"skret":0,"pret_z":14,"pierscien_szer":56,"grad_g0":150,"grad_g1":120,"grad_s0":130,"grad_s1":105,"piasta_stozek":14}},
{"id":"90s-100-wires-spinner-nut","nazwa":{"en":"90s: 100 wires, spinner nut","pl":"Lata 90: 100 drutów, nakrętka motylkowa"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":5,"pret_gleb":5,"pret_boki":8,"pret_r0":50,"n_pretow":50,"skret":38,"pret_z":24,"pret_wypuk":0,"pierscien_szer":16,"pierscien_grub":5,"piasta_stozek":14,"srodek_wsun":20,"dekielek":3,"dekielek_sr":128,"dekielek_wys":34}},
{"id":"90s-16-razor-blades","nazwa":{"en":"90s: 16 razor blades","pl":"Lata 90: 16 żyletek"},"autor":"WheelMadness","tagi":["90s"],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":9,"pret_gleb":56,"n_pretow":16,"skret":26,"pret_z":-8,"pret_wypuk":0,"pierscien":false,"pret_szer2":14,"pret_gleb2":30,"pret_concave":40,"pret_faza":3,"piasta_stozek":14,"concave_ksz":2,"dekielek":1,"dekielek_sr":80,"dekielek_wys":8}},
{"id":"90s-20-spokes-in-fours","nazwa":{"en":"90s: 20 spokes in fours","pl":"Lata 90: 20 ramion po cztery"},"autor":"WheelMadness","tagi":["90s"],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":13,"pret_gleb":26,"n_pretow":5,"skret":0,"pret_z":14,"pret_wypuk":0,"pierscien_szer":32,"pierscien_grub":12,"pret_szer2":14,"pret_gleb2":20,"pret_concave":6,"pret_faza":4,"piasta_stozek":14,"srodek_wsun":20,"pret_grupa":4,"pret_grupa_kat":14,"dekielek":1,"dekielek_sr":80,"dekielek_wys":7}},
{"id":"90s-3-wide-spokes","nazwa":{"en":"90s: 3 wide spokes","pl":"Lata 90: 3 szerokie ramiona"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":28,"dekielek":1,"tarcza":true,"tarcza_grub":26,"tarcza_z":27,"wa_on":true,"wa_ksztalt":10,"wa_a":212,"wa_b":104,"wa_zaokr":34,"wa_liczba":3,"wa_r":146,"wa_kat0":60,"wa_ramka":6}},
{"id":"90s-5-curved-spokes","nazwa":{"en":"90s: 5 curved spokes","pl":"Lata 90: 5 zakręconych ramion"},"autor":"WheelMadness","tagi":["90s"],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":54,"pret_gleb":32,"n_pretow":5,"skret":16,"pret_z":10,"pret_wypuk":10,"pierscien":false,"pret_szer2":66,"pret_gleb2":28,"pret_concave":12,"pret_faza":10,"grad_s0":142,"grad_s1":112,"piasta_stozek":14,"dekielek":1,"dekielek_wys":5}},
{"id":"90s-5-tubes-deep-lip","nazwa":{"en":"90s: 5 tubes, deep lip","pl":"Lata 90: 5 rur, głęboki rant"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_z":18,"pierscien_szer":22,"pierscien_grub":14,"sruby_typ":1,"sruby_liczba":40,"sruby_m":6,"prety":false,"piasta_stozek":14,"srodek_wsun":45,"dekielek":1,"tarcza":true,"tarcza_grub":12,"tarcza_z":28,"wa_on":true,"wa_a":82,"wa_gladkosc":64,"wa_liczba":5,"wa_r":145,"wa_kat0":36,"wa_ramka":9,"wa_ramka_wys":18}},
{"id":"90s-7-ovals","nazwa":{"en":"90s: 7 ovals","pl":"Lata 90: 7 owali"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"tarcza_concave":24,"dekielek":1,"tarcza":true,"tarcza_grub":20,"tarcza_z":30,"wa_on":true,"wa_ksztalt":1,"wa_a":96,"wa_b":64,"wa_gladkosc":64,"wa_liczba":7,"wa_r":148,"wa_ramka":7,"wa_ramka_wys":5}},
{"id":"90s-big-and-small-circles","nazwa":{"en":"90s: big and small circles","pl":"Lata 90: duże i małe koła"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"tarcza_concave":20,"dekielek":1,"tarcza":true,"tarcza_grub":18,"tarcza_z":30,"wa_on":true,"wa_a":84,"wa_gladkosc":64,"wa_liczba":5,"wa_r":152,"wa_kat0":36,"wa_ramka":6,"wa_ramka_wys":4,"wb_on":true,"wb_a":38,"wb_liczba":5,"wb_r":178,"wb_ramka":4}},
{"id":"90s-billet-swirl","nazwa":{"en":"90s: billet swirl","pl":"Lata 90: wir, 6 zakręconych okien"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"tarcza_concave":30,"dekielek":1,"dekielek_sr":80,"dekielek_wys":10,"tarcza":true,"tarcza_grub":26,"tarcza_z":27,"wa_on":true,"wa_ksztalt":10,"wa_a":108,"wa_b":100,"wa_zaokr":10,"wa_liczba":6,"wa_r":147,"wa_skos":48}},
{"id":"90s-diamond-mesh","nazwa":{"en":"90s diamond mesh","pl":"Diamenty lata 90"},"autor":"WheelMadness","tagi":["90s"],"p":{"piasta_grub":40,"piasta_wkles":4,"srub_gleb":18,"pret_szer":14,"n_pretow":18,"skret":40,"pret_z":16,"pierscien_szer":52,"grad_g0":150,"grad_g1":120,"grad_s0":130,"grad_s1":105,"piasta_stozek":14}},
{"id":"90s-double-mesh-two-piece","nazwa":{"en":"90s: double mesh, two-piece","pl":"Lata 90: podwójna siatka, dwuczęściowa"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":11,"pret_gleb":24,"n_pretow":10,"skret":54,"pret_z":12,"pret_wypuk":0,"pierscien_szer":28,"pierscien_grub":14,"sruby_typ":1,"sruby_liczba":35,"sruby_m":6,"pret_szer2":9,"pret_gleb2":16,"pret_concave":8,"pret_faza":3,"piasta_stozek":14,"srodek_wsun":20,"pret_grupa":2,"pret_grupa_kat":7,"dekielek":2,"dekielek_wys":16}},
{"id":"90s-drag-strip-drilled-disc","nazwa":{"en":"90s: drag strip, drilled disc","pl":"Lata 90: drag, nawiercana tarcza"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pierscien_szer":14,"pierscien_grub":22,"sruby_typ":1,"sruby_liczba":45,"sruby_m":5,"prety":false,"piasta_stozek":14,"srodek_wsun":40,"tarcza_concave":-8,"dekielek":1,"dekielek_wys":12,"tarcza":true,"tarcza_z":34,"wa_on":true,"wa_a":28,"wa_liczba":15,"wa_r":148,"wb_on":true,"wb_a":12,"wb_liczba":15,"wb_r":112,"wb_kat0":12}},
{"id":"90s-monoblock-5-small-windows","nazwa":{"en":"90s: monoblock, 5 small windows","pl":"Lata 90: monoblok, 5 małych okien"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2.5,"tarcza_concave":-14,"dekielek":1,"dekielek_sr":78,"dekielek_wys":3,"tarcza":true,"tarcza_grub":18,"tarcza_z":32,"wa_on":true,"wa_ksztalt":10,"wa_a":84,"wa_b":40,"wa_zaokr":15,"wa_liczba":5,"wa_r":170,"wa_kat0":36}},
{"id":"90s-off-road-8-windows","nazwa":{"en":"90s: off-road, 8 windows","pl":"Lata 90: terenowa, 8 okien"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"srodek_wsun":40,"dekielek":1,"dekielek_sr":88,"dekielek_wys":40,"tarcza":true,"tarcza_grub":16,"tarcza_z":32,"wa_on":true,"wa_ksztalt":10,"wa_a":78,"wa_b":62,"wa_zaokr":22,"wa_liczba":8,"wa_r":156,"wa_ramka":6,"wa_ramka_wys":5}},
{"id":"90s-parallel-pairs-deep-lip","nazwa":{"en":"90s: parallel pairs, deep lip","pl":"Lata 90: równoległe pary, głęboki rant"},"autor":"WheelMadness","tagi":["90s"],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":32,"pret_gleb":28,"n_pretow":5,"skret":0,"pret_z":10,"pret_wypuk":0,"pierscien_szer":30,"pierscien_grub":16,"sruby_typ":1,"sruby_m":7,"pret_szer2":28,"pret_gleb2":22,"pret_faza":4,"piasta_stozek":14,"srodek_wsun":32,"pret_grupa":2,"pret_grupa_kat":13,"pret_grupa_typ":1,"dekielek":1,"dekielek_wys":4}},
{"id":"90s-parallel-triples","nazwa":{"en":"90s: parallel triples","pl":"Lata 90: równoległe trójki"},"autor":"WheelMadness","tagi":["90s"],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":15,"pret_gleb":30,"n_pretow":5,"skret":0,"pret_z":8,"pret_wypuk":0,"pierscien":false,"pret_szer2":14,"pret_gleb2":20,"pret_concave":26,"pret_faza":3,"piasta_stozek":14,"srodek_wsun":15,"pret_grupa":3,"pret_grupa_kat":7,"pret_grupa_typ":1,"dekielek":1,"dekielek_wys":5}},
{"id":"90s-racing-cup-5-wide-windows","nazwa":{"en":"90s: racing cup, 5 wide windows","pl":"Lata 90: wyścigowa, 5 szerokich okien"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":5,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":34,"dekielek":1,"tarcza":true,"tarcza_grub":22,"tarcza_z":29,"wa_on":true,"wa_ksztalt":10,"wa_a":126,"wa_b":98,"wa_zaokr":30,"wa_liczba":5,"wa_r":148,"wa_kat0":36,"wa_ramka":7,"wa_ramka_wys":4}},
{"id":"90s-rally-8-v-spokes","nazwa":{"en":"90s: rally, 8 V spokes","pl":"Lata 90: rajdowa, 8 ramion V"},"autor":"WheelMadness","tagi":["90s"],"p":{"wzor":3,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":30,"pret_gleb":28,"n_pretow":8,"skret":0,"pret_rozstaw":22,"pret_z":12,"pret_wypuk":0,"pierscien_szer":26,"pierscien_grub":8,"pret_szer2":14,"pret_gleb2":20,"pret_concave":14,"pret_faza":3,"pret_podzial":0,"piasta_stozek":14,"dekielek":1}},
{"id":"90s-sawblade","nazwa":{"en":"90s: sawblade","pl":"Lata 90: piła"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":30,"dekielek":1,"dekielek_wys":8,"tarcza":true,"tarcza_grub":20,"tarcza_z":28,"wa_on":true,"wa_ksztalt":10,"wa_a":34,"wa_b":78,"wa_zaokr":8,"wa_liczba":16,"wa_r":158,"wa_skos":32}},
{"id":"90s-thick-and-thin-spokes-three-piece","nazwa":{"en":"90s: thick and thin spokes, three-piece","pl":"Lata 90: grube i cienkie ramiona, trzyczęściowa"},"autor":"WheelMadness","tagi":["90s"],"p":{"wzor":1,"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"srub_gleb":18,"pret_szer":46,"pret_gleb":28,"n_pretow":5,"skret":0,"pret_z":12,"pret_wypuk":0,"pierscien_szer":26,"pierscien_grub":16,"sruby_typ":2,"sruby_liczba":40,"sruby_m":6,"pret_szer2":36,"pret_gleb2":22,"pret_faza":5,"pret_rowek":40,"pret_rowek_gl":6,"piasta_stozek":14,"srodek_wsun":35,"zeb_liczba":5,"zeb_od":26,"zeb_do":100,"zeb_szer":26,"zeb_szer2":10,"zeb_wys":-8,"zeb_wys2":-4,"zeb_gleb":18,"dekielek":1}},
{"id":"90s-turbofan","nazwa":{"en":"90s: turbofan","pl":"Lata 90: turbowentylator"},"autor":"WheelMadness","tagi":["90s"],"p":{"srednica_cale":18,"szerokosc_j":9,"et":30,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"concave_ksz":2,"tarcza_concave":26,"zeb_skret":26,"zeb_liczba":30,"zeb_kat0":0,"zeb_od":45,"zeb_do":98,"zeb_szer":4,"zeb_szer2":7,"zeb_wys":5,"zeb_wys2":12,"dekielek":2,"dekielek_wys":22,"tarcza":true,"tarcza_z":34,"wa_on":true,"wa_ksztalt":10,"wa_a":20,"wa_b":34,"wa_zaokr":5,"wa_liczba":30,"wa_r":178,"wa_skos":10}},
{"id":"Moja felga","nazwa":{"en":"Moja felga","pl":"Moja felga"},"autor":"anonimov94","tagi":[],"p":{"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"srub_gleb":18,"pret_szer":9,"pret_gleb":19,"pret_boki":8,"pret_r0":77,"n_pretow":60,"skret":-27,"pret_z":24,"pret_wypuk":0,"pierscien_szer":23,"pierscien_grub":13.5,"sruby_typ":2,"piasta_stozek":14,"srodek_wsun":28,"tarcza_concave":-1,"faldy_szer2":63.5,"dekielek_sr":168,"dekielek_wys":20,"tarcza":true,"tarcza_z":37,"tarcza_d1":215,"wa_cel":1,"wa_a":72,"wa_b":36,"wa_zaokr":7,"wa_r":181,"wa_odstep":43,"wb_a":23,"wb_b":20,"wb_zaokr":7.5,"wb_r":238.5,"wb_odstep":43}},
{"id":"aero-disc-with-slots","nazwa":{"en":"Aero disc with slots","pl":"Aero, tarcza ze szczelinami"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":40,"srub_gleb":18,"pierscien_szer":30,"pierscien_grub":12,"prety":false,"piasta_stozek":14,"stopnie":1,"dekielek":1,"dekielek_wys":5,"tarcza":true,"tarcza_grub":10,"tarcza_z":24,"wa_on":true,"wa_ksztalt":8,"wa_a":62,"wa_b":22,"wa_obrot":35,"wa_liczba":16,"wa_r":165}},
{"id":"arches-and-ridges","nazwa":{"en":"Arches and ridges","pl":"Łuki i grzbiety"},"autor":"WheelMadness","tagi":[],"p":{"wzor":3,"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":18,"pret_szer":16,"pret_r0":50,"n_pretow":5,"skret":0,"pret_rozstaw":20,"pret_z":28,"pret_wypuk":0,"pierscien":false,"pret_szer2":10,"pret_concave":70,"pret_faza":5,"pret_podzial":62,"piasta_stozek":14,"srodek_wsun":75,"concave_ksz":3,"tarcza_concave":70,"srub_kat0":36,"dekielek":1,"dekielek_wys":12,"tarcza":true,"tarcza_grub":14,"tarcza_z":30,"wa_on":true,"wa_ksztalt":8,"wa_a":170,"wa_b":140,"wa_obrot":180,"wa_liczba":5,"wa_r":170,"wa_kat0":36,"wa_ramka":11,"wa_ramka_wys":7,"wb_on":true,"wb_ksztalt":5,"wb_a":30,"wb_b":26,"wb_obrot":180,"wb_liczba":5,"wb_r":226}},
{"id":"bolted-lattice-three-piece","nazwa":{"en":"Bolted lattice, three-piece","pl":"Krata skręcana, trzyczęściowa"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":42,"srub_gleb":18,"pret_szer":13,"pret_gleb":22,"n_pretow":16,"skret":34,"pret_z":12,"pierscien_szer":44,"pierscien_grub":20,"sruby_typ":2,"sruby_liczba":32,"sruby_m":7,"pret_szer2":10,"pret_gleb2":16,"pret_concave":6,"pret_faza":3,"grad_g0":160,"grad_g1":125,"grad_s0":140,"grad_s1":108,"piasta_stozek":14,"stopnie":1,"stopien_wys":5,"dekielek":2,"dekielek_wys":18}},
{"id":"chunky-mesh","nazwa":{"en":"Chunky mesh","pl":"Gruba siatka"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":40,"srub_gleb":18,"pret_z":16,"pierscien_szer":52,"grad_g0":150,"grad_g1":120,"grad_s0":112,"grad_s1":103,"piasta_stozek":14}},
{"id":"classic-star-deep-lip","nazwa":{"en":"Classic star, deep lip","pl":"Klasyczna gwiazda, głęboki rant"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":20,"pret_szer":52,"pret_gleb":22,"n_pretow":5,"skret":0,"pret_z":20,"pret_wypuk":0,"pierscien":false,"pret_szer2":42,"pret_concave":50,"pret_faza":6,"piasta_stozek":8,"srodek_wsun":75,"concave_ksz":5,"tarcza_concave":50,"dekielek":1,"dekielek_sr":84,"dekielek_wys":10,"tarcza":true,"tarcza_z":22,"wa_on":true,"wa_ksztalt":10,"wa_a":136,"wa_b":118,"wa_zaokr":18,"wa_liczba":5,"wa_r":186,"wa_kat0":36,"wa_ramka":5}},
{"id":"concave-6-spokes","nazwa":{"en":"Concave 6 spokes","pl":"Wklęsła, 6 ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":46,"piasta_wkles":20,"srub_gleb":18,"pret_szer":30,"pret_gleb":26,"n_pretow":6,"skret":0,"pret_z":14,"pierscien_szer":56,"grad_g0":150,"grad_g1":120,"grad_s0":130,"grad_s1":105,"piasta_stozek":14}},
{"id":"cone-spokes","nazwa":{"en":"Cone spokes","pl":"Stożkowe ramiona"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":34,"piasta_wkles":-10,"srub_gleb":10,"pret_szer":24,"pret_gleb":28,"pret_boki":24,"pret_r0":60,"n_pretow":5,"skret":0,"pret_z":8,"pret_wypuk":0,"pierscien_szer":44,"pierscien_grub":42,"pret_szer2":88,"pret_gleb2":56,"pret_concave":10,"srodek_wsun":75,"nakretki":2,"nakretki_wys":18,"srub_kat0":36}},
{"id":"deep-concave-5-y-spokes","nazwa":{"en":"Deep concave, 5 Y spokes","pl":"Głęboki concave, 5 ramion Y"},"autor":"WheelMadness","tagi":[],"p":{"wzor":3,"piasta_grub":38,"piasta_wkles":8,"srub_gleb":18,"pret_szer":44,"pret_gleb":30,"n_pretow":5,"skret":0,"pret_rozstaw":42,"pret_z":4,"pret_wypuk":0,"pierscien":false,"pret_szer2":22,"pret_gleb2":16,"pret_concave":60,"pret_faza":3,"pret_rowek":45,"pret_rowek_gl":5,"pret_podzial":35,"grad_g0":150,"grad_g1":120,"grad_s0":135,"grad_s1":108,"piasta_stozek":14,"dekielek":1,"dekielek_wys":4}},
{"id":"deep-dish-5-spokes","nazwa":{"en":"Deep dish, 5 spokes","pl":"Głęboki rant, 5 ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":38,"srub_gleb":18,"pret_szer":58,"pret_gleb":26,"n_pretow":5,"skret":0,"pret_z":4,"pret_wypuk":5,"pierscien_szer":30,"sruby_typ":1,"sruby_liczba":40,"sruby_m":7,"pret_szer2":44,"pret_gleb2":20,"pret_faza":7,"grad_g0":150,"grad_g1":118,"grad_s0":120,"grad_s1":104,"piasta_stozek":14,"stopnie":3,"dekielek":1,"dekielek_wys":8}},
{"id":"disc-10-round-holes","nazwa":{"en":"Disc: 10 round holes","pl":"Tarcza: 10 okrągłych otworów"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":38,"piasta_wkles":8,"srub_gleb":18,"prety":false,"piasta_stozek":12,"tarcza":true,"tarcza_z":20,"wa_on":true}},
{"id":"disc-curved-slots","nazwa":{"en":"Disc: curved slots","pl":"Tarcza: szczeliny po łuku"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":38,"srub_gleb":18,"prety":false,"piasta_stozek":12,"tarcza":true,"tarcza_z":20,"wa_on":true,"wa_ksztalt":9,"wa_b":14,"wa_liczba":12,"wa_r":125,"wb_on":true,"wb_ksztalt":9,"wb_a":50,"wb_b":14,"wb_liczba":16,"wb_r":175,"wb_kat0":11.25}},
{"id":"disc-grid-of-holes","nazwa":{"en":"Disc: grid of holes","pl":"Tarcza: siatka otworów"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":38,"srub_gleb":18,"prety":false,"piasta_stozek":12,"tarcza":true,"tarcza_z":20,"wa_on":true,"wa_a":16,"wa_szyk":1,"wa_liczba":9,"wa_rzedy":9,"wa_odstep":26,"wa_odstep2":26}},
{"id":"disc-spiral","nazwa":{"en":"Disc: spiral","pl":"Tarcza: spirala"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":38,"srub_gleb":18,"prety":false,"piasta_stozek":12,"tarcza":true,"tarcza_z":20,"wa_on":true,"wa_ksztalt":3,"wa_a":26,"wa_b":14,"wa_obrot":30,"wa_szyk":2,"wa_liczba":14,"wa_r":110,"wa_rzedy":2,"wa_odstep":66}},
{"id":"disc-stars","nazwa":{"en":"Disc: stars","pl":"Tarcza: gwiazdy"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":38,"srub_gleb":18,"prety":false,"piasta_stozek":12,"tarcza":true,"tarcza_z":20,"wa_on":true,"wa_ksztalt":7,"wa_a":60,"wa_b":26,"wa_boki":5,"wa_liczba":7}},
{"id":"disc-teardrops-between-spokes","nazwa":{"en":"Disc: teardrops between spokes","pl":"Tarcza: łzy między ramionami"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":42,"piasta_wkles":8,"srub_gleb":18,"pret_szer":30,"pret_gleb":26,"n_pretow":5,"skret":0,"pret_z":12,"pierscien_szer":60,"grad_g0":150,"grad_g1":120,"grad_s0":130,"grad_s1":105,"piasta_stozek":14,"tarcza":true,"tarcza_z":10,"wa_on":true,"wa_ksztalt":8,"wa_a":84,"wa_b":56,"wa_wiaz":2}},
{"id":"disc-two-rows-of-holes","nazwa":{"en":"Disc: two rows of holes","pl":"Tarcza: dwa rzędy otworów"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":38,"srub_gleb":18,"prety":false,"piasta_stozek":12,"tarcza":true,"tarcza_z":20,"wa_on":true,"wa_a":34,"wa_r":118,"wb_on":true,"wb_a":34,"wb_r":182}},
{"id":"drilled-spokes","nazwa":{"en":"Drilled spokes","pl":"Nawiercane ramiona"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":42,"srub_gleb":18,"pret_szer":42,"n_pretow":6,"skret":0,"pret_z":16,"pierscien_szer":52,"grad_g0":150,"grad_g1":120,"grad_s0":125,"grad_s1":104,"piasta_stozek":14,"wa_on":true,"wa_a":22,"wa_wiaz":1,"wa_r":112,"wa_rzedy":3,"wa_odstep":32}},
{"id":"fan-chequer-gt","nazwa":{"en":"Turbofan: chequered GT","pl":"Turbofan: szachownica GT"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_gr_wzor":5,"tf_gr_rzut":1,"tf_gr_ile":40,"tf_t1":"ENDURANCE","tf_t1_czc":2,"tf_t1_sr":190,"tf_t1_kolor":"#c8102e","tf_ile":18}},
{"id":"fan-endurance-lattice","nazwa":{"en":"Turbofan: endurance lattice","pl":"Turbofan: kratownica wyścigowa"},"autor":"RIM LAB","tagi":["turbofan"],"p":{"srednica_cale":16,"szerokosc_j":13,"et":10,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":34,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_wewn":true,"tf_wciecie":50,"tf_ile":36,"tf_l_ksztalt":3,"tf_l_kat":0,"tf_mocow":2,"tf_grub":3,"tf_l_poza":10,"tf_misa_sr":196,"tf_misa_gl":112,"tf_pierscien_sr":180,"tf_otwor":135,"tf_l_wys":95,"tf_l_wys2":60,"tf_stopka":2,"tf_sruby":5,"tf_sruby_sr":148,"tf_gr_wzor":8,"tf_gr_linia":4,"tf_kolor_tarczy":"#1b1c20","tf_kolor_wzor":"#c9a24a","tf_kolor_lop":"#8d929b","tf_kolor_nit":"#c9ccd2"}},
{"id":"fan-neon-blade","nazwa":{"en":"Turbofan: neon hex","pl":"Turbofan: neonowe sześciokąty"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_gr_wzor":1,"tf_gr_rzut":1,"tf_gr_ile":36,"tf_gr_rzedy":5,"tf_gr_linia":2,"tf_kolor_tarczy":"#0b0f14","tf_kolor_wzor":"#14324a","tf_kolor_akcent":"#22d3ee","tf_kolor_lop":"#22d3ee","tf_kolor_nit":"#e8e9ec","tf_ile":28,"tf_l_kat":35,"tf_l_luk":12,"tf_l_ksztalt":2,"tf_l_wys":10,"tf_l_wys2":30,"tf_mocow":1}},
{"id":"fan-orbit","nazwa":{"en":"Turbofan: orbit","pl":"Turbofan: orbita"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_gr_wzor":7,"tf_gr_rzut":1,"tf_gr_rzedy":6,"tf_kolor_tarczy":"#eef0f3","tf_kolor_wzor":"#3b3f46","tf_kolor_akcent":"#ff6a00","tf_kolor_lop":"#ff6a00","tf_ile":9,"tf_l_od_sr":330,"tf_l_kat":70,"tf_l_luk":20,"tf_l_wys":30,"tf_l_wys2":14,"tf_stopka":16,"tf_t1":"ORBIT","tf_t1_czc":3,"tf_t1_roz":34}},
{"id":"fan-race-silver","nazwa":{"en":"Turbofan: endurance silver","pl":"Turbofan: srebrny długodystansowy"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_l_kat":22}},
{"id":"fan-red-twin","nazwa":{"en":"Turbofan: twin spokes red","pl":"Turbofan: czerwone podwójne szprychy"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_gr_wzor":3,"tf_gr_ile":7,"tf_gr_linia":7,"tf_kolor_tarczy":"#17181c","tf_kolor_wzor":"#e8e9ec","tf_kolor_lop":"#c8102e","tf_ile":16,"tf_l_ksztalt":0}},
{"id":"fan-ring-lettering","nazwa":{"en":"Turbofan: ring lettering","pl":"Turbofan: napisy po okręgu"},"autor":"RIM LAB","tagi":["turbofan"],"p":{"srednica_cale":16,"szerokosc_j":13,"et":10,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":34,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_wewn":true,"tf_wciecie":50,"tf_ile":36,"tf_l_ksztalt":3,"tf_l_kat":14,"tf_mocow":2,"tf_grub":3,"tf_l_poza":45,"tf_l_wys":40,"tf_stopka":3,"tf_kolor_tarczy":"#f1efe8","tf_kolor_lop":"#e8e4d6","tf_t1":"RIM LAB","tf_t1_powt":2,"tf_t1_roz":30,"tf_t1_kolor":"#c8102e","tf_t2":"ENDURANCE","tf_t2_powt":2,"tf_t2_kat":90,"tf_t2_roz":30}},
{"id":"fan-rs-gold","nazwa":{"en":"Turbofan: gold cross-spoke mesh","pl":"Turbofan: złota siatka"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_gr_wzor":2,"tf_gr_ile":20,"tf_gr_linia":4,"tf_kolor_tarczy":"#c9a24a","tf_kolor_wzor":"#f2f2f2","tf_kolor_akcent":"#17181c","tf_kolor_lop":"#e8e9ec","tf_l_od_sr":340,"sruby_typ":1}},
{"id":"fan-star-reactor","nazwa":{"en":"Turbofan: star reactor","pl":"Turbofan: gwiezdny reaktor"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_gr_wzor":4,"tf_gr_ile":12,"tf_kolor_tarczy":"#232733","tf_kolor_wzor":"#8b5cf6","tf_ile":48,"tf_l_kat":12,"tf_l_wys":16,"tf_l_wys2":16,"tf_nity":2}},
{"id":"fan-stealth-cone","nazwa":{"en":"Turbofan: stealth cone","pl":"Turbofan: czarny stożek"},"autor":"WheelMadness","tagi":["turbofan"],"p":{"szerokosc_j":10,"et":25,"wzor":1,"n_pretow":5,"skret":0,"pret_szer":46,"pret_gleb":24,"piasta_grub":40,"srub_gleb":18,"piasta_stozek":14,"pcd":130,"dekielek":6,"dekielek_wys":36,"dekielek_logo":46,"dekielek_faza":4,"dekielek_wypuk":0,"turbo":true,"tf_stozek":40,"tf_ile":40,"tf_l_wys":6,"tf_l_kat":50,"tf_l_ksztalt":2,"tf_mocow":2,"tf_kolor_tarczy":"#1b1d22","tf_kolor_lop":"#2f333b","tf_kolor_nit":"#c8102e"}},
{"id":"five-windows-with-creases","nazwa":{"en":"Five windows with creases","pl":"Pięć okien z przetłoczeniami"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":16,"pierscien":false,"prety":false,"piasta_stozek":14,"srodek_wsun":70,"concave_ksz":3,"tarcza_concave":55,"faldy":5,"faldy_wys":-14,"faldy_szer":8,"faldy_szer2":100,"nakretki":1,"nakretki_wys":0,"srub_kat0":36,"dekielek":1,"dekielek_wys":12,"tarcza":true,"tarcza_z":37,"wa_on":true,"wa_ksztalt":10,"wa_a":112,"wa_b":66,"wa_zaokr":16,"wa_liczba":5,"wa_r":190,"wa_kat0":36,"wa_ramka":8,"wa_ramka_wys":6}},
{"id":"forged-six","nazwa":{"en":"Forged six","pl":"Kuta szóstka"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":46,"piasta_wkles":8,"srub_gleb":20,"pret_szer":46,"pret_gleb":28,"n_pretow":6,"skret":0,"pret_z":14,"pret_wypuk":0,"pierscien":false,"pret_szer2":40,"pret_gleb2":20,"pret_concave":16,"pret_faza":5,"grad_g0":150,"grad_g1":115,"grad_s0":135,"grad_s1":108,"piasta_stozek":14}},
{"id":"light-pairs-6-x-2","nazwa":{"en":"Light pairs, 6 x 2","pl":"Lekkie pary, 6 x 2"},"autor":"WheelMadness","tagi":[],"p":{"wzor":3,"piasta_grub":44,"piasta_wkles":8,"srub_gleb":18,"pret_szer":40,"pret_gleb":26,"n_pretow":6,"skret":0,"pret_rozstaw":27,"pret_z":14,"pret_wypuk":0,"pierscien":false,"pret_szer2":16,"pret_gleb2":18,"pret_concave":14,"pret_faza":3,"pret_podzial":0,"grad_g0":150,"grad_g1":120,"grad_s0":112,"grad_s1":104,"piasta_stozek":14}},
{"id":"moj-wzor-1","nazwa":{"en":"My design 1","pl":"Mój wzór 1"},"autor":"anonimov94","tagi":[],"p":{"wzor":1}},
{"id":"muscle-5-spokes","nazwa":{"en":"Muscle, 5 spokes","pl":"Muscle, 5 ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":38,"srub_gleb":18,"pret_szer":62,"pret_gleb":32,"n_pretow":5,"skret":0,"pret_z":0,"pret_wypuk":12,"pierscien":false,"pret_szer2":34,"pret_gleb2":24,"pret_faza":9,"grad_g0":140,"grad_g1":115,"grad_s0":118,"grad_s1":104,"piasta_stozek":14,"stopnie":1,"stopien_wys":12,"dekielek":1,"dekielek_sr":86,"dekielek_wys":16}},
{"id":"off-road-with-beadlock","nazwa":{"en":"Off-road with beadlock","pl":"Terenowa z beadlockiem"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":46,"srub_gleb":18,"pret_szer":42,"pret_gleb":28,"n_pretow":8,"skret":0,"pret_z":14,"pret_wypuk":0,"pierscien_szer":26,"pierscien_grub":14,"pret_szer2":36,"pret_gleb2":24,"pret_faza":6,"grad_g0":150,"grad_g1":118,"grad_s0":125,"grad_s1":104,"piasta_stozek":14,"dekielek":1,"dekielek_sr":84,"dekielek_wys":14,"beadlock":true,"beadlock_szer":30,"wa_on":true,"wa_ksztalt":3,"wa_a":34,"wa_b":14,"wa_zaokr":7,"wa_wiaz":1,"wa_r":172}},
{"id":"rally-12-spokes","nazwa":{"en":"Rally, 12 spokes","pl":"Rajdowa, 12 ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":42,"srub_gleb":18,"pret_szer":18,"skret":0,"pret_z":16,"pret_wypuk":0,"pierscien_szer":34,"pierscien_grub":12,"pret_szer2":28,"pret_faza":3,"grad_g0":160,"grad_g1":125,"grad_s0":140,"grad_s1":108,"piasta_stozek":14,"dekielek":1,"dekielek_wys":5}},
{"id":"rc-52-mm-2-rows-of-holes","nazwa":{"en":"RC 52 mm: 2 rows of holes","pl":"RC 52 mm: 2 rzędy otworów"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":5,"pret_gleb":3,"pret_r0":8,"n_pretow":5,"skret":0,"pret_z":-1.5,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"prety":false,"tarcza":true,"wa_on":true,"wa_a":3.6,"wa_b":4,"wa_zaokr":1,"wa_gladkosc":24,"wa_liczba":6,"wa_r":14.5,"wb_on":true,"wb_a":3.6,"wb_b":3.6,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":12,"wb_r":19.5,"wb_kat0":15}},
{"id":"rc-52-mm-5-round-holes","nazwa":{"en":"RC 52 mm: 5 round holes","pl":"RC 52 mm: 5 okrągłych otworów"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":5,"pret_gleb":3,"pret_r0":8,"n_pretow":5,"skret":0,"pret_z":-1.5,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"prety":false,"tarcza":true,"wa_on":true,"wa_a":6,"wa_b":4,"wa_zaokr":1,"wa_gladkosc":24,"wa_liczba":5,"wa_r":16.5,"wb_a":3,"wb_b":3,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":10,"wb_r":19}},
{"id":"rc-52-mm-5-spokes-drift","nazwa":{"en":"RC 52 mm: 5 spokes (drift)","pl":"RC 52 mm: 5 ramion (drift)"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":5,"pret_gleb":3,"pret_r0":8,"n_pretow":5,"skret":0,"pret_z":-1.5,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"wa_a":6,"wa_b":4,"wa_zaokr":1,"wa_gladkosc":24,"wa_liczba":5,"wa_r":16.5,"wb_a":3,"wb_b":3,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":10,"wb_r":19}},
{"id":"rc-52-mm-7-thin-spokes","nazwa":{"en":"RC 52 mm: 7 thin spokes","pl":"RC 52 mm: 7 cienkich ramion"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":2.6,"pret_gleb":3,"pret_r0":8,"n_pretow":7,"skret":10,"pret_z":-1.5,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"wa_a":6,"wa_b":4,"wa_zaokr":1,"wa_gladkosc":24,"wa_liczba":5,"wa_r":16.5,"wb_a":3,"wb_b":3,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":10,"wb_r":19}},
{"id":"rc-52-mm-solid-disc-12-mm-hex","nazwa":{"en":"RC 52 mm: solid disc, 12 mm hex","pl":"RC 52 mm: pełna tarcza, hex 12"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":5,"pret_gleb":3,"pret_r0":8,"n_pretow":5,"skret":0,"pret_z":-1.5,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"prety":false,"tarcza":true,"wa_a":6,"wa_b":4,"wa_zaokr":1,"wa_gladkosc":24,"wa_liczba":5,"wa_r":16.5,"wb_a":3,"wb_b":3,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":10,"wb_r":19}},
{"id":"rc-52-mm-stars","nazwa":{"en":"RC 52 mm: stars","pl":"RC 52 mm: gwiazdy"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":5,"pret_gleb":3,"pret_r0":8,"n_pretow":5,"skret":0,"pret_z":-1.5,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"prety":false,"tarcza":true,"wa_on":true,"wa_ksztalt":7,"wa_a":7,"wa_b":3,"wa_boki":5,"wa_zaokr":1,"wa_gladkosc":24,"wa_liczba":5,"wa_r":17,"wb_a":3,"wb_b":3,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":10,"wb_r":19}},
{"id":"rc-52-mm-teardrops-between-spokes","nazwa":{"en":"RC 52 mm: teardrops between spokes","pl":"RC 52 mm: łzy między ramionami"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":3,"pret_gleb":3,"pret_r0":8,"n_pretow":5,"skret":0,"pret_z":0,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"tarcza":true,"wa_on":true,"wa_ksztalt":8,"wa_a":7,"wa_b":5,"wa_zaokr":1,"wa_gladkosc":24,"wa_wiaz":2,"wa_liczba":5,"wa_r":16.5,"wb_a":3,"wb_b":3,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":10,"wb_r":19}},
{"id":"rc-52-mm-turbine","nazwa":{"en":"RC 52 mm: turbine","pl":"RC 52 mm: turbina"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"typ":1,"pret_szer":4,"pret_gleb":2.4,"pret_r0":8,"n_pretow":9,"skret":60,"pret_z":-1.2,"pret_wypuk":0,"pierscien":false,"segmenty":96,"np":16,"wa_a":6,"wa_b":4,"wa_zaokr":1,"wa_gladkosc":24,"wa_liczba":5,"wa_r":16.5,"wb_a":3,"wb_b":3,"wb_zaokr":0.5,"wb_gladkosc":16,"wb_liczba":10,"wb_r":19}},
{"id":"round-wire-mesh","nazwa":{"en":"Round wire mesh","pl":"Siatka z okrągłych prętów"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":38,"srub_gleb":18,"pret_szer":10,"pret_gleb":10,"pret_boki":24,"n_pretow":14,"skret":50,"pret_z":20,"pierscien_szer":44,"grad_g0":160,"grad_g1":120,"grad_s0":150,"grad_s1":115,"piasta_stozek":14}},
{"id":"sharp-forks-deep-lip","nazwa":{"en":"Sharp forks, deep lip","pl":"Ostre widełki, głęboki rant"},"autor":"WheelMadness","tagi":[],"p":{"wzor":3,"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":18,"pret_szer":52,"pret_gleb":30,"n_pretow":5,"skret":0,"pret_rozstaw":36,"pret_z":10,"pret_wypuk":0,"pierscien_szer":26,"pierscien_grub":22,"sruby_typ":1,"sruby_liczba":20,"sruby_m":6,"sruby_grupa":2,"sruby_grupa_kat":9,"pret_szer2":16,"pret_gleb2":18,"pret_concave":35,"pret_faza":6,"pret_podzial":28,"grad_g0":130,"grad_g1":110,"grad_s0":125,"grad_s1":105,"piasta_stozek":14,"srodek_wsun":75,"concave_ksz":4,"nakretki":1,"dekielek":1}},
{"id":"slotted-spokes-two-piece","nazwa":{"en":"Slotted spokes, two-piece","pl":"Ramiona ze szczelinami, dwuczęściowa"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":42,"srub_gleb":18,"pret_szer":38,"n_pretow":7,"skret":12,"pret_z":16,"pierscien_szer":52,"sruby_typ":1,"sruby_liczba":35,"grad_g0":150,"grad_g1":120,"grad_s0":125,"grad_s1":104,"piasta_stozek":14,"wa_on":true,"wa_ksztalt":3,"wa_a":80,"wa_b":14,"wa_zaokr":7,"wa_wiaz":1,"wa_r":145}},
{"id":"split-spokes-deep-lip","nazwa":{"en":"Split spokes, deep lip","pl":"Rozdwojone ramiona, głęboki rant"},"autor":"WheelMadness","tagi":[],"p":{"wzor":3,"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":18,"pret_szer":54,"pret_gleb":28,"n_pretow":5,"skret":0,"pret_rozstaw":29,"pret_z":12,"pret_wypuk":0,"pierscien":false,"pret_szer2":24,"pret_gleb2":20,"pret_concave":45,"pret_faza":4,"pret_rowek":36,"pret_rowek_gl":5,"pret_podzial":16,"grad_g0":130,"grad_g1":110,"grad_s0":120,"grad_s1":105,"piasta_stozek":14,"srodek_wsun":75,"concave_ksz":4,"nakretki":1,"nakretki_wys":4,"dekielek":1,"dekielek_wys":5}},
{"id":"stance","nazwa":{"en":"Stance","pl":"Stance"},"autor":"anonimov94","tagi":[],"p":{"n_pretow":5,"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12}},
{"id":"star-over-kidney-windows","nazwa":{"en":"Star over kidney windows","pl":"Gwiazda z nerkami"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":18,"pret_szer":32,"pret_gleb":22,"pret_r0":36,"n_pretow":5,"skret":0,"pret_z":32,"pret_wypuk":0,"pierscien":false,"pret_szer2":26,"pret_concave":60,"pret_faza":8,"piasta_stozek":14,"srodek_wsun":75,"concave_ksz":5,"tarcza_concave":60,"zeb_liczba":5,"zeb_od":29,"zeb_do":52,"zeb_szer":18,"zeb_szer2":11,"zeb_wys":7,"zeb_wys2":5,"zeb_gleb":3,"nakretki":2,"nakretki_wys":12,"srub_kat0":36,"dekielek":1,"dekielek_wys":16,"tarcza":true,"tarcza_grub":10,"tarcza_z":36,"wa_on":true,"wa_ksztalt":9,"wa_a":112,"wa_b":68,"wa_liczba":5,"wa_r":194,"wa_kat0":36,"wa_ramka":9,"wa_ramka_wys":6}},
{"id":"three-piece-mesh-40-bolts","nazwa":{"en":"Three-piece: mesh, 40 bolts","pl":"Trzyczęściowa: siatka, 40 śrub"},"autor":"WheelMadness","tagi":[],"p":{"piasta_grub":40,"srub_gleb":18,"pret_szer":12,"pret_gleb":18,"n_pretow":14,"skret":45,"pret_z":16,"pierscien_szer":52,"sruby_typ":2,"sruby_liczba":40,"sruby_m":7,"grad_g0":160,"grad_g1":125,"grad_s0":140,"grad_s1":108,"piasta_stozek":14}},
{"id":"turbine-wide-blades","nazwa":{"en":"Turbine, wide blades","pl":"Turbina, szerokie łopaty"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":42,"srub_gleb":18,"pret_szer":20,"pret_gleb":22,"n_pretow":10,"skret":38,"pret_z":16,"pret_wypuk":0,"pierscien":false,"pret_szer2":40,"pret_gleb2":14,"pret_concave":16,"pret_faza":3,"grad_g0":170,"grad_g1":125,"grad_s0":130,"grad_s1":105,"piasta_stozek":14,"dekielek":1}},
{"id":"turbine","nazwa":{"en":"Turbine","pl":"Turbina"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":38,"piasta_wkles":10,"srub_gleb":18,"pret_szer":26,"pret_gleb":14,"n_pretow":9,"skret":60,"pret_z":18,"pierscien_szer":48,"grad_g0":180,"grad_g1":130,"grad_s0":112,"grad_s1":103,"piasta_stozek":14}},
{"id":"two-piece-5-spokes-30-bolts","nazwa":{"en":"Two-piece: 5 spokes, 30 bolts","pl":"Dwuczęściowa: 5 ramion, 30 śrub"},"autor":"WheelMadness","tagi":[],"p":{"wzor":1,"piasta_grub":42,"piasta_wkles":8,"srub_gleb":18,"pret_szer":40,"pret_gleb":24,"n_pretow":5,"skret":0,"pret_z":14,"pierscien_szer":56,"sruby_typ":1,"grad_g0":150,"grad_g1":120,"grad_s0":130,"grad_s1":105,"piasta_stozek":14}},
{"id":"wide-blades-with-spikes","nazwa":{"en":"Wide blades with spikes","pl":"Szerokie pióra z kolcami"},"autor":"WheelMadness","tagi":[],"p":{"srednica_cale":22,"szerokosc_j":12.5,"et":65,"studnia_gleb":13,"rant_wys":12,"piasta_grub":40,"piasta_wkles":0,"srub_gleb":18,"pierscien":false,"prety":false,"piasta_stozek":14,"srodek_wsun":75,"concave_ksz":3,"tarcza_concave":60,"zeb_liczba":5,"zeb_od":74,"zeb_do":100,"zeb_szer":1,"zeb_szer2":20,"zeb_wys":0,"zeb_wys2":12,"zeb_gleb":8,"dekielek":1,"tarcza":true,"tarcza_grub":14,"tarcza_z":34,"wa_on":true,"wa_ksztalt":10,"wa_a":140,"wa_b":156,"wa_zaokr":24,"wa_liczba":5,"wa_r":171,"wa_kat0":36,"wa_ramka":9,"wa_ramka_wys":5}},
{"id":"wzor #2","nazwa":{"en":"wzor #2","pl":"wzor #2"},"autor":"anonimov94","tagi":[],"p":{"srednica_cale":22,"szerokosc_j":12.5,"et":9,"studnia_gleb":13,"rant_wys":12,"piasta_grub":46,"srub_gleb":18,"n_pretow":5,"pret_z":12,"pierscien_szer":64,"prety":false,"grad_g0":150,"grad_g1":120,"grad_s0":115,"grad_s1":103,"piasta_stozek":15,"tarcza_concave":110,"zeb_liczba":3,"zeb_kat0":35,"zeb_od":24,"zeb_do":100,"zeb_szer":116,"zeb_szer2":24.5,"zeb_wys":43,"zeb_wys2":3,"zeb_gleb":33,"nakretki":1,"dekielek":5,"dekielek_wys":22,"dekielek_nakr":60,"dekielek_zaokr":2,"dekielek_wypuk":0,"dekielek_faza":5,"dekielek_zbiez":0,"dekielek_logo":62,"dekielek_logo_gl":9,"dekielek_obrot":95,"dk5_ile":12,"dk5_przes":false,"dk5_od_sr":59,"dk5_do_sr":105.5,"dk5_zebro":0.9,"dk5_sciana":2.1,"dk5_zaokr_kom":1.6,"dk5_gleb":1.6,"dk5_rowek":0.05,"dk5_rzad":false,"dk5_fala":false,"dk5_fala_gl":0.2,"tarcza":true,"tarcza_grub":19,"tarcza_z":-14,"wa_on":true,"wa_ksztalt":9,"wa_a":115.5,"wa_b":176.5,"wa_liczba":3,"wa_r":170,"wa_kat0":215,"wb_cel":2,"wb_ksztalt":2,"wb_a":127.5,"wb_b":15.5,"wb_wiaz":1,"wb_liczba":73,"wb_r":183}},
{"id":"y-mesh-two-piece","nazwa":{"en":"Y mesh, two-piece","pl":"Siatka Y, dwuczęściowa"},"autor":"WheelMadness","tagi":[],"p":{"wzor":4,"piasta_grub":42,"srub_gleb":18,"pret_szer":24,"pret_gleb":24,"n_pretow":10,"skret":0,"pret_rozstaw":14,"pret_z":10,"pret_wypuk":0,"pierscien_szer":36,"pierscien_grub":17,"sruby_typ":1,"sruby_m":7,"pret_szer2":11,"pret_gleb2":16,"pret_concave":10,"pret_faza":3,"pret_podzial":42,"grad_g0":150,"grad_g1":120,"grad_s0":130,"grad_s1":105,"piasta_stozek":14,"stopnie":1,"stopien_wys":5,"dekielek":1,"dekielek_wys":8}}
]};

;
// Adapter between the original WheelMadness generator and Studio. No network or game integration.
(function(root){
  'use strict';
  if(typeof module!=='undefined' && module.exports) {
    root.earcut=require('./wheelmadness/lib/earcut.min.js');
    for(const file of ['wheelgen','params','turbofan','catalog','styles']) require('./wheelmadness/'+file+'.js');
  }
  const W=root.WheelGen, base=W.defaults();
  const groups=root.FELGI_PARAMS.GROUPS.filter(g=>!['typ','rc','gra','auto_szer','zaw'].includes(g.id));
  const shared={srednica_cale:'diameter',szerokosc_j:'width',et:'et',n_pretow:'spokes',skret:'twist',srodek_wsun:'dish'};
  const controls=new Map(groups.flatMap(g=>g.items.map(it=>[it.k,it])));
  const own=(o,k)=>Object.hasOwn(o,k);
  function config(p) {
    const o={...base,...(p.wheel??p.fan)};
    for(const [k,key] of Object.entries(shared)) o[k]=p[key];
    return o;
  }
  function select(src) {
    const result={};
    for(const [k,it] of controls) if(!own(shared,k)&&own(src,k)) {
      const v=src[k];
      result[k]=it.t==='bool'&&(v===0||v===1)?!!v:v;
    }
    return result;
  }
  function validate(p,check) {
    const w=p.wheel;
    check(w && typeof w==='object'&&!Array.isArray(w)&&p.design===undefined,'Oczekiwano jednego generatora felgi.');
    for(const [k,v] of Object.entries(w)) {
      const it=controls.get(k);
      check(it&&!own(shared,k),'Nieznane pole WheelMadness: '+k);
      if(v===base[k]) continue; // includes automatic zeros in the centre cap
      const ok=it.t==='bool'?typeof v==='boolean':
        it.t==='text'?typeof v==='string' && v.length<=128 && !/[\x00-\x1f]/.test(v):
        it.t==='color'?typeof v==='string' && /^#[0-9a-f]{6}$/i.test(v):
        it.t==='sel'?Number.isInteger(v)&&v>=0&&v<it.o.length:
        it.r && Number.isFinite(v) && v>=it.r[0] && v<=it.r[1] &&
        (!/(?:liczba|rzedy|_ile|_boki|_powt|^segmenty$|^np$|^pret_grupa$|^tf_nity$|^tf_sruby$)/.test(k)||Number.isInteger(v));
      check(ok,'WheelMadness · niepoprawne pole '+it.pl+' ('+k+').');
    }
    const o=config(p);
    const paths=o.n_pretow*o.pret_grupa*[2,1,2,3,6][o.wzor];
    check(!o.prety || paths*o.np*Math.max(o.pret_boki, o.pret_rowek?12:4)<=320000,
      'Zbyt złożona siatka. Zmniejsz liczbę ramion, boków lub podziałów.');
    for(const k of ['wa','wb']) check(!o[k+'_on'] || o[k+'_liczba']*o[k+'_rzedy']*o[k+'_gladkosc']<=24000,
      'Zbyt gęste cięcie. Zmniejsz liczbę otworów, rzędów lub gładkość.');
  }
  function apply(p,params,keepSize=false) {
    const q={...p,wheel:select(params)};
    delete q.design;
    delete q.fan;
    for(const [k,key] of Object.entries(shared)) {
      if(keepSize && ['width','diameter','et'].includes(key)) continue;
      q[key]=params[k]??base[k];
    }
    return q;
  }
  function style(p,patch,turbo) {
    if(turbo&&!p.wheel) return {...p,fan:{...patch,turbo:true}};
    const q=p.wheel?{...p,wheel:{...p.wheel}}:apply(p,{wzor:1,skret:p.twist,n_pretow:p.spokes,srodek_wsun:p.dish},true);
    const re=turbo?/^(turbo$|tf_)/:/^(dk\d_|dekielek)/;
    for(const k of Object.keys(q.wheel)) if(re.test(k)) delete q.wheel[k];
    Object.assign(q.wheel,patch);
    if(turbo) q.wheel.turbo=true;
    return q;
  }
  const mats={barrel:12,hub:4,bars:0,ring:1,disc:0,extra:4,bolts:3,fan:13,vanes:14,rivets:15};
  function build(p) {
    const o=config(p);
    // Keep Studio's mounting datum. WheelGen subtracts both the inset and
    // extra rear stock from its input ET. Cancel stock, bend the web instead.
    const P=W.build({...o,...(!p.wheel?{prety:false,pierscien:false}:{}),et:p.et+o.piasta_tyl,srodek_wsun:0});
    const start=Math.max(o.piasta_srednica/2,o.pcd/2+o.srub_stozek/2+11,o.otwor/2+20)+o.piasta_stozek;
    const span=p.diameter*12.7-o.grubosc-start;
    if(p.dish && span>0) for(const key of ['bars','disc']) for(const v of P[key].p) {
      const t=(Math.hypot(v[0],v[2]-P.RF)-start)/span;
      if(t>0 && t<1) v[1]+=p.dish*Math.sin(Math.PI*t)**2;
    }
    return {P,o};
  }
  function append(P,{point,tri},fanOnly=false) {
    // Undo WheelGen's display transform [x,-z,y+RF], preserving winding.
    for(const [key,material] of Object.entries(mats)) {
      if(fanOnly && material<13) continue;
      const {p,f}=P[key];
      if(!f.length) continue;
      const ids=p.map(([x,y,z])=>point(x,z-P.RF,-y));
      for(let j=0;j<f.length;j+=3) tri(ids[f[j]],ids[f[j+1]],ids[f[j+2]],material);
    }
  }
  function sticker(p,cut=true) {
    const {o,P}=build(p);
    if(!P.turbo) throw Error('Najpierw włącz turbofan.');
    if(cut && o.tf_stozek) throw Error('Naklejka 1:1 wymaga płaskiej tarczy. Ustaw stożek na 0.');
    return root.Turbofan.svg(o,P.turbo,{linie:cut});
  }
  function file(p,fan) {
    const {P}=build(p);
    const bytes=fan?W.exportStlTurbo(P,1):W.exportStlDekielek(P,1);
    if(!bytes) throw Error(fan?'Najpierw włącz turbofan.':'Najpierw dodaj dekielek.');
    return new Uint8Array(bytes);
  }
  const api={base,groups,controls,shared,select,config,validate,apply,style,build,append,sticker,file,
    catalog:root.WheelCatalog.felgi,styles:root.WheelStyles};
  root.RimWheel=api;
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
})(globalThis);

;
// RIM LAB · optional E0 parametric face. Local dimensions in mm, angles in degrees.
(function(root) {
  'use strict';
  const pi=Math.PI, turn=2*pi, deg=pi/180;
  const mix=(a,b,t)=>a+(b-a)*t;
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  const types=['Ramiona','Widełki Y','Podwójne','Siatka','Stal · otwory','Turbina','Tarcza aero','Pełny dysk','Własny obrys'];
  const paints=['Tytan','Grafit','Brąz','Złoto','Biel rajdowa','Czerń','Czerwień','Niebieski','Miedź','Oliwka'];
  const rgb=[[177,186,202],[77,86,100],[172,117,72],[226,178,89],[239,242,248],[49,53,62],
    [200,45,57],[49,106,182],[212,108,62],[129,139,112]];
  const fields=[
    ['type','Konstrukcja','',0,8,1,0,types],
    ['root','Szerokość u nasady','%',6,96,1,52],
    ['waist','Szerokość w środku','%',4,96,1,26],
    ['tip','Szerokość końca','%',5,96,1,33],
    ['split','Początek rozwidlenia','%',5,90,1,42],
    ['gap','Rozwarcie pary','%',8,85,1,56],
    ['rows','Rzędy rombów','',1,5,1,3],
    ['start','Początek okna','%',1,75,1,18],
    ['length','Długość wolnej strefy','%',8,100,1,86],
    ['round','Kształt okna','%',0,100,1,55],
    ['curve','Wygięcie w planie','°',-50,50,1,0],
    ['phase','Obrót tarczy','°',-180,180,1,0],
    ['arch','Łuk osiowy','mm',-70,70,1,5],
    ['depth','Grubość ramienia','mm',4,60,1,16],
    ['rib','Żebro / kanał','mm',-12,16,.5,2],
    ['bank','Pochylenie łopatki','mm',-32,32,1,0],
    ['offset','Głębokość rantu','mm',0,160,1,10],
    ['rimBand','Pas zewnętrzny','%',5,24,1,10],
    ['steps','Profil rantu','',0,2,1,1,['Gładki','Stopień','Dwa stopnie']],
    ['rivets','Śruby obwodowe','',0,64,1,0],
    ['fastSize','Łeb śruby','mm',3,13,.5,7],
    ['pad','Poszerzenie piasty','%',0,65,1,4],
    ['lugs','Otwory (0 = centralne)','',0,10,1,5],
    ['pcd','Rozstaw PCD','mm',60,250,.1,112],
    ['bore','Otwór centralny','mm',20,160,.1,66.6],
    ['bolt','Otwór śruby','mm',6,32,.5,14],
    ['clock','Obrót otworów','°',-180,180,1,0],
    ['padZ','Grubość piasty','mm',8,65,1,23],
    ['paint','Lico','',0,9,1,0,paints],
    ['lipPaint','Rant','',0,9,1,0,paints],
    ['trim','Detale','',0,9,1,3,paints]
  ];
  const initial=Object.fromEntries(fields.map(([k,,,,,,v])=>[k,v]));
  function validate(p,m,check) {
    const d=p.design;
    check(d && typeof d==='object' && !Array.isArray(d),'Niepoprawny projekt tarczy.');
    for(const k of Object.keys(d))
      check(Object.hasOwn(initial,k)||k==='nodes','Nieznany parametr tarczy.');
    for(const [k,label,,lo,hi,,,list] of fields) {
      const v=d[k];
      check(Number.isFinite(v) && v>=lo && v<=hi && (!(list||['lugs','rivets','rows'].includes(k))||Number.isInteger(v)),
        label+' poza zakresem '+lo+'–'+hi+'.');
    }
    check(!d.lugs || d.lugs>=3,'Wybierz 0 (centralne) albo 3–10 otworów.');
    if(d.lugs) {
      check(d.pcd>=d.bore+1.4*d.bolt+6,'PCD za małe względem otworu centralnego i gniazd śrub.');
      check(d.pcd*Math.sin(pi/d.lugs)>1.4*d.bolt+4,'Gniazda śrub zachodzą na siebie.');
    }
    const a=layout(p,m);
    check(a.inner+12<a.outer,'Za mało miejsca między piastą i rantem. Zmniejsz PCD, otwór lub pas zewnętrzny.');
    check(d.offset<m.rimWidth-.16*a.scale,'Rant zbyt głęboki dla tej szerokości.');
    if(d.rivets) {
      check(d.rivets>=3 && d.fastSize+2<a.band && a.pitch*2*Math.sin(pi/d.rivets)>d.fastSize+2,
        'Dla śrub obwodowych wybierz szerszy pas, mniej śrub lub mniejsze łby.');
    }
    if(d.nodes!==undefined || d.type===8) {
      check(Array.isArray(d.nodes) && d.nodes.length===9,'Oczekiwano 9 przekrojów ramienia.');
      for(const row of d.nodes)
        check(Array.isArray(row)&&row.length===3&&row.every(Number.isFinite)&&Math.abs(row[0])<=75&&
          row[1]>=3&&row[1]<=96&&Math.abs(row[2])<=80,'Poza zakresem edytora obrysu.');
    }
  }
  function layout(p,m) {
    const d=p.design, R=m.rimDiameter/2,H=m.rimWidth/2, scale=Math.min(R,m.rimWidth*.8);
    const hub=p.et, end=H-.068*scale-d.offset;
    const min=d.lugs?d.pcd/2+.7*d.bolt+6:d.bore/2+10;
    const outer=R*(1-d.rimBand/100), inner=mix(min,outer-12,d.pad/100);
    const band=.98*R-outer;
    const land=Math.min(3,(outer-inner)*.06);
    return {R,H,scale,inner,outer,land,band,pitch:outer+band/2,hub,end,front:hub+d.padZ};
  }
  const interpolated=(nodes,t)=>{
    const x=t*(nodes.length-1),i=Math.min(Math.floor(x),nodes.length-2);
    return nodes[i].map((v,j)=>mix(v,nodes[i+1][j],x-i));
  };
  // Each sector has one main window and an optional central window.
  // Widths are fractions of one pitch, independent of the number of copies.
  function shape(p,t) {
    const d=p.design, wave=Math.sin(pi*t), step=360/p.spokes;
    const ease=x=>.5-.5*Math.cos(pi*x);
    let width=(t<.5?mix(d.root,d.waist,ease(2*t)):mix(d.waist,d.tip,ease(2*t-1)))/100;
    let shift=0, relief=0, hole=.22*width, open=t>.018&&t<.982, cut=false;
    const s=d.split/100;
    if(d.type===1||d.type===2) {
      const a=d.type===1?s:.028, u=clamp((t-a)/(.975-a),0,1);
      cut=t>a&&t<.975;
      hole=width*d.gap/100*(d.type===1?.06+.94*u**.68:.93);
    } else if(d.type===3) {
      const q=t*d.rows;
      const diamond=x=>Math.abs(2*(x-Math.floor(x)) - 1);
      const f=diamond(q),h=1-f,b=.91*(1-width);
      width=1-b*Math.max(.055,1-f);
      hole=b*Math.max(.055,1-h);
      open=f<.87;
      cut=h<.87 && t>.018 && t<.982;
    } else if(d.type===4||d.type===6) {
      const a=d.type===6?.35+.5*d.start/100:d.start/100, reach=(.98-a)*d.length/100;
      const x=Math.abs(2*clamp((t-a)/reach,0,1)-1), e=1+4*d.round/100;
      const amp=Math.max(.08,Math.pow(1-Math.pow(x,e),1/e));
      width=1-(1-width)*amp;
      open=t>a && t<a+reach;
    } else if(d.type===7) {
      open=false;
    } else if(d.type===8) {
      const node=interpolated(d.nodes,t);
      shift=node[0];width=node[1]/100;relief=node[2];
    }
    if(d.type!==1 && d.type!==2 && d.type!==3) hole=.22*width;
    const blade=d.type===5?step*.24*t*t:0;
    const angle=90+d.phase+p.twist*t+d.curve*wave+shift*step/100+blade;
    return {angle,width,hole,open,cut,relief};
  }
  function toNodes(p) {
    return Array.from({length:9},(_,i)=>[0,+(shape(p,i/8).width*100).toFixed(2),0]);
  }
  const FACE=0, EDGE=1,DARK=2,GOLD=3,SATIN=4,BLACK=5,CUT=6,LIP=12;
  function build(p,m,{point,polar,quad,tri,join,rc}) {
    const d=p.design, n=p.spokes, step=turn/n, a=layout(p,m);
    const {R,H,scale:S,inner,outer,front,hub,end}=a;
    const ring=(r,z,count,phase=0)=>Array.from({length:count},(_,i)=>polar(r,phase+i*turn/count,z));
    const reverse=f=>(i,j,k,c)=>f(i,k,j,c);
    // Bridge loops of different resolution without duplicated vertices.
    // Rays in each ring are in increasing order, with an unwrapped seam.
    function bridge(A,B,material,back=false) {
      const f=back?reverse(tri):tri;
      const na=A.v.length, nb=B.v.length;
      const mod=(i,n)=>(i%n+n)%n;
      const angle=(s,i)=>s.rays[mod(i,s.v.length)]+turn*Math.floor(i/s.v.length);
      const at=(s,i)=>s.v[mod(i,s.v.length)];
      let j=Math.floor((angle(A,0)-angle(B,0))/turn)*nb;
      while(angle(B,j+1)<angle(A,0)) j++;
      if(angle(A,0)-angle(B,j)>angle(B,j+1)-angle(A,0)) j++;
      const last=j+nb;
      for(let i=0;i<na||j<last;) {
        const x=at(A,i),y=at(B,j);
        if(i<na && (j===last || angle(A,i+1)-angle(B,j)<angle(B,j+1)-angle(A,i))) {
          f(x,y,at(A,++i),material);
        } else f(x,y,at(B,++j),material);
      }
    }
    const level=(r,z,rays)=>({v:rays.map(t=>polar(r,t,z)),rays});
    const uniform=(count,phase=0)=>Array.from({length:count},(_,i)=>phase+turn*i/count);
    // A circular recess is surrounded by a narrow star-shaped sector.
    // Remaining arcs join neighbouring patches on the same pair of rings.
    function features(count,phase,pitch,size,z,back) {
      const boss=back===undefined, mouth=size*(boss?.5:.7);
      const alpha=Math.asin((mouth+.45)/pitch);
      const div=boss?5:12, rest=Math.max(2,Math.ceil((turn/count-2*alpha)/.045));
      const rays=[];
      for(let k=0;k<count;k++) {
        const center=phase+k*turn/count;
        for(let i=0;i<div;i++) rays.push(center-alpha+2*alpha*i/div);
        for(let i=0;i<rest;i++) rays.push(center+alpha+(turn/count-2*alpha)*i/rest);
      }
      const inside=pitch-mouth-(boss?.65:1),outside=pitch+mouth+(boss?.65:1);
      const buildRings=(height,down)=>{
        const lo=level(inside,height,rays),hi=level(outside,height,rays);
        for(let k=0;k<count;k++) for(let i=k*(div+rest)+div;i<(k+1)*(div+rest);i++) {
          const j=(i+1)%rays.length;
          if(down) quad(lo.v[j],hi.v[j],hi.v[i],lo.v[i],SATIN);
          else quad(lo.v[i],hi.v[i],hi.v[j],lo.v[j],boss?LIP:FACE);
        }
        return [lo,hi];
      };
      const top=buildRings(z,false),bottom=boss?null:buildRings(back,true);
      for(let k=0;k<count;k++) {
        const theta=phase+k*turn/count, cx=pitch*Math.cos(theta), cy=pitch*Math.sin(theta);
        const ids=Array.from({length:div+1},(_,i)=>k*(div+rest)+i);
        const boundary=([lo,hi])=>[...ids.map(i=>hi.v[i]),...ids.map(i=>lo.v[i]).reverse()];
        const angles=ids.map(i=>rays[i]);
        const directions=[...angles.map(t=>[outside,t]),...angles.reverse().map(t=>[inside,t])]
          .map(([r,t])=>Math.atan2(r*Math.sin(t-theta),r*Math.cos(t-theta)-pitch));
        for(let i=1;i<directions.length;i++) if(directions[i]<directions[i-1]) directions[i]+=turn;
        const round=uniform(boss?16:48);
        const circle=(r,h)=>round.map(t=>point(cx+r*Math.cos(theta+t),cy+r*Math.sin(theta+t),h));
        const seat=circle(mouth,z);
        bridge({v:seat,rays:round},{v:boundary(top),rays:directions},boss?LIP:FACE);
        if(boss) {
          const collar=circle(mouth*.84,z+size*.24),cap=circle(mouth*.64,z+size*.33);
          join(collar,seat,DARK);join(cap,collar,EDGE);
          const center=point(cx,cy,z+size*.33);
          cap.forEach((v,i)=>tri(center,v,cap[(i+1)%cap.length],GOLD));
        } else {
          const low=circle(size/2,back),high=circle(size/2,z-Math.min(size*.26,d.padZ*.55));
          bridge({v:low,rays:round},{v:boundary(bottom),rays:directions},SATIN,true);
          join(low,high,BLACK);join(high,seat,CUT);
        }
      }
      return {top,bottom};
    }
    const loop=(r,z)=>level(r,z,uniform(144));
    const bore=d.bore/2;
    const hubTop=loop(inner,front),hubBase=loop(inner,hub);
    const center=loop(bore,hub), throat=loop(bore,front-1.6),collar=loop(bore+1.8,front);
    join(center.v,throat.v,BLACK);join(throat.v,collar.v,GOLD);
    if(rc){
      bridge(collar,hubTop,FACE);bridge(center,hubBase,SATIN,true);
    } else if(d.lugs) {
      const {top,bottom}=features(d.lugs,pi/2+d.clock*deg,d.pcd/2,d.bolt,front,hub);
      bridge(collar,top[0],FACE);bridge(top[1],hubTop,FACE);
      bridge(center,bottom[0],SATIN,true);bridge(bottom[1],hubBase,SATIN,true);
    } else {
      const bevel=loop(bore+3,front+4), cap=loop(bore+7,front+4);
      join(collar.v,bevel.v,DARK);join(bevel.v,cap.v,GOLD);
      bridge(cap,hubTop,FACE);bridge(center,hubBase,SATIN,true);
    }
    const lipTop=loop(outer,end), lipBase=loop(outer,end-.075*S);
    const ledge=loop(.98*R,d.steps&&!d.rivets?H-.028*S:end);
    if(d.rivets) {
      const {top}=features(d.rivets,0,a.pitch,d.fastSize,end);
      bridge(lipTop,top[0],LIP);bridge(top[1],ledge,LIP);
    } else {
      const reach=H-end;
      let last=lipTop.v;
      for(let i=0;i<d.steps;i++) {
        const r=outer+a.band*(i+1)/(d.steps+1), h=end+reach*(i+1)/(d.steps+1)*.84;
        const bevel=ring(r-.006*R,h-1,144), ridge=ring(r,h,144);
        join(last,bevel,LIP);join(bevel,ridge,EDGE);last=ridge;
      }
      // With steps the final ledge continues rising toward the flange.
      join(last,ledge.v,LIP);
    }
    let previous=ledge.v;
    const base=lipBase.v;
    for(const [r,z,mat] of [
      [R,H,LIP],[R+.035*S,H,EDGE],[R+.047*S,H-.013*S,SATIN],[R+.047*S,H-.048*S,DARK],
      [R,H-.062*S,CUT],[R,-H+.062*S,SATIN],[R+.047*S,-H+.048*S,DARK],
      [R+.047*S,-H+.013*S,EDGE],[R+.032*S,-H,LIP],[.968*R,-H,SATIN],
      [.963*R,-H+.02*S,BLACK],[.963*R,end-.085*S,DARK]
    ]) {
      const next=ring(r,z,144);join(previous,next,mat);previous=next;
    }
    join(previous,base,SATIN);

    // Periodic structured strips. Punch cells out of both skins together,
    // closing only exposed boundaries (including the root and tip of a fork).
    const sides=Math.max(2,Math.ceil(24/n)), solid=Math.max(4,Math.ceil(22/n));
    const stride=2*(sides+solid), count=n*stride;
    const bands=Math.max(40,d.type===3?d.rows*16:0,Math.ceil((Math.abs(p.twist)+pi*Math.abs(d.curve))/3));
    const rows=[];
    for(let i=0;i<=bands;i++) {
      const t=i/bands, s=shape(p,t), wave=Math.sin(pi*t);
      const r=mix(inner+a.land,outer-a.land,t);
      const limits=[-s.width/2,-s.hole/2,s.hole/2,s.width/2,1-s.width/2];
      const rays=[],v=[],back=[];
      const material=[];
      const mid=shape(p,(i+.5)/bands>1?1:(i+.5)/bands);
      if(i===0 || i>=bands-1) mid.open=mid.cut=false;
      for(let k=0;k<n;k++) for(let col=0;col<4;col++) {
        const len=col%2?sides:solid;
        for(let j=0;j<len;j++) {
          const f=j/len, u=mix(limits[col],limits[col+1],f);
          const angle=s.angle*deg+(k+u)*step;
          const opaque=col===1?!mid.cut:col===3?!mid.open:true;
          const leaf=s.cut?2*f-1:clamp(2*u/s.width,-1,1);
          const blank=!s.open && !s.cut;
          const crest=blank?0:Math.pow(Math.cos(leaf*pi/2),4)*d.rib;
          const bank=blank?0:leaf*d.bank/2;
          const z=mix(front,end,t)+(d.arch+bank+s.relief)*wave-p.dish*wave*wave;
          const thickness=mix(mix(d.padZ,.075*S,t),d.depth,wave);
          rays.push(angle);
          v.push(polar(r,angle,z+Math.max(-.75*thickness,crest*wave)));
          back.push(polar(r,angle,z-thickness));
          material.push(opaque ? (col%2===0 && (j===0||j===len-1) && (mid.open||mid.cut)?EDGE:FACE) : -1);
        }
      }
      rows.push({rays,v,back,material});
    }
    const first=rows[0], last=rows.at(-1);
    // Match to the independent hub and barrel angular grids with narrow lands.
    // Vertices not referenced by either skin are removed on output.
    bridge(hubTop,first,FACE);bridge(last,lipTop,FACE);
    bridge(hubBase,{...first,v:first.back},SATIN,true);
    bridge({...last,v:last.back},lipBase,SATIN,true);
    for(let i=0;i<bands;i++) {
      const l=rows[i],r=rows[i+1],mats=l.material;
      for(let j=0;j<count;j++) {
        if(mats[j]<0) continue;
        const k=(j+1)%count;
        quad(l.v[j],r.v[j],r.v[k],l.v[k],mats[j]);
        quad(l.back[j],l.back[k],r.back[k],r.back[j],SATIN);
        if(mats[(j+count-1)%count]<0) quad(r.v[j],l.v[j],l.back[j],r.back[j],CUT);
        if(mats[k]<0) quad(l.v[k],r.v[k],r.back[k],l.back[k],DARK);
        if(i>0 && rows[i-1].material[j]<0) quad(l.v[j],l.v[k],l.back[k],l.back[j],CUT);
        if(i+1<bands && r.material[j]<0) quad(r.v[k],r.v[j],r.back[j],r.back[k],DARK);
      }
    }
  }
  const api={fields,initial,types,rgb,validate,layout,shape,toNodes,build};
  root.RimDesign=api;
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
})(globalThis);

;
// RC is a transformation of the actual Studio mesh. No design parameters here.
(function(root){
'use strict';
const profiles=[
 ['Drift 1:10',10,52,26,63,5,12,5],
 ['Mini-Z 1:28',28,20,8.5,25,2,4.5,1.8],
 ['Micro 1:24',24,24,10,31,3,7,2],
 ['Crawler 1.9″',10,48.26,25,105,5,12,4],
 ['Kolekcja 1:18',18,0,0,0,2,6,2],
 ['Makieta 1:8',8,0,0,0,6,17,5],
 ['Własna skala',10,0,0,0,3,12,4]
];
function preset(i=0){
 const [,scale,id,width,od,shaft,hex,depth]=profiles[i];
 return {profile:i,scale,id,width,od,shaft,hex,depth,tyreGap:0,shaftGap:.1,hexGap:.15,
   groove:1,slot:i===1 ? .7 : [2,4].includes(i) ? .9 : 1.6,
   cut:i===1 ? .24 : [2,4].includes(i) ? .3 : .6,inset:i===1 ? .85 : [2,4].includes(i) ? 1 : 2};
}
function settings(p){
 const q=p.rcFit;
 return q?{...preset(q.profile),...q,...(q.groove===undefined?{groove:0}:{})}:preset();
}
function resize(q,scale){
 const i=profiles.findIndex((v,j)=>j!==6&&v[1]===scale);
 return i<0?{...q,profile:6,scale,id:0,width:0,od:0}:preset(i);
}
const limits={profile:[0,6],scale:[2,100],id:[0,400],width:[0,240],od:[0,600],shaft:[.3,60],hex:[0,120],depth:[0,80],tyreGap:[-2,2],shaftGap:[-1,2],hexGap:[-1,2]};
function check(ok,msg){if(!ok)throw Error(msg)}
function profile(r,h,q){
 const z=h-q.inset,w=q.slot,c=Math.min(w*.2,q.cut*.5);
 const lip=[[r,z],[r-q.cut,z-c],[r-q.cut,z-w+c],[r,z-w]];
 return [...lip,...lip.slice().reverse().map(([r,z])=>[r,-z])];
}
// Replace just the cylindrical outer skin. Stitch to existing edge vertices
// so even a groove narrower than the source triangle spacing is represented.
function grooves(a,indices,materials,seat,D,W,q){
 const edges=new Map(),stride=a.length/3,h=W/2;
 let out=0;
 for(let i=0;i<indices.length;i+=3){
   const x=indices[i],y=indices[i+1],z=indices[i+2];
   if(seat[x]&&seat[y]&&seat[z]){
     for(let j=0;j<3;j++){
       const u=indices[i+j],v=indices[i+(j+1)%3];
       if(!edges.delete(v*stride+u))edges.set(u*stride+v,u);
     }
   }else{
     materials[out/3]=materials[i/3];indices[out++]=x;indices[out++]=y;indices[out++]=z;
   }
 }
 indices.length=out;materials.length=out/3;
 const ends=[[],[]],angle=i=>Math.atan2(a[3*i+1],a[3*i]);
 for(const i of edges.values()){
   const z=a[3*i+2];
   check(Math.abs(Math.abs(z)-h)<.002,'Nieregularny rant. Wybierz gładkie osadzenie.');
   ends[z>0?0:1].push(i);
 }
 for(const ring of ends)ring.sort((i,j)=>angle(i)-angle(j));
 const [top,bottom]=ends,n=top.length;
 check(n>6&&n===bottom.length,'Nie rozpoznano obu krawędzi obręczy.');
 let prev=top;
 for(const [r,z] of [...profile(D/2,h,q),[0,0]]){
   const next=r?top.map(i=>a.push(r*Math.cos(angle(i)),r*Math.sin(angle(i)),z)/3-1):bottom;
   for(let j=0;j<n;j++){
     const l=(j+1)%n;
     indices.push(prev[j],next[j],next[l],prev[j],next[l],prev[l]);materials.push(12,12);
   }
   prev=next;
 }
}
Object.assign(limits,{groove:[0,1],slot:[.1,40],cut:[.05,10],inset:[.1,60]});
function validate(q){
 check(q&&Number.isInteger(q.profile)&&profiles[q.profile],'Błędny profil RC');
 q=settings({rcFit:q});
 check(Number.isInteger(q.groove),'Błędny profil osadzenia.');
 for(const [key,[min,max]] of Object.entries(limits))check(Number.isFinite(q[key])&&q[key]>=min&&q[key]<=max,'Zakres '+key+' od '+min+' do '+max);
 check(q.shaft+q.shaftGap>0,'Za duży wcisk osi.');
 if(q.hex)check(q.depth>0&&q.hex+q.hexGap>q.shaft+q.shaftGap,'Sprawdź głębokość i rozmiar HEX względem osi.');
}
function build(p,tyre=false){
 const q=settings(p);validate(q);
 const rc={},R=root.Rim,src=R.rcMesh(p,rc),v=src.positions,f=src.indices,m=src.materials;
 const tags=new Uint8Array(v.length/3);
 // The original face, cap and fan keep their material indices and topology.
 for(let i=0;i<f.length;i++){
   const mat=m[Math.floor(i/3)];tags[f[i]]|=mat>=13?1:mat===12?6:2;
 }
 const nominal=p.diameter*12.7;
 // Find only the outward skin of the barrel. Keep the two face bevels.
 const seat=new Uint8Array(tags.length);
 for(let i=0;i<f.length;i+=3){
   if(p.wheel?m[i/3]!==12:m[i/3]>=13)continue;
   const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3;
   const minR=nominal*(p.wheel ? .58 : p.design ? .995 : .951);
   if(Math.min(Math.hypot(v[a],v[a+1]),Math.hypot(v[b],v[b+1]),Math.hypot(v[c],v[c+1]))<minR)continue;
   const x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],u=v[c]-v[a],w=v[c+1]-v[a+1],h=v[c+2]-v[a+2];
   const nx=y*h-z*w,ny=z*u-x*h,nz=x*w-y*u;
   if(nx*v[a]+ny*v[a+1]>.08*nominal*Math.hypot(nx,ny,nz)){
     seat[f[i]]=seat[f[i+1]]=seat[f[i+2]]=1;
   }
 }
 let outer=0,H=0,bore=Infinity;
 for(let j=0;j<v.length;j+=3){
   if(!(tags[j/3]&2))continue;
   const r=Math.hypot(v[j],v[j+1]);
   if(r>.91*nominal&&(!p.wheel||(tags[j/3]&4))){outer=Math.max(outer,r);H=Math.max(H,Math.abs(v[j+2]))}
   if(Math.abs(v[j+2]-p.et)<.002&&r>.001)bore=Math.min(bore,r);
 }
 if(rc.hub)bore=0;
 check(outer&&H&&Number.isFinite(bore),'Nie rozpoznano obręczy lub piasty.');
 const id=q.id||2*outer/q.scale,D=id-q.tyreGap,k=id/(2*outer),W=q.width||2*H*k;
 const od=q.od||id*1.3,shaft=q.shaft+q.shaftGap,hex=q.hex?q.hex+q.hexGap:0;
 const boss=hex/Math.sqrt(3)+Math.max(.5,D*.021);
 check(D>2&&Math.abs(q.tyreGap)<id*.14&&W>1&&od>Math.max(D,id),'Sprawdź średnice opony i szerokość.');
 check(shaft<D*.34&&(!hex||boss<D*.405),'Oś lub HEX za duże dla koła. Zmniejsz mocowanie.');
 const et=(p.et-p.spacer)*k;
 // The actual throat can be narrower than the rear bevel of the bore.
 let throat=bore;
 for(let j=0;j<v.length;j+=3)if((tags[j/3]&2)&&v[j+2]>=p.et-.002){
   const r=Math.hypot(v[j],v[j+1]);
   if(r>bore*.72&&r<throat)throat=r;
 }
 const stop=Math.max(bore*1.2,shaft/(2*k)+1,nominal*.21);
 const a=Array.from(v),indices=Array.from(f),materials=Array.from(m);
 for(let j=0;j<a.length;j+=3){
   const x=v[j],y=v[j+1],z=v[j+2],r=Math.hypot(x,y),fan=tags[j/3]===1;
   // Clearance acts on the tyre interface only, never on spoke scale or ET.
   const shoulder=Math.max(0,Math.min(1,(r/outer-.85)/.15));
   let radius=fan?r*k:seat[j/3]?D/2:r*k-q.tyreGap*shoulder/2;
   if(!rc.hub&&!fan&&r<stop&&r>0){
     const wanted=shaft/2;
     radius=r<=throat?wanted*r/throat:wanted+(r-throat)*(stop*k-wanted)/(stop-throat);
   }
   const s=r?radius/r:k;
   a[j]=x*s;a[j+1]=y*s;
   // Keep spokes and the mounting plane at their uniform scale. Adjust width
   // through the outer transitions only. A fan moves with the front lip.
   const t=seat[j/3]?1:Math.max(0,Math.min(1,(r/nominal-.72)/.18));
   a[j+2]=z*k+(fan?W/2-H*k:-p.spacer*k*(1-t)+(W/2-H*k)*t*z/H);
 }
 function lathe(rows,material){
   const n=144,start=a.length/3;
   for(const [r,z,flat] of rows)for(let i=0;i<n;i++){
     const angle=i*2*Math.PI/n;
     const radius=flat?r/Math.cos((i%24-12)*Math.PI/72):r;
     a.push(radius*Math.cos(angle),radius*Math.sin(angle),z);
   }
   for(let b=0;b<rows.length;b++)for(let i=0;i<n;i++){
     const l=start+b*n,u=start+((b+1)%rows.length)*n,j=(i+1)%n;
     const face=rows[b][3]??material;
     indices.push(l+i,u+i,u+j,l+i,u+j,l+j);materials.push(face,face);
   }
 }
 if(q.groove){
   check(q.inset+q.slot<W/2&&q.cut<D*.05,'Sprawdź szerokość, odsunięcie i głębokość rowków.');
   grooves(a,indices,materials,seat,D,W,q);
 }
 const floor=et-Math.min(.6,D*.015);
 if(rc.hub){
   const front=et+(rc.hub.front-p.et)*k,rad=Math.max(rc.hub.radius*k,shaft/2+.5);
   const rows=[[shaft/2,front,0,0],[rad,front]];
   if(hex){
     if(rad>boss+.01)rows.push([rad,et],[boss,et]);
     else rows[1][0]=boss;
     rows.push([boss,floor-q.depth,0,1],[hex/2,floor-q.depth,1,2],[hex/2,floor,1,5],[shaft/2,floor]);
   }else rows.push([rad,et],[shaft/2,et]);
   lathe(rows,4);
 }else if(hex){
   // Closed backing flange, with a matching through-hole and true hex flats.
   lathe([[shaft/2,et],[boss,et],[boss,floor-q.depth,0,1],[hex/2,floor-q.depth,1,2],
     [hex/2,floor,1,5],[shaft/2,floor]],4);
 }
 if(tyre){
   const h=W/2,b=Math.min((od-id)*.14,h*.18);
   const rows=[[id/2,h],[od/2-b,h],[od/2,h-b],[od/2,-h+b],[od/2-b,-h],[id/2,-h]];
   if(q.groove)rows.push(...profile(id/2,h,q).reverse());
   lathe(rows,9);
 }
 return {positions:new Float32Array(a),indices:new Uint32Array(indices),materials:new Uint8Array(materials),
   fan:src.fan&&{...src.fan,rcScale:k},D,W,id,od,shaft,hex,k,et,floor:hex?floor:et};
}
root.RimFit={profiles,preset,settings,resize,limits,validate,build};
if(typeof module!=='undefined')module.exports=root.RimFit;
})(globalThis);

;
// Fast XY wall screening on the exact RC export mesh, units in mm.
// Self-contained so the static offline build can also run it in a worker.
(function(root){
'use strict';
function analysis(){
  function bounds(mesh){
    const v=mesh.positions;
    let low=Infinity,high=-Infinity,radius=0;
    for(let i=0;i<v.length;i+=3){
      low=Math.min(low,v[i+2]);high=Math.max(high,v[i+2]);
      radius=Math.max(radius,Math.abs(v[i]),Math.abs(v[i+1]));
    }
    if(!(high>low&&radius>0&&Number.isFinite(radius+high-low)))throw Error('Nieprawidłowy zakres modelu.');
    return {low,high,radius};
  }
  // One directed segment per triangle. Half-open intervals avoid counting
  // a vertex twice at a shared edge. Surface orientation determines winding.
  function cut(mesh,z){
    const v=mesh.positions,t=mesh.indices,lines=[];
    function edge(i,j){
      const f=(z-v[i+2])/(v[j+2]-v[i+2]);
      lines.push(v[i]+f*(v[j]-v[i]),v[i+1]+f*(v[j+1]-v[i+1]));
    }
    for(let i=0;i<t.length;i+=3){
      const a=3*t[i],b=3*t[i+1],c=3*t[i+2];
      const A=v[a+2]<=z,B=v[b+2]<=z,C=v[c+2]<=z;
      if(A===B&&B===C)continue;
      if(A===B){if(C){edge(c,a);edge(b,c)}else{edge(b,c);edge(c,a)}}
      else if(B===C){if(A){edge(a,b);edge(c,a)}else{edge(c,a);edge(a,b)}}
      else if(B){edge(b,c);edge(a,b)}else{edge(a,b);edge(b,c)}
    }
    return lines;
  }
  function section(mesh,z,d,draw=false){
    const segments=cut(mesh,z),pitch=d/3,marks=[[],[],[]];
    let thin=0,single=0,ok=0,min=Infinity,open=0;
    for(let dir=0;dir<4;dir++){
      const c=Math.cos(dir*Math.PI/4),s=Math.sin(dir*Math.PI/4),rows=new Map();
      for(let i=0;i<segments.length;i+=4){
        const x=segments[i],y=segments[i+1],dx=segments[i+2]-x,dy=segments[i+3]-y;
        const u=x*c+y*s,v=y*c-x*s,du=dx*c+dy*s,dv=dy*c-dx*s;
        if(Math.abs(dv)<1e-10)continue;
        const end=Math.ceil(Math.max(v,v+dv)/pitch-.5),n=Math.hypot(du,dv);
        for(let j=Math.ceil(Math.min(v,v+dv)/pitch-.5);j<end;j++){
          const hit={u:u+du*((j+.5)*pitch-v)/dv,sign:dv>0?1:-1,nx:dv/n,ny:-du/n};
          let row=rows.get(j);if(!row)rows.set(j,row=[]);row.push(hit);
        }
      }
      for(const [j,row] of rows){
        row.sort((a,b)=>a.u-b.u);
        let count=0,start;
        for(let h=0;h<row.length;h++){
          const hit=row[h],before=count;
          count+=hit.sign;
          while(h+1<row.length&&row[h+1].u-hit.u<.0001)count+=row[++h].sign;
          if(!before&&count)start=hit;
          if(!before||count)continue;
          // Only opposing, nearly parallel walls. Project the chord onto
          // their normals so an oblique spoke is not artificially thicker.
          const cos=(Math.abs(start.nx)+Math.abs(hit.nx))/2;
          const valid=cos>.68&&start.nx*hit.nx+start.ny*hit.ny<-.82;
          const width=(hit.u-start.u)*cos;
          let group=0;
          if(valid){
            min=Math.min(min,width);
            if(width<d-1e-5){thin++;group=2}
            else if(width<2*d-1e-5){single++;group=1}
            else ok++;
          }
          if(draw&&(dir===0||group)){
            const v=(j+.5)*pitch;
            marks[group].push(start.u*c-v*s,start.u*s+v*c,hit.u*c-v*s,hit.u*s+v*c);
          }
        }
        if(count)open++;
      }
    }
    return {thin,single,ok,min,open,marks,pitch,empty:!segments.length};
  }
  async function run(mesh,d,progress=()=>{},yieldTask){
    if(d!==.4&&d!==.2)throw Error('Wybierz dyszę 0,4 lub 0,2 mm.');
    const {low,high,radius}=bounds(mesh),height=d/2,total=Math.ceil((high-low)/height);
    // Cap the sampling budget on oversized and highly tessellated models.
    const n=Math.min(total,320,Math.max(16,Math.floor(60000000/(mesh.indices.length/3))));
    const layers=[];
    let worst=0,bad=0,weak=0,uncertain=0,score=-1,measured=0,min=Infinity;
    for(let i=0;i<n;i++){
      const index=n===1?0:Math.round(i*(total-1)/(n-1));
      const z=low+index*height+Math.min(height,high-low-index*height)/2;
      const {thin,single,ok,open,empty,min:w}=section(mesh,z,d);
      const unknown=open>0||(!empty&&!Number.isFinite(w));
      layers.push({index,z,thin,single,open,unknown,min:w});
      if(thin)bad++;else if(single)weak++;
      if(unknown||empty)uncertain++;
      if(thin+single+ok)measured++;
      min=Math.min(min,w);
      const rank=thin?1e9+thin:single?1e6+single:open?1e5:Number.isFinite(w)?1/(1+w):0;
      if(rank>score){score=rank;worst=i}
      if(i%6===0||i===n-1){progress(i+1,n);if(yieldTask)await yieldTask()}
    }
    return {d,total,height,low,radius,layers,worst,bad,weak,uncertain,measured,min};
  }
  return {run,section,bounds};
}
const engine=analysis();
engine.open=({mesh,dialog,modal,make,button})=>{
  const box=dialog('RC · test dyszy FDM','sliceDialog');
  const top=make('div',undefined,'sliceChoices'),status=make('p'),legend=make('div',undefined,'sliceLegend');
  const canvas=make('canvas'),range=make('input'),label=make('label'),bar=make('div',undefined,'sliceBar');
  const colors=['#4fcfc2','#ffc05d','#ff556b'];
  const mm=(x,n=2)=>Number.isFinite(x)?x.toFixed(n).replace('.',','):'—';
  let active,worker,disposed=false,busy=false,frame=0;
  const results=new Map(),buttons=new Map();
  canvas.width=canvas.height=840;canvas.setAttribute('aria-label','Przekrój felgi, widok od czoła');
  range.type='range';range.min=0;range.step=1;range.id='sliceLayer';label.htmlFor=range.id;
  status.setAttribute('role','status');status.id='sliceStatus';
  const prev=button('−',()=>move(-1)),next=button('+',()=>move(1)),worst=button('Najgorsza warstwa',()=>show(active.worst));
  prev.setAttribute('aria-label','Poprzedni przekrój');next.setAttribute('aria-label','Następny przekrój');
  bar.append(prev,range,next);
  const viewer=make('div',undefined,'sliceViewer'),side=make('div',undefined,'sliceInfo');
  viewer.append(canvas,label,bar,worst);
  const detail=make('p'),timeline=make('div',undefined,'sliceTimeline');
  const info=make('p','Oś koła pionowo, lico u góry. Bez opony. Szerokość ścieżki = średnica dyszy. Kolory pokazują zmierzone odcinki ścianek XY.');
  const limits=make('p','Test orientacyjny E0. Pomija podpory, mosty, przyczepność i zmienną szerokość ścieżki. Może pominąć ostre końcówki i drobne elementy. Potwierdź wynik w slicerze drukarki.');
  side.append(top,status,timeline,detail,legend,info,limits);box.append(viewer,side);
  function move(delta){show(Math.max(0,Math.min(active.layers.length-1,Number(range.value)+delta)))}
  function show(i){
    const r=active,l=r.layers[i];range.value=i;prev.disabled=!i;next.disabled=i===r.layers.length-1;
    label.textContent='Warstwa '+(l.index+1)+' / '+r.total+' · Z '+mm(l.z-r.low,3)+' mm · min. '+(l.min<.001?'<0,001':mm(l.min,3))+' mm'+(l.unknown?' · niepewna':'');
    timeline.style.setProperty('--pos',(i+.5)*100/r.layers.length+'%');
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      if(disposed)return;
      const {marks,pitch}=engine.section(mesh,l.z,r.d,true);
      const ctx=canvas.getContext('2d'),scale=395/r.radius;
      ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#080e17';ctx.fillRect(0,0,840,840);
      ctx.translate(420,420);ctx.scale(scale,-scale);
      for(let group=0;group<3;group++){
        const a=marks[group];ctx.lineWidth=Math.max(1/scale,pitch*1.15);
        ctx.strokeStyle=colors[group];ctx.beginPath();
        for(let j=0;j<a.length;j+=4){ctx.moveTo(a[j],a[j+1]);ctx.lineTo(a[j+2],a[j+3])}
        ctx.stroke();
        if(group===2){
          ctx.lineWidth=1.6/scale;const seen=new Set();
          for(let j=0;j<a.length;j+=4){
            const x=(a[j]+a[j+2])/2,y=(a[j+1]+a[j+3])/2,key=Math.round(x*scale/36)+','+Math.round(y*scale/36);
            if(seen.has(key))continue;seen.add(key);ctx.beginPath();ctx.arc(x,y,13/scale,0,2*Math.PI);ctx.stroke();
          }
        }
      }
    });
  }
  function display(r){
    active=r;const d=r.d,n=r.layers.length;
    for(const [size,b] of buttons){
      const a=results.get(size);
      b.disabled=false;b.setAttribute('aria-pressed',String(d===size));
      b.textContent=mm(size,1)+' mm'+(a?' · '+a.bad+'/'+a.layers.length+' cienkich':' · przelicz');
    }
    const coarse=results.get(.4);
    let verdict=!r.measured?'Brak miarodajnych przekrojów.':
      r.bad?(d===.4?'Ryzyko utraty detali. Sprawdź 0,2 mm.':'Także przy 0,2 mm są za cienkie miejsca. Sprawdź czerwone odcinki.'):
      r.uncertain?'Część przekrojów jest niejednoznaczna. Sprawdź siatkę.':
      d===.2&&coarse?.bad?'Dla 0,2 mm nie wykryto już ścianek poniżej jednej ścieżki.':
      'Dla '+mm(d,1)+' mm nie wykryto ścianek poniżej jednej ścieżki.';
    if(r.weak&&!r.bad)verdict+=' Miejscami mieści się tylko jedna ścieżka.';
    if(!r.bad&&!r.uncertain&&d===.4)verdict='Zacznij od 0,4 mm. '+(r.weak?'Miejscami mieści się tylko jedna ścieżka.':'W badanych miejscach mieszczą się co najmniej dwie ścieżki.');
    if(d===.2&&r.bad&&coarse?.bad)verdict+=' Rozważ pogrubienie detali.';
    status.textContent=verdict;
    detail.textContent='Wysokość warstwy '+mm(r.height)+' mm · zbadano '+n+' z '+r.total+'. Za cienkie miejsca w '+r.bad+' warstwach. Jedna ścieżka w '+r.weak+' pozostałych. Niepewne lub puste przekroje — '+r.uncertain+'.';
    timeline.replaceChildren(...r.layers.map(l=>{
      const t=make('span');t.style.background=l.thin?colors[2]:l.unknown?'#aab2c2':colors[l.single?1:0];return t;
    }));
    legend.replaceChildren(...['Przekrój bazowy','1 ścieżka · '+mm(d,1)+' do < '+mm(2*d,1)+' mm','Za cienko · < '+mm(d,1)+' mm'].map((v,i)=>{
      const t=make('span',v);t.style.color=colors[i];return t;
    }));
    range.max=n-1;viewer.hidden=false;show(r.worst);
  }
  function stop(){worker?.terminate();worker=null}
  function test(d){
    if(busy||disposed)return;
    if(results.has(d))return display(results.get(d));
    busy=true;for(const b of buttons.values())b.disabled=true;
    const progress=(i,n)=>{status.textContent='Dysza '+mm(d,1)+' mm · obliczanie przekrojów '+i+' / '+n};
    const done=r=>{stop();busy=false;if(!disposed){results.set(d,r);display(r)}};
    const fail=e=>{stop();busy=false;if(disposed)return;status.textContent=e.message;for(const b of buttons.values())b.disabled=false};
    const fallback=()=>{
      stop();if(disposed)return;
      engine.run(mesh,d,progress,()=>new Promise(resolve=>setTimeout(resolve,0))).then(done,fail);
    };
    status.textContent='Przygotowanie przekrojów…';
    const code='const engine=('+analysis.toString()+')();onmessage=e=>engine.run(e.data.mesh,e.data.d,(i,n)=>postMessage({i,n})).then(result=>postMessage({result})).catch(err=>postMessage({error:err.message}));';
    const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    try{
      worker=new Worker(url);
      worker.onmessage=({data})=>{
        if(data.error)fail(Error(data.error));else if(data.result)done(data.result);else progress(data.i,data.n);
      };
      worker.onerror=e=>{e.preventDefault();fallback()};
      worker.postMessage({mesh:{indices:mesh.indices,positions:mesh.positions},d});
    }catch{fallback()}finally{URL.revokeObjectURL(url)}
  }
  for(const d of [.4,.2]){
    const b=button(mm(d,1)+' mm · przelicz',()=>test(d));b.dataset.nozzle=String(d);top.append(b);buttons.set(d,b);
  }
  range.oninput=()=>show(Number(range.value));
  timeline.onclick=e=>{if(active)show(Math.min(active.layers.length-1,Math.max(0,Math.floor((e.clientX-timeline.getBoundingClientRect().left)*active.layers.length/timeline.clientWidth))))};
  modal.addEventListener('close',()=>{disposed=true;stop();cancelAnimationFrame(frame)},{once:true});
  viewer.hidden=true;test(.4);
};
root.RimSlice=engine;
if(typeof module!=='undefined'&&module.exports)module.exports=engine;
})(globalThis);

;
// RIM LAB — nominal wheel placement (E1) and a separate display mesh (E0).
(function (root) {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, inch = 0.0254;
  const fit=root.RimFit || require('./rim-fit.js');
  const design=root.RimDesign || require('./rim-design.js');
  const wheel=root.RimWheel || require('./rim-wheel.js');
  const casing = [
    ['yieldPct','Podatność boku','%',0,180,5,100],
    ['referenceJ','Obręcz pomiarowa (0 = brak)','″',0,21,.5,0],
    ['treadPct','Bieżnik / przekrój','%',55,100,1,82],
    ['shoulder','Zaokrąglenie barku','%',5,42,1,24],
    ['bulge','Wybrzuszenie boku','mm',0,35,0.5,0],
    ['pattern','Rzeźba bieżnika','',0,2,1,0,['Drogowa','Semi-slick','Slick']]
  ];
  const finishes={face:[0,'Ramiona i tarcza'],barrel:[12,'Obręcz'],hub:[4,'Piasta i dodatki'],trim:[3,'Śruby i detale'],edge:[1,'Krawędzie']};
  function settings(schema, values) {
    check(record(values), 'Uszkodzone parametry modelu.');
    const result={};
    for (const [k,label,,lo,hi,,fallback,list] of schema) {
      const v=Object.hasOwn(values,k)?values[k]:fallback;
      check(Number.isFinite(v) && v>=lo && v<=hi && (!list || Number.isInteger(v)),label+' poza zakresem.');
      result[k]=v;
    }
    check(Object.keys(values).every(k=>Object.hasOwn(result,k)), 'Nieznany parametr modelu.');
    return result;
  }
  const fields = [
    ['diameter', 'Średnica obręczy', '″', 10, 36, 0.5],
    ['width', 'Szerokość obręczy', '″', 4, 21, 0.5],
    ['et', 'Odsadzenie ET', 'mm', -150, 300, 1],
    ['spacer', 'Dystans', 'mm', 0, 100, 1],
    ['tyre', 'Szerokość opony', 'mm', 85, 495, 5],
    ['profile', 'Profil opony', '%', 15, 100, 5],
    ['spokes', 'Liczba ramion', '', 2, 180, 1],
    ['twist', 'Skręt ramion', '°', -540, 540, 1],
    ['dish', 'Wklęsłość ramion', 'mm', 0, 250, 1]
  ];
  function defaults(which = 'A') {
    check(which === 'A' || which === 'B', 'Wybierz A albo B.');
    return which === 'B'
      ? { diameter: 18, width: 8, et: 35, spacer: 0, tyre: 225, profile: 40, spokes: 10, twist: 12, dish: 15 }
      : { diameter: 17, width: 7, et: 40, spacer: 0, tyre: 205, profile: 50, spokes: 5, twist: 0, dish: 0 };
  }

  function check(condition, message) {
    if (!condition) throw new RangeError('RIM LAB · ' + message);
  }
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  function metrics(p) {
    check(record(p), 'Oczekiwano parametrów felgi.');
    for (const [k, label, unit, lo, hi] of fields) {
      const v = p[k];
      if ((k === 'tyre' || k === 'profile') && v === null) continue;
      check(Number.isFinite(v) && v >= lo && v <= hi, label + ' poza zakresem ' + lo + '–' + hi + ' ' + unit);
    }
    check(Number.isInteger(p.spokes), 'Liczba ramion musi być całkowita.');
    if(p.rcFit!==undefined) fit.validate(p.rcFit);
    if (p.rubber!==undefined) settings(casing,p.rubber);
    if(p.finish!==undefined) check(record(p.finish) && Object.entries(p.finish).every(([k,v])=>
      Object.hasOwn(finishes,k) && typeof v==='string' && /^#[a-f0-9]{6}$/i.test(v)),'Nieprawidłowy kolor felgi.');
    const half = p.width * inch / 2, offset = (p.et - p.spacer) / 1000;
    const side = p.tyre === null || p.profile === null ? null : p.tyre / 1000 * p.profile / 100;
    const d = side === null ? null : p.diameter * inch + side * 2;
    const result = {
      outside: (half - offset) * 1000, inside: (half + offset) * 1000,
      effectiveEt: p.et - p.spacer, rimDiameter: p.diameter * inch * 1000,
      rimWidth: half * 2000, sidewall: side === null ? null : side * 1000,
      diameter: d === null ? null : d * 1000,
      circumference: d === null ? null : PI * d * 1000
    };
    if (p.design!==undefined) design.validate(p,result,check);
    if (p.wheel!==undefined) wheel.validate(p,check);
    if (p.fan!==undefined) {
      check(!p.wheel && record(p.fan) && Object.keys(p.fan).every(k=>k==='turbo'||k.startsWith('tf_')),
        'Niepoprawne ustawienia osłony.');
      wheel.validate({...p,wheel:p.fan,design:undefined},check);
    }
    return result;
  }

  // WM1 saves deviations from WheelGen.defaults(), not from WheelGen.start().
  const wmFields = { srednica_cale: 'diameter', szerokosc_j: 'width', et: 'et', n_pretow: 'spokes',
    skret: 'twist', srodek_wsun: 'dish', x_lab_spacer: 'spacer', x_lab_tyre: 'tyre', x_lab_profile: 'profile' };
  const maxBytes = 65536;
  // Only scan syntactically valid JSON. JSON.parse alone keeps the last
  // occurrence of a repeated key, which can silently change a dimension.
  function uniqueKeys(json) {
    const stack = [];
    for (const match of json.matchAll(/"(?:[^"\\]|\\.)*"|[{}]/g)) {
      const token = match[0];
      if (token === '{') stack.push(new Set());
      else if (token === '}') stack.pop();
      else {
        let offset = match.index + token.length;
        while (/\s/.test(json[offset])) offset++;
        if (json[offset] !== ':') continue;
        const key = JSON.parse(token), keys = stack[stack.length - 1];
        check(!keys.has(key), 'Powtarzający się klucz JSON.');
        keys.add(key);
      }
    }
  }
  function validateSource(value, depth = 0) {
    check(depth < 12, 'Zbyt wiele poziomów danych.');
    if (typeof value === 'number') check(Number.isFinite(value), 'Nieprawidłowa liczba.');
    if (value && typeof value === 'object') {
      for (const [key, v] of Object.entries(value)) {
        check(!['__proto__', 'prototype', 'constructor'].includes(key), 'Niedozwolony klucz.');
        validateSource(v, depth + 1);
      }
    }
  }
  function decode(text) {
    check(typeof text === 'string' && text.length <= 100000, 'Oczekiwano WM1 lub niewielkiego pliku JSON.');
    let json = text.trim();
    if (!json.startsWith('{') && !json.startsWith('[') && /(?:^|\s)WM1:/.test(json)) {
      const entries = [...json.matchAll(/(?:^|\s)WM1:/g)];
      check(entries.length === 1, 'Wklej jeden kod WM1.');
      json = json.slice(entries[0].index).trimStart();
    }
    if (json.startsWith('WM1:')) {
      const code = json.slice(4).replace(/\s/g, '');
      let raw;
      try {
        raw = atob(code);
        check(btoa(raw).replace(/=+$/, '') === code.replace(/=+$/, ''), 'Uszkodzony kod.');
        json = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(raw, c => c.charCodeAt(0)));
      } catch {
        throw new Error('RIM LAB · Uszkodzony kod WM1.');
      }
    }
    check(new TextEncoder().encode(json).length <= maxBytes, 'Plik przekracza 64 KiB.');
    let source;
    try { source = JSON.parse(json); }
    catch { throw new Error('RIM LAB · Wklej cały kod WM1 lub JSON felgi.'); }
    uniqueKeys(json);
    check(record(source) && !Object.hasOwn(source, 'wlot'), 'Oczekiwano danych felgi.');
    if (Object.hasOwn(source, 'diameter') || Object.hasOwn(source, 'width')) {
      validateSource(source);
      metrics(source);
      if (source.source !== undefined) fromWM(source.source);
      return source;
    }
    return fromWM(source);
  }
  // Validate the unmodified source too. Applying edited fields during export
  // must not conceal invalid numbers or a foreign schema in the saved project.
  function fromWM(source) {
    validateSource(source);
    check(record(source) && !Object.hasOwn(source, 'wlot'), 'Nieprawidłowe źródło WM1.');
    const o = Object.hasOwn(source, 'p') ? source.p : source;
    check(record(o) && [source, o].every(x => !Object.hasOwn(x, 'x_wm') || x.x_wm === 1), 'Nieobsługiwana wersja WM1.');
    check(!Object.hasOwn(o, 'typ') || o.typ === 0, 'Tryb RC wymaga osobnego kreatora RIM LAB.');
    check(Object.values(o).every(x => !x || typeof x !== 'object'), 'Wartości WM1 muszą być pojedynczymi parametrami.');
    check(o.x_wm === 1 || ['srednica_cale','szerokosc_j','et','wzor','n_pretow','prety','tarcza',
      'turbo','skret','srodek_wsun','piasta_grub','pret_z','pierscien_szer','piasta_srednica','pcd','srub_gleb']
      .some(k => Object.hasOwn(o, k)), 'Brak rozpoznanych parametrów obręczy.');
    const p = { diameter: 19, width: 8, et: 35, spacer: 0, tyre: null, profile: null,
      spokes: 12, twist: 67, dish: 0, source };
    for (const [key, field] of Object.entries(wmFields)) if (Object.hasOwn(o, key)) p[field] = o[key];
    if (Object.hasOwn(o,'x_lab_rc1')) p.rcFit=extension(o.x_lab_rc1);
    if (Object.hasOwn(o,'x_lab_rubber')) p.rubber=extension(o.x_lab_rubber);
    if (Object.hasOwn(o,'x_lab_finish')) p.finish=extension(o.x_lab_finish);
    if (Object.hasOwn(o,'x_lab_face1')) p.design=extension(o.x_lab_face1);
    if (Object.hasOwn(o,'x_lab_fan1')) p.fan=extension(o.x_lab_fan1);
    if (o.x_lab_gen===1) p.wheel=wheel.select(o);
    else check(o.x_lab_gen===undefined || o.x_lab_gen===0,'Nieznana wersja generatora.');
    metrics(p);
    return p;
  }
  function extension(s) {
    check(typeof s==='string' && s.length<=8192, 'Nieprawidłowe rozszerzenie WM1.');
    let data;
    try { data=JSON.parse(s); } catch { check(false,'Uszkodzone rozszerzenie WM1.'); }
    uniqueKeys(s);
    validateSource(data);
    check(record(data),'Nieprawidłowe rozszerzenie WM1.');
    return data;
  }
  function encode(p) {
    metrics(p);
    if (p.source !== undefined) fromWM(p.source);
    const source = p.source ?? {};
    const original = Object.hasOwn(source, 'p') ? source.p : source;
    const o = { ...original, x_wm: 1, typ: 0 };
    if (!p.source) o.wzor = 1;
    if (!o.x_nazwa && typeof source.nazwa?.pl === 'string') o.x_nazwa = source.nazwa.pl.slice(0, 60);
    for (const [key, field] of Object.entries(wmFields)) {
      if (p[field] !== null) o[key] = p[field];
      else delete o[key];
    }
    if(p.rcFit) o.x_lab_rc1=JSON.stringify(p.rcFit);
    else delete o.x_lab_rc1;
    if (p.rubber!==undefined) o.x_lab_rubber=JSON.stringify(p.rubber);
    else delete o.x_lab_rubber;
    if (p.finish!==undefined) o.x_lab_finish=JSON.stringify(p.finish);
    else delete o.x_lab_finish;
    if (p.design!==undefined) o.x_lab_face1=JSON.stringify(p.design);
    else delete o.x_lab_face1;
    delete o.x_lab_fan1;
    if(p.fan) {
      o.x_lab_fan1=JSON.stringify(p.fan);
      for(const k of Object.keys(o)) if(k==='turbo'||k.startsWith('tf_')) delete o[k];
      for(const [k,v] of Object.entries(p.fan)) o[k]=typeof v==='boolean'?+v:v;
    }
    if(p.wheel) {
      for(const k of wheel.controls.keys()) if(!Object.hasOwn(wheel.shared,k)) delete o[k];
      for(const [k,v] of Object.entries(p.wheel)) o[k]=typeof v==='boolean'?+v:v;
      o.x_lab_gen=1;
    } else o.x_lab_gen=0;
    const bytes = new TextEncoder().encode(JSON.stringify(o));
    check(bytes.length <= maxBytes, 'Eksport WM1 przekracza 64 KiB.');
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return 'WM1:' + btoa(binary);
  }

  // Indexed shell. +Z points towards the face, Z=0 is the rim centre plane.
  // Each spoke shares edges with the hub and barrel. No overlapping solids.
  const FACE = 0, EDGE = 1, DARK = 2, GOLD = 3, SATIN = 4, BLACK = 5, CUT = 6;
  const SIDE = 7, BEAD = 8, TREAD = 9, GROOVE = 10, MOULD = 11;
  const rimScale = m => Math.min(m.rimDiameter/2, m.rimWidth*0.8);
  const lipHeight = (m,p) => p.wheel?
    Math.max(1,(m.rimWidth/2-80)*Math.tan(5*PI/180)+15.41*(p.wheel.rant_wys??17.3)/17.3):.047*rimScale(m);
  function hasTyre(p) {
    const m = metrics(p);
    // The preview and its z-buffer use float32 coordinates.
    return m.diameter !== null && Math.fround(m.diameter/2) > Math.fround(m.rimDiameter/2 + lipHeight(m,p));
  }

  // E0 section in mesh coordinates (mm). The belt and bead have separate
  // widths. Compliance changes the contour, never the nominal E1 diameter.
  function section(p, m=metrics(p)) {
    if (!hasTyre(p)) return null;
    const opt=settings(casing,p.rubber??{});
    const outer = m.diameter/2, lip = m.rimDiameter/2 + lipHeight(m,p);
    const span = outer-lip, half = p.tyre/2, seat = m.rimWidth/2 + (p.wheel?5:-0.031*rimScale(m));
    const ref=opt.referenceJ>0?opt.referenceJ*inch*1000:p.tyre;
    const tension=1-Math.exp(-Math.max(0,(m.rimWidth-ref)/(2*m.sidewall))*opt.yieldPct/24);
    const belt=half*opt.treadPct/100;
    const depth = Math.min(7, span*0.11, belt*0.1)*[1,.76,0][opt.pattern];
    const shoulder = Math.min(span*opt.shoulder/100, half*0.26);
    const rise = Math.min(span*0.055, half*0.035);
    const flank=span-shoulder-rise;
    const tip=belt+(half-belt)*(.82-.72*tension);
    const rows = [];
    // Enter the rolled edge just inside the flange, avoiding a light leak.
    rows.push([lip - lipHeight(m,p)*0.45,seat,BEAD,0,1.08]);
    rows.push([lip,seat,BEAD,0,1.08]);
    for (const [t,material] of [[0.08,BEAD],[0.12,MOULD],[0.18,SIDE],[0.215,BEAD],
      [0.24,MOULD],[0.36,SIDE],[0.5,SIDE],[0.65,SIDE],[0.8,SIDE],[0.86,MOULD],[0.89,BEAD],[1,SIDE]]) {
      const free=t<=.65 ? half+(seat-half)*(1-t/.65)**2 : half+(tip-half)*((t-.65)/.35)**2;
      const taut=seat+(tip-seat)*t - Math.min(0.16*flank,0.30*(seat-tip))*Math.sin(PI*t);
      const z=free*(1-tension)+taut*tension+opt.bulge*Math.sin(PI*t);
      rows.push([lip + flank*t,z,material,0,1.08]);
    }
    rows.push([outer-0.58*shoulder-rise,belt+.84*(tip-belt),SIDE,0.12,1.02]);
    rows.push([outer-0.20*shoulder-rise,belt+.48*(tip-belt),TREAD,0.72,0.91]);
    const ratio=belt/(.82*half);
    const tread = (z,cut,g=0,material=TREAD) =>
      rows.push([outer-rise*z*z-depth*g,z*half*ratio,material,opt.pattern===0?cut:0,0.95*z]);
    tread(0.82,1);
    for (const z of [[0.55,0.19],[0.42],[]][opt.pattern]) {
      const cut = z>0.4 ? 1 : 0.56;
      tread(z+0.048,cut);
      tread(z+0.033,0,0.88,BEAD);
      tread(z+0.022,0,1,GROOVE);
      tread(z-0.022,0,1,GROOVE);
      tread(z-0.033,0,0.88,GROOVE);
      tread(z-0.048,z>0.4?0.56:0,0,BEAD);
    }
    tread(0,0);
    return {rows,seat,belt,lip,outer,depth,tension};
  }
  function addTyre(p, m, polar, quad) {
    const {rows,depth}=section(p,m);
    const center = rows.length-1;
    for (let i=center-1; i>=0; i--) {
      const [r,z,,cut,shift]=rows[i];
      rows.push([r,-z,rows[i+1][2],cut,shift]);
    }
    const sectors=56, phases=[0,0.048,0.13,0.18,0.46,0.74];
    const count=sectors*phases.length;
    const rings=rows.map(([r,z,,cut,shift])=>Array.from({length:count},(_,i)=>{
      const j=i%phases.length, angle=TAU*(Math.floor(i/phases.length)+phases[j]+shift)/sectors;
      const inset=(j===1 || j===2) ? 0.78*depth*cut : 0;
      return polar(r-inset,angle,z);
    }));
    for (let k=0; k<rows.length; k++) {
      const prev=(k+rows.length-1)%rows.length, a=rings[prev], b=rings[k];
      const slotted=!(p.rubber?.pattern) && rows[k][3]+rows[prev][3]>0.5;
      for (let i=0; i<count; i++) {
        const j=(i+1)%count, phase=i%phases.length;
        const surface=slotted && phase<3 ? (phase===1 ? GROOVE : BEAD) : rows[k][2];
        quad(a[i],b[i],b[j],a[j],surface);
      }
    }
  }

  const mesh = p => geometry(p, false);
  function geometry(p, withTyre, rc) {
    const m = metrics(p), radius = m.rimDiameter / 2, half = m.rimWidth / 2;
    const s = rimScale(m), n = p.spokes, step = TAU / n, sweep = p.twist * PI / 180;
    const hubR = radius * 0.37, rimR = radius * 0.89;
    const hubZ = p.et, front = hubZ + 0.113 * s;
    const lip = half - 0.068 * s, underLip = lip - 0.09 * s;
    const startArc = Math.min(0.57, step * 0.58), endArc = Math.min(0.225, step * 0.37);
    const steps = 2 * Math.ceil(startArc / 0.08), gap = Math.ceil((step - endArc) / 0.052);
    const stride = steps + gap, count = n * stride;
    const positions = [], indices = [], materials = [];
    function point(x, y, z) {
      positions.push(x, y, z);
      return positions.length / 3 - 1;
    }
    const polar = (r, a, z) => point(r * Math.cos(a), r * Math.sin(a), z);
    function quad(a, b, c, d, material) {
      indices.push(a,b,c, a,c,d);
      materials.push(material, material);
    }
    function join(a, b, material, gapsOnly = false) {
      for (let i = 0; i < a.length; i++) {
        if (gapsOnly && i % stride < steps) continue;
        const j = (i + 1) % a.length;
        quad(a[i], b[i], b[j], a[j], material);
      }
    }
    const tri=(a,b,c,material)=>{indices.push(a,b,c);materials.push(material);};
    let fan;
    if(p.wheel) {
      const {P,o}=wheel.build(rc?{...p,wheel:{...p.wheel,dekielek:0,nakretki:0}}:p);
      if(rc){
        // Keep the wheel's spoke attachment envelope. Replace the automotive
        // bolt pattern, rear stock and cap with a continuous RC hub.
        let radius=0,front=-Infinity;
        for(const [x,y,z] of P.hub.p){
          radius=Math.max(radius,Math.hypot(x,z-P.RF));
          front=Math.max(front,-y);
        }
        rc.hub={radius,front};
        P.hub.f=[];
      }
      wheel.append(P,{point,tri});
      if(P.turbo) fan={o,geo:P.turbo};
    }
    // A Studio face has no WheelGen mounting data. Place the accessory
    // in front of the axial envelope of the bare wheel, before adding rubber.
    function accessory() {
      if(!p.fan?.turbo) return;
      const {P,o}=wheel.build(p);
      const offset=positions.length;
      wheel.append(P,{point,tri},true);
      let face=-Infinity, rear=Infinity;
      for(let j=2;j<offset;j+=3) face=Math.max(face,positions[j]);
      for(let j=offset+2;j<positions.length;j+=3) rear=Math.min(rear,positions[j]);
      for(let j=offset+2;j<positions.length;j+=3) positions[j]+=face+o.tf_z-rear;
      fan={o,geo:P.turbo};
    }
    if(p.design || p.wheel) {
      if(p.design) design.build(p,m,{point,polar,quad,tri,join,rc});
      accessory();
      if(withTyre) addTyre(p,m,polar,quad);
      const remap=new Int32Array(positions.length/3).fill(-1), packed=[];
      for(let i=0;i<indices.length;i++) {
        const id=indices[i],j=id*3;
        if(remap[id]<0) {
          remap[id]=packed.length/3;
          packed.push(positions[j],positions[j+1],positions[j+2]);
        }
        indices[i]=remap[id];
      }
      return {positions:new Float32Array(packed),indices:new Uint32Array(indices),materials:new Uint8Array(materials),fan};
    }
    function angles(arc, turn) {
      return Array.from({ length: count }, (_, i) => {
        const j = i % stride;
        return PI / 2 + turn + Math.floor(i / stride) * step - arc / 2 +
          (j <= steps ? j / steps * arc : arc + (j - steps) / gap * (step - arc));
      });
    }
    const hubAngles = angles(startArc, 0), rimAngles = angles(endArc, sweep);
    function profile(rays, rows) {
      const rings = rows.map(([r, z]) => rays.map(a => polar(r, a, z)));
      for (let i = 1; i < rows.length; i++) join(rings[i - 1], rings[i], rows[i][2]);
      return [rings[0], rings[rings.length - 1]];
    }
    const [rimTop, rimBottom] = profile(rimAngles, [
      [rimR, lip], [0.917 * radius, half - 0.032*s, DARK],
      [0.939 * radius, half - 0.025*s, SATIN], [0.944*radius, half - 0.018*s, EDGE],
      [0.954 * radius, half - 0.018*s, GOLD], [0.963*radius, half - 0.010*s, DARK],
      [radius, half, FACE], [radius + 0.035*s, half, EDGE],
      [radius + 0.047*s, half - 0.013*s, SATIN], [radius + 0.047*s, half - 0.048*s, DARK],
      [radius, half - 0.062*s, CUT], [radius, half*0.41, SATIN],
      [radius - 0.044*s, half*0.23, CUT], [radius - 0.044*s, -half*0.06, DARK],
      [radius, -half*0.23, SATIN], [radius, -half + 0.062*s, DARK],
      [radius + 0.047*s, -half + 0.048*s, FACE], [radius + 0.047*s, -half + 0.013*s, SATIN],
      [radius + 0.033*s, -half, EDGE], [radius*0.952, -half, FACE],
      [radius*0.94, -half + 0.018*s, EDGE], [radius*0.94, -half*0.30, DARK],
      [rimR, -half*0.08, BLACK], [rimR, underLip, DARK]
    ]);
    join(rimBottom, rimTop, DARK, true);

    const [innerBack, innerFront] = profile(hubAngles, [
      [0.163*radius, hubZ], [0.13*radius, hubZ, SATIN],
      [0.122*radius, hubZ + 0.008*s, EDGE], [0.122*radius, front - 0.012*s, BLACK],
      [0.134*radius, front + 0.006*s, EDGE], [0.154*radius, front + 0.006*s, GOLD],
      [0.163*radius, front, DARK]
    ]);
    const [outerFront, hubTop] = profile(hubAngles, [
      [0.319*radius, front], [0.332*radius, front + 0.015*s, EDGE],
      [0.352*radius, front + 0.015*s, FACE], [hubR, front, SATIN]
    ]);
    const [hubBottom, outerBack] = profile(hubAngles, [
      [hubR, hubZ], [0.319*radius, hubZ, SATIN]
    ]);
    join(hubTop, hubBottom, DARK, true);

    // Five decorative through-holes. Split the two annuli into sectors, then
    // sweep the boundary of each sector down into a bevel and a through-bore.
    let start = 0;
    if(rc){
      join(innerFront,outerFront,FACE);
      join(outerBack,innerBack,SATIN);
    }else for (let bolt = 0; bolt < 5; bolt++) {
      const a = hubAngles[0] + (bolt + 0.5) * TAU / 5;
      const cx = 0.24 * radius * Math.cos(a), cy = 0.24 * radius * Math.sin(a);
      let end = start + 1;
      while (end < count && hubAngles[end] < hubAngles[0] + (bolt + 1) * TAU / 5) end++;
      const arc = Array.from({ length: end - start + 1 }, (_, i) => (start + i) % count);
      const boundary = (outer, inner) => [...arc.map(i => outer[i]), ...arc.map(i => inner[i]).reverse()];
      const top = boundary(outerFront, innerFront), back = boundary(outerBack, innerBack);
      const directions = top.map(i => Math.atan2(positions[3*i+1] - cy, positions[3*i] - cx));
      const loop = (r, z) => directions.map(t => point(cx + r*radius*Math.cos(t), cy + r*radius*Math.sin(t), z));
      const lower = loop(0.032, hubZ), upper = loop(0.032, front - 0.034*s);
      const seat = loop(0.05, front - 0.013*s), chamfer = loop(0.057, front);
      join(back, lower, SATIN);
      join(lower, upper, BLACK);
      join(upper, seat, DARK);
      join(seat, chamfer, EDGE);
      join(chamfer, top, FACE);
      start = end;
    }

    // The finer grid for tightly wound spokes keeps their chords radially
    // ordered. A shared front/back XY grid prevents crossings within a spoke.
    const bands = Math.ceil(12 + 4*Math.abs(sweep) + 1.75*sweep*sweep);
    for (let k = 0; k < n; k++) {
      const id = k * stride;
      let lastTop = hubTop.slice(id, id + steps + 1), lastBack = hubBottom.slice(id, id + steps + 1);
      for (let i = 1; i <= bands; i++) {
        const t = i / bands, u = 1 - t, r = hubR*u + rimR*t, bump = Math.sin(t * PI);
        const center = PI/2 + k*step + sweep*t;
        const span = (startArc * hubR*u + endArc * rimR*t) / r * (1 - 0.31*bump);
        const top = [], back = [];
        for (let j = 0; j <= steps; j++) {
          if (i === bands) {
            top.push(rimTop[id + j]);
            back.push(rimBottom[id + j]);
            continue;
          }
          const f = j / steps - 0.5, a = center + f * span;
          const ridge = (j === 0 || j === steps) ? -0.025 : 0.006 - 0.024 * Math.abs(f);
          const crown = s * bump * 0.033 - p.dish*bump*bump;
          top.push(polar(r, a, front*u + lip*t + crown + s*bump*ridge));
          back.push(polar(r, a, hubZ*u + underLip*t + crown));
        }
        for (let j = 0; j < steps; j++) {
          const bevel = steps > 2 && (j === 0 || j === steps - 1);
          quad(lastTop[j], top[j], top[j+1], lastTop[j+1], bevel ? EDGE : FACE);
          quad(lastBack[j], lastBack[j+1], back[j+1], back[j], SATIN);
        }
        quad(lastBack[0], back[0], top[0], lastTop[0], CUT);
        quad(lastTop[steps], top[steps], back[steps], lastBack[steps], DARK);
        lastTop = top;
        lastBack = back;
      }
    }
    accessory();
    if (withTyre) addTyre(p, m, polar, quad);
    return { positions: new Float32Array(positions), indices: new Uint32Array(indices), materials: new Uint8Array(materials),fan };
  }

  function stl(p,options={}) {
    return meshSTL(mesh(p),options);
  }
  function meshSTL({positions:v,indices,materials},options={}) {
    const f=options.fanOnly?indices.filter((_,i)=>materials[Math.floor(i/3)]>=13):indices;
    check(f.length>0,'Brak powierzchni do zapisu.');
    const bytes = new Uint8Array(84 + f.length / 3 * 50), view = new DataView(bytes.buffer);
    bytes.set(new TextEncoder().encode('EMPYREAN | RIM LAB | E0 DISPLAY ONLY | mm | NOT FOR VEHICLE USE'));
    view.setUint32(80, f.length / 3, true);
    let pos = 84;
    const put = x => { view.setFloat32(pos, x, true); pos += 4; };
    for (let i = 0; i < f.length; i += 3) {
      const a = 3*f[i], b = 3*f[i+1], c = 3*f[i+2];
      const u = v[b]-v[a], w = v[b+1]-v[a+1], h = v[b+2]-v[a+2];
      const x = v[c]-v[a], y = v[c+1]-v[a+1], z = v[c+2]-v[a+2];
      const nx = w*z - h*y, ny = h*x - u*z, nz = u*y - w*x;
      const n = Math.hypot(nx,ny,nz);
      check(n > 0, 'Zdegenerowany trójkąt STL.');
      put(nx/n); put(ny/n); put(nz/n);
      for (let j = i; j < i+3; j++) {
        const q = 3*f[j];
        put(v[q]); put(v[q+1]); put(v[q+2]);
      }
      pos += 2;
    }
    return bytes;
  }

  // Smooth only across a shared edge of the same material below the crease
  // angle. Keep the welded positions and faces untouched for STL and depth.
  function prepare(model) {
    const { positions: v, indices: f, materials } = model;
    const crease = Math.cos(35*PI/180);
    const face = new Float32Array(f.length), weight = new Float32Array(f.length);
    const head = new Int32Array(v.length/3).fill(-1), link = new Int32Array(f.length);
    const parent = new Uint32Array(f.length);
    const next = i => i%3 === 2 ? i-2 : i+1;
    function find(i) {
      while (i !== parent[i]) {
        parent[i] = parent[parent[i]];
        i = parent[i];
      }
      return i;
    }
    for (let i = 0; i < f.length; i += 3) {
      const a = 3*f[i], b = 3*f[i+1], c = 3*f[i+2];
      const u = v[b]-v[a], w = v[b+1]-v[a+1], h = v[b+2]-v[a+2];
      const x = v[c]-v[a], y = v[c+1]-v[a+1], z = v[c+2]-v[a+2];
      const nx = w*z - h*y, ny = h*x - u*z, nz = u*y - w*x;
      const area = Math.sqrt(nx*nx + ny*ny + nz*nz);
      const inv = 1/(area || 1);
      face[i] = nx*inv; face[i+1] = ny*inv; face[i+2] = nz*inv;
      // Corner angles keep a long diagonal or a fan of skinny triangles
      // from pulling the normal toward the more densely triangulated side.
      const dot = u*x + w*y + h*z;
      weight[i]   = Math.atan2(area, dot);
      weight[i+1] = Math.atan2(area, u*u + w*w + h*h - dot);
      weight[i+2] = Math.atan2(area, x*x + y*y + z*z - dot);
      parent[i] = i; parent[i+1] = i+1; parent[i+2] = i+2;
      for (let j = i; j < i+3; j++) {
        const k = next(j);
        // Link both endpoints only when the opposite half-edge is smooth.
        for (let e = head[f[k]]; e !== -1; e = link[e]) {
          if (f[next(e)] !== f[j]) continue;
          const t = e - e%3;
          if (materials[t/3] === materials[i/3] &&
              face[t]*face[i]+face[t+1]*face[i+1]+face[t+2]*face[i+2] > crease) {
            parent[find(j)] = find(next(e));
            parent[find(k)] = find(e);
          }
          break;
        }
        link[j] = head[f[j]];
        head[f[j]] = j;
      }
    }
    // Reuse the edge table for dense normal indices once adjacency is complete.
    link.fill(-1);
    let count = 0;
    for (let i = 0; i < f.length; i++) {
      const root = find(i);
      if (link[root] < 0) link[root] = count++;
    }
    const normals = new Float32Array(3*count), corners = new Uint32Array(f.length);
    for (let i = 0; i < f.length; i++) {
      const j = i-i%3, k = 3*link[find(i)];
      corners[i] = k;
      normals[k] += weight[i]*face[j];
      normals[k+1] += weight[i]*face[j+1];
      normals[k+2] += weight[i]*face[j+2];
    }
    for (let i = 0; i < normals.length; i += 3) {
      const norm = Math.sqrt(normals[i]**2 + normals[i+1]**2 + normals[i+2]**2) || 1;
      normals[i] /= norm; normals[i+1] /= norm; normals[i+2] /= norm;
    }
    return { ...model, normals, corners,
      screen: new Float32Array(v.length), rotated: new Float32Array(normals.length) };
  }

  const surfaces = [
    [177, 186, 202], [227, 231, 236], [69, 79, 99], [211, 170, 102],
    [130, 142, 161], [34, 39, 51], [87, 100, 122],
    [52, 57, 65], [35, 38, 45], [61, 65, 73], [21, 23, 28], [67, 72, 81], [177,186,202]
  ];
  function finish(p) {
    const palette=surfaces.slice();
    if(p.design) {
      palette[FACE]=design.rgb[p.design.paint];
      palette[12]=design.rgb[p.design.lipPaint];
      palette[GOLD]=design.rgb[p.design.trim];
      palette[EDGE]=palette[FACE].map(v=>Math.min(255,v*1.1+32));
    }
    for(const [k,v] of Object.entries(p.finish??{}))
      palette[finishes[k][0]]=v.slice(1).match(/../g).map(x=>parseInt(x,16));
    return palette;
  }
  const strip = (v, width) => 1 / (1 + v*v*width);
  // Roll off overlapping light strips to preserve detail on bright alloys.
  const highlight = v => v <= 205 ? v : 255 - 2500/(v-155);
  // Phong shading: reflections depend on the surface normal and position
  // at this pixel, never on where the triangulator placed a diagonal.
  function shadeMetal(pixels,off,metal,glint,nx,ny,nz,x,y) {
    const rx = 2*nx*nz + 0.39*x, ry = 2*ny*nz + 0.48*y;
    const keyLight = Math.max(0, -nx*0.52 + ny*0.66 + nz*0.54);
    const top = strip(ry - 0.34 + 0.28*rx, 68);
    const left = strip(rx + 0.72 - 0.23*ry, 310);
    const blue = strip(rx + 0.50 + 0.34*ry, 92);
    const edge = strip(rx - 0.81 + 0.15*ry, 170);
    const shade = 0.18 + 0.44*keyLight + 0.11*nz + 0.06*y + 0.56*top + 0.54*left + 0.60*edge;
    pixels[off]   = highlight(metal[0]*shade + glint*(11*blue + 39*edge));
    pixels[off+1] = highlight(metal[1]*shade + glint*(29*blue + 22*edge));
    pixels[off+2] = highlight(metal[2]*shade + glint*(57*blue +  9*edge));
  }
  const cache = new WeakMap();
  // Rasterize the original SVG once. Sample it in disc space so the print
  // follows the face when rotated, behind the actual rivets and vanes.
  function decal(c,canvas,p) {
    const fan=c.geometry.fan;
    if(!fan || typeof Image==='undefined' || !canvas.ownerDocument) return;
    const {o,geo}=fan;
    if(!o.tf_gr_wzor&&!o.tf_t1&&!o.tf_t2) return;
    const size=canvas.width<300?256:1024;
    const img=new Image(), svg=root.Turbofan.svg(o,geo,{linie:false});
    const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
    img.onload=()=>{
      URL.revokeObjectURL(url);
      if(cache.get(canvas)!==c || c.geometry.fan!==fan) return;
      const tmp=canvas.ownerDocument.createElement('canvas');
      tmp.width=tmp.height=size;
      const ctx=tmp.getContext('2d');
      ctx.drawImage(img,0,0,size,size);
      fan.pixels=ctx.getImageData(0,0,size,size).data;
      fan.scale=size/(2*root.Turbofan.promien(o,geo)*(fan.rcScale||1));fan.size=size;
      draw(canvas,p,c.view);
    };
    img.onerror=()=>URL.revokeObjectURL(url);
    img.src=url;
  }
  function draw(canvas, p, view = {}) {
    const { yaw = -0.46, pitch = -0.2, zoom = 1 } = view;
    const { width: w, height: h } = canvas;
    if (!w || !h) return;
    const rc=view.rcId && wheel.catalog.find(x=>x.id===view.rcId&&x.p.typ===1);
    const m = metrics(p), radius = view.radius || (rc?(rc.p.rc_srednica??wheel.base.rc_srednica)/2:m.rimDiameter/2);
    const withTyre = !rc && view.tyre === true && hasTyre(p);
    const key = [view.fit?JSON.stringify([p.rcFit,p.spacer,view.tyre]):null,view.rcId,p.diameter, p.width, p.et, p.spokes, p.twist, p.dish,JSON.stringify(p.design||p.wheel),JSON.stringify(p.fan),
      withTyre ? p.tyre : '', withTyre ? p.profile : '',withTyre?JSON.stringify(p.rubber):''].join('/');
    let c = cache.get(canvas);
    if (!c) {
      c = { ctx: canvas.getContext('2d') };
      cache.set(canvas, c);
    }
    // Changing preview resolution needs new buffers, not new geometry.
    if (c.image?.width !== w || c.image.height !== h) {
      c.image = c.ctx.createImageData(w,h);
      c.depth = new Float32Array(w*h);
    }
    c.view={...view};
    if (view.prepared) {
      c.geometry=view.prepared;c.key=null;
    } else if (c.key !== key) {
      if(view.fit){
        const scaled=fit.build(p,view.tyre);c.geometry=prepare(scaled);c.fitRadius=scaled.D/2;
      } else if(rc) {
        const v=[],f=[],mats=[];
        wheel.append(root.WheelGen.build({...wheel.base,...rc.p}),{
          point:(...a)=>v.push(...a)/3-1,
          tri:(a,b,c,material)=>{ f.push(a,b,c);mats.push(material); }
        });
        c.geometry=prepare({positions:new Float32Array(v),indices:new Uint32Array(f),materials:new Uint8Array(mats)});
      } else c.geometry = prepare(geometry(p, withTyre));
      c.key = key;
      decal(c,canvas,p);
    }
    const { positions: v, indices, normals, corners, screen, rotated, materials } = c.geometry;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < v.length; i += 3) {
      const z = cy*v[i+2] - sy*v[i];
      const x = cy*v[i] + sy*v[i+2], y = cp*v[i+1] - sp*z;
      screen[i] = x; screen[i+1] = y; screen[i+2] = sp*v[i+1] + cp*z;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x);
      y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    const palette=view.palette || finish(p);
    if(p.wheel||p.fan) {
      const o=wheel.config(p);
      for(const k of ['tf_kolor_tarczy','tf_kolor_lop','tf_kolor_nit'])
        palette.push(o[k].slice(1).match(/../g).map(x=>parseInt(x,16)));
    }
    for (let j = 0; j < normals.length; j += 3) {
      const z = cy*normals[j+2] - sy*normals[j];
      rotated[j] = cy*normals[j] + sy*normals[j+2];
      rotated[j+1] = cp*normals[j+1] - sp*z;
      rotated[j+2] = sp*normals[j+1] + cp*z;
    }
    const scale = 0.92 * Math.min(w/(x1-x0), h/(y1-y0)) * zoom;
    const tx = w/2 - scale*(x0+x1)/2, ty = h/2 + scale*(y0+y1)/2;
    const invRadius = 1/(scale*(view.fit?c.fitRadius:radius)), invTyre = !view.fit && withTyre ? 2/(scale*m.diameter) : 0;
    for (let j = 0; j < screen.length; j += 3) {
      screen[j] = tx + scale*screen[j];
      screen[j+1] = ty - scale*screen[j+1];
    }

    // Orthographic CPU z-buffer. Avoids canvas painter-order artefacts for
    // interleaved spokes and keeps the preview available without WebGL.
    const pixels = c.image.data, depth = c.depth, fan=c.geometry.fan;
    pixels.fill(0); depth.fill(-Infinity);
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i]*3, b = indices[i+1]*3, d = indices[i+2]*3;
      const ax = screen[a], ay = screen[a+1], az = screen[a+2];
      const bx = screen[b], by = screen[b+1], dx = screen[d], dy = screen[d+1];
      const det = (bx-ax)*(dy-ay) - (by-ay)*(dx-ax);
      if (det >= -1e-8) continue;
      const l = Math.max(0, Math.floor(Math.min(ax,bx,dx))), r = Math.min(w-1, Math.floor(Math.max(ax,bx,dx)));
      const t = Math.max(0, Math.floor(Math.min(ay,by,dy))), s = Math.min(h-1, Math.floor(Math.max(ay,by,dy)));
      const du = (dy-ay)/det, dv = (ay-by)/det, dz1 = screen[b+2]-az, dz2 = screen[d+2]-az;
      const ca = corners[i], cb = corners[i+1], cd = corners[i+2];
      const material = materials[i/3], base = palette[material];
      const rubber = material >= SIDE && material <= MOULD;
      const glint = material === BLACK ? 0.18 : material === GOLD ? 0.08 : 1;
      const textured=fan?.pixels && material===13 &&
        normals[ca+2]+normals[cb+2]+normals[cd+2]>1;
      for (let y = t; y <= s; y++) {
        let u = (l+0.5-ax)*du + (y+0.5-ay)*(ax-dx)/det;
        let q = (l+0.5-ax)*dv + (y+0.5-ay)*(bx-ax)/det;
        let id = y*w+l;
        for (let x = l; x <= r; x++, id++, u += du, q += dv) {
          if (u < -1e-8 || q < -1e-8 || u+q > 1.00000001) continue;
          const z = az + u*dz1 + q*dz2;
          if (z <= depth[id]) continue;
          depth[id] = z;
          const f = 1-u-q, off = id*4;
          let nx = rotated[ca]*f + rotated[cb]*u + rotated[cd]*q;
          let ny = rotated[ca+1]*f + rotated[cb+1]*u + rotated[cd+1]*q;
          let nz = rotated[ca+2]*f + rotated[cb+2]*u + rotated[cd+2]*q;
          const inv = 1/Math.sqrt(Math.max(1e-16,nx*nx + ny*ny + nz*nz));
          nx *= inv; ny *= inv; nz = Math.max(0,nz*inv);
          if (rubber) {
            const light = Math.max(0, -nx*0.46 + ny*0.74 + nz*0.49);
            const contour = Math.max(0, 0.88*nx + 0.47*ny - 0.38*nz);
            const shade = 0.51+0.58*light+0.42*contour+0.24*(1-nz)**3+0.10*(ty-y-0.5)*invTyre;
            pixels[off] = base[0]*shade;
            pixels[off+1] = base[1]*shade;
            pixels[off+2] = base[2]*shade;
          } else {
            shadeMetal(pixels,off,base,glint,nx,ny,nz,(x+0.5-tx)*invRadius,(ty-y-0.5)*invRadius);
          }
          if(textured) {
            const X=Math.floor(fan.size/2+fan.scale*(v[a]*f+v[b]*u+v[d]*q));
            const Y=Math.floor(fan.size/2-fan.scale*(v[a+1]*f+v[b+1]*u+v[d+1]*q));
            const src=4*(X+Y*fan.size);
            if(X>=0&&X<fan.size&&Y>=0&&Y<fan.size&&fan.pixels[src+3]>100) {
              const light=.63+.42*nzDisc(ca,cb,cd,f,u,q,normals);
              for(let j=0;j<3;j++) pixels[off+j]=fan.pixels[src+j]*light;
            }
          }
          pixels[off+3] = 255;
        }
      }
    }
    c.ctx.putImageData(c.image, 0, 0);
  }
  function nzDisc(a,b,c,f,u,q,n) {
    return Math.max(0,f*n[a+2]+u*n[b+2]+q*n[c+2]);
  }

  const Rim = { fields, defaults, metrics, decode, encode, mesh, stl, draw, hasTyre, section, casing, finishes, finish, prepare, meshSTL };
  if (typeof module !== 'undefined' && module.exports) module.exports = Rim;
  Rim.rcMesh=(p,rc)=>geometry(p,false,rc);
  root.Rim = Rim;
})(globalThis);

;
// RIM LAB · RC and display prototypes. All mesh coordinates in mm, +Z outward.
(function(root){
'use strict';
const R=root.Rim || require('./rim.js');
const tau=2*Math.PI, rad=tau/360, mix=(a,b,t)=>a+(b-a)*t;
const profiles=[
 ['Drift 1:10',52,26,12,5,5,5],['Mini-Z 1:28',20,8.5,0,2,0,7],
 ['Micro 1:24',24,10,7,3,2,6],['Crawler 1.9″',48.26,25,12,5,4,8],
 ['Kolekcja 1:18',26,11,0,2,0,9],['Makieta 1:8',60,28,0,6,0,5],
 ['Własny projekt',40,18,9,4,3,6]
];
const materials=['Aluminium polerowane','Aluminium szczotkowane','Diamond Cut','Lakier proszkowy','Chrom','Anodowanie','Carbon','Magnez','Cerakote'];
const sections=['Płaski','Soczewka','Trapez','Ceownik','Żebro T','Wklęsły'];
const curves=['Bézier','B-spline'];
const schema={
 D:[8,920],W:[2,535],et:[-150,300],hex:[0,80],clearance:[0,2],socket:[0,45],bore:[.5,180],wall:[.25,36],
 boss:[1,180],pad:[.25,80],lip:[0,190],spokes:[3,32,1],sweep:[-45,45],phase:[-180,180],hand:[0,1,1],
 form:[0,3,1],fork:[0,2,1],split:[12,58],gap:[8,45],bend:[0,1,1],section:[0,5,1],bank:[-40,40],pocket:[0,75],
 parts:[1,3,1],cap:[0,2,1],capD:[1,240],capH:[.2,90],bolts:[0,48,1],
 fan:[0,1,1],fanD:[2,990],fanH:[.2,50],spacing:[0,80],blades:[0,80,1],angle:[-55,55],height:[.2,100],bladeWidth:[3,30],
 art:[0,3,1],stripes:[1,64,1],rotate:[-180,180],logoSize:[2,65],logoX:[-45,45],logoY:[-45,45],
 material:[0,8,1],rough:[2,100],grain:[0,100],direction:[-180,180],cut:[0,100],exposure:[20,250],weave:[1,60],
 lighting:[0,2,1],lightAngle:[-180,180],useOriginal:[0,1,1]
};
function preset(i=0){
 const [,D,W,hex,bore,socket,spokes]=profiles[i],w=+(D*.033).toFixed(2);
 return {D,W,hex,bore,socket,spokes,clearance:.15,et:0,wall:w,boss:+Math.max(D*.185,(hex+.15)/Math.sqrt(3)+w+.4).toFixed(2),pad:+(D*.075).toFixed(2),
 lip:+(W*.16).toFixed(2),sweep:i===1?10:4,phase:0,hand:0,form:i===3?1:0,fork:i===1?1:0,split:36,gap:26,bend:0,
 section:1,bank:0,pocket:0,parts:i===3?3:1,cap:0,capD:+(D*.26).toFixed(2),capH:w,bolts:i===3?16:0,
 fan:0,fanD:+(D*.96).toFixed(2),fanH:+(D*.022).toFixed(2),spacing:w,blades:28,angle:22,height:2*w,bladeWidth:12,
 art:1,stripes:8,rotate:0,logoSize:24,logoX:0,logoY:0,text:'EMPYREAN',secondary:'MOTORSPORT LAB',
 material:0,rough:22,grain:32,direction:0,cut:72,exposure:105,weave:13,lighting:0,lightAngle:0,
 paint:'#c2cede',rim:'#e0e6ee',trim:'#f1ba6d',disc:'#ecf2f7',ink:'#122136',accent:'#02b8df',useOriginal:0,
 nodes:[[-35,35,0,7],[-12,19,3,6],[-9,15,1,5],[-10,16,-1,5],[-22,24,0,6]]};
}
function fromStudio(src){
 const p=preset(),d=src.diameter*25.4,k=d/p.D;
 for(const key of ['fanD','fanH','spacing','height','capD','capH'])p[key]=+(p[key]*k).toFixed(2);
 return {...p,useOriginal:1,D:+d.toFixed(2),W:+(src.width*25.4).toFixed(2),et:src.et,source:structuredClone(src)};
}
function check(ok,msg){if(!ok)throw Error(msg)}
function validate(p){
 check(p&&typeof p==='object','Brak osi');
 for(const [k,[a,b,int]] of Object.entries(schema))check(Number.isFinite(p[k])&&p[k]>=a&&p[k]<=b&&(!int||Number.isInteger(p[k])),'Poza zakresem: '+k);
 for(const k of ['paint','rim','trim','disc','ink','accent'])check(typeof p[k]==='string'&&/^#[a-f0-9]{6}$/i.test(p[k]),'Kolor '+k);
 for(const k of ['text','secondary'])check(typeof p[k]==='string'&&p[k].length<=48&&!/[\x00-\x1f]/.test(p[k]),'Nieprawidłowy napis');
 check(!p.logo || (typeof p.logo==='string'&&p.logo.length<1000000&&/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/.test(p.logo)),'Oczekiwano logo PNG');
 check(Array.isArray(p.nodes)&&p.nodes.length===5&&p.nodes.every(n=>Array.isArray(n)&&n.length===4&&n.every(Number.isFinite)&&n[0]>=-47&&n[0]<=-2&&n[1]>=2&&n[1]<=47&&Math.abs(n[2])<=24&&n[3]>=1&&n[3]<=22),'Błędne punkty ramienia');
 if(p.useOriginal){
   check(p.source&&R.decode(JSON.stringify(p.source)),'Brak wzoru Studio');
   check(Math.abs(p.D-p.source.diameter*25.4)<.01&&Math.abs(p.W-p.source.width*25.4)<.01&&p.et===p.source.et,'Niezgodne wymiary projektu źródłowego');
 }else{
   const hex=p.hex+p.clearance;
   check(p.wall*2<p.W && p.lip+1.7*p.wall<p.W && p.lip>=p.wall*.3,'Rant powinien mieć co najmniej 30% grubości ścianki i zostawić miejsce na bęben.');
   check(p.bore/2+p.wall<p.boss&&p.boss<p.D*.40-p.wall&&p.boss<p.D/2-1.6*p.wall,'Sprawdź promień piasty, otwór i ściankę.');
   if(p.hex>0)check(p.socket>0&&hex>p.bore+.1&&hex/Math.sqrt(3)+p.wall<p.boss,'HEX wymaga głębokości, miejsca na oś i pełnej ścianki piasty.');
   check(p.et>=-p.W/2&&p.et+p.pad<=p.W/2,'Płaszczyzna ET lub czoło piasty poza obręczą.');
 }
 check(!p.cap||p.capD<p.D*.62,'Zmniejsz dekielek.');
 check(!p.fan||p.fanH<p.fanD*.2,'Zbyt gruba osłona.');
 return p;
}
// Quartic Bézier or clamped cubic B-spline with one internal knot.
function curve(nodes,t,kind){
 const a=nodes.map(n=>n.slice()),knots=[0,0,0,0,.5,1,1,1,1];
 const degree=kind?3:4, end=kind&&t<.5?3:4;
 for(let j=1;j<=degree;j++)for(let i=end;i>end-degree+j-1;i--){
   const u=kind?(t-knots[i])/(knots[i+degree+1-j]-knots[i]):t;
   for(let c=0;c<4;c++)a[i][c]=mix(a[i-1][c],a[i][c],u);
 }
 return a[end];
}
function relief(a,section){return [0,1-a*a,Math.min(1,(1-a)*3),a**4,Math.max(0,1-4*a),a*a][section]}
function build(p){
 validate(p);
 const vertices=[],faces=[],mats=[],ids=[];
 let part='tarcza';
 const point=(r,a,z)=>{vertices.push(r*Math.cos(a),r*Math.sin(a),z);return vertices.length/3-1};
 const tri=(a,b,c,m)=>{faces.push(a,b,c);mats.push(m);ids.push(part)};
 const quad=(a,b,c,d,m)=>{tri(a,b,c,m);tri(a,c,d,m)};
 const ring=(r,z,n=144)=>Array.from({length:n},(_,i)=>point(r,i*tau/n,z));
 function bridge(a,b,m){
   for(let i=0;i<a.length;i++){const j=(i+1)%a.length;quad(a[i],b[i],b[j],a[j],m)}
 }
 function lathe(rows,n=144){
   const loops=rows.map(([r,z])=>ring(r,z,n));
   loops.forEach((v,i)=>bridge(v,loops[(i+1)%rows.length],rows[i][2]));
 }
 function solid(r,z,h,n,mat,x=0,y=0){
   const start=vertices.length,a=ring(r,z,n),b=ring(r,z+h,n),l=point(0,0,z),u=point(0,0,z+h);
   bridge(b,a,mat);
   a.forEach((v,i)=>{const j=(i+1)%n;tri(l,a[j],v,mat);tri(u,b[i],b[j],mat)});
   for(let i=start;i<vertices.length;i+=3){vertices[i]+=x;vertices[i+1]+=y}
 }
 const r=p.D/2,H=p.W/2,w=p.wall,web=r-1.6*w,z=H-p.lip,top=p.et+p.pad;
 if(p.useOriginal){
   part='studio';
   const q=structuredClone(p.source);delete q.fan;if(q.wheel)q.wheel.turbo=false;
   const source=R.mesh(q);
   for(const v of source.positions)vertices.push(v);
   for(let j=0;j<source.indices.length;j+=3)tri(source.indices[j],source.indices[j+1],source.indices[j+2],source.materials[j/3]);
 }else{
   const n=p.spokes, stride=36,N=n*stride, hex=(p.hex+p.clearance)/2;
   const bottom=p.hex?p.et-p.socket:p.et;
   const regular=(radius,h)=>ring(radius,h,N);
   const inner=regular(p.bore/2,p.et),outer=regular(p.bore/2,top);
   bridge(inner,outer,5);
   let rear=inner;
   if(p.hex){
     const polygon=h=>Array.from({length:N},(_,i)=>{
       const a=i*tau/N;
       return point(hex/Math.cos((a+Math.PI/6)%(Math.PI/3)-Math.PI/6),a,h);
     });
     const roof=polygon(p.et),mouth=polygon(bottom);
     bridge(roof,inner,4);bridge(mouth,roof,5);rear=mouth;
   }
   const upper=regular(p.boss,top),lower=regular(p.boss,bottom);
   bridge(outer,upper,4);bridge(lower,rear,4);
   const start=p.boss,span=web-start,steps=48;
   const rows=[],sign=p.hand?-1:1;
   for(let i=0;i<=steps;i++){
     const t=i/steps,s=Math.sin(Math.PI*t),[left,right,dz,thick]=curve(p.nodes,t,p.bend);
     const steel=p.form===1,disc=p.form===2,solidFace=p.form===3;
     const window=steel?Math.sqrt(Math.max(0,1-((t-.58)/.30)**2)):0;
     const L=steel?-.47+.21*window:left/100,U=steel?.47-.21*window:right/100;
     const lanes=[L,...[.25,.5,.75].flatMap(a=>{
       // Centre each secondary slot in the material left after the primary split.
       const half=p.gap/200,centre=a===.5?a:a<.5?.25-half/2:.75+half/2;
       const b=a===.5?half:.56*half;
       return [mix(L,U,centre-b),mix(L,U,centre+b)]}),U,1+L];
     const spans=[6,2,6,2,6,2,6,6];
     const front=[],back=[],on=[];
     const mid=(i+.5)/steps;
     for(let k=0;k<n;k++){
       let index=0;
       for(let col=0;col<8;col++)for(let j=0;j<spans[col];j++,index++){
         const f=j/spans[col],u=mix(lanes[col],lanes[col+1],f),v=(u-L)/(U-L);
         const straight=(index/stride-.5);
         const coord=mix(straight,u,Math.min(1,t*steps/4,(1-t)*steps/4));
         const angle=tau*(k+coord+.5)/n+rad*sign*p.sweep*t;
         const fork=p.form===0?p.fork:0;
         const voidCell=col===7?(solidFace?false:steel?mid>.28&&mid<.88:disc?mid>.48&&mid<.84:mid>.04&&mid<.96):
           (fork&&col===3&&mid>p.split/100&&mid<.96)||(fork===2&&(col===1||col===5)&&mid>p.split/100+.23&&mid<.94);
         const a=col===7?1:Math.abs(2*v-1);
         const raise=relief(a,p.section);
         const depth=mix(mix(top-bottom,w,t),thick*p.D/100,s);
         const h=mix(top,z,t)+s*(dz*p.D/100+(steel?-w*1.6*Math.sin(t*Math.PI):0)
           +depth*(.24*raise+(col===7?0:(v-.5)*Math.sin(p.bank*rad))));
         const pocket=col%2===0?depth*p.pocket/100*Math.sin(f*Math.PI)**2*s*s:0;
         const rr=start+span*t;
         front.push(i===0?upper[k*stride+index]:point(rr,angle,h));
         back.push(i===0?lower[k*stride+index]:point(rr,angle,h-depth+pocket));
         on.push(!voidCell);
       }
     }
     rows.push({front,back,on});
   }
   for(let i=0;i<steps;i++){
     const a=rows[i],b=rows[i+1];
     for(let j=0;j<N;j++)if(a.on[j]){
       const k=(j+1)%N;
       quad(a.front[j],b.front[j],b.front[k],a.front[k],0);
       quad(a.back[k],b.back[k],b.back[j],a.back[j],4);
       if(!a.on[(j+N-1)%N])quad(b.front[j],a.front[j],a.back[j],b.back[j],6);
       if(!a.on[k])quad(a.front[k],b.front[k],b.back[k],a.back[k],6);
       if(i&&!rows[i-1].on[j])quad(a.front[j],a.front[k],a.back[k],a.back[j],6);
       if(i<steps-1&&!b.on[j])quad(b.front[k],b.front[j],b.back[j],b.back[k],6);
     }
   }
   const last=rows.at(-1),seam=z-w*.5,phase=rad*sign*p.sweep;
   const loop=(radius,h)=>Array.from({length:N},(_,i)=>point(radius,i*tau/N+phase,h));
   let prev=last.front;
   const add=(radius,h,m)=>{const next=loop(radius,h);bridge(prev,next,m);prev=next};
   if(p.parts>1){bridge(prev,last.back,6);part='rant';prev=last.front}
   add(r-w,z,12);add(r-w*.7,H-w*.26,12);add(r-w*.48,H,1);add(r+w*.36,H,12);
   add(r+w*.36,H-w*.5,1);add(r,H-w*.6,12);
   let splitLoop;
   if(p.parts===3){
     add(r,seam,12);add(web,seam,4);bridge(prev,last.front,6);
     part='bęben';prev=splitLoop=loop(web,seam);add(r,seam,4);
   }
   add(r,-H+w*.6,12);add(r+w*.36,-H+w*.5,1);add(r+w*.36,-H,12);
   add(r-w,-H,12);add(r-w,z-w,4);bridge(prev,last.back,4);
   if(p.parts===2)bridge(last.back,last.front,6);
   if(p.parts===3)bridge(last.back,splitLoop,6);
   if(p.bolts){
     part='śruby';const pitch=r-.08*w;
     for(let i=0;i<p.bolts;i++)solid(.24*w,H,.18*w,6,3,pitch*Math.cos(tau*i/p.bolts),pitch*Math.sin(tau*i/p.bolts));
   }
 }
 if(!p.useOriginal && p.phase){
   const a=p.phase*rad,c=Math.cos(a),s=Math.sin(a);
   for(let i=0;i<vertices.length;i+=3){
     const x=vertices[i],y=vertices[i+1];vertices[i]=x*c-y*s;vertices[i+1]=x*s+y*c;
   }
 }
 let peak=-Infinity;for(let i=2;i<vertices.length;i+=3)peak=Math.max(peak,vertices[i]);
 if(p.fan){
   part='osłona';
   const F=p.fanD/2,base=peak+p.spacing,h=base+p.fanH;
   lathe([[.13*F,h,13],[F,h,1],[F,base,4],[.13*F,base,2]]);
   part='łopatki';
   for(let i=0;i<p.blades;i++){
     const side=.29*tau/p.blades,rot=i*tau/p.blades;
     const blade=(r,a)=>[point(r,a,h),point(r,a+side,h),point(r,a+side,h+p.height),point(r,a,h+p.height)];
     const a=blade(F*(1-p.bladeWidth/100),rot),b=blade(F,rot+Math.tan(p.angle*rad)*p.bladeWidth/100);
     bridge(b,a,14);quad(...a.reverse(),14);quad(...b,14);
   }
   peak=h;
 }
 if(p.cap){
   part='dekielek';const radius=p.capD/2,b=p.fan?peak:p.useOriginal?peak:top;
   solid(radius,b,p.capH,p.cap===2?6:96,3);
   if(p.cap===2)solid(radius*.58,b+p.capH,p.capH*.16,48,5);
 }
 const mesh={positions:new Float32Array(vertices),indices:new Uint32Array(faces),materials:new Uint8Array(mats),ids};
 return mesh;
}
function piece(mesh,id){
 if(!id)return mesh;
 const indices=[],materials=[],positions=[],map=new Map();
 mesh.ids.forEach((key,i)=>{if(key===id){
   for(const v of mesh.indices.subarray(i*3,i*3+3)){
     if(!map.has(v)){map.set(v,positions.length/3);positions.push(...mesh.positions.subarray(3*v,3*v+3))}
     indices.push(map.get(v));
   }
   materials.push(mesh.materials[i]);
 }});
 check(indices.length,'Brak części');
 return {positions:new Float32Array(positions),indices:new Uint32Array(indices),materials:new Uint8Array(materials)};
}
const api={relief,profiles,materials,sections,curves,schema,preset,fromStudio,validate,curve,build,piece};
root.Atelier=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);

;
// Offline lighting studio. Build linear HDR panoramas from area lights and
// store the mip chain in half-float textures. No remote assets or CDN.
(function(A){
'use strict';
const vertex=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float surface;
uniform mat3 spin;
uniform vec3 scale;
uniform float centerZ;
out vec3 localP;
out vec3 N;
flat out int mat;
void main(){
 localP=point;N=spin*normal;mat=int(surface);
 vec3 pos=spin*(point-vec3(0.,0.,centerZ));
 gl_Position=vec4(pos*scale,1.);
}`;
const fragment=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec3 localP;
in vec3 N;
flat in int mat;
uniform vec3 rgb[16];
uniform int style;
uniform float rough, grain, angle, cut, weave, sizeR, exposure, light, fanD;
uniform sampler2D environmentMap, printMap;
out vec4 outColor;
const float pi=3.14159265;
vec3 env(vec3 d,float r){
 vec2 uv=vec2(atan(d.z,d.x)/(2.*pi)+light+.5,acos(clamp(d.y,-1.,1.))/pi);
 return textureLod(environmentMap,uv,r*7.5).rgb;
}
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){
 vec3 n=normalize(N),V=vec3(0.,0.,1.);
 vec3 albedo=pow(rgb[mat],vec3(2.2));
 float metal=.87,r=rough;
 vec2 uv=localP.xy/sizeR;
 vec2 t=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*uv;
 float noise=hash(floor(vec2(t.x,t.y+localP.z/sizeR)*410.))-.5;
 float wave=sin(t.y*740.);
 if(mat==13){
   vec4 sticker=texture(printMap,vec2(.5)+vec2(1.,-1.)*localP.xy/fanD);
   albedo=mix(albedo,pow(sticker.rgb,vec3(2.2)),sticker.a);r=.46;metal=.08;
 }else if(mat==3||mat==14||mat==15){r=.28;metal=.72;}
 else if(mat==5||mat==6||mat==2){r=.47;metal=.42;}
 else if(style==0){r+=noise*grain*.12;n.xy+=vec2(.005,.012)*wave*grain;}
 else if(style==1){
   float brush=hash(vec2(floor(t.y*410.),floor(t.x*3.)))-.5;
   r+=brush*.23*grain;n.xy+=vec2(sin(angle),cos(angle))*brush*.12*grain;
   albedo*=1.+brush*.24*grain;
 }else if(style==2){
   if(length(uv)>1.-cut && abs(n.z)>.22){
     float line=sin(length(uv)*890.);
     albedo=mix(albedo,vec3(.76,.8,.86),.83);r=.19+grain*.08*line;
     n.xy+=.027*uv*line*grain;
   }else{albedo*=.18;metal=.4;}
 }else if(style==3){metal=.1;n.xy+=vec2(noise,hash(floor(t*410.)+1.)-.5)*.16*grain;r+=noise*.23*grain;}
 else if(style==4){metal=1.;r*=.55;albedo=mix(vec3(.92),albedo,grain);}
 else if(style==5){metal=.62;albedo=pow(albedo,vec3(1.+grain));r+=.04*noise;}
 else if(style==6){
   vec2 f=t*weave;float direction=mod(floor(f.x)+floor(f.y),2.);
   float a=mix(f.x,f.y,direction);
   float thread=sin(pi*fract(a));
   albedo*=.018+.12*thread*(.55+.45*direction);r+=grain*(.23-.2*thread);
   n.xy+=vec2(direction,1.-direction)*cos(a*pi*2.)*grain*.115;metal=.48;
 }else if(style==7){albedo*=vec3(.79,.74,.66)*(1.+noise*grain*.3);metal=.6;r+=noise*.19*grain;}
 else {metal=.04;r=max(.52,r);n.xy+=vec2(noise)*grain*.065;}
 n=normalize(n);r=clamp(r,.035,.98);
 float nv=max(dot(n,V),.001);
 vec3 base=mix(vec3(.043),albedo,metal);
 vec3 fresnel=base+(1.-base)*pow(1.-nv,5.);
 vec3 L=normalize(vec3(-.5,.75,.7)),H=normalize(V+L);
 float nl=max(dot(n,L),0.),nh=max(dot(n,H),0.);
 float a2=r*r*r*r,k=(r+1.)*(r+1.)*.125;
 float D=a2/(pi*pow(nh*nh*(a2-1.)+1.,2.)+.00001);
 float G=nv/(nv*(1.-k)+k)*nl/(nl*(1.-k)+k);
 vec3 reflection=env(reflect(-V,n),r)*fresnel*(1.-.45*r);
 vec3 diffuse=albedo*(1.-metal)*(env(n,.86)*.54+.55*nl);
 vec3 c=reflection+diffuse+albedo*.105+min(vec3(2.),D*G*fresnel/(4.*nv+.001))*.38;
 c*=exposure;
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
 outColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);
}`;
function sky(mode){
 const pixels=new Float32Array(512*256*4);
 for(let y=0;y<256;y++)for(let x=0;x<512;x++){
   const lon=(x/512-.5)*2*Math.PI,lat=(.5-y/256)*Math.PI;
   const panel=(a,b,w,h)=>Math.exp(-(((lon-a)/w)**8+((lat-b)/h)**8));
   const strip=3.7*panel(-.76,.36,.15,.78)+2.4*panel(1.92,.74,1.05,.14)+5*panel(2.7,-.14,.085,.89);
   const v=.12+.34*(1+Math.sin(lat))+.42*Math.cos(lon*4)*Math.cos(lon*4)+strip;
   const c=mode===0?[v*.89,v*.96,v*1.08]:mode===1?
     [v*.63+3*panel(1.12,-.2,.36,.45),v*.48,v*.32]:[v*.21,v*.27+strip*.6,v*.46+strip];
   pixels.set([...c,1],(y*512+x)*4);
 }
 return pixels;
}
function gpu(canvas){
 const g=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
 if(!g)throw Error('WebGL 2 niedostępny');
 const program=g.createProgram();
 for(const [type,src] of [[g.VERTEX_SHADER,vertex],[g.FRAGMENT_SHADER,fragment]]){
   const shader=g.createShader(type);g.shaderSource(shader,src);g.compileShader(shader);
   if(!g.getShaderParameter(shader,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(shader));
   g.attachShader(program,shader);g.deleteShader(shader);
 }
 g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));
 g.useProgram(program);g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);
 const loc=name=>g.getUniformLocation(program,name),buffer=g.createBuffer();
 g.bindBuffer(g.ARRAY_BUFFER,buffer);
 for(let i=0;i<3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,i===2?1:3,g.FLOAT,false,28,i*12)}
 const env=g.createTexture(),art=g.createTexture();
 g.uniform1i(loc('environmentMap'),0);g.uniform1i(loc('printMap'),1);
 let prev,texture,mode;
 return function(mesh,p,view,palette,print){
   if(mesh!==prev){
     const {positions:v,normals,indices:f,corners}=mesh,data=new Float32Array(f.length*7);
     for(let i=0,j=0;i<f.length;i++){
       let a=f[i]*3,b=corners[i];
       data[j++]=v[a];data[j++]=v[a+1];data[j++]=v[a+2];
       data[j++]=normals[b];data[j++]=normals[b+1];data[j++]=normals[b+2];data[j++]=mesh.materials[Math.floor(i/3)];
     }
     g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);prev=mesh;
   }
   if(mode!==p.lighting){
     g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,env);
     g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
     g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
     let pixels=sky(p.lighting),w=512,h=256;
     for(let level=0;level<=9;level++){
       g.texImage2D(g.TEXTURE_2D,level,g.RGBA16F,w,h,0,g.RGBA,g.FLOAT,pixels);
       const nw=Math.max(w>>1,1),nh=Math.max(h>>1,1),small=new Float32Array(nw*nh*4);
       for(let y=0;y<nh;y++)for(let x=0;x<nw;x++)for(let j=0;j<4;j++){
         const a=(2*y*w+2*x)*4+j,b=a+(h>1?4*w:0);
         small[4*(y*nw+x)+j]=(pixels[a]+pixels[a+4]+pixels[b]+pixels[b+4])*.25;
       }
       w=nw;h=nh;pixels=small;
     }
     mode=p.lighting;
   }
   if(texture!==print){
     g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,art);
     g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,print);
     g.generateMipmap(g.TEXTURE_2D);texture=print;
   }
   const {yaw,pitch,zoom}=view,c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch);
   const w=canvas.width,h=canvas.height;
   g.viewport(0,0,w,h);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
   const k=1.79*zoom*Math.min(w,h)/Math.max(p.D,p.W,p.fan?p.fanD:0);
   g.uniformMatrix3fv(loc('spin'),false,[c,s*v,-s*u,0,u,v,s,-v*c,u*c]);
   g.uniform3f(loc('scale'),k/w,k/h,-1/(p.D+p.W+p.fanD+p.height+p.pad+Math.abs(p.et)+p.spacing+120));
   g.uniform3fv(loc('rgb[0]'),palette.flat().map(n=>n/255));
   g.uniform1i(loc('style'),p.material);
   for(const [key,value] of Object.entries({centerZ:0,rough:p.rough/100,grain:p.grain/100,angle:p.direction*Math.PI/180,
    cut:p.cut/100,weave:p.weave,sizeR:p.D/2,exposure:p.exposure/100,light:p.lightAngle/360,fanD:p.fanD}))g.uniform1f(loc(key),value);
   g.drawArrays(g.TRIANGLES,0,mesh.indices.length);
   if(g.getError()!==g.NO_ERROR)throw Error('Błąd WebGL');
 };
}
function renderer(host){
 let canvas,drawGPU,print,geometry,prepared,preview;
 const cpu=()=>{
   canvas=document.createElement('canvas');host.replaceChildren(canvas);drawGPU=null;
 };
 cpu();
 try{drawGPU=gpu(canvas)}catch(e){console.warn('RIM LAB',e.message);cpu()}
 canvas.addEventListener('webglcontextlost',()=>{cpu();preview?.()});
 function draw(mesh,p,view,sticker){
   preview=()=>draw(mesh,p,view,sticker);
   const w=host.clientWidth,h=host.clientHeight;
   if(!w||!h)return;
   const k=Math.min(drawGPU?2:1.35,1780/Math.max(w,h));
   const cw=Math.round(w*k),ch=Math.round(h*k);
   if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
   if(mesh!==geometry){prepared=Rim.prepare(mesh);geometry=mesh;print=null}
   const rgb=s=>s.slice(1).match(/../g).map(x=>parseInt(x,16));
   const palette=[p.paint,p.rim,'#374055',p.trim,p.paint,'#181e26','#606979',...Array(5).fill(p.paint),p.rim,p.disc,p.accent,p.trim].map(rgb);
   if(drawGPU){
     try{drawGPU(prepared,p,view,palette,sticker);return 'GPU · PBR / HDR'}
     catch(e){console.warn(e.message);cpu();return draw(mesh,p,view,sticker)}
   }
   if(p.fan&&print!==sticker){
     const size=sticker.width;
     prepared.fan={pixels:sticker.getContext('2d').getImageData(0,0,size,size).data,size,scale:size/p.fanD};print=sticker;
   }
   Rim.draw(canvas,Rim.defaults(),{...view,prepared,palette,radius:p.D/2});
   return 'CPU · kolor bazowy';
 }
 return {draw,release:()=>{preview=null;if(drawGPU)canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()}};
}
A.renderer=renderer;
})(Atelier);

;
(function(A){
'use strict';
const key='empyrean.rim.atelier.1', format='EMPYREAN-RC/1';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function sticker(p){
 const d=p.fanD;
 let body='<rect x="-500" y="-500" width="1000" height="1000" fill="'+p.disc+'"/>';
 for(let i=0;i<p.stripes;i++){
   const a=360*i/p.stripes,w=Math.min(132,590/p.stripes),color=i%2?p.ink:p.accent;
   const mark=['','<path d="M75 0L490 -'+w+'L490 0Z"/>',
    '<path d="M160 0L460 -'+w+'L470 0L190 '+w/3+'Z"/>',
    '<rect x="101" y="0" width="315" height="'+w/2+'" rx="6"/>'][p.art];
   body+='<g transform="rotate('+a+')" fill="'+color+'">'+mark+'</g>';
 }
 body+='<circle fill="none" r="345" stroke="'+p.disc+'" stroke-width="92"/>';
 body+='<circle fill="none" r="398" stroke="'+p.accent+'" stroke-width="5"/>';
 body+='<g font-family="Arial,sans-serif" text-anchor="middle" font-weight="900" fill="'+p.ink+'">';
 for(const [text,side] of [[p.text,1],[p.secondary,-1]]){
   const letters=Array.from(text),delta=Math.min(10,146/letters.length);
   letters.forEach((c,i)=>body+='<text transform="rotate('+side*delta*(i-(letters.length-1)/2)+')" y="'+(-side*345+18)+'" font-size="'+Math.min(61,delta*6)+'">'+esc(c)+'</text>');
 }
 body+='</g>';
 if(p.logo){const s=p.logoSize*10;body+='<image x="'+(10*p.logoX-s/2)+'" y="'+(10*p.logoY-s/2)+'" width="'+s+'" height="'+s+'" href="'+p.logo+'"/>'}
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+d+'mm" height="'+d+'mm" viewBox="-500 -500 1000 1000"><defs><clipPath id="annulus"><path clip-rule="evenodd" d="M-500 0a500 500 0 1 0 1000 0a500 500 0 1 0 -1000 0M-65 0a65 65 0 1 0 130 0a65 65 0 1 0 -130 0"/></clipPath></defs><g clip-path="url(#annulus)" transform="rotate('+p.rotate+')">'+body+'</g></svg>';
}
function parse(text){
 if(text.length>2600000)throw Error('Zbyt duży plik projektu 3D.');
 const doc=JSON.parse(text);
 if(doc?.format!==format||![0,1].includes(doc.axis)||!Array.isArray(doc.axles)||doc.axles.length!==2)throw Error('Otwórz projekt 3D z dwiema osiami.');
 doc.axles.forEach(A.validate);return doc;
}
A.sticker=sticker;A.parse=parse;
A.open=({dialog,modal,part,save,section=0,profile})=>{
 let project={format,axis:0,axles:[A.preset(),{...A.preset(),W:29,lip:6}]};
 let warning='';
 try{const saved=localStorage.getItem(key);if(saved)project=parse(saved)}catch{warning='Brak odczytu pamięci lokalnej. Zapisz JSON przed zamknięciem.'}
 let tab=section,selected='',past=[],future=[],frame=0,token=0,drag,disposed=false;
 const box=dialog('RIM LAB   /   Projektowanie 3D','atelier');
 box.innerHTML='<div class="atTop"><div class="atGroup" id="atAxle"></div><div class="atGroup" id="atActions"></div></div>'+
  '<div class="atLayout"><div class="atView"><div id="atHost" role="img" aria-label="Model koła, przeciągnij, aby obrócić" tabindex="0"></div>'+
  '<div class="atCaption"><b id="atSpec"></b><small id="atEngine"></small></div><div class="atGroup" id="atCamera"></div></div>'+
  '<div class="atPanel"><div class="atGroup" id="atNav"></div><div id="atFields"></div></div></div>'+
  '<div class="atBottom"><div><b id="atStat"></b><small id="atNote" role="status"></small></div><div class="atGroup" id="atOutput"></div></div>';
 const $=id=>box.querySelector('#at'+id),field=$('Fields'),host=$('Host'),renderer=A.renderer(host);
 const current=()=>project.axles[project.axis];
 let mesh,visible,print=document.createElement('canvas'),view={yaw:-.43,pitch:-.19,zoom:1};
 function el(parent,tag,text,cls){
   const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;parent.append(e);return e;
 }
 function note(s){$('Note').textContent=s;$('Note').classList.toggle('atWarn',!!s)}
 function safe(fn){return async e=>{try{await fn(e)}catch(err){note(err.message)}}}
 function btn(parent,label,fn,on=false){
   const b=el(parent,'button',label);b.onclick=safe(fn);if(on)b.classList.add('atActive');return b;
 }
 function sel(parent,label,options,value,fn){
   const line=el(parent,'label',label,'atSelect'),control=el(line,'select');
   control.setAttribute('aria-label',label);
   options.forEach(([k,label])=>control.add(new Option(label,k)));
   control.value=value;control.onchange=safe(()=>fn(control.value));return control;
 }
 function render(){
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(safe(()=>{
     if(disposed||!visible)return;
     $('Engine').textContent=renderer.draw(visible,current(),view,print);
   }));
 }
 function graphic(){
   const p=current(),id=++token;
   print=document.createElement('canvas');print.width=print.height=p.fan?1024:2;
   if(!p.fan)return;
   const svg=sticker(p),img=new Image(),url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
   img.onload=()=>{
     URL.revokeObjectURL(url);if(id!==token||disposed)return;
     const c=document.createElement('canvas');c.width=c.height=1024;
     c.getContext('2d').drawImage(img,0,0,1024,1024);print=c;render();
   };
   img.onerror=()=>{URL.revokeObjectURL(url);if(id===token)note('Błąd odczytu grafiki.')};img.src=url;
 }
 function preview(){
   if(!mesh.ids.includes(selected))selected='';
   visible=A.piece(mesh,selected);
   const p=current();
   $('Spec').textContent=(project.axis?'TYŁ':'PRZÓD')+'   /   Ø '+p.D+' × '+p.W+' mm  ·  ET '+p.et;
   $('Stat').textContent=(visible.indices.length/3).toLocaleString('pl-PL')+' trójkątów · E0 · sprawdź wymiary i wydruk próbny';
   const output=$('Output');output.replaceChildren();
   sel(output,'Część',[['','Cały zespół'],...Array.from(new Set(mesh.ids),s=>[s,s])],selected,id=>{selected=id;preview()});
   btn(output,'STL · mm',()=>save(Rim.meshSTL(visible),'-RC-'+(project.axis?'tyl':'przod')+'-'+(selected||'zestaw')+'.stl','model/stl'),true);
   if(p.fan)btn(output,'SVG 1:1',()=>save(sticker(current()),'-RC-Turbofan.svg','image/svg+xml'));
   btn(output,'PNG',()=>host.querySelector('canvas').toBlob(blob=>{if(blob)save(blob,'-RC.png','image/png')}));
   render();
 }
 function persist(){
   try{localStorage.setItem(key,JSON.stringify(project))}catch{note('Brak zapisu lokalnego. Pobierz JSON.')}
 }
 function apply(next,rebuild=true,lightOnly=false,history=true){
   const p=next.axles[next.axis];
   try{A.validate(p);if(!lightOnly)mesh=A.build(p)}
   catch(e){note(e.message+' Przywrócono ostatnie poprawne ustawienie.');panel();return false}
   if(history){past.push(project);if(past.length>25)past.shift();future=[]}
   project=next;note('');persist();toolbar();
   if(rebuild)panel();
   if(!lightOnly||tab===2)graphic();
   if(lightOnly)render();else preview();
   return true;
 }
 function update(p,rebuild=true,lightOnly=false){
   const axles=project.axles.slice();axles[project.axis]=p;return apply({...project,axles},rebuild,lightOnly);
 }
 const put=(key,value,rebuild=false,visual=false)=>update({...current(),[key]:value},rebuild,visual);
 function toolbar(){
   const row=$('Axle'),tools=$('Actions');row.replaceChildren();tools.replaceChildren();
   ['Przód','Tył'].forEach((label,i)=>btn(row,label,()=>{if(i!==project.axis){selected='';apply({...project,axis:i},true,false,false)}},project.axis===i));
   btn(row,project.axis?'Tył → przód':'Przód → tył',()=>{
     const axles=project.axles.slice();axles[1-project.axis]=structuredClone(current());apply({...project,axles});
   });
   const step=(a,b)=>{if(!a.length)return;const next=a.pop();b.push(project);apply(next,true,false,false)};
   btn(tools,'Cofnij',()=>step(past,future)).disabled=!past.length;
   btn(tools,'Ponów',()=>step(future,past)).disabled=!future.length;
   btn(tools,'Wczytaj projekt 3D',()=>file('.json',async f=>{if(f.size>2700000)throw Error('Zbyt duży plik.');const doc=parse(await f.text());doc.axles.forEach(A.build);if(!disposed)apply(doc)}));
   btn(tools,'Zapisz projekt 3D',()=>save(JSON.stringify(project),'-RC.json'));
 }
 function file(accept,fn){const i=document.createElement('input');i.type='file';i.accept=accept;i.onchange=safe(()=>i.files[0]&&fn(i.files[0]));i.click()}
 function input(key,label,step=.1){
   const row=el(field,'label',label,'atNumber'),input=el(row,'input'),[min,max,int]=A.schema[key];
   Object.assign(input,{type:'number',min,max,step:int?1:step,value:current()[key],id:'rc-'+key});
   input.setAttribute('aria-label',label);input.onchange=safe(()=>put(key,input.valueAsNumber,false,tab===3||['rotate','logoSize','logoX','logoY','stripes'].includes(key)));
   input.onkeydown=e=>{if(e.key==='Enter')input.blur()};
 }
 function options(key,label,list){
   const s=sel(field,label,list.map((n,i)=>[i,n]),current()[key],v=>put(key,+v,true,tab===3));s.id='rc-'+key;
 }
 function color(key,label){
   const row=el(field,'label',label,'atNumber'),i=el(row,'input');
   Object.assign(i,{type:'color',value:current()[key]});i.onchange=safe(()=>put(key,i.value,false,true));
 }
 const title=s=>el(field,'h3',s);
 const hint=s=>el(field,'p',s);
 let plane=0,station=2;
 function sketch(){
   const p=current(),nodes=structuredClone(p.nodes);
   const tabs=el(field,'div',null,'atGroup');
   ['XY · plan','XZ · profil','YZ · przekrój'].forEach((v,i)=>btn(tabs,v,()=>{plane=i;panel()},plane===i));
   if(plane===2)sel(field,'Punkt sterujący',nodes.map((_,i)=>[i,'P'+(i+1)]),station,v=>{station=+v;panel()});
   const canvas=el(field,'canvas');canvas.width=570;canvas.height=300;
   canvas.style.touchAction='none';canvas.style.cursor='crosshair';
   canvas.setAttribute('aria-label','Przeciągnij punkty lub wpisz współrzędne w tabeli');
   const c=canvas.getContext('2d'),colors=['#55dcff','#55dcff','#edc68d','#77c9a6'];
   let points=[],grab;
   function draw(){
     points=[];c.fillStyle='#0a1019';c.fillRect(0,0,570,300);
     c.strokeStyle='#25364b';c.lineWidth=1;
     for(let j=0;j<=4;j++){c.beginPath();c.moveTo(25+130*j,0);c.lineTo(25+130*j,300);c.stroke()}
     function dot(j,k,x,y){
       points.push({j,k,x,y});c.beginPath();c.fillStyle=colors[k];c.arc(x,y,9,0,7);c.fill();
     }
     if(plane===2){
       const [l,r,z,d]=nodes[station],x=285+5*l,w=5*(r-l),y=112-3.8*z,h=3.8*d;
       c.beginPath();c.moveTo(x,y+h);c.lineTo(x+w,y+h);
       for(let i=40;i>=0;i--){
         const v=i/40,a=Math.abs(2*v-1);
         c.lineTo(x+w*v,y-h*(.24*A.relief(a,p.section)+(v-.5)*Math.sin(p.bank*Math.PI/180)));
       }
       c.closePath();c.fillStyle='#28435b';c.fill();
       dot(station,0,x,y+h/2);dot(station,1,x+w,y+h/2);
       dot(station,2,x+w/2,y);dot(station,3,x+w/2,y+h);
     }else for(const k of plane?[2,3]:[0,1]){
       const y=row=>plane?112-3.8*(row[2]-(k===3?row[3]:0)):150-2.8*row[k];
       c.lineWidth=3;c.strokeStyle=colors[k];c.beginPath();
       for(let i=0;i<=100;i++)c.lineTo(25+5.2*i,y(A.curve(nodes,i/100,p.bend)));c.stroke();
       nodes.forEach((row,j)=>dot(j,k,25+130*j,y(row)));
     }
   }
   draw();
   function pos(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*570/b.width,(e.clientY-b.top)*300/b.height]}
   canvas.onpointerdown=e=>{
     const [x,y]=pos(e),dist=a=>Math.hypot(x-a.x,y-a.y);
     grab=points.sort((a,b)=>dist(a)-dist(b))[0];
     if(dist(grab)>30){grab=null;return}
     canvas.setPointerCapture(e.pointerId);
   };
   canvas.onpointermove=e=>{
     if(!grab)return;
     const [x,y]=pos(e),{j,k}=grab,row=nodes[j];
     const val=k<2?(plane===2?(x-285)/5:(150-y)/2.8):k===2?(112-y)/3.8:row[2]+(y-112)/3.8;
     row[k]=Math.max([-47,2,-24,1][k],Math.min([-2,47,24,22][k],Math.round(val*10)/10));draw();
   };
   canvas.onpointerup=()=>{if(grab){grab=null;put('nodes',nodes,true)}};
   canvas.onpointercancel=()=>{grab=null;panel()};
   hint('Przeciągnij punkty. Złoty ustawia wysokość, zielony grubość. YZ pokazuje przekrój sterujący przed wycięciami.');
   const grid=el(field,'div',undefined,'atNodes');
   for(const h of ['P','L','Prawa','Z','Grub.'])el(grid,'span',h);
   p.nodes.forEach((row,i)=>{
     el(grid,'span',i+1);
     row.forEach((v,j)=>{
       const q=el(grid,'input');q.type='number';q.value=v;q.step=.5;
       q.setAttribute('aria-label',['Lewa','Prawa','Wysokość','Grubość'][j]+' · punkt '+(i+1));
       q.onchange=safe(()=>{const nodes=structuredClone(current().nodes);nodes[i][j]=q.valueAsNumber;put('nodes',nodes,true)});
       q.onkeydown=e=>{if(e.key==='Enter')q.blur()};
     });
   });
   hint('Od piasty do rantu. Lewa i prawa krawędź w % podziałki kątowej. Z oraz grubość w % średnicy. Punkty sterują krzywą, nie muszą na niej leżeć.');
 }
 function panel(){
   const p=current(),nav=$('Nav'),scroll=field.scrollTop;nav.replaceChildren();field.replaceChildren();
   ['Model','Ramiona','Turbofan','Materiał'].forEach((label,i)=>btn(nav,label,()=>{tab=i;panel();field.scrollTop=0},i===tab));
   if(tab===0){
     sel(field,'Profil startowy',[['',p.useOriginal?'Kopia Studio':'Wybierz skalę…'],...A.profiles.map(([n],i)=>[i,n])],'',v=>{if(v!=='')update(A.preset(+v))});
     btn(field,'Pobierz bieżącą felgę ze Studio',()=>update(A.fromStudio(part())));
     hint('Profile są przykładami. Zmierz własną oś i oponę. Zmiana profilu zastępuje jedną oś. Projekt 3D ma osobny zapis JSON.');
     if(!p.useOriginal){
       title('Obręcz · mm');
       for(const [k,n] of [['D','Średnica osadzenia'],['W','Szerokość'],['et','ET od środka'],['wall','Ścianka'],['lip','Głębokość rantu']])input(k,n);
       sel(field,'Podział',[[1,'Monoblok'],[2,'Tarcza + obręcz'],[3,'Tarcza + rant + bęben']],p.parts,v=>put('parts',+v));
       input('bolts','Śruby obwodowe');
       title('Piasta · mm');
       for(const [k,n] of [['boss','Promień piasty'],['pad','Czoło nad ET'],['bore','Otwór osi'],['hex','HEX pod klucz (0 = brak)'],['clearance','Luz całkowity HEX'],['socket','Głębokość HEX']])input(k,n,.05);
       hint('ET określa płaszczyznę oparcia wewnątrz gniazda. Rant i bęben stykają się bez luzu montażowego. Śruby są detalem makiety.');
     }else hint('Kopia zachowuje rozmiar i ET ze Studio. Zmień geometrię w Studio i pobierz ponownie. Osłonę i dekielek dodasz tutaj.');
     title('Dekielek · mm');options('cap','Typ',['Otwarta piasta','Okrągły','Nakrętka centralna']);
     if(p.cap){input('capD','Średnica zewnętrzna');input('capH','Wysokość')}
   }else if(tab===1){
     if(p.useOriginal){hint('To kopia tarczy Studio. Wybierz profil bazowy w sekcji Model, aby edytować własne ramiona.');return}
     options('form','Tarcza',['Ramiona','Stal tłoczona','Aero z oknami','Pełna']);
     input('spokes','Liczba sektorów');input('sweep','Skręt [°]');input('phase','Obrót [°]');
     options('hand','Kierunek',['Lewy','Prawy']);
     if(p.form===0){
       options('fork','Rozwidlenie',['Pojedyncze','Y','Y → 4 końcówki']);
       if(p.fork){input('split','Początek podziału [%]');input('gap','Rozwarcie [%]')}
     }
     options('section','Przekrój',A.sections);input('bank','Pochylenie [°]');input('pocket','Kieszenie z tyłu [%]');
     title('Krawędzie · plan XY i profil Z');options('bend','Krzywa',A.curves);sketch();
   }else if(tab===2){
     options('fan','Osłona',['Wyłączona','Turbofan']);
     if(!p.fan){hint('Włącz osłonę, aby zaprojektować łopatki, napisy i grafikę.');return}
     input('fanD','Średnica [mm]');input('fanH','Grubość [mm]');input('spacing','Odstęp [mm]');
     input('blades','Liczba łopatek');input('angle','Kąt łopatek [°]');input('height','Wysokość [mm]');input('bladeWidth','Szerokość [% R]');
     title('Grafika · SVG 1:1');options('art','Motyw',['Jednolity','Promienie','Wir','Pasy']);
     input('stripes','Powtórzenia');input('rotate','Obrót grafiki [°]');
     for(const [k,label] of [['text','Napis górny'],['secondary','Napis dolny']]){
       const i=el(el(field,'label',label,'atSelect'),'input');i.maxLength=48;i.value=p[k];i.onchange=safe(()=>put(k,i.value,false,true));
     }
     color('disc','Tarcza');color('ink','Litery');color('accent','Akcent i łopatki');
     btn(field,'Dodaj logo PNG / JPG',()=>file('image/png,image/jpeg',async f=>{
       if(f.size>5000000||!['image/png','image/jpeg'].includes(f.type))throw Error('Użyj PNG lub JPG do 5 MB.');
       const target=current(),img=await createImageBitmap(f);
       const c=document.createElement('canvas'),k=Math.min(1,384/Math.max(img.width,img.height));
       c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close();
       if(!disposed&&target===current())put('logo',c.toDataURL(),true,true);
     }));
     if(p.logo){input('logoSize','Wielkość [%]');input('logoX','X [%]');input('logoY','Y [%]');btn(field,'Usuń logo',()=>put('logo',undefined,true,true))}
     hint('Logo trafia do projektu 3D i SVG. STL zapisuje wyłącznie geometrię. Osłona ekspozycyjna bez projektu mocowania.');
   }else{
     options('material','Materiał',A.materials);
     color('paint','Tarcza i ramiona');color('rim','Obręcz');color('trim','Detale');
     input('rough','Chropowatość [%]');input('grain',['Mikrorysy','Szczotkowanie','Ślady toczenia','Ziarnistość','Zabarwienie','Nasycenie','Relief splotu','Faktura','Matowość'][p.material]+' [%]');
     if([1,6].includes(p.material))input('direction','Kierunek [°]');
     if(p.material===2)input('cut','Obszar od rantu [%]');
     if(p.material===6)input('weave','Gęstość splotu');
     title('Oświetlenie HDR');options('lighting','Panorama',['Studio','Ciepły garaż','Nocny tor']);
     input('lightAngle','Obrót światła [°]');input('exposure','Ekspozycja [%]');
     hint('WebGL 2 · materiały poglądowe i proceduralne panoramy HDR. W trybie CPU widoczne są kolory bazowe i grafika.');
   }
   field.scrollTop=scroll;
 }
 const views=$('Camera');
 for(const [label,yaw,pitch] of [['3D',-.43,-.19],['Lico',0,0],['Bok',-Math.PI/2,0],['Od piasty',Math.PI,0]])
   btn(views,label,()=>{view={yaw,pitch,zoom:1};render()});
 host.onpointerdown=e=>{if(e.isPrimary){host.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}};
 host.onpointermove=e=>{if(!drag||!host.hasPointerCapture(e.pointerId))return;view.yaw+=(e.clientX-drag[0])*.009;view.pitch+=.009*(e.clientY-drag[1]);drag=[e.clientX,e.clientY];render()};
 host.onlostpointercapture=()=>drag=null;
 host.onwheel=e=>{if(e.ctrlKey)return;e.preventDefault();view.zoom=Math.max(.4,Math.min(4,view.zoom*(e.deltaY<0?1.12:.9)));render()};
 host.onkeydown=e=>{const delta={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowDown:[0,.12],ArrowUp:[0,-.12]}[e.key];if(delta){e.preventDefault();view.yaw+=delta[0];view.pitch+=delta[1];render()}};
 const obs=new ResizeObserver(render);obs.observe(host);
 modal.addEventListener('close',()=>{disposed=true;obs.disconnect();cancelAnimationFrame(frame);renderer.release()},{once:true});
 if(profile)update(profile);
 else {mesh=A.build(current());toolbar();panel();graphic();preview();note(warning)}
};
})(Atelier);

;
// Original editable Studio designs. Apply geometry separately from fitment.
(function(root) {
  'use strict';
  const theme=[
    ['Sprint 5',5,0,0,0,{root:52,waist:24,tip:29,arch:-5,paint:0}],
    ['Fork GT',5,5,12,1,{root:55,waist:50,tip:78,gap:72,split:31,paint:2,rib:3}],
    ['Club Steel',12,0,0,4,{pad:19,start:38,length:80,round:30,waist:39,tip:41,arch:24,paint:1,lipPaint:1}],
    ['Dune 8',8,-6,5,0,{root:76,waist:45,tip:53,offset:28,rimBand:13,rivets:24,paint:5,lipPaint:2}],
    ['Vector 3',3,-16,10,5,{root:61,waist:40,tip:32,curve:-9,bank:20,paint:4}],
    ['Rally Cross',4,0,0,0,{root:62,waist:32,tip:34,arch:15,paint:4,rib:-4}],
    ['Forge 6',6,0,20,0,{root:61,waist:29,tip:26,depth:24,paint:2,lipPaint:2}],
    ['Split 7',7,0,8,2,{root:48,waist:37,tip:45,gap:48,offset:24,paint:1}],
    ['Retro 8',8,0,0,4,{root:60,waist:34,tip:50,start:12,length:93,round:17,arch:28,paint:4}],
    ['Touring 12',12,0,9,0,{root:40,waist:21,tip:19,paint:4,lipPaint:4,rib:2}],
    ['Basket 12',12,0,0,3,{root:24,waist:12,tip:20,rows:3,offset:34,rivets:36,paint:3}],
    ['Diamond 16',16,3,7,3,{root:12,waist:9,tip:12,rows:4,offset:22,paint:0}],
    ['Twist 20',20,29,5,5,{root:56,waist:47,tip:56,curve:4,bank:13,paint:8}],
    ['Targa 5',5,4,0,6,{pad:30,root:66,waist:33,tip:55,start:22,length:79,round:72,paint:4}],
    ['Gravel 16',16,-9,0,6,{pad:35,root:56,waist:48,tip:37,start:50,length:84,round:16,paint:4,lipPaint:4}],
    ['Sprint Disc',6,0,0,7,{arch:8,paint:1,lugs:0,bore:74,trim:6}],
    ['Salt Flats',24,0,0,4,{pad:40,start:58,length:52,round:21,waist:43,tip:53,paint:0}],
    ['Fan Reverse',14,-31,10,5,{bank:-22,curve:6,waist:60,tip:70,paint:7,trim:6}],
    ['Drift 5',5,0,16,0,{root:77,waist:38,tip:40,offset:45,steps:2,paint:4,rivets:30}],
    ['Spider 10',10,0,12,1,{root:39,waist:28,tip:65,split:57,gap:67,paint:1}],
    ['Enduro 9',9,0,14,2,{root:52,waist:45,tip:56,gap:50,lugs:0,paint:1,trim:6}],
    ['Apex 4',4,18,0,1,{root:60,waist:49,tip:84,curve:9,split:18,gap:60,paint:8}],
    ['Classic 5',5,0,0],['Turbine',14,38,9],['Sprint 8',8,-8,32],['Radial 20',20,0,16]
  ];
  root.RimPresets=theme.map(([name,spokes,twist,dish,type,d])=>[name,
    {spokes,twist,dish,...(d?{design:{...root.RimDesign.initial,type,...d}}:{})}]);
})(globalThis);

;
'use strict';
// A three-coordinate section at each of nine radii. Photo stays in memory.
function RimTrace({p,dialog,modal,change,make,button,buttons,guarded,basic}) {
  const box=dialog('Obrys ramienia · Studio','rimTrace');
  const D=RimDesign, d=structuredClone(p.design??D.initial);
  const q={...p,design:d};delete q.wheel;
  d.nodes=d.nodes??D.toNodes(q);d.type=8;
  const layout=D.layout(q,Rim.metrics(q));
  const pad=layout.inner+layout.land, span=layout.outer-layout.land-pad;
  const canvas=make('canvas'),ctx=canvas.getContext('2d');
  canvas.width=canvas.height=1000;
  canvas.setAttribute('aria-label','Obrys z przodu. Przeciągnij krawędzie podświetlonego ramienia lub użyj pól liczbowych.');
  const tools=make('div',undefined,'traceTools'),status=make('p');
  const holder=make('div',undefined,'traceLayout');
  const file=make('input'); file.type='file';file.accept='image/png,image/jpeg,image/webp';
  file.setAttribute('aria-label','Lokalne zdjęcie felgi od przodu');
  const photo={scale:100,x:0,y:0,turn:0,opacity:70};
  let img=null,drag=null,index=4;
  const nodes=()=>d.nodes[index];
  const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
  const round=v=>Math.round(v*100)/100;
  const h=450/layout.R;
  function point(t,edge,copy=0) {
    const s=D.shape(q,t), a=(s.angle+360*(copy+edge*s.width/2)/q.spokes)*Math.PI/180;
    const r=(pad+t*span)*h;
    return [500+Math.cos(a)*r,500-Math.sin(a)*r];
  }
  function draw() {
    ctx.fillStyle='#080e16';ctx.fillRect(0,0,1000,1000);
    if(img) {
      ctx.save();
      const f=900/Math.min(img.width,img.height)*photo.scale/100;
      ctx.globalAlpha=photo.opacity/100;
      ctx.translate(500+photo.x,500+photo.y);ctx.rotate(photo.turn*Math.PI/180);
      ctx.scale(f,f);ctx.drawImage(img,-img.width/2,-img.height/2);
      ctx.restore();
    }
    ctx.lineWidth=2;
    for(const r of [layout.R,pad,pad+span,pad+span*index/8]) {
      ctx.beginPath();ctx.arc(500,500,r*h,0,2*Math.PI);
      ctx.strokeStyle=r===layout.R?'#e7d9bd':'#bcdde15c';ctx.stroke();
    }
    ctx.beginPath();ctx.moveTo(470,500);ctx.lineTo(530,500);ctx.moveTo(500,470);ctx.lineTo(500,530);ctx.stroke();
    for(let k=q.spokes-1;k>=0;k--) {
      ctx.beginPath();
      for(let i=0;i<=64;i++)ctx.lineTo(...point(i/64,-1,k));
      for(let i=64;i>=0;i--)ctx.lineTo(...point(i/64,1,k));
      ctx.closePath();
      ctx.fillStyle=k?'#8aaace29':'#00d9ff42';ctx.fill();
      ctx.strokeStyle=k?'#dfedff84':'#00d9ff';ctx.stroke();
    }
    for(let i=0;i<9;i++) for(const edge of [1,-1]) {
      ctx.beginPath();ctx.arc(...point(i/8,edge),i===index?12:8,0,Math.PI*2);
      ctx.fillStyle=i===index?'#ffcd79':'#60edff';ctx.fill();
      ctx.strokeStyle='#061521';ctx.stroke();
    }
    status.textContent='Przekrój '+(index+1)+' / 9 · R '+round(pad+span*index/8)+' mm · szerokość po łuku '+
      round((pad+span*index/8)*2*Math.PI/q.spokes*nodes()[1]/100)+' mm';
  }
  function field(name,value,min,max,step,set,parent=tools) {
    const row=make('label',name),input=make('input');
    input.type='number';Object.assign(input,{value,min,max,step});
    input.onchange=()=>{
      const v=input.valueAsNumber;
      if(!Number.isFinite(v)||v<min||v>max||(step===1&&!Number.isInteger(v))) {input.value=value;sync();return;}
      value=v;set(v);sync();draw();
    };
    row.append(input);parent.append(row);return input;
  }
  tools.append(make('h3','Zdjęcie od przodu'),file);
  const photoFields=make('div',undefined,'photoFields');
  for(const [name,k,min,max] of [['Skala %','scale',10,500],['Obrót °','turn',-180,180],['X px','x',-1500,1500],['Y px','y',-1500,1500],['Krycie %','opacity',0,100]])
    field(name,photo[k],min,max,.1,x=>photo[k]=x,photoFields);
  tools.append(photoFields,make('h3','Powtarzanie'));
  field('Liczba ramion',q.spokes,2,180,1,x=>q.spokes=x);
  field('Obrót tarczy °',d.phase,-180,180,.1,x=>d.phase=x);
  field('Skręt °',q.twist,-540,540,.1,x=>q.twist=x);
  tools.append(status);
  const station=field('Przekrój',index+1,1,9,1,x=>index=x-1);
  const shift=field('Położenie (% podziałki)',0,-75,75,.01,x=>nodes()[0]=x);
  const width=field('Szerokość (% podziałki)',0,3,96,.01,x=>nodes()[1]=x);
  const z=field('Korekta łuku Z (mm)',0,-80,80,.1,x=>nodes()[2]=x);
  function sync() {
    station.value=index+1;shift.value=nodes()[0];width.value=nodes()[1];z.value=nodes()[2];
    z.disabled=index===0||index===8;
  }
  const pos=e=>{
    const rect=canvas.getBoundingClientRect();
    return [(e.clientX-rect.left)*1000/rect.width,(e.clientY-rect.top)*1000/rect.height];
  };
  canvas.onpointerdown=e=>{
    const [x,y]=pos(e);
    let best=40;
    for(let i=0;i<9;i++) for(const sign of [-1,1]) {
      const [u,v]=point(i/8,sign),dist=Math.hypot(u-x,v-y);
      if(dist<best){best=dist;index=i;drag=sign;}
    }
    if(drag){canvas.setPointerCapture(e.pointerId);sync();draw();}
  };
  canvas.onlostpointercapture=()=>{drag=null;};
  canvas.onpointermove=e=>{
    if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
    const [x,y]=pos(e),node=nodes();
    const base=D.shape(q,index/8).angle,ang=Math.atan2(500-y,x-500)*180/Math.PI;
    const move=(ang-base)-360*Math.round((ang-base)/360);
    const edge=drag*node[1]/2+move*q.spokes/3.6;
    const fixed=node[0]-drag*node[1]/2;
    node[1]=round(clamp(drag*(edge-fixed),3,96));
    node[0]=round(clamp(fixed+drag*node[1]/2,-75,75));
    sync();draw();
  };
  file.onchange=guarded(async()=>{
    const f=file.files[0];if(!f)return;
    if(f.size>16*1024*1024||!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error('Użyj JPG, PNG lub WebP do 16 MiB.');
    const next=await createImageBitmap(f);
    if(!canvas.isConnected){next.close();return;}
    img?.close();img=next;draw();
  });
  modal.addEventListener('close',()=>img?.close(),{once:true});
  tools.append(buttons(button('Anuluj',()=>modal.close()),button('Zastosuj obrys',()=>{basic();change(q);modal.close();},'gold')));
  holder.append(canvas,tools);
  box.append(make('p','Dopasuj zdjęcie do złotego okręgu średnicy nominalnej. Przeciągaj punkty na obu krawędziach. Zapisujesz pojedyncze ramię powtarzane po obwodzie. Obrys zastąpi bieżącą tarczę i jej dodatki. Zdjęcie pozostaje lokalne i nie wchodzi do pliku.'),holder);
  sync();draw();
}

;
'use strict';
// RIM LAB browser tools. Geometry edits use Studio's undo stack and A/B snapshots.
function RimEditor({make,button,buttons,part,dialog,modal,save,guarded,fmt,parameters,change,tyre,refreshView,camera}) {
  const $=id=>document.getElementById(id);
  const W=RimWheel,D=RimDesign;
  const panel=$('wheelPanel'),nav=$('wheelMenu');
  $('browse').textContent='Biblioteka · '+(W.catalog.length+RimPresets.length)+' →';
  let tab='base';
  const basic=()=>{if(tab!=='fit')tab='base';};
  const go=t=>{tab=t;parameters();refreshView();document.querySelector('.settings')?.scrollTo(0,0);};
  function select(name,choices,value,fn) {
    const sel=make('select');
    sel.setAttribute('aria-label',name);
    for(const [k,label] of choices) sel.add(new Option(label,k));
    sel.value=value;
    sel.onchange=guarded(()=>fn(sel.value));
    return sel;
  }
  function studioPreset(p,patch) {
    const q={...p};delete q.wheel;delete q.design;
    // Keep an explicitly edited bolt pattern when switching Studio faces.
    const hub=p.design?Object.fromEntries(['pcd','lugs','bolt','bore','clock'].map(k=>[k,p.design[k]])):{};
    const result={...q,...patch};
    if(patch.design && p.design && patch.design.lugs===5) result.design={...patch.design,...hub};
    return result;
  }
  function describe(p) {
    if(p.wheel) {
      const o=W.config(p);
      return ' · WheelMadness '+o.liczba_srub+'×'+fmt(o.pcd)+' · Ø'+fmt(o.otwor)+(o.turbo?' · turbofan '+o.tf_ile:'');
    }
    const d=p.design;
    return d?' · '+D.types[d.type]+' · '+(d.lugs?d.lugs+'×'+fmt(d.pcd):'centralne')+' · Ø'+fmt(d.bore):'';
  }
  const wmName=entry=>entry.nazwa.pl||entry.nazwa.en||entry.id;
  const favorites=['fan-endurance-lattice','fan-ring-lettering','fan-rs-gold','fan-neon-blade',
    'deep-concave-5-y-spokes','90s-diamond-mesh','3-spoke-propeller','off-road-with-beadlock',
    'forged-six','90s-sawblade','4-spoke-rally-cross','stance'];
  function gallery(category='all') {
    const box=dialog('Biblioteka felg','gallery'),search=make('input'),grid=make('div',undefined,'rimGrid');
    const count=make('span','','micro');
    search.type='search'; search.placeholder='Nazwa, styl lub ID…';search.setAttribute('aria-label','Szukaj wzoru');
    const filters=select('Rodzina',[['all','Wszystkie'],['wm','WheelMadness'],['fan','Turbofan'],
      ['mesh','Siatki i Y'],['disc','Tarcze'],['90','Lata 90.'],['3','3 ramiona'],['4','4 ramiona'],
      ['studio','Studio'],['rc','RC 52 mm']],category,fill);
    const fit=select('Rozmiar wzoru',[['source','Średnica i J z karty · zachowaj ET'],['current','Zachowaj średnicę, J i ET']],'source',()=>{});
    const line=make('div',undefined,'rimFilters');line.append(search,filters,fit);
    const cards=[];
    const sorted=W.catalog.map((e,i)=>({e,i,rank:favorites.indexOf(e.id)})).sort((a,b)=>(a.rank<0?100:a.rank)-(b.rank<0?100:b.rank));
    for(const {e,i} of sorted) {
      const o={...W.base,...e.p},tags=['wm'];
      if(o.typ) tags.push('rc');
      if(o.turbo||e.id.includes('turbofan')) tags.push('fan');
      if([0,3,4].includes(o.wzor)&&o.prety) tags.push('mesh');
      if(o.tarcza) tags.push('disc');
      if(e.id.startsWith('90s-')) tags.push('90');
      if(o.prety) tags.push(String(o.n_pretow));
      const b=button('',()=>{
        if(o.typ) return rc(e);
        const q=W.apply(part(),e.p,fit.value==='current');
        q.et=part().et;
        q.source=structuredClone(e);
        basic();change(q);modal.close();
      });
      const tile=make('div',undefined,'wmThumb');
      tile.style.backgroundPosition=(i%11)*10+'% '+(Math.floor(i/11)*100/9)+'%';
      b.dataset.id=e.id;
      b.append(tile,make('span',wmName(e)),make('small',o.typ?'RC · '+o.rc_srednica+' mm':
        (o.turbo?'Turbofan · '+o.tf_ile+' łopatek':fmt(o.srednica_cale)+'″ × '+fmt(o.szerokosc_j)+'J · WM')));
      cards.push([b,tags,[wmName(e),e.nazwa.en,e.id,...(e.tagi||[])].join(' ')]);
    }
    for(const [name,patch] of RimPresets) {
      const b=button('',()=>{const q=studioPreset(part(),patch);basic();change(q);modal.close();});
      const canvas=make('canvas');canvas.width=canvas.height=200;
      b.append(canvas,make('span',name),make('small','Studio · '+(patch.design?D.types[patch.design.type]:'Klasyczna')));
      cards.push([b,['studio',String(patch.spokes)],b.textContent,()=>Rim.draw(canvas,{...Rim.defaults('B'),...patch},{yaw:-.22,pitch:-.11})]);
    }
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) {
        const card=cards.find(([b])=>b===entry.target);observer.unobserve(entry.target);
        if(card && card[3]) {card[3]();card[3]=null;}
      }
    });
    modal.addEventListener('close',()=>observer.disconnect(),{once:true});
    function fill() {
      const matches=cards.filter(([,tags,q])=>(filters.value==='all'||tags.includes(filters.value)) &&
        q.toLowerCase().includes(search.value.trim().toLowerCase()));
      grid.replaceChildren(...matches.map(c=>c[0]));
      count.textContent=matches.length+' / '+cards.length+' · Rozmiar z karty dotyczy WheelMadness. ET, dystans i opona pozostają z projektu.';
      for(const c of matches) if(c[3]) observer.observe(c[0]);
    }
    search.oninput=fill;
    box.append(line,count,grid);fill();search.focus();
  }
  function rc(e) {
    const box=dialog(wmName(e),'rimRC'),canvas=make('canvas'),o={...W.base,...e.p};
    canvas.width=680;canvas.height=470;
    const show=yaw=>Rim.draw(canvas,Rim.defaults(),{rcId:e.id,yaw,pitch:-.23});
    box.append(canvas,make('p','Model RC · '+o.rc_srednica+' × '+o.rc_szer+' mm. Eksport osobny, bez podmiany samochodowych wariantów A i B.'),
      buttons(button('Przód',()=>show(0)),button('Tył',()=>show(2.9)),button('3D',()=>show(-.6))),
      buttons(button('Biblioteka',()=>gallery('rc')),button('Użyj wymiarów na feldze Studio',()=>{
        const rcFit={...RimFit.preset(),id:o.rc_srednica,width:o.rc_szer,hex:o.rc_hex,shaft:o.rc_os,depth:o.rc_hex_gleb};
        tab='fit';change({...part(),rcFit});modal.close();
      }),button('STL RC',()=>save(WheelGen.exportStl(WheelGen.build(o),1),'-'+e.id+'.stl','model/stl'),'gold')));
    show(-.6);
  }
  function section() {
    const c=$('rubberSection');if(!c) return;
    const p=part(),s=Rim.section(p),ctx=c.getContext('2d');
    ctx.clearRect(0,0,c.width,c.height);
    if(!s){$('tyreData').textContent='Brak miejsca nad rantem lub niepełny rozmiar.';return;}
    const half=Math.max(...s.rows.map(r=>r[1])), k=Math.min(275/half,198/(s.outer-s.lip));
    const X=x=>300+k*x,Y=r=>231-k*(r-s.lip);
    const trace=(rows,col,line)=>{
      ctx.beginPath();for(const [r,x] of rows)ctx.lineTo(X(x),Y(r));
      ctx.lineWidth=line;ctx.strokeStyle=col;ctx.stroke();
    };
    const mirror=([r,x])=>[r,-x];
    ctx.setLineDash([6,8]);
    trace([[s.lip,0],[s.outer,0]],'#697789',2);
    for(const sign of [-1,1]) {
      const x=sign*p.tyre/2;
      trace([[s.lip,x],[s.outer,x]],'#968668',2);
    }
    ctx.setLineDash([]);
    trace([...s.rows.map(mirror),...s.rows.slice(0,-1).reverse()],'#54dfff',5);
    for(const x of [s.seat,-s.seat])trace([[s.lip,x],[s.lip,x*.86]],'#e7d9bd',8);
    $('tyreData').textContent='Pas '+fmt(s.belt*2)+' mm · cofnięcie od stopki '+fmt(s.seat-s.belt,1,true)+' mm na stronę. Złote linie oznaczają szerokość nominalną. Podgląd E0.';
  }
  const designTabs=[
    ['face','Ramiona i okna',0,10],['form','Profil i krzywizna',10,16],['lip','Rant i śruby',16,21],
    ['mount','Mocowanie · PCD',21,28],['paint','Wykończenie',28,31]
  ];
  function fitExport(){
    save(Rim.meshSTL(RimFit.build(part())),'-RC.stl','model/stl');
  }
  function fitControls(p){
    const q=RimFit.settings(p);
    const hint=t=>panel.append(make('p',t,'micro'));
    const title=t=>panel.append(make('h3',t));
    function set(next){
      const model={...p,rcFit:next};
      const scroller=document.querySelector('.settings'),y=scroller.scrollTop;
      try{RimFit.build(model);change(model);scroller.scrollTop=y}
      catch(e){parameters();$('invalid').textContent=e.message}
    }
    function number(key,name){
      const row=make('label',name,'fitRow'),n=make('input');
      const [min,max]=RimFit.limits[key];
      Object.assign(n,{id:'fit-'+key,type:'number',step:.01,value:q[key],min,max});
      n.onkeydown=e=>{if(e.key==='Enter')n.blur()};
      n.onchange=()=>{
        const next={...q,[key]:n.valueAsNumber};
        if(key==='scale')return set(RimFit.resize(q,next.scale));
        if(key==='hex'&&next.hex&&!next.depth)next.depth=2;
        set(next);
      };
      row.append(n);panel.append(row);
    }
    function gap(key,label){
      number(key,label);
      const group=make('div',undefined,'rimSwitch');
      for(const [text,delta] of [['Ciaśniej',-.05],['Na zero',0],['Luźniej',.05]]){
        const b=button(text,()=>set({...q,[key]:delta?+(q[key]+delta).toFixed(3):0}));
        b.setAttribute('aria-label',label+' · '+text);group.append(b);
      }
      panel.append(group);
    }
    const test=button('Test dyszy · 0,4 / 0,2 mm',()=>RimSlice.open({mesh:RimFit.build(part()),dialog,modal,make,button}),'atLaunch');
    test.id='sliceTest';panel.append(test);
    const sel=select('Rozmiar RC',RimFit.profiles.map(([name],i)=>[i,name]),q.profile,v=>set(RimFit.preset(+v)));
    sel.id='fit-profile';panel.append(sel);
    number('scale','Skala 1 :');
    hint('Znana skala wczytuje profil. Wymiary opony w mm mają pierwszeństwo. 0 = automatycznie.');
    const views=make('div',undefined,'rimSwitch');
    for(const [name,id] of [['Lico','front'],['Bieżnia','side'],['Od osi','back']])
      views.append(button(name,()=>camera(id)));
    panel.append(views);
    const mount=select('Mocowanie osi',[[1,'Gniazdo HEX'],[0,'Oś gładka']],q.hex?1:0,v=>{
      const def=RimFit.preset(q.profile);
      set({...q,hex:+v?def.hex:0,depth:+v?def.depth:0});
    });
    mount.id='fit-mount';panel.append(mount);
    if(p.rcFit&&p.rcFit.groove===undefined){
      hint('Zachowano wcześniejsze ustawienia. Wczytaj profil ponownie, aby zastosować nowe mocowanie i rowki.');
      panel.append(button('Wczytaj profil ponownie',()=>set(RimFit.preset(q.profile)),'inline'));
    }
    title('Opona · mm');
    const groove=select('Osadzenie opony',[[1,'Dwa rowki obwodowe'],[0,'Gładkie']],q.groove,v=>set({...q,groove:+v}));
    groove.id='fit-groove';panel.append(groove);
    if(q.groove){
      number('slot','Szerokość rowka');number('cut','Głębokość rowka');number('inset','Od krawędzi');
    }
    number('id','Ø wewnętrzna');number('width','Szerokość osadzenia');number('od','Ø zewnętrzna podglądu');
    gap('tyreGap','Luz opony');
    hint('Większy luz zmniejsza średnicę obręczy. Opona w podglądzie jest obrysem.');
    title('Oś · mm');
    number('shaft','Ø osi');gap('shaftGap','Luz osi');
    number('hex','HEX pod klucz (0 = brak)');
    if(q.hex){number('depth','Głębokość HEX');gap('hexGap','Luz HEX')}
    hint('Luz całkowity, krok 0,05 mm. Wartość ujemna oznacza wcisk. Wymiary przykładowe, sprawdź wydruk próbny.');
    panel.append(button('Pobierz STL RC · mm',fitExport,'atLaunch'));
  }
  function menu(control) {
    const p=part(),wm=!!p.wheel;
    const current=wm?W.groups.map(g=>[g.id,g.pl]):[...designTabs,['turbofan','Turbofan · osłona']];
    const opts=[['fit','RC · opona i oś'],['base','Wymiary · ET · ramiona'],['rubber','Opona i naciąg'],['colors','Kolory elementów'],...current];
    if(!opts.some(o=>o[0]===tab)) basic();
    nav.replaceChildren();panel.replaceChildren();
    $('fields').hidden=tab!=='base';
    const choose=select('Sekcja edycji',opts,tab,t=>{go(t);if(t==='rubber')tyre();});choose.id='rimTab';
    const shortcuts=make('div',undefined,'rimSwitch');
    shortcuts.append(button('Ramiona',()=>go(wm?'ramiona':'face')),button('Turbofan',()=>go('turbofan')),
      button('Obrys',()=>RimTrace({p,dialog,modal,change,make,button,buttons,guarded,basic})));
    const toggle=button(tab==='fit'?'← Wróć do Studio':'RC · dopasuj oponę i oś',()=>go(tab==='fit'?'base':'fit'),'atLaunch');
    toggle.id='fitMode';nav.append(toggle);
    if(tab==='fit'){fitControls(p);return}
    nav.append(choose,shortcuts,button('Projektowanie 3D i materiały',()=>Atelier.open({dialog,modal,part,save}),'atLaunch atelierLaunch'));
    if(tab==='base') {
      const b=button(wm?'Edytuj parametry WheelMadness':'Ustaw naciąg opony',()=>{if(wm)go('ramiona');else {go('rubber');tyre();}},'inline');
      panel.append(b);
      if(p.wheel&&p.source?.id)panel.append(make('p','Wzór bazowy · '+p.source.id,'micro'));
      if(wm) panel.append(button('Tarcza Studio…',()=>convert(p,false),'inline'));
      else panel.append(button('Generator WheelMadness…',()=>convert(p,true),'inline'));
      return;
    }
    const rubber=tab==='rubber';
    const field=rubber?'rubber':wm?'wheel':tab==='turbofan'?'fan':'design';
    const defaults=rubber?Object.fromEntries(Rim.casing.map(f=>[f[0],f[6]])):field==='design'?D.initial:W.base;
    const group={
      read:(part,k)=>part[field]?.[k]??defaults[k],
      patch:(part,k,value)=>{
        const data={...(part[field]??(field==='design'?D.initial:{})),[k]:value};
        if(k==='type'&&value===8&&!data.nodes) data.nodes=D.toNodes({...part,design:part.design??D.initial});
        return {...part,[field]:data};
      },
      after:k=>{if(['lugs','rivets','zeb_liczba','faldy','tf_ile','pret_boki','pret_grupa'].includes(k))parameters();}
    };
    const add=(field,tip='',kind)=>{
      const [k,label,,,,,,list]=field;
      const v=group.read(p,k);
      if(list||kind==='text'||kind==='color') {
        const line=make('label',label,'rimChoice');
        const el=list?select(label,list.map((n,i)=>[i,n]),Number(v),
          n=>change(group.patch(part(),k,kind==='bool'?!!Number(n):Number(n)))):make('input');
        el.id='n-'+k;
        if(!list) {
          el.type=kind;el.maxLength=128;el.value=v;
          el.onchange=guarded(()=>change(group.patch(part(),k,el.value)));
        }
        line.title=tip;line.append(el);panel.append(line);
      } else control(field,-1,group,panel,tip);
    };
    if(tab==='colors') {
      const palette=Rim.finish(p);
      for(const [k,[i,label]] of Object.entries(Rim.finishes)) {
        const row=make('label',label,'rimChoice'),input=make('input');
        input.type='color';input.value='#'+palette[i].map(c=>Math.round(c).toString(16).padStart(2,'0')).join('');
        input.onchange=guarded(()=>change({...part(),finish:{...part().finish,[k]:input.value}}));
        row.append(input);panel.append(row);
      }
      panel.append(make('p','Kolory zastępują wykończenie wzoru. WM1 i projekt zapisują kolorystykę. STL zapisuje kształt.','micro'),
        button('Przywróć kolory wzoru',()=>{const q={...part()};delete q.finish;change(q);},'inline'));
    } else if(rubber) {
      const canvas=make('canvas');canvas.width=600;canvas.height=255;canvas.id='rubberSection';
      canvas.setAttribute('aria-label','Przekrój opony od stopki do stopki');
      const info=make('p','','micro');info.id='tyreData';panel.append(canvas,info);
      section();
      for(const f of Rim.fields.slice(4,6)) control(f,-1,null,panel);
      Rim.casing.forEach(f=>add(f));
      panel.append(make('p','Jeśli znasz szerokość obręczy pomiarowej z karty opony, wpisz ją w calach. Wartość 0 oznacza umowny próg równy szerokości opony w mm.','micro'));
    } else if(wm||tab==='turbofan') {
      const o=W.config(p),g=W.groups.find(g=>g.id===tab);
      if(tab==='turbofan'||tab==='dekielek') {
        const turbo=tab==='turbofan', styles=turbo?W.styles.fans:W.styles.caps;
        if(turbo) panel.append(button('Gotowe felgi z turbofanem →',()=>gallery('fan'),'inline'));
        panel.append(select('Zastosuj styl',[['','Wybierz styl…'],...styles.map((a,i)=>[i,a[1]])],'',id=>{
          if(id!=='')change(W.style(part(),styles[id][2],turbo));
        }));
        if(turbo&&o.turbo) {
          panel.append(button('STL turbofanu',()=>save(Rim.stl(part(),{fanOnly:true}),'-Fan.stl','model/stl'),'inline'),
            button('Naklejka SVG 1:1',()=>save(W.sticker(part()),'-Fan.svg','image/svg+xml'),'inline'));
          if(!wm)panel.append(make('p','Osłona przed obwiednią felgi Studio. Skontroluj odległość i mocowanie.','micro'));
        }
        if(!turbo&&o.dekielek) panel.append(button('STL dekielka',()=>save(W.file(part(),false),'-Cap.stl','model/stl'),'inline'));
      }
      if(tab==='ramiona') for(const f of Rim.fields.slice(6)) control(f,-1,null,panel);
      for(const it of g.items) {
        if(Object.hasOwn(W.shared,it.k)||(it.w&&!it.w(o)))continue;
        const list=it.t==='bool'?['Nie','Tak']:it.o?.map(a=>a[1]);
        const label=it.k==='piasta_tyl'?'Dodatkowa grubość piasty':it.pl;
        const tip=it.k==='piasta_tyl'?'Dodatkowy materiał od strony lica. ET pozostaje bez zmian.':it.hp;
        add([it.k,label,it.u??'',...(it.r?.slice(0,3)??[0,0,1]),W.base[it.k],list],tip,it.t);
      }
    } else {
      const d=p.design??D.initial;
      const [,,start,stop]=current.find(o=>o[0]===tab);
      if(!p.design)panel.append(make('p','Pierwsza zmiana włączy parametryczną tarczę Studio. ET i rozmiar zostaną zachowane.','micro'));
      if(tab==='face') for(const f of Rim.fields.slice(6)) control(f,-1,null,panel);
      for(const f of D.fields.slice(start,stop)) {
        const k=f[0];
        if(['root','waist','tip'].includes(k)&&[7,8].includes(d.type)) continue;
        if(k==='split'&&d.type!==1 || k==='gap'&&![1,2].includes(d.type) || k==='rows'&&d.type!==3) continue;
        if(['start','length','round'].includes(k)&&![4,6].includes(d.type))continue;
        if(!d.lugs&&['pcd','bolt','clock'].includes(k)||!d.rivets&&k==='fastSize'||d.rivets&&k==='steps') continue;
        add(f);
      }
      if(tab==='face'&&d.type===8)panel.append(make('p','Wybierz Obrys, aby przesunąć krawędzie ramienia.','micro'));
      if(tab==='paint'&&p.finish)panel.append(make('p','Własne kolory elementów mają pierwszeństwo. Można je usunąć w sekcji Kolory elementów.','micro'));
    }
    panel.append(button('← Wymiary i ET',()=>go('base'),'inline'));
  }
  function convert(p,wm) {
    dialog('Zmiana generatora').append(make('p','Zachowasz wymiary, ET, dystans i oponę. Kształt i detale tarczy zastąpi drugi generator. Zmianę można cofnąć.'),
      buttons(button('Anuluj',()=>modal.close()),button('Zastosuj',()=>{
        const q=wm?W.apply(p,{wzor:1,skret:p.twist,n_pretow:p.spokes,srodek_wsun:p.dish},true):studioPreset(p,{design:{...D.initial}});
        tab=wm?'ramiona':'face';change(q);modal.close();
      },'gold')));
  }
  return {fitting:()=>tab==='fit',fitExport,basic,menu,gallery,section,studioPreset,describe};
}

;
// FLUX · parametric adapter, E0 geometry / E1 nominal sections.
(function (root) {
  'use strict';
  const fields = [
    ['width', 'Szerokość otworu', 'mm', 30, 600, 1],
    ['height', 'Wysokość otworu', 'mm', 20, 500, 1],
    ['radius', 'Promień naroża', 'mm', 3, 40, 1],
    ['pipe', 'Ø zewn. króćca', 'mm', 40, 160, 1],
    ['wall', 'Ścianka wlotu', 'mm', 1.6, 6, 0.1],
    ['length', 'Długość kanału', 'mm', 1, 500, 1],
    ['dx', 'Przesunięcie X', 'mm', -850, 1050, 1],
    ['dy', 'Przesunięcie Y', 'mm', -550, 650, 1]
  ];
  fields.forEach(Object.freeze);
  Object.freeze(fields);
  function defaults(id = 'A') {
    if (id === 'A') return {width:100, height:40, radius:5, pipe:60, wall:3, length:150, dx:0, dy:0};
    if (id === 'B') return {width:140, height:65, radius:12, pipe:76, wall:3, length:180, dx:25, dy:-10};
    throw new RangeError('Nieznany wariant FLUX');
  }

  // Public lengths use mm. Geometry is computed in m until STL export.
  function dimensions(p) {
    const d = {};
    for (const [k, label, , min, max] of fields) {
      if (!Number.isFinite(p?.[k]) || p[k] < min || p[k] > max) {
        throw new RangeError(label + ' poza zakresem ' + min + '–' + max + ' mm');
      }
      d[k] = p[k] / 1000;
    }
    if (2*p.radius > Math.min(p.width, p.height)) {
      throw new RangeError('Promień naroża przekracza połowę krótszego boku otworu.');
    }
    d.neckWall = Math.min(d.wall, 0.0022);
    d.bore = d.pipe - 2*d.neckWall;
    return d;
  }
  function metrics(p) {
    const d = dimensions(p);
    // Keep nominal calculations cheap during slider movements. A late read
    // of wallWarning must still refer to the original input dimensions.
    const snapshot = Object.fromEntries(fields.map(([k]) => [k,p[k]]));
    const inlet = d.width*d.height - (4-Math.PI)*d.radius**2;
    const outlet = Math.PI*d.bore**2/4;
    return {
      inlet:inlet*1e6, outlet:outlet*1e6, innerDiameter:d.bore*1000, ratio:outlet/inlet,
      neckWall:d.neckWall*1000,
      get wallWarning() {
        const gap = thickness(snapshot);
        return gap.limited || gap.ratio<0.95;
      }
    };
  }

  // CCW in XY. Flat sections get their own vertices, so even tiny corner
  // radii on very wide slots are sampled. Omit sub-micron flat subdivisions.
  function mouth(d) {
    const r = d.radius, a = d.width/2 - r, b = d.height/2 - r;
    const q = [];
    if (b > 1e-6) for (let j=0; j<4; j++) q.push([d.width/2, b*j/4, 1, 0]);
    for (let j=0; j<=24; j++) {
      const t = Math.PI*j/48, u = Math.cos(t), v = Math.sin(t);
      q.push([a + r*u, b + r*v, u, v]);
    }
    if (a > 1e-6) for (let j=1; j<=4; j++) q.push([a*(4-j)/4, d.height/2, 0, 1]);
    q[0][1] = 0;
    q[q.length-1][0] = 0;
    const result = [];
    for (let i=0; i<4; i++) {
      const sx = i===1 || i===2 ? -1 : 1, sy = i>1 ? -1 : 1;
      for (let j=0; j<q.length-1; j++) {
        const [x,y,u,v] = q[i%2 ? q.length-1-j : j];
        result.push([sx*x, sy*y, sx*u, sy*v]);
      }
    }
    return result;
  }

  // Traverse the shell: outer skin, rear annulus, inner skin, front annulus.
  // The straight inlet and outlet account for the narrow bands in the viewer.
  function shell(p) {
    const d = dimensions(p), face = mouth(d), n = face.length;
    const circle = face.map((_,j) => [Math.cos(j*2*Math.PI/n), Math.sin(j*2*Math.PI/n)]);
    const lead = Math.min(0.008, 0.12*d.length), tail = Math.min(0.028, 0.24*d.length);
    const stations = [[0,0], [lead*0.19,0], [lead*0.32,0], [lead,0]];
    for (let i=1; i<=32; i++) {
      const t = i/32;
      stations.push([lead + (d.length - lead - tail)*t, t*t*(3-2*t)]);
    }
    stations.push([d.length-tail*0.23,1], [d.length-tail*0.18,1], [d.length,1]);
    // A tangent plane with lateral slope m needs an XY offset t*sqrt(1+m²)
    // for a normal gap t. Include strips within one nominal wall of the
    // station. On the curved mesh this is a local estimate, measured below.
    const slopes = stations.slice(1).map(([z,s],i) =>
      (s-stations[i][1])/(z-stations[i][0]));
    // Do not inflate nearly coplanar ducts to arbitrary sizes. The guard
    // applies only to extra stock and never cuts into the original end lips.
    const limit = Math.min(d.length,d.bore)/2;
    let limited = false;
    const ends = circle.map(([u,v]) => [d.dx+d.bore/2*u,d.dy+d.bore/2*v]);
    const inside = stations.map(([z,s]) => face.map(([x,y],j) =>
      [(1-s)*x+s*ends[j][0], (1-s)*y+s*ends[j][1], -z]));
    const outside = stations.map(([z,s],i) => {
      const h=1-s, t=h*d.wall+s*d.neckWall;
      let rate=0;
      // Preserve the straight end bands and both mounting perimeters.
      if (i>=3 && i<=stations.length-4) {
        for (let k=0;k<slopes.length;k++) {
          if (stations[k][0]<=z+d.neckWall && stations[k+1][0]>=z-d.neckWall)
            rate=Math.max(rate,slopes[k]);
        }
      }
      return face.map(([x,y,u,v],j) => {
        const nx=h*u+s*circle[j][0], ny=h*v+s*circle[j][1], nn=Math.hypot(nx,ny);
        // Project the station velocity onto its interpolated transverse normal.
        const slope=rate*((ends[j][0]-x)*nx+(ends[j][1]-y)*ny)/nn;
        const target=d.neckWall*Math.hypot(1,slope);
        const offset=Math.max(t,Math.min(limit,target));
        if (target>offset+1e-12) limited=true;
        return [inside[i][j][0]+nx*offset/nn,inside[i][j][1]+ny*offset/nn,-z];
      });
    });
    return {rings:outside.concat(inside.reverse()), n, count:stations.length, limited};
  }
  function triangles(a,b,visit) {
    for (let j=0; j<a.length; j++) {
      const k = (j+1)%a.length;
      visit(a[j], b[j], a[k]);
      visit(a[k], b[j], b[k]);
    }
  }
  // The cut planes are parallel to XY, not normal to the bent centreline.
  function sections(p) {
    const {rings,count} = shell(p);
    return rings.slice(count).reverse().map(r => {
      let twice = 0;
      for (let j=0; j<r.length; j++) {
        const [x,y] = r[j], [u,v] = r[(j+1)%r.length];
        twice += x*v - y*u;
      }
      return {distance:-r[0][2]*1000, area:twice*5e5};
    });
  }
  // Match the indexed mesh representation used by the RIM LAB viewer.
  function mesh(p) {
    return indexed(shell(p));
  }
  function indexed({rings,n,count}) {
    const positions = new Float32Array(3*n*rings.length);
    const indices = new Uint32Array(6*n*rings.length);
    const materials = new Uint8Array(2*n*rings.length);
    const rows = rings.map((r,i) => r.map((v,j) => {
      const id = i*n+j;
      for (let k=0; k<3; k++) positions[3*id+k] = v[k]*1000;
      return id;
    }));
    let f=0;
    rows.forEach((r,i) => {
      const cap = i===count-1 || i===rings.length-1;
      const type = cap ? 2 : i>=count ? 1 : i===1 || i===count-3 ? 3 : 0;
      triangles(r,rows[(i+1)%rows.length],(a,b,c) => {
        indices[3*f]=a;
        indices[3*f+1]=b;
        indices[3*f+2]=c;
        materials[f++]=type;
      });
    });
    return {positions,indices,materials};
  }

  // Squared point-to-segment distance, using vectors from the first endpoint.
  function edge2(x,y,z,u,v,w,best,hit) {
    const ss = u*u+v*v+w*w;
    const t = ss ? Math.min(1,Math.max(0,(x*u+y*v+z*w)/ss)) : 0;
    const dx=x-t*u, dy=y-t*v, dz=z-t*w;
    const dist = dx*dx + dy*dy + dz*dz;
    if (dist>=best) return best;
    if (hit) { hit[0]=dx; hit[1]=dy; hit[2]=dz; }
    return dist;
  }
  // Optional hit is the vector from the nearest point to the query point.
  function triangle2(v,a,b,c,x,y,z,hit) {
    const ux=v[b]-v[a], uy=v[b+1]-v[a+1], uz=v[b+2]-v[a+2];
    const vx=v[c]-v[a], vy=v[c+1]-v[a+1], vz=v[c+2]-v[a+2];
    x-=v[a]; y-=v[a+1]; z-=v[a+2];
    const nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
    const nn=nx*nx+ny*ny+nz*nz;
    // Test the plane projection with signed sub-areas. A point outside the
    // triangle can be closest to an edge or a corner, not its infinite plane.
    const s=(y*vz-z*vy)*nx + (z*vx-x*vz)*ny + (x*vy-y*vx)*nz;
    const t=(uy*z-uz*y)*nx + (uz*x-ux*z)*ny + (ux*y-uy*x)*nz;
    if (nn>0 && s>=0 && t>=0 && s+t<=nn) {
      const dot = x*nx+y*ny+z*nz;
      if (hit) { hit[0]=nx*dot/nn; hit[1]=ny*dot/nn; hit[2]=nz*dot/nn; }
      return dot*dot / nn;
    }
    let best=edge2(x,y,z,ux,uy,uz,Infinity,hit);
    best=edge2(x,y,z,vx,vy,vz,best,hit);
    return edge2(x-ux,y-uy,z-uz,vx-ux,vy-uy,vz-uz,best,hit);
  }

  // The outer triangles occupy consecutive perimeter strips, already in
  // spatial order. Group them into a binary tree of bounding boxes.
  function bounds(v,ids,first,end) {
    if (end-first>24) {
      const mid = first+3*Math.floor((end-first)/6);
      const l=bounds(v,ids,first,mid), r=bounds(v,ids,mid,end);
      return {l,r,x0:Math.min(l.x0,r.x0),y0:Math.min(l.y0,r.y0),z0:Math.min(l.z0,r.z0),
                  x1:Math.max(l.x1,r.x1),y1:Math.max(l.y1,r.y1),z1:Math.max(l.z1,r.z1)};
    }
    let x0=Infinity, y0=Infinity, z0=Infinity, x1=-Infinity, y1=-Infinity, z1=-Infinity;
    for (let i=first; i<end; i++) {
      const k=3*ids[i], x=v[k], y=v[k+1], z=v[k+2];
      x0=Math.min(x0,x); y0=Math.min(y0,y); z0=Math.min(z0,z);
      x1=Math.max(x1,x); y1=Math.max(y1,y); z1=Math.max(z1,z);
    }
    return {first,end,x0,y0,z0,x1,y1,z1};
  }

  let lastGauge, lastVerification;
  // Optional per-ring observer for the detailed diagnostic. The regular
  // thickness check keeps one global cutoff and allocates no hit records.
  function scanWall(p,record,dense=false) {
    const nominal = dimensions(p).neckWall*1000;
    const key = fields.map(([field]) => p[field]).join('|');
    const saved=dense ? lastVerification : lastGauge;
    if (!record && saved?.key===key) return saved.result;
    const geometry = shell(p);
    const {positions,indices,materials} = indexed(geometry);
    const {n,count} = geometry;
    // Measure the exact float32 vertices written to STL, in metres. The first
    // annulus (type 2) terminates the outer wall, including its type 3 bands.
    const v = Float64Array.from(positions,x => x/1000);
    const tree = bounds(v,indices,0,3*materials.indexOf(2));
    let best = Infinity, face, vertex, minimum = Infinity;
    function visit(box,x,y,z) {
      const dx=Math.max(box.x0-x,0,x-box.x1);
      const dy=Math.max(box.y0-y,0,y-box.y1);
      const dz=Math.max(box.z0-z,0,z-box.z1);
      if (dx*dx+dy*dy+dz*dz>=best) return;
      if (box.l) {
        visit(box.r,x,y,z);
        visit(box.l,x,y,z);
      } else {
        for (let i=box.first; i<box.end; i+=3) {
          const d2=triangle2(v,3*indices[i],3*indices[i+1],3*indices[i+2],x,y,z);
          if (d2<best) { best=d2; face=i; }
        }
      }
    }
    // Inside rows are stored from the spigot back towards the inlet.
    for (let row=0; row<count; row++) {
      const start = (count+row)*3*n;
      if (record) {
        // Start with an actual distance to an adjacent outer facet. This only
        // seeds the cutoff; the search is not restricted to the same strip.
        vertex=start;
        face=Math.min(count-2,count-1-row)*6*n;
        best=triangle2(v,3*indices[face],3*indices[face+1],3*indices[face+2],
                       v[vertex],v[vertex+1],v[vertex+2]);
      }
      for (let i=start; i<start+3*n; i+=3) {
        const previous=best;
        visit(tree,v[i],v[i+1],v[i+2]);
        if (previous>best) vertex=i;
      }
      minimum=Math.min(minimum,best);
      if (record) {
        const hit=[];
        triangle2(v,3*indices[face],3*indices[face+1],3*indices[face+2],
                  v[vertex],v[vertex+1],v[vertex+2],hit);
        const inner = [positions[vertex],positions[vertex+1],positions[vertex+2]];
        const outer = inner.map((x,i) => x-hit[i]*1000);
        record(count-1-row,Math.sqrt(best)*1000,inner,outer,face/3);
      }
    }
    // Independent of the per-station profile. Inspect edge midpoints and
    // centroids *between* inner vertices, using the same actual STL facets.
    if (dense) {
      best=minimum;
      const start=3*materials.indexOf(1), end=3*(materials.lastIndexOf(1)+1);
      for (let i=start;i<end;i+=3) {
        const a=3*indices[i], b=3*indices[i+1], c=3*indices[i+2];
        visit(tree,(v[a]+v[b])/2,(v[a+1]+v[b+1])/2,(v[a+2]+v[b+2])/2);
        visit(tree,(v[b]+v[c])/2,(v[b+1]+v[c+1])/2,(v[b+2]+v[c+2])/2);
        visit(tree,(v[c]+v[a])/2,(v[c+1]+v[a+1])/2,(v[c+2]+v[a+2])/2);
        visit(tree,(v[a]+v[b]+v[c])/3,(v[a+1]+v[b+1]+v[c+1])/3,
                   (v[a+2]+v[b+2]+v[c+2])/3);
      }
      minimum=best;
    }
    const sampled = Math.sqrt(minimum)*1000;
    const result = Object.freeze({sampled,nominal,ratio:Math.min(1,sampled/nominal),
                                  limited:geometry.limited});
    if (dense) lastVerification = {key,result};
    else lastGauge = {key,result};
    return result;
  }
  function thickness(p) { return scanWall(p); }
  function verifyWall(p) { return scanWall(p,null,true); }
  function normal(a,b,c) {
    const x = b[0]-a[0], y = b[1]-a[1], z = b[2]-a[2];
    const u = c[0]-a[0], v = c[1]-a[1], w = c[2]-a[2];
    const i = y*w-z*v, j = z*u-x*w, k = x*v-y*u;
    const len = Math.hypot(i,j,k);
    if (!(len>0)) throw new RangeError('Zdegenerowany trójkąt FLUX');
    return [i/len,j/len,k/len];
  }
  function stl(p) {
    const {positions,indices} = mesh(p), size = indices.length/3;
    const bytes = new Uint8Array(84+50*size), view = new DataView(bytes.buffer);
    bytes.set(new TextEncoder().encode('EMPYREAN / FLUX / E0 DEMO / mm'));
    view.setUint32(80,size,true);
    const points = Array.from({length:positions.length/3}, (_,i) => positions.subarray(3*i,3*i+3));
    let offset = 84;
    function facet(a,b,c) {
      for (const pt of [normal(a,b,c),a,b,c]) {
        for (const t of pt) {
          view.setFloat32(offset,t,true);
          offset += 4;
        }
      }
      offset += 2;
    }
    for (let i=0; i<indices.length; i+=3) {
      facet(points[indices[i]],points[indices[i+1]],points[indices[i+2]]);
    }
    return bytes;
  }

  // Canvas 2D with a depth buffer: the far wall is visible through the lumen,
  // including when the spigot is offset or the viewer turns the model around.
  const cache = new WeakMap();
  const delta = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
  function model(p) {
    const {rings,n,count} = shell(p);
    const center = [p.dx/2000, p.dy/2000, -p.length/2000];
    const normals = rings.map((r,i) => {
      const prev = i%count===0 ? r : rings[i-1];
      const next = i%count===count-1 ? r : rings[i+1];
      return r.map((v,j) => normal([0,0,0],delta(next[j],prev[j]),
                                  delta(r[(j+1)%n],r[(j+n-1)%n])));
    });
    const vertices = rings.map(r => r.map(v => delta(v,center)));
    let size = 0;
    for (const r of vertices) for (const v of r) size = Math.max(size, Math.hypot(...v));
    return {vertices,normals,count,size,params:{...p}};
  }
  const lobe = x => Math.exp(-x*x);
  function light([x,y,z],inside,edge,px,py) {
    const key = Math.max(0, -0.42*x + 0.79*y + 0.43*z);
    const rx = 2*z*x + px*0.68, ry = 2*z*y + py*0.68;
    const strip = lobe((ry+0.29*rx-0.60)*4.8);
    const glint = lobe((rx-0.38*ry+0.94)*10.5);
    const floor = lobe((ry+0.27*rx+0.58)*7);
    const rim = (1-Math.min(1,Math.abs(z)))**3;
    const blue = Math.max(0,0.83*x - 0.45*y + 0.2*z);
    if (inside) {
      const a = 0.36 + 0.64*edge, diffuse = a*(key+0.27*strip+0.42*floor);
      return [7+32*diffuse, 13+53*diffuse, 20+69*diffuse];
    }
    const l = 0.22+0.57*key+0.12*py+0.15*rim+0.57*strip+0.42*glint+0.22*floor;
    return [135*l, 152*l+23*blue+8*floor, 176*l+32*blue+12*floor];
  }
  function draw(canvas,p,{yaw=-0.68,pitch=0.36,zoom=1}={}) {
    const width=canvas.width, height=canvas.height;
    if (!width || !height) return;
    const ctx = canvas.getContext('2d');
    let m = cache.get(canvas);
    if (!m || fields.some(([key]) => m.params[key] !== p[key])) {
      const next = model(p);
      next.image = m?.image;
      next.depth = m?.depth;
      m = next;
      cache.set(canvas,m);
    }
    if (!m.image || m.image.width!==width || m.image.height!==height) {
      m.image = ctx.createImageData(width,height);
      m.depth = new Float32Array(width*height);
    }
    const {image,depth,count} = m, pixels = image.data;
    pixels.fill(0);
    depth.fill(0);
    const co = Math.cos(yaw), si = Math.sin(yaw);
    const c = Math.cos(pitch), s = Math.sin(pitch);
    const rotate = ([x,y,z]) => {
      const z1 = co*z-si*x;
      return [co*x+si*z, c*y-s*z1, s*y+c*z1];
    };
    let left=Infinity, right=-Infinity, bottom=Infinity, top=-Infinity;
    const camera = m.size*4.8;
    const projected = m.vertices.map((r,i) => {
      const edge = Math.abs((i%count)/(count-1)*2-1)**2;
      return r.map((v,j) => {
        const [x,y,z] = rotate(v), k = camera/(camera-z);
        const u=x*k, w=y*k;
        left=Math.min(left,u); right=Math.max(right,u);
        bottom=Math.min(bottom,w); top=Math.max(top,w);
        return [u,w,k,...light(rotate(m.normals[i][j]),i>=count,edge,x/m.size,y/m.size)];
      });
    });
    const scale = 0.86*zoom*Math.min(width/(right-left),height/(top-bottom));
    for (const r of projected) for (const v of r) {
      v[0] = width/2 + scale*(v[0]-(left+right)/2);
      v[1] = height/2 - scale*(v[1]-(top+bottom)/2);
    }
    // Barycentric interpolation of inverse depth and vertex illumination.
    function triangle(a,b,c) {
      const ux=b[0]-a[0], uy=b[1]-a[1], vx=c[0]-a[0], vy=c[1]-a[1];
      const det=ux*vy-vx*uy;
      if (det>=-1e-8) return;
      const xmin=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0])));
      const xmax=Math.min(width-1,Math.floor(Math.max(a[0],b[0],c[0])));
      const ymin=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1])));
      const ymax=Math.min(height-1,Math.floor(Math.max(a[1],b[1],c[1])));
      const du=vy/det, dv=-uy/det;
      for (let y=ymin; y<=ymax; y++) {
        let u=((xmin-a[0])*vy-(y-a[1])*vx)/det;
        let v=((y-a[1])*ux-(xmin-a[0])*uy)/det;
        let idx=y*width+xmin;
        for (let x=xmin; x<=xmax; x++,idx++,u+=du,v+=dv) {
          const w=1-u-v;
          if (u < -1e-7 || v < -1e-7 || w < -1e-7) continue;
          const z=w*a[2]+u*b[2]+v*c[2];
          if (z<=depth[idx]) continue;
          depth[idx]=z;
          const k=idx*4;
          pixels[k]   = w*a[3]+u*b[3]+v*c[3];
          pixels[k+1] = w*a[4]+u*b[4]+v*c[4];
          pixels[k+2] = w*a[5]+u*b[5]+v*c[5];
          pixels[k+3] = 255;
        }
      }
    }
    const trim = (r,color) => r.map(([x,y,z]) => [x,y,z,...color]);
    projected.forEach((a,i) => {
      const b = projected[(i+1)%projected.length];
      if (i===count-1 || i===projected.length-1) {
        const front = i===projected.length-1;
        triangles(trim(a,front ? [25,156,182] : [183,204,217]),
                  trim(b,front ? [166,244,249] : [67,117,131]),triangle);
      } else if (i===1 || i===count-3) {
        triangles(trim(a,[26,149,175]), trim(b,[77,231,247]), triangle);
      } else triangles(a,b,triangle);
    });
    ctx.putImageData(image,0,0);
  }

  const api = Object.freeze({fields,defaults,metrics,sections,mesh,thickness,scanWall,verifyWall,stl,draw});
  root.Flux = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);

;
// FLUX · offline, sampled wall distances on the exported mesh (E1).
(function (root) {
  'use strict';
  const Flux = root.Flux || require('./flux.js');
  const target = 0.95;
  // Keep proposed edits away from the editor's warning threshold. Check
  // between vertices as well, before offering any change to the user.
  const proposalTarget = 0.97;
  const maxLength = Flux.fields.find(([key]) => key==='length')[4];
  let cached;

  function inspect(p) {
    const nominal = Flux.metrics(p).neckWall;
    const key = Flux.fields.map(([field]) => p[field]).join('|');
    if (cached?.key===key) return cached.result;
    const profile = [];
    const summary = Flux.scanWall(p,(index,sampled,inner,outer,triangle) => {
      profile[index] = Object.freeze({
        index, distance:-inner[2], sampled, ratio:sampled/nominal,
        inner:Object.freeze(inner), outer:Object.freeze(outer), triangle
      });
    });
    const critical = profile.reduce((a,b) => a.sampled<=b.sampled ? a : b);
    const result = Object.freeze({...summary,profile:Object.freeze(profile),critical});
    cached = {key,result};
    return result;
  }

  function check(signal) {
    if (signal?.aborted) {
      const error = new Error('Przerwano wyszukiwanie wariantu FLUX.');
      error.name = 'AbortError';
      throw error;
    }
  }
  async function pause(signal) {
    check(signal);
    if (typeof root.scheduler?.yield==='function') await root.scheduler.yield();
    else if (typeof root.setImmediate==='function') await new Promise(resolve => root.setImmediate(resolve));
    else await new Promise(resolve => setTimeout(resolve,0));
    check(signal);
  }
  const shift = (p,q) => Math.hypot(p.length-q.length,p.dx-q.dx,p.dy-q.dy);

  // Search a bounded set of changes to the outlet position. The chosen value
  // must be backed by an actual distance measurement, never interpolation.
  async function suggest(input,{signal}={}) {
    const p = {...input};
    await pause(signal);
    const current = Flux.thickness(p);
    if (!current.limited && current.ratio>=target) {
      const verified=Flux.verifyWall(p);
      check(signal);
      if (verified.ratio>=target)
        return {kind:'unchanged',params:p,...current,verified,attempts:0};
    }
    const trials = new Map();
    const candidates = [];
    async function evaluate(length,dx,dy) {
      const id = [length,dx,dy].join('|');
      if (trials.has(id)) return trials.get(id);
      if (length===p.length && dx===p.dx && dy===p.dy) return false;
      await pause(signal);
      const params = {...p,length,dx,dy};
      const measured = Flux.thickness(params);
      const pass = !measured.limited && measured.ratio>=proposalTarget;
      trials.set(id,pass);
      if (pass) {
        const kind = length===p.length ? 'offset' :
          dx===p.dx && dy===p.dy ? 'length' : 'combined';
        candidates.push({kind,params,...measured});
      }
      return pass;
    }

    // At most two paths, nine midpoint tests each. Round modified dimensions
    // to mm within the original offset and length bounds. Preserve unedited
    // fractional values from source files.
    async function refine(changeLength,offsetMode) {
      let lo=0, hi=1;
      for (let i=0; i<9; i++) {
        const q=(lo+hi)/2;
        const length = changeLength ?
          Math.max(p.length,Math.round(p.length+q*(maxLength-p.length))) : p.length;
        const move = x => {
          if (offsetMode==='fixed') return x;
          if (offsetMode==='center') return 0;
          return Math.sign(x)*Math.min(Math.abs(x),Math.round((1-q)*Math.abs(x))) || 0;
        };
        if (await evaluate(length,move(p.dx),move(p.dy))) hi=q;
        else lo=q;
      }
    }
    const longer = await evaluate(maxLength,p.dx,p.dy);
    const centered = await evaluate(p.length,0,0);
    if (longer || centered) {
      if (longer) await refine(true,'fixed');
      if (centered) await refine(false,'gradual');
    } else if (await evaluate(maxLength,0,0)) {
      // Neither a simple length increase nor re-centring alone reached 95%.
      // Compare a centred outlet with a path retaining some lateral offset.
      await refine(true,'center');
      await refine(true,'gradual');
    }
    check(signal);
    candidates.sort((a,b)=>shift(p,a.params)-shift(p,b.params));
    for (const candidate of candidates) {
      await pause(signal);
      const verified=Flux.verifyWall(candidate.params);
      if (!verified.limited && verified.ratio>=proposalTarget)
        return {...candidate,verified,attempts:trials.size};
    }
    return null;
  }

  const api = Object.freeze({inspect,suggest});
  if (typeof module!=='undefined' && module.exports) module.exports = api;
  root.FluxWall = api;
})(globalThis);

;
// FLUX · E1 on the sampled geometry, in local mm. Only numbers enter the SVG.
(() => {
  'use strict';
  function chart(data, fmt) {
    const graph=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const top=Math.max(data.nominal,...data.profile.map(p=>p.sampled))*1.12;
    const L=data.profile.at(-1).distance;
    const x=p=>50+482*p.distance/L, y=d=>154-132*d/top;
    const path=data.profile.map(p=>x(p)+','+y(p.sampled)).join(' ');
    const point=data.critical, threshold=data.nominal*.95;
    const color=data.limited || data.ratio<.95?'#ffb570':'#42daff';
    graph.setAttribute('viewBox','0 0 560 186');
    graph.setAttribute('role','img');
    graph.setAttribute('aria-label','Próbkowany odstęp wzdłuż kanału. Minimum '+fmt(point.sampled,3)+' mm na głębokości '+fmt(point.distance,2)+' mm.');
    graph.innerHTML='<g fill="#a4aebf" font-size="12">'+
      '<text x="12" y="16">mm</text>'+
      [0,.5,1].map(n=>'<path stroke="#2d3846" d="M50 '+y(n*top)+'h482"/><text x="40" y="'+(y(n*top)+4)+'" text-anchor="end">'+fmt(n*top,1)+'</text>').join('')+
      [0,.25,.5,.75,1].map(n=>'<text x="'+(50+482*n)+'" y="175" text-anchor="middle">'+fmt(n*L,1)+'</text>').join('')+
      '</g><polygon fill="#42daff12" points="50,154 '+path+' 532,154"/>'+
      '<path stroke="#e7d9bd" stroke-dasharray="6 4" d="M50 '+y(threshold)+'h482"/>'+
      '<polyline points="'+path+'" stroke="#42daff" stroke-width="2.4" fill="none"/>'+
      '<path stroke="'+color+'" stroke-dasharray="3 3" d="M'+x(point)+' 22V154"/>'+
      '<circle fill="'+color+'" cx="'+x(point)+'" cy="'+y(point.sampled)+'" r="5" stroke="#10141c" stroke-width="2"/>';
    return graph;
  }
  function exportRows(data) {
    const rows=['Przekrój;Głębokość [mm];Odstęp [mm];Udział [%];Xi [mm];Yi [mm];Zi [mm];Xo [mm];Yo [mm];Zo [mm];Trójkąt STL od zera'];
    for (const p of data.profile) rows.push([p.index,p.distance,p.sampled,p.ratio*100,...p.inner,...p.outer,p.triangle]
      .map(value=>String(+value.toFixed(7)).replace('.',',')).join(';'));
    return '\ufeff'+rows.join('\r\n')+'\r\n';
  }
  function open({box,modal,selected,button,make,buttons,fmt,save,tag,apply}) {
    const data=FluxWall.inspect(selected),check=Flux.verifyWall(selected);
    const c=data.critical;
    const num=v=>fmt(v,3)+' mm';
    const coords=xyz=>Array.from(xyz,v=>fmt(v,3)).join(' / ')+' mm';
    const info=make('div',undefined,'wallSummary');
    for (const [label,value] of [
      ['Minimum próbki',num(c.sampled)],['Odniesienie',num(data.nominal)],['Głębokość',num(c.distance)]
    ]) {
      const card=make('div');card.append(make('span',label),make('strong',value));info.append(card);
    }
    const graph=make('div',undefined,'wallChart');
    graph.append(chart(data,fmt),make('small','Głębokość od wlotu [mm] · linia przerywana wyznacza 95% odniesienia'));
    const detail=make('details');
    detail.append(make('summary','Współrzędne punktów lokalnie w XYZ'),
      make('p','Powierzchnia wewnętrzna · '+coords(c.inner)),
      make('p','Punkt na trójkącie zewnętrznym nr '+c.triangle+' · '+coords(c.outer)),
      make('p','Indeks trójkąta liczony od zera w STL. Głębokość kanału rośnie w kierunku −Z.'));
    const status=make('p');
    status.setAttribute('role','status');
    const proposal=make('div',undefined,'proposal');
    const download=button('Pobierz pomiary CSV',()=>save(exportRows(data),'-'+tag+'-scianka.csv','text/csv;charset=utf-8'));
    box.append(info,graph,detail,make('p','E1 · Profil pokazuje pomiar na wierzchołkach. Po dodaniu środków krawędzi i trójkątów minimum wynosi '+num(check.sampled)+'. Między próbkami może być niższe. Obrys zewnętrzny uwzględnia nachylenie ścianek. Próg 95% służy do ostrzegania w edytorze.'),status,proposal);
    const controller=new AbortController();
    modal.addEventListener('close',()=>controller.abort(),{once:true});
    const suggest=button('Sprawdź korektę',async()=>{
      const {signal}=controller;
      suggest.disabled=true;
      status.textContent='Sprawdzam inne długości i położenia króćca…';
      try {
        const result=await FluxWall.suggest(selected,{signal});
        if (signal.aborted || !modal.open || !status.isConnected) return;
        if (!result) {
          status.textContent='W badanych wariantach nie osiągnięto progu. Rozważ zmianę wlotu lub króćca.';
          return;
        }
        const p=result.params;
        const changes=[['length','Długość'],['dx','Przesunięcie X'],['dy','Przesunięcie Y']]
          .filter(([k])=>p[k]!==selected[k]).map(([k,label])=>label+' · '+num(selected[k])+' → '+num(p[k]));
        status.textContent='Odstęp w dodatkowym pomiarze '+num(result.verified.sampled)+' ('+fmt(result.verified.ratio*100,2)+'%). Sprawdź dostępne miejsce i położenie połączeń po zmianie.';
        proposal.append(...changes.map(t=>make('p',t)),button('Zastosuj do '+tag,()=>apply(p),'gold'));
      } catch(e) {
        if (!signal.aborted) {suggest.disabled=false;throw e;}
      }
    },'gold');
    if (check.limited || check.ratio<.95) {
      status.textContent=(check.limited?'Ograniczono poszerzenie obrysu. ':'')+'Minimum wynosi '+fmt(check.ratio*100,2)+'% odniesienia. Możesz sprawdzić inne długości i przesunięcia króćca bez zmiany projektu.';
      box.append(buttons(download,suggest));
    } else {
      status.textContent='W zbadanych punktach osiągnięto próg ostrzeżenia.';
      box.append(buttons(download));
    }
  }
  window.Inspection={open,exportRows};
})();

;
// Local review bundle. Files are produced here, never read from a ZIP or
// named by the user. ZIP32, STORE, UTF-8 filenames, no native dependencies.
(function (root) {
  'use strict';
  const enc=new TextEncoder();
  const crcTable=Uint32Array.from({length:256},(_,i)=>{
    for (let k=0;k<8;k++) i=(i>>>1)^((i&1)?0xedb88320:0);
    return i;
  });
  function crc32(data) {
    let c=0xffffffff;
    for (const byte of data) c=crcTable[(c^byte)&255]^(c>>>8);
    return (c^0xffffffff)>>>0;
  }
  function zip(files) {
    const body=[],directory=[];
    let cursor=0, size=0;
    for (const [path,content] of files) {
      const name=enc.encode(path), bytes=typeof content==='string'?enc.encode(content):content;
      if (!(bytes instanceof Uint8Array) || bytes.length+cursor>96*1024*1024)
        throw Error('Rozmiar danych wykracza poza limit paczki 96 MiB.');
      const entry=new Uint8Array(30+name.length), h=new DataView(entry.buffer);
      h.setUint32(0,0x04034b50,true);
      h.setUint16(4,20,true);
      h.setUint16(6,0x0800,true);
      // Use 1980-01-01, the earliest DOS date, for repeatable exports.
      h.setUint16(12,33,true);
      h.setUint32(14,crc32(bytes),true);
      h.setUint32(18,bytes.length,true);h.setUint32(22,bytes.length,true);
      h.setUint16(26,name.length,true);
      entry.set(name,30);
      const row=new Uint8Array(46+name.length), meta=new DataView(row.buffer);
      meta.setUint32(0,0x02014b50,true);meta.setUint16(4,20,true);
      row.set(entry.subarray(4,30),6);
      meta.setUint32(42,cursor,true);row.set(name,46);
      body.push(entry,bytes);directory.push(row);
      cursor+=entry.length+bytes.length;size+=row.length;
    }
    const end=new Uint8Array(22), footer=new DataView(end.buffer);
    footer.setUint32(0,0x06054b50,true);
    footer.setUint16(8,directory.length,true);footer.setUint16(10,directory.length,true);
    footer.setUint32(12,size,true);footer.setUint32(16,cursor,true);
    return new Blob([...body,...directory,end],{type:'application/zip'});
  }
  function build(s,comparison,profileCSV) {
    const files=new Map([['Studio.json',Studio.serialize(s)],['Porownanie.csv',comparison]]);
    const manifest={format:'EMPYREAN-REVIEW',version:1,projectId:s.projectId,name:s.name,
      session:'Studio.json',comparison:'Porownanie.csv',unit:'mm',geometry:'E0',measurements:'E1',components:[]};
    const note=[
      'EMPYREAN MOTORSPORT LAB',s.name,'ID '+s.projectId,'',
      'Otwórz Studio.json w Studio, aby odtworzyć oba warianty obu części.',
      'Porownanie.csv zawiera parametry wejściowe i różnice B − A.',
      'Modele STL mają jednostkę mm. Obręcze nie zawierają opon, a kanały panelu i mocowań.',
      'E0 · Makiety do przeglądu. Brak oceny pasowania, wytrzymałości i przepływu.',
      'E1 · Pomiary ścianki są próbkowane. Sprawdź obrys i wnętrze kanału.',
      'Paczka może zawierać prywatne metadane.',''
    ];
    for (const id of ['A','B']) {
      for (const k of ['rim','flux']) {
        const key=k.toUpperCase()+'-'+id, p=s[k][id], module=k==='rim'?Rim:Flux;
        const stl='STL/'+key+'.stl', bytes=module.stl(p);
        const part={id:key,stl,triangles:(bytes.length-84)/50};
        files.set(stl,bytes);
        if (k==='flux') {
          const gap=Flux.verifyWall(p);
          part.location=Studio.locationInfo(p);
          part.limits=Studio.approximation(p);
          part.profile='FLUX/'+key+'.csv';
          part.wall={sampled_mm:gap.sampled,reference_mm:gap.nominal,limited:gap.limited,
            warning:gap.limited || gap.ratio<.95};
          note.push(key+' · '+part.location+' · '+(part.wall.warning?'UWAGA · sprawdź grubość · ':'')+
            'minimum próbek '+gap.sampled.toFixed(4)+' mm, odniesienie '+gap.nominal.toFixed(2)+' mm.',
            part.limits);
          files.set(part.profile,profileCSV(FluxWall.inspect(p)));
        }
        manifest.components.push(part);
      }
    }
    files.set('Przeglad.json',JSON.stringify(manifest,null,2));
    files.set('CZYTAJ.txt','\ufeff'+note.join('\r\n')+'\r\n');
    return zip(files);
  }
  root.Review=Object.freeze({build});
})(globalThis);

;
// E1. Distances are measured from the mounting face in the named direction.
(function (root) {
  'use strict';
  const wheel = root.Rim || require('./rim.js');
  const duct = root.Flux || require('./flux.js');
  const delta = (a,b) => a == null || b == null ? null : b - a;
  const diff = (a,b,k) => Object.fromEntries(k.map(key => [key, delta(a[key], b[key])]));

  function rim(a,b) {
    const A = wheel.metrics(a), B = wheel.metrics(b);
    return {
      ...diff(A, B, ['outside','inside','effectiveEt','diameter','circumference','rimWidth','rimDiameter','sidewall']),
      rollingChange: A.diameter && B.diameter ? 100 * (B.diameter/A.diameter - 1) : null,
      track: 2 * (A.effectiveEt - B.effectiveEt)
    };
  }
  function flux(a,b) {
    return diff(duct.metrics(a),duct.metrics(b),['inlet','outlet','innerDiameter','ratio','neckWall']);
  }
  const rows = {
    rim: [
      ['outside','Ku błotnikowi','mm'], ['inside','Ku zawieszeniu','mm'],
      ['effectiveEt','ET po dystansie','mm'], ['rimWidth','Szerokość obręczy','mm'],
      ['sidewall','Wysokość boku','mm'], ['diameter','Średnica koła','mm'], ['circumference','Obwód koła','mm']
    ],
    flux: [
      ['inlet','Pole wlotu','cm²',0.01], ['outlet','Światło króćca','cm²',0.01],
      ['innerDiameter','Ø wewnętrzna','mm'], ['neckWall','Ścianka króćca','mm'],
      ['ratio','Wylot / wlot','%',100]
    ]
  };
  function table(mode,set) {
    const mod = mode === 'rim' ? wheel : duct;
    const A = mod.metrics(set.A), B = mod.metrics(set.B);
    const D = mode === 'rim' ? rim(set.A,set.B) : flux(set.A,set.B);
    return rows[mode].map(([key,label,unit,scale=1]) => ({
      key, label, unit, deltaUnit:key === 'ratio' ? 'p.p.' : unit,
      values:[A[key],B[key],D[key]].map(value => value === null ? null : value * scale)
    }));
  }
  root.Compare = {rim,flux,table};
  if (typeof module !== 'undefined') module.exports = root.Compare;
})(globalThis);

;
// Offline interchange. Uploaded text is data, never a URL to be fetched.
(function (root) {
  'use strict';
  const wheel = root.Rim || require('./rim.js');
  const duct = root.Flux || require('./flux.js');
  const LIMIT = 1024 * 1024, WL_LIMIT = 192 * 1024;
  const enc = new TextEncoder();
  const fail = message => { throw new Error(message); };
  const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const decoder = () => new TextDecoder('utf-8', { fatal: true });

  function safe(x, depth = 0) {
    if (depth > 32) fail('Dane mają zbyt wiele poziomów.');
    if (typeof x === 'number' && !Number.isFinite(x)) fail('Nieprawidłowa liczba.');
    if (typeof x === 'string' && /[\uD800-\uDFFF]/u.test(x)) fail('Uszkodzony tekst Unicode.');
    if (x && typeof x === 'object') {
      for (const [k,v] of Object.entries(x)) {
        if (['__proto__','prototype','constructor'].includes(k)) fail('Niedozwolony klucz.');
        safe(k,depth+1);
        safe(v,depth+1);
      }
    }
  }
  function parse(text, max = LIMIT) {
    if (typeof text !== 'string' || text.length > max || enc.encode(text).length > max)
      fail('Przekroczono limit rozmiaru danych.');
    let data;
    try { data = JSON.parse(text); } catch { fail('Niepoprawny JSON. Sprawdź plik lub kod.'); }
    // JSON.parse has already verified the grammar. Reject ambiguous repeated object keys.
    const stack = [];
    for (const m of text.matchAll(/"(?:[^"\\]|\\.)*"(\s*:)?|[{}]/g)) {
      if (m[0] === '{') stack.push(new Set());
      else if (m[0] === '}') stack.pop();
      else if (m[1]) {
        const key = JSON.parse(m[0].slice(0,-m[1].length)), keys = stack.at(-1);
        if (keys.has(key)) fail('Powtórzony klucz w pliku JSON.');
        keys.add(key);
      }
    }
    safe(data);
    if (!record(data)) fail('Oczekiwano obiektu JSON.');
    return data;
  }
  const format = 'EMPYREAN-STUDIO';
  function fresh() {
    const pair = mod => ({A:mod.defaults('A'), B:mod.defaults('B')});
    return {format,version:1,projectId:crypto.randomUUID(),name:'Prototyp 01',
      active:'rim',variant:'B',rim:pair(wheel),flux:pair(duct)};
  }
  function validate(s) {
    if (!record(s) || s.format !== format || s.version !== 1)
      fail('Wybierz projekt EMPYREAN-STUDIO w wersji 1.');
    if (typeof s.projectId !== 'string' ||
        !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(s.projectId))
      fail('Brak prawidłowego identyfikatora projektu.');
    if (typeof s.name !== 'string' || !s.name.trim() || Array.from(s.name).length > 256 ||
        /[\x00-\x1f\x7f]/.test(s.name)) fail('Podaj nazwę projektu do 256 znaków.');
    if (!['rim','flux'].includes(s.active) || !['A','B'].includes(s.variant))
      fail('Nieznany moduł lub wariant.');
    for (const id of ['A','B']) {
      const r = s.rim?.[id], f = s.flux?.[id];
      wheel.metrics(r);
      duct.metrics(f);
      if (r.source !== undefined) wheel.encode(r);
      if (f.source !== undefined) fromFlux(f.source);
    }
    return s;
  }
  function serialize(s) {
    safe(s);
    const json = JSON.stringify(validate(s));
    if (enc.encode(json).length > LIMIT) fail('Projekt przekracza 1 MiB.');
    return json;
  }

  // Only the dimensions shared with the adapter are carried across.
  // Anchors come from moduly/flux/miejsca, including the mirrored X axis.
  const places = {
    'uni-grill': {otw_szer:165,otw_wys:78,wyl_z:-120},
    'uni-panel': {otw_szer:190,otw_wys:78},
    'uni-nadkole': {otw_szer:170,otw_wys:82,wyl_z:-130,rura:76},
    'uni-maska': {otw_szer:280,otw_wys:95,wylot:'otwarty'},
    'uni-dach': {otw_szer:140,otw_wys:110,wylot:'otwarty'},
    'uni-szyba': {otw_szer:170,otw_wys:85,scianka:2.4,wylot:'otwarty'},
    'uni-klapa': {otw_szer:390,otw_wys:135,wylot:'otwarty'}
  };
  const left = 'bmw-e46-coupe-lampa-lewa', right = 'bmw-e46-coupe-lampa-prawa';
  for (const [key,k] of [[left,1],[right,-1]]) {
    places[key] = {otw_szer:230,otw_wys:79,otw_x:204*k,otw_y:64,wyl_x:367.93*k,wyl_y:64,wyl_z:-137.538};
  }
  function fromFlux(source) {
    if (!record(source) || source.wlot !== 1 || !record(source.p) ||
        typeof source.miejsce !== 'string' || !Object.hasOwn(places,source.miejsce))
      fail('Wymagany jest WL1 z obsługiwanym miejscem FLUX.');
    if (source.nazwa !== undefined && typeof source.nazwa !== 'string')
      fail('FLUX · nazwa projektu musi być tekstem.');
    const q = {otw_rog:10,rura:70,scianka:3,otw_x:0,otw_y:0,wyl_x:0,wyl_y:0,wyl_z:-140,
      wylot:'rura', ...places[source.miejsce], ...source.p};
    if (q.wylot !== 'rura') fail('Studio wymaga wylotu z króćcem. Wybierz „Króciec na rurę” we FLUX.');
    if (q.wyl_z === 0) fail('FLUX · zerowa głębokość nie tworzy kanału 3D. Wybierz w kreatorze wyl_z od −500 do −1 mm.');
    for (const [key,lo,hi] of [['otw_x',-350,350],['otw_y',-250,250],['wyl_x',-500,700],
      ['otw_rog',3,40],
      ['wyl_y',-300,400],['wyl_z',-500,-1]]) {
      if (!Number.isFinite(q[key]) || q[key]<lo || q[key]>hi) fail('FLUX · nieprawidłowe ' + key);
    }
    const p = {width:q.otw_szer,height:q.otw_wys,radius:Math.min(q.otw_rog,q.otw_szer/2,q.otw_wys/2),pipe:q.rura,wall:q.scianka,
      length:-q.wyl_z,dx:q.wyl_x-q.otw_x,dy:q.wyl_y-q.otw_y,source};
    duct.metrics(p);
    return p;
  }
  function toFlux(p, name) {
    duct.metrics(p);
    const src = p.source || {wlot:1,miejsce:'uni-panel',p:{}};
    const base = {...places[src.miejsce],...src.p};
    const original = p.source && fromFlux(p.source);
    const changes = {otw_szer:p.width,otw_wys:p.height,otw_rog:p.radius,rura:p.pipe,
      scianka:p.wall,wyl_x:(base.otw_x??0)+p.dx,wyl_y:(base.otw_y??0)+p.dy,wyl_z:-p.length};
    if (original && original.width===p.width && original.height===p.height && original.radius===p.radius)
      changes.otw_rog = base.otw_rog ?? 10;
    if (!p.source) Object.assign(changes, {otw_ksztalt:'prostokat',otw_zwez:0,otw_pochyl:0,
      krt_typ:'brak',kan_ile:0,pan_szer:p.width+60,pan_wys:p.height+60,pan_lukx:0,pan_luky:0});
    const data = {...src,nazwa:src.nazwa??name,p:{...src.p,...changes,wylot:'rura'}};
    fromFlux(data);
    return data;
  }
  async function transform(bytes,compress) {
    const Stream = compress ? root.CompressionStream : root.DecompressionStream;
    if (!Stream) fail('Kod WL1 wymaga nowszej przeglądarki. Użyj pliku JSON.');
    const input = new Blob([bytes]).stream().pipeThrough(new Stream('deflate-raw')).getReader();
    const chunks = [];
    let length = 0;
    try {
      for (;;) {
        const {value, done} = await input.read();
        if (done) break;
        length += value.length;
        if (length > WL_LIMIT) { await input.cancel(); fail('Kod WL1 przekracza 192 KiB.'); }
        chunks.push(value);
      }
    } finally { input.releaseLock(); }
    const result = new Uint8Array(length);
    let i = 0;
    for (const c of chunks) {result.set(c,i);i+=c.length;}
    return result;
  }
  async function wlCode(p,name='Studio') {
    const data = enc.encode(JSON.stringify(toFlux(p,name)));
    if (data.length > WL_LIMIT) fail('Projekt WL1 przekracza 192 KiB.');
    let binary = '';
    for (const x of await transform(data,true)) binary += String.fromCharCode(x);
    return 'WL1:' + btoa(binary).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  }
  async function wlRead(code) {
    const bits = code.slice(4);
    if (bits.length > WL_LIMIT*4/3 || !/^[A-Za-z0-9_-]+$/.test(bits)) fail('Błędny kod WL1.');
    let str;
    try {
      const raw = atob(bits.replaceAll('-','+').replaceAll('_','/'));
      const data = await transform(Uint8Array.from(raw,c=>c.charCodeAt(0)),false);
      str = decoder().decode(data);
    } catch { fail('Uszkodzony lub za duży kod WL1.'); }
    return fromFlux(parse(str,WL_LIMIT));
  }
  async function prepareImport(s, value) {
    if (typeof value !== 'string' || value.length > LIMIT) fail('Plik przekracza 1 MiB.');
    let text = value.trim(), data, mode, part;
    if (/^(?:https?:|file:|#)/i.test(text)) {
      const start = text.indexOf('#');
      if (start < 0) fail('W linku brakuje kodu projektu.');
      text = decodeURIComponent(text.slice(start+1));
      if (text.startsWith('felga=')) text = text.slice(6);
      else if (!text.startsWith('WL1:')) fail('Nieznany link projektu.');
    }
    if (text.startsWith('WL1:')) { mode='flux'; part=await wlRead(text); }
    else {
      if (text.startsWith('{') || !/(?:^|\s)WM1:/.test(text)) data = parse(text);
      if (data && 'format' in data) return {next:validate(data),keep:null,fields:[]};
      if (data && 'wlot' in data) { mode='flux'; part=fromFlux(data); }
      else {
        mode='rim'; part=wheel.decode(text);
        const o=part.source?.p??part.source;
        if(o && !part.design && !part.wheel && o.x_lab_gen===undefined &&
            !(data && ('diameter' in data || 'width' in data))) {
          part.wheel=root.RimWheel.select(o);
        }
      }
    }
    const replace = p => ({...s,active:mode,[mode]:{...s[mode],[s.variant]:p}});
    const next = replace(part);
    serialize(next);
    const fields = [];
    // WM1 may omit Studio-only dimensions. Offer the current settings only
    // after an explicit choice, and never pair an imported tyre width with
    // another tyre's profile. Native variants already have all their fields.
    if (mode==='rim' && part.source && !(data && ('diameter' in data || 'width' in data))) {
      const source=part.source.p ?? part.source, current=s.rim[s.variant];
      if (!Object.hasOwn(source,'x_lab_spacer') && current.spacer!==part.spacer)
        fields.push('spacer');
      if (!Object.hasOwn(source,'x_lab_tyre') && !Object.hasOwn(source,'x_lab_profile') &&
          (current.tyre!==part.tyre || current.profile!==part.profile))
        fields.push('tyre','profile');
      if(current.rubber && !Object.hasOwn(source,'x_lab_rubber')) fields.push('rubber');
      if (fields.length) {
        const preserved={...part};
        for (const key of fields) preserved[key]=current[key];
        const keep=replace(preserved);
        serialize(keep);
        return {next,keep,fields};
      }
    }
    return {next,keep:null,fields};
  }
  async function apply(s,value) {
    return (await prepareImport(s,value)).next;
  }
  function locationInfo(p) {
    const id = p.source?.miejsce;
    if (id === left || id === right) {
      const base = fromFlux({wlot:1,miejsce:id,p:{}});
      const changed = duct.fields.some(([k])=>Math.abs(p[k]-base[k])>1e-9) ||
        ['otw_x','otw_y'].some(k=>(p.source.p[k]??places[id][k])!==places[id][k]);
      if (id === left) return 'E46 · lewa lampa, '+(changed?'wymiary zmienione':'źródło ze skanu');
      return 'E46 · prawa lampa, odbicie lewej bez skanu'+(changed?', wymiary zmienione':'');
    }
    return id ? 'Panel uniwersalny · ' + id : 'Kanał uniwersalny';
  }
  function approximation(p) {
    if (!p.source) return '';
    const input=p.source.p.otw_rog??10;
    const original=fromFlux(p.source);
    const notes=[];
    if (p.source.miejsce===left || p.source.miejsce===right)
      notes.push('Króciec w Studio jest prostopadły do płaszczyzny wlotu. Kierunek króćca w danych miejsca E46 odbiega od osi Z o około 40°.');
    if (original.radius<input && p.radius===original.radius && p.width===original.width && p.height===original.height)
      notes.push('Makieta używa R'+p.radius+' mm zamiast R'+input+' mm z FLUX, aby zmieścić naroża. Oryginał zachowany.');
    return notes.join(' ');
  }
  const api = {LIMIT,fresh,parse,validate,serialize,apply,prepareImport,fromFlux,toFlux,wlCode,locationInfo,approximation};
  root.Studio = api;
  if (typeof module !== 'undefined') module.exports = api;
})(globalThis);

;
// SVGs contain only program-generated coordinates, labels and formatted numbers.
(function (root) {
  const A = '#c7b38a', B = '#42daff', dim = '#a4aebf', grid = '#2c3748';
  const n = x => (+x.toFixed(1)).toLocaleString('pl-PL');
  const svg = (label,body) => '<svg role="img" aria-label="'+label+'" viewBox="0 0 304 136" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
  const line = (x,y,x2,y2,c=grid,dash='') => '<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-dasharray="'+dash+'"/>';
  const txt = (x,y,str,c=dim,anchor='middle') => '<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="Inter, sans-serif" font-size="10" text-anchor="'+anchor+'">'+str+'</text>';
  function rim(set) {
    const views = [Rim.metrics(set.A),Rim.metrics(set.B)];
    const bounds = [0,...views.flatMap(m=>[-m.inside,m.outside])];
    const lo = Math.min(...bounds), hi = Math.max(...bounds);
    const x = mm => 17 + (mm-lo)*270/(hi-lo);
    let s = '';
    const hub = x(0);
    for (let i=0; i<=12; i++) s += line(17+i*22.5,26,17+i*22.5,110,grid,'2 5');
    s += txt(4,13,'← zawieszenie',dim,'start')+txt(300,13,'błotnik →',dim,'end');
    views.forEach((v,i)=>{
      const color = i?B:A, l=x(-v.inside), r=x(v.outside), y=36+i*46;
      s += '<path d="M'+l+' '+(y-5)+'v5h'+(r-l)+'v-5l4 4v20h-4v-4h-'+(r-l)+'v4h-4v-20Z" fill="'+color+'" fill-opacity=".09" stroke="'+color+'" stroke-width="1.5"/>';
      s += line((l+r)/2,y-5,(l+r)/2,y+20,color,'3 3');
      s += txt(l+5,y+11,i?'B':'A',color,'start');
    });
    s += line(hub,22,hub,114,'#ebf3ff')+txt(Math.min(265,Math.max(39,hub)),129,'Piasta', '#e3e7ed');
    return svg('Nominalne położenie stopek względem płaszczyzny piasty',s);
  }
  function flux(set) {
    const series = [Flux.sections(set.A),Flux.sections(set.B)];
    const area = Math.max(...series.flat().map(q=>q.area))/100;
    const maxY = Math.max(1,Math.ceil(area/5)*5);
    const maxX = Math.max(set.A.length,set.B.length);
    const x = d => 42+d/maxX*250, y = a => 110-a/100/maxY*84;
    let s=txt(4,12,'cm²',dim,'start')+txt(302,130,'mm',dim,'end');
    for(let i=0;i<3;i++){
      const v = maxY*i/2, yp=y(v*100);
      s+=line(42,yp,292,yp)+txt(36,yp+3,n(v),dim,'end');
    }
    for(let i=0;i<5;i++){
      const d=maxX*i/4;
      s+=line(x(d),26,x(d),112,grid,'2 4');
      if(i!==4) s+=txt(x(d),126,n(d));
      else s+=txt(x(d)-10,15,n(d)+' mm',dim,'end');
    }
    series.forEach((values,i)=>{
      const points=values.map(q=>x(q.distance)+','+y(q.area)).join(' ');
      const end=values.at(-1), c=i?B:A;
      s+='<polygon points="42,110 '+points+' '+x(end.distance)+',110" fill="'+c+'" opacity=".06"/>';
      s+='<polyline points="'+points+'" stroke-width="2.1" stroke="'+c+'" fill="none"/>';
      s+='<circle cx="'+x(end.distance)+'" cy="'+y(end.area)+'" r="3" fill="'+c+'"/>';
    });
    return svg('Pole światła kanału w kolejnych płaszczyznach równoległych do wlotu',s);
  }
  root.Charts = {rim,flux};
})(globalThis);

;
// EMPYREAN Studio · browser UI. State in millimetres except labelled inches and angles.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const icon = {
    tyre:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M9 3l2 2m4-2 2 3M5 6l1 2M2 12l2 1m-1 3 3 2M21 8l-1 2m2 3-2 2m-1 4-2 1m-9 1-1-2m6 3-1-2',
    wall:'M3 5h18M3 19h18M12 5v14M9 8l3-3 3 3m-6 8 3 3 3-3',
    pen:'M13 6l5 5M4 20l5-1 12-12-5-5L4 14z',
    undo:'M9 5l-6 6 6 6M4 11h11a6 6 0 0 1 6 6v2',
    redo:'M15 5l6 6-6 6M20 11H9a6 6 0 0 0-6 6v2',
    folder:'M2 7V5a1 1 0 0 1 1-1h6l3 3h8v3M2 7v12h17l3-9H5L2 19',
    save:'M4 3h13l4 4v14H3V3h1zM8 3v6h8V3M7 21v-8h10v8',
    rim:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M12 9V2m3 9 6.5-2m-7.7 5.5 4 5.4M10.2 14.5l-4 5.4M9 11 2.5 9',
    flux:'M2 5h4c4 0 6 4 10 4h6M2 12h20M2 19h4c4 0 6-4 10-4h6',
    doc:'M5 2h10l4 4v16H5zM14 2v5h5M9 11h6M9 15h6',
    download:'M4 16v4h16v-4M12 3v12M6 9l6 6 6-6',
    close:'M6 6l12 12M6 18 18 6',
    reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',
    expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    split:'M3 4h18v16H3zM12 4v16',
    swap:'M3 8h18l-5-5M21 16H3l5 5',
    cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
    help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 2.83q-1 .4-1 2M12 17v.1'
  };
  all('i[data-icon]').forEach(i => {
    i.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icon[i.dataset.icon]+'"/></svg>';
  });
  const modules = {rim:Rim,flux:Flux};
  const models = {rim:'RIM LAB',flux:'FLUX'};
  const groups = {
    rim:[[0,'Obręcz'],[4,'Opona'],[6,'Kształt ramion']],
    flux:[[0,'Wlot'],[3,'Króciec i ścianka'],[5,'Przejście']]
  };
  const presets = {
    rim:RimPresets.slice(0,4),
    flux:[
      ['Compact',Flux.defaults('A')],
      ['Offset',Flux.defaults('B')],
      ['Wide',{width:210,height:42,radius:16,pipe:90,wall:3,length:140,dx:0,dy:12}],
      ['E46 · lewa',Studio.fromFlux({wlot:1,miejsce:'bmw-e46-coupe-lampa-lewa',p:{}})]
    ]
  };
  const resetAngle = {rim:{yaw:-.46,pitch:-.2},flux:{yaw:-.68,pitch:.36}};
  const memory = 'empyrean.studio.v1';
  const modal = $('modal');
  const setText = (id,text) => { $(id).textContent=text; };
  const pressed = (btn,on) => btn.setAttribute('aria-pressed',String(on));
  const actionBtn = name => document.querySelector('[data-action="'+name+'"]');
  const make = (tag,txt,cls='') => {
    const node=document.createElement(tag);node.className=cls;
    if (txt !== undefined) node.textContent=txt;
    return node;
  };
  const fmt = (v,places=1,sign=false) => v == null ? '—' :
    (Math.abs(v)<.5*10**-places ? 0:v).toLocaleString('pl-PL',{
      maximumFractionDigits:places, signDisplay:sign?'exceptZero':'auto'
    });
  let state = Studio.fresh(), past=[], future=[], split=false, view='3d', angle, frame, notice;
  let preventSave=false, showTyre=false, lastSaved=null, conflict=false;
  const part = () => state[state.active][state.variant];
  const mod = () => modules[state.active];
  const opposite = () => state.variant === 'A'?'B':'A';
  const keyName = () => state.active.toUpperCase()+'-'+state.variant;
  const message = (text) => {
    setText('flash',text);$('flash').classList.add('show');
    clearTimeout(notice);notice=setTimeout(()=>$('flash').classList.remove('show'),3500);
  };
  const err = e => modal.open ? setText('dialogError',e.message) : message(e.message);
  const guarded = fn => async (...args) => {try { await fn(...args); } catch(e) {err(e);}};
  try {
    lastSaved = localStorage.getItem(memory);
    if (lastSaved!==null) state=Studio.validate(Studio.parse(lastSaved));
  } catch {
    preventSave=true;
    message('Nie można odtworzyć projektu lokalnego. Zapisuj do pliku.');
  }
  function storageStatus(ok) {
    $('storage').classList.toggle('failed',!ok);
    setText('storage',conflict?'Zmiana w innej karcie · zapisz plik':ok?'Zapisano lokalnie':'Zapisz do pliku');
  }
  function lockConflict() {
    if (conflict || preventSave) return;
    conflict=true;
    storageStatus(false);
    message('Zapis zmienił się w innej karcie. Zapisz tę wersję do pliku przed odświeżeniem.');
  }
  window.addEventListener('storage',event=>{
    if ((event.key===memory || event.key===null) && event.storageArea===localStorage &&
        localStorage.getItem(memory)!==lastSaved) lockConflict();
  });
  function persist() {
    if (preventSave || conflict) return storageStatus(false);
    const snapshot=Studio.serialize(state);
    // Compare synchronously before every write, including before a pending
    // storage event arrives. Do not schedule writes that can outlive a tab.
    try {
      const current=localStorage.getItem(memory);
      if (current!==lastSaved && current!==snapshot) return lockConflict();
      if (current!==snapshot) localStorage.setItem(memory,snapshot);
      lastSaved=snapshot;
      storageStatus(true);
    } catch {storageStatus(false);}
  }
  function saveHistory(before) {
    past.push(before);
    if (past.length>40) past.shift();
    future=[];
  }
  function commit(next) {
    Studio.serialize(next);
    saveHistory(state);
    const change = state.active !== next.active;
    state=next;
    if (change) camera('3d');
    refresh();
  }
  function replace(p) {
    const k=state.active;
    return {...state,[k]:{...state[k],[state.variant]:p}};
  }
  function stepHistory(forward) {
    const source=forward?future:past;
    if (!source.length) return;
    (forward?past:future).push(state);
    const old=state.active;
    state=source.pop();
    if (old!==state.active) camera('3d');
    refresh();
  }
  const measure = c => {
    const r=c.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const rim = state.active === 'rim', moving = rim && drag;
    const density = moving ? 1 : Math.min(1.7,Math.max(rim ? 1.6 : 1.25,devicePixelRatio||1));
    const scale = Math.min(density,(moving ? 820 : 1450)/Math.max(r.width,r.height));
    const w=Math.round(scale*r.width), h=Math.round(scale*r.height);
    if (c.width!==w || c.height!==h) { c.width=w;c.height=h; }
    return true;
  };
  function render() {
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      const options=state.active==='rim'?{...angle,tyre:showTyre,fit:editor.fitting()}:angle;
      try {
        if (measure($('model'))) mod().draw($('model'),split?state[state.active].A:part(),options);
        if (split && measure($('second'))) mod().draw($('second'),state[state.active].B,options);
      } catch(e) {setText('invalid',e.message);}
    });
  }
  function controls() {
    all('[data-view]').forEach(b=>pressed(b,b.dataset.view===view));
    pressed(actionBtn('split'),split);
    $('scenes').classList.toggle('split',split);
    setText('zoom',Math.round(angle.zoom*100)+'%');
    render();
  }
  function camera(name) {
    view=name;
    angle={zoom:1,...(view==='3d'?resetAngle[state.active]:{yaw:view==='side'?-Math.PI/2:view==='back'?Math.PI:0,pitch:0})};
    controls();
  }
  function rotate(dx,dy) {
    view='free';
    angle.yaw+=dx;
    angle.pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,angle.pitch+dy));
    controls();
  }
  function zoom(factor) {
    angle.zoom=Math.min(3,Math.max(.35,angle.zoom*factor));
    controls();
  }
  const scenes=$('scenes');
  let drag=null;
  scenes.onpointerdown=e=>{
    if (!e.isPrimary || e.button!==0) return;
    drag=[e.clientX,e.clientY];scenes.setPointerCapture(e.pointerId);
  };
  scenes.onpointermove=e=>{
    if (!drag || !scenes.hasPointerCapture(e.pointerId)) return;
    rotate((e.clientX-drag[0])*.009,(e.clientY-drag[1])*.009);
    drag=[e.clientX,e.clientY];
  };
  scenes.onlostpointercapture=()=>{
    drag=null;
    if (state.active==='rim') render();
  };
  scenes.onwheel=e=>{
    if (e.ctrlKey) return;
    e.preventDefault();zoom(e.deltaY<0?1.08:1/1.08);
  };
  $('model').onkeydown=e=>{
    const movement={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]};
    if (Object.hasOwn(movement,e.key)) rotate(...movement[e.key]);
    else if (['+','=','-'].includes(e.key)) zoom(e.key==='-'?1/1.1:1.1);
    else if (e.key==='Home') camera('3d');
    else return;
    e.preventDefault();
  };
  function parameters() {
    const area=$('fields');
    area.replaceChildren();
    const titles=new Map(groups[state.active]);
    let section;
    const isRim=state.active==='rim';
    const control=([key,label,unit,min,max,step],i,group,container,tip)=>{
      if(container) section=container;
      if (titles.has(i)) {
        section=make('section');section.append(make('h3',titles.get(i)));area.append(section);
      }
      const row=make('div',undefined,'control');
      const lab=make('label',label), number=make('input'), box=make('div',undefined,'number'), range=make('input');
      lab.htmlFor=number.id='n-'+key;
      if(tip) lab.title=tip;
      const optional=isRim&&['tyre','profile'].includes(key);
      const read=()=>group?group.read(part(),key):part()[key];
      const set=(el,type)=>Object.assign(el,{type,min,max,step:type==='range'?step:(key==='spokes'?1:'any'),value:read()??''});
      set(number,'text');set(range,'range');
      number.inputMode='decimal';
      number.autocomplete='off';
      number.placeholder='—';
      number.setAttribute('aria-label',label+(unit?' ('+unit+')':''));
      range.setAttribute('aria-label',label+' · suwak');
      const paint=()=>range.style.setProperty('--at',100*(Number(range.value)-min)/(max-min)+'%');
      paint();
      const accept=val=>{
        const q=group?group.patch(part(),key,val):{...part(),[key]:val};
        mod().metrics(q);
        setText('invalid','');
        return replace(q);
      };
      number.onkeydown=e=>{
        if (e.key==='Enter') {e.preventDefault();number.blur();}
        if (e.key==='ArrowUp' || e.key==='ArrowDown') {
          e.preventDefault();
          const current=Number(number.value.trim().replace(',','.'));
          if (!Number.isFinite(current)) return;
          const direction=e.key==='ArrowUp'?1:-1;
          number.value=String(+Math.max(min,Math.min(max,current+direction*step)).toFixed(8));
          number.onchange();
        }
      };
      number.onchange=()=>{
        const raw=number.value.trim();
        try {
          if (!(raw==='' && optional) && !/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(raw))
            throw Error(label+' · wpisz liczbę od '+min+' do '+max+' z przecinkiem lub kropką.');
          const v=raw===''?null:Number(raw.replace(',','.'));
          const next=accept(v);
          number.value=v??'';
          if (v===read()) return;
          Studio.serialize(next);saveHistory(state);state=next;
          range.value=v??min;paint();update();group?.after?.(key);
        } catch(e) {
          number.value=read()??'';
          setText('invalid',e.message);
        }
      };
      let start;
      range.oninput=()=>{
        try {
          const v=range.valueAsNumber, next=accept(v);
          if (!start) start=state;
          state=next;number.value=v;paint();update(false);
        } catch(e) {
          range.value=read()??min;paint();setText('invalid',e.message);
        }
      };
      range.onchange=range.onblur=()=>{
        if (start) {saveHistory(start);start=null;update();group?.after?.(key);}
      };
      box.append(number,make('span',unit));row.append(lab,box,range);section.append(row);
    };
    mod().fields.forEach((field,i)=>control(field,i));
    $('wheelMenu').hidden=$('wheelPanel').hidden=!isRim;
    area.hidden=false;
    if(isRim) {
      editor.menu(control);
      if(area.hidden)area.replaceChildren();
    } else {
      $('wheelPanel').replaceChildren();$('wheelMenu').replaceChildren();
    }
    setText('copyTo','Kopiuj '+state.variant+' → '+opposite());
  }
  function library() {
    const area=$('presets'), rim=state.active==='rim';
    area.replaceChildren();
    setText('presetTitle',rim?'Wzory obręczy':'Warianty kanału');
    $('presetInfo').hidden=rim;
    $('browse').hidden=!rim;
    setText('presetInfo',rim?'':'Wczytaj wymiary');
    if(area.dataset.gallery===state.active && area.children.length) return;
    area.dataset.gallery=state.active;
    for (const [label,params] of presets[state.active]) {
      const button=make('button'), thumb=make('canvas');
      thumb.width=240;thumb.height=140;
      mod().draw(thumb,{...mod().defaults('B'),...params},rim?{yaw:-.18,pitch:-.07,zoom:1.04}:resetAngle.flux);
      button.append(thumb,make('span',label));area.append(button);
      button.onclick=guarded(()=>{
        const next=rim?editor.studioPreset(part(),params):{...params};
        if(rim) editor.basic();
        commit(replace(next));
        if (!rim && params.source) message('E46 · uproszczone wymiary lewej lampy, bez geometrii skanu.');
      });
    }
  }
  function resultTable(mode) {
    const table=make('table'), head=table.createTHead().insertRow();
    for (const title of ['Wielkość','A','B','B − A']) head.append(make('th',title));
    const body=table.createTBody();
    for (const {label,unit,values,deltaUnit} of Compare.table(mode,state[mode])) {
      const row=body.insertRow(), first=row.insertCell();
      first.append(document.createTextNode(label+' '),make('small',unit));
      values.forEach((v,i)=>{
        const cell=row.insertCell();
        cell.textContent=fmt(v,unit==='cm²'?2:1,i===2);
        if (i===2 && deltaUnit!==unit) cell.append(make('small',' '+deltaUnit));
      });
    }
    return table;
  }
  function thicknessNote(p,dense=false) {
    const gap=dense?Flux.verifyWall(p):Flux.thickness(p);
    const warning=gap.limited || gap.ratio<0.95;
    return {warning,text:'Najmniejszy próbkowany odstęp '+fmt(gap.sampled,3)+' mm z nominalnych '+
      fmt(gap.nominal,2)+' mm. '+(gap.limited?'Ograniczono poszerzenie obrysu. ':'')+
      (warning?'Sprawdź grubość ścianki i geometrię kanału.':'')};
  }
  function tyreControl() {
    const b=actionBtn('tyre');
    pressed(b,showTyre);
    b.title=showTyre?'Ukryj oponę':'Pokaż oponę';
    const ids=split?['A','B']:[state.variant];
    const missing=showTyre&&!editor.fitting()?ids.filter(id=>!Rim.hasTyre(state.rim[id])):[];
    const hint=missing.length?'Wariant '+missing.join(' i ')+'. Brakuje wymiarów opony lub miejsca nad rantem makiety.':'';
    b.classList.toggle('caution',!!hint);
    if (hint) b.title=hint;
    return hint;
  }
  function wall() {
    const selected=part();
    const box=dialog('Ścianka · '+keyName(),'inspection');
    Inspection.open({box,modal,selected,button,make,buttons,fmt,save,tag:keyName(),apply:p=>{
      if (selected!==part()) throw new Error('Zmieniono projekt. Ponów pomiar.');
      commit(replace(p));modal.close();message('Zastosowano propozycję do '+keyName()+'. Możesz cofnąć zmianę.');
    }});
  }
  function results(stable) {
    const k=state.active, set=state[k], rim=k==='rim', d=Compare[k](set.A,set.B);
    const cards=rim?[['Ku błotnikowi',d.outside,'mm'],['Ku zawieszeniu',d.inside,'mm']]:
      [['Pole wlotu',d.inlet/100,'cm²'],['Światło króćca',d.outlet/100,'cm²']];
    $('keyResults').replaceChildren(...cards.map(([label,value,unit])=>{
      const item=make('article'), v=make('strong',fmt(value,rim?1:2,true));
      v.append(make('small',' '+unit));
      item.append(make('span',label),v,make('span','B − A'));
      return item;
    }));
    setText('chartTitle',rim?'Przesunięcie obręczy':'Przekrój kanału');
    $('chart').innerHTML=Charts[k](set);
    setText('chartNote',rim?
      'Rozstaw kół przy zmianie po obu stronach osi '+fmt(d.track,1,true)+' mm. '+
      (d.rollingChange===null?'Brak wymiarów opony.':'Zmiana obwodu '+fmt(d.rollingChange,2,true)+'%.'):
      '39 przekrojów równoległych do wlotu. Oś pozioma pokazuje głębokość kanału.');
    $('table').replaceChildren(resultTable(k));
    setText('source',rim?(part().wheel?'WheelMadness':part().design?RimDesign.types[part().design.type]:'Model obręczy'):Studio.locationInfo(part()));
    $('wallCheck').hidden=rim;
    actionBtn('tyre').hidden=!rim;
    actionBtn('wall').hidden=rim;
    if (rim) tyreControl();
    else {
      const gap=stable?thicknessNote(part()):null;
      actionBtn('wall').classList.toggle('caution',!!gap?.warning);
      actionBtn('wall').title=(gap?gap.text+' ':'')+'Otwórz profil i pomiary.';
      setText('wallCheck',gap?gap.text:'Pomiar ścianki po zakończeniu regulacji.');
      $('wallCheck').classList.toggle('thin',!!gap?.warning);
    }
    const approx=rim?'':Studio.approximation(part());
    $('approx').hidden=!approx;
    setText('approx',approx);
    setText('warning',rim?'ET względem środka obręczy. Wklęsłość nie zmienia ET. Brak oceny prześwitu i dopuszczalności opony. Wydruk tylko jako makieta.':
      (part().source?'Wymiary z FLUX. Otwór przybliżony zaokrąglonym prostokątem, bez panelu i uchwytów. ':
        'Model bez panelu i mocowań. ')+'Ścianka rozszerza się na zewnątrz w zakrzywieniu. Sprawdź miejsce na kanał. Pola przekrojów nie określają przepływu.');
    setText('creator',rim?'Otwórz pełny RIM LAB ↗':'Otwórz pełny FLUX ↗');
  }
  function update(save=true) {
    const p=part(), k=state.active;
    setText('modelId',split?'Porównanie  /  A + B':'Wariant '+state.variant+'   /   '+models[k]);
    const caption=q=>k==='rim'?fmt(q.diameter)+'″ × '+fmt(q.width)+'J  ·  ET '+fmt(q.et):
      fmt(q.width)+' × '+fmt(q.height)+'  →  Ø'+fmt(q.pipe)+' mm';
    setText('summary',split?models[k]:caption(p));
    $('projectName').firstElementChild.textContent=state.name;
    actionBtn('undo').disabled=!past.length;
    actionBtn('redo').disabled=!future.length;
    all('#presets button').forEach((b,i)=>{
      const patch=presets[k][i][1];
      pressed(b,Object.keys(patch).filter(key=>key!=='source').every(key=>JSON.stringify(p[key])===JSON.stringify(patch[key])));
    });
    results(save);
    const fit=k==='rim'&&editor.fitting();
    document.body.classList.toggle('rcFit',fit);
    actionBtn('report').disabled=fit;
    actionBtn('reset').title=fit?'Przywróć ustawienia RC':'Przywróć ustawienia wariantu';
    if(fit){
      setText('modelId',split?'RC · A + B':'RC · wariant '+state.variant);
      const area=$('fitResults');area.replaceChildren(make('h2','Dopasowanie RC'));
      for(const id of split?['A','B']:[state.variant]){
        const wheel=state.rim[id],q=wheel.rcFit||RimFit.preset();
        try{
          const m=RimFit.build(wheel);
          const desc='Ø '+fmt(m.D,2)+' × '+fmt(m.W,2)+' mm';
          setText('summary',split?'Porównanie RC':desc);
          area.append(make('h3',id+' · '+RimFit.profiles[q.profile][0]));
          for(const [name,value] of [['Obręcz',desc],['Otwór osi',fmt(m.shaft,2)+' mm'],['HEX',m.hex?fmt(m.hex,2)+' mm':'brak'],['ET po skali i dystansie',fmt(m.et,2)+' mm'],['Oparcie osi od środka',fmt(m.floor,2)+' mm'],['Skala wzoru','1 : '+fmt(1/m.k,2)]]){
            const row=make('p',name,'fitRow');row.append(make('strong',value));area.append(row);
          }
        }catch(e){area.append(make('p',e.message,'error'));setText('summary','Sprawdź dopasowanie')}
      }
      area.append(make('p','E0 · Obrys opony służy do przymiarki. STL zawiera felgę z mocowaniem. Sprawdź połączenie brył w slicerze.','micro'),button('Pobierz STL RC · mm',editor.fitExport,'gold'));
    }
    render();
    if(k==='rim') editor.section();
    if (save) persist();
  }
  function refresh() {
    document.body.dataset.variant=state.variant;
    all('[data-mode]').forEach(b=>pressed(b,b.dataset.mode===state.active));
    all('button[data-variant]').forEach(b=>pressed(b,b.dataset.variant===state.variant));
    setText('invalid','');
    setText('status','Przeciągnij, aby obrócić model. Użyj kółka myszy, aby zmienić skalę.');
    parameters();library();update();
  }
  function dialog(title,kind='') {
    setText('modalHeading',title);setText('dialogError','');
    modal.className=kind;
    $('body').replaceChildren();
    if (!modal.open) modal.showModal();
    return $('body');
  }
  function button(label,fn,cls,details) {
    const b=make('button',label,cls);
    if (details) b.append(make('small',details));
    b.onclick=guarded(fn);
    return b;
  }
  function buttons(...nodes) {
    const row=make('div',undefined,'buttons');
    row.append(...nodes);return row;
  }
  function art() {
    const img=make('img');
    img.src='concept.webp';img.alt='Ilustracja koncepcyjna felgi i wlotu · Gemini, E0';
    return img;
  }
  function save(content,suffix,mime='application/json') {
    const a=make('a');
    const url=URL.createObjectURL(new Blob([content],{type:mime}));
    a.download=state.name.replace(/[^a-z0-9ąćęłńóśźż_-]+/gi,'-').slice(0,55)+suffix;
    a.href=url;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),20000);
  }
  function importDialog() {
    const box=dialog('Wczytaj projekt lub część');
    const file=make('input'), text=make('textarea');
    file.type='file';file.accept='.json,.txt,application/json,text/plain';
    file.setAttribute('aria-label','Plik projektu');
    text.placeholder='Wklej WM1, WL1, link z FLUX lub JSON';
    text.setAttribute('aria-label','Kod lub JSON');
    const load=async content=>{
      const before=state;
      const {next,keep,fields}=await Studio.prepareImport(before,content);
      if (!modal.open || !text.isConnected || state!==before) return;
      if (keep) {
        const q=keep.rim[keep.variant];
        const labels={rubber:'kształt boku i bieżnik',spacer:'dystans '+fmt(q.spacer,3)+' mm',tyre:'szerokość opony '+fmt(q.tyre,2)+' mm',profile:'profil '+fmt(q.profile,2)+'%'};
        const choose=value=>{
          if (state!==before) throw Error('Projekt został zmieniony. Ponów import.');
          commit(value);modal.close();message('Wczytano felgę. Możesz cofnąć zmianę.');
        };
        dialog('RIM LAB · wariant '+keep.variant).append(
          make('p','W pliku brakuje ustawień Studio. Możesz zachować z bieżącego wariantu '+fields.map(k=>labels[k]).join(', ')+'.'),
          button('Zastosuj z obecnymi ustawieniami',()=>choose(keep),'gold'),
          button('Użyj tylko pliku',()=>choose(next),'item','Brakujące wymiary opony zostaną wyczyszczone, brakujący dystans wyniesie 0 mm.'),
          button('Anuluj',()=>modal.close(),'plain'));
        return;
      }
      commit(next);modal.close();
      message(next.projectId===before.projectId?'Wczytano dane. Możesz cofnąć zmianę.':'Wczytano projekt.');
    };
    file.onchange=guarded(async()=>{
      const f=file.files[0];
      if (!f) return;
      file.value='';
      if (f.size>Studio.LIMIT) throw Error('Plik przekracza 1 MiB.');
      await load(new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer()));
    });
    box.append(make('p','Plik Studio przywraca oba moduły. Kod lub plik części zastępuje wariant '+state.variant+' w odpowiednim module. Wariant '+opposite()+' pozostaje bez zmian.'),
      file,text,make('p','Obsługiwane są felgi samochodowe WM1 i kanały z króćcem WL1. Studio odtwarza podstawowe wymiary, a oryginalne ustawienia zachowuje w projekcie.'),
      button('Wczytaj z pola',()=>load(text.value),'gold'));
  }
  function rename() {
    const box=dialog('Nazwa projektu'), input=make('input');
    input.value=state.name;input.maxLength=256;input.setAttribute('aria-label','Nazwa projektu');
    const apply=button('Zastosuj',()=>{
      const name=input.value.trim();
      if (name!==state.name) commit({...state,name});
      modal.close();
    },'gold');
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();apply.click();}};
    box.append(input,buttons(button('Anuluj',()=>modal.close()),apply));input.select();
  }
  async function share() {
    const rim=state.active==='rim', mode=rim?'WM1':'WL1';
    const text=make('textarea'), value=rim?Rim.encode(part()):await Studio.wlCode(part(),state.name);
    if (!modal.open) return;
    const box=dialog('Kod '+mode+' · '+keyName());
    text.value=value;text.readOnly=true;text.setAttribute('aria-label','Kod '+mode);
    box.append(make('p',rim?'WM1 zachowa wzór w Studio. Starszy kreator może pominąć oponę, dystans i własny obrys oraz inaczej interpretować wsunięcie środka.':
      'Kod WL1 przechowuje ustawienia kreatora. Do otwarcia w pełnym FLUX użyj pliku JSON części lub przycisku poniżej.'),
      text,buttons(button('Kopiuj kod',async()=>{
        text.select();
        try {await navigator.clipboard.writeText(value);setText('dialogError','');setText('modalHeading','Skopiowano kod '+mode);}
        catch {setText('dialogError','Skopiuj zaznaczony tekst przez Ctrl+C.');}
      },'gold'),button('Pobierz TXT',()=>save(value,'-'+keyName()+'.txt','text/plain'))));
    text.select();
  }
  function partFile() {
    let data;
    if (state.active==='rim') {
      const bytes=Uint8Array.from(atob(Rim.encode(part()).slice(4)),x=>x.charCodeAt(0));
      data=new TextDecoder().decode(bytes);
    } else data=JSON.stringify(Studio.toFlux(part(),state.name));
    save(data,'-'+keyName()+'.json');
  }
  function saveProject() {save(Studio.serialize(state),'-Studio.json');}
  function exportMesh() {
    const download=()=>{
      const bytes=mod().stl(part());
      save(bytes,'-'+keyName()+'-E0.stl','model/stl');
    };
    if (state.active==='flux') {
      const gap=thicknessNote(part(),true);
      if (gap.warning) {
        const box=dialog('Pocienienie ścianki · '+keyName());
        box.append(make('p',gap.text),make('p','Odstęp zmierzono na siatce bez badania wydruku. Minimum rzeczywiste może być mniejsze. Wydłuż kanał lub zmniejsz przesunięcie króćca.'),
          buttons(button('Wróć do edycji',()=>modal.close()),
            button('Pobierz makietę STL',()=>{download();modal.close();},'gold')));
        return;
      }
    }
    download();
  }
  function reviewDialog() {
    const box=dialog('Paczka do przeglądu · ZIP');
    box.append(make('p','Cztery makiety STL w mm, obie tabele w CSV, pomiary ścianek, opis i pełny projekt Studio z danymi źródłowymi. Przed przekazaniem paczki sprawdź prywatne metadane.'));
    let warning=false;
    for (const id of ['A','B']) {
      const gap=thicknessNote(state.flux[id],true);
      warning ||= gap.warning;
      const line=make('p','FLUX-'+id+' · '+(gap.warning?'Uwaga · ':'')+gap.text);
      if (gap.warning) line.className='wallAlert';
      box.append(line);
    }
    box.append(make('p','Modele E0 służą do oceny kształtu. Bez opon, paneli ani uchwytów. Próbki E1 nie potwierdzają gotowości do produkcji.'),
      buttons(button('Wróć',exportDialog),button(warning?'Pobierz ZIP z ostrzeżeniem':'Pobierz ZIP',()=>{
        const file=Review.build(state,comparisonCSV(),Inspection.exportRows);
        save(file,'-Przeglad.zip','application/zip');modal.close();
      },'gold')));
  }
  function exportDialog() {
    if(state.active==='rim'&&editor.fitting()){
      dialog('Eksport RC · '+keyName()).append(button('Felga RC · STL w mm',editor.fitExport,'item','Aktywny wariant bez opony.'),button('Projekt Studio · JSON',saveProject,'item','Wzory i ustawienia RC obu wariantów.'));return;
    }
    const rim=state.active==='rim', box=dialog('Eksport · '+keyName());
    box.append(
      button('Model STL · mm',exportMesh,'item',rim?'Makieta obręczy bez opony. Nie montować w samochodzie.':'Sam kanał z króćcem, bez panelu i uchwytów.'),
      button('Projekt Studio · JSON',saveProject,'item','Oba moduły, wszystkie warianty i dane źródłowe dla NEXUS.'),
      button('Paczka do przeglądu · ZIP',reviewDialog,'item','Warianty A i B obu części, modele STL, pomiary, raport i projekt.'),
      button('Ustawienia części · JSON',partFile,'item','Aktywny wariant do otwarcia w pełnym kreatorze.'),
      button('Kod '+(rim?'WM1':'WL1'),share,'item','Kopiowanie do schowka lub zapis pliku tekstowego.'),
      button('Raport porównawczy',report,'item','Tabela A/B i wydruk do PDF.'),
      make('p','Geometria E0. Sprawdź model w programie do przygotowania wydruku. Pliki z importu mogą zawierać prywatne metadane.'));
  }
  function partDescription(k,p) {
    if (k==='rim') {
      const tyre=p.tyre==null || p.profile==null?'opona bez kompletu danych':
        'opona '+fmt(p.tyre,3)+'/'+fmt(p.profile,3)+' R'+fmt(p.diameter,3);
      return fmt(p.diameter,3)+'″ × '+fmt(p.width,3)+'J, ET '+fmt(p.et,3)+', dystans '+fmt(p.spacer,3)+
        ' mm, '+tyre+', '+p.spokes+' sekcji, skręt '+fmt(p.twist,3)+'°, wklęsłość '+fmt(p.dish,3)+' mm'+editor.describe(p);
    }
    return fmt(p.width,3)+' × '+fmt(p.height,3)+' mm, R'+fmt(p.radius,3)+', Ø zew. '+fmt(p.pipe,3)+
      ' mm, L '+fmt(p.length,3)+' mm, X '+fmt(p.dx,3)+' mm, Y '+fmt(p.dy,3)+' mm, ścianka wlotu '+fmt(p.wall,3)+' mm';
  }
  function report() {
    const box=dialog('Karta projektu · '+state.name,'report');
    box.append(art(),make('p','Koncepcja E0 · Gemini. Ilustracja niezależna od wymiarów bieżącego projektu.'),
      make('p','ID '+state.projectId+'  /  '+new Date().toLocaleDateString('pl-PL')));
    for (const k of ['rim','flux']) {
      const pair=state[k];
      const line=id=>id+' · '+partDescription(k,pair[id]);
      const group=make('section',undefined,'reportSection');
      group.append(make('h3',models[k]+'  /  E1'),make('p',line('A')),make('p',line('B')),resultTable(k));
      box.append(group);
      if (k==='rim') {
        const d=Compare.rim(pair.A,pair.B);
        group.append(make('p','Rozstaw kół przy zmianie po obu stronach osi '+fmt(d.track,3,true)+
          ' mm. Zmiana obwodu '+(d.rollingChange==null?'nieznana.':fmt(d.rollingChange,3,true)+'%.')));
      }
      if (k==='flux') for (const id of ['A','B']) {
        const p=pair[id];
        group.append(make('p',id+' · '+Studio.locationInfo(p)+'. '+thicknessNote(p,true).text+' '+Studio.approximation(p)));
      }
    }
    box.append(make('p','Położenie obręczy jest nominalne. Dodatnia różnica oznacza większy zasięg w podanym kierunku. Wlot ma zaokrąglone naroża. Światło króćca uwzględnia ściankę do 2,2 mm.'),
      make('p','Brak oceny kolizji, wytrzymałości i przepływu. Modele E0 służą wyłącznie do demonstracji.'),
      buttons(button('Drukuj / zapisz PDF',()=>window.print(),'gold'),button('Pobierz tabelę CSV',csv)));
  }
  function comparisonCSV() {
    const rows=[['Moduł','Wielkość','Jednostka','A','B','B - A','Jednostka różnicy',
      'ID projektu','Nazwa projektu','Rozstaw kół B - A [mm]','Zmiana obwodu [%]','Parametry A','Parametry B']];
    const d=Compare.rim(state.rim.A,state.rim.B);
    const number=n=>n==null?'':String(+n.toFixed(7)).replace('.',',');
    const quote=s=>'"'+s.replace(/"/g,'""')+'"';
    const name=quote((/^[\s]*[=+@-]/.test(state.name)?"'":'')+state.name);
    for (const k of ['rim','flux']) {
      for (const row of Compare.table(k,state[k])) {
        rows.push([models[k],row.label,row.unit,...row.values.map(number),row.deltaUnit,state.projectId,name,
          k==='rim'?number(d.track):'',k==='rim'?number(d.rollingChange):'',
          quote(partDescription(k,state[k].A)),quote(partDescription(k,state[k].B))]);
      }
    }
    return '\ufeff'+rows.map(row=>row.join(';')).join('\r\n');
  }
  function csv() {save(comparisonCSV(),'-E1.csv','text/csv;charset=utf-8');}
  function info() {
    const box=dialog('EMPYREAN · Studio','about');
    box.append(art(),make('p','Ilustracja koncepcyjna E0 · Gemini'),
      make('h3','Porównaj części'),make('p','Najpierw ustaw wariant A, potem B. Przyciskiem A/B zobaczysz oba modele pod tym samym kątem. Każdy z nich wypełnia swój kadr. Wymiary porównuj w tabeli.'),
      make('h3','Obrót i skala'),make('p','Przeciągnij model albo użyj strzałek. Kółko myszy oraz + i − zmieniają skalę. Home przywraca widok. Esc zamyka powiększenie.'),
      make('h3','Wymiana z NEXUS'),make('p','Zapisz projekt do JSON. W katalogu repozytorium uruchom polecenie z właściwą nazwą pliku.'),
      make('code','python nexus.py import-studio Auto.empyrean Prototyp-01-Studio.json'),
      make('p','Przeglądarka przechowuje ostatnią sesję, o ile zezwala na to pamięć lokalna. Kopię projektu zachowaj w pliku.'),
      buttons(button('Nowy projekt',()=>{commit(Studio.fresh());camera('3d');modal.close();}),
        button('Wróć do edytora',()=>modal.close(),'gold')));
  }
  async function creator() {
    const rim=state.active==='rim', box=dialog('Pełny kreator · '+models[state.active]);
    const link=make('a','Otwórz kreator ↗','action');
    link.target='_blank';link.rel='noopener noreferrer';
    link.href=rim?'https://anonimov94.github.io/WheelMadness-Designer/designer.html':'../flux/';
    box.append(make('p',rim?'Pobierz ustawienia. W starszym kreatorze WheelMadness otwórz „Udostępnij / importuj” i wybierz plik. Żadne dane projektu nie są wysyłane przez Studio.':
      'W pełnym kreatorze FLUX możesz dodać mocowania, kratkę lub podział do druku. Pełny model zależy też od panelu i położenia wlotu.'),
      buttons(button('Pobierz JSON części',partFile),link));
    if (!rim) {
      const code=await Studio.wlCode(part(),state.name);
      if (code.length<=6000 && link.isConnected) {
        link.href+='#'+code;
        link.textContent='Otwórz z ustawieniami ↗';
      }
    }
  }
  function expand() {
    const full=$('stage').classList.toggle('expanded'), btn=actionBtn('expand');
    btn.title=full?'Zmniejsz widok':'Powiększ widok';
    btn.setAttribute('aria-label',btn.title);
    pressed(btn,full);render();
  }
  const actions={
    undo:()=>stepHistory(false),redo:()=>stepHistory(true),
    home:()=>camera('3d'),minus:()=>zoom(1/1.12),plus:()=>zoom(1.12),
    split:()=>{split=!split;controls();update();},
    wall,tyre:()=>{
      showTyre=!showTyre;
      const hint=tyreControl();
      if (hint) message(hint);
      render();
    },
    swap:()=>{
      const {A,B}=state[state.active];
      commit({...state,[state.active]:{A:B,B:A}});
    },
    copy:()=>{
      const k=state.active;
      commit({...state,[k]:{...state[k],[opposite()]:structuredClone(part())}});
      message('Skopiowano do wariantu '+opposite()+'.');
    },
    reset:()=>commit(replace(state.active==='rim'&&editor.fitting()?{...part(),rcFit:RimFit.preset()}:mod().defaults(state.variant))),
    rename,save:saveProject,import:importDialog,export:exportDialog,
    report,creator,close:()=>modal.close(),info,expand
  };
  all('[data-action]').forEach(b=>b.onclick=guarded(actions[b.dataset.action]));
  all('[data-mode]').forEach(b=>b.onclick=()=>{
    if(b.id==='localFlux')modal.close();
    state={...state,active:b.dataset.mode};camera('3d');refresh();
  });
  all('button[data-variant]').forEach(b=>b.onclick=()=>{
    state={...state,variant:b.dataset.variant};refresh();
  });
  all('[data-view]').forEach(b=>b.onclick=()=>camera(b.dataset.view));
  document.onkeydown=e=>{
    if (modal.open || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key==='Escape' && $('stage').classList.contains('expanded')) expand();
    if (e.ctrlKey || e.metaKey) {
      const key=e.key.toLowerCase();
      if (['s','z','y'].includes(key)) {
        e.preventDefault();
        if (key==='s') guarded(saveProject)();
        else stepHistory(key==='y'||e.shiftKey);
      }
    }
  };
  const editor=RimEditor({make,button,buttons,part,dialog,modal,save,guarded,fmt,parameters,
    camera,refreshView:()=>update(false),change:q=>commit(replace(q)),tyre:()=>{showTyre=true;tyreControl();render();}});
  $('browse').onclick=guarded(()=>editor.gallery());
  new ResizeObserver(render).observe(scenes);
  camera('3d');refresh();
})();
