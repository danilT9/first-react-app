import logo from './logo.svg';
import './App.css';

const name = "Danil";
const site_data = {
  name: "Google",
  url: "https://google.com"
};
const a = 1;
const b = 2;
const colors = ["Червоний", "Синій", "Зелений"];

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>{name}</h1>
        <p>Ласкаво просимо до нашого сайту!</p>
        <img width="400px" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fassets.techrepublic.com%2Fuploads%2F2023%2F07%2Ftr71123-ai-art.jpeg&f=1&nofb=1&ipt=f3256e760df01edfcc3997bddd4c1c5beba7da29463f347ac20e03c40264af54" alt="img" />
        <a href={site_data.url}>{site_data.name}</a>
        <p>{a + b}</p>
        <p>{colors.map(color => color).join(' ')}</p>
      </header>
    </div>
  );
}

export default App;
