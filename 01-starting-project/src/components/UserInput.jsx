
export default function UserInput({ userInput, onChange, value, label, onValueChange }) {
  return (
    <section id = "user-input">
        <div className = "input-group">
            
            <p>
                <input
                    label = "Initial Investment"
                    value = {userInput.initialInvestment}
                    onValueChange = {(newValue) => onChange("initialInvestment", newValue)}
                />
            </p>

            <p>
                <input
                    label = "Annual Investment"
                    value = {userInput.annualInvestment}
                    onValueChange = {(newValue) => onChange("annualInvestment", newValue)}
                />
            </p>  
        </div>
        <div className = "input-expected">
            <p>
                <input  
                    label = "Expected Return"
                    value = {userInput.expectedReturn}
                    onValueChange = {(newValue) => onChange("expectedReturn", newValue)}
                />
            </p>
            <p>
                <input
                    label = "Duration"
                    value = {userInput.duration}
                    onValueChange = {(newValue) => onChange("duration", newValue)}
                />
            </p>
        </div>

    </section>
  );
}
