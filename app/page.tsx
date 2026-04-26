'use client'
import { useState } from 'react';
import './globals.css';
export default function Home() {
  const [url, setUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    const res = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
    if(res.ok) {
      const data = await res.text();
      setShortenedUrl(data);
    } else{
      alert("Error shortening URL");
    }
  }
  return(
    <main>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
        type="text"
        placeholder="Enter URL to shorten"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        />
        <button type = "submit">Shorten</button>
      </form>
      {shortenedUrl && (
        <div>
          <p>Shortened URL: </p>
          <a href={shortenedUrl} target="_blank" rel="noopener noreferrer">{shortenedUrl}</a>
        </div>
      )}
    </main>
  );
}