import Header from '../components/Header'
import Features from '../components/Features'
import HeroWrapper from '../components/HeroWrapper' 
import ScrollLine from "../components/ScrollLine"; 

export default function Page() {
  return (
    <>
      <main className="relative bg-black min-h-screen w-full overflow-x-hidden">
        {/* خط نشانگر اسکرول که در تمام صفحه ثابت است */}
        <ScrollLine />
        
        <Header />
        <HeroWrapper /> 
        <Features />
      </main> {/* 👈 اینجا تگ اصلی به درستی بسته شد */}
    </>
  )
}