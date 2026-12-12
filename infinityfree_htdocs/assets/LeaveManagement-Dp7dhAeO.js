import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{$t as t,C as n,Cn as r,Ct as i,Et as a,G as o,K as s,L as c,N as l,Sn as u,V as d,Yt as f,gt as p,h as m,n as h,tn as g,tt as _}from"./lucide-react-CfEtS1Lj.js";import{a as v}from"./index-DkcWswlb.js";import{at as y,it as b,kn as x}from"./PolarChart-BFfnE2qC.js";import{n as S,t as C}from"./PieChart-DqaAlgAC.js";import{a as w,c as T,d as E,i as D,l as O,n as k,o as A,r as j,t as M,u as N}from"./leaveService-CLk--EHE.js";import{t as P}from"./CustomSelect-pItE8GoH.js";import{t as F}from"./SelectDropdown-D4uM4lGg.js";import{t as I}from"./Pagination-9esgjDBX.js";var L=e(r(),1),R=u(),z=({onClick:e})=>(0,R.jsxs)(`button`,{onClick:e,className:`
                btn-primary
                px-5
                py-3
                flex
                items-center
                gap-2
                font-semibold
                hover:bg-[#c59c14]
            `,children:[(0,R.jsx)(`span`,{className:`text-lg leading-none`,children:`+`}),(0,R.jsx)(`span`,{children:`Apply For Leave`})]}),B=[`Full Day`,`Half Day`],V={validation:`Please fill all required fields correctly.`,halfDay:`Half Day leave is only allowed for a single day.`,halfDayUnavailable:`Half Day leave is only available for a single day.`,invalidContact:`Enter a valid 10-digit emergency contact number.`,medicalCertificateRequired:`Medical certificate is required.`,medicalCertificateHint:`Medical certificate is required for Medical Leave.`,success:`Leave submitted successfully`,confirmCancel:`Are you sure you want to cancel this leave?`},ee=({employee:e,onClose:t,form:n})=>{let{leaveType:r,leaveTypeOptions:i,dayType:a,fromDate:o,toDate:s,reason:c,emergencyContact:l,document:u,errors:d,showValidationError:f,submitError:p,isSubmitting:m,today:h,requiresMedicalDocument:g,isHalfDayDisabled:_,showHalfDayUnavailable:v,setDayType:y,setReason:b,updateLeaveType:x,updateFromDate:S,updateToDate:C,updateEmergencyContact:w,updateDocument:T,clearError:E,submit:D}=n;return(0,R.jsxs)(`div`,{className:`
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
            `,children:[(0,R.jsx)(`div`,{className:`
                    absolute
                    inset-0
                    bg-black/60
                    backdrop-blur-sm
                `,onClick:t}),(0,R.jsxs)(`div`,{className:`
                    relative
                    w-full
                    max-w-3xl
                    card
                    p-8
                    z-10
                    max-h-[90vh]
                    overflow-y-auto
                    custom-scrollbar
                `,children:[(0,R.jsxs)(`div`,{className:`
                        flex
                        items-center
                        justify-between
                        mb-8
                    `,children:[(0,R.jsxs)(`h2`,{className:`
                            heading-primary
                            text-3xl
                        `,children:[(0,R.jsx)(`span`,{className:`text-primary`,children:`Apply`}),` `,`For Leave`]}),(0,R.jsx)(`button`,{onClick:t,className:`
                            text-2xl
                            text-muted-foreground
                            hover:text-foreground
                            transition-all
                        `,children:`✕`})]}),(0,R.jsxs)(`div`,{className:`space-y-6`,children:[f&&(0,R.jsx)(`div`,{className:`
                                rounded-xl
                                border
                                border-red-500/20
                                bg-red-500/10
                                px-4
                                py-3
                                text-sm
                                text-red-300
                            `,children:V.validation}),p&&(0,R.jsx)(`div`,{className:`rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300`,children:p}),(0,R.jsxs)(`div`,{className:`
                            card
                            p-4
                            flex
                            items-center
                            justify-between
                        `,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{className:`
                                    heading-primary
                                    text-lg
                                `,children:e.name}),(0,R.jsx)(`p`,{className:`
                                    text-sm
                                    text-muted-foreground
                                    mt-1
                                `,children:e.designation??e.role})]}),(0,R.jsx)(`span`,{className:`
                                px-3
                                py-1
                                rounded-full
                                text-xs
                                bg-[rgba(244,194,28,.12)]
                                text-primary
                                border
                                border-[rgba(244,194,28,.2)]
                            `,children:e.employeeCode||`Employee`})]}),(0,R.jsxs)(`div`,{className:`
                            grid
                            md:grid-cols-3
                            gap-4
                        `,children:[(0,R.jsx)(F,{options:i,value:r?.value||``,onValueChange:e=>x(i.find(t=>t.value===e)||null),placeholder:`Select leave type...`,className:d.leaveType?`border-red-500`:``}),(0,R.jsx)(`input`,{type:`date`,value:o,min:h,onChange:e=>{S(e.target.value)},className:`
                                input
                                w-full
                                px-4
                                py-3
                                rounded-lg
                                ${d.fromDate?`border-red-500`:``}
                            `}),(0,R.jsx)(`input`,{type:`date`,value:s,min:o||h,onChange:e=>{C(e.target.value)},className:`
                                input
                                w-full
                                px-4
                                py-3
                                rounded-lg
                                ${d.toDate?`border-red-500`:``}
                            `})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`
                            block
                            text-sm
                            text-muted-foreground
                            mb-2
                        `,children:`Leave Duration`}),(0,R.jsx)(F,{value:a,onValueChange:y,options:B.map(e=>({value:e,label:e,disabled:e===`Half Day`&&_})),className:d.dayType?`border-red-500`:``}),d.dayType&&(0,R.jsx)(`p`,{className:`text-red-400 text-xs mt-2`,children:V.halfDay}),v&&(0,R.jsx)(`p`,{className:`
                                    text-xs
                                    text-muted-foreground
                                    mt-2
                                `,children:V.halfDayUnavailable})]}),(0,R.jsx)(`textarea`,{rows:`4`,value:c,onChange:e=>{b(e.target.value),E(`reason`)},placeholder:`Enter leave reason...`,className:`
                            input
                            w-full
                            px-4
                            py-3
                            rounded-lg
                            resize-none
                            ${d.reason?`border-red-500`:``}
                        `}),(0,R.jsx)(`input`,{type:`tel`,maxLength:10,value:l,onChange:e=>{w(e.target.value)},placeholder:`Emergency Contact Number`,className:`
                            input
                            w-full
                            px-4
                            py-3
                            rounded-lg
                            ${d.emergencyContact?`border-red-500`:``}
                        `}),d.emergencyContact&&(0,R.jsx)(`p`,{className:`text-red-400 text-xs`,children:V.invalidContact}),g&&(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`
                                    block
                                    text-sm
                                    font-medium
                                    mb-2
                                `,children:`Medical Certificate`}),(0,R.jsxs)(`label`,{className:`
                                    flex
                                    items-center
                                    justify-between
                                    px-4
                                    py-3
                                    rounded-xl
                                    border
                                    cursor-pointer
                                    transition-all
                                    ${d.document?`border-red-500`:`border-[#303030]`}
                                `,children:[(0,R.jsx)(`span`,{className:`
                                        text-sm
                                        text-muted-foreground
                                        truncate
                                    `,children:u?u.name:`Upload medical certificate`}),(0,R.jsx)(`span`,{className:`
                                        px-3
                                        py-1
                                        rounded-lg
                                        bg-primary
                                        text-black
                                        text-xs
                                        font-medium
                                    `,children:`Browse`}),(0,R.jsx)(`input`,{type:`file`,accept:`.pdf,.jpg,.jpeg,.png`,className:`hidden`,onChange:e=>{T(e.target.files?.[0])}})]}),(0,R.jsx)(`p`,{className:`
                                    text-xs
                                    text-muted-foreground
                                    mt-2
                                `,children:V.medicalCertificateHint}),d.document&&(0,R.jsx)(`p`,{className:`
                                        text-red-400
                                        text-xs
                                        mt-2
                                    `,children:V.medicalCertificateRequired})]}),(0,R.jsxs)(`div`,{className:`
                            flex
                            justify-end
                            gap-3
                            pt-2
                        `,children:[(0,R.jsx)(`button`,{onClick:t,className:`
                                card
                                px-5
                                py-3
                                text-sm
                            `,children:`Cancel`}),(0,R.jsx)(`button`,{onClick:D,disabled:m,className:`
                                btn-primary
                                px-6
                                py-3
                                text-sm
                                font-medium
                            `,children:m?`Submitting...`:`Submit Leave`})]})]})]})]})},te=({setShowApplyLeaveModal:e})=>(0,R.jsxs)(`div`,{className:`
                card
                p-6
                h-full
                flex
                flex-col
                justify-between
            `,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{className:`
                        text-xl
                        font-semibold
                        mb-2
                    `,children:`Apply Leave`}),(0,R.jsx)(`p`,{className:`
                        text-sm
                        text-muted-foreground
                    `,children:`Need time off? Apply for leave and relax!`})]}),(0,R.jsxs)(`div`,{className:`
                    mt-8
                    flex
                    items-center
                    justify-between
                    gap-4
                `,children:[(0,R.jsx)(`div`,{className:`flex-1`,children:(0,R.jsx)(z,{onClick:()=>e(!0)})}),(0,R.jsx)(`div`,{className:`
                        h-16
                        w-16
                        rounded-xl
                        border
                        border-border
                        flex
                        items-center
                        justify-center
                        text-primary
                        shrink-0
                        hover:border-primary
                        transition-all
                    `,children:(0,R.jsx)(g,{size:24})})]})]}),H=({selectedStatus:e,onStatusChange:t,periodFilter:n,onPeriodChange:r,statusOptions:i,periodOptions:a})=>(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,R.jsx)(P,{placeholder:`Status`,options:i,value:e,onValueChange:t}),(0,R.jsx)(P,{placeholder:`Time Period`,options:a,value:n,onValueChange:r}),(0,R.jsxs)(`button`,{onClick:()=>{t(`All Status`),r(`All Records`)},className:`
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-border
                    bg-secondary
                    px-5
                    h-12
                    transition-all
                    duration-300
                    hover:border-primary
                    hover:text-primary
                `,children:[(0,R.jsx)(l,{size:16,className:`text-primary`}),`Reset Filters`]})]}),ne=({chartData:e=[],totalDaysTaken:t=0,colors:n=[`#84cc16`,`#f59e0b`,`#3b82f6`]})=>(0,R.jsxs)(`div`,{className:`card p-5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between mb-5`,children:[(0,R.jsx)(`h3`,{className:`font-semibold text-lg`,children:`Leave Analytics`}),(0,R.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`This Year`})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-4`,children:[(0,R.jsx)(`div`,{className:`w-[180px] h-[180px]`,children:(0,R.jsx)(x,{width:`100%`,height:`100%`,children:(0,R.jsxs)(C,{children:[(0,R.jsx)(S,{data:e,dataKey:`value`,innerRadius:45,outerRadius:70,paddingAngle:2,strokeWidth:2,children:e.map((e,t)=>(0,R.jsx)(b,{fill:n[t]},t))}),(0,R.jsx)(y,{})]})})}),(0,R.jsx)(`div`,{className:`flex-1 space-y-4`,children:e.map((e,t)=>(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(`span`,{className:`w-3 h-3 rounded-full`,style:{backgroundColor:n[t]}}),(0,R.jsx)(`span`,{className:`text-sm`,children:e.name})]}),(0,R.jsxs)(`span`,{className:`text-sm font-medium text-muted-foreground`,children:[e.value,` `,`Days`]})]},e.name))})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between mt-6 pt-4 border-t border-border/40`,children:[(0,R.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:`Total Leave Days`}),(0,R.jsx)(`span`,{className:`text-2xl font-bold text-primary`,children:t})]})]}),U={Pending:`bg-[#2d2610] text-[#d4b24c]`,Approved:`bg-[#1d3326] text-[#6ecf8d]`,Rejected:`bg-[#331f1f] text-[#d87a7a]`},re={Pending:`${U.Pending} border border-[#453915]`,Approved:`${U.Approved} border border-[#284734]`,Rejected:`${U.Rejected} border border-[#4a2c2c]`},ie={CL:`bg-[#2d2610] text-[#d4b24c] border border-[#453915]`,EL:`bg-[#142c3d] text-[#72b8f8] border border-[#1f4058]`,SL:`bg-[#2a1d33] text-[#c78af0] border border-[#3d2b4a]`},W={Pending:`bg-yellow-500/10 text-yellow-400`,Approved:`bg-green-500/10 text-green-400`,Rejected:`bg-red-500/10 text-red-400`},ae=({id:e,employeeName:t,employeeId:n,designation:r,initials:i,leaveType:a,fromDate:o,toDate:s,duration:c,reason:l,appliedOn:u,approvedBy:d,approverRole:f,status:p,canDecide:m,onStatusChange:h})=>(0,R.jsxs)(`div`,{className:`
                card
                relative
                p-5
                overflow-hidden
            `,children:[(0,R.jsx)(`div`,{className:`
                    absolute
                    left-0
                    top-0
                    h-full
                    w-1
                    bg-primary
                    opacity-70
                `}),(0,R.jsxs)(`div`,{className:`
                    grid
                    grid-cols-12
                    gap-6
                    items-center
                `,children:[(0,R.jsxs)(`div`,{className:`col-span-3 flex items-center gap-4`,children:[(0,R.jsx)(`div`,{className:`
                            w-14
                            h-14
                            rounded-full
                            bg-[#121212]
                            border
                            border-border
                            flex
                            items-center
                            justify-center
                            heading-primary
                            text-primary
                        `,children:i}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h4`,{className:`heading-primary text-sm`,children:t}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:n}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:r})]})]}),(0,R.jsxs)(`div`,{className:`col-span-1`,children:[(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mb-2`,children:`Type`}),(0,R.jsx)(`span`,{className:`
                            px-3
                            py-1
                            rounded-md
                            text-xs
                            border
                            ${ie[a]}
                        `,children:a})]}),(0,R.jsxs)(`div`,{className:`col-span-2`,children:[(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mb-1`,children:`Duration`}),(0,R.jsxs)(`p`,{className:`text-sm`,children:[o,` - `,s]}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mt-1`,children:c})]}),(0,R.jsxs)(`div`,{className:`col-span-2`,children:[(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mb-1`,children:`Reason`}),(0,R.jsx)(`p`,{className:`text-sm`,children:l})]}),(0,R.jsxs)(`div`,{className:`col-span-1`,children:[(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mb-1`,children:`Applied On`}),(0,R.jsx)(`p`,{className:`text-sm`,children:u})]}),(0,R.jsxs)(`div`,{className:`col-span-2`,children:[(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mb-1`,children:`Approved By`}),(0,R.jsx)(`p`,{className:`text-sm`,children:d}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mt-1`,children:f})]}),(0,R.jsxs)(`div`,{className:`col-span-1 flex flex-col items-end gap-3`,children:[(0,R.jsx)(`span`,{className:`
                            px-3
                            py-1
                            rounded-md
                            text-xs
                            border
                            ${re[p]}
                        `,children:p}),m&&[`Pending`,`Under Review`].includes(p)&&(0,R.jsxs)(`div`,{className:`flex gap-2`,children:[(0,R.jsx)(`button`,{onClick:()=>h(e,`Approved`),className:`
                                btn-primary
                                px-4
                                py-2
                                text-sm
                            `,children:`Approve`}),(0,R.jsx)(`button`,{onClick:()=>h(e,`Rejected`),className:`
                            px-4
                            py-2
                            text-sm
                            rounded-md
                            border
                            border-[#4a2c2c]
                            text-[#d87a7a]
                            bg-[#331f1f]
                        `,children:`Reject`})]}),!m&&[`Pending`,`Under Review`].includes(p)&&(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground text-right`,children:f||`Awaiting assigned approver`})]})]})]}),oe=({leave:e})=>(0,R.jsxs)(`div`,{className:`
                card
                p-4
                flex
                flex-col
                gap-4
                min-h-35
            `,children:[(0,R.jsx)(`h4`,{className:`
                    text-sm
                    text-muted-foreground
                    font-medium
                `,children:e.title}),(0,R.jsxs)(`div`,{className:`flex items-end gap-2`,children:[(0,R.jsx)(`span`,{className:`
                        text-4xl
                        font-bold
                        text-foreground
                    `,children:e.available}),(0,R.jsxs)(`span`,{className:`
                        text-lg
                        text-muted-foreground
                        mb-1
                    `,children:[`/ `,e.total]})]}),(0,R.jsxs)(`div`,{className:`
                    flex
                    justify-between
                    text-sm
                `,children:[(0,R.jsx)(`span`,{className:`text-muted-foreground`,children:`days remaining`}),(0,R.jsxs)(`span`,{className:`text-primary`,children:[e.percentage,`%`]})]}),(0,R.jsx)(`div`,{className:`
                    w-full
                    h-2
                    bg-white/5
                    rounded-full
                    overflow-hidden
                `,children:(0,R.jsx)(`div`,{className:`${e.color} h-full rounded-full transition-all duration-500`,style:{width:`${e.percentage}%`}})})]}),se=({leave:e,onClose:n,onCancelLeave:r,onOpenDocument:a})=>{let[o,c]=(0,L.useState)(!1);if((0,L.useEffect)(()=>{let t=requestAnimationFrame(()=>c(!!e));return()=>cancelAnimationFrame(t)},[e]),!e)return null;let l=()=>{c(!1),setTimeout(n,300)};return(0,R.jsxs)(`div`,{className:`fixed inset-0 z-50 overflow-hidden`,children:[(0,R.jsx)(`div`,{className:`absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300 ease-in-out ${o?`opacity-100`:`opacity-0`}`,onClick:l}),(0,R.jsx)(`div`,{className:`absolute inset-y-0 right-0 max-w-full flex pl-10`,children:(0,R.jsxs)(`div`,{className:`w-screen max-w-lg bg-background/95 backdrop-blur-xl border-l border-border/80 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${o?`translate-x-0`:`translate-x-full`}`,children:[(0,R.jsxs)(`div`,{className:`px-6 py-5 border-b border-border/60 flex items-center justify-between bg-card/40`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-3.5`,children:[(0,R.jsx)(`div`,{className:`h-11 w-11 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 shadow-inner`,children:(0,R.jsx)(i,{size:22})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h2`,{className:`text-lg font-bold tracking-tight text-foreground`,children:`Leave Application Details`}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mt-0.5`,children:`Leave application details`})]})]}),(0,R.jsx)(`button`,{onClick:l,className:`h-9 w-9 rounded-xl border border-border/60 bg-card/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-200`,children:(0,R.jsx)(h,{size:18})})]}),(0,R.jsxs)(`div`,{className:`flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between p-4 rounded-2xl bg-card/60 border border-border/80 shadow-sm relative overflow-hidden`,children:[(0,R.jsx)(`div`,{className:`absolute left-0 top-0 bottom-0 w-1 bg-yellow-500/80`}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`text-xs font-semibold text-muted-foreground uppercase tracking-wider`,children:`Status`}),(0,R.jsx)(`p`,{className:`text-sm font-medium text-foreground mt-0.5`,children:`Application Decision`})]}),(0,R.jsx)(`span`,{className:`
                                    px-4 py-1.5
                                    rounded-full
                                    text-xs
                                    font-bold
                                    tracking-wide
                                    border
                                    shadow-sm
                                    ${{Approved:`bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/5`,Pending:`bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-amber-500/5`,Rejected:`bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-rose-500/5`}[e.status]}
                                `,children:e.status})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-4`,children:[(0,R.jsxs)(`div`,{className:`p-4 rounded-2xl bg-card/40 border border-border/60`,children:[(0,R.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground`,children:`Leave Category`}),(0,R.jsx)(`p`,{className:`font-bold text-sm mt-1.5 text-foreground`,children:e.leaveType})]}),(0,R.jsxs)(`div`,{className:`p-4 rounded-2xl bg-card/40 border border-border/60`,children:[(0,R.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground`,children:`Total Duration`}),(0,R.jsxs)(`p`,{className:`font-bold text-sm mt-1.5 text-yellow-400`,children:[e.duration,` `,(0,R.jsxs)(`span`,{className:`text-xs text-muted-foreground font-normal`,children:[`(`,e.dayType,`)`]})]})]})]}),(0,R.jsxs)(`div`,{className:`p-4 rounded-2xl bg-card/40 border border-border/60 space-y-3`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground`,children:[(0,R.jsx)(t,{size:14,className:`text-yellow-400`}),(0,R.jsx)(`span`,{children:`Schedule Period`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-3 pt-1`,children:[(0,R.jsxs)(`div`,{className:`p-3 rounded-xl bg-background/50 border border-border/40`,children:[(0,R.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:`From Date`}),(0,R.jsx)(`p`,{className:`text-sm font-semibold text-foreground mt-0.5`,children:e.fromDate})]}),(0,R.jsxs)(`div`,{className:`p-3 rounded-xl bg-background/50 border border-border/40`,children:[(0,R.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:`To Date`}),(0,R.jsx)(`p`,{className:`text-sm font-semibold text-foreground mt-0.5`,children:e.toDate})]})]})]}),(0,R.jsxs)(`div`,{className:`p-4 rounded-2xl bg-card/40 border border-border/60 space-y-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground`,children:[(0,R.jsx)(i,{size:14,className:`text-yellow-400`}),(0,R.jsx)(`span`,{children:`Reason for Leave`})]}),(0,R.jsx)(`p`,{className:`text-sm font-medium text-foreground/90 bg-background/40 p-3 rounded-xl border border-border/40 leading-relaxed`,children:e.reason})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 gap-4`,children:[(0,R.jsxs)(`div`,{className:`p-4 rounded-2xl bg-card/40 border border-border/60 flex items-start gap-3.5`,children:[(0,R.jsx)(`div`,{className:`h-9 w-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 shrink-0 mt-0.5`,children:(0,R.jsx)(d,{size:16})}),(0,R.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,R.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground`,children:`Emergency Contact`}),(0,R.jsx)(`p`,{className:`font-semibold text-sm mt-0.5 text-foreground truncate`,children:e.emergencyContact||`Not Provided`}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mt-0.5`,children:e.phone||``})]})]}),(0,R.jsxs)(`div`,{className:`p-4 rounded-2xl bg-card/40 border border-border/60 flex items-start gap-3.5`,children:[(0,R.jsx)(`div`,{className:`h-9 w-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 shrink-0 mt-0.5`,children:(0,R.jsx)(s,{size:16})}),(0,R.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,R.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground`,children:`Supporting Document`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>e.documents?.[0]&&a?.(e.documents[0].id),disabled:!e.documents?.[0],className:`font-medium text-sm mt-0.5 truncate text-left ${!e.document||e.document===`Not Attached`?`text-muted-foreground italic`:`text-yellow-400 underline cursor-pointer`}`,children:e.document||`Not Attached`})]})]})]})]}),(0,R.jsxs)(`div`,{className:`px-6 py-4 border-t border-border/60 bg-card/40 flex items-center justify-between`,children:[[`Pending`,`Under Review`].includes(e.status)?(0,R.jsx)(`button`,{onClick:()=>r?.(e.id),className:`
                                    px-4 py-2.5
                                    rounded-xl
                                    bg-rose-500/10
                                    border border-rose-500/20
                                    text-rose-400
                                    text-sm
                                    font-semibold
                                    hover:bg-rose-500/20
                                    transition-all
                                    duration-200
                                `,children:`Cancel Request`}):(0,R.jsx)(`div`,{}),(0,R.jsx)(`button`,{onClick:l,className:`
                                px-6 py-2.5
                                rounded-xl
                                bg-yellow-500
                                text-black
                                text-sm
                                font-bold
                                hover:bg-yellow-400
                                hover:shadow-lg
                                hover:shadow-yellow-500/20
                                transition-all
                                duration-200
                            `,children:`Close`})]})]})})]})},G=({activeStatus:e,onStatusChange:t,selectedLeaveType:n,onLeaveTypeChange:r,selectedDayType:i,onDayTypeChange:a,statusTabs:o,leaveTypeOptions:s,dayTypeOptions:c})=>(0,R.jsxs)(`div`,{className:`space-y-6`,children:[(0,R.jsx)(`div`,{className:`flex flex-wrap items-center gap-8 border-b border-border pb-4`,children:o.map(n=>(0,R.jsxs)(`button`,{onClick:()=>t(n),className:`
                            relative
                            pb-2
                            text-sm
                            font-medium
                            transition-all
                            duration-300
                            ${e===n?`text-primary`:`text-muted-foreground hover:text-foreground`}
                        `,children:[n,(0,R.jsx)(`span`,{className:`
                                absolute
                                left-0
                                bottom-0
                                h-0.5
                                bg-primary
                                transition-all
                                duration-300
                                ${e===n?`w-full`:`w-0`}
                            `})]},n))}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,R.jsx)(P,{placeholder:`Day Type`,options:c,value:i,onValueChange:a}),(0,R.jsx)(P,{placeholder:`Leave Type`,options:s,value:n,onValueChange:r}),(0,R.jsxs)(`button`,{onClick:()=>{r(`All`),a(`All`),t(`All`)},className:`
                        flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-border
                        bg-secondary
                        px-5
                        h-12
                        transition-all
                        duration-300
                        hover:border-primary
                        hover:text-primary
                    `,children:[(0,R.jsx)(l,{size:16,className:`text-primary`}),`Reset Filters`]})]})]}),K=e=>new Date(e).toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`,year:`numeric`}),ce=()=>new Date().toISOString().split(`T`)[0],le=({leaveHistory:e,currentPage:n,totalPages:r,totalEntries:i,startEntry:o,endEntry:s,onPageChange:c,onViewLeave:l})=>(0,R.jsxs)(`div`,{className:`relative bg-gradient-to-br from-card/60 via-card/30 to-card/10 backdrop-blur-xl border border-border/80 rounded-3xl p-6 shadow-2xl overflow-hidden`,children:[(0,R.jsx)(`div`,{className:`absolute -top-24 -right-24 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none`}),(0,R.jsx)(`div`,{className:`overflow-x-auto rounded-2xl border border-border/60 bg-card/40 shadow-inner`,children:(0,R.jsxs)(`table`,{className:`w-full text-left border-collapse`,children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{className:`border-b border-border/80 bg-muted/30 text-[11px] font-bold uppercase tracking-wider text-muted-foreground`,children:[(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`Submitted`}),(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`Leave Type`}),(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`From Date`}),(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`To Date`}),(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`Duration`}),(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`Day Type`}),(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`Reason`}),(0,R.jsx)(`th`,{className:`py-4 px-5`,children:`Status`}),(0,R.jsx)(`th`,{className:`py-4 px-5 text-center`,children:`Action`})]})}),(0,R.jsx)(`tbody`,{className:`divide-y divide-border/40`,children:e.length>0?e.map(e=>(0,R.jsxs)(`tr`,{className:`group hover:bg-yellow-500/[0.03] transition-all duration-200`,children:[(0,R.jsxs)(`td`,{className:`py-4 px-5 text-sm font-medium text-foreground/80 flex items-center gap-2`,children:[(0,R.jsx)(t,{size:14,className:`text-muted-foreground`}),K(e.date)]}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-sm font-semibold text-foreground`,children:e.leaveType}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-sm text-muted-foreground`,children:K(e.fromDate)}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-sm text-muted-foreground`,children:K(e.toDate)}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-sm font-bold text-yellow-500/90`,children:e.duration}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-sm`,children:(0,R.jsx)(`span`,{className:`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-muted/60 text-muted-foreground border border-border/50`,children:e.dayType})}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-sm text-muted-foreground max-w-[200px] truncate`,title:e.reason,children:e.reason}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-sm`,children:(0,R.jsx)(`span`,{className:`
                                                inline-flex items-center justify-center
                                                px-3 py-1
                                                rounded-full
                                                text-xs font-bold
                                                tracking-wide
                                                shadow-sm
                                                border border-current/20
                                                ${U[e.status]}
                                            `,children:e.status})}),(0,R.jsx)(`td`,{className:`py-4 px-5 text-center`,children:(0,R.jsx)(`button`,{title:`View Details`,className:`
                                                h-9 w-9
                                                rounded-xl
                                                border border-border/80
                                                bg-card/80
                                                inline-flex items-center justify-center
                                                text-yellow-400
                                                hover:bg-yellow-400
                                                hover:text-black
                                                hover:border-yellow-400
                                                hover:shadow-lg
                                                hover:shadow-yellow-400/20
                                                transition-all
                                                duration-200
                                            `,onClick:()=>l(e),children:(0,R.jsx)(a,{size:16})})})]},e.id)):(0,R.jsx)(`tr`,{children:(0,R.jsx)(`td`,{colSpan:9,className:`py-14 text-center text-muted-foreground text-sm font-medium`,children:`No leave records found`})})})]})}),(0,R.jsx)(`div`,{className:`mt-5 pt-3`,children:(0,R.jsx)(I,{currentPage:n,totalPages:r,totalEntries:i,startEntry:o,endEntry:s,onPageChange:c})})]}),q=({icon:e,title:t,value:n,description:r})=>(0,R.jsxs)(`div`,{className:`
                card
                group
                relative
                flex
                items-center
                justify-between
                p-7
                min-h-42.5
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-primary
                hover:shadow-primary
            `,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`text-base font-medium text-muted-foreground`,children:t}),(0,R.jsx)(`h2`,{className:`mt-3 text-4xl font-bold tracking-tight text-primary`,children:n}),(0,R.jsx)(`p`,{className:`mt-3 text-sm text-muted-foreground`,children:r})]}),(0,R.jsx)(`div`,{className:`
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-primary/10
                    text-primary
                    transition-all
                    duration-300
                    group-hover:scale-110
                    group-hover:rotate-6
                `,children:e?(0,R.jsx)(e,{size:30}):null})]}),ue=({showAll:e,upcomingLeaves:t=[],visibleLeaves:n=[],onShowAllChange:r,onCancelLeave:i})=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`div`,{className:`card p-5 h-full`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between mb-4`,children:[(0,R.jsx)(`h3`,{className:`font-semibold text-lg`,children:`Upcoming Leaves`}),(0,R.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[t.length,` `,`Upcoming`]})]}),t.length===0?(0,R.jsx)(`div`,{className:`text-center py-8 text-sm text-muted-foreground`,children:`No upcoming leaves`}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`space-y-4`,children:n.map(e=>(0,R.jsxs)(`div`,{className:`
                                            flex
                                            items-center
                                            justify-between
                                            pb-3
                                            border-b
                                            border-border/40
                                        `,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h4`,{className:`font-medium text-sm`,children:e.leaveType}),(0,R.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[K(e.fromDate),e.toDate!==e.fromDate&&` - ${K(e.toDate)}`]}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground mt-1`,children:e.duration})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(`span`,{className:`
                                                    px-2
                                                    py-1
                                                    rounded-full
                                                    text-[10px]
                                                    ${W[e.status]}
                                                `,children:e.status}),[`Pending`,`Under Review`].includes(e.status)&&(0,R.jsx)(`button`,{onClick:()=>i(e.id),className:`
                                                        px-2
                                                        py-1
                                                        rounded-md
                                                        bg-red-500/10
                                                        text-red-400
                                                        text-[10px]
                                                        font-medium
                                                        hover:bg-red-500/20
                                                        transition
                                                    `,children:`Cancel`})]})]},e.id))}),t.length>3&&(0,R.jsx)(`button`,{onClick:()=>r(!0),className:`
                                    mt-4
                                    text-primary
                                    text-sm
                                    font-medium
                                    hover:underline
                                `,children:`View All`})]})]}),e&&(0,R.jsx)(`div`,{className:`
                        fixed
                        inset-0
                        bg-black/70
                        backdrop-blur-sm
                        flex
                        items-center
                        justify-center
                        z-50
                    `,children:(0,R.jsxs)(`div`,{className:`
                            bg-card
                            border
                            border-border
                            rounded-xl
                            w-full
                            max-w-2xl
                            p-6
                            max-h-[80vh]
                            overflow-y-auto
                            custom-scrollbar
                        `,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between mb-5`,children:[(0,R.jsx)(`h2`,{className:`text-xl font-semibold`,children:`All Upcoming Leaves`}),(0,R.jsx)(`button`,{onClick:()=>r(!1),className:`
                                    h-8
                                    w-8
                                    rounded-md
                                    hover:bg-muted
                                    flex
                                    items-center
                                    justify-center
                                `,children:(0,R.jsx)(h,{size:18})})]}),(0,R.jsx)(`div`,{className:`space-y-4`,children:t.map(e=>(0,R.jsxs)(`div`,{className:`
                                            p-4
                                            rounded-lg
                                            border
                                            border-border
                                            flex
                                            items-center
                                            justify-between
                                        `,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h4`,{className:`font-medium`,children:e.leaveType}),(0,R.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[K(e.fromDate),e.toDate!==e.fromDate&&` - ${K(e.toDate)}`]}),(0,R.jsx)(`p`,{className:`text-sm text-muted-foreground mt-1`,children:e.duration})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,R.jsx)(`span`,{className:`
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-xs
                                                    ${W[e.status]}
                                                `,children:e.status}),[`Pending`,`Under Review`].includes(e.status)&&(0,R.jsx)(`button`,{onClick:()=>i(e.id),className:`
                                                        px-3
                                                        py-1
                                                        rounded-md
                                                        bg-red-500/10
                                                        text-red-400
                                                        text-xs
                                                        font-medium
                                                        hover:bg-red-500/20
                                                        transition
                                                    `,children:`Cancel`})]})]},e.id))})]})})]}),de=({isOpen:e,onClose:t,policy:r,onSave:i,onDelete:a})=>{let[o,s]=(0,L.useState)({leaveTypeName:``,leaveTypeCode:``,annualQuota:0,accrualFrequency:`Monthly`,accrualMethod:`Pro-rata`,carryForwardAllowed:!1,maxCarryForwardDays:0,allowHalfDay:!0,requiresDocument:!1,isPaid:!0,description:``});return(0,L.useEffect)(()=>{s(r?{id:r.id||``,leaveTypeName:r.leaveTypeName||``,leaveTypeCode:r.leaveTypeCode||``,annualQuota:r.annualQuota||0,accrualFrequency:r.accrualFrequency||`Monthly`,accrualMethod:r.accrualMethod||`Pro-rata`,carryForwardAllowed:r.carryForwardAllowed||!1,maxCarryForwardDays:r.maxCarryForwardDays||0,allowHalfDay:!!r.allowHalfDay,requiresDocument:!!r.requiresDocument,isPaid:r.isPaid!==!1,description:r.description||``}:{leaveTypeName:``,leaveTypeCode:``,annualQuota:0,accrualFrequency:`Monthly`,accrualMethod:`Pro-rata`,carryForwardAllowed:!1,maxCarryForwardDays:0,allowHalfDay:!0,requiresDocument:!1,isPaid:!0,description:``})},[r,e]),e?(0,R.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4`,children:(0,R.jsxs)(`div`,{className:`bg-card border border-border/80 w-full max-w-xl rounded-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto overflow-x-hidden custom-scrollbar`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between pb-4 border-b border-border/60 mb-6`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,R.jsx)(`div`,{className:`h-10 w-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400`,children:(0,R.jsx)(n,{size:20})}),(0,R.jsx)(`h3`,{className:`text-lg font-bold text-foreground`,children:r?`Configure Leave Policy`:`Add New Leave Type`})]}),(0,R.jsx)(`button`,{type:`button`,onClick:t,className:`h-8 w-8 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer`,children:(0,R.jsx)(h,{size:18})})]}),(0,R.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault();try{await i(o),t()}catch{}},className:`space-y-4`,children:[(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-4`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`block text-xs font-bold text-muted-foreground uppercase mb-1`,children:`Leave Name`}),(0,R.jsx)(`input`,{type:`text`,value:o.leaveTypeName,onChange:e=>s({...o,leaveTypeName:e.target.value}),className:`w-full bg-background/60 border border-border/80 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-yellow-400`,required:!0})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`block text-xs font-bold text-muted-foreground uppercase mb-1`,children:`Code (e.g., CL, EL)`}),(0,R.jsx)(`input`,{type:`text`,value:o.leaveTypeCode,onChange:e=>s({...o,leaveTypeCode:e.target.value}),className:`w-full bg-background/60 border border-border/80 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-yellow-400`,required:!0})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-3 gap-4`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`block text-xs font-bold text-muted-foreground uppercase mb-1`,children:`Annual Quota`}),(0,R.jsx)(`input`,{type:`number`,value:o.annualQuota,onChange:e=>s({...o,annualQuota:Number(e.target.value)}),className:`w-full bg-background/60 border border-border/80 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-yellow-400`,required:!0})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`block text-xs font-bold text-muted-foreground uppercase mb-1`,children:`Accrual Freq`}),(0,R.jsx)(F,{value:o.accrualFrequency,onValueChange:e=>s({...o,accrualFrequency:e}),options:[`Monthly`,`Quarterly`,`Yearly`]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`block text-xs font-bold text-muted-foreground uppercase mb-1`,children:`Method`}),(0,R.jsx)(F,{value:o.accrualMethod,onValueChange:e=>s({...o,accrualMethod:e}),options:[`Pro-rata`,`Upfront`]})]})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border/50`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{className:`text-sm font-semibold text-foreground`,children:`Carry Forward Allowed`}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Allow unused leaves to pass to next year`})]}),(0,R.jsx)(`input`,{type:`checkbox`,checked:o.carryForwardAllowed,onChange:e=>s({...o,carryForwardAllowed:e.target.checked}),className:`h-4 w-4 accent-yellow-400 rounded cursor-pointer`})]}),o.carryForwardAllowed&&(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`block text-xs font-bold text-muted-foreground uppercase mb-1`,children:`Max Carry Forward Days`}),(0,R.jsx)(`input`,{type:`number`,value:o.maxCarryForwardDays,onChange:e=>s({...o,maxCarryForwardDays:Number(e.target.value)}),className:`w-full bg-background/60 border border-border/80 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-yellow-400`})]}),(0,R.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-3 gap-3`,children:[[`allowHalfDay`,`Allow Half Day`],[`requiresDocument`,`Require Document`],[`isPaid`,`Paid Leave`]].map(([e,t])=>(0,R.jsxs)(`label`,{className:`flex items-center gap-2 p-3 rounded-xl bg-muted/30 border border-border/50 text-sm cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:o[e],onChange:t=>s({...o,[e]:t.target.checked}),className:`h-4 w-4 accent-yellow-400`}),t]},e))}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{className:`block text-xs font-bold text-muted-foreground uppercase mb-1`,children:`Description`}),(0,R.jsx)(`textarea`,{value:o.description,onChange:e=>s({...o,description:e.target.value}),className:`w-full bg-background/60 border border-border/80 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-yellow-400 resize-none h-20`})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between pt-4 border-t border-border/60`,children:[r?(0,R.jsxs)(`button`,{type:`button`,onClick:()=>{a(r.id),t()},className:`px-4 py-2 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-2 cursor-pointer`,children:[(0,R.jsx)(m,{size:16}),` Delete`]}):(0,R.jsx)(`div`,{}),(0,R.jsxs)(`div`,{className:`flex gap-3`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:t,className:`px-4 py-2 rounded-xl text-sm font-semibold bg-muted/50 text-muted-foreground hover:text-foreground cursor-pointer`,children:`Cancel`}),(0,R.jsxs)(`button`,{type:`submit`,className:`px-5 py-2 rounded-xl text-sm font-bold bg-yellow-400 text-black hover:bg-yellow-500 transition-all flex items-center gap-2 cursor-pointer`,children:[(0,R.jsx)(f,{size:16}),` Save Policy`]})]})]})]})]})}):null},fe=e=>/^[0-9]{10}$/.test(e),pe=e=>e.replace(/\D/g,``),me=({leaveType:e,dayType:t,fromDate:n,toDate:r,reason:i,emergencyContact:a,document:o,requiresDocument:s})=>{let c={leaveType:!e,fromDate:!n,toDate:!r,reason:!i.trim(),emergencyContact:!fe(a)};return n&&r&&new Date(r)<new Date(n)&&(c.toDate=!0),t===`Half Day`&&n!==r&&(c.dayType=!0),s&&!o&&(c.document=!0),c},he=e=>Object.values(e).some(Boolean),ge=({employee:e,onSuccess:t,policies:n=[]})=>{let[r,i]=(0,L.useState)(null),[a,o]=(0,L.useState)(`Full Day`),[s,c]=(0,L.useState)(``),[l,u]=(0,L.useState)(``),[d,f]=(0,L.useState)(``),[p,m]=(0,L.useState)(``),[h,g]=(0,L.useState)(null),[_,v]=(0,L.useState)({}),[y,b]=(0,L.useState)(!1),[x,S]=(0,L.useState)(``),[C,w]=(0,L.useState)(!1),T=(0,L.useMemo)(()=>ce(),[]),E=n.map(e=>({value:e.leaveTypeCode,label:e.leaveTypeName,id:e.id,allowHalfDay:e.allowHalfDay,requiresDocument:e.requiresDocument})),D=!!r?.requiresDocument,k=!r?.allowHalfDay||!!(s&&l&&s!==l),A=!!(s&&l&&s!==l),j=e=>{v(t=>({...t,[e]:!1}))};return{leaveType:r,leaveTypeOptions:E,dayType:a,fromDate:s,toDate:l,reason:d,emergencyContact:p,document:h,errors:_,showValidationError:y,submitError:x,isSubmitting:C,today:T,requiresMedicalDocument:D,isHalfDayDisabled:k,showHalfDayUnavailable:A,setDayType:o,setReason:f,updateLeaveType:e=>{i(e),e?.requiresDocument||g(null),v(e=>({...e,leaveType:!1,document:!1}))},updateFromDate:e=>{c(e),l&&e!==l&&o(`Full Day`),j(`fromDate`)},updateToDate:e=>{u(e),s&&e!==s&&o(`Full Day`),j(`toDate`)},updateEmergencyContact:e=>{m(pe(e)),j(`emergencyContact`)},updateDocument:e=>{g(e),j(`document`)},clearError:j,submit:async()=>{if(E.length===0){S(`No active leave policy is available. Please contact HR or an administrator.`),b(!1);return}let n=me({leaveType:r,dayType:a,fromDate:s,toDate:l,reason:d,emergencyContact:p,document:h,requiresDocument:!!r?.requiresDocument});if(v(n),he(n)){b(!0);return}b(!1);try{w(!0),S(``),await O({leaveType:r,dayType:a,fromDate:s,toDate:l,reason:d,emergencyContact:p,document:h,employee:e}),alert(V.success),t()}catch(e){S(e?.response?.data?.message||e?.message||`Unable to submit the leave request.`)}finally{w(!1)}}}},J=Object.freeze({ADMIN:`ADMIN`,HR:`HR`,ASM:`ASM`,SALES_EXECUTIVE:`SALES_EXECUTIVE`}),Y=Object.freeze({id:`EMP001`,employeeId:`EMP001`,role:J.ADMIN,asmId:`ASM001`}),_e=e=>e?String(e).startsWith(`EMP`)?e:`EMP${String(e).padStart(3,`0`)}`:Y.employeeId,X=Object.freeze({[J.ADMIN]:{showApplyLeave:!1,showLeaveStats:!0,showTeamLeaves:!0,showLeaveBalance:!1,showLeaveHistory:!1,showUpcomingLeaves:!1,showLeaveAnalytics:!1,canReviewLeaves:!0,canManageLeavePolicies:!0,showTeamCalendar:!0},[J.HR]:{showApplyLeave:!0,showLeaveStats:!0,showTeamLeaves:!0,showLeaveBalance:!1,showLeaveHistory:!0,showUpcomingLeaves:!0,showLeaveAnalytics:!0,canReviewLeaves:!0,canManageLeavePolicies:!0,showTeamCalendar:!0},[J.ASM]:{showApplyLeave:!0,showLeaveStats:!0,showTeamLeaves:!0,showLeaveBalance:!1,showLeaveHistory:!0,showUpcomingLeaves:!0,showLeaveAnalytics:!0,canReviewLeaves:!0,canManageLeavePolicies:!1,showTeamCalendar:!0},[J.SALES_EXECUTIVE]:{showApplyLeave:!0,showLeaveStats:!1,showTeamLeaves:!1,showLeaveBalance:!0,showLeaveHistory:!0,showUpcomingLeaves:!0,showLeaveAnalytics:!0,canReviewLeaves:!1,canManageLeavePolicies:!1,showTeamCalendar:!0}}),Z=e=>X[e]??X[J.SALES_EXECUTIVE],ve=[{value:`CL`,label:`Casual Leave`},{value:`EL`,label:`Earned Leave`},{value:`SL`,label:`Sick Leave`},{value:`ML`,label:`Maternity Leave`},{value:`PL`,label:`Paternity Leave`},{value:`CO`,label:`Compensatory Off`},{value:`LOP`,label:`Loss of Pay`}],ye=[`All`,`Pending`,`Approved`,`Rejected`],be=[{label:`All Leaves`,value:`All`},...ve],xe=[{label:`All`,value:`All`},{label:`Full Day`,value:`Full Day`},{label:`First Half`,value:`First Half`},{label:`Second Half`,value:`Second Half`}],Q=[{label:`All Status`,value:`All Status`},{label:`Approved`,value:`Approved`},{label:`Pending`,value:`Pending`},{label:`Rejected`,value:`Rejected`}],Se=[{label:`All Records`,value:`All Records`},{label:`This Month`,value:`This Month`},{label:`Last 3 Months`,value:`Last 3 Months`},{label:`This Year`,value:`This Year`}],Ce=(e,t)=>e.filter(e=>(t.status===`All`||e.status===t.status)&&(t.leaveType===`All`||e.leaveType===t.leaveType)&&(t.dayType===`All`||e.dayType===t.dayType)),we=(e,t,n,r=new Date)=>e.filter(e=>{if(t!==`All Status`&&e.status!==t)return!1;let i=new Date(e.fromDate);if(n===`This Month`)return i.getMonth()===r.getMonth()&&i.getFullYear()===r.getFullYear();if(n===`Last 3 Months`){let e=new Date(r);return e.setMonth(r.getMonth()-3),i>=e}return n!==`This Year`||i.getFullYear()===r.getFullYear()}),$=(e,t,n)=>{let r=Math.max(1,Math.ceil(e.length/n)),i=(Math.min(Math.max(t,1),r)-1)*n;return{records:e.slice(i,i+n),startIndex:i,totalPages:r}},Te=e=>{let t=e.map(e=>({name:e.title,value:e.total-e.available}));return{chartData:t,totalDaysTaken:t.reduce((e,t)=>e+t.value,0)}},Ee=e=>e.map(e=>({...e,percentage:Math.round(e.available/e.total*100)})),De=(e,t=new Date)=>e.filter(e=>new Date(e.fromDate)>t).sort((e,t)=>new Date(e.fromDate)-new Date(t.fromDate)),Oe=()=>{let{user:e}=v(),t=e?.role??Y.role,n=_e(e?.employeeCode??e?.employeeId??e?.id),r=e?.asmId??Y.asmId,[i,a]=(0,L.useState)({managementCards:[],teamLeaves:[],summaryCards:[],leaveBalanceData:[],leaveHistory:[],leavePolicies:[],calendarData:{events:[],holidays:[]}}),[o,s]=(0,L.useState)(null),[c,l]=(0,L.useState)(1),[u,d]=(0,L.useState)(1),[f,p]=(0,L.useState)({status:`All`,leaveType:`All`,dayType:`All`}),[m,h]=(0,L.useState)(`All Status`),[g,_]=(0,L.useState)(`All Records`),[y,b]=(0,L.useState)(!1),x=(0,L.useMemo)(()=>Z(t),[t]),S=(0,L.useCallback)(async()=>{try{let e=await D({role:t,userId:n,asmId:r});a({managementCards:e.managementCards??[],teamLeaves:e.teamLeaves??[],summaryCards:e.summaryCards??[],leaveBalanceData:e.leaveBalanceData??[],leaveHistory:e.leaveHistory??[],leavePolicies:e.leavePolicies??[],calendarData:e.calendarData??{events:[],holidays:[]}}),s(null)}catch(e){s(e)}},[t,n,r]);(0,L.useEffect)(()=>{let e=window.setTimeout(()=>{S()},0);return()=>window.clearTimeout(e)},[S]);let C=(0,L.useMemo)(()=>Ce(i.teamLeaves,f),[i.teamLeaves,f]),w=(0,L.useMemo)(()=>$(C,c,6),[C,c]),T=(0,L.useMemo)(()=>we(i.leaveHistory,m,g),[i.leaveHistory,m,g]),E=(0,L.useMemo)(()=>$(T,u,5),[T,u]),O=(0,L.useMemo)(()=>Ee(i.leaveBalanceData),[i.leaveBalanceData]),k=(0,L.useMemo)(()=>Te(i.leaveBalanceData),[i.leaveBalanceData]),A=(0,L.useMemo)(()=>De(T),[T]),j=(0,L.useMemo)(()=>y?A:A.slice(0,3),[A,y]),P=(e,t)=>{p(n=>({...n,[e]:t})),l(1)},F=e=>{h(e),d(1)},I=e=>{_(e),d(1)},R=async(e,t)=>{try{await N(e,t),await S()}catch(e){return s(e),null}},z=async e=>{if(window.confirm(V.confirmCancel))try{await M(e),await S()}catch(e){return s(e),null}};return{error:o,refetch:S,permissions:x,user:{...e,role:t,employeeId:n,asmId:r},options:{managementStatusTabs:ye,managementLeaveTypeOptions:be,managementDayTypeOptions:xe,employeeStatusOptions:Q,employeePeriodOptions:Se},leaveStats:{managementCards:i.managementCards,summaryCards:i.summaryCards,leavePolicies:i.leavePolicies,leaveBalanceData:O,leaveAnalytics:k,calendarData:i.calendarData},teamLeaves:{filters:f,setFilter:P,filtered:C,pagination:w,currentPage:c,setCurrentPage:l,changeStatus:R,calendarEvents:i.calendarData.events,holidays:i.calendarData.holidays},selfLeaves:{status:m,period:g,updateStatus:F,updatePeriod:I,filtered:T,pagination:E,currentPage:u,setCurrentPage:d,upcomingLeaves:A,visibleUpcomingLeaves:j,showAllUpcomingLeaves:y,setShowAllUpcomingLeaves:b,cancelLeave:z}}};function ke({userRole:e,events:t=[],holidays:n=[]}){let r=Z(e),[i,a]=(0,L.useState)(new Date);if(!r.showTeamCalendar)return null;let o=i.getFullYear(),s=i.getMonth(),c=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],l=()=>a(new Date(o,s-1,1)),u=()=>a(new Date(o,s+1,1)),d=`${o}-${String(s+1).padStart(2,`0`)}`,f=t.filter(e=>e.startDate?.startsWith(d)||e.endDate?.startsWith(d)),p=n.filter(e=>e.date?.startsWith(d)),m=e!==J.SALES_EXECUTIVE;return(0,R.jsxs)(`div`,{className:`bg-[#18181b] border border-gray-800/80 rounded-2xl p-6 text-white shadow-xl mt-6`,children:[(0,R.jsxs)(`div`,{className:`flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-gray-800/60`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`h3`,{className:`text-lg font-bold text-white flex items-center gap-2`,children:[(0,R.jsx)(`span`,{className:`w-2.5 h-2.5 rounded-full bg-primary`}),m?`Team Availability & Timeline`:`Company Holidays`]}),(0,R.jsx)(`p`,{className:`text-gray-400 text-xs mt-0.5`,children:m?`Overview of upcoming team leaves and holidays for ${c[s]} ${o}.`:`Upcoming company holidays for ${c[s]} ${o}.`})]}),(0,R.jsxs)(`div`,{className:`flex items-center bg-[#121212] border border-gray-800 rounded-xl p-1`,children:[(0,R.jsx)(`button`,{onClick:l,className:`px-3 py-1.5 text-xs bg-gray-800/50 hover:bg-primary hover:text-black rounded-lg transition`,children:`← Prev`}),(0,R.jsxs)(`span`,{className:`px-4 text-xs font-bold text-primary min-w-[120px] text-center`,children:[c[s],` `,o]}),(0,R.jsx)(`button`,{onClick:u,className:`px-3 py-1.5 text-xs bg-gray-800/50 hover:text-primary hover:text-black rounded-lg transition`,children:`Next →`})]})]}),(0,R.jsxs)(`div`,{className:`grid gap-6 ${m?`grid-cols-1 lg:grid-cols-2`:`grid-cols-1`}`,children:[(0,R.jsxs)(`div`,{className:`bg-[#121212] border border-gray-800 rounded-xl p-4 flex flex-col h-[280px]`,children:[(0,R.jsxs)(`div`,{className:`flex justify-between items-center mb-3 pb-2 border-b border-gray-800`,children:[(0,R.jsx)(`span`,{className:`text-xs font-semibold text-gray-300`,children:`Company Holidays`}),(0,R.jsxs)(`span`,{className:`text-[10px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-full`,children:[p.length,` total`]})]}),(0,R.jsx)(`div`,{className:`space-y-2 overflow-y-auto custom-scrollbar flex-1`,children:p.length===0?(0,R.jsx)(`div`,{className:`flex items-center justify-center h-full text-xs italic text-gray-500`,children:`No holidays scheduled.`}):p.map(e=>(0,R.jsx)(`div`,{className:`bg-[#18181b] border border-gray-800 rounded-xl p-3 flex justify-between items-center`,children:(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`text-xs font-semibold`,children:e.title}),(0,R.jsx)(`p`,{className:`text-[10px] text-gray-500 mt-1`,children:e.date})]})},e.id))})]}),m&&(0,R.jsxs)(`div`,{className:`bg-[#121212] border border-gray-800 rounded-xl p-4 flex flex-col h-[280px]`,children:[(0,R.jsxs)(`div`,{className:`flex justify-between items-center mb-3 pb-2 border-b border-gray-800`,children:[(0,R.jsx)(`span`,{className:`text-xs font-semibold text-gray-300`,children:`Team Leaves & Time-offs`}),(0,R.jsxs)(`span`,{className:`text-[10px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded-full`,children:[f.length,` total`]})]}),(0,R.jsx)(`div`,{className:`space-y-2 overflow-y-auto custom-scrollbar flex-1`,children:f.length===0?(0,R.jsx)(`div`,{className:`flex items-center justify-center h-full text-xs italic text-gray-500`,children:`No team leaves recorded.`}):f.map(e=>(0,R.jsxs)(`div`,{className:`bg-[#18181b] border border-gray-800 rounded-xl p-3 flex justify-between items-center`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(`p`,{className:`text-xs font-semibold`,children:e.employeeName}),(0,R.jsx)(`span`,{className:`text-[9px] px-2 py-0.5 rounded-full ${e.status===`Approved`?`bg-green-500/10 text-green-400 border border-green-500/20`:`bg-yellow-500/10 text-yellow-400 border border-yellow-500/20`}`,children:e.status})]}),(0,R.jsx)(`p`,{className:`text-[10px] text-gray-400 mt-1`,children:e.leaveType}),(0,R.jsxs)(`p`,{className:`text-[10px] text-gray-500`,children:[e.startDate,` →`,` `,e.endDate]})]}),(0,R.jsx)(`div`,{className:`w-8 h-8 rounded-full bg-yellow-500/10 text-yellow-400 flex items-center justify-center font-bold text-xs`,children:e.employeeName?.charAt(0)})]},e.id))})]})]})]})}var Ae=()=>{let[e,t]=(0,L.useState)(!1),[r,i]=(0,L.useState)(null),[a,s]=(0,L.useState)([]),[l,u]=(0,L.useState)(!1),[d,f]=(0,L.useState)(null),{permissions:h,user:g,options:v,leaveStats:y,teamLeaves:b,selfLeaves:x,refetch:S,error:C}=Oe(),D=ge({employee:g,policies:y.leavePolicies,onSuccess:()=>{t(!1),S()}});(0,L.useEffect)(()=>{h.canManageLeavePolicies&&O()},[h.canManageLeavePolicies]);let O=async()=>{try{let e=await w();s(e)}catch(e){alert(e?.response?.data?.message||e?.message||`Unable to load leave policies.`)}},M=async e=>{try{d?await E(e):await k(e),await O()}catch(e){throw alert(e?.response?.data?.message||e?.message||`Unable to save leave policy.`),e}},N=async e=>{if(window.confirm(`Are you sure you want to delete this leave policy?`))try{await j(e),O(),u(!1),f(null)}catch(e){alert(e?.response?.data?.message||e?.message||`Unable to deactivate leave policy.`)}},P=async e=>{try{let t=await A(e.id);i({...e,documents:t,document:t[0]?.name||`Not Attached`})}catch(e){alert(e?.response?.data?.message||e?.message||`Unable to load leave details.`)}},F=b.pagination.records,B=x.pagination.records;return(0,R.jsxs)(`div`,{className:`p-6 md:p-8 space-y-6`,children:[C&&(0,R.jsx)(`div`,{role:`alert`,className:`rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300`,children:C?.response?.data?.message||C?.message||`Leave action could not be completed.`}),(0,R.jsxs)(`div`,{className:`mb-10 flex items-start justify-between`,children:[(0,R.jsx)(`div`,{children:(0,R.jsxs)(`p`,{className:`mt-2 text-lg text-foreground-muted`,children:[`Manage`,` `,(0,R.jsx)(`span`,{className:`text-[var(--color-primary)] font-medium`,children:`leave policies`}),`, balances and employee requests.`]})}),(0,R.jsxs)(`div`,{className:`flex items-center gap-3`,children:[h.canManageLeavePolicies&&(0,R.jsxs)(`button`,{onClick:()=>{f(null),u(!0)},className:`px-4 py-2 rounded-xl text-sm font-bold bg-primary text-black hover:bg-primary-hover transition-all flex items-center gap-2 cursor-pointer shadow-lg`,children:[(0,R.jsx)(c,{size:16}),` Add Leave Policy`]}),h.showApplyLeave&&(0,R.jsx)(z,{onClick:()=>t(!0)})]})]}),h.showLeaveStats&&h.showTeamLeaves&&(0,R.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10`,children:y.managementCards.map(e=>(0,R.jsx)(q,{...e},e.title))}),h.showLeaveBalance&&(0,R.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5`,children:y.summaryCards.map(e=>(0,R.jsx)(q,{icon:e.icon,title:e.title,value:e.value,description:e.description},e.title))}),h.canManageLeavePolicies&&(0,R.jsxs)(`div`,{className:`card p-6 mb-10`,children:[(0,R.jsx)(`div`,{className:`flex items-center justify-between mb-5`,children:(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`h2`,{className:`text-xl font-semibold flex items-center gap-2`,children:[(0,R.jsx)(n,{size:20,className:`text-yellow-400`}),` Leave Policies Configuration`]}),(0,R.jsx)(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:`Manage quotas, accrual rules, and carry-forward options for organization leave types.`})]})}),(0,R.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4`,children:a.map(e=>(0,R.jsxs)(`div`,{className:`bg-background/40 border border-border/80 rounded-2xl p-4 flex flex-col justify-between`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between mb-2`,children:[(0,R.jsx)(`span`,{className:`text-xs font-bold px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-400 border border-yellow-500/20`,children:e.leaveTypeCode}),(0,R.jsxs)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:[`Quota: `,(0,R.jsxs)(`strong`,{className:`text-foreground`,children:[e.annualQuota,` Days`]})]})]}),(0,R.jsx)(`h4`,{className:`font-bold text-foreground mb-1`,children:e.leaveTypeName}),(0,R.jsx)(`p`,{className:`text-xs text-muted-foreground line-clamp-2 mb-4`,children:e.description})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between pt-3 border-t border-border/60 text-xs`,children:[(0,R.jsxs)(`span`,{className:`text-muted-foreground`,children:[`Accrual: `,(0,R.jsx)(`span`,{className:`text-foreground font-medium`,children:e.accrualFrequency})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsxs)(`button`,{onClick:()=>{f(e),u(!0)},className:`h-7 px-2 rounded-lg bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 font-semibold flex items-center gap-1 transition-all cursor-pointer`,children:[(0,R.jsx)(o,{size:12}),` Configure`]}),(0,R.jsx)(`button`,{onClick:()=>N(e.id),className:`h-7 w-7 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all cursor-pointer`,title:`Delete Policy`,children:(0,R.jsx)(m,{size:12})})]})]})]},e.id||e.leaveTypeCode))})]}),h.showLeaveBalance&&(0,R.jsxs)(`div`,{className:`grid grid-cols-1 xl:grid-cols-12 gap-6`,children:[(0,R.jsxs)(`div`,{className:`xl:col-span-8 card p-6`,children:[(0,R.jsxs)(`div`,{className:`mb-5`,children:[(0,R.jsx)(`h2`,{className:`text-xl font-semibold`,children:`Leave Balance`}),(0,R.jsx)(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:`Track your available leave balance across all leave types.`})]}),(0,R.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4`,children:y.leaveBalanceData.map(e=>(0,R.jsx)(oe,{leave:e},e.title))})]}),h.showApplyLeave&&(0,R.jsx)(`div`,{className:`xl:col-span-4`,children:(0,R.jsx)(te,{setShowApplyLeaveModal:t})})]}),h.showTeamLeaves&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`div`,{className:`mb-6`,children:[(0,R.jsx)(`h2`,{className:`heading-primary text-2xl mb-2 text-primary`,children:`Leave Applications`}),(0,R.jsx)(`p`,{className:`text-body text-sm text-muted-foreground`,children:`Review and manage employee leave requests.`})]}),(0,R.jsx)(G,{activeStatus:b.filters.status,onStatusChange:e=>b.setFilter(`status`,e),selectedLeaveType:b.filters.leaveType,onLeaveTypeChange:e=>b.setFilter(`leaveType`,e),selectedDayType:b.filters.dayType,onDayTypeChange:e=>b.setFilter(`dayType`,e),statusTabs:v.managementStatusTabs,leaveTypeOptions:v.managementLeaveTypeOptions,dayTypeOptions:v.managementDayTypeOptions}),(0,R.jsx)(`div`,{className:`h-px bg-border my-6`}),(0,R.jsx)(`div`,{className:`flex flex-col gap-4`,children:F.length?F.map(e=>(0,R.jsx)(ae,{...e,onStatusChange:b.changeStatus},e.id)):(0,R.jsx)(`div`,{className:`card p-8 text-center`,children:(0,R.jsx)(`p`,{className:`text-muted-foreground`,children:`No leave applications found.`})})}),(0,R.jsx)(`div`,{className:`mt-8`,children:(0,R.jsx)(I,{currentPage:b.currentPage,totalPages:b.pagination.totalPages,totalEntries:b.filtered.length,startEntry:b.filtered.length?b.pagination.startIndex+1:0,endEntry:Math.min(b.pagination.startIndex+6,b.filtered.length),onPageChange:b.setCurrentPage})})]}),h.showTeamCalendar&&(0,R.jsx)(ke,{userRole:g.role,events:y.calendarData?.events||[],holidays:y.calendarData?.holidays||[]}),h.showLeaveHistory&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`div`,{className:`my-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{className:`text-xl font-bold text-yellow-500 tracking-tight`,children:`My Leave History`}),(0,R.jsx)(`p`,{className:`text-sm text-gray-400`,children:`Track and manage your past and current leave applications`})]}),(0,R.jsx)(`div`,{children:(0,R.jsx)(H,{selectedStatus:x.status,onStatusChange:x.updateStatus,periodFilter:x.period,onPeriodChange:x.updatePeriod,statusOptions:v.employeeStatusOptions,periodOptions:v.employeePeriodOptions})})]}),(0,R.jsx)(le,{leaveHistory:B,currentPage:x.currentPage,totalPages:x.pagination.totalPages,totalEntries:x.filtered.length,startEntry:x.filtered.length?x.pagination.startIndex+1:0,endEntry:Math.min(x.pagination.startIndex+5,x.filtered.length),onPageChange:x.setCurrentPage,onViewLeave:P})]}),(h.showUpcomingLeaves||h.showLeaveAnalytics)&&(0,R.jsxs)(`div`,{className:`grid grid-cols-1 xl:grid-cols-2 gap-6`,children:[h.showUpcomingLeaves&&(0,R.jsx)(ue,{showAll:x.showAllUpcomingLeaves,upcomingLeaves:x.upcomingLeaves,visibleLeaves:x.visibleUpcomingLeaves,onShowAllChange:x.setShowAllUpcomingLeaves,onCancelLeave:x.cancelLeave}),h.showLeaveAnalytics&&(0,R.jsx)(ne,{...y.leaveAnalytics})]}),h.showLeaveHistory&&(0,R.jsxs)(`div`,{className:`card px-5 py-4 flex items-center justify-between gap-4`,children:[(0,R.jsxs)(`div`,{className:`flex gap-3`,children:[(0,R.jsx)(`div`,{className:`h-8 w-8 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 shrink-0`,children:(0,R.jsx)(p,{size:18})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h4`,{className:`text-sm font-semibold mb-1`,children:`Important Note`}),(0,R.jsxs)(`ul`,{className:`text-xs text-muted-foreground space-y-1`,children:[(0,R.jsx)(`li`,{children:`• Please apply for leave in advance for smooth approval.`}),(0,R.jsx)(`li`,{children:`• For emergency leaves, inform your manager as early as possible.`})]})]})]}),(0,R.jsx)(`div`,{className:`text-yellow-500 hidden md:block`,children:(0,R.jsx)(_,{size:32})})]}),e&&(0,R.jsx)(ee,{employee:g,onClose:()=>t(!1),form:D}),r&&(0,R.jsx)(se,{leave:r,onOpenDocument:T,onClose:()=>i(null),onCancelLeave:e=>{x.cancelLeave(e),i(null)}}),(0,R.jsx)(de,{isOpen:l,onClose:()=>{u(!1),f(null)},policy:d,onSave:M,onDelete:N})]})};export{Ae as default};