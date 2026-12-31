import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import GuideOverview from '../components/guide/GuideOverview'
import BookingsPanel from '../components/guide/BookingsPanel'
import EarningsPanel from '../components/guide/EarningsPanel'
import ProfilePanel from '../components/guide/ProfilePanel'
import ChatPanel from '../components/guide/ChatPanel'
import { PiSquaresFourDuotone, PiCalendarCheckDuotone, PiChatsCircleDuotone, PiCoinsDuotone, PiUserCircleDuotone } from 'react-icons/pi'

export default function GuideDashboard() {
  const [activeTab,    setActiveTab]    = useState('overview')
  const [chatUnread,   setChatUnread]   = useState(0)

  const tabs = [
    { id: 'overview',  label: 'Overview',     icon: <PiSquaresFourDuotone size={22} /> },
    { id: 'bookings',  label: 'Bookings',     icon: <PiCalendarCheckDuotone size={22} /> },
    { id: 'chat',      label: 'Messages', badge: chatUnread, icon: <PiChatsCircleDuotone size={22} /> },
    { id: 'earnings',  label: 'Earnings',     icon: <PiCoinsDuotone size={22} /> },
    { id: 'profile',   label: 'Profile',      icon: <PiUserCircleDuotone size={22} /> },
  ]

  return (
    <div className="workspace min-h-screen lg:flex">
      <Sidebar
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDashboard="guide"
      />

        <main className="flex-1 min-w-0 px-4 py-6 sm:p-8 xl:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="pb-24 md:pb-10">
            {activeTab === 'overview'  && <GuideOverview />}
            {activeTab === 'bookings'  && (
              <BookingsPanel onOpenChat={() => setActiveTab('chat')} />
            )}
            {activeTab === 'earnings'  && <EarningsPanel />}
            {activeTab === 'profile'   && <ProfilePanel />}

            {/* ChatPanel always mounted to track unread, hidden when not active */}
            <div className={activeTab === 'chat' ? '' : 'hidden'}>
              <ChatPanel isGuide={true} onUnreadChange={setChatUnread} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}