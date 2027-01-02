import IMG2 from './home1.png'
import './home.css'

function Home() {
    return (
        <section className="hero" id="home">
            <div className="hero-text">
                <h1>Find Your<br />Dream Home</h1>
                <p>
                    Explore our curated selection of exquisite
                    properties meticulously tailored to your
                    unique dream home vision.
                </p>
                <button>Sign up</button>
            </div>

            <img src={IMG2} alt="Modern house" className="hero-img" />

            <div className="search-box">
                <input placeholder="Location" />
                <input placeholder="Type" />
                <input placeholder="Price Range" />
                <button>Sign up</button>
            </div>
        </section>
    )
}

export default Home