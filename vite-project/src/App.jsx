import { gsap } from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';


gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <div>
      <h1 className="text-4xl text-center text-shadow-indigo-800">Animated Web</h1>
    </div>
  )
}

export default App
