import './App.css'
import iconeTemp from './assets/icon-sunny.webp'
import Header from './components/Header/Header'
import Form from './components/Form/Form'
import PrevisaoHoraria from './components/PrevisaoHoraria/PrevisaoHoraria'
import CardInfo from './components/CardInfo/CardInfo'
import PrevisaoDiaria from './components/PrevisaoDiaria/PrevisaoDiaria'

function App() {
  return (
    <>
      <Header />

      <section>
        <h1> How's the sky looking today?</h1>
        <Form />

        <div id="dashboard">
          <div className="item" id="info-geral">
            <div id="box-info-data-local">
              <p id="info-geral-local"> Berlin Germany </p>
              <p id="info-geral-data"> Tuesday, Aug 5, 2025 </p>
            </div>

            <div id="box-info-temp">
              <img src={iconeTemp} alt="icone temperatura" />
              <p id="info-geral-temp"> 20° </p>
            </div>
            
          </div>
          <PrevisaoHoraria />

          <CardInfo />
          <CardInfo />
          <CardInfo />
          <CardInfo />

          <PrevisaoDiaria />
        </div>
      </section>
      
    </>
  )
}

export default App
