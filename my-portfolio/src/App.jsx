import './App.css'

function App() {

  const yourName = "Mesghana";

  const currentYear = 2026;


  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <ul>

        <li style={{ color: 'blue' }}>I'm excited to learn more abut how React works</li>

        <li style={{ color: 'green' }}>I'm excited to see if it'll be easier or harder than JavaScript</li>

        <li style={{ color: 'purple' }}>I'm excited to build some cool projects with React</li>

      </ul>


<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGHFW8fyWfmzXdqYwHdZAkDvpz8RCAVhNCZjoTjBA9bDGTizuMKTUD1Bj7&s=10" alt="React Image" />
    </div>

  );

}


export default App;
