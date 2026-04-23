
import './App.css'
import AlertBox from './components/AlertBox/AlertBox'

function App() {

  return (
    <>
    <AlertBox
      type="info"
      message="This is an info alert!"
    />

    <AlertBox
      type="error"
      message="This is an error alert!"
      onClose={() => alert("You are closing!")}
    >
      <p>I wanted to use the children part.</p>
    </AlertBox>


    </>
  )
}

export default App
