const inputFields = [
  { id: "initialInvestment", label: "Initial Investment" },
  { id: "annualInvestment", label: "Annual Investment" },
  { id: "expectedReturn", label: "Expected Return" },
  { id: "duration", label: "Duration" },
];

export default function UserInput({ userInput, onChange, value, label }) {
  return (
    <section id = "user-input">
        <div className = "input-group">
            {inputFields.map((field) => (
                <p key = {field.id}>
                    <label>{field.label}</label>
                    <input
                        type = "number"
                        required value = {userInput[field.id]}
                        onChange = {(event) => onChange(field.id, event.target.value)}
                    />
                </p>
            ))}  
        </div>
    </section>
  );
}; 
