import ExploreButton from "@/app/components/ExploreButton";
import EventCard from "@/app/components/EventCard";
import {events} from "@/lib/constants";

const Page = () => {
    return (
        <>
            <section>
                <h1 className={"text-center"}>The Hub for Every Dev <br/> Event you can't Miss</h1>
                <p className={"text-center mt-5"}>Hackathons, Meetups, and Conferences, All in one place</p>

                <ExploreButton />

                <div className={"mt-20 space-y-7"}>
                    <h3>Featured Events</h3>

                    <ul className={"events"} style={{ listStyle: "none" }}>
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
