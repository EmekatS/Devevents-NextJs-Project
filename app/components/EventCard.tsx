'use client';
import Link from "next/link";
import Image from "next/image";
import posthog from 'posthog-js';

interface eventProps{
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: eventProps) => {
    const handleEventCardClick = () => {
        posthog.capture('event_card_clicked', {
            event_title: title,
            event_slug: slug,
            event_location: location,
            event_date: date,
            event_time: time
        });
    };

    return (
        <>
            <Link href={`/events/${slug}`} id={"event-card"} onClick={handleEventCardClick}>
                <Image src={image} alt={title} width={410} height={300} className={"poster"} />

                <div className={"flex flex-row gap-2"}>
                    <Image src={"/icons/pin.svg"} alt={"Location"} width={14} height={14} className={"transition-all duration-300 grayscale-100"} />
                    <p>{location}</p>
                </div>

                <p className={"title"}>{title}</p>

                <div className={"datetime"}>
                    <div className={"flex flex-row gap-2"}>
                        <Image src={"/icons/calendar.svg"} alt={"Date"} width={14} height={14} />
                        <p>{date}</p>
                    </div>
                    <div className={"flex flex-row gap-2"}>
                        <Image src={"/icons/clock.svg"} alt={"Time"} width={14} height={14} />
                        <p>{time}</p>
                    </div>
                </div>
            </Link>
        </>
    )
}
export default EventCard
