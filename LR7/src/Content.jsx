import React from 'react';

class Content extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      firstColor: false,
      secondColor: false,
    };
  }

  changeFirstColor = () => {
    this.setState((prevState) => ({
      firstColor: !prevState.firstColor,
    }));
  };

  changeSecondColor = () => {
    this.setState((prevState) => ({
      secondColor: !prevState.secondColor,
    }));
  };

  render() {
    return (
      <section>
        <h2>Інформація про студента</h2>

        <p
          onClick={this.changeFirstColor}
          style={{
            color: this.state.firstColor ? 'yellow' : 'inherit',
            cursor: 'pointer',
          }}
        >
          Київський політехнічний інститут імені Ігоря Сікорського
        </p>

        <p
          onClick={this.changeSecondColor}
          style={{
            color: this.state.secondColor ? 'blue' : 'inherit',
            cursor: 'pointer',
          }}
        >
          Факультет інформатики та обчислювальної техніки
        </p>
      </section>
    );
  }
}

export default Content;
