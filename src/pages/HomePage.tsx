import { CommunityVoicesSection } from '../components/CommunityVoicesSection'
import { ConnectSection } from '../components/ConnectSection'
import { DomainsSection } from '../components/DomainsSection'
import { EventsSection } from '../components/EventsSection'
import { HeroSection } from '../components/HeroSection'
import { OverviewSection } from '../components/OverviewSection'
import { TeamSection } from '../components/TeamSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <DomainsSection />
      <EventsSection />
      <TeamSection />
      <CommunityVoicesSection />
      <ConnectSection />
    </>
  )
}

