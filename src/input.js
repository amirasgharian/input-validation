import React , {useEffect, useState} from 'react';
import {validate} from './validators';

const INPUT_STATES = {
  UNTOUCHED: 'UNTOUCHED',
  VALID: 'VALID',
  INVALID: 'INVALID'
};

const Input = props => {
   const [isTouched, setIsTouched] = useState(false);
   const [inputState,setInputState] = useState(INPUT_STATES.UNTOUCHED);
   const changeHandler =(e)=>
    {
      const isValid = validate(e.target.value,props.validators)
      if(isTouched==true)
      {
        setInputState(isValid ? INPUT_STATES.VALID : INPUT_STATES.INVALID)
      }
    };
    const blurHandler =(e)=>
    {        
       const isValid = validate(e.target.value,props.validators)
      setIsTouched(true)
      setInputState(isValid ? INPUT_STATES.VALID : INPUT_STATES.INVALID)
    }
  return (
     <div className={`form-input ${inputState===INPUT_STATES.INVALID ? 'form-input--invalid' : ``}`} data-testid="form-input">
       <label htmlFor={props.id}>{props.label}</label>
       <input type={props.type} id={props.id} onChange={changeHandler} onBlur={blurHandler}/>
        { inputState===INPUT_STATES.INVALID && (<p>{props.errorText}</p>)}
     </div>
   )
};

export default Input;
