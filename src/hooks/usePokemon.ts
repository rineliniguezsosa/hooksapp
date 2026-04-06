/* eslint-disable react-hooks/exhaustive-deps */
import { useState,useEffect } from 'react'

interface Pokemon {
  id:number,
  name:string,
  imageUrl:string
}

type Props = {
  id:number
}
export const usePokemon = ({id}:Props) => {
  const [pokemon, setpokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true)

  const getPokemonById = async(id:number) => {
    setLoading(true)
    const request = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await request.json();
    setpokemon({
      id:id,
      name:data.name,
      imageUrl:`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
    })
    setLoading(false)
  }

  useEffect(()=>{
    getPokemonById(id);
  },[id])

  return {
    pokemon,
    loading
  }
}
