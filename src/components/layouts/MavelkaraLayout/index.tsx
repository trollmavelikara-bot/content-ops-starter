import React, { useState, useEffect } from 'react';
import Header from '../../sections/Header';
import Footer from '../../sections/Footer';
import dayjs from 'dayjs';

function BreakingNewsTicker() {
    const newsItems = [
        "Temple festival at Chettikulangara Bharani scheduled for March 15th",
        "New KSRTC bus service to Chengannur starting from next week",
        "Municipality meeting on civic improvements scheduled for tomorrow 10 AM",
        "Buddha Junction traffic improvements completed"
    ];

    return (
        <div className="bg-primary text-light overflow-hidden py-2">
            <div className="sb-animate-slide-left whitespace-nowrap">
                <span className="inline-block px-4 font-bold">BREAKING NEWS:</span>
                {newsItems.map((item, idx) => (
                    <span key={idx} className="inline-block px-8">
                        {item}
                    </span>
                ))}
                <span className="inline-block px-4 font-bold">BREAKING NEWS:</span>
                {newsItems.map((item, idx) => (
                    <span key={`repeat-${idx}`} className="inline-block px-8">
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}

function AIAgentFAB() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: 'Namaskaram! I am your Mavelikara AI Guide. Ask me anything about our town!' }
    ]);
    const [inputText, setInputText] = useState('');

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMessage = { role: 'user', text: inputText };
        setMessages([...messages, newMessage]);

        // Simulate bot response
        setTimeout(() => {
            const responses = {
                'bus': 'KSRTC buses to Chengannur run every 30 minutes from 6 AM to 9 PM. The bus stand is near the market.',
                'strike': 'No strikes are scheduled for tomorrow. All services will operate normally.',
                'temple': 'Chettikulangara Temple timings: Morning 4:30 AM - 11:30 AM, Evening 5:00 PM - 8:30 PM.',
                'weather': 'Today\'s weather: Partly cloudy with temperatures around 28-32°C. Light showers expected in the evening.'
            };

            let response = 'I can help you with information about buses, temples, weather, and local events. Please ask me a specific question!';

            const lowerInput = inputText.toLowerCase();
            for (const [key, value] of Object.entries(responses)) {
                if (lowerInput.includes(key)) {
                    response = value;
                    break;
                }
            }

            setMessages(prev => [...prev, { role: 'bot', text: response }]);
        }, 500);

        setInputText('');
    };

    return (
        <>
            {/* FAB Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-primary text-light rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50"
                aria-label="Open AI Guide"
            >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-96 h-96 bg-light rounded-lg shadow-2xl z-50 flex flex-col border-2 border-primary">
                    {/* Header */}
                    <div className="bg-dark text-light p-4 rounded-t-lg flex justify-between items-center">
                        <h3 className="font-bold">Mavelikara AI Guide</h3>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-light hover:text-neutral transition-colors"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-xs px-4 py-2 rounded-lg ${
                                        msg.role === 'user'
                                            ? 'bg-primary text-light'
                                            : 'bg-neutral text-dark'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-neutral">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Type your question..."
                                className="flex-1 px-3 py-2 border border-neutral rounded-lg focus:outline-none focus:border-primary"
                            />
                            <button
                                onClick={handleSend}
                                className="bg-primary text-light px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default function MavelkaraLayout(props) {
    const { page, site } = props;
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        setCurrentDate(dayjs().format('dddd, MMMM D, YYYY'));
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-light">
            {/* Header with Date */}
            <div className="bg-dark text-light py-4">
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                    <div className="text-sm">{currentDate}</div>
                    <h1 className="text-4xl font-bold">മാവേലിക്കര വാർത്തകൾ</h1>
                    <div className="text-sm">Mavelikara News</div>
                </div>
            </div>

            {/* Breaking News Ticker */}
            <BreakingNewsTicker />

            {/* Hero Section */}
            <section className="bg-neutral py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="bg-light rounded-lg shadow-lg overflow-hidden">
                        <div className="md:flex">
                            <div className="md:w-1/2">
                                <div className="h-64 md:h-full bg-neutralAlt flex items-center justify-center">
                                    <span className="text-dark text-xl">Featured Image Placeholder</span>
                                </div>
                            </div>
                            <div className="md:w-1/2 p-8">
                                <span className="text-primary font-bold text-sm">FEATURED STORY</span>
                                <h2 className="text-3xl font-bold text-dark mt-2 mb-4">
                                    Chettikulangara Bharani Festival Returns with Grand Celebrations
                                </h2>
                                <p className="text-dark mb-4">
                                    The famous Chettikulangara Bharani festival is set to commence next week with traditional
                                    rituals and cultural programs. Thousands of devotees are expected to participate in the
                                    festivities that showcase Kerala's rich cultural heritage.
                                </p>
                                <button className="bg-primary text-light px-6 py-2 rounded hover:opacity-90 transition-opacity">
                                    Read More
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Local Categories */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Politics & Civic Issues */}
                        <div className="bg-light rounded-lg shadow-lg p-6 border-t-4 border-primary">
                            <h3 className="text-2xl font-bold text-dark mb-4">🏛️ Politics & Civic Issues</h3>
                            <div className="space-y-4">
                                <article className="border-b border-neutral pb-3">
                                    <h4 className="font-bold text-dark hover:text-primary cursor-pointer">
                                        Municipality Plans Road Improvements
                                    </h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        New initiative to repair main roads in the town center announced by the municipality.
                                    </p>
                                    <span className="text-xs text-primary">2 hours ago</span>
                                </article>
                                <article className="border-b border-neutral pb-3">
                                    <h4 className="font-bold text-dark hover:text-primary cursor-pointer">
                                        Buddha Junction Traffic Updates
                                    </h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        New traffic signals installed to ease congestion at the busy junction.
                                    </p>
                                    <span className="text-xs text-primary">5 hours ago</span>
                                </article>
                                <article>
                                    <h4 className="font-bold text-dark hover:text-primary cursor-pointer">
                                        Public Meeting on Waste Management
                                    </h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        Citizens invited to participate in discussions about improving waste management systems.
                                    </p>
                                    <span className="text-xs text-primary">1 day ago</span>
                                </article>
                            </div>
                        </div>

                        {/* Culture & Temples */}
                        <div className="bg-light rounded-lg shadow-lg p-6 border-t-4 border-dark">
                            <h3 className="text-2xl font-bold text-dark mb-4">🕉️ Culture & Temples</h3>
                            <div className="space-y-4">
                                <article className="border-b border-neutral pb-3">
                                    <h4 className="font-bold text-dark hover:text-primary cursor-pointer">
                                        Annual Temple Festival Schedule Released
                                    </h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        Chettikulangara Temple announces dates for the Bharani festival and associated rituals.
                                    </p>
                                    <span className="text-xs text-primary">3 hours ago</span>
                                </article>
                                <article className="border-b border-neutral pb-3">
                                    <h4 className="font-bold text-dark hover:text-primary cursor-pointer">
                                        Church Feast Celebrations Begin
                                    </h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        St. Mary's Church prepares for annual feast with special prayers and cultural programs.
                                    </p>
                                    <span className="text-xs text-primary">6 hours ago</span>
                                </article>
                                <article>
                                    <h4 className="font-bold text-dark hover:text-primary cursor-pointer">
                                        Kathakali Performance This Weekend
                                    </h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        Traditional Kathakali performance scheduled at the community hall on Saturday evening.
                                    </p>
                                    <span className="text-xs text-primary">1 day ago</span>
                                </article>
                            </div>
                        </div>

                        {/* Daily Life */}
                        <div className="bg-light rounded-lg shadow-lg p-6 border-t-4 border-primary">
                            <h3 className="text-2xl font-bold text-dark mb-4">🌾 Daily Life</h3>
                            <div className="space-y-4">
                                <article className="border-b border-neutral pb-3">
                                    <h4 className="font-bold text-dark">Market Prices Today</h4>
                                    <div className="text-sm text-dark mt-2 space-y-1">
                                        <div className="flex justify-between">
                                            <span>Rice (per kg):</span>
                                            <span className="font-bold">₹45</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Vegetables:</span>
                                            <span className="font-bold">₹30-80/kg</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Fish:</span>
                                            <span className="font-bold">₹200-500/kg</span>
                                        </div>
                                    </div>
                                    <span className="text-xs text-primary">Updated today</span>
                                </article>
                                <article className="border-b border-neutral pb-3">
                                    <h4 className="font-bold text-dark">Weather Forecast</h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        Partly cloudy with temperatures between 28-32°C. Light showers expected in the evening.
                                    </p>
                                    <span className="text-xs text-primary">Updated 2 hours ago</span>
                                </article>
                                <article>
                                    <h4 className="font-bold text-dark">Obituaries</h4>
                                    <p className="text-sm text-dark opacity-75 mt-1">
                                        Community mourns the passing of Shri Krishnan Nair (85), funeral services today at 4 PM.
                                    </p>
                                    <span className="text-xs text-primary">Posted today</span>
                                </article>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* AI Agent FAB */}
            <AIAgentFAB />

            {/* Footer */}
            <Footer {...site.footer} />
        </div>
    );
}
