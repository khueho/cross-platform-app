import { Button } from '@cross-platform-app/ui';
import {
  useAppSelector,
  useAppDispatch,
  increment,
  decrement,
} from '@cross-platform-app/shared';
import './App.css';

function App() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="app">
      <div className="container">
        <h1>Cross-Platform App 🚀</h1>
        <p className="subtitle">React Web (Vite)</p>

        <div className="counter-container">
          <p className="counter-label">Counter:</p>
          <p className="counter-value">{count}</p>
        </div>

        <div className="button-container">
          <Button title="Increment" onPress={() => dispatch(increment())} />
          <Button title="Decrement" onPress={() => dispatch(decrement())} />
        </div>

        <p className="info">
          This counter is managed by Redux Toolkit from the shared package
        </p>
      </div>
    </div>
  );
}

export default App;
