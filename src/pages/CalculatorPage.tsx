
import { useState } from 'react';
import { BackButton } from '../components/BackButton';

export default function CalculatorPage() {
  const [number1, setNumber1] = useState<string | number>("")
  const [number2, setNumber2] = useState<string | number>("")

  const calculateSum = () => {
    const sum = Number(number1) + Number(number2);
    alert(`El resultado de la suma es: ${sum}`);

    setNumber1("");
    setNumber2("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <BackButton />
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Calculadora</h1>



        <form className="max-w-sm mx-auto">
          <div>
            <label htmlFor="num1" className="block mb-2.5 text-sm font-medium text-heading">Select Number 1:</label>
            <input value={number1} onChange={(e) => setNumber1(e.target.value)} type="number" id="num1" aria-describedby="helper-text-explanation" className="block w-full px-3 py-2.
           bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand 
           shadow-xs placeholder:text-body" placeholder="0" />
          </div>
          <br />
          <div className="mt-2">
            <label htmlFor="num2" className="block mb-2.5 text-sm font-medium text-heading">Select Number 2:</label>
            <input value={number2} onChange={(e) => setNumber2(e.target.value)} type="number" id="num2" aria-describedby="helper-text-explanation" className="block w-full px-3 py-2.
           bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand 
           shadow-xs placeholder:text-body" placeholder="0" />
          </div>

          <div className='flex justify-center mt-8'>

            <button type="button" onClick={calculateSum} className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Calculate sum</button>
          </div>


        </form>
      </div>
    </div>
  );
}


