import { useState, useEffect } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [cardsList, setCardList] = useState([]);

  useEffect(() => {
    const fetchPokemonData = async () => {
      try {
        // 1️⃣ Fetch full list of Pokémon (names + URLs)
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000&offset=0");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();

        // 2️⃣ Randomly select 20 unique Pokémon
        const tempList = new Set();
        while (tempList.size < 20) {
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
        setCardList(cards);
      } catch (err) {
        console.error("Error fetching Pokémon:", err);
      }
    };

    fetchPokemonData();
  }, []);

  // useEffect(() => {
  //   if (pokemonList.length === 0) return;

  //   const fetchImagesUrl = async () => {
  //     try {
  //       const promises = pokemonList.map((pokemon) =>
  //         fetch(`/api/search.json?q=${pokemon}&engine=google_images&ijn=0`)
  //           .then((res) => {
  //             if (!res.ok) {
  //               throw new Error("Network response was not ok");
  //             }
  //             return res.json();
  //           })
  //           .then((data) => ({
  //             name: pokemon,
  //             img: data.images_results?.[0]?.original || "",
  //           }))
  //       );

  //       const results = await Promise.all(promises);
  //       setCardList(results);
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   };

  //   fetchImagesUrl();
  // }, [pokemonList]);

  console.log(cardsList)
  // console.log(cardsList)

  return (
    <>
      
    </>
  )
}

export default App
