import Navbar from '../components/Navbar'
import Container from '../components/Container'
import Card from '../components/Card'

function Home() {
  return (
    <div className="bg-slate-300 w-full min-h-screen">
      <Navbar />
      <Container />
      <div>
        <Card/>
      </div>
    </div>
  )
}

export default Home
