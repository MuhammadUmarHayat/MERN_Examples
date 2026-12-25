function BMIInfo() {

    return (
        <div className="bmi-info">

            <h2>BMI Categories</h2>

            <table>
                <thead>
                    <tr>
                        <th>BMI Range</th>
                        <th>Category</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Below 18.5</td>
                        <td>Underweight</td>
                    </tr>

                    <tr>
                        <td>18.5 - 24.9</td>
                        <td>Normal Weight</td>
                    </tr>

                    <tr>
                        <td>25 - 29.9</td>
                        <td>Overweight</td>
                    </tr>

                    <tr>
                        <td>30 or above</td>
                        <td>Obese</td>
                    </tr>
                </tbody>
            </table>

            <p className="note">
                Note: BMI is a screening measure, not a complete
                assessment of individual health.
            </p>

        </div>
    );
}

export default BMIInfo;