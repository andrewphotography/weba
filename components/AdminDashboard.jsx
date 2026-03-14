"use client";

import { useEffect, useState } from "react";
import { categories } from "../lib/categories";

export default function AdminDashboard() {

  const [active, setActive] = useState("wedding");
  const [images, setImages] = useState([]);

  async function load() {

    const res = await fetch(`/api/images?category=${active}`);
    const data = await res.json();

    setImages(data.images || []);

  }

  useEffect(() => {
    load();
  }, [active]);

  async function upload(e) {

    const files = e.target.files;

    for (const file of files) {

      const form = new FormData();
      form.append("file", file);
      form.append("category", active);

      await fetch("/api/upload", {
        method: "POST",
        body: form
      });

    }

    load();

  }

  async function remove(pathname) {

    await fetch("/api/delete", {
      method: "POST",
      body: JSON.stringify({ pathname })
    });

    load();

  }

  return (

    <div>

      <h1>CMS Fotograf</h1>

      <input type="file" multiple onChange={upload}/>

      {categories.map(c => (
        <button key={c.key} onClick={() => setActive(c.key)}>
          {c.label}
        </button>
      ))}

      <div>

        {images.map(img => (

          <div key={img.pathname}>

            <img src={img.url} width="200"/>

            <button onClick={() => remove(img.pathname)}>
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}