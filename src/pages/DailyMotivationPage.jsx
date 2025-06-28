import React from 'react';
import '../styles/DailyMotivationPage.css';

function DailyMotivationPage() {
    return (
        <div className="daily-motivation-container page-container">
            <h1 className="daily-motivation-heading">👑 Daily Domination</h1>
            <p className="daily-motivation-intro">
                This isn’t just motivation. It’s a wake-up call. <strong>You’re not average.</strong> You were built to conquer. So stop whining. Start lifting.
            </p>

            <div className="quote-card brutal">
                <blockquote>
                    "Every drop of sweat writes your legacy. Weakness is a choice. Dominate or disappear."
                </blockquote>
                <p className="quote-author">– The Arena Commandment</p>
            </div>

            <div className="quote-card brutal">
                <blockquote>
                    "No one cares. Work harder. Lift heavier. Burn through limits."
                </blockquote>
                <p className="quote-author">– Ruthless Iron Will</p>
            </div>

            <div className="quote-card brutal">
                <blockquote>
                    "Train like a savage. Eat like a king. Rest like a warrior. Repeat till they call you unstoppable."
                </blockquote>
                <p className="quote-author">– Unknown Alpha</p>
            </div>

        </div>
    );
}

export default DailyMotivationPage;
