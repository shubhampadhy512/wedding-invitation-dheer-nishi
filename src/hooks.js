import {useEffect} from "react";
export function useParallax(s,bg){
  useEffect(()=>{let q;const f=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(()=>{const r=s.current.getBoundingClientRect();bg.current.style.transform=`translateY(${-r.top*.12}px)`})};
    addEventListener("scroll",f,{passive:true});f();return()=>removeEventListener("scroll",f)},[]);
}
export function useOnce(refs){
  useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.3});
    refs.forEach(r=>o.observe(r.current));return()=>o.disconnect()},[]);
}
