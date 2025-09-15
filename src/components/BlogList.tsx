"use client";

import { Blog } from "@/assets/assets";
import BlogCard from "./BlogCard";
import { Button } from "./ui/button"; // adjust import if needed
import { useState } from "react";

export default function BlogList({ blogs }: { blogs: Blog[] }) {

  const [selectedCategory, setSelectedCategory] = useState("All");
  return (
    <div>
      {/* Filter Buttons */}
      <div className="flex gap-5 justify-center my-10">
        <Button onClick={()=> setSelectedCategory('All')} variant={"outline"} className={selectedCategory === "All" ? 'bg-black/70 text-white' : ''}>All</Button>
        <Button onClick={()=> setSelectedCategory('Technology')} variant={"outline"} className={selectedCategory === "Technology" ? 'bg-black/70 text-white' : ''}>Technology</Button>
        <Button onClick={()=> setSelectedCategory('Lifestyle')} variant={"outline"} className={selectedCategory === "Lifestyle" ? 'bg-black/70 text-white' : ''}>Lifestyle</Button>
        <Button onClick={()=> setSelectedCategory('Startup')} variant={"outline"} className={selectedCategory === "Startup" ? 'bg-black/70 text-white' : ''}>Startup</Button>
      </div>

      {/* Blog cards */}
      <div className="flex flex-wrap justify-around gap-y-10 gap-5 mb-20 xl:mx-24">
        {blogs.filter((blog)=> selectedCategory === "All" ? true : blog.category === selectedCategory ).map((blog) => (
          <BlogCard key={blog.id} {...blog} />
        ))}
      </div>
    </div>
  );
}
