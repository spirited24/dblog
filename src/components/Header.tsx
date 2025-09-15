import Image from "next/image";
import { assets } from "@/assets/assets"
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export default function Header() {
  return (
    <div className="py-5 px-5 md:px-12 lg:px-28" >

        <div className="flex justify-between items-center">
            <Image src={assets.logo} alt="logo" width={180} className="w-[130px] sm:w-auto"/>
            <Button variant="outline" size="lg" className="rounded-b-md">Get Started <ArrowRight /></Button>
        </div>
        <div className="text-center my-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">A better way to <span className="text-blue-600">write</span> and <span className="text-blue-600">publish</span></h1>
            <p className="text-gray-600 mt-4 text-lg">Dblog is a free and open-source blogging platform that makes it easy to publish your ideas and connect with readers.</p>
            <form className="flex justify-between max-w-[500px] scale-75 sm:scale-100 mx-auto mt-8 border border-black " action="">
                <input type="email" placeholder="Enter your email" className="pl-4 focus:outline-none"/>
                <Button type="submit" className="text-white hover:bg-gray-800 px-6 active:bg-gray-600 rounded-none active:text-white cursor-pointer">Subscribe</Button>
            </form>
        </div>
    </div>
  )
}
