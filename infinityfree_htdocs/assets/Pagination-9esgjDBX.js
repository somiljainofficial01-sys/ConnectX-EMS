import{Sn as e}from"./lucide-react-CfEtS1Lj.js";var t=e(),n=({currentPage:e,totalPages:n,totalEntries:r,startEntry:i,endEntry:a,onPageChange:o})=>{let s=[];for(let e=1;e<=n;e++)s.push(e);return(0,t.jsxs)(`div`,{className:`flex items-center justify-between mt-8`,children:[(0,t.jsxs)(`p`,{className:`
                    text-sm
                    text-muted-foreground
                `,children:[`Showing `,i,` to `,a,` of `,r,` entries`]}),(0,t.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,t.jsx)(`button`,{onClick:()=>o(e-1),disabled:e===1,className:`
                        w-9
                        h-9
                        rounded-md
                        flex
                        items-center
                        justify-center
                        transition-all

                        ${e===1?`opacity-40 cursor-not-allowed card`:`card hover:border-primary`}
                    `,children:`←`}),s.map(n=>(0,t.jsx)(`button`,{onClick:()=>o(n),className:`
                            w-9
                            h-9
                            rounded-md
                            text-sm
                            transition-all

                            ${e===n?`bg-primary text-black font-semibold`:`card hover:border-primary`}
                        `,children:n},n)),(0,t.jsx)(`button`,{onClick:()=>o(e+1),disabled:e===n,className:`
                        w-9
                        h-9
                        rounded-md
                        flex
                        items-center
                        justify-center
                        transition-all

                        ${e===n?`opacity-40 cursor-not-allowed card`:`card hover:border-primary`}
                    `,children:`→`})]})]})};export{n as t};