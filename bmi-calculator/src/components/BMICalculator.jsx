import { useState } from "react";

function BMICalculator({ onCalculate }) {

    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const w = parseFloat(weight);
        const h = parseFloat(height);

        if (w <= 0 || h <= 0 || !Number.isFinite(w) || !Number.isFinite(h)) {
            alert("Please enter valid weight and height.");
            return;
        }

        const heightInMeters = h / 100;
        const bmi = w / (heightInMeters * heightInMeters);

        onCalculate(bmi);

    };

    const handleReset = () => {
        setWeight("");
        setHeight("");
        onCalculate(null);
    };

    return (
        <div className="calculator">

            <h2>Enter Your Details</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Weight (kg)</label>
                    <input
                        type="number"
                        placeholder="Enter weight"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        min="0.1"
                        step="any"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Height (cm)</label>
                    <input
                        type="number"
                        placeholder="Enter height"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        min="1"
                        step="any"
                        required
                    />
                </div>

                <div className="buttons">
                    <button type="submit" className="calculate-btn">
                        Calculate BMI
                    </button>

                    <button
                        type="button"
                        className="reset-btn"
                        onClick={handleReset}
                    >
                        Reset
                    </button>
                </div>

            </form>
        </div>
    );
}

export default BMICalculator;