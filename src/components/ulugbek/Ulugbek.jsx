import styles from "./ulugbek.module.css";

function Ulugbek() {
  return (
    <div>
      <header className={styles.container}>
        <img src="./a.png" alt="Товары" />
        <nav>
          <ul>
            <li>
              <a href="#">Как это работает</a>
            </li>
            <li>
              <a href="#">Инструкции</a>
            </li>
            <li>
              <a href="#">Продукты</a>
            </li>
            <li>
              <a href="#">База знаний </a>
            </li>
            <li>
              <a href="#">О нас</a>
            </li>
          </ul>
          <button className={styles.btn}>Вход</button>
        </nav>
      </header>
      <main>
        <section className={styles.container}>
          <div className="ota">
            <div className="left">
              <h1 className={styles.text1}>
                Управление запасами розничного магазина
              </h1>
              <p className={styles.text2}>
                Использование сервиса 1С-Товары позволяет значительно упростить
                работу по формированию заявок поставщику.
              </p>
              <button className={styles.btn2}>Заказать демонстрацию</button>
            </div>
            <div className={styles.right}>
              <img src="./b.png" alt="Big" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Ulugbek;
