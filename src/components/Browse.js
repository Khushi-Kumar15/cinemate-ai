
import { useSelector } from 'react-redux';
import useNowPlayingMovies from '../hooks/useNowPlayingMovies.js';
import usePopularMovies from '../hooks/usePopularMovies.js';
import useTopRatedMovies from '../hooks/useTopRatedMovies.js';
import useUpcomingMovies from '../hooks/useUpcomingMovies.js';
import GptSearch from './GptSearch.js';
import Header from './Header'
import MainContainer from './MainContainer.js';
import SecondaryContainer from './SecondaryContainer.js';

const Browse = () => {
 
  const showGptSearch=useSelector(store=>store.gpt.showGptSearch)

  useNowPlayingMovies();
  usePopularMovies();
  useTopRatedMovies();
  useUpcomingMovies();

  return (
    <div>
     <Header />
     {
     showGptSearch ? ( <GptSearch /> ) : (
      <>
      <MainContainer />
     <SecondaryContainer />
      </>
     ) }
     
     
    </div>
  )
}

export default Browse
