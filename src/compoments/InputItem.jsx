import styles from "./InputItem.module.css";

const InputItem = ({HandleKeyDown}) => {
   
  return (
    <input
      type="text"
      
      placeholder="Kya khaoge ji ?"
      className={`${styles.InputCss} fw-bolder`}
onKeyDown={HandleKeyDown}
      />  
     
  );
};

export default InputItem;