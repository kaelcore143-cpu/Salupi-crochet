import { Link } from 'react-router-dom'
import Pieza from './Pieza'

export default function CategoryArches({ categories, className = '' }) {
  return (
    <ul className={`flex flex-wrap justify-center gap-x-3 gap-y-5 lg:flex-nowrap lg:gap-4 ${className}`}>
      {categories.map((c) => (
        <li key={c.id} className="w-[calc(33.333%-0.5rem)] sm:w-[calc(25%-0.75rem)] lg:w-auto lg:flex-1">
          <Link to={`/categoria/${c.id}`} className="arco group">
            <span className="flex h-24 items-end justify-center sm:h-28">
              <Pieza id={c.pieza} className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:-translate-y-1.5" />
            </span>
            <span className="mt-2 flex min-h-[2.6em] items-center justify-center text-[0.82rem] font-bold leading-tight sm:text-[0.95rem]">{c.nombre}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
