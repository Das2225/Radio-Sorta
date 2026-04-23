import React, { useState, useEffect, useRef } from "react";

// ---------- Types ----------
type Track = {
  name: string;
  url: string;
};

// ---------- Station Data ----------
const stations = [
  {
    name: "Japanese City Pop",
    fm: "89.5 FM",
    tracks: [
      { name: "Stay With Me", url: "/songs/Stay_With_Me.mp3" },
      { name: "Fly Me To The Moon", url: "/songs/Fly_Me_To_The_Moon.mp3" },
      { name: "Flyday Chinatown", url: "/songs/Flyday_Chinatown.mp3" },
      { name: "Midnight Pretenders", url: "/songs/Midnight_Pretenders" },
      { name: "4:00 AM", url: "/songs/4_00_AM.mp3" },
      { name: "Fantasy", url: "/songs/Fantasy.mp3" },
      { name: "Tokyo Reggie", url: "/songs/Tokyo_Reggie.mp3" },
      { name: "Sayonara Fujisan", url: "/songs/Sayonara_Fujisan.mp3" },
      { name: "Love Was Really Gone", url: "/songs/Love_Was_Really_Gone.mp3" },
      { name: "Machi no Dorufin", url: "/songs/machi_no_dorufin.mp3" },
      { name: "Telephone Number", url: "/songs/Telephone_Number.mp3" },
      { name: "Last Summer Whisper", url: "/songs/Last_Summer_Whisper.mp3" },
    ]
  },
  {
    name: "Kolly Tunes",
    fm: "92.3 FM",
    tracks: [
      { name: "Oru Maalai", url: "/songs/Oru_Maalai.mp3" },
      { name: "Omana Penne", url: "/songs/Omana_Penne.mp3" },
      { name: "Oh Supernova", url: "/songs/Oh_Supernova.mp3" },
      { name: "Hosanna", url: "/songs/Hosanna.mp3" },
      { name: "Annul Maelae", url: "/songs/Annul-Maelae.mp3" },
      { name: "Appadi Podu", url: "/songs/Appadi_Podu.mp3" },
      { name: "Innum Konjam Neram", url: "/songs/Innum-Konjam-Neram.mp3" },
      { name: "Loosu Penne", url: "/songs/Loosu-Penne.mp3" },
      { name: "Munbe Vaa", url: "/songs/Munbe_Vaa.mp3.mp3" },
      { name: "Mundhinam Parthene", url: "/songs/Mundhinam-Parthene.mp3" },
      { name: "Nenjukkul Peidhidum", url: "/songs/Nenjukkul-Peidhidum.mp3" },
      { name: "Pachchai Nirame", url: "/songs/Pachchai-Nirame.mp3" },
      { name: "Raja Raja Chozhan Naan", url: "/songs/Raja_Raja_Chozhan_Naan.mp3" },
      { name: "Suttum Vizhi", url: "/songs/Suttum-Vizhi.mp3" },
      { name: "Aaoromale", url: "/songs/Aaoromale.mp3" },
      { name: "Adiyae Kolluthey", url: "/songs/Adiyae_Kolluthey.mp3" },
    ]
  },
  {
    name: "Bolly Beats",
    fm: "95.7 FM",
    tracks: [
      { name: "Jee Le Zaraa", url: "/songs/Jee_Le_Zaraa.mp3" },
      { name: "Guzarish", url: "/songs/Guzarish.mp3" },
      { name: "Bachna Ae Haseeno", url: "/songs/Bachna_Ae_Haseeno.mp3" },
      { name: "Ambarsariya", url: "/songs/Ambarsariya.mp3" },
      { name: "Arziyan", url: "/songs/Arziyan.mp3" },
      { name: "Bol Na Halke Halke", url: "/songs/Bol_Na_Halke_Halke.mp3" },
      { name: "Chammak Challo", url: "/songs/Chammak_Challo.mp3" },
      { name: "Jab Se Tere Naina", url: "/songs/Jab_Se_Tere_Naina.mp3" },
      { name: "Masakali", url: "/songs/Masakali.mp3" },
      { name: "Mast Magan", url: "/songs/Mast_Magan.mp3" },
      { name: "Rabba Main Toh Mar Gaya Oye", url: "/songs/Rabba_Main_Toh_Mar_Gaya_Oye.mp3" },
      { name: "Rehna Tu", url: "/songs/Rehna_Tu.mp3" },
      { name: "Tere Naina", url: "/songs/Tere_Naina.mp3" },
      { name: "Allah Ke Bande", url: "/songs/Allah_Ke_Bande.mp3" }
    ]
  },
  {
    name: "Retro Bolly",
    fm: "98.7 FM",
    tracks: [
      { name: "Yaad Aa Raha Hai", url: "/songs/Yaad_Aa_Raha_Hai.mp3" },
      { name: "Pal Pal Dil Ke Paas", url: "/songs/Pal_Pal_Dil_Ke_Paas.mp3" },
      { name: "O Mere Dil Ke Chain", url: "/songs/O_Mere_Dil_Ke_Chain.mp3" },
      { name: "Mere Samnewali Khidki Mein", url: "/songs/Mere_Samnewali_Khidki_Mein.mp3" },
      { name: "Rimjhim Gire Sawan", url: "/songs/Rimjhim_Gire_Sawan.mp3" },
      { name: "Jahan Mein Aesa Kaun Hai", url: "/songs/Jahan_Mein_Aesa_Kaun_Hai.mp3" },
      { name: "Abhi Na Jao Chhod Kar", url: "/songs/Abhi_Na_Jao_Chhod_Kar.mp3" },
      { name: "Aap Ki Ankhon Mein Kuch", url: "/songs/Aap_Ki_Ankhon_Mein_Kuch.mp3" },
      { name: "Aanewala Pal Janewala Hai", url: "/songs/Aanewala_Pal_Janewala_Hai.mp3" }
    ]
  },
  {
    name: "Indie",
    fm: "101.1 FM",
    tracks: [
      { name: "I Can't Seem to Make You Mine", url: "/songs/I_Can_t_Seem_to_Make_You_Mine.mp3" },
      { name: "The Queen of Seville", url: "/songs/The_Queen_of_Seville.mp3" },
      { name: "Step Into The Light", url: "/songs/Step_Into_The_Light.mp3" },
      { name: "Saturday", url: "/songs/Saturday.mp3" },
      { name: "Lovers Rock", url: "/songs/Lovers_rock.mp3" },
      { name: "Blue Hair", url: "/songs/Blue_Hair.mp3" },
      { name: "There Is A Light That Never Goes Out", url: "/songs/There_Is_A_Light_That_Never_Goes_Out.mp3" }
    ]
  },
  {
    name: "Pop Jams",
    fm: "104.8 FM",
    tracks: [
      { name: "Out of Time", url: "/songs/Out_of_time.mp3" },
      { name: "Lost In Japan", url: "/songs/Lost_In_Japan.mp3" },
      { name: "Baby Doll", url: "/songs/Baby_Doll.mp3" },
      { name: "Diet Pepsi", url: "/songs/Diet_Pepsi.mp3" },
      { name: "Attracted To You", url: "/songs/Attracted_To_You.mp3" }
    ]
  }
];

function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatDateTime(blink: boolean) {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString("en-GB", { month: "short" }).toUpperCase();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const colon = blink ? ":" : " ";
  return `${day} ${month} ${hours}${colon}${minutes}`;
}

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [stationIndex, setStationIndex] = useState(0);
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const [trackIndex, setTrackIndex] = useState(0);
  const [powerOn, setPowerOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [dateTime, setDateTime] = useState(formatDateTime(true));
  const [blink, setBlink] = useState(true);
  const [signalStrength, setSignalStrength] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink((prev) => !prev);
      setDateTime(formatDateTime(!blink));
    }, 1000);
    return () => clearInterval(interval);
  }, [blink]);

  useEffect(() => {
    if (!powerOn) return;
    setSignalStrength(Math.floor(Math.random() * 5) + 1);
  }, [stationIndex, powerOn]);

  useEffect(() => {
    if (!powerOn) return;
    const shuffled = shuffle(stations[stationIndex].tracks);
    setPlaylist(shuffled);
    setTrackIndex(0);
  }, [stationIndex, powerOn]);

  useEffect(() => {
    if (!audioRef.current || !powerOn || !playlist.length) return;
    audioRef.current.src = playlist[trackIndex].url;
    audioRef.current.currentTime = 0;
    if (playing) void audioRef.current.play();
  }, [playlist, trackIndex, powerOn]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  const togglePower = () => {
    if (powerOn) {
      audioRef.current?.pause();
      setPlaying(false);
      setPowerOn(false);
    } else {
      setPowerOn(true);
    }
  };

  const togglePlay = () => {
    if (!powerOn || !audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      void audioRef.current.play();
      setPlaying(true);
    }
  };

  const scanStation = () => {
    if (!powerOn) return;
    setStationIndex((prev) => (prev + 1) % stations.length);
    setPlaying(true);
  };

  const handleSongEnd = () => {
    if (!playlist.length) return;
    setTrackIndex((prev) => (prev + 1) % playlist.length);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

        body {
          margin: 0;
          background: radial-gradient(circle at center, #0a0f3c, #01032d);
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          perspective: 1200px;
        }

        .player {
          width: 90%;
          max-width: 560px;
          background: linear-gradient(145deg, #9a9c9f, #6f7175);
          padding: clamp(20px, 5vw, 50px);
          box-shadow:
            inset -8px -8px 15px rgba(0,0,0,0.3),
            inset 8px 8px 15px rgba(255,255,255,0.15),
            0 40px 80px rgba(0,0,0,0.6);
          transform: rotateX(8deg);
          transition: transform 0.4s ease;
        }

        .player:hover {
          transform: rotateX(0deg) scale(1.02);
        }

        .display {
          background: linear-gradient(#b7e3a9, #8dc97c);
          padding: 15px;
          margin-bottom: 30px;
          border: 4px inset #6fa760;
          font-family: 'Press Start 2P', monospace;
          color: #1f3d1f;
          position: relative;
          height: 75px;
          box-shadow: inset 0 0 10px rgba(0,0,0,0.2);
        }

        .datetime {
          font-size: 9px;
          position: absolute;
          top: 6px;
          left: 10px;
        }

        .signal {
          position: absolute;
          top: 6px;
          right: 10px;
          display: flex;
          gap: 3px;
          align-items: flex-end;
        }

        .sig-bar {
          width: 4px;
          background: #1f3d1f;
        }

        .station-line {
          text-align: center;
          font-size: 11px;
          margin-top: 24px;
        }

        .song-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 8px;
          overflow: hidden;
        }

        .song-container {
          overflow: hidden;
          flex: 1;
          margin-right: 10px;
          height: 24px;
          position: relative;
          line-height: 24px;
        }

        .song-text {
          position: absolute;
          white-space: nowrap;
          animation: scrollText 10s linear infinite;
          font-size: 14px;
        }

        @keyframes scrollText {
          from { transform: translateX(100%); }
          to { transform: translateX(-100%); }
        }

        .beat-bars {
          display: flex;
          gap: 3px;
          transform: scaleY(-1);
        }

        .bar {
          width: 3px;
          height: 8px;
          background: #1f3d1f;
          animation: beat 1s infinite ease-in-out;
        }

        .bar:nth-child(2) { animation-delay: 0.2s; }
        .bar:nth-child(3) { animation-delay: 0.4s; }
        .bar:nth-child(4) { animation-delay: 0.6s; }

        @keyframes beat {
          0%,100% { height: 6px; }
          50% { height: 16px; }
        }

        .controls {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 20px;
        }

        .btn {
          background: linear-gradient(to bottom, #7e8081, #4d5055);
          border: 1px solid #565759;
          padding: 12px 22px;
          color: white;
          cursor: pointer;
          box-shadow: 0 6px 0 #2e3033, 0 8px 15px rgba(0,0,0,0.4);
          transition: all 0.1s ease-in-out;
        }

        .btn:active {
          transform: translateY(6px);
          box-shadow: 0 2px 0 #2e3033;
        }

        .knob {
          width: clamp(55px, 12vw, 70px);
          height: clamp(55px, 12vw, 70px);
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #7e8081, #4d5055);
          border: 2px solid #1c222b;
          position: relative;
          box-shadow: 0 6px 0 #2e3033, 0 8px 15px rgba(0,0,0,0.4);
        }

        .knob-indicator {
          width: 6px;
          height: 20px;
          background: white;
          position: absolute;
          top: 8px;
          left: 50%;
          transform-origin: bottom center;
        }

        .knob input {
          position: absolute;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }
      `}</style>

      <div className="player">
        <div className="display">
          {powerOn ? (
            <>
              <div className="datetime">{dateTime}</div>

              <div className="signal">
                {[1,2,3,4,5].map((lvl) => (
                  <div
                    key={lvl}
                    className="sig-bar"
                    style={{
                      height: `${lvl * 6}px`,
                      opacity: lvl <= signalStrength ? 1 : 0.2
                    }}
                  />
                ))}
              </div>

              <div className="station-line">
                {stations[stationIndex].fm} {stations[stationIndex].name}
              </div>

              <div className="song-row">
                <div className="song-container">
                  <div className="song-text">
                    {playlist[trackIndex]?.name || ""}
                  </div>
                </div>

                {playing && (
                  <div className="beat-bars">
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center" }}>RADIO OFF</div>
          )}
        </div>

        <div className="controls">
          <button className="btn" onClick={togglePower}>
            {powerOn ? "Power Off" : "Power On"}
          </button>

          <button className="btn" onClick={togglePlay} disabled={!powerOn}>
            {playing ? "Pause" : "Play"}
          </button>

          <button className="btn" onClick={scanStation} disabled={!powerOn}>
            Scan
          </button>

          <div className="knob">
            <div
              className="knob-indicator"
              style={{ transform: `translateX(-50%) rotate(${volume * 270 - 135}deg)` }}
            />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
            />
          </div>
        </div>

        <audio ref={audioRef} onEnded={handleSongEnd} />
      </div>
    </>
  );
}
