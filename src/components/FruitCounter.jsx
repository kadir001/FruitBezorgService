import "./FruitCounter.css";

function FruitCounter({ fruit, handleChange }) {
    return (
        <div
            className={`fruit-counter ${fruit.count > 0 ? "active" : ""}`}
        >
            <h2>{fruit.name}</h2>

            <div className="fruit-counter-controls">
                <button
                    type="button"
                    aria-label={`${fruit.name} verminderen`}
                    value="-1"
                    onClick={(event) => handleChange(event, fruit.id)}
                >
                    -
                </button>

                <span aria-live="polite">{fruit.count}</span>

                <button
                    type="button"
                    aria-label={`${fruit.name} verhogen`}
                    value="1"
                    onClick={(event) => handleChange(event, fruit.id)}
                >
                    +
                </button>
            </div>
        </div>
    );
}

export default FruitCounter;
