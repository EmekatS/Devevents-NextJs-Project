import ExploreButton from "@/app/components/ExploreButton";
import EventCard from "@/app/components/EventCard";

const events = [
    { image: '/images/event1.png', title: 'Event 1' },
    { image: '/images/event2.png', title: 'Event 2' },
    { image: '/images/event3.png', title: 'Event 3' },
    { image: '/images/event4.png', title: 'Event 4' },
    { image: '/images/event5.png', title: 'Event 5' },
    { image: '/images/event6.png', title: 'Event 6' },
    { image: '/images/event1.png', title: 'Event 7' },
    { image: '/images/event3.png', title: 'Event 8' },
    { image: '/images/event4.png', title: 'Event 9' },
]

const Page = () => {
    return (
        <>
            <section>
                <h1 className={"text-center"}>The Hub for Every Dev <br/> Event you can't Miss</h1>
                <p className={"text-center mt-5"}>Hackathons, Meetups, and Conferences, All in one place</p>

                <ExploreButton />

                <div className={"mt-20 space-y-7"}>
                    <h3>Featured Events</h3>

                    <ul className={"events"}>
                        {events.map((event: any, index: number) => (
                            <li key={index}>
                                <EventCard {...event} />
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    )
}
export default Page
