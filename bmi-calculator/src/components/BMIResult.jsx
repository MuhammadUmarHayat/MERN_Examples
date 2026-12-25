function BMIResult({ bmi }) {

    if (bmi === null) {
        return (
            <div className="result">
                <h2>Your BMI Result</h2>
                <p>Enter your details to calculate BMI.</p>
            </div>
        );
    }

    let category = "";
    let color = "";

    if (bmi < 18.5) {
        category = "Underweight";
        color = "blue";
    }
    else if (bmi < 25) {
        category = "Normal Weight";
        color = "green";
    }
    else if (bmi < 30) {
        category = "Overweight";
        color = "orange";
    }
    else {
        category = "Obese";
        color = "red";
    }

    return (
        <div className="result">

            <h2>Your BMI Result</h2>

            <h1 className={color}>
                {bmi.toFixed(2)}
            </h1>

            <h3 className={color}>
                {category}
            </h3>

            <p>
                Your Body Mass Index is {bmi.toFixed(2)}.
            </p>

        </div>
    );
}

export default BMIResult;