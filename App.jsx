import Header from "./components/header";
import Entry from "./components/entry";
import data from "./assets/data";



export default function App(){

const entryElements = data.map((entry)=> {
  return(
    <Entry 
        img={entry.img}
        title={entry.title}
        country={entry.country}
        googleMapsLink={entry.googleMapsLink}
        dates={entry.dates}
        text={entry.text}
    />
  )
})



  return(
    <>
       <Header/>
       <main className="container">
        {entryElements}
       </main>
    
    </>
 
  )
}