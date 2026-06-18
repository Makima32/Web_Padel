import Navbar from './Navbar'
import Footer from './Footer'

// Shared chrome for pages that use the full site layout
export default function Layout({ children, showFooter = true }) {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />
      <main>{children}</main>
      {showFooter && <Footer />}
    </div>
  )
}
