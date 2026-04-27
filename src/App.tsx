import './App.css'
import ILogo from "./assets/logo.png"

export default function app() {
  return (
    <div className='card'>
      <img
        src={ILogo}
        alt='Ação voluntária nas enchentes'
        className='card-image'
      />

      <div className='card-content'>
        <h2>Projeto Voluntário</h2>
        <p>
          Apoio às vítimas das enchentes com doações, resgate e assistência
          emergencial.
        </p>
      </div>
    </div>
  )
}