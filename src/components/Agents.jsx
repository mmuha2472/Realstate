import React from "react";
import "./agents.css";

function Agents() {
    const services = [
        {
            icon: "📍",
            title: "Expert Guidance",
            text: "Benefit from our team's seasoned expertise for a smooth buying experience."
        },
        {
            icon: "✍",
            title: "Personalized Service",
            text: "Our services adapt to your unique needs, making your journey stress-free."
        },
        {
            icon: "▣",
            title: "Transparent Process",
            text: "Stay informed with our clear and honest approach to buying your home."
        },
        {
            icon: "🤝",
            title: "Exceptional Support",
            text: "Providing peace of mind with our responsive and attentive customer service."
        }
    ];

    return (
        <section className="agents" id="agents">
            <h1>Why Choose Us</h1>
            <p>
                Elevating Your Home Buying Experience with Expertise, Integrity,
                <br /> and Unmatched Personalized Service
            </p>

            <div className="agent-cards">
                {services.map((item, index) => (
                    <div className="agent-card" key={index}>
                        <div className="agent-icon">{item.icon}</div>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Agents;