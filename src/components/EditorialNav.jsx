import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

export default function EditorialNav() {
  return (
    <div className="hidden md:block fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div className="mx-auto flex max-w-7xl items-start px-6 py-4">
        <Link to="/" className="pointer-events-auto block shrink-0">
          <img src={logo} alt="SINNR" className="h-10 w-auto md:h-14" />
        </Link>
      </div>
    </div>
  )
}
