import { useState } from 'react';

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];


export default function App() {
  return (
    <div>
      <Steps />
      <StepMessage step={1}><p>Pass in content</p> <p>😘</p></StepMessage>
      <div className='buttons'>
        <Button bgColor="e7e7e7" textColor="#333" onClick={() => alert("Clicked")}>Click Me</Button>
      </div>
    </div>
  )
}

function Steps() {
  const [steps, setSteps] = useState(1);
  const [isActive, setIsActive] = useState(true);


  function handlePrevious() {
    if (steps > 1) setSteps(s => s - 1);
  }

  function handleNext() {
    if (steps < messages.length) setSteps(s => s + 1);
  }

  return (
    <>
      <button className='close' onClick={() => setIsActive(is => !is)}>
        &times;
      </button>

      {isActive && (
        <div className="steps">
          <div className="numbers">
            <div className={steps >= 1 ? "active" : ""}>1</div>
            <div className={steps >= 2 ? "active" : ""}>2</div>
            <div className={steps >= 3 ? "active" : ""}>3</div>
          </div>

          <StepMessage steps={steps}>{messages[steps - 1]}</StepMessage>

          <div className="buttons">
            <Button textColor="#fff" bgColor="#7950F2" onClick={handlePrevious} ><span>👈</span> Previous</Button>
            <Button textColor="#fff" bgColor="#7950F2" onClick={handleNext}  >Next <span>👉</span></Button>
          </div>
        </div >
      )}
    </>
  );
}

function StepMessage({ steps, children }) {
  return (
    <p className="message"> <h3>Step {steps} </h3>
      {children}
    </p>
  );
}

function Button({ textColor, bgColor, onClick, children }) {
  return (<button style={{ backgroundColor: bgColor, color: textColor }} onClick={onClick}>{children}</button>);
}