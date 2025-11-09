import{j as e}from"./motion-DbnmfuJV.js";import{u as l}from"./i18n-dVAOnMTB.js";import"./react-COzOa6n-.js";const o=""+new URL("kingFaisalUni-BBvy0xeu.svg",import.meta.url).href,c=""+new URL("sultanUni-Bs7zulDn.png",import.meta.url).href,p=""+new URL("indusrty-CmteL70y.svg",import.meta.url).href;function h(){const{t:r,i18n:a}=l(),t=a.language==="ar",i=[{src:o,alt:"King Faisal University"},{src:c,alt:"Prince Sultan University"},{src:p,alt:"Ministry of Industry and Mineral Resources"}];return e.jsxs("section",{className:"py-16 px-4 sm:px-10 md:px-16  ",dir:t?"rtl":"ltr",style:{background:"linear-gradient(to top, #FFF8F1 0%, white 30%, #FFF8F1 60%, white 100%)"},children:[e.jsxs("h2",{className:"text-3xl sm:text-4xl font-bold text-center text-gray-900  mb-8 sm:mb-12",children:[r("partnerships.title"),a.language!=="ar"&&e.jsxs(e.Fragment,{children:[":"," ",e.jsx("span",{className:"text-[#071C2F]",children:r("partnerships.subtitle")})]})]}),e.jsx("div",{className:`marquee-wrapper ${t?"rtl-marquee":"ltr-marquee"}`,children:e.jsx("div",{className:"marquee-track flex items-center",children:[...Array(2)].map((u,s)=>e.jsx("div",{className:"marquee-segment flex items-center",children:i.map((n,m)=>e.jsx("div",{className:"logo-cell",children:e.jsx("img",{src:n.src,alt:n.alt,className:"logo-img  mix-blend-multiply"})},`${s}-${m}`))},s))})}),e.jsx("style",{children:`
        /* متغيرات افتراضية (موبايل) */
        .marquee-wrapper {
          --marquee-gap: 1.25rem;       /* المسافة بين الشعارات */
          --logo-h: 2.75rem;            /* ارتفاع الشعارات للموبايل ~44px */
          --speed: 8s;                 /* سرعة أبطأ على الجوال */
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        /* تكبير بسيط على الشاشات الأكبر */
        @media (min-width: 640px) {
          .marquee-wrapper {
            --marquee-gap: 2rem;
            --logo-h: 3.5rem;           /* ~56px */
            --speed: 28s;
          }
        }
        @media (min-width: 1024px) {
          .marquee-wrapper {
            --marquee-gap: 4rem;
            --logo-h: 5rem;             /* ~80px */
            --speed: 28s;               /* أبطأ قليلاً لراحة النظر */
          }
        }

        .marquee-track {
          width: max-content;
          gap: var(--marquee-gap);
          animation: marquee-left var(--speed) linear infinite;
        }
        .rtl-marquee .marquee-track {
          animation-name: marquee-right;
        }

        .marquee-segment {
          gap: var(--marquee-gap);
        }

        .logo-cell {
          display: flex;
          align-items: center;
          justify-content: center;
          padding-inline: calc(var(--marquee-gap) / 2);
          flex-shrink: 0;
        }

        .logo-img {
          height: var(--logo-h);
          width: auto;
          object-fit: contain;
        }

        /* الحلقة المستمرة: نسحب بالضبط 50% لأننا مكررين المحتوى مرتين */
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(0); }
          100% { transform: translateX(50%); }
        }

        /* احترام تفضيل تقليل الحركة */
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `})]})}export{h as default};
