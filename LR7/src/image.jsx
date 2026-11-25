import { useState } from 'react';

function Image() {
  const [isVisible, setIsVisible] = useState(false);
  const [imageWidth, setImageWidth] = useState(300);

  const addImage = () => {
    setIsVisible(true);
    setImageWidth(300);
  };

  const increaseImage = () => {
    setImageWidth((prevWidth) => prevWidth + 50);
  };

  const decreaseImage = () => {
    setImageWidth((prevWidth) =>
      Math.max(100, prevWidth - 50)
    );
  };

  const deleteImage = () => {
    setIsVisible(false);
  };

  return (
    <section>
      <h2>Робота із зображенням</h2>

      <div className="image-buttons">
        <button onClick={addImage}>Додати</button>
        <button onClick={increaseImage} disabled={!isVisible}>
          Збільшити
        </button>
        <button onClick={decreaseImage} disabled={!isVisible}>
          Зменшити
        </button>
        <button onClick={deleteImage} disabled={!isVisible}>
          Видалити
        </button>
      </div>

      {isVisible && (
        <div className="image-container">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg"
            alt="Прапор Бразилії"
            style={{ width: imageWidth, maxWidth: '100%' }}
          />
          <p>Зображення для лабораторної роботи №7</p>
        </div>
      )}
    </section>
  );
}

export default Image;
