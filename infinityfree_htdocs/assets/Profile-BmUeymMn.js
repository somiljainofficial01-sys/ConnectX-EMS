import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{Cn as t,Ct as n,D as r,Dt as i,Et as a,Sn as o,Ut as s,et as c,fn as l,ht as u,kt as d,n as f,on as p,ot as m,zt as h}from"./lucide-react-CfEtS1Lj.js";import{a as g,c as _,o as v,s as y,u as b}from"./index-DkcWswlb.js";import{t as x}from"./InlineLoader-CmDsQm3z.js";import{t as S}from"./client-DNsd-MAC.js";var C=e(t(),1),w={[y.ADMIN]:{showBank:!0,showEmergency:!0,showDocuments:!0,canChangePassword:!0},[y.HR]:{showBank:!0,showEmergency:!0,showDocuments:!0,canChangePassword:!0},[y.ASM]:{showBank:!0,showEmergency:!0,showDocuments:!0,canChangePassword:!0},[y.SALES_EXECUTIVE]:{showBank:!0,showEmergency:!0,showDocuments:!0,canChangePassword:!0}},T=async e=>{let t=_.getCurrentUser()||{},n=t.name||`Employee`,r=t.email||`Not provided`;return{profile:{personal:[{label:`Date of Birth`,value:`Not provided`},{label:`Gender`,value:`Not provided`},{label:`Phone`,value:t.phone||`Not provided`}],employment:[{label:`Employee Code`,value:t.employeeCode||t.employee_code||`Not assigned`},{label:`Department`,value:t.department||`Not assigned`},{label:`Reporting To`,value:t.reportingManager||`Not assigned`},{label:`Joining Date`,value:t.joiningDate||`Not provided`},{label:`Employment Type`,value:t.employmentType||`Not assigned`},{label:`Work Location`,value:t.workLocation||`Not assigned`}],contact:[{label:`Email`,value:r},{label:`Address`,value:`Not provided`},{label:`City`,value:`Not provided`},{label:`State`,value:`Not provided`},{label:`PIN Code`,value:`Not provided`},{label:`Work Location`,value:t.workLocation||`Not assigned`}],emergency:[],bank:[{label:`Bank Name`,value:`Not provided`},{label:`Account Number`,value:`Not provided`},{label:`IFSC Code`,value:`Not provided`},{label:`PAN Number`,value:`Not provided`}],documents:[{id:`profile-document`,name:`${n.replace(/\s+/g,`-`).toLowerCase()}-profile.txt`,type:`Profile document`,status:`Demo`}]},permissions:w[e]||{}}},E=async({currentPassword:e,newPassword:t})=>{let{data:n}=await S.post(`/profile/change-password`,{current_password:e,new_password:t});return n},D=async(e,t=!1)=>{let n=URL.createObjectURL(new Blob([`Demo profile document: ${e}`],{type:`text/plain`})),r=document.createElement(`a`);r.href=n,r.target=t?`_self`:`_blank`,t&&(r.download=`profile-document.txt`),document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)},O=()=>{let{user:e}=g(),[t,n]=(0,C.useState)({profile:null,permissions:{}}),[r,i]=(0,C.useState)(!0),[a,o]=(0,C.useState)(null);return(0,C.useEffect)(()=>{let t=!0;return Promise.resolve().then(()=>T(e?.role)).then(e=>{t&&(n(e),o(null))}).catch(e=>{t&&o(e.response?.data?.message||`Unable to load profile.`)}).finally(()=>{t&&i(!1)}),()=>{t=!1}},[e?.role]),{user:e,...t,loading:r,error:a}},k=o(),A={Admin:`bg-red-500/10 text-red-500 border-red-500/20`,HR:`bg-blue-500/10 text-blue-500 border-blue-500/20`,ASM:`bg-emerald-500/10 text-emerald-500 border-emerald-500/20`,"Sales Executive":`bg-purple-500/10 text-purple-500 border-purple-500/20`},j=({user:e,profile:t,onChangePassword:n,canChangePassword:i})=>(0,k.jsx)(`section`,{className:`dashboard-card p-8`,children:(0,k.jsxs)(`div`,{className:`flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,k.jsx)(`div`,{className:`
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-primary
              text-3xl
              font-bold
              text-black
              shadow-[var(--shadow-primary)]
            `,children:e.name.split(` `).map(e=>e[0]).join(``).substring(0,2).toUpperCase()}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h1`,{className:`text-3xl font-bold text-foreground`,children:e.name}),(0,k.jsx)(`p`,{className:`mt-1 text-foreground-muted`,children:e.designation}),(0,k.jsxs)(`div`,{className:`mt-4 flex flex-wrap items-center gap-3`,children:[(0,k.jsxs)(`span`,{className:`
                  rounded-full
                  border
                  px-3
                  py-1
                  text-xs
                  font-semibold
                  ${A[e.role]}
                `,children:[(0,k.jsx)(r,{size:14,className:`mr-1 inline`}),e.role]}),(0,k.jsxs)(`span`,{className:`
                  rounded-full
                  border
                  border-border
                  px-3
                  py-1
                  text-xs
                  text-foreground-muted
                `,children:[(0,k.jsx)(l,{size:14,className:`mr-1 inline`}),t.employment[0].value]}),(0,k.jsxs)(`span`,{className:`
                  rounded-full
                  bg-success/10
                  px-3
                  py-1
                  text-xs
                  font-semibold
                  text-success
                `,children:[`● `,e.status]})]})]})]}),(0,k.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-3 text-sm text-foreground-muted`,children:[(0,k.jsx)(c,{size:18}),e.email]}),(0,k.jsxs)(`div`,{className:`flex items-center gap-3 text-sm text-foreground-muted`,children:[(0,k.jsx)(p,{size:18}),t.employment[1].value]}),i&&(0,k.jsxs)(`button`,{onClick:n,className:`
            mt-2
            inline-flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-primary
            px-5
            py-3
            font-semibold
            text-black
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:shadow-[var(--shadow-primary)]
        `,children:[(0,k.jsx)(u,{size:18}),`Change Password`]})]})]})}),M=({title:e,data:t=[]})=>(0,k.jsxs)(`div`,{className:`dashboard-card h-full p-6`,children:[(0,k.jsx)(`div`,{className:`mb-6`,children:(0,k.jsx)(`h2`,{className:`text-xl font-bold text-foreground`,children:e})}),(0,k.jsx)(`div`,{className:`space-y-5`,children:t.map(e=>(0,k.jsxs)(`div`,{className:`
              flex
              items-start
              justify-between
              gap-6
              border-b
              border-border/50
              pb-3
              last:border-none
              last:pb-0
            `,children:[(0,k.jsx)(`span`,{className:`
                text-sm
                font-medium
                text-foreground-muted
              `,children:e.label}),(0,k.jsx)(`span`,{className:`
                text-right
                text-sm
                font-semibold
                text-foreground
              `,children:e.value})]},e.label))})]}),N=[{label:`Minimum 8 characters`,validate:e=>e.length>=8},{label:`One uppercase letter`,validate:e=>/[A-Z]/.test(e)},{label:`One lowercase letter`,validate:e=>/[a-z]/.test(e)},{label:`One number`,validate:e=>/\d/.test(e)},{label:`One special character`,validate:e=>/[!@#$%^&*(),.?":{}|<>]/.test(e)}],P=({open:e,onClose:t})=>{let n=b(),[r,o]=(0,C.useState)(``),[c,l]=(0,C.useState)({current:``,password:``,confirm:``}),[d,p]=(0,C.useState)({current:!1,password:!1,confirm:!1}),[g,_]=(0,C.useState)(!1),y=(e,t)=>{r&&o(``),l(n=>({...n,[e]:t}))},x=e=>{p(t=>({...t,[e]:!t[e]}))},S=N.map(e=>({...e,passed:e.validate(c.password)})),w=S.filter(e=>e.passed).length,T=(0,C.useMemo)(()=>c.password?w<=2?{label:`Weak`,width:`35%`,color:`bg-danger`}:w<=4?{label:`Medium`,width:`70%`,color:`bg-warning`}:{label:`Strong`,width:`100%`,color:`bg-success`}:{label:``,width:`0%`,color:`bg-border`},[c.password,w]),D=c.confirm.length>0&&c.password===c.confirm,O=c.current&&c.password&&D&&w===N.length;return(0,C.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return document.addEventListener(`keydown`,n),()=>document.removeEventListener(`keydown`,n)},[e,t]),(0,C.useEffect)(()=>{if(!e){let e=window.setTimeout(()=>{l({current:``,password:``,confirm:``}),p({current:!1,password:!1,confirm:!1}),_(!1)},0);return()=>window.clearTimeout(e)}},[e]),e?(0,k.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200`,children:(0,k.jsxs)(`div`,{onClick:e=>e.stopPropagation(),className:`w-full max-w-lg bg-card border border-border rounded-3xl shadow-2xl flex flex-col max-h-[95vh] overflow-hidden animate-in zoom-in-95 duration-200`,children:[(0,k.jsxs)(`div`,{className:`p-5 border-b border-border flex items-center justify-between shrink-0`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,k.jsx)(`div`,{className:`p-2 rounded-xl bg-primary/10 text-primary`,children:(0,k.jsx)(m,{size:20})}),(0,k.jsx)(`div`,{children:(0,k.jsx)(`h2`,{className:`text-lg font-bold`,children:`Change Password`})})]}),(0,k.jsx)(`button`,{onClick:t,className:`p-1.5 hover:bg-white/5 rounded-lg text-foreground-muted transition-colors`,children:(0,k.jsx)(f,{size:18})})]}),(0,k.jsxs)(`div`,{className:`password-scroll p-5 overflow-y-auto space-y-5`,children:[(0,k.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,k.jsx)(`label`,{className:`text-xs font-semibold text-foreground-muted uppercase tracking-wider`,children:`Current Password`}),(0,k.jsxs)(`div`,{className:`relative`,children:[(0,k.jsx)(`input`,{type:d.current?`text`:`password`,value:c.current,onChange:e=>y(`current`,e.target.value),placeholder:`Enter current password`,className:`w-full bg-background-secondary border border-border rounded-xl p-3 text-sm outline-none focus:border-primary transition-all`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>x(`current`),className:`absolute right-3 top-3 text-foreground-muted hover:text-primary`,children:d.current?(0,k.jsx)(i,{size:16}):(0,k.jsx)(a,{size:16})})]}),r&&(0,k.jsx)(`p`,{className:`text-xs text-danger`,children:r})]}),(0,k.jsx)(`div`,{className:`flex justify-end mt-2`,children:(0,k.jsx)(`button`,{type:`button`,onClick:()=>{t(),n(v.FORGOT_PASSWORD)},className:`text-xs text-primary hover:underline`,children:`Forgot Password?`})}),(0,k.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,k.jsx)(`label`,{className:`text-xs font-semibold text-foreground-muted uppercase tracking-wider`,children:`New Password`}),(0,k.jsxs)(`div`,{className:`relative`,children:[(0,k.jsx)(`input`,{type:d.password?`text`:`password`,value:c.password,onChange:e=>y(`password`,e.target.value),placeholder:`Enter new password`,className:`w-full bg-background-secondary border border-border rounded-xl p-3 pr-12 text-sm outline-none focus:border-primary transition-all`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>x(`password`),className:`absolute right-3 top-3 text-foreground-muted hover:text-primary`,children:d.password?(0,k.jsx)(i,{size:16}):(0,k.jsx)(a,{size:16})})]}),(0,k.jsx)(`div`,{className:`h-1.5 w-full bg-border rounded-full mt-2 overflow-hidden`,children:(0,k.jsx)(`div`,{className:`h-full transition-all duration-500 ${T.color}`,style:{width:T.width}})})]}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 bg-background-secondary/50 rounded-xl border border-border`,children:S.map(e=>(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-[11px]`,children:[e.passed?(0,k.jsx)(s,{size:13,className:`text-success`}):(0,k.jsx)(h,{size:13,className:`text-foreground-muted`}),(0,k.jsx)(`span`,{className:e.passed?`text-success`:`text-foreground-muted`,children:e.label})]},e.label))}),(0,k.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,k.jsx)(`label`,{className:`text-xs font-semibold text-foreground-muted uppercase tracking-wider`,children:`Confirm Password`}),(0,k.jsxs)(`div`,{className:`relative`,children:[(0,k.jsx)(`input`,{type:d.confirm?`text`:`password`,value:c.confirm,onChange:e=>y(`confirm`,e.target.value),placeholder:`Confirm new password`,className:`w-full bg-background-secondary border border-border rounded-xl p-3 pr-12 text-sm outline-none focus:border-primary transition-all`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>x(`confirm`),className:`absolute right-3 top-3 text-foreground-muted hover:text-primary`,children:d.confirm?(0,k.jsx)(i,{size:16}):(0,k.jsx)(a,{size:16})})]})]})]}),(0,k.jsxs)(`div`,{className:`p-4 border-t border-border flex items-center justify-end gap-3 bg-card shrink-0`,children:[(0,k.jsx)(`button`,{onClick:t,className:`px-4 py-2 text-sm font-medium hover:bg-white/5 rounded-xl transition`,children:`Cancel`}),(0,k.jsx)(`button`,{disabled:!O||g,onClick:async()=>{o(``),_(!0);try{await E({currentPassword:c.current,newPassword:c.password}),t()}catch(e){o(e.response?.data?.message||`Unable to update password.`)}finally{_(!1)}},className:`
btn-primary
flex
items-center
justify-center
gap-2
px-6
py-3
font-semibold
shadow-[var(--shadow-primary)]
hover:scale-[1.02]
active:scale-95
disabled:opacity-50
disabled:pointer-events-none
`,children:g?`Updating...`:(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(u,{size:16}),` Update Password`]})})]})]})}):null},F=()=>{let[e,t]=(0,C.useState)(!1),{user:r,profile:i,permissions:o,loading:s,error:c}=O();return c?(0,k.jsx)(`section`,{className:`p-8 text-danger`,children:c}):s||!i?(0,k.jsx)(`section`,{className:`p-8`,children:(0,k.jsx)(x,{message:`Loading profile...`})}):(0,k.jsxs)(`section`,{className:`space-y-8`,children:[(0,k.jsx)(j,{user:r,profile:i,canChangePassword:o.canChangePassword,onChangePassword:()=>t(!0)}),(0,k.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 xl:grid-cols-2`,children:[(0,k.jsx)(M,{title:`Personal Information`,data:i.personal}),(0,k.jsx)(M,{title:`Employment Information`,data:i.employment}),(0,k.jsx)(M,{title:`Contact Information`,data:i.contact}),(0,k.jsx)(M,{title:`Emergency Contact`,data:i.emergency})]}),o.showBank&&(0,k.jsx)(M,{title:`Bank Details`,data:i.bank}),o.showDocuments&&(0,k.jsxs)(`div`,{className:`dashboard-card p-8`,children:[(0,k.jsx)(`h2`,{className:`text-xl font-bold text-foreground`,children:`Documents`}),(0,k.jsx)(`div`,{className:`mt-6 overflow-hidden rounded-2xl border border-border`,children:(i.documents||[]).length===0?(0,k.jsx)(`p`,{className:`px-6 py-10 text-center text-sm text-foreground-muted`,children:`No documents are available.`}):(i.documents||[]).map(e=>(0,k.jsxs)(`div`,{className:`flex items-center justify-between border-b border-border px-5 py-4 last:border-b-0`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,k.jsx)(n,{size:18,className:`text-primary`}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`font-medium`,children:e.name}),(0,k.jsxs)(`p`,{className:`text-xs text-foreground-muted`,children:[e.type,` · `,e.status]})]})]}),(0,k.jsxs)(`div`,{className:`flex gap-2`,children:[(0,k.jsx)(`button`,{type:`button`,"aria-label":`View document`,onClick:()=>void D(e.id),className:`rounded-lg p-2 hover:bg-primary/10 hover:text-primary`,children:(0,k.jsx)(a,{size:18})}),(0,k.jsx)(`button`,{type:`button`,"aria-label":`Download document`,onClick:()=>void D(e.id,!0),className:`rounded-lg p-2 hover:bg-primary/10 hover:text-primary`,children:(0,k.jsx)(d,{size:18})})]})]},e.id))})]}),(0,k.jsx)(P,{open:e,onClose:()=>t(!1)})]})};export{F as default};