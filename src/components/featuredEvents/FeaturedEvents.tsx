import { useState } from 'react';
import eventsData from '../../data/events.json';
import EventCard from '../eventCard/EventCard';
import './featuredEventsStyles.css';

const FeaturedEvents = () => {
    const [search, setSearch] = useState('');

    const filtered = eventsData.filter(event =>
        event.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section className="featured-events">
            <div className="featured-events-container">
                <div className="featured-events-header">
                    <h2 className="featured-events-title">Featured Events</h2>
                    <input
                        className="search-bar"
                        type="text"
                        placeholder="Search events..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                {filtered.length > 0 ? (
                    <div className="events-grid">
                        {filtered.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : (
                    <p className="no-results">No events found for "{search}".</p>
                )}
            </div>
        </section>
    );
};

export default FeaturedEvents;
