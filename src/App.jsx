
import React, { useEffect, useRef, useState } from 'react'


const songs = [
  { id: 1, title: 'Midnight City', artist: 'M83', album: 'Hurry Up', duration: '4:03', color: '#7c3aed', cover: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Night Changes', artist: 'One Direction', album: 'Four', duration: '3:46', color: '#db2777', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'After Dark', artist: 'Mr.Kitty', album: 'Time', duration: '4:19', color: '#2563eb', cover: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, title: 'Starboy', artist: 'The Weeknd', album: 'Starboy', duration: '3:50', color: '#ea580c', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', color: '#0891b2', cover: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 6, title: 'Dreams', artist: 'Lost Sky', album: 'Dreams', duration: '3:12', color: '#059669', cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
  { id: 7, title: 'The Nights', artist: 'Avicii', album: 'Stories', duration: '2:56', color: '#ca8a04', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
  { id: 8, title: 'Paradise', artist: 'Coldplay', album: 'Mylo Xyloto', duration: '4:38', color: '#9333ea', cover: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' }
]

const playlists = [
  { name: 'Chill Vibes', desc: 'Relax and enjoy', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500' },
  { name: 'Night Drive', desc: 'Music for the road', cover: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500' },
  { name: 'Deep Focus', desc: 'Stay concentrated', cover: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=500' },
  { name: 'Electronic', desc: 'Feel the energy', cover: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500' }
]

function Icon({ children }) {
  return <span className="icon">{children}</span>
}

const formatTime = (time) => {
  if (!Number.isFinite(time)) return '0:00'
  return `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`
}

export default function App() {
  const audioRef = useRef(null)
  const [current, setCurrent] = useState(songs[0])
  const [playing, setPlaying] = useState(false)
  const [liked, setLiked] = useState([2, 5])
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(70)
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('All')
  const [page, setPage] = useState('Home')
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)

  const filteredSongs = songs.filter(song =>
    `${song.title} ${song.artist}`.toLowerCase().includes(search.toLowerCase())
  )

  const playSong = (song) => {
    if (current.id === song.id) {
      setPlaying(!playing)
    } else {
      setCurrent(song)
      setPlaying(true)
      setProgress(0)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.play().catch(() => setPlaying(false))
    } else {
      audio.pause()
    }
  }, [playing, current])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100
  }, [volume])

  const nextSong = () => {
    const index = songs.findIndex(song => song.id === current.id)
    const next = shuffle
      ? songs[Math.floor(Math.random() * songs.length)]
      : songs[(index + 1) % songs.length]
    setCurrent(next)
    setPlaying(true)
  }

  const previousSong = () => {
    if (progress > 3) {
      audioRef.current.currentTime = 0
      return
    }
    const index = songs.findIndex(song => song.id === current.id)
    setCurrent(songs[(index - 1 + songs.length) % songs.length])
    setPlaying(true)
  }

  const toggleLike = (id) => {
    setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const togglePlay = () => setPlaying(prev => !prev)

  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (audio) {
      setProgress(audio.currentTime)
      setDuration(audio.duration || 0)
    }
  }

  const handleSeek = (e) => {
    const value = Number(e.target.value)
    audioRef.current.currentTime = value
    setProgress(value)
  }

  const shownSongs = page === 'Favorites'
    ? filteredSongs.filter(song => liked.includes(song.id))
    : filteredSongs

  return (
    <div className="app">
      <audio
        ref={audioRef}
        src={current.audio}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onEnded={() => repeat ? (audioRef.current.currentTime = 0, setPlaying(true)) : nextSong()}
      />

      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">♫</div>
          <span>sonora<span className="logo-dot">.</span></span>
        </div>

        <div className="side-label">MENU</div>
        <nav>
          <button className={page === 'Home' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('Home')}>
            <Icon>⌂</Icon> Home
          </button>
          <button className={page === 'Explore' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('Explore')}>
            <Icon>⌕</Icon> Explore
          </button>
          <button className={page === 'Library' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('Library')}>
            <Icon>▤</Icon> Your Library
          </button>
          <button className={page === 'Favorites' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('Favorites')}>
            <Icon>♡</Icon> Liked Songs
          </button>
        </nav>

        <div className="side-label playlist-label">YOUR PLAYLISTS <span>＋</span></div>
        <div className="playlist-links">
          {playlists.map((p, i) => (
            <button key={p.name} className="playlist-link" onClick={() => setPage(p.name)}>
              <span className={`playlist-dot dot-${i}`}></span>{p.name}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">✦</div>
            <h3>Go Premium</h3>
            <p>Enjoy music without limits.</p>
            <button onClick={() => alert('Premium coming soon!')}>Explore Premium <span>↗</span></button>
          </div>
          <div className="profile">
            <div className="avatar">B</div>
            <div><strong>Bobur</strong><small>Free Account</small></div>
            <span className="profile-more">···</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="history-buttons">
            <button onClick={() => setPage('Home')}>‹</button>
            <button onClick={() => setPage('Explore')}>›</button>
          </div>
          <div className="search-box">
            <span>⌕</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="What do you want to listen to?" />
            {search && <button onClick={() => setSearch('')}>×</button>}
          </div>
          <button className="premium-top" onClick={() => alert('Premium coming soon!')}>✦ Upgrade</button>
          <button className="notification">♧</button>
        </header>

        {page === 'Home' && !search && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="hero-tag"><span></span> YOUR DAILY MIX</span>
                <h1>Feel the<br /><span>music.</span></h1>
                <p>Discover sounds that move you.<br />Your next favorite song is waiting.</p>
                <button className="hero-button" onClick={() => playSong(songs[0])}>
                  {playing ? 'Ⅱ' : '▶'} Listen now
                </button>
                <div className="hero-meta"><span>♫</span> Curated for your mood <i>·</i> Updated daily</div>
              </div>
              <div className="hero-art">
                <div className="hero-orbit orbit-one"></div>
                <div className="hero-orbit orbit-two"></div>
                <img src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700" alt="Music atmosphere" />
                <div className="floating-note note-one">♫</div>
                <div className="floating-note note-two">♪</div>
                <div className="equalizer"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              </div>
              <div className="hero-glow"></div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div><span className="eyebrow">MADE FOR YOU</span><h2>Browse by mood</h2></div>
                <button className="see-all" onClick={() => setPage('Explore')}>See all ↗</button>
              </div>
              <div className="mood-grid">
                {['Chill', 'Energy', 'Focus', 'Romance', 'Party', 'Dreamy'].map((mood, i) => (
                  <button key={mood} className={`mood mood-${i}`} onClick={() => { setSearch(''); setActiveTab(mood) }}>
                    <span>{['☁', '⚡', '◉', '♡', '✦', '☾'][i]}</span>{mood}
                  </button>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Made for your mood</h2></div>
                <button className="see-all" onClick={() => setPage('Library')}>See all ↗</button>
              </div>
              <div className="playlist-grid">
                {playlists.map((playlist, i) => (
                  <div className="playlist-card" key={playlist.name} onClick={() => setPage(playlist.name)}>
                    <div className="playlist-cover">
                      <img src={playlist.cover} alt={playlist.name} />
                      <button className="card-play" onClick={e => { e.stopPropagation(); playSong(songs[i]) }}>▶</button>
                    </div>
                    <strong>{playlist.name}</strong>
                    <p>{playlist.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        <section className="section songs-section">
          <div className="section-heading">
            <div><span className="eyebrow">{page === 'Favorites' ? 'YOUR COLLECTION' : 'KEEP THE VIBE GOING'}</span><h2>{search ? 'Search results' : page === 'Favorites' ? 'Liked songs' : page === 'Home' ? 'Trending tracks' : page}</h2></div>
            <button className="see-all" onClick={() => setPage('Library')}>View library ↗</button>
          </div>
          <div className="filter-tabs">
            {['All', 'Music', 'Podcasts'].map(tab => (
              <button key={tab} className={activeTab === tab ? 'filter active-filter' : 'filter'} onClick={() => setActiveTab(tab)}>{tab}</button>
            ))}
          </div>
          <div className="song-table">
            <div className="table-head"><span>#</span><span>Title</span><span>Album</span><span>Time</span><span>♡</span></div>
            {shownSongs.map((song, i) => (
              <div className={`song-row ${current.id === song.id ? 'current-song' : ''}`} key={song.id} onDoubleClick={() => playSong(song)}>
                <span className="song-number" onClick={() => playSong(song)}>{current.id === song.id && playing ? '♫' : String(i + 1).padStart(2, '0')}</span>
                <div className="song-info" onClick={() => playSong(song)}>
                  <img src={song.cover} alt={song.title} />
                  <div><strong>{song.title}</strong><small>{song.artist}</small></div>
                  {current.id === song.id && <span className="playing-indicator">♫</span>}
                </div>
                <span className="song-album">{song.album}</span>
                <span className="song-duration">{song.duration}</span>
                <button className={`like-button ${liked.includes(song.id) ? 'liked' : ''}`} onClick={() => toggleLike(song.id)}>{liked.includes(song.id) ? '♥' : '♡'}</button>
              </div>
            ))}
            {shownSongs.length === 0 && <div className="empty-state">No songs found. Try another search.</div>}
          </div>
        </section>
      </main>

      <aside className="right-panel">
        <div className="right-heading"><span>NOW PLAYING</span><button onClick={() => setPage('Library')}>···</button></div>
        <div className="now-cover">
          <img src={current.cover} alt={current.title} />
          <div className="cover-overlay">♫</div>
        </div>
        <div className="now-info">
          <div><h2>{current.title}</h2><p>{current.artist}</p></div>
          <button className={liked.includes(current.id) ? 'liked' : ''} onClick={() => toggleLike(current.id)}>{liked.includes(current.id) ? '♥' : '♡'}</button>
        </div>
        <div className="sound-wave"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <div className="right-caption">ABOUT THIS TRACK</div>
        <div className="track-description">
          <div className="description-art"><img src={current.cover} alt="" /></div>
          <div><strong>{current.album}</strong><p>A little music, a little magic. Just for your moments.</p></div>
        </div>
        <div className="queue-heading"><span>UP NEXT</span><button onClick={nextSong}>Play next ↗</button></div>
        {songs.filter(s => s.id !== current.id).slice(0, 3).map(song => (
          <div className="queue-item" key={song.id} onClick={() => playSong(song)}>
            <img src={song.cover} alt="" />
            <div><strong>{song.title}</strong><small>{song.artist}</small></div>
            <span>▶</span>
          </div>
        ))}
        <div className="right-bottom">Made with ♡ for music lovers</div>
      </aside>

      <footer className="player">
        <div className="player-song">
          <img src={current.cover} alt={current.title} />
          <div><strong>{current.title}</strong><small>{current.artist}</small></div>
          <button className={liked.includes(current.id) ? 'liked' : ''} onClick={() => toggleLike(current.id)}>{liked.includes(current.id) ? '♥' : '♡'}</button>
        </div>
        <div className="player-center">
          <div className="player-controls">
            <button className={shuffle ? 'control-active' : ''} onClick={() => setShuffle(!shuffle)}>⤨</button>
            <button onClick={previousSong}>◀|</button>
            <button className="main-play" onClick={togglePlay}>{playing ? 'Ⅱ' : '▶'}</button>
            <button onClick={nextSong}>|▶</button>
            <button className={repeat ? 'control-active' : ''} onClick={() => setRepeat(!repeat)}>⟳</button>
          </div>
          <div className="progress-area">
            <span>{formatTime(progress)}</span>
            <input type="range" min="0" max={duration || 100} value={progress} onChange={handleSeek} style={{ '--progress': `${duration ? progress / duration * 100 : 0}%` }} />
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        <div className="player-extra">
          <span>♫</span>
          <span>▤</span>
          <span>◖</span>
          <input type="range" min="0" max="100" value={volume} onChange={e => setVolume(Number(e.target.value))} style={{ '--progress': `${volume}%` }} />
          <span>⛶</span>
        </div>
      </footer>
    </div>
  )
}
