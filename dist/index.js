"use strict";var u=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(a){throw (r=0, a)}};};var t=u(function(g,v){
function y(e,r,a,i,p){var s,n;if(e<=0)return-1;for(s=p,n=0;n<e;n++){if(a[s]<=r)return n;s+=i}return-1}v.exports=y
});var f=u(function(k,d){
var E=require('@stdlib/strided-base-stride2offset/dist'),O=t();function h(e,r,a,i){return O(e,r,a,i,E(e,i))}d.exports=h
});var c=u(function(w,x){
var L=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),o=f(),T=t();L(o,"ndarray",T);x.exports=o
});var j=require("path").join,m=require('@stdlib/utils-try-require/dist'),R=require('@stdlib/assert-is-error/dist'),_=c(),q,l=m(j(__dirname,"./native.js"));R(l)?q=_:q=l;module.exports=q;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
