import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
export const metadata={title:'Nexaline | Commercial Security, Network & Low-Voltage Installation',description:'Premium security camera, network, access control, structured cabling, automation, and low-voltage installation across Alberta and British Columbia.'};
export default function RootLayout({children}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}
