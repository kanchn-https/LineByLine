import Hero from '../components/Hero.jsx'
import Card from '../components/Card.jsx'

const features = [
  {
    title: 'Import repository',
    description: 'Start with a public GitHub repository containing your Python project.',
    action: { label: 'Go to dashboard', to: '/dashboard' },
  },
  {
    title: 'Explore your code',
    description: 'Ask questions about your code and understand answers with file and line references.',
  },
  {
    title: 'Practise viva',
    description: 'Answer questions about your own project and learn what to revise.',
  },
]

export default function Home() {
  return (
    <>
      <Hero />
      <section className="page-container features" aria-labelledby="features-title">
        <h2 id="features-title">How it works</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </>
  )
}
