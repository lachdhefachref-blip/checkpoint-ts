import React, { Component } from 'react';

/*
  1️⃣ Interface des props (vide ici)
*/
interface CounterProps {}

/*
  2️⃣ Interface du state
*/
interface CounterState {
  count: number;
}

/*
  3️⃣ On passe les types à Component<Props, State>
*/
class Counter extends Component<CounterProps, CounterState> {

  /*
    4️⃣ Initialisation du state
  */
  state: CounterState = {
    count: 0
  };

  /*
    5️⃣ Méthode increment typée
  */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;