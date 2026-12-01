import { useState } from "react";
import "./Form.css";

function Form() {
    const [formData, setFormData] = useState({
        name: "",
        lastname: "",
        age: "0",
        postcode: "",
        frequency: "Iedere week",
        moment: "overdag",
        comments: "",
        akkoord: false,
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: type === "checkbox" ? checked : value,
        }));
        setSubmitted(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Inschrijving klaar om te verwerken:", formData);
        setSubmitted(true);
    };

    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                <h2>Inschrijfformulier</h2>

                <div className="form-row">
                    <label htmlFor="name">Voornaam</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="given-name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <label htmlFor="lastname">Achternaam</label>
                    <input
                        type="text"
                        id="lastname"
                        name="lastname"
                        autoComplete="family-name"
                        value={formData.lastname}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <label htmlFor="age">Leeftijd</label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        min="0"
                        step="1"
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <label htmlFor="postcode">Postcode</label>
                    <input
                        type="text"
                        id="postcode"
                        name="postcode"
                        autoComplete="postal-code"
                        pattern="[1-9][0-9]{3} ?[A-Za-z]{2}"
                        title="Vul een postcode in zoals 1234 AB."
                        maxLength="7"
                        value={formData.postcode}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="frequency">Bezorgfrequentie</label>
                    <select
                        id="frequency"
                        name="frequency"
                        value={formData.frequency}
                        onChange={handleChange}
                    >
                        <option value="Iedere week">Iedere week</option>
                        <option value="Om de week">Om de week</option>
                    </select>
                </div>

                <fieldset className="radio-group">
                    <legend>Bezorgmoment</legend>
                    <label>
                        <input
                            type="radio"
                            name="moment"
                            value="overdag"
                            checked={formData.moment === "overdag"}
                            onChange={handleChange}
                        />
                        Overdag
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="moment"
                            value="avond"
                            checked={formData.moment === "avond"}
                            onChange={handleChange}
                        />
                        's Avonds
                    </label>
                </fieldset>

                <div className="form-group">
                    <label htmlFor="comments">Opmerking</label>
                    <textarea
                        id="comments"
                        name="comments"
                        value={formData.comments}
                        onChange={handleChange}
                    />
                </div>

                <div className="checkbox-group">
                    <label htmlFor="akkoord">
                        <input
                            type="checkbox"
                            id="akkoord"
                            name="akkoord"
                            checked={formData.akkoord}
                            onChange={handleChange}
                            required
                        />
                        Ik ga akkoord met de voorwaarden
                    </label>
                </div>

                <button type="submit">Verzend</button>
                {submitted && (
                    <p className="form-status" role="status">
                        Het formulier is geldig en de gegevens zijn klaar om te verwerken.
                    </p>
                )}
            </form>
        </div>
    );
}

export default Form;
