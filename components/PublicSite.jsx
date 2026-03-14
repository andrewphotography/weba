"use client";

import { useEffect, useState } from "react";
import { categories } from "../lib/categories";

export default function PublicSite(){

const [active,setActive]=useState("wedding")
const [images,setImages]=useState([])

useEffect(()=>{

fetch(`/api/images?category=${active}`)
.then(r=>r.json())
.then(d=>setImages(d.images||[]))

},[active])

return(

<main>

<h1>Premium Photography</h1>

<div>

{categories.map(c=>(
<button key={c.key} onClick={()=>setActive(c.key)}>
{c.label}
</button>
))}

</div>

<div>

{images.map(img=>(
<img key={img.pathname} src={img.url} width="300"/>
))}

</div>

</main>

)

}