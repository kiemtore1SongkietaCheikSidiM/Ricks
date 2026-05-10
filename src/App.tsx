import './App.css'
import { useEffect} from 'react'
import axios from 'axios'
import React from 'react'



function App() {
  const [characters, setCharacters] = React.useState<any[]>([])
  const [filtrage , setfiltrage] = React.useState<string>("All")
  const [queries , setqueries] = React.useState<string>("")
  const Filtre = characters.filter((character) => {
  if (filtrage === "All") return true;
  return character.status === filtrage;
});
  useEffect(() => {
 const fetchData = async () =>{
  try {
    const {data} = await axios.get(`https://rickandmortyapi.com/api/character/?name=${queries}`)
    setCharacters(data.results)
  } catch (error) {
    console.error(error)
  }
 }
  fetchData()},[queries])

  return (
    <>
      <div>
        <div className='mt-0 mb-2 p-5 flex justify-center space-x-5'>
          <button onClick={() =>setfiltrage("All")}>All</button>
          <input type="text" className='border border-slate-800 p-2' placeholder={'Search bar'} onChange={e =>setqueries(e.target.value)} value={queries}/>
          <button onClick={() =>setfiltrage("Alive")}>Alive</button>
          <button onClick={() =>setfiltrage("Dead")}>Dead</button>

        </div>
        <div className='grid gap-[15px] grid-cols-4'>
          {Filtre.map(character => (
            <div key={character.id}>
              <img src={character.image} alt={character.name} />
              {character.name}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
