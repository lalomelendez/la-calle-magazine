import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import CustomCursor from '../shared/CustomCursor'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-light dark:bg-dark custom-cursor">
      <CustomCursor />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
