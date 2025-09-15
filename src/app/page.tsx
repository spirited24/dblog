
import BlogList from "@/components/BlogList";
import { blog_data } from "@/assets/assets";
import Header from "@/components/Header";
import Footer from "@/components/Footer";



export default function Home() {
  return (
    <>
    <Header /> 
    <BlogList blogs={blog_data}/>
    <Footer />
    </>
  );
}

