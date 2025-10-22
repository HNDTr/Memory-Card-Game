import { useState, useEffect } from 'react'
import Card from './components/Card';
import './styles/App.css'

function App() {
  const [cardsList, setCardsList] = useState([]);
  const [clickedPokemon, setClickedPokemon] = useState([])
  const [highestScore, setHighScore] = useState(0)
  const [resetTrigger, setResetTrigger] = useState(0)
  const currentScore = clickedPokemon.length;

  useEffect(() => {
    const fetchPokemonData = async () => {
      try {
        // 1️⃣ Fetch full list of Pokémon (names + URLs)
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000&offset=0");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();

        // 2️⃣ Randomly select 20 unique Pokémon
        const tempList = new Set();
        while (tempList.size < 30) {
          const randomIndex = Math.floor(Math.random() * data.results.length);
          const pokemon = data.results[randomIndex].name;
          tempList.add(pokemon);
        }

        // 3️⃣ Fetch sprite data for each Pokémon
        const pokemonArray = [...tempList];
        const spritePromises = pokemonArray.map(async (pokemon) => {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
          const info = await res.json();
          return {
            name: pokemon,
            img: info.sprites.front_default,
          };
        });

        const cards = await Promise.all(spritePromises);
        setCardsList(cards);
      } catch (err) {
        console.error("Error fetching Pokémon:", err);
      }
    };

    fetchPokemonData();
  }, [resetTrigger]);

  function shuffleArray() {
    const newArr = [...cardsList]; // copy the array to avoid mutating original
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]]; // swap elements
    }
    return newArr;
  }

  function handleCardClick(character){
    if(clickedPokemon.includes(character)){
      setHighScore(prevHigh => Math.max(prevHigh, currentScore));
      setClickedPokemon([]) // reset if clicked already 
      setResetTrigger(r => r + 1);
    } else{
      setClickedPokemon(prev => {
      const newList = [...prev, character];
      return newList;
      });
      setCardsList(shuffleArray); // shuffle when user clicked
    }
  }

  return (
    <>
      <div className='header-container'>
        <div>
            <h1>Memory Card</h1>
            <p className='instruction'>Don't click on the same pokemon twice</p>
          </div>
          <div>
            <h3>Highest Scores: {highestScore}</h3>
            <h3>Current Scores: {currentScore}</h3>
          </div>
      </div>
      <div className='cards-container'>
          {cardsList.map((pokemon) => (
            <Card key={pokemon.name} pokemon={pokemon} handleCardClick={handleCardClick}></Card>
          ))}
      </div>
    </>
  )
}

export default App
