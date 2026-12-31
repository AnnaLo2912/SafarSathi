import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PiCompassDuotone, PiList, PiSidebarSimple, PiSignOut, PiX } from 'react-icons/pi'
import { useAuth } from '../context/AuthContext'

export default function Sidebar({ tabs, activeTab, setActiveTab, isDashboard }) {
  const [collapsed, setCollapsed] = useState(false)
  const drawer = useRef(null)
  const navigate = useNavigate()
  const { logout } = useAuth()
  const role = isDashboard === 'guide' ? 'Guide' : 'Tourist'

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  const brand = (
    <span className="flex items-center gap-2 font-playfair font-bold text-xl">
      <PiCompassDuotone size={30} className="text-clay" /> SafarSathi
    </span>
  )

  function menu(mobile) {
    const compact = !mobile && collapsed
    return (
      <div className="flex h-full flex-col bg-white p-3">
        <div className="flex items-center justify-between py-4 px-2">
          {!compact && brand}
          <button
            aria-label={mobile ? 'Close menu' : compact ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => mobile ? drawer.current.close() : setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-cream"
          >
            {mobile ? <PiX size={22} /> : <PiSidebarSimple size={22} />}
          </button>
        </div>
        <nav aria-label={role + ' dashboard'} className="flex-1 overflow-y-auto space-y-1 border-y border-sand py-5">
          {!compact && <p className="text-xs uppercase tracking-widest text-muted px-4 mb-4">{role} dashboard</p>}
          {tabs.map(tab => (
            <button
              key={tab.id}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              aria-label={tab.badge ? tab.label + ', ' + tab.badge + ' unread' : tab.label}
              title={compact ? tab.label : undefined}
              onClick={() => {
                setActiveTab(tab.id)
                if (mobile) drawer.current.close()
                window.scrollTo({ top: 0, behavior: 'instant' })
              }}
              className={`relative flex items-center w-full gap-3 rounded-xl px-4 py-3.5 text-sm transition-colors focus-visible:-outline-offset-4 ${
                activeTab === tab.id ? 'bg-[#fbe9df] text-clay font-semibold' : 'hover:bg-cream'
              }`}
            >
              {tab.icon}
              {!compact && tab.label}
              {tab.badge > 0 && (
                <span className={`rounded-full bg-clay text-xs text-white px-1.5 ${compact ? 'absolute top-1 right-1' : 'ml-auto'}`}>
                  {tab.badge > 9 ? '9+' : tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
        <button onClick={handleLogout} aria-label="Logout" title="Logout"
          className="mt-3 flex items-center gap-3 p-4 rounded-xl text-sm hover:bg-cream">
          <PiSignOut size={22} /> {!compact && 'Logout'}
        </button>
      </div>
    )
  }

  return (
    <>
      <aside className={`hidden lg:block sticky top-0 h-dvh shrink-0 border-r border-sand ${collapsed ? 'w-20' : 'w-64'}`}>
        {menu(false)}
      </aside>
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-2 bg-white border-b border-sand">
        {brand}
        <button aria-label="Open menu" onClick={() => drawer.current.showModal()} className="p-2">
          <PiList size={26} />
        </button>
      </header>
      <dialog ref={drawer} aria-label="Dashboard menu" onClick={event => {
        if (event.target === drawer.current) drawer.current.close()
      }} className="m-0 h-dvh max-h-none w-72 text-charcoal backdrop:bg-black/45">
        {menu(true)}
      </dialog>
    </>
  )
}
