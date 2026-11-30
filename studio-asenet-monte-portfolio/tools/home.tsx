
import Welcome from '../components/Welcome'
import FilmStrip from '../components/FilmStrip'
import '../styles/dashboard.css'

export default function Home() {
  return (
    <div className="studio-dashboard">

      <main>

        {/* Hero editorial */}
        <section className="studio-hero">
          <div className="studio-container">
            <Welcome />
          </div>
        </section>

        {/* Cuarto oscuro */}
        <section className="studio-darkroom">

          <div className="darkroom-ambient" />

          <div className="studio-container">

            <FilmStrip />

            <footer className="studio-footer">
              <span>Asenet Monte — Studio</span>

              <span>
                Archivo digital · {new Date().getFullYear()}
              </span>
            </footer>

          </div>

        </section>

      </main>

    </div>
  )
}
