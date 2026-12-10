
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

type Song = {
  id: string;
  title: string;
  artist: string;
  cover_path: string | null;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default function Home() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSongs() {
      if (!supabaseUrl || !supabaseKey) {
        setLoading(false);
        return;
      }

      const supabase = createClient(supabaseUrl, supabaseKey);
      const { data, error } = await supabase
        .from("songs")
        .select("id, title, artist, cover_path")
        .order("created_at", { ascending: false });

      if (!error && data) setSongs(data);
      setLoading(false);
    }

    loadSongs();
  }, []);

  const filteredSongs = songs.filter((song) =>
    `${song.title} ${song.artist}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="site">
      <header className="navbar">
        <a className="logo" href="/">AURA<span> MUSIC</span></a>
        <span className="online-label">YOUR MUSIC, YOUR WORLD</span>
      </header>

      <section className="hero">
        <p className="eyebrow">WELCOME TO A NEW SOUND</p>
        <h1>Feel the music.<br /><span>Live the moment.</span></h1>
        <p className="hero-text">
          Discover your next favorite sound in your own music space.
        </p>
        <a className="explore-button" href="#library">Explore music ↘</a>
        <div className="orb orb-one" />
        <div className="orb orb-two" />
      </section>

      <section className="library" id="library">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h2>Music library</h2>
          </div>
          <span className="song-count">{songs.length} TRACKS</span>
        </div>

        <input
          className="search"
          type="search"
          placeholder="Search songs or artists..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p className="message">Loading your music...</p>
        ) : filteredSongs.length === 0 ? (
          <div className="empty">
            <div className="music-symbol">♫</div>
            <h3>{songs.length ? "No matching songs" : "Your music journey starts here"}</h3>
            <p>
              {songs.length
                ? "Try another song or artist name."
                : "Your music collection will appear here when songs are added."}
            </p>
          </div>
        ) : (
          <div className="song-grid">
            {filteredSongs.map((song) => (
              <article className="song-card" key={song.id}>
                <div className="cover-placeholder">
                  <span>♫</span>
                </div>
                <div className="song-info">
                  <h3>{song.title}</h3>
                  <p>{song.artist}</p>
                </div>
                <span className="coming-soon">STREAMING SETUP NEXT</span>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer>
        <a className="logo" href="/">AURA<span> MUSIC</span></a>
        <p>Made by Venxposs</p>
        <small>Music brings us together.</small>
      </footer>
    </main>
  );
}
