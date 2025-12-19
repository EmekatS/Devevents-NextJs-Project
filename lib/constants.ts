export type EventItem = {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: EventItem[] = [
    {
        image: "/images/event1.png",
        title: "JSConf EU",
        slug: "jsconf-eu",
        location: "Berlin, Germany",
        date: "June 15–16, 2025",
        time: "09:00 AM – 05:00 PM"
    },
    {
        image: "/images/event2.png",
        title: "Google I/O",
        slug: "google-io",
        location: "Mountain View, California, USA",
        date: "May 14–15, 2025",
        time: "10:00 AM – 06:00 PM"
    },
    {
        image: "/images/event3.png",
        title: "React Summit",
        slug: "react-summit",
        location: "Amsterdam, Netherlands",
        date: "April 17–19, 2025",
        time: "09:30 AM – 05:30 PM"
    },
    {
        image: "/images/event4.png",
        title: "Apple WWDC",
        slug: "apple-wwdc",
        location: "Cupertino, California, USA",
        date: "June 3–7, 2025",
        time: "10:00 AM – 04:00 PM"
    },
    {
        image: "/images/event5.png",
        title: "ETHGlobal Hackathon",
        slug: "ethglobal-hackathon",
        location: "Paris, France",
        date: "July 12–14, 2025",
        time: "All Day"
    },
    {
        image: "/images/event6.png",
        title: "PyCon",
        slug: "pycon",
        location: "Pittsburgh, Pennsylvania, USA",
        date: "April 23–27, 2025",
        time: "09:00 AM – 05:00 PM"
    },
    {
        image: "/images/event2.png",
        title: "AfricaHacks Global Hackathon",
        slug: "africahacks-global",
        location: "Lagos, Nigeria",
        date: "August 9–11, 2025",
        time: "08:00 AM – 08:00 PM"
    },
    {
        image: "/images/event4.png",
        title: "Web Summit",
        slug: "web-summit",
        location: "Lisbon, Portugal",
        date: "November 11–14, 2025",
        time: "09:00 AM – 06:00 PM"
    },
    {
        image: "/images/event1.png",
        title: "MIT Reality Hack",
        slug: "mit-reality-hack",
        location: "Cambridge, Massachusetts, USA",
        date: "January 23–27, 2025",
        time: "All Day"
    }
];
