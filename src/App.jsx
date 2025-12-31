import { useState } from 'react'
import styles from './App.module.css'
import ButtonsContainer from './Components/ButtonsContainer'
import Display from './Components/Display'

function App(){

  const [calVal,setCalVal] = useState("");
  const onButtonClick = (buttonText) => {
    if(buttonText==='C'){
      setCalVal("");
    }
    else if(buttonText==='='){
      const result = eval(calVal);
      setCalVal(result);
    }
    else{
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  return(
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    }}>
      <div className={styles.calculator} style={{justifyContent:"center",alignItems:"center",}}>
        <Display displayValue={calVal} />
        <ButtonsContainer onButtonClick={onButtonClick}/>
      </div>
    </div>
  );
}

export default App