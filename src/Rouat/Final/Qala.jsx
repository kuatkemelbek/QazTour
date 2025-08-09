import { useState } from "react";
import "./Qala.css";

export default function Qala() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    date: "",
    people: 1,
  });

  const [submitted, setSubmitted] = useState(false);

  // Қалалар мен карталардың сәйкестігі
  const cityMaps = {
    Алматы: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.076715963621!2d76.888046!3d43.238949!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836eb56822c6e1%3A0x2f0b8f5561f1d0a5!2sAlmaty!5e0!3m2!1sen!2skz!4v1700000000000",
    Түркістан: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2992.7080226454114!2d68.2662!3d43.2970!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38a4eeffcad77f4f%3A0x25a7a8e79f4a5fdd!2sTurkistan!5e0!3m2!1sen!2skz!4v1700000000000",
    Бурабай: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3030.4174932155946!2d70.2550!3d53.0831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4245828a1c55e8e1%3A0xa5f3b4e68db9e2b3!2sBorovoe!5e0!3m2!1sen!2skz!4v1700000000000",
    Жамбыл: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2957.6899138486396!2d71.3649!3d42.8995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38a84f40cce54c0f%3A0x25ab3e2e9fda3e53!2sTaraz!5e0!3m2!1sen!2skz!4v1700000000000",
    Астана: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25183.61798699819!2d71.4167!3d51.1667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4245842506a6c6e5%3A0x6a0d7a66c7b2f0df!2sAstana!5e0!3m2!1sen!2skz!4v1700000000000",
    Семей: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2987.453762415602!2d80.2321!3d50.4114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x42f4b2e22e5b41e9%3A0xe3a5144f9918c7a!2sSemey!5e0!3m2!1sen!2skz!4v1700000000000",
    Қостанай: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.459909190234!2d63.6139!3d53.2190!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x424c5a1f8a23bb7d%3A0x8bb9ecdc5d4d0a37!2sKostanay!5e0!3m2!1sen!2skz!4v1700000000000",
    Ақтау: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2951.055119629302!2d51.1739!3d43.6411!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41a0b9b55dbfd4ad%3A0x9b1f76fb8437d3df!2sAktau!5e0!3m2!1sen!2skz!4v1700000000000",
    Атырау: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2947.544690530112!2d51.8822!3d47.0945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41a60d17d4cbbe1b%3A0x3e91e9dca5c8e732!2sAtyrau!5e0!3m2!1sen!2skz!4v1700000000000",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Бронь жасалды:", formData);
  };

  return (
    <div className="qala-container">
      <h1>Турға бронь жасау</h1>

      {!submitted ? (
        <form className="qala-form" onSubmit={handleSubmit}>
          <label>
            Аты-жөніңіз:
            <input
              type="text"
              name="name"
              placeholder="Аты-жөніңізді енгізіңіз"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Телефон нөмірі:
            <input
              type="tel"
              name="phone"
              placeholder="+7 777 123 4567"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Қала таңдаңыз:
            <select name="city" value={formData.city} onChange={handleChange} required>
              <option value="">Қаланы таңдаңыз</option>
              {Object.keys(cityMaps).map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </label>

          {/* Қала таңдалғанда карта шығару */}
          {formData.city && (
            <div className="qala-map">
              <iframe
                src={cityMaps[formData.city]}
                width="100%"
                height="300"
                style={{ border: 0, marginTop: "15px", borderRadius: "8px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="City Map"
              ></iframe>
            </div>
          )}

          <label>
            Саяхат күні:
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Адам саны:
            <input
              type="number"
              name="people"
              min="1"
              value={formData.people}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Бронь жасау</button>
        </form>
      ) : (
        <div className="qala-success">
          <h2>✅ Бронь сәтті жасалды!</h2>
          <p>
            {formData.date} күні {formData.city} қаласына {formData.people} адамға орын алынды.
          </p>
          <p>Сізбен жақын арада хабарласамыз: {formData.phone}</p>
        </div>
      )}
    </div>
  );
}
