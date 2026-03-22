import './eventCardStyles.css';

interface Event {
    id: number;
    name: string;
    date: string;
    time: string;
    location: string;
    description: string;
    image: string;
}

interface Props {
    event: Event;
}

const EventCard = ({ event }: Props) => {
    return (
        <div className="event-card">
            <div className="event-image-container">
                <img src={event.image} alt={event.name} className="event-image" />
                <div className="event-date-badge">
                    {event.date.split(',')[0]}
                </div>
            </div>
            <div className="event-card-content">
                <div className="event-meta-top">
                    <span className="event-time">🕒 {event.time}</span>
                    <span className="event-location">📍 {event.location}</span>
                </div>
                <h3 className="event-name">{event.name}</h3>
                <p className="event-description">{event.description}</p>
                <div className="event-card-actions">
                    <button className="register-btn">Register Now</button>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
