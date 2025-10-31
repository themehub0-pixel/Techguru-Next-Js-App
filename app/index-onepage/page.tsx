
import Layout from "@/components/layout/Layout";
import About from "@/components/sections/home2/About";
import Banner from "@/components/sections/home2/Banner";
import Chooseus from "@/components/sections/home2/Chooseus";
import Clients from "@/components/sections/home2/Clients";
import ContactInfo from "@/components/sections/home2/Contactinfo";
import Feature from "@/components/sections/home2/Feature";
import Industries from "@/components/sections/home2/Industries";
import News from "@/components/sections/home2/News";
import Pricing from "@/components/sections/home2/Pricing";
import Project from "@/components/sections/home2/Project";
import Service from "@/components/sections/home2/Service";
import Testimonial from "@/components/sections/home2/Testimonial";


export default function Home_OnePage() {

    return (
        <Layout headerStyle={4} footerStyle={2}>
            <Banner/>
            <Feature/>
            <About/> 
            <Service/>
            <Project/>
            <Industries/>
            <Chooseus/>
            <Pricing/>
            <Testimonial/>
            <News/>
            <Clients/>
            <ContactInfo/>
        </Layout>
    )
}
