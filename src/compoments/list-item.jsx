import styles from "./list-item.module.css";

const Listitem = ({ yoyo ,Bought, ButtonClickItem }) => {
//  second method
  return (
    <li className={`${styles["sh-class"]} list-group-item ${Bought && "active"}`}>
      <div className={styles.shspan}>{yoyo}</div>
      <button className={`${styles.buttonCss} btn btn-success`}
        onClick={ButtonClickItem}
      >
        Buy
      </button>
      
      {/*first method:
        <button className={`${styles.buttonCss} btn btn-success`}
        onClick={() => console.log(`${yoyo} Buy ho gya`)}>
          Buy
        </button>
      */}
       
    </li>
   
  );
};

export default Listitem;


