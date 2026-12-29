import{j as e}from"./motion-vendor-BFHJLT-z.js";import{r as o}from"./react-vendor-BZEmU5EG.js";import{P as c,X as f}from"./icons-vendor-DyPGC4eO.js";const p="/assets/toll-free-icon-CgVB15Mt.webp",s="040 4189 7778",d="tel:+914041897778",b=({variant:x="floating"})=>{const[n,t]=o.useState(!1),l=o.useRef(null);return o.useEffect(()=>{if(!n)return;const r=a=>{l.current&&!l.current.contains(a.target)&&t(!1)},i=a=>{a.key==="Escape"&&t(!1)};return document.addEventListener("mousedown",r),document.addEventListener("keydown",i),()=>{document.removeEventListener("mousedown",r),document.removeEventListener("keydown",i)}},[n]),x==="footer"?e.jsxs("a",{href:d,"aria-label":`Call helpline ${s}`,className:`\r
          inline-flex max-w-full\r
          flex-wrap items-center\r
          justify-center gap-2\r
          rounded-full\r
          border border-[#C9DDF5]\r
          bg-gradient-to-r\r
          from-[#EAF2FF] via-white to-[#E6F6EC]\r
          px-3 py-2.5\r
          shadow-sm\r
          transition-all duration-300\r
          hover:-translate-y-0.5\r
          hover:shadow-md\r
          sm:gap-3 sm:px-5 sm:py-3\r
        `,children:[e.jsx(c,{size:18,className:"shrink-0 text-[#2F5FAA]"}),e.jsxs("span",{className:`\r
            text-[12px] font-bold\r
            text-[#173E78]\r
            sm:text-base\r
          `,children:["Toll Free: ",s]}),e.jsx("span",{className:`\r
            rounded-full\r
            bg-[#F97316]/15\r
            px-2 py-1\r
            text-[10px] font-bold\r
            text-[#D85B0B]\r
            sm:px-3 sm:text-xs\r
          `,children:"24/7 · 365 Days"})]}):e.jsxs("div",{ref:l,className:`\r
        fixed right-4\r
        bottom-[calc(14px+env(safe-area-inset-bottom))]\r
        z-[100]\r
        flex flex-col items-end\r
        sm:bottom-6 sm:right-6\r
      `,children:[n&&e.jsxs("a",{href:d,"aria-label":`Call OXYGLOBAL helpline ${s}`,className:`\r
            mb-3 flex items-center gap-3.5\r
            rounded-2xl border border-[#7295CE]/45\r
            bg-[#173E78]/95 px-4 py-2.5\r
            text-white\r
            shadow-[0_14px_34px_rgba(23,62,120,0.32)]\r
            backdrop-blur-md\r
            transition-all duration-200\r
            hover:-translate-y-0.5 hover:bg-[#173E78]\r
            focus-visible:outline\r
            focus-visible:outline-2\r
            focus-visible:outline-offset-2\r
            focus-visible:outline-[#36A35C]\r
          `,children:[e.jsxs("span",{className:"flex flex-col",children:[e.jsxs("span",{className:"flex items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-[#C9DDF5]",children:[e.jsx("span",{children:"Toll Free Helpline"}),e.jsx("span",{className:"text-[#36A35C]",children:"•"}),e.jsx("span",{className:"text-[#9FE3B0]",children:"24/7"})]}),e.jsx("span",{className:"whitespace-nowrap text-sm font-bold tracking-wide text-white sm:text-base",children:s})]}),e.jsx("span",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm",children:e.jsx("span",{className:"flex h-7 w-7 items-center justify-center rounded-full bg-[#36A35C] text-white",children:e.jsx(c,{size:15,strokeWidth:2.2})})})]}),e.jsx("button",{type:"button",onClick:()=>t(r=>!r),"aria-expanded":n,"aria-label":n?"Close helpline popup":`Open toll free helpline ${s}`,className:`
          relative flex h-12 w-12 cursor-pointer
          items-center justify-center rounded-full
          text-white
          shadow-[0_10px_28px_rgba(23,62,120,0.32)]
          transition-all duration-300
          hover:scale-105 active:scale-95
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-[#36A35C]
          sm:h-[52px] sm:w-[52px]
          ${n?"border border-[#7295CE]/45 bg-[#173E78] hover:bg-[#123261]":"border border-[#7295CE]/60 bg-gradient-to-br from-[#173D7B] to-[#2F5FAA]"}
        `,children:n?e.jsx(f,{size:21,strokeWidth:2.3}):e.jsxs(e.Fragment,{children:[e.jsx("img",{src:p,alt:"Toll Free",loading:"lazy",decoding:"async",className:"h-7 w-7 object-contain brightness-0 invert sm:h-8 sm:w-8"}),e.jsxs("span",{className:"absolute right-0.5 top-0.5 flex h-3 w-3",children:[e.jsx("span",{className:"absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36A35C] opacity-75"}),e.jsx("span",{className:"relative inline-flex h-3 w-3 rounded-full border-2 border-[#173D7B] bg-[#36A35C]"})]})]})})]})};export{b as default};
