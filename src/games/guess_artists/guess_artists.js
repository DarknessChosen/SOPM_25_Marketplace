import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import "./guess_artists.css";

// Imagini importate
import michael_jackson from './images/michael_jackson.jpg';
import the_weeknd from './images/the_weeknd.jpg';
import bryan_adams from './images/bryan_adams.jpg';
import elvis_presley from './images/elvis_presley.jpg';
import reo_speedwagon from './images/reo_speedwagon.jpg';
import chuck_berry from './images/chuck_berry.jpg';
import ella_fitzgerald from './images/ella_fitzgerald.jpg';
import frank_sinatra from './images/frank_sinatra.jpg';
import hank_williams from './images/hank_williams.jpg';
import nat_king_cole from './images/nat_king_cole.jpg';
import aretha_franklin from './images/aretha_franklin.jpg';
import the_beatles from './images/the_beatles.jpg';
import bee_gees from './images/bee_gees.jpg';
import bob_dylan from './images/bob_dylan.jpg';
import dean_martin from './images/dean_martin.jpg';
import the_doors from './images/the_doors.jpg';
import jimi_hendrix from './images/jimi_hendrix.jpg';
import led_zeppelin from './images/led_zeppelin.jpg';
import abba from './images/abba.jpg';
import acdc from './images/acdc.jpg';
import aerosmith from './images/aerosmith.jpg';
import bob_marley from './images/bob_marley.jpg';
import chicago from './images/chicago.jpg';
import david_bowie from './images/david_bowie.jpg';
import fleetwood_mac from './images/fleetwood_mac.jpg';
import pink_floyd from './images/pink_floyd.jpg';
import queen from './images/queen.jpg';
import toto from './images/toto.jpg';
import billy_idol from './images/billy_idol.jpg';
import bon_jovi from './images/bon_jovi.jpg';
import foreigner from './images/foreigner.jpg';
import george_michael from './images/george_michael.jpg';
import guns_n_roses from './images/guns_n_roses.jpg';
import lionel_richie from './images/lionel_richie.jpg';
import madonna from './images/madonna.jpg';
import phil_collins from './images/phil_collins.jpg';
import prince from './images/prince.jpg';
import tina_turner from './images/tina_turner.jpg';
import whitesnake from './images/whitesnake.jpg';
import whitney_houston from './images/whitney_houston.jpg';


// Lista artisti
const artists = [
  {
    name: "Michael Jackson",
    country: "USA",
    genre: "Pop",
    image: michael_jackson,
    topSong: "Billie Jean",
    topSongs: ["Billie Jean", "Thriller", "Smooth Criminal"]
  },
  {
    name: "The Weeknd",
    country: "Canada",
    genre: "R&B",
    image: the_weeknd,
    topSong: "Blinding Lights",
    topSongs: ["Blinding Lights", "Starboy", "Can't Feel My Face"]
  },
  {
    name: "Bryan Adams",
    country: "Canada",
    genre: "Rock",
    image: bryan_adams,
    topSong: "Summer of '69",
    topSongs: ["Summer of '69", "Heaven", "Run to You"]
  },
  {
    name: "Elvis Presley",
    country: "USA",
    genre: "Rock & Roll",
    image: elvis_presley,
    topSong: "Can't Help Falling in Love",
    topSongs: ["Can't Help Falling in Love", "Jailhouse Rock", "Hound Dog"]
  },
  {
    name: "REO Speedwagon",
    country: "USA",
    genre: "Rock",
    image: reo_speedwagon,
    topSong: "Can't Fight This Feeling",
    topSongs: ["Can't Fight This Feeling", "Keep on Loving You", "Take It on the Run"]
  },
  {
    name: "Chuck Berry",
    country: "USA",
    genre: "Rock & Roll",
    image: chuck_berry,
    topSong: "Johnny B. Goode",
    topSongs: ["Johnny B. Goode", "You Never Can Tell", "Run Rudolph Run"]
  },
  {
    name: "Ella Fitzgerald",
    country: "USA",
    genre: "Jazz",
    image: ella_fitzgerald,
    topSong: "Dream A Little Dream Of Me",
    topSongs: ["Dream A Little Dream Of Me", "Cheek to Cheek", "Summertime"]
  },
  {
    name: "Frank Sinatra",
    country: "USA",
    genre: "Jazz",
    image: frank_sinatra,
    topSong: "My Way",
    topSongs: ["My Way", "Fly Me To The Moon", "Let It Snow! Let It Snow! Let It Snow!"]
  },
  {
    name: "Hank Williams",
    country: "USA",
    genre: "Country",
    image: hank_williams,
    topSong: "Hey, Good Lookin'",
    topSongs: ["Hey, Good Lookin'", "Jambalaya", "I'm So Lonesome I Could Cry"]
  },
  {
    name: "Nat King Cole",
    country: "USA",
    genre: "R&B",
    image: nat_king_cole,
    topSong: "The Christmas Song",
    topSongs: ["The Christmas Song", "L-O-V-E", "Deck The Hall"]
  },
  {
  name: "Aretha Franklin",
  country: "USA",
  genre: "Soul",
  image: aretha_franklin,
  topSong: "I Say A Little Prayer",
  topSongs: ["Respect", "Think", "I Say A Little Prayer"]
  },
  {
  name: "The Beatles",
  country: "UK",
  genre: "Rock",
  image: the_beatles,
  topSong: "Here Comes The Sun",
  topSongs: ["Here Comes The Sun", "Let It Be", "Come Together"]
  },
  {
  name: "Bee Gees",
  country: "UK",
  genre: "Disco",
  image: bee_gees,
  topSong: "Stayin' Alive",
  topSongs: ["Stayin' Alive", "How Deep Is Your Love", "Night Fever"]
  },
  {
  name: "Bob Dylan",
  country: "USA",
  genre: "Folk Rock",
  image: bob_dylan,
  topSong: "Knockin' On Heaven's Door",
  topSongs: ["Like a Rolling Stone", "Blowin' in the Wind", "Knockin' On Heaven's Door"]
  },
  {
  name: "Dean Martin",
  country: "USA",
  genre: "Traditional Pop",
  image: dean_martin,
  topSong: "That's Amore",
  topSongs: ["That's Amore", "Sway", "Volare"]
  },
  {
    name: "The Doors",
    country: "USA",
    genre: "Rock",
    image: the_doors,
    topSong: "Riders on the Storm",
    topSongs: ["Riders on the Storm", "Light My Fire", "Break On Through"]
  },
  {
    name: "Jimi Hendrix",
    country: "USA",
    genre: "Rock",
    image: jimi_hendrix,
    topSong: "All Along the Watchtower",
    topSongs: ["All Along the Watchtower", "Purple Haze", "Hey Joe"]
  },
  {
    name: "Led Zeppelin",
    country: "UK",
    genre: "Rock",
    image: led_zeppelin,
    topSong: "Stairway to Heaven",
    topSongs: ["Stairway to Heaven", "Immigrant Song", "Whole Lotta Love"]
  },
  {
    name: "ABBA",
    country: "Sweden",
    genre: "Pop",
    image: abba,
    topSong: "Dancing Queen",
    topSongs: ["Dancing Queen", "Mamma Mia", "Gimme! Gimme! Gimme!"]
  },
  {
    name: "AC/DC",
    country: "Australia",
    genre: "Rock",
    image: acdc,
    topSong: "Highway to Hell",
    topSongs: ["Back In Black", "Highway to Hell", "Thunderstruck"]
  },
  {
    name: "Aerosmith",
    country: "USA",
    genre: "Rock",
    image: aerosmith,
    topSong: "Dream On",
    topSongs: ["Dream On", "I Don't Want to Miss a Thing", "Walk This Way"]
  },
  {
    name: "Bob Marley",
    country: "Jamaica",
    genre: "Reggae",
    image: bob_marley,
    topSong: "Could You Be Loved",
    topSongs: ["Could You Be Loved", "Three Little Birds", "Is This Love"]
  },
  {
    name: "Chicago",
    country: "USA",
    genre: "Rock",
    image: chicago,
    topSong: "If You Leave Me Now",
    topSongs: ["If You Leave Me Now", "Hard to Say I'm Sorry", "You're the Inspiration"]
  },
  {
    name: "David Bowie",
    country: "UK",
    genre: "Rock",
    image: david_bowie,
    topSong: "Starman",
    topSongs: ["Heroes", "Space Oddity", "Starman"]
  },
  {
    name: "Fleetwood Mac",
    country: "UK / USA",
    genre: "Rock",
    image: fleetwood_mac,
    topSong: "Dreams",
    topSongs: ["Dreams", "Go Your Own Way", "The Chain"]
  },
  {
    name: "Pink Floyd",
    country: "UK",
    genre: "Rock",
    image: pink_floyd,
    topSong: "Another Brick in the Wall, Pt. 2",
    topSongs: ["Another Brick in the Wall, Pt. 2", "Wish You Were Here", "Comfortably Numb"]
  },
  {
    name: "Queen",
    country: "UK",
    genre: "Rock",
    image: queen,
    topSong: "Bohemian Rhapsody",
    topSongs: ["Bohemian Rhapsody", "Don't Stop Me Now", "Another One Bites the Dust"]
  },
  {
    name: "TOTO",
    country: "USA",
    genre: "Rock",
    image: toto,
    topSong: "Africa",
    topSongs: ["Africa", "Hold the Line", "Rosanna"]
  },
  {
  name: "Billy Idol",
  country: "UK",
  genre: "Rock",
  image: billy_idol,
  topSong: "Eyes Without A Face",
  topSongs: ["White Wedding", "Rebel Yell", "Eyes Without A Face"]
},
{
  name: "Bon Jovi",
  country: "USA",
  genre: "Rock",
  image: bon_jovi,
  topSong: "Livin' On a Prayer",
  topSongs: ["Livin' On a Prayer", "It's My Life", "You Give Love a Bad Name"]
},
{
  name: "Foreigner",
  country: "USA",
  genre: "Rock",
  image: foreigner,
  topSong: "I Want to Know What Love Is",
  topSongs: ["I Want to Know What Love Is", "Cold as Ice", "Waiting for a Girl Like You"]
},
{
  name: "George Michael",
  country: "UK",
  genre: "Pop",
  image: george_michael,
  topSong: "Careless Whisper",
  topSongs: ["Careless Whisper", "Faith", "Last Christmas"]
},
{
  name: "Guns N' Roses",
  country: "USA",
  genre: "Rock",
  image: guns_n_roses,
  topSong: "Sweet Child O' Mine",
  topSongs: ["Sweet Child O' Mine", "Welcome to the Jungle", "Paradise City"]
},
{
  name: "Lionel Richie",
  country: "USA",
  genre: "R&B",
  image: lionel_richie,
  topSong: "Hello",
  topSongs: ["Hello", "All Night Long", "Endless Love"]
},
{
  name: "Madonna",
  country: "USA",
  genre: "Pop",
  image: madonna,
  topSong: "Like a Prayer",
  topSongs: ["Like a Prayer", "Material Girl", "La Isla Bonita"]
},
{
  name: "Phil Collins",
  country: "UK",
  genre: "Pop Rock",
  image: phil_collins,
  topSong: "In the Air Tonight",
  topSongs: ["In the Air Tonight", "Against All Odds", "Another Day in Paradise"]
},
{
  name: "Prince",
  country: "USA",
  genre: "Pop / Funk",
  image: prince,
  topSong: "Purple Rain",
  topSongs: ["Purple Rain", "Kiss", "When Doves Cry"]
},
{
  name: "Tina Turner",
  country: "USA",
  genre: "Rock / Soul",
  image: tina_turner,
  topSong: "What's Love Got to Do with It",
  topSongs: ["What's Love Got to Do with It", "The Best", "We Don't Need Another Hero"]
},
{
  name: "Whitesnake",
  country: "UK",
  genre: "Rock",
  image: whitesnake,
  topSong: "Here I Go Again",
  topSongs: ["Here I Go Again", "Is This Love", "Still of the Night"]
},
{
  name: "Whitney Houston",
  country: "USA",
  genre: "Pop / R&B",
  image: whitney_houston,
  topSong: "I Wanna Dance With Somebody",
  topSongs: ["I Will Always Love You", "I Wanna Dance With Somebody", "I Have Nothing"]
}
];


// Generare optiuni
function generateOptions(correct, pool, key) {
  const incorrect = pool
    .map(a => a[key])
    .filter(v => v !== correct)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);
  return [...incorrect, correct].sort(() => Math.random() - 0.5);
}

function generateSongOptions(topSongs, correct) {
  const incorrect = topSongs.filter(song => song !== correct).slice(0, 2);
  return [...incorrect, correct].sort(() => Math.random() - 0.5);
}


// Starile principale
export default function GuessingGame() {
  const [started, setStarted] = useState(false);
  const [shuffledArtists, setShuffledArtists] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const [artistState, setArtistState] = useState({});
  const scoreRef = useRef(null);

  const currentArtist = shuffledArtists[index] || artists[0];

  const setupOptions = useCallback(() => {
    setArtistState(prev => {
      if (!prev[currentArtist.name]) {
        return {
          ...prev,
          [currentArtist.name]: {
            selected: { name: "", country: "", genre: "", song: "" },
            results: { name: null, country: null, genre: null, song: null },
            revealed: false,
            timer: 60,
            options: {
              name: generateOptions(currentArtist.name, shuffledArtists, "name"),
              country: generateOptions(currentArtist.country, shuffledArtists, "country"),
              genre: generateOptions(currentArtist.genre, shuffledArtists, "genre"),
              song: generateSongOptions(currentArtist.topSongs, currentArtist.topSong)
            }
          }
        };
      }
      return prev;
    });
  }, [currentArtist, shuffledArtists]);

  useEffect(() => {
    if (started) setupOptions();
  }, [index, setupOptions, started]);

  // Temporizator
  useEffect(() => {
    const current = artistState[currentArtist.name];
    if (!started || !current || current.revealed) return;
    if (current.timer <= 0) {
      setArtistState(prev => ({
        ...prev,
        [currentArtist.name]: { ...prev[currentArtist.name], revealed: true, timer: 0 }
      }));
      setLives(l => l - 1);
      return;
    }
    const interval = setInterval(() => {
      setArtistState(prev => ({
        ...prev,
        [currentArtist.name]: {
          ...prev[currentArtist.name],
          timer: prev[currentArtist.name].timer - 1
        }
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [started, artistState, currentArtist]);

  const selectOption = (key, value) => {
    setArtistState(prev => ({
      ...prev,
      [currentArtist.name]: {
        ...prev[currentArtist.name],
        selected: { ...prev[currentArtist.name].selected, [key]: value }
      }
    }));
  };

  const checkAnswers = () => {
    const current = artistState[currentArtist.name];
    const res = {
      name: current.selected.name === currentArtist.name,
      country: current.selected.country === currentArtist.country,
      genre: current.selected.genre === currentArtist.genre,
      song: current.selected.song === currentArtist.topSong
    };

    const points = Object.values(res).filter(v => v).length;
    const wrong = Object.values(res).filter(v => !v).length;
    if (wrong >= 2) setLives(l => l - 1);

    if (scoreRef.current) {
      scoreRef.current.classList.add("score-pulse");
      setTimeout(() => scoreRef.current.classList.remove("score-pulse"), 500);
    }

    setScore(s => s + points);

    setArtistState(prev => ({
      ...prev,
      [currentArtist.name]: {
        ...prev[currentArtist.name],
        results: res,
        revealed: true
      }
    }));
  };

  const next = () => {
    if (index < shuffledArtists.length - 1) {
      setIndex(i => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prev = () => {
    if (index > 0) setIndex(i => i - 1);
  };

  // ——— START SCREEN ——————————————————————————————
  if (!started) {
    return (
      <div className="game-container">
        <div className="card start-screen">
          <button className="back-btn" onClick={() => window.location.href = "/"}>
            ⬅ Back
          </button>
          <h1>Welcome!</h1>
          <p>Click START to begin 🎵</p>
          <button className="main-btn" onClick={() => {
            const shuffled = [...artists].sort(() => Math.random() - 0.5);
            setShuffledArtists(shuffled);
            setIndex(0);
            setStarted(true);
            setScore(0);
            setLives(3);
          }}>
            START
          </button>
        </div>
      </div>
    );
  }

  // ——— GAME OVER ——————————————————————————————
  if (lives <= 0) {
    return (
      <div className="game-container">
        <div className="card game-over">
          <button className="back-btn" onClick={() => window.location.href = "/"}>
            ⬅ Back
          </button>
          <h1>You lost all lives 💀</h1>
          <h2>Score: {score}</h2>
          <button className="main-btn" onClick={() => {
            setStarted(false);
            setScore(0);
            setLives(3);
            setIndex(0);
            setArtistState({});
          }}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const current = artistState[currentArtist.name] || {
    options: { name: [], country: [], genre: [], song: [] },
    selected: { name: "", country: "", genre: "", song: "" },
    results: { name: null, country: null, genre: null, song: null },
    revealed: false,
    timer: 60
  };

  // ——— GAME COMPLETED (all artists revealed) ————————————————————
  const allFinished = shuffledArtists.length > 0 &&
    index === shuffledArtists.length - 1 &&
    current.revealed;

  if (allFinished) {
    return (
      <div className="game-container">
        <div className="card game-complete">
          <button className="back-btn" onClick={() => window.location.href = "/"}>
            ⬅ Back
          </button>
          <h1>🎉 Congratulations! You finished the game! 🎉</h1>
          <h2>Total Score: {score}</h2>
          <h2>Lives Remaining: {lives}</h2>

          <button className="main-btn" onClick={() => {
            setStarted(false);
            setScore(0);
            setLives(3);
            setIndex(0);
            setArtistState({});
          }}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  // ——— MAIN GAME SCREEN ——————————————————————————————
  return (
    <div className="game-container">
      <div className="card">

        <button className="back-btn" onClick={() => window.location.href = "/"}>
          ⬅ Back
        </button>

        <h1 ref={scoreRef} className="score-display">Score: {score}</h1>
        <h2>Lives: {lives}</h2>
        <h2 className={`timer ${current.timer <= 10 ? "low" : ""}`}>
          Time left: {current.timer}s
        </h2>

        <img src={currentArtist.image} alt={currentArtist.name} />

        {["name", "country", "genre", "song"].map(key => (
          <div key={key} className="question-block">
            <h3>
              {key === "name" ? "Artist Name" :
               key === "country" ? "Country" :
               key === "genre" ? "Genre" : "Top Song"}:
            </h3>

            <div className="options">
              {current.options[key].map((o, i) => (
                <button
                  key={i}
                  className={`option-btn
                    ${current.selected[key] === o ? "selected" : ""}
                    ${current.revealed && current.results[key] === true ? "correct" : ""}
                    ${current.revealed && current.results[key] === false ? "wrong" : ""}
                  `}
                  onClick={() => !current.revealed && selectOption(key, o)}
                  disabled={current.revealed}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        ))}

        {!current.revealed &&
          <button className="main-btn" onClick={checkAnswers}>Check Answers</button>
        }

        {current.revealed &&
          <div className="answers">
            <h3>Correct Answers:</h3>
            <p><b>Artist:</b> {currentArtist.name}</p>
            <p><b>Country:</b> {currentArtist.country}</p>
            <p><b>Genre:</b> {currentArtist.genre}</p>
            <p><b>Top Song:</b> {currentArtist.topSong}</p>
          </div>
        }

        <div className="nav-buttons">
          <button onClick={prev} disabled={index === 0}>Previous</button>
          <button onClick={next} disabled={index === shuffledArtists.length - 1}>Next</button>
        </div>
      </div>
    </div>
  );
}
