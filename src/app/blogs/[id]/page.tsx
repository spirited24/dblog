"use client"

import { useState } from "react";
import { useParams } from "next/navigation";

export default function Page() {
    const params = useParams();
    const id = params.id as string;

    const [data, setData] = useState(null);
    
  return (
    <div>
        Blog Page {id}
    </div>
  )
}
