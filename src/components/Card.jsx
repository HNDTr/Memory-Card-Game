import '../styles/Card.css'
function Card({pokemon, handleCardClick}){

    return(
        <div className="pokemon-container" onClick={() => handleCardClick(pokemon.name)}>
            <img src={pokemon.img} alt="" />
            <h2>{pokemon.name}</h2>
        </div>
    )
}

export default Card