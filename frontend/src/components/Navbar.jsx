import { PiHouse, PiMapTrifold, PiCompass, PiShieldCheck, PiPhone } from 'react-icons/pi'
import { FloatingNav } from './ui/FloatingNav'

export default function Navbar() {
  const navItems = [
    { name: "Home", link: "#home", icon: <PiHouse size={18} /> },
    { name: "Destinations", link: "#destinations", icon: <PiMapTrifold size={18} /> },
    { name: "Travel Guide", link: "#how-it-works", icon: <PiCompass size={18} /> },
    { name: "Safety", link: "#safety", icon: <PiShieldCheck size={18} /> },
    { name: "Contact", link: "#guides", icon: <PiPhone size={18} /> },
  ]

  return <FloatingNav navItems={navItems} />
}
