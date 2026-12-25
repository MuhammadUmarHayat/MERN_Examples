import { useState } from "react";

import Header from "./components/Header";
import BMICalculator from "./components/BMICalculator";
import BMIResult from "./components/BMIResult";
import BMIInfo from "./components/BMIInfo";

import "./App.css";

function App() {

    const [bmi, setBmi] = useState(null);

    return (
        <div className="app-container">

            <Header />

            <div className="main-content">

                <BMICalculator onCalculate={setBmi} />

                <BMIResult bmi={bmi} />

                <BMIInfo />

            </div>

            <footer>
                <p>© 2026 BMI Calculator | React.js Project By Umar Hayat</p>
            </footer>

        </div>
    );
}

export default App;