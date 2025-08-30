import "./App.css";
import CharacterList from "./components/CharacterList";
import CharacterDetail from "./components/CharacterDetail";
import Navbar,{SearchResult} from "./components/Navbar";
import { allCharacters } from "../src/data/data";
import { useEffect, useState } from "react";
import {Toaster,toast} from "react-hot-toast";
import axios from "axios";
function App() { 
   const [characters,setCharacters]=useState(allCharacters);

  useEffect(()=>{
    async function fetchData(){
      try {
       const {data}=await axios.get("https://rickandmortyapi.com/api/character1");
       
       setCharacters(data.results.slice(0,5));
      } catch (error) {
        console.log(error.response);
        toast.error(error.message);
        
      } finally{

      }
    }
    fetchData();
  },[])
  return (
    <div className="app">
      <Toaster/>
      <Navbar >
         <SearchResult numOfResult={characters.length} />
      </Navbar>
      <Main>
       <CharacterList characters={characters} />
        <CharacterDetail />
      </Main>
    </div>
  );
}

export default App;

function Main({children}){
 return(
   <div className="main">{children}</div>
 );
}