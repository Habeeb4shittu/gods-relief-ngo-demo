import type { Metadata } from 'next';
import './globals.css';
import './refinements.css';
export const metadata: Metadata = {
 title:'Gods Relief Foundation | Opportunity, built together',
 description:'A demonstration website for Gods Relief Foundation centred on education, livelihoods and community-led opportunity. Explore programmes, volunteer or make a demo pledge.',
 robots:{index:false,follow:false},
 icons:{icon:'/favicon.svg'},
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en-NG"><body>{children}</body></html>}
