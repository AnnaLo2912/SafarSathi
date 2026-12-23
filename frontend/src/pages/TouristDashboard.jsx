import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import TripPlanner from '../components/dashboard/TripPlanner'
import SafetyPanel from '../components/dashboard/SafetyPanel'
import WalletPanel from '../components/dashboard/WalletPanel'
import GuidesPanel from '../components/dashboard/GuidesPanel'
import MyTrips from '../components/dashboard/MyTrips'
import ChatPanel from '../components/guide/ChatPanel'
import BlogsPage from '../components/dashboard/BlogsPage'
import { PiMapTrifoldDuotone, PiSuitcaseRollingDuotone, PiBookOpenDuotone, PiShieldCheckDuotone, PiWalletDuotone, PiCompassDuotone, PiChatsCircleDuotone } from 'react-icons/pi'

export default function TouristDashboard() {
  const [activeTab,  setActiveTab]  = useState('planner')
  const [chatUnread, setChatUnread] = useState(0)

  const tabs = [
    { id: 'planner',  label: 'Trip Planner', icon: <PiMapTrifoldDuotone size={22} /> },
    { id: 'mytrips',  label: 'My Trips',     icon: <PiSuitcaseRollingDuotone size={22} /> },
    { id: 'blogs',    label: 'Blogs',        icon: <PiBookOpenDuotone size={22} /> },
    { id: 'safety',   label: 'Safety',       icon: <PiShieldCheckDuotone size={22} /> },
    { id: 'wallet',   label: 'Wallet',       icon: <PiWalletDuotone size={22} /> },
    { id: 'guides',   label: 'My Guides',    icon: <PiCompassDuotone size={22} /> },
    { id: 'chat',     label: 'Messages',     icon: <PiChatsCircleDuotone size={22} />, badge: chatUnread },
  ]

  return (
    <div className="workspace min-h-screen lg:flex">
      <Sidebar
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDashboard="tourist"
      />

      <main className="flex-1 min-w-0 px-4 py-6 sm:p-8 xl:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="pb-24 md:pb-10">
            {activeTab === 'planner' && <TripPlanner />}
            {activeTab === 'mytrips' && <MyTrips />}
            {activeTab === 'blogs'   && <BlogsPage />}
            {activeTab === 'safety'  && <SafetyPanel />}
            {activeTab === 'wallet'  && <WalletPanel />}
            {activeTab === 'guides'  && <GuidesPanel onOpenChat={() => setActiveTab('chat')} />}

            {/* ChatPanel always mounted to track unread */}
            <div className={activeTab === 'chat' ? '' : 'hidden'}>
              <ChatPanel isGuide={false} onUnreadChange={setChatUnread} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}