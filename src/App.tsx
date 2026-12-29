import './App.css'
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

        <div id='dashboard'>
          <div className='item' id='info-geral'>a</div>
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
