// components/BlogCard.tsx
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Blog } from "@/assets/assets";
import Link from "next/link";

export default function BlogCard({
  id,
  image,
  title,
  description,
  category,
  author,
  author_img,
  date,
}: Blog) {
  return (
    <div className="max-w-[300px] bg-white rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-md">
      {/* Blog Dynamic Link with "id" */}
      {/* Blog image */}
      <Link href={`/blogs/${id}`}>
      <Image
        src={image}
        alt={title}
        width={400}
        height={200}
        className="w-full h-[170px] object-cover rounded-t-lg"
      />
      </Link>

      {/* Category */}
      <p className="ml-4 mt-3 text-sm font-semibold text-blue-600">{category}</p>

      {/* Content */}
      <div className="p-4">
        <h5 className="mb-2 text-lg font-bold text-gray-900">{title}</h5>
        <p className="mb-3 text-sm text-gray-700">{description}</p>

        {/* Author */}
        <div className="flex items-center gap-2 mb-3">
          <Image
            src={author_img}
            alt={author}
            width={30}
            height={30}
            className="rounded-full"
          />
          <p className="text-sm text-gray-600">
            {author} • {new Date(date).toLocaleDateString()}
          </p>
        </div>

        {/* Read More */}
        <Link href={`/blogs/${id}`}>
        <div className="inline-flex items-center font-semibold text-blue-600 cursor-pointer">
          Read More <ArrowRight className="ml-2 w-4 h-4" />
        </div>
        </Link>
      </div>
    </div>
  );
}
