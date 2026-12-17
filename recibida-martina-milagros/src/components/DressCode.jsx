import React from 'react';
import { Check } from 'lucide-react';

const ELLAS = [
    'Vestido, mono o conjunto',
    'Pantalón sastrero o jean elegante',
    'Blusa, top o camisa',
    'Sandalias, botas o zapatillas urbanas'
];

const ELLOS = [
    'Camisa o chomba',
    'Pantalón de vestir o jeans',
    'Zapatillas urbanas'
];

function DressList({ title, items }) {
    return (
        <div className="dresscode-column">
            <span className="dresscode-column-label">{title}</span>
            <div className="dresscode-column-line"></div>
            <ul className="dresscode-list">
                {items.map((item) => (
                    <li key={item} className="dresscode-item">
                        <Check size={16} className="dresscode-check" />
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function DressCode() {
    return (
        <section className="dresscode-section" id="dress-code">
            <span className="dresscode-label-spaced">D R E S S &nbsp; C O D E</span>
            <h3 className="dresscode-title">Casual</h3>
            <div className="dresscode-title-line"></div>

            <div className="dresscode-columns">
                <DressList title="ELLAS" items={ELLAS} />
                <DressList title="ELLOS" items={ELLOS} />
            </div>

            <div className="dresscode-footer-line"></div>
            <p className="dresscode-note">
                No hace falta vestimenta de gala, ¡la idea es estar lindos y cómodos
                para disfrutar!
            </p>
        </section>
    );
}