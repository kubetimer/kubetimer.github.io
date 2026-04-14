import Nav from './Nav'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="bg-background-light text-text-main font-sans antialiased min-h-screen flex flex-col selection:bg-accent selection:text-primary-hover">
      <Nav />
      {children}
      <Footer />
    </div>
  )
}
