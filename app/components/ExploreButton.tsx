'use client';
import React from 'react'
import Link from "next/link";
import Image from "next/image";
import posthog from 'posthog-js';

const ExploreButton = () => {
    const handleExploreClick = () => {
        posthog.capture('explore_events_clicked', {
            button_location: 'hero_section',
            destination: '#events'
        });
    };

    return (
        <button type={"button"} id={"explore-btn"} className={"mt-7 mx-auto"} onClick={handleExploreClick}>
            <Link href="#events">
                Explore Events
                <Image src={"/icons/arrow-down.svg"} alt={"arrow-down-icon"} width={24} height={24} />
            </Link>
        </button>
    )
}
export default ExploreButton
