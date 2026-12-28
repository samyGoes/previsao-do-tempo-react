import './App.css'
import Header from './components/Header/Header'
import Form from './components/Form/Form'

function App() {
  return (
    <>
      <Header />

      <section>
        <h1> How's the sky looking today?</h1>
        <Form />

        <div className="wrapper">
          <div className="box a">a</div>
          <div className="box b">b</div>
          <div className="box c">c</div>
          <div className="box d">d</div>
          <div className="box e">e</div>
          <div className="box f">f</div>

          <div className="box g">
            <div className="itens"></div>
            <div className="itens"></div>
            <div className="itens"></div>
            <div className="itens"></div>
            <div className="itens"></div>
            <div className="itens"></div>
            <div className="itens"></div>
          </div>
        </div>
      </section>
      
    </>
  )
}

export default App
