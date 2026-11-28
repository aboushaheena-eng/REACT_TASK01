import './App.css'
import navLogo from './assets/fmovies.jpg'
import Header from './Components/Header';
import Hero from './components/Hero';
import Footer from './Components/Footer';
import FilmCard from './Components/FilmCard';
import { Films } from './Data/Films'
import Topfilm from './Components/Topfilm';

function App() {
  return (
<div className='min-h-srreen bg-gray-50 flex flex-col font-sans'>
  <Header />
  <main className='flex-grow' >
<Hero movieCount={Films.length} />
<div >
  <Topfilm Films={Films}/>
</div>
<section id="movies" className='max-w-7xl mx-auto px-4 sm:px-6 py-12'>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg-grid-cols-4 gap-6 ' >
     {Films.map((film)=>(
      <FilmCard key={film.id} film={film}/>
    ))}
    {/* <FilmCard film={Films[0]}/>
    <FilmCard film={Films[1]}/>
    <FilmCard film={Films[2]}/>
    <FilmCard film={Films[3]}/>
    <FilmCard film={Films[4]}/>
    <FilmCard film={Films[5]}/>
    <FilmCard film={Films[6]}/>
    <FilmCard film={Films[7]}/>
    <FilmCard film={Films[8]}/> */}
      </div>
</section>
  </main>
 <Footer  />
</div>

  
  )
}

export default App
