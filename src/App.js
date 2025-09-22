import './App.css';
import Diha from './Components/Diha';
import {Mahmoud, Jihen} from './Components/Mahmoud';
import Fathi from './Components/marwen';
import taswiretJihen from './2.jpg'
function App() {
  return (
    <>
        <img src='1.jpg' alt='Not Found'/>
        <img src={taswiretJihen} alt='Not Found'/>
        <h1 className='jih'>Workshop Jihen</h1>        
        <h2>Marwen</h2>
        <Fathi></Fathi>
        <Mahmoud/>
        <Mahmoud/>
        <Mahmoud/>
        <Mahmoud/>
        <Jihen/>
        <Diha/>


    </>    
  );
}

export default App;
