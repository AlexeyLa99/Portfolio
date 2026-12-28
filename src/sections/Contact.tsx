import { useEffect, useRef, useState } from 'react';
import { linkedInUrl } from '../data/socialLinks';
import './Contact.css';

const email = 'Alexey.La19735@gmail.com';

export default function Contact() {
    const [feedback, setFeedback] = useState('');
    const feedbackTimer = useRef<number | undefined>(undefined);

    useEffect(() => {
        return () => window.clearTimeout(feedbackTimer.current);
    }, []);

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            window.clearTimeout(feedbackTimer.current);
            setFeedback('Email copied.');
            feedbackTimer.current = window.setTimeout(() => setFeedback(''), 3000);
        } catch {
            window.clearTimeout(feedbackTimer.current);
            setFeedback('Select the email address to copy it manually.');
        }
    }

    return (
        <section id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
            <div className="contact-details">
                <div className="contact-email">
                    <a href={`mailto:${email}`}>{email}</a>
                    <button type="button" onClick={copyEmail} aria-label="Copy email" title="Copy email">
                        <span className="copy-icon" aria-hidden="true" />
                    </button>
                </div>
                <a href={linkedInUrl}>LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
            <p role="status">{feedback}</p>
        </section>
    );
}
